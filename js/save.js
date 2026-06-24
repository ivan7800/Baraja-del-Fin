(function(){
  'use strict';
  const KEY = 'u404_baraja_del_fin_v1';
  const SETTINGS = 'u404_settings_v1';

  function load(){
    try{return JSON.parse(localStorage.getItem(KEY) || 'null');}
    catch(e){return null;}
  }
  function save(state){
    try{
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    }catch(error){
      console.warn('No se pudo guardar la partida local:', error);
      return false;
    }
  }
  function clear(){localStorage.removeItem(KEY); localStorage.removeItem(SETTINGS);}
  function loadSettings(){
    try{return JSON.parse(localStorage.getItem(SETTINGS) || '{}');}
    catch(e){return {};}
  }
  function saveSettings(settings){
    try{ localStorage.setItem(SETTINGS, JSON.stringify(normalizeSettings(settings))); }
    catch(error){ console.warn('No se pudieron guardar los ajustes:', error); }
  }
  function exportData(){
    return JSON.stringify({save:load(), settings:loadSettings(), exportedAt:new Date().toISOString()}, null, 2);
  }
  function importData(text){
    const parsed = JSON.parse(text);
    if(!parsed || typeof parsed !== 'object') throw new Error('Archivo de guardado inválido');
    if(parsed.save){
      const safe = normalizeSave(parsed.save);
      save(safe);
    }
    if(parsed.settings) saveSettings(parsed.settings);
    return parsed;
  }

  function normalizeSettings(settings){
    const allowedThemes = new Set(['omega','glitch','mono','evangelio','archivo','nocturne','santadria','angelus']);
    return {
      theme: allowedThemes.has(settings.theme) ? settings.theme : 'omega',
      music: !!settings.music,
      sfx: settings.sfx !== false
    };
  }

  function normalizeSave(input){
    const U = window.U404 || {};
    const validId = id => typeof id === 'string' && U.CARD_BY_ID && U.CARD_BY_ID[id];
    const validIds = arr => Array.isArray(arr) ? arr.filter(validId) : [];
    const decks = U.STARTER_DECKS || {};
    const deckId = decks[input.deckId] ? input.deckId : 'omega';
    const starter = decks[deckId] || {cards:[], startSanity:9};
    return {
      version: 2,
      seed: String(input.seed || `${deckId}-importado`),
      daily: !!input.daily,
      dailyEvent: input.dailyEvent && U.events && U.events.get(input.dailyEvent.id) ? input.dailyEvent : null,
      deckId,
      chapter: clamp(Number(input.chapter) || 1, 1, 39),
      act: clamp(Number(input.act) || 1, 1, 4),
      target: Math.max(1, Number(input.target) || 5500),
      chapterScore: Math.max(0, Number(input.chapterScore) || 0),
      totalScore: Math.max(0, Number(input.totalScore) || 0),
      sanity: clamp(Number(input.sanity) || starter.startSanity || 9, 0, 20),
      maxSanity: clamp(Number(input.maxSanity) || starter.startSanity || 9, 1, 20),
      coins: clamp(Number(input.coins) || 0, 0, 9999),
      deck: validIds(input.deck).length ? validIds(input.deck) : starter.cards.slice(),
      drawPile: validIds(input.drawPile),
      discard: validIds(input.discard),
      hand: validIds(input.hand),
      selected: [],
      relics: Array.isArray(input.relics) ? input.relics.filter(id=>U.shop && U.shop.getRelic(id)) : [],
      curses: Array.isArray(input.curses) ? input.curses.filter(id=>U.shop && U.shop.getCurse(id)) : [],
      cursedCards: validIds(input.cursedCards),
      shopItems: [],
      rewardChoices: [],
      discoveredCards: [...new Set(validIds(input.discoveredCards).concat(validIds(input.deck)))],
      discoveredCombos: Array.isArray(input.discoveredCombos) ? input.discoveredCombos.filter(id=>U.COMBOS && U.COMBOS.some(c=>c.id===id)) : [],
      log: Array.isArray(input.log) ? input.log.slice(0,80) : ['Partida importada.'],
      freePurge: !!input.freePurge,
      over: !!input.over,
      won: !!input.won
    };
  }

  function clamp(n,min,max){return Math.max(min, Math.min(max, n));}

  window.U404 = window.U404 || {};
  window.U404.storage = {load,save,clear,loadSettings,saveSettings,exportData,importData};
})();
