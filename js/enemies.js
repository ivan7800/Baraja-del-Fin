(function(){
  'use strict';

  const BOSSES = [
    {id:'auditor-omega', name:'El Auditor Omega', act:1, chapter:3, symbol:'Ω', effect:'Las cartas repetidas por universo valen menos.', intent:'Castiga jugar siempre el mismo universo.', apply(result,cards){ const maxUni=Math.max(...Object.values(countBy(cards,'universe'))); if(maxUni>=4){ result.total=Math.round(result.total*.78); result.notes.push('El Auditor redujo una escena demasiado uniforme.'); } return result;}},
    {id:'puerta-equivocada', name:'La Puerta Equivocada', act:1, chapter:6, symbol:'404', effect:'Si no hay Puerta o Glitch, pierdes 1 cordura extra al fallar.', intent:'Exige cartas 404 o combos de puerta.', apply(result,cards){ if(!hasTag(cards,'puerta')&&!hasTag(cards,'glitch')){ result.failSanityPenalty+=1; result.notes.push('La Puerta Equivocada no reconoció tu escena.'); } return result;}},
    {id:'mono-blanco', name:'El Mono Blanco', act:1, chapter:9, symbol:'VHS', effect:'Las escenas de 1 carta pierden la mitad del impacto.', intent:'Obliga a arriesgar más cartas.', apply(result,cards){ if(cards.length===1){ result.total=Math.round(result.total*.5); result.notes.push('El Mono Blanco castigó una escena demasiado tímida.'); } return result;}},
    {id:'nombre-sin-boca', name:'El Nombre sin Boca', act:2, chapter:12, symbol:'✝', effect:'Si fallas, una carta seleccionada queda marcada como maldita.', intent:'Necesitas combos fiables o mucha cordura.', apply(result,cards){ result.onFail='curse-selected'; return result;}},
    {id:'ciudad-invertida', name:'La Ciudad Invertida', act:2, chapter:15, symbol:'⌂', effect:'Los lugares dan +40, pero los eventos dan -40.', intent:'Construye escenas con lugares.', apply(result,cards){ const places=cards.filter(c=>c.type==='lugar').length; const events=cards.filter(c=>c.type==='evento').length; result.total+=places*40-events*40; result.notes.push('La Ciudad Invertida alteró lugares y eventos.'); return result;}},
    {id:'archivo-negro', name:'El Archivo Negro', act:2, chapter:18, symbol:'▣', effect:'Si no juegas Archivo, el multiplicador baja.', intent:'Busca cartas de archivo.', apply(result,cards){ if(!hasTag(cards,'archivo')){ result.total=Math.round(result.total*.72); result.notes.push('El Archivo Negro ignoró una escena sin documentos.'); } return result;}},
    {id:'angel-en-pausa', name:'El Ángel en Pausa', act:2, chapter:21, symbol:'☉', effect:'La primera carta de cada escena no aporta eco.', intent:'Compensa con combos fuertes.', apply(result,cards){ if(cards[0]){ const loss=Math.round(cards[0].eco*45*result.mult); result.total=Math.max(0,result.total-loss); result.notes.push('El Ángel congeló el eco inicial.'); } return result;}},
    {id:'terminal-de-dios', name:'Terminal de Dios', act:3, chapter:24, symbol:'⌘', effect:'Máquina y Señal dan bonus; Fe y Sangre suben corrupción.', intent:'Una anomalía híbrida tecnológica/religiosa.', apply(result,cards){ const bonus=cards.filter(c=>hasAny(c,['máquina','señal'])).length*55; const danger=cards.filter(c=>hasAny(c,['fe','sangre'])).length; result.total+=bonus; result.corruption+=danger; result.notes.push('La Terminal reescribió el peso de la escena.'); return result;}},
    {id:'madre-del-bucle', name:'La Madre del Bucle', act:3, chapter:27, symbol:'∞', effect:'Si repites tipo de carta, pierdes impacto.', intent:'Premia escenas completas.', apply(result,cards){ const duplicates=Object.values(countBy(cards,'type')).reduce((s,v)=>s+Math.max(0,v-1),0); if(duplicates>0){ result.total=Math.round(result.total*(1-duplicates*.09)); result.notes.push('La Madre del Bucle castigó tipos repetidos.'); } return result;}},
    {id:'ojo-sin-parpado', name:'El Ojo sin Párpado', act:3, chapter:30, symbol:'◉', effect:'Las cartas Ojo y Vigilancia cuentan doble; si no hay ninguna, -25%.', intent:'Trae vigilancia o sé castigado.', apply(result,cards){ if(cards.some(c=>hasAny(c,['ojo','vigilancia']))){ result.total+=cards.filter(c=>hasAny(c,['ojo','vigilancia'])).length*80; } else { result.total=Math.round(result.total*.75); } result.notes.push('El Ojo midió la escena.'); return result;}},
    {id:'cristo-404', name:'Cristo 404', act:3, chapter:33, symbol:'404✝', effect:'Nombre, Fe y Glitch se potencian; Vacío duele.', intent:'Finaliza un mazo mixto.', apply(result,cards){ result.total+=cards.filter(c=>hasAny(c,['nombre','fe','glitch'])).length*70; result.failSanityPenalty+=cards.filter(c=>c.tags.includes('vacío')).length>1?1:0; result.notes.push('Cristo 404 respondió con una señal partida.'); return result;}},
    {id:'fin-del-archivo', name:'El Fin del Archivo', act:4, chapter:36, symbol:'Ω404', effect:'Jefe final: exige combo. Sin combo, el impacto se reduce a la mitad.', intent:'No basta sobrevivir; debes cerrar la novela con sentido.', apply(result){ if(result.combos.length===0){ result.total=Math.round(result.total*.5); result.notes.push('El Fin del Archivo rechazó una escena sin símbolo.'); } else { result.total=Math.round(result.total*1.12); } return result;}},
    {id:'lector-fuera', name:'El Lector de Fuera', act:4, chapter:39, symbol:'☌', effect:'Postgame: cada maldición añade objetivo, pero las míticas brillan más.', intent:'Reto extra para partidas largas.', apply(result,cards,state){ result.total+=cards.filter(c=>c.rarity==='mítica').length*120; result.extraTarget=(state.curses||[]).length*120; result.notes.push('El Lector de Fuera juzgó tu biblioteca.'); return result;}},
    {id:'notario-sumergido', name:'El Notario Sumergido', act:4, chapter:42, symbol:'≈Ω', effect:'Agua y Ley suman impacto; sin Archivo, pierdes multiplicador.', intent:'Reto híbrido Omega/ruina.', apply(result,cards){ result.total+=cards.filter(c=>hasAny(c,['agua','ley'])).length*70; if(!hasTag(cards,'archivo')) result.total=Math.round(result.total*.82); result.notes.push('El Notario Sumergido exigió documento y agua.'); return result;}},
    {id:'santo-cache', name:'El Santo en Caché', act:4, chapter:45, symbol:'✝404', effect:'Fe y Glitch se potencian; Bucle aumenta corrupción.', intent:'Prueba mazos cruzados 404/Evangelio.', apply(result,cards){ result.total+=cards.filter(c=>hasAny(c,['fe','glitch'])).length*65; result.corruption+=cards.filter(c=>c.tags.includes('bucle')).length; result.notes.push('El Santo en Caché recordó una versión anterior.'); return result;}},
    {id:'simio-del-espejo', name:'El Simio del Espejo', act:4, chapter:48, symbol:'VHS◉', effect:'Mono, Doble y Ojo brillan; las escenas sin personaje pierden 20%.', intent:'Reto agresivo de presencia y reflejo.', apply(result,cards){ result.total+=cards.filter(c=>hasAny(c,['mono','doble','ojo'])).length*60; if(!cards.some(c=>c.type==='personaje')) result.total=Math.round(result.total*.8); result.notes.push('El Simio del Espejo pidió un rostro humano.'); return result;}},
    {id:'biblioteca-del-fin', name:'La Biblioteca del Fin', act:4, chapter:51, symbol:'▣∞', effect:'Cada universo distinto suma +80; repetir cinco cartas del mismo tipo resta impacto.', intent:'Jefe de colección y variedad.', apply(result,cards){ result.total+=new Set(cards.map(c=>c.universe)).size*80; const maxType=Math.max(...Object.values(countBy(cards,'type'))); if(maxType>=5) result.total=Math.round(result.total*.7); result.notes.push('La Biblioteca del Fin ordenó tus símbolos.'); return result;}}
  ];

  function chapterBoss(chapter){
    let boss = BOSSES.find(b=>b.chapter===chapter);
    if(!boss){
      const pool = BOSSES.filter(b=>b.chapter<chapter && b.id!=='fin-del-archivo');
      boss = pool[(chapter + pool.length) % pool.length] || BOSSES[0];
    }
    return boss;
  }

  function countBy(cards,key){return cards.reduce((acc,c)=>{acc[c[key]]=(acc[c[key]]||0)+1;return acc;},{});}
  function hasTag(cards, tag){return cards.some(card=>card.tags.includes(tag));}
  function hasAny(card,tags){return tags.some(tag=>card.tags.includes(tag));}

  window.U404 = window.U404 || {};
  window.U404.BOSSES = BOSSES;
  window.U404.chapterBoss = chapterBoss;
})();
