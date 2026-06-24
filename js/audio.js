(function(){
  'use strict';
  let ctx, master, droneA, droneB, lfo, musicOn=false, sfxOn=true, audioAvailable=true;

  function getAudioCtor(){
    return window.AudioContext || window.webkitAudioContext || null;
  }

  function ensureCtx(){
    if(!audioAvailable) return false;
    if(!ctx){
      const AudioCtor = getAudioCtor();
      if(typeof AudioCtor !== 'function'){
        audioAvailable = false;
        return false;
      }
      try{
        ctx = new AudioCtor();
        master = ctx.createGain();
        master.gain.value = 0.035;
        master.connect(ctx.destination);
      }catch(error){
        audioAvailable = false;
        ctx = null;
        master = null;
        return false;
      }
    }
    if(ctx.state==='suspended' && typeof ctx.resume === 'function') ctx.resume().catch(()=>{});
    return true;
  }

  function startMusic(){
    if(!ensureCtx()) return;
    if(musicOn) return;
    musicOn = true;
    try{
      droneA = ctx.createOscillator();
      droneB = ctx.createOscillator();
      lfo = ctx.createOscillator();
      const gainA = ctx.createGain();
      const gainB = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      gainA.gain.value = .42;
      gainB.gain.value = .22;
      droneA.type = 'sawtooth'; droneA.frequency.value = 55;
      droneB.type = 'triangle'; droneB.frequency.value = 82.41;
      lfo.frequency.value = .06;
      lfo.connect(filter.frequency);
      droneA.connect(gainA); droneB.connect(gainB);
      gainA.connect(filter); gainB.connect(filter);
      filter.connect(master);
      droneA.start(); droneB.start(); lfo.start();
    }catch(error){
      stopMusic();
      audioAvailable = false;
    }
  }

  function stopMusic(){
    [droneA, droneB, lfo].forEach(o=>{try{o && o.stop();}catch(e){}});
    droneA = droneB = lfo = null;
    musicOn = false;
  }

  function setMusic(value){ value ? startMusic() : stopMusic(); }
  function setSfx(value){ sfxOn = !!value; }

  function blip(type='card'){
    if(!sfxOn || !ensureCtx()) return;
    try{
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = type==='fail'?180:type==='win'?720:420;
      osc.type = type==='fail'?'sawtooth':'triangle';
      osc.frequency.value = type==='fail'?96:type==='win'?520:240;
      gain.gain.setValueAtTime(0.0001,ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(type==='win'?0.065:0.035,ctx.currentTime+0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+0.22);
      osc.connect(filter); filter.connect(gain); gain.connect(master || ctx.destination);
      osc.start(); osc.stop(ctx.currentTime+0.24);
    }catch(error){
      audioAvailable = false;
    }
  }

  window.U404 = window.U404 || {};
  window.U404.audio = {setMusic,setSfx,blip};
})();
