(function(){
  'use strict';

  const DAILY_EVENTS = [
    {id:'expediente-rojo', name:'Expediente Rojo', symbol:'Ω', desc:'Las cartas de Archivo ganan +55 impacto. Objetivos +6%.', targetMult:1.06, apply(result,cards){ const n=cards.filter(c=>c.tags.includes('archivo')).length; if(n){ result.total+=n*55; result.notes.push('Evento diario: Expediente Rojo premia los archivos.'); } return result; }},
    {id:'lluvia-de-glitches', name:'Lluvia de Glitches', symbol:'404', desc:'Glitch y Señal ganan fuerza, pero cada escena con Glitch suma riesgo.', targetMult:1.04, apply(result,cards){ const n=cards.filter(c=>c.tags.includes('glitch')||c.tags.includes('señal')).length; if(n){ result.total+=n*45; result.corruption+=cards.some(c=>c.tags.includes('glitch'))?1:0; result.notes.push('Evento diario: la lluvia digital potencia la señal.'); } return result; }},
    {id:'noche-vhs', name:'Noche VHS', symbol:'VHS', desc:'VHS y Noche dan +50 impacto. Descartar cuesta 1 fragmento si tienes maldición.', targetMult:1.02, discardTax:true, apply(result,cards){ const n=cards.filter(c=>c.tags.includes('vhs')||c.tags.includes('noche')).length; if(n){ result.total+=n*50; result.notes.push('Evento diario: Noche VHS mancha la escena.'); } return result; }},
    {id:'misa-del-vacio', name:'Misa del Vacío', symbol:'✝', desc:'Fe, Nombre y Vacío ganan +45. Sin combo, pierdes 1 cordura extra.', targetMult:1.05, failExtra:1, apply(result,cards){ const n=cards.filter(c=>c.tags.includes('fe')||c.tags.includes('nombre')||c.tags.includes('vacío')).length; if(n){ result.total+=n*45; result.notes.push('Evento diario: la misa responde en voz baja.'); } return result; }},
    {id:'ciudad-abierta', name:'Ciudad Abierta', symbol:'⌂', desc:'Los Lugares dan +65 impacto. Objetivos +8%.', targetMult:1.08, apply(result,cards){ const n=cards.filter(c=>c.type==='lugar').length; if(n){ result.total+=n*65; result.notes.push('Evento diario: la ciudad se abre bajo tus cartas.'); } return result; }},
    {id:'ojo-del-lector', name:'Ojo del Lector', symbol:'◉', desc:'Ojo, Testigo y Vigilancia ganan +50. Las escenas de una carta pierden fuerza.', targetMult:1.03, apply(result,cards){ const n=cards.filter(c=>c.tags.includes('ojo')||c.tags.includes('testigo')||c.tags.includes('vigilancia')).length; if(n) result.total+=n*50; if(cards.length===1) result.total=Math.round(result.total*.82); result.notes.push('Evento diario: el lector observa la estructura.'); return result; }},
    {id:'mercado-negro', name:'Mercado Negro', symbol:'▣', desc:'Empiezas con +4 fragmentos. La tienda ofrece pactos con más frecuencia.', targetMult:1.00, startingCoins:4, shopPactBoost:true, apply(result){ return result; }},
    {id:'ruina-dorada', name:'Ruina Dorada', symbol:'◇', desc:'Ruina y Fuego dan +60 impacto. Curarse cuesta más.', targetMult:1.04, healTax:2, apply(result,cards){ const n=cards.filter(c=>c.tags.includes('ruina')||c.tags.includes('fuego')).length; if(n){ result.total+=n*60; result.notes.push('Evento diario: la ruina brilla como una herida.'); } return result; }}
  ];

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

  function eventForDate(dateText){
    const rng = createRng(`u404-daily-${dateText}`);
    return DAILY_EVENTS[Math.floor(rng()*DAILY_EVENTS.length)];
  }

  function todayText(){ return new Date().toISOString().slice(0,10); }

  function currentDailyEvent(){
    const date = todayText();
    const event = eventForDate(date);
    return {...event, date};
  }

  function get(id){ return DAILY_EVENTS.find(event=>event.id===id); }

  function applyToResult(result, cards, state){
    const event = state?.dailyEvent?.id ? get(state.dailyEvent.id) : null;
    return event && event.apply ? event.apply(result, cards, state) : result;
  }

  function targetMultiplier(state){
    const event = state?.dailyEvent?.id ? get(state.dailyEvent.id) : null;
    return event?.targetMult || 1;
  }

  function startingCoinsBonus(event){ return event?.startingCoins || 0; }
  function failExtra(state){ const event = state?.dailyEvent?.id ? get(state.dailyEvent.id) : null; return event?.failExtra || 0; }
  function healTax(state){ const event = state?.dailyEvent?.id ? get(state.dailyEvent.id) : null; return event?.healTax || 0; }
  function discardTax(state){ const event = state?.dailyEvent?.id ? get(state.dailyEvent.id) : null; return !!event?.discardTax; }
  function shopPactBoost(state){ const event = state?.dailyEvent?.id ? get(state.dailyEvent.id) : null; return !!event?.shopPactBoost; }

  window.U404 = window.U404 || {};
  window.U404.events = {DAILY_EVENTS,currentDailyEvent,eventForDate,get,applyToResult,targetMultiplier,startingCoinsBonus,failExtra,healTax,discardTax,shopPactBoost};
})();
