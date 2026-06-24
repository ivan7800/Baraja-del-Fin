(function(){
  'use strict';

  const U = window.U404;
  const ui = U.ui;
  const themes = [
    {id:'omega', name:'Omega rojo', desc:'Control, ciudad y símbolo Ω.'},
    {id:'glitch', name:'Glitch 404', desc:'Azul eléctrico y error de realidad.'},
    {id:'mono', name:'VHS Mono', desc:'Naranja analógico y cinta sucia.'},
    {id:'evangelio', name:'Evangelio negro', desc:'Dorado viejo y fe oscura.'},
    {id:'archivo', name:'Archivo sepia', desc:'Expediente, papel quemado y secreto.'},
    {id:'nocturne', name:'Nocturne 404', desc:'Azul nocturno, lujo oscuro y neón frío.'},
    {id:'santadria', name:'Búnker Sant Adrià', desc:'Hormigón, rojo de alarma y subsuelo.'},
    {id:'angelus', name:'Ángel dormido', desc:'Dorado pálido, niebla religiosa y ruina.'}
  ];
  let libraryTab = 'cards';

  document.addEventListener('DOMContentLoaded', init);

  function init(){
    applySettings();
    renderDeckChoices();
    renderThemePicker();
    renderLibrary();
    refreshSaveStatus();
    bindEvents();
  }

  function bindEvents(){
    document.body.addEventListener('click', event=>{
      const screenBtn = event.target.closest('[data-screen]');
      if(screenBtn){
        ui.showScreen(screenBtn.dataset.screen);
        if(screenBtn.dataset.screen === 'library') renderLibrary();
        refreshSaveStatus();
        return;
      }
      const actionBtn = event.target.closest('[data-action]');
      if(actionBtn){ handleAction(actionBtn.dataset.action); }
    });

    ui.$('#librarySearch').addEventListener('input', renderLibrary);
    ui.$('#libraryFilter').addEventListener('change', renderLibrary);
    ui.$$('.tab[data-library-tab]').forEach(tab=>tab.addEventListener('click',()=>{
      libraryTab = tab.dataset.libraryTab;
      ui.$$('.tab[data-library-tab]').forEach(t=>t.classList.toggle('active', t===tab));
      renderLibrary();
    }));

    ui.$('#musicToggle').addEventListener('change', event=>{
      const settings = U.storage.loadSettings();
      settings.music = event.target.checked;
      U.storage.saveSettings(settings);
      U.audio.setMusic(settings.music);
    });
    ui.$('#sfxToggle').addEventListener('change', event=>{
      const settings = U.storage.loadSettings();
      settings.sfx = event.target.checked;
      U.storage.saveSettings(settings);
      U.audio.setSfx(settings.sfx);
    });

    document.addEventListener('keydown', event=>{
      if(event.key === 'Escape'){
        ui.closeModal();
        ui.$('#mobilePanel')?.classList.remove('open');
      }
      if(ui.$('#screen-game').classList.contains('active')){
        if(event.key === 'Enter') U.game.resolveScene();
        if(event.key.toLowerCase() === 'd') U.game.discardSelected();
        if(event.key.toLowerCase() === 's'){ U.game.save(); ui.toast('Partida guardada.'); refreshSaveStatus(); }
      }
    });
  }

  function handleAction(action){
    switch(action){
      case 'new-run': ui.showScreen('deck'); break;
      case 'continue-run':
        if(!U.game.loadRun()) ui.toast('No hay partida guardada.');
        refreshSaveStatus();
        break;
      case 'daily-challenge': startDaily(); break;
      case 'resolve-scene': U.game.resolveScene(); refreshSaveStatus(); break;
      case 'discard-selected': U.game.discardSelected(); refreshSaveStatus(); break;
      case 'sort-hand': U.game.sortHand(); break;
      case 'save-run': U.game.save(); ui.toast('Partida guardada.'); refreshSaveStatus(); break;
      case 'leave-shop': ui.showScreen('game'); break;
      case 'next-chapter': U.game.nextChapter(); refreshSaveStatus(); break;
      case 'heal-sanity': U.game.healSanity(); refreshSaveStatus(); break;
      case 'purge-card': U.game.purgeCard(); refreshSaveStatus(); break;
      case 'abandon-run': U.game.abandon(); break;
      case 'toggle-mobile-panel': ui.$('#mobilePanel')?.classList.toggle('open'); break;
      case 'close-modal': ui.closeModal(); break;
      case 'export-save': exportSave(); break;
      case 'import-save': importSave(); break;
      case 'reset-all': resetAll(); break;
    }
  }

  function renderDeckChoices(){
    const root = ui.$('#deckChoices');
    root.innerHTML = Object.values(U.STARTER_DECKS).map(deck=>{
      const universe = U.UNIVERSES[deck.universe];
      return `<article class="deck-choice ${deck.universe}" data-sigil="${ui.escapeHTML(deck.sigil)}">
        <div>
          <p class="eyebrow">${ui.escapeHTML(universe.label)}</p>
          <h3>${ui.escapeHTML(deck.name)}</h3>
          <p>${ui.escapeHTML(deck.description)}</p>
          <div class="tag-list">${universe.keywords.map(k=>`<span class="tag hot">${ui.escapeHTML(k)}</span>`).join('')}</div>
        </div>
        <div>
          <div class="deck-stats-list">
            <span>Dificultad: <strong>${ui.escapeHTML(deck.difficulty)}</strong></span>
            <span>Cartas iniciales: <strong>${deck.cards.length}</strong></span>
            <span>Cordura inicial: <strong>${deck.startSanity}</strong></span>
          </div>
          <button class="btn primary full" data-start-deck="${deck.id}">Jugar este mazo</button>
        </div>
      </article>`;
    }).join('');
    ui.$$('[data-start-deck]', root).forEach(btn=>btn.addEventListener('click',()=>U.game.newRun(btn.dataset.startDeck)));
  }

  function startDaily(){
    const dailyEvent = U.events.currentDailyEvent();
    const today = dailyEvent.date;
    const ids = Object.keys(U.STARTER_DECKS);
    const rng = U.game.createRng(`${today}-${dailyEvent.id}`);
    const deckId = ids[Math.floor(rng()*ids.length)];
    U.game.newRun(deckId, {daily:true, dailyEvent, seed:`daily-${today}-${dailyEvent.id}-${deckId}`});
  }

  function renderLibrary(){
    const content = ui.$('#libraryContent');
    if(!content) return;
    const query = ui.$('#librarySearch').value.trim().toLowerCase();
    const filter = ui.$('#libraryFilter').value;
    const state = U.game.getState();
    const discovered = new Set(state?.discoveredCards || []);
    const discoveredCombos = new Set(state?.discoveredCombos || []);

    if(libraryTab === 'cards'){
      let cards = U.CARDS.filter(card=>filter==='all' || card.universe===filter);
      if(query) cards = cards.filter(card=>`${card.name} ${card.universeName} ${card.type} ${card.tags.join(' ')} ${card.text}`.toLowerCase().includes(query));
      content.innerHTML = cards.map(card=>{
        const locked = state && !discovered.has(card.id);
        return `<div class="library-item">
          <h3>${locked ? 'Carta no descubierta' : ui.escapeHTML(card.name)}</h3>
          <p>${locked ? 'Aparecerá cuando la encuentres en una partida.' : ui.escapeHTML(card.text)}</p>
          <div class="meta">
            <span class="tag">${ui.escapeHTML(card.universeName)}</span>
            <span class="tag">${ui.escapeHTML(card.type)}</span>
            <span class="tag">${ui.escapeHTML(card.rarity)}</span>
          </div>
        </div>`;
      }).join('');
    }

    if(libraryTab === 'combos'){
      let combos = U.COMBOS;
      if(query) combos = combos.filter(combo=>`${combo.name} ${combo.desc}`.toLowerCase().includes(query));
      content.innerHTML = combos.map(combo=>{
        const locked = state && !discoveredCombos.has(combo.id);
        return `<div class="library-item">
          <h3>${locked ? 'Combo no descubierto' : ui.escapeHTML(combo.name)}</h3>
          <p>${locked ? 'Descúbrelo durante una escena.' : ui.escapeHTML(combo.desc)}</p>
          <div class="meta"><span class="tag">x${combo.mult}</span><span class="tag">+${combo.bonus}</span></div>
        </div>`;
      }).join('');
    }

    if(libraryTab === 'bosses'){
      let bosses = U.BOSSES;
      if(query) bosses = bosses.filter(boss=>`${boss.name} ${boss.effect} ${boss.intent}`.toLowerCase().includes(query));
      content.innerHTML = bosses.map(boss=>`<div class="library-item">
        <h3>${ui.escapeHTML(boss.symbol)} ${ui.escapeHTML(boss.name)}</h3>
        <p>${ui.escapeHTML(boss.effect)}</p>
        <div class="meta"><span class="tag">Capítulo ${boss.chapter}</span><span class="tag">Acto ${boss.act}</span></div>
      </div>`).join('');
    }
  }

  function renderThemePicker(){
    const root = ui.$('#themePicker');
    const settings = U.storage.loadSettings();
    const current = settings.theme || 'omega';
    root.innerHTML = themes.map(theme=>`<button class="theme-chip ${theme.id===current?'active':''}" data-theme-id="${theme.id}"><strong>${ui.escapeHTML(theme.name)}</strong><br><span>${ui.escapeHTML(theme.desc)}</span></button>`).join('');
    ui.$$('[data-theme-id]', root).forEach(btn=>btn.addEventListener('click',()=>{
      const settings = U.storage.loadSettings();
      settings.theme = btn.dataset.themeId;
      U.storage.saveSettings(settings);
      document.body.dataset.theme = settings.theme;
      renderThemePicker();
      ui.toast(`Skin aplicada: ${btn.textContent.trim().split('\n')[0]}`);
    }));
  }

  function applySettings(){
    const settings = U.storage.loadSettings();
    document.body.dataset.theme = settings.theme || 'omega';
    ui.$('#musicToggle').checked = !!settings.music;
    ui.$('#sfxToggle').checked = settings.sfx !== false;
    U.audio.setSfx(settings.sfx !== false);
    if(settings.music) U.audio.setMusic(true);
  }

  function exportSave(){
    ui.downloadText('universo-404-baraja-del-fin-save.json', U.storage.exportData());
    ui.toast('Progreso exportado.');
  }

  async function importSave(){
    try{
      const text = await ui.filePrompt();
      U.storage.importData(text);
      applySettings();
      if(U.game.loadRun()) ui.toast('Progreso importado.');
      refreshSaveStatus();
    }catch(error){ ui.toast('No se pudo importar el archivo.'); }
  }

  function resetAll(){
    ui.modal('Borrar progreso local', '<p>Esto elimina la partida guardada de este navegador. No borra los archivos del proyecto.</p>', [
      {label:'Cancelar'},
      {label:'Borrar', className:'danger', onClick:()=>{U.storage.clear(); ui.toast('Progreso borrado.'); refreshSaveStatus(); ui.showScreen('menu');}}
    ]);
  }

  function refreshSaveStatus(){
    const loaded = U.storage.load();
    const live = U.game.getState();
    ui.$('#saveStatus').textContent = live ? U.game.statusText() : loaded ? `Guardado · Capítulo ${loaded.chapter} · Impacto ${loaded.totalScore || 0}` : 'Sin partida cargada';
    renderLibrary();
  }
})();
