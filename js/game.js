(function(){
  'use strict';

  const {CARD_BY_ID, STARTER_DECKS} = window.U404;
  const ui = window.U404.ui;
  let state = null;

  function createRng(seedText){
    let h = 2166136261 >>> 0;
    for(let i=0;i<seedText.length;i++){ h ^= seedText.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function(){
      h += 0x6D2B79F5;
      let t = h;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function shuffleIds(ids, rand=Math.random){
    const copy = ids.slice();
    for(let i=copy.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
    return copy;
  }

  function targetForChapter(chapter){
    const act = getAct(chapter);
    const bossBoost = chapter % 3 === 0 ? 500 : 0;
    return Math.round(2600 + chapter*500 + act*250 + bossBoost + Math.pow(chapter,1.2)*110);
  }

  function targetForState(chapter, runState=state){
    const mult = window.U404.events?.targetMultiplier(runState) || 1;
    return Math.round(targetForChapter(chapter) * mult);
  }

  function getAct(chapter){
    if(chapter >= 17) return 3;
    if(chapter >= 9) return 2;
    return 1;
  }

  function actTitle(act){
    return {1:'Acto I · La grieta',2:'Acto II · La persecución',3:'Final · El Archivo Negro'}[act] || 'Acto desconocido';
  }

  function newRun(deckId, opts={}){
    const deckDef = STARTER_DECKS[deckId] || STARTER_DECKS.omega;
    const seed = opts.seed || `${deckId}-${Date.now()}`;
    const rand = createRng(seed);
    const drawPile = shuffleIds(deckDef.cards, rand);
    const dailyEvent = opts.dailyEvent || (opts.daily && window.U404.events ? window.U404.events.currentDailyEvent() : null);
    state = {
      version:2,
      seed,
      daily:!!opts.daily,
      dailyEvent,
      deckId,
      chapter:1,
      act:1,
      target:Math.round(targetForChapter(1) * (dailyEvent?.targetMult || 1)),
      chapterScore:0,
      totalScore:0,
      sanity:deckDef.startSanity,
      maxSanity:deckDef.startSanity,
      coins:4 + (window.U404.events?.startingCoinsBonus(dailyEvent) || 0),
      deck:deckDef.cards.slice(),
      drawPile,
      discard:[],
      hand:[],
      selected:[],
      relics:[],
      curses:[],
      cursedCards:[],
      shopItems:[],
      rewardChoices:[],
      discoveredCards:[...new Set(deckDef.cards)],
      discoveredCombos:[],
      log:[`Partida iniciada con ${deckDef.name}.`].concat(dailyEvent ? [`Evento diario: ${dailyEvent.name} · ${dailyEvent.desc}`] : []),
      freePurge:false,
      over:false,
      won:false
    };
    drawToHand();
    save();
    renderAll();
    ui.showScreen('game');
    ui.toast(opts.daily ? 'Desafío diario iniciado.' : 'Nueva partida iniciada.');
  }

  function loadRun(){
    const loaded = window.U404.storage.load();
    if(!loaded) return false;
    state = loaded;
    normalizeState();
    renderAll();
    ui.showScreen('game');
    return true;
  }

  function normalizeState(){
    const deckDef = STARTER_DECKS[state.deckId] || STARTER_DECKS.omega;
    const validId = id => typeof id === 'string' && CARD_BY_ID[id];
    const validIds = arr => Array.isArray(arr) ? arr.filter(validId) : [];
    state.version = 2;
    state.deckId = deckDef.id;
    if(state.dailyEvent && (!window.U404.events || !window.U404.events.get(state.dailyEvent.id))) state.dailyEvent = null;
    state.chapter = clamp(Number(state.chapter) || 1, 1, 39);
    state.act = getAct(state.chapter);
    state.target = Number(state.target) || targetForState(state.chapter, state);
    state.chapterScore = Math.max(0, Number(state.chapterScore) || 0);
    state.totalScore = Math.max(0, Number(state.totalScore) || 0);
    state.maxSanity = clamp(Number(state.maxSanity) || deckDef.startSanity, 1, 20);
    state.sanity = clamp(Number(state.sanity) || deckDef.startSanity, 0, state.maxSanity);
    state.coins = clamp(Number(state.coins) || 0, 0, 9999);
    state.deck = validIds(state.deck).length ? validIds(state.deck) : deckDef.cards.slice();
    state.drawPile = validIds(state.drawPile);
    state.discard = validIds(state.discard);
    state.hand = validIds(state.hand);
    state.selected = (Array.isArray(state.selected) ? state.selected : []).filter(i=>Number.isInteger(i) && i>=0 && i<state.hand.length).slice(0,5);
    state.discoveredCards = [...new Set(validIds(state.discoveredCards).concat(state.deck))];
    state.discoveredCombos = Array.isArray(state.discoveredCombos) ? state.discoveredCombos.filter(id=>window.U404.COMBOS.some(c=>c.id===id)) : [];
    state.cursedCards = validIds(state.cursedCards);
    state.log = Array.isArray(state.log) ? state.log.slice(0,80) : [];
    state.relics = Array.isArray(state.relics) ? state.relics.filter(id=>window.U404.shop.getRelic(id)) : [];
    state.curses = Array.isArray(state.curses) ? state.curses.filter(id=>window.U404.shop.getCurse(id)) : [];
    state.shopItems = Array.isArray(state.shopItems) ? state.shopItems : [];
    state.rewardChoices = Array.isArray(state.rewardChoices) ? state.rewardChoices : [];
    state.freePurge = !!state.freePurge;
    state.over = !!state.over;
    state.won = !!state.won;
  }

  function save(){ if(state) window.U404.storage.save(state); }
  function getState(){ return state; }

  function drawToHand(){
    while(state.hand.length < 7 && (state.drawPile.length || state.discard.length)){
      if(state.drawPile.length===0){
        state.drawPile = shuffleIds(state.discard, createRng(`${state.seed}-reshuffle-${state.chapter}-${state.totalScore}`));
        state.discard = [];
        addLog('El descarte vuelve al mazo. El Archivo baraja los recuerdos.');
      }
      const id = state.drawPile.shift();
      if(id) state.hand.push(id);
    }
  }


  function drawExtra(count=1){
    let drawn = 0;
    for(let i=0; i<count; i++){
      if(!(state.drawPile.length || state.discard.length)) break;
      if(state.drawPile.length===0){
        state.drawPile = shuffleIds(state.discard, createRng(`${state.seed}-extra-${state.chapter}-${state.totalScore}-${i}`));
        state.discard = [];
      }
      const id = state.drawPile.shift();
      if(id){ state.hand.push(id); drawn++; }
    }
    return drawn;
  }

  function hasCard(cards, name){ return cards.some(card=>card.name === name); }
  function hasTag(cards, tag){ return cards.some(card=>card.tags.includes(tag)); }
  function commonIdsInActivePiles(){
    return [...new Set(state.deck.concat(state.discard, state.drawPile, state.hand))].filter(id=>CARD_BY_ID[id]?.rarity === 'común');
  }

  function selectedCards(){ return state.selected.map(i=>CARD_BY_ID[state.hand[i]]).filter(Boolean); }

  function toggleSelect(index){
    if(!state || state.over) return;
    const position = state.selected.indexOf(index);
    if(position >= 0) state.selected.splice(position,1);
    else {
      if(state.selected.length >= 5){ ui.toast('Máximo 5 cartas por escena.'); return; }
      state.selected.push(index);
    }
    state.selected.sort((a,b)=>a-b);
    window.U404.audio.blip('card');
    renderTable();
  }

  function sortHand(){
    if(!state) return;
    state.hand.sort((a,b)=>{
      const ca=CARD_BY_ID[a], cb=CARD_BY_ID[b];
      return ca.universe.localeCompare(cb.universe) || ca.type.localeCompare(cb.type) || ca.name.localeCompare(cb.name);
    });
    state.selected=[];
    renderTable();
  }

  function discardSelected(){
    if(!state || state.selected.length===0) return ui.toast('Selecciona cartas para descartar.');
    const selectedSet = new Set(state.selected);
    const discarded = state.hand.filter((_,i)=>selectedSet.has(i));
    state.discard.push(...discarded);
    state.hand = state.hand.filter((_,i)=>!selectedSet.has(i));
    state.selected = [];
    if(state.curses.includes('curse-cinta') && state.coins>0){ state.coins -= 1; addLog('La Cinta Pegada se cobró 1 fragmento.'); }
    if(window.U404.events?.discardTax(state) && state.curses.length && state.coins>0){ state.coins -= 1; addLog('Noche VHS: descartar bajo maldición cuesta 1 fragmento.'); }
    drawToHand();
    addLog(`Descartas ${discarded.length} carta${discarded.length===1?'':'s'}.`);
    window.U404.audio.blip('card');
    save(); renderAll();
  }

  function resolveScene(){
    if(!state || state.over) return;
    if(state.selected.length===0) return ui.toast('Selecciona al menos una carta.');
    const cards = selectedCards();
    let result = window.U404.evaluateSelection(cards, state);
    result.notes = [];
    result.failSanityPenalty = 1;
    result.onFail = null;
    result.extraTarget = 0;

    const boss = currentBoss();
    if(boss && boss.apply){ result = boss.apply(result, cards, state); }
    if(window.U404.events){ result = window.U404.events.applyToResult(result, cards, state); }
    result.failSanityPenalty += window.U404.events?.failExtra(state) || 0;
    result.total = Math.max(0, Math.round(result.total));

    state.chapterScore += result.total;
    state.totalScore += result.total;
    state.sanity = clamp(state.sanity + result.sanityDelta, 0, state.maxSanity);
    state.sanity = clamp(state.sanity - Math.floor(result.corruption / 4), 0, state.maxSanity);

    result.combos.forEach(combo=>{
      if(!state.discoveredCombos.includes(combo.id)) state.discoveredCombos.push(combo.id);
    });
    cards.forEach(card=>{
      if(!state.discoveredCards.includes(card.id)) state.discoveredCards.push(card.id);
    });

    const names = cards.map(card=>card.name).join(' + ');
    const comboText = result.combos.length ? result.combos.map(c=>c.name).join(' / ') : 'escena simple';
    addLog(`Juegas ${names}. ${comboText}: ${result.total} impacto.`, result.combos.length>0);
    ui.impactBurst(`${result.total} impacto${result.combos.length ? ' · ' + comboText : ''}`, result.combos.length ? 'combo' : 'success');
    result.notes.forEach(note=>addLog(note));

    const selectedSet = new Set(state.selected);
    const played = state.hand.filter((_,i)=>selectedSet.has(i));
    state.discard.push(...played);
    state.hand = state.hand.filter((_,i)=>!selectedSet.has(i));
    state.selected = [];
    drawToHand();

    if(result.combos.length && (hasCard(cards,'Informe Censurado') || hasCard(cards,'Emisión Pirata'))){
      const drawn = drawExtra(1);
      if(drawn) addLog('Un documento censurado abre otra carta del Archivo.');
    }
    if(!result.combos.length && hasCard(cards,'Notificación Muerta')){
      const drawn = drawExtra(1);
      if(drawn) addLog('La Notificación Muerta arrastra una carta más.');
    }

    const effectiveTarget = state.target + (result.extraTarget || 0);
    if(state.chapterScore >= effectiveTarget){
      state.coins += 4 + Math.min(5, result.combos.length);
      if(state.relics.includes('relic-lampara-vhs') && cards.some(c=>c.tags.includes('ruido') || c.tags.includes('noche'))) state.coins += 1;
      if(hasCard(cards,'Último Rebobinado')){
        const commons = commonIdsInActivePiles();
        if(commons.length){
          const victim = commons[0];
          removeOneFromAllPiles(victim);
          addLog(`Último Rebobinado limpia ${CARD_BY_ID[victim].name} del mazo.`);
        }
      }
      if(state.sanity <= 0){ state.sanity = 1; addLog('Sobrevives al capítulo con 1 cordura: puro sacrificio narrativo.'); }
      addLog(`Capítulo ${state.chapter} superado. Ganas fragmentos.`, true);
      ui.impactBurst(`Capítulo ${state.chapter} superado`, 'success');
      window.U404.audio.blip('win');
      prepareRewards();
      save();
      renderReward(result);
      ui.showScreen('reward');
      return;
    }

    state.sanity = clamp(state.sanity - result.failSanityPenalty, 0, state.maxSanity);
    if(hasCard(cards,'Ambulancia Lejana')){ state.sanity = clamp(state.sanity + 1, 0, state.maxSanity); addLog('Ambulancia Lejana amortigua el fallo: +1 cordura.'); }
    if(hasCard(cards,'Decisión Imposible')){ state.sanity = clamp(state.sanity - 1, 0, state.maxSanity); addLog('Decisión Imposible cobra otra cordura al fallar.'); }
    if(hasCard(cards,'Rebobinar Sangre') && played.length){
      const echo = Math.round(Math.max(...cards.map(c=>c.impact)) * 0.28);
      state.chapterScore += echo; state.totalScore += echo;
      addLog(`Rebobinar Sangre repite un fragmento de escena: +${echo} impacto.`);
    }
    if(result.onFail === 'curse-selected' && played.length){
      const cursed = played[0];
      if(!state.cursedCards.includes(cursed)) state.cursedCards.push(cursed);
      addLog(`${CARD_BY_ID[cursed].name} queda marcada por el Nombre sin Boca.`);
    }

    if(state.sanity <= 0){ endRun(false, 'La cordura se rompe. El Archivo conserva tu partida como advertencia.'); }
    else { ui.impactBurst(`Fallo · -${result.failSanityPenalty} cordura`, 'fail'); window.U404.audio.blip('card'); save(); renderAll(); }
  }

  function currentBoss(){
    if(state.chapter % 3 === 0) return window.U404.chapterBoss(state.chapter);
    return {
      id:'anomalia-menor', name:'Anomalía menor', symbol:'·',
      effect:'Sin reglas especiales en este capítulo.', intent:'Construye mazo y prepara el siguiente jefe.',
      apply(result){ return result; }
    };
  }

  function prepareRewards(){
    const rand = createRng(`${state.seed}-reward-${state.chapter}-${state.totalScore}`);
    state.rewardChoices = window.U404.shop.rewardChoices(state, rand);
  }

  function chooseReward(index){
    const reward = state.rewardChoices[index];
    if(!reward) return;
    if(reward.kind === 'card' && reward.card){
      state.deck.push(reward.card.id); state.discard.push(reward.card.id);
      discoverCard(reward.card.id);
      addLog(`Añades ${reward.card.name} al mazo.`);
      ui.impactBurst(`Recompensa: ${reward.card.name}`, 'success');
    }
    if(reward.kind === 'fragments'){ state.coins += reward.amount; addLog(`Ganas ${reward.amount} fragmentos.`); ui.impactBurst(`+${reward.amount} fragmentos`, 'success'); }
    if(reward.kind === 'sanity'){ state.sanity = clamp(state.sanity + reward.amount, 0, state.maxSanity); addLog(`Recuperas ${reward.amount} cordura.`); ui.impactBurst(`+${reward.amount} cordura`, 'success'); }
    if(reward.kind === 'relic' && reward.relic){ addRelic(reward.relic.id); ui.impactBurst(`Reliquia: ${reward.relic.name}`, 'success'); }
    state.rewardChoices = [];
    openShop();
  }

  function openShop(){
    const rand = createRng(`${state.seed}-shop-${state.chapter}-${state.totalScore}`);
    state.shopItems = window.U404.shop.randomShopItems(state, rand);
    save(); renderShop(); ui.showScreen('shop');
  }

  function buyShopItem(index){
    const item = state.shopItems[index];
    if(!item) return;
    if(item.kind === 'curse-bargain'){
      if(!state.curses.includes(item.id)) state.curses.push(item.id);
      state.coins += Math.abs(item.price);
      addLog(`Aceptas el pacto: ${item.name}.`);
    } else {
      if(state.coins < item.price) return ui.toast('No tienes fragmentos suficientes.');
      state.coins -= item.price;
      if(item.kind === 'card' && item.card){ state.deck.push(item.card.id); state.discard.push(item.card.id); discoverCard(item.card.id); addLog(`Compras ${item.card.name}.`); ui.impactBurst(`Nueva carta: ${item.card.name}`, 'success'); }
      if(item.kind === 'relic' && item.relic){ addRelic(item.relic.id); ui.impactBurst(`Reliquia: ${item.relic.name}`, 'success'); }
    }
    state.shopItems.splice(index,1);
    window.U404.audio.blip('win');
    save(); renderShop(); renderAll(false);
  }

  function addRelic(id){
    if(!state.relics.includes(id)){
      state.relics.push(id);
      const relic = window.U404.shop.getRelic(id);
      addLog(`Obtienes reliquia: ${relic ? relic.name : id}.`, true);
      if(id === 'relic-tijeras-editor') state.freePurge = true;
    }
  }

  function healSanity(){
    if(state.sanity >= state.maxSanity) return ui.toast('La cordura ya está al máximo.');
    const cost = 6 + (window.U404.events?.healTax(state) || 0);
    if(state.coins < cost) return ui.toast(`Necesitas ${cost} fragmentos.`);
    state.coins -= cost; state.sanity = clamp(state.sanity + 5, 0, state.maxSanity);
    addLog(`Compras silencio. Recuperas 5 cordura por ${cost} fragmentos.`);
    save(); renderShop(); renderAll(false);
  }

  function purgeCard(){
    const cost = state.freePurge ? 0 : 8;
    if(state.coins < cost) return ui.toast(`Necesitas ${cost} fragmentos.`);
    const candidates = state.deck.map((id,idx)=>({id,idx,card:CARD_BY_ID[id]}));
    const html = `<p>Elige una carta para eliminar del mazo permanente.</p><div class="library-grid">${candidates.map((entry,i)=>`<div class="library-item"><h3>${ui.escapeHTML(entry.card.name)}</h3><p>${ui.escapeHTML(entry.card.universeName)} · ${ui.escapeHTML(entry.card.type)}</p><button class="btn small danger" data-purge-index="${i}">Eliminar</button></div>`).join('')}</div>`;
    ui.modal('Eliminar carta', html, [{label:'Cancelar'}]);
    ui.$$('#modal [data-purge-index]').forEach(btn=>btn.addEventListener('click',()=>{
      const chosen = candidates[Number(btn.dataset.purgeIndex)];
      if(!chosen) return;
      removeOneFromAllPiles(chosen.id);
      if(!state.freePurge) state.coins -= cost;
      state.freePurge = false;
      addLog(`Eliminas ${chosen.card.name} del mazo.`);
      ui.closeModal(); save(); renderShop(); renderAll(false);
    }));
  }

  function removeOneFromAllPiles(id){
    const removeOne = arr => { const i=arr.indexOf(id); if(i>=0) arr.splice(i,1); };
    removeOne(state.deck); removeOne(state.hand); removeOne(state.drawPile); removeOne(state.discard);
  }

  function nextChapter(){
    state.chapter += 1;
    state.act = getAct(state.chapter);
    state.target = targetForState(state.chapter, state);
    state.chapterScore = 0;
    state.selected = [];
    if(state.relics.includes('relic-cafe-frio') && state.chapter % 2 === 0){ state.sanity = clamp(state.sanity + 1, 0, state.maxSanity); addLog('Café Frío: recuperas 1 cordura.'); }
    if(state.chapter > 18){ endRun(true, 'Has cerrado el Archivo Negro. La novela, por una vez, obedece.'); return; }
    drawToHand();
    addLog(`Entras en el capítulo ${state.chapter}. ${currentBoss().name} observa.`);
    save(); renderAll(); ui.showScreen('game');
  }

  function endRun(won, message){
    state.over = true; state.won = won;
    addLog(message, true);
    save(); renderAll(false);
    ui.modal(won ? 'Victoria' : 'Derrota', `<p>${ui.escapeHTML(message)}</p><p>Puntuación final: <strong>${state.totalScore}</strong></p>`, [
      {label:'Nueva partida', className:'primary', onClick:()=>ui.showScreen('deck')},
      {label:'Biblioteca', onClick:()=>ui.showScreen('library')},
      {label:'Menú', onClick:()=>ui.showScreen('menu')}
    ]);
    window.U404.audio.blip(won?'win':'fail');
  }

  function abandon(){
    if(!state) return;
    ui.modal('Abandonar partida', '<p>La partida actual se conservará hasta que empieces otra. ¿Quieres volver al menú?</p>', [
      {label:'Cancelar'},
      {label:'Volver al menú', className:'danger', onClick:()=>ui.showScreen('menu')}
    ]);
  }

  function addLog(text, important=false){
    state.log.unshift({text, important, at:new Date().toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})});
    state.log = state.log.slice(0,80);
  }

  function discoverCard(id){ if(!state.discoveredCards.includes(id)) state.discoveredCards.push(id); }
  function clamp(n,min,max){ return Math.max(min, Math.min(max, n)); }

  function renderAll(goGame=true){
    if(!state) return;
    renderHeader(); renderPanels(); renderTable();
    if(goGame && ui.$('#screen-game').classList.contains('active')) ui.showScreen('game');
    ui.enhanceInteractiveCards(ui.$('#screen-game'));
  }

  function renderHeader(){
    const boss = currentBoss();
    ui.$('#runMeta').textContent = `${actTitle(state.act)} · Capítulo ${state.chapter}`;
    ui.$('#game-title').textContent = boss.name === 'Anomalía menor' ? 'Escena de investigación' : boss.name;
    ui.$('#scoreNow').textContent = state.chapterScore;
    ui.$('#targetNow').textContent = state.target;
    ui.$('#sanityNow').textContent = state.sanity;
    ui.$('#coinsNow').textContent = state.coins;
    const pct = Math.min(100, Math.round((state.chapterScore / state.target) * 100));
    ui.$('#progressFill').style.width = `${pct}%`;
  }

  function renderPanels(){
    const boss = currentBoss();
    ui.$('#bossPanel').innerHTML = `<p class="eyebrow">Anomalía activa</p><div class="boss-name">${ui.escapeHTML(boss.symbol)} ${ui.escapeHTML(boss.name)}</div><div class="boss-rule">${ui.escapeHTML(boss.effect)}</div><div class="boss-intent">${ui.escapeHTML(boss.intent)}</div>`;
    const dailyPanel = ui.$('#dailyPanel');
    if(dailyPanel){
      const event = state.dailyEvent;
      dailyPanel.innerHTML = event ? `<p class="eyebrow">Evento diario</p><div class="boss-name">${ui.escapeHTML(event.symbol || '◇')} ${ui.escapeHTML(event.name)}</div><div class="boss-rule">${ui.escapeHTML(event.desc)}</div><div class="boss-intent">${ui.escapeHTML(event.date || '')}</div>` : `<h3>Evento diario</h3><p class="muted-copy">Disponible desde Desafío diario.</p>`;
    }
    ui.$('#relicsList').className = 'tag-list';
    ui.$('#relicsList').innerHTML = state.relics.length ? state.relics.map(id=>`<span class="tag hot">${ui.escapeHTML((window.U404.shop.getRelic(id)||{}).name || id)}</span>`).join('') : '<span class="tag-list empty">Ninguna todavía</span>';
    ui.$('#curseList').className = 'tag-list';
    ui.$('#curseList').innerHTML = state.curses.length ? state.curses.map(id=>`<span class="tag hot">${ui.escapeHTML((window.U404.shop.getCurse(id)||{}).name || id)}</span>`).join('') : '<span class="tag-list empty">Ninguna</span>';
    ui.$('#deckStats').innerHTML = `<div><span>Mazo</span><strong>${state.deck.length}</strong></div><div><span>Robo</span><strong>${state.drawPile.length}</strong></div><div><span>Descarte</span><strong>${state.discard.length}</strong></div><div><span>Mano</span><strong>${state.hand.length}</strong></div>`;
    ui.$('#logList').innerHTML = state.log.map(entry=>`<div class="log-entry ${entry.important?'important':''}"><strong>${ui.escapeHTML(entry.at || '')}</strong> ${ui.escapeHTML(entry.text || entry)}</div>`).join('');
  }

  function renderTable(){
    if(!state) return;
    const selectedSet = new Set(state.selected);
    ui.$('#handZone').innerHTML = state.hand.map((id,index)=>ui.renderCard(CARD_BY_ID[id], {index, selectable:true, selected:selectedSet.has(index)})).join('');
    ui.$$('#handZone [data-card-index]').forEach(btn=>btn.addEventListener('click',()=>toggleSelect(Number(btn.dataset.cardIndex))));
    ui.enhanceInteractiveCards(ui.$('#handZone'));
    const cards = selectedCards();
    const playedZone = ui.$('#playedZone');
    if(cards.length){
      playedZone.classList.add('has-cards');
      playedZone.innerHTML = cards.map(card=>ui.renderCard(card, {compact:true})).join('');
    } else {
      playedZone.classList.remove('has-cards');
      playedZone.innerHTML = '<div class="placeholder"><span>Selecciona de 1 a 5 cartas</span><small>El Archivo detectará el combo antes de resolver.</small></div>';
    }
    const result = window.U404.evaluateSelection(cards, state);
    ui.$('#comboBar').innerHTML = `<strong>Combo actual:</strong> <span class="${result.combos.length?'combo-hit':''}">${ui.escapeHTML(result.description)}</span> · Impacto previsto ${result.total}`;
  }

  function renderReward(lastResult){
    ui.$('#rewardSummary').innerHTML = `<strong>Resultado:</strong> ${lastResult.total} impacto · Multiplicador x${lastResult.mult}.<br>Has llegado a ${state.totalScore} impacto total. El Archivo te deja escoger una recompensa antes de abrir la tienda.`;
    ui.$('#rewardChoices').innerHTML = state.rewardChoices.map((reward,index)=>`<button class="reward-card" data-reward-index="${index}"><div><h3>${ui.escapeHTML(reward.title)}</h3><p>${ui.escapeHTML(reward.desc)}</p></div><span class="tag hot">Elegir</span></button>`).join('');
    ui.$$('#rewardChoices [data-reward-index]').forEach(btn=>btn.addEventListener('click',()=>chooseReward(Number(btn.dataset.rewardIndex))));
  }

  function renderShop(){
    ui.$('#shopCoins').textContent = state.coins;
    ui.$('#shopItems').innerHTML = state.shopItems.map((item,index)=>`<button class="shop-card" data-shop-index="${index}"><div><h3>${ui.escapeHTML(item.name)}</h3><p>${ui.escapeHTML(item.desc)}</p></div><span class="price">${item.price<0?`+${Math.abs(item.price)}`:item.price} fragmentos</span></button>`).join('');
    ui.$$('#shopItems [data-shop-index]').forEach(btn=>btn.addEventListener('click',()=>buyShopItem(Number(btn.dataset.shopIndex))));
    ui.$('#shopCoins').textContent = state.coins;
  }

  function statusText(){
    if(!state) return 'Sin partida cargada';
    return `${state.daily?'Desafío diario':'Partida'} · Capítulo ${state.chapter} · Impacto ${state.totalScore} · Cordura ${state.sanity}`;
  }

  window.U404 = window.U404 || {};
  window.U404.game = {
    newRun, loadRun, getState, save, resolveScene, discardSelected, sortHand,
    chooseReward, openShop, buyShopItem, healSanity, purgeCard, nextChapter,
    abandon, renderAll, renderShop, statusText, createRng
  };
})();
