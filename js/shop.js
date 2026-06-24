(function(){
  'use strict';

  const RELICS = [
    {id:'relic-lente-omega', name:'Lente Omega', price:10, desc:'+25% multiplicador con dos o más cartas Omega.', tags:['omega','control']},
    {id:'relic-modem-muerto', name:'Módem Muerto', price:9, desc:'+90 impacto si juegas Señal.', tags:['404','señal']},
    {id:'relic-rosario-roto', name:'Rosario Roto', price:9, desc:'+70 impacto si juegas Fe.', tags:['evangelio','fe']},
    {id:'relic-cinta-virgen', name:'Cinta Virgen', price:10, desc:'+18% multiplicador si juegas VHS.', tags:['mono','vhs']},
    {id:'relic-llave-404', name:'Llave 404', price:11, desc:'+22% multiplicador si juegas Puerta.', tags:['puerta','glitch']},
    {id:'relic-cafe-frio', name:'Café Frío', price:7, desc:'+1 cordura al entrar en cada capítulo par.', tags:['cordura']},
    {id:'relic-tijeras-editor', name:'Tijeras del Editor', price:12, desc:'La primera eliminación de carta en tienda es gratis.', tags:['mazo']},
    {id:'relic-lampara-vhs', name:'Lámpara VHS', price:8, desc:'+1 fragmento por cada combo con Ruido o Noche.', tags:['fragmentos']},
    {id:'relic-pluma-negra', name:'Pluma Negra', price:10, desc:'+80 impacto si juegas Nombre.', tags:['nombre','archivo']},
    {id:'relic-cinta-oro', name:'Cinta de Oro', price:11, desc:'+13% multiplicador si juegas VHS y Señal.', tags:['vhs','señal']},
    {id:'relic-cruz-pixel', name:'Cruz de Píxeles', price:12, desc:'+120 impacto si combinas Fe y Glitch.', tags:['fe','glitch']},
    {id:'relic-llave-subsuelo', name:'Llave del Subsuelo', price:9, desc:'+65 impacto con cartas de Subsuelo.', tags:['subsuelo','puerta']},
    {id:'relic-ojo-cristal', name:'Ojo de Cristal', price:10, desc:'+8% multiplicador con Ojo o Vigilancia.', tags:['ojo','vigilancia']},
    {id:'relic-mapa-agua', name:'Mapa de Agua', price:9, desc:'+90 impacto si juegas Agua.', tags:['agua','ciudad']},
    {id:'relic-rosario-vhs', name:'Rosario VHS', price:12, desc:'+14% multiplicador si combinas Fe y VHS.', tags:['fe','vhs']}
  ];

  const CURSES = [
    {id:'curse-ruido', name:'Ruido Blanco', desc:'Sin combo, la escena pierde multiplicador.'},
    {id:'curse-testigo', name:'Testigo Roto', desc:'Jugar cinco cartas resta 80 impacto.'},
    {id:'curse-hambre', name:'Hambre del Nombre', desc:'Sin cartas Nombre, pierdes 50 impacto.'},
    {id:'curse-cinta', name:'Cinta Pegada', desc:'Al descartar, pierdes 1 fragmento si tienes más de 0.'},
    {id:'curse-eco-roto', name:'Eco Roto', desc:'Las escenas de una sola carta pierden 90 impacto.'},
    {id:'curse-altar-frio', name:'Altar Frío', desc:'Si no juegas Fe ni Nombre, la escena pierde 60 impacto.'},
    {id:'curse-pantalla-sucia', name:'Pantalla Sucia', desc:'Las cartas Glitch añaden 1 corrupción a la escena.'}
  ];

  function randomShopItems(state, rand=Math.random){
    const owned = new Set(state.relics || []);
    const cards = window.U404.CARDS.filter(c=>!state.deck.includes(c.id) || c.rarity !== 'común');
    const relicPool = RELICS.filter(r=>!owned.has(r.id));
    const items = [];
    shuffle(cards, rand).slice(0,4).forEach(card=>items.push({kind:'card', id:card.id, name:card.name, price:cardPrice(card), desc:`${card.universeName} · ${card.type} · ${card.text}`, card}));
    shuffle(relicPool, rand).slice(0,2).forEach(relic=>items.push({kind:'relic', id:relic.id, name:relic.name, price:relic.price, desc:relic.desc, relic}));
    if(rand() > (window.U404.events?.shopPactBoost(state) ? .22 : .45)){
      const curse = CURSES[Math.floor(rand()*CURSES.length)];
      items.push({kind:'curse-bargain', id:curse.id, name:`Pacto: ${curse.name}`, price:-8, desc:`Ganas 8 fragmentos, pero recibes maldición: ${curse.desc}`, curse});
    }
    return shuffle(items, rand).slice(0,6);
  }

  function cardPrice(card){
    return {común:4,'poco común':6,rara:9,mítica:13}[card.rarity] || 5;
  }

  function rewardChoices(state, rand=Math.random){
    const cards = shuffle(window.U404.CARDS.filter(c=>!state.deck.includes(c.id) || c.rarity!=='común'), rand).slice(0,3).map(card=>({kind:'card', title:`Añadir: ${card.name}`, desc:`${card.rarity} · ${card.text}`, card}));
    const fragmentReward = {kind:'fragments', title:'+9 fragmentos', desc:'Útiles para comprar cartas, reliquias o curar cordura.', amount:9};
    const sanityReward = {kind:'sanity', title:'+3 cordura', desc:'Respira. El Archivo todavía no ha ganado.', amount:3};
    const relic = shuffle(RELICS.filter(r=>!(state.relics||[]).includes(r.id)), rand)[0];
    const relicReward = relic ? {kind:'relic', title:`Reliquia: ${relic.name}`, desc:relic.desc, relic} : sanityReward;
    return shuffle([cards[0],cards[1],fragmentReward,sanityReward,relicReward], rand).slice(0,4);
  }

  function getRelic(id){return RELICS.find(r=>r.id===id);}
  function getCurse(id){return CURSES.find(c=>c.id===id);}
  function shuffle(arr, rand=Math.random){
    const copy = arr.slice();
    for(let i=copy.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
    return copy;
  }

  window.U404 = window.U404 || {};
  window.U404.RELICS = RELICS;
  window.U404.CURSES = CURSES;
  window.U404.shop = {randomShopItems,rewardChoices,getRelic,getCurse,cardPrice,shuffle};
})();
