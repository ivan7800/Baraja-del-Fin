(function(){
  'use strict';

  const COMBOS = [
    {id:'triada-omega', name:'Tríada Omega', desc:'Tres o más cartas Omega.', mult:3, bonus:80, test:c=>count(c,'universe','omega')>=3},
    {id:'protocolo-omega', name:'Protocolo Omega', desc:'Ω Roja, una carta de control y una carta de sacrificio.', mult:4, bonus:150, test:c=>hasName(c,'Ω Roja')&&hasTag(c,'control')&&hasTag(c,'sacrificio')},
    {id:'ciudad-mira', name:'La Ciudad Mira', desc:'Tres lugares o tres cartas de ciudad.', mult:2.4, bonus:120, test:c=>count(c,'type','lugar')>=3||tagCount(c,'ciudad')>=3},
    {id:'archivo-negro', name:'Archivo Negro', desc:'Tres cartas de archivo.', mult:2.5, bonus:100, test:c=>tagCount(c,'archivo')>=3},
    {id:'vigilancia-total', name:'Vigilancia Total', desc:'Vigilancia + máquina + ojo.', mult:2.2, bonus:90, test:c=>hasTag(c,'vigilancia')&&hasTag(c,'máquina')&&hasTag(c,'ojo')},

    {id:'puerta-404', name:'Puerta 404', desc:'Tres o más cartas 404.', mult:3.2, bonus:70, test:c=>count(c,'universe','puerta404')>=3},
    {id:'error-realidad', name:'Error de Realidad', desc:'Glitch + bucle + puerta.', mult:3.6, bonus:120, test:c=>hasTag(c,'glitch')&&hasTag(c,'bucle')&&hasTag(c,'puerta')},
    {id:'pagina-que-lee', name:'La Página que te Lee', desc:'Página 404 + ojo + archivo.', mult:3.8, bonus:130, test:c=>hasName(c,'Página 404')&&hasTag(c,'ojo')&&hasTag(c,'archivo')},
    {id:'maquina-suena', name:'La Máquina Sueña', desc:'Máquina + sueño + archivo.', mult:2.7, bonus:110, test:c=>hasTag(c,'máquina')&&hasTag(c,'sueño')&&hasTag(c,'archivo')},
    {id:'doble-imposible', name:'Doble Imposible', desc:'Dos cartas con doble, ojo o reflejo.', mult:2.1, bonus:85, test:c=>tagCount(c,'doble')>=1 && tagCount(c,'ojo')>=1},

    {id:'cinta-mono', name:'Cinta del Mono', desc:'VHS + mono + sangre.', mult:3.5, bonus:130, test:c=>hasTag(c,'vhs')&&hasTag(c,'mono')&&hasTag(c,'sangre')},
    {id:'mutacion-familiar', name:'Mutación Familiar', desc:'Mutación + familia + cuerpo.', mult:3.2, bonus:115, test:c=>hasTag(c,'mutación')&&hasTag(c,'familia')&&hasTag(c,'cuerpo')},
    {id:'senal-pirata', name:'Emisión Pirata', desc:'Señal + ruido + noche.', mult:2.5, bonus:100, test:c=>hasTag(c,'señal')&&hasTag(c,'ruido')&&hasTag(c,'noche')},
    {id:'ninos-cinta', name:'Los Niños de la Cinta', desc:'Niñez + testigo + VHS.', mult:2.8, bonus:90, test:c=>hasTag(c,'niñez')&&hasTag(c,'testigo')&&hasTag(c,'vhs')},
    {id:'sangre-rebobinada', name:'Sangre Rebobinada', desc:'Sangre + bucle + VHS.', mult:3.7, bonus:90, test:c=>hasTag(c,'sangre')&&hasTag(c,'bucle')&&hasTag(c,'vhs')},

    {id:'nombre-devorado', name:'Nombre Devorado', desc:'Nombre + fe + vacío.', mult:3.6, bonus:140, test:c=>hasTag(c,'nombre')&&hasTag(c,'fe')&&hasTag(c,'vacío')},
    {id:'evangelio-incompleto', name:'Evangelio Incompleto', desc:'Tres o más cartas Evangelio.', mult:3, bonus:85, test:c=>count(c,'universe','evangelio')>=3},
    {id:'angel-dormido', name:'El Ángel Dormido', desc:'Ángel + sueño + ruina.', mult:3.3, bonus:120, test:c=>hasTag(c,'ángel')&&hasTag(c,'sueño')&&hasTag(c,'ruina')},
    {id:'ritual-sangre', name:'Ritual de Sangre', desc:'Ritual + sangre + nombre.', mult:3.4, bonus:120, test:c=>hasTag(c,'ritual')&&hasTag(c,'sangre')&&hasTag(c,'nombre')},
    {id:'culpa-fe', name:'Culpa y Fe', desc:'Culpa + fe + testigo.', mult:2.6, bonus:90, test:c=>hasTag(c,'culpa')&&hasTag(c,'fe')&&hasTag(c,'testigo')},

    {id:'universo-cruzado', name:'Universo Cruzado', desc:'Cartas de tres universos distintos.', mult:2.2, bonus:120, test:c=>new Set(c.map(x=>x.universe)).size>=3},
    {id:'cuatro-tipos', name:'Escena Completa', desc:'Personaje, lugar, símbolo y evento.', mult:2.8, bonus:100, test:c=>['personaje','lugar','símbolo','evento'].every(t=>count(c,'type',t)>=1)},
    {id:'cinco-raras', name:'Constelación Rara', desc:'Tres o más cartas raras, míticas o poco comunes.', mult:2.3, bonus:100, test:c=>c.filter(x=>['poco común','rara','mítica'].includes(x.rarity)).length>=3},
    {id:'la-noche-responde', name:'La Noche Responde', desc:'Tres cartas de noche.', mult:2.1, bonus:70, test:c=>tagCount(c,'noche')>=3},
    {id:'agua-negra', name:'Agua Negra', desc:'Agua + Archivo + Ruina.', mult:2.7, bonus:115, test:c=>hasTag(c,'agua')&&hasTag(c,'archivo')&&hasTag(c,'ruina')},
    {id:'ley-sin-nombre', name:'Ley sin Nombre', desc:'Ley + Nombre + Control.', mult:2.9, bonus:120, test:c=>hasTag(c,'ley')&&hasTag(c,'nombre')&&hasTag(c,'control')},
    {id:'subsuelo-abierto', name:'Subsuelo Abierto', desc:'Subsuelo + Puerta + Archivo.', mult:3.1, bonus:125, test:c=>hasTag(c,'subsuelo')&&hasTag(c,'puerta')&&hasTag(c,'archivo')},
    {id:'familia-rebobinada', name:'Familia Rebobinada', desc:'Familia + Bucle + Culpa.', mult:3.0, bonus:130, test:c=>hasTag(c,'familia')&&hasTag(c,'bucle')&&hasTag(c,'culpa')},
    {id:'angel-maquina', name:'Ángel Máquina', desc:'Ángel + Máquina + Fe o Glitch.', mult:3.2, bonus:130, test:c=>hasTag(c,'ángel')&&hasTag(c,'máquina')&&(hasTag(c,'fe')||hasTag(c,'glitch'))},
    {id:'multitud-vacia', name:'Multitud Vacía', desc:'Multitud + Vacío + Ciudad o Fe.', mult:2.6, bonus:100, test:c=>hasTag(c,'multitud')&&hasTag(c,'vacío')&&(hasTag(c,'ciudad')||hasTag(c,'fe'))},
    {id:'cuerpo-archivo', name:'Cuerpo Archivado', desc:'Cuerpo + Archivo + Secreto.', mult:2.8, bonus:105, test:c=>hasTag(c,'cuerpo')&&hasTag(c,'archivo')&&hasTag(c,'secreto')},
    {id:'tres-mitologias', name:'Tres Mitologías', desc:'Tres símbolos y tres universos diferentes.', mult:3.4, bonus:150, test:c=>count(c,'type','símbolo')>=3 && new Set(c.map(x=>x.universe)).size>=3}
  ];

  function count(cards, key, value){return cards.filter(card=>card[key]===value).length;}
  function hasName(cards, name){return cards.some(card=>card.name===name);}
  function hasTag(cards, tag){return cards.some(card=>card.tags.includes(tag));}
  function tagCount(cards, tag){return cards.filter(card=>card.tags.includes(tag)).length;}
  function rarityPower(card){return {común:0,'poco común':12,rara:28,mítica:54}[card.rarity] || 0;}

  function evaluateSelection(cards, state){
    if(!cards || cards.length===0){
      return {base:0, mult:1, bonus:0, total:0, corruption:0, sanityDelta:0, eco:0, combos:[], description:'Sin combinación'};
    }
    const base = cards.reduce((sum, card)=>sum + card.impact + rarityPower(card),0);
    const eco = cards.reduce((sum, card)=>sum + card.eco,0);
    let corruption = cards.reduce((sum, card)=>sum + card.corruption,0);
    const sanityDelta = cards.reduce((sum, card)=>sum + card.sanity,0);
    const activeCombos = COMBOS.filter(combo=>combo.test(cards));
    let mult = 1 + (eco * 0.16);
    let bonus = 0;

    // Balance comercial: los combos apilan de forma aditiva, no multiplicativa.
    // Así evitamos explosiones absurdas de puntuación en capítulos tempranos.
    let comboPower = 0;
    activeCombos.forEach(combo=>{
      comboPower += (combo.mult - 1);
      bonus += Math.round(combo.bonus * 0.65);
    });
    mult += comboPower * 0.34;
    if(activeCombos.length > 1){
      bonus += (activeCombos.length - 1) * 55;
      mult += Math.min(0.55, (activeCombos.length - 1) * 0.09);
    }

    const duplicateTypes = Object.values(cards.reduce((acc,card)=>{acc[card.type]=(acc[card.type]||0)+1;return acc;},{})).filter(v=>v>=2).length;
    if(duplicateTypes>0){ bonus += duplicateTypes*22; }

    // Efectos propios de cartas concretas. Esto evita que la carta prometa una regla que luego no exista.
    if(hasName(cards,'Reflejo 404') && duplicateTypes>0) bonus += duplicateTypes * 50;
    if(hasName(cards,'Copia de Ti Mismo')) bonus += count(cards,'type','personaje') * 80;
    if(hasName(cards,'Error de Continuidad') && cards.length>1) bonus += cards[cards.length-2].eco * 35;
    if(hasName(cards,'Nieve Analógica')) corruption = Math.max(0, corruption - 1);
    if(hasName(cards,'Sacrificio Legal') && state && state.target && state.chapterScore + Math.round((base + bonus) * mult) >= state.target) bonus += 150;

    if(state && state.relics){
      if(state.relics.includes('relic-lente-omega') && count(cards,'universe','omega')>=2) mult *= 1.12;
      if(state.relics.includes('relic-modem-muerto') && tagCount(cards,'señal')>=1) bonus += 70;
      if(state.relics.includes('relic-rosario-roto') && tagCount(cards,'fe')>=1) bonus += 55;
      if(state.relics.includes('relic-cinta-virgen') && tagCount(cards,'vhs')>=1) mult *= 1.10;
      if(state.relics.includes('relic-llave-404') && tagCount(cards,'puerta')>=1) mult *= 1.11;
      if(state.relics.includes('relic-pluma-negra') && tagCount(cards,'nombre')>=1) bonus += 80;
      if(state.relics.includes('relic-cinta-oro') && tagCount(cards,'vhs')>=1 && tagCount(cards,'señal')>=1) mult *= 1.13;
      if(state.relics.includes('relic-cruz-pixel') && tagCount(cards,'fe')>=1 && tagCount(cards,'glitch')>=1) bonus += 120;
      if(state.relics.includes('relic-llave-subsuelo') && tagCount(cards,'subsuelo')>=1) bonus += 65;
      if(state.relics.includes('relic-ojo-cristal') && (tagCount(cards,'ojo')>=1 || tagCount(cards,'vigilancia')>=1)) mult *= 1.08;
      if(state.relics.includes('relic-mapa-agua') && tagCount(cards,'agua')>=1) bonus += 90;
      if(state.relics.includes('relic-rosario-vhs') && tagCount(cards,'fe')>=1 && tagCount(cards,'vhs')>=1) mult *= 1.14;
    }

    if(state && state.curses){
      if(state.curses.includes('curse-ruido') && activeCombos.length===0) mult *= .78;
      if(state.curses.includes('curse-testigo') && cards.length===5) bonus -= 80;
      if(state.curses.includes('curse-hambre') && tagCount(cards,'nombre')===0) bonus -= 50;
      if(state.curses.includes('curse-eco-roto') && cards.length===1) bonus -= 90;
      if(state.curses.includes('curse-altar-frio') && tagCount(cards,'fe')===0 && tagCount(cards,'nombre')===0) bonus -= 60;
      if(state.curses.includes('curse-pantalla-sucia') && tagCount(cards,'glitch')>0) corruption += 1;
    }

    const cap = 6.2 + Math.min(1.2, ((state && state.chapter) || 1) * 0.035);
    mult = Math.min(mult, cap);
    const total = Math.max(0, Math.round((base + bonus) * mult));
    return {
      base, mult:Number(mult.toFixed(2)), bonus, total, corruption, sanityDelta, eco,
      combos:activeCombos.map(({id,name,desc,mult,bonus})=>({id,name,desc,mult,bonus})),
      description: activeCombos.length ? activeCombos.map(c=>c.name).join(' + ') : 'Escena simple'
    };
  }

  window.U404 = window.U404 || {};
  window.U404.COMBOS = COMBOS;
  window.U404.evaluateSelection = evaluateSelection;
})();
