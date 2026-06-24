(function(){
  'use strict';

  const $ = (sel, root=document)=>root.querySelector(sel);
  const $$ = (sel, root=document)=>Array.from(root.querySelectorAll(sel));

  const ART_PALETTES = {
    omega: {a:'#ff5c67', b:'#ffd0d0', c:'#5d0e16', glow:'rgba(255,92,103,.38)'},
    puerta404: {a:'#62d3ff', b:'#c9f6ff', c:'#10243a', glow:'rgba(98,211,255,.38)'},
    mono: {a:'#ffb15c', b:'#ffe3b5', c:'#43210c', glow:'rgba(255,177,92,.36)'},
    evangelio: {a:'#dec27a', b:'#fff1c9', c:'#332612', glow:'rgba(222,194,122,.36)'},
    neutral: {a:'#9f9fb7', b:'#ececff', c:'#222433', glow:'rgba(159,159,183,.32)'}
  };

  function showScreen(name){
    $$('.screen').forEach(screen=>screen.classList.remove('active'));
    const target = $(`#screen-${name}`);
    if(target){ target.classList.add('active'); }
    window.scrollTo({top:0,behavior:'smooth'});
  }

  function toast(message){
    const node = $('#toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(()=>node.classList.remove('show'), 2600);
  }

  function modal(title, bodyHTML, actions=[]){
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = bodyHTML;
    const actionsNode = $('#modalActions');
    actionsNode.innerHTML = '';
    actions.forEach(action=>{
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn ${action.className || ''}`.trim();
      btn.textContent = action.label;
      btn.addEventListener('click',()=>{
        if(action.onClick) action.onClick();
        if(action.close !== false) closeModal();
      });
      actionsNode.appendChild(btn);
    });
    $('#modal').classList.remove('hidden');
  }

  function closeModal(){ $('#modal').classList.add('hidden'); }

  function slug(value){
    return String(value || 'x').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-');
  }

  function rarityClass(rarity){
    return `rarity-${slug(rarity)}`;
  }

  function universePalette(card){
    return ART_PALETTES[card.universe] || ART_PALETTES.neutral;
  }

  function primaryGlyph(card){
    const tagToGlyph = [
      ['vigilancia','◉'],['máquina','⌘'],['archivo','▣'],['puerta','▥'],['señal','⌁'],['bucle','↻'],['vhs','▭'],['mono','◓'],['sangre','✦'],['mutación','✧'],['fe','✝'],['nombre','✢'],['ángel','✦'],['ojo','◉'],['ruina','◌']
    ];
    for(const [tag,glyph] of tagToGlyph){ if(card.tags && card.tags.includes(tag)) return glyph; }
    return card.symbol || '◇';
  }

  function secondaryGlyph(card){
    if(card.tags.includes('archivo')) return '▤';
    if(card.tags.includes('noche')) return '☾';
    if(card.tags.includes('familia')) return '⌂';
    if(card.tags.includes('glitch')) return '⋰';
    if(card.tags.includes('ritual')) return '☉';
    return card.type === 'personaje' ? '◌' : card.type === 'lugar' ? '⌂' : card.type === 'evento' ? '✦' : '◇';
  }

  function artPattern(card){
    const key = `${card.id}-${card.name}`;
    let total = 0;
    for(let i=0;i<key.length;i++) total = (total + key.charCodeAt(i) * (i+3)) % 9973;
    return total;
  }

  function cardArtSVG(card){
    const palette = universePalette(card);
    const uid = slug(card.id);
    const seed = artPattern(card);
    const g1 = primaryGlyph(card);
    const g2 = secondaryGlyph(card);
    const angle = (seed % 48) + 8;
    const orbX = 25 + (seed % 55);
    const orbY = 18 + (seed % 25);
    const smalls = [
      [15 + (seed % 14), 78 - (seed % 12), 5 + (seed % 4)],
      [85 - (seed % 20), 72 - (seed % 15), 4 + (seed % 3)],
      [20 + (seed % 10), 18 + (seed % 16), 3 + (seed % 2)]
    ];
    return `
      <svg viewBox="0 0 100 70" aria-hidden="true" focusable="false" class="card-art-svg">
        <defs>
          <linearGradient id="grad-${uid}" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stop-color="${palette.a}" />
            <stop offset="100%" stop-color="${palette.c}" />
          </linearGradient>
          <radialGradient id="halo-${uid}" cx="45%" cy="22%" r="58%">
            <stop offset="0%" stop-color="${palette.b}" stop-opacity=".95" />
            <stop offset="55%" stop-color="${palette.a}" stop-opacity=".18" />
            <stop offset="100%" stop-color="${palette.c}" stop-opacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="100" height="70" rx="10" fill="url(#grad-${uid})" opacity=".86"/>
        <rect x="1.5" y="1.5" width="97" height="67" rx="8.5" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1" />
        <circle cx="${orbX}" cy="${orbY}" r="18" fill="url(#halo-${uid})" />
        <path d="M5 ${56-angle/3} C 24 ${14+angle/3}, 44 ${62-angle/4}, 95 16" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M8 52 C 26 ${60-angle/5}, 52 12, 94 58" fill="none" stroke="rgba(255,255,255,.1)" stroke-width=".8" stroke-linecap="round"/>
        <text x="50" y="40" text-anchor="middle" font-size="28" font-weight="800" fill="rgba(255,255,255,.92)">${escapeHTML(g1)}</text>
        <text x="72" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="rgba(255,255,255,.7)">${escapeHTML(g2)}</text>
        ${smalls.map(([cx,cy,r])=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(255,255,255,.15)"/>`).join('')}
      </svg>`;
  }

  function renderCard(card, opts={}){
    const selected = opts.selected ? 'selected' : '';
    const selectable = opts.selectable ? 'selectable' : '';
    const compact = opts.compact ? 'compact' : '';
    const indexAttr = Number.isInteger(opts.index) ? `data-card-index="${opts.index}"` : '';
    const accentClass = `universe-${card.universe || 'neutral'}`;
    const delay = Math.max(0, Math.min(12, Number(opts.index ?? 0))) * 28;
    const symbol = escapeHTML(card.symbol || '?');
    const rarity = escapeHTML(card.rarity || '');
    const foil = ['rara','mítica'].includes(card.rarity) ? '<div class="foil"></div>' : '';
    return `<button type="button" class="card ${accentClass} ${rarityClass(card.rarity)} ${selected} ${selectable} ${compact}" style="--delay:${delay}ms; --card-accent:${universePalette(card).a}; --card-glow:${universePalette(card).glow};" ${indexAttr} data-symbol="${symbol}" data-universe="${escapeHTML(card.universe || '')}" data-rarity="${escapeHTML(card.rarity || '')}" aria-pressed="${!!opts.selected}" aria-label="${escapeHTML(card.name)}. Impacto ${card.impact}, eco ${card.eco}, corrupción ${card.corruption}">
      ${foil}
      <div class="card-topline"><span class="micro-pill">${escapeHTML(card.universeName || '')}</span><span class="micro-pill muted">${escapeHTML(card.type || '')}</span></div>
      <div class="card-art-wrap">
        ${cardArtSVG(card)}
        <div class="card-sigil" aria-hidden="true">${symbol}</div>
      </div>
      <div class="card-header">
        <div><div class="card-title">${escapeHTML(card.name)}</div></div>
        <span class="rarity">${rarity}</span>
      </div>
      <p class="card-text">${escapeHTML(card.text || '')}</p>
      <div class="card-stats"><span>Impacto ${card.impact}</span><span>Eco +${card.eco}</span><span>Corr ${card.corruption}</span></div>
      <div class="card-quote">“${escapeHTML(card.quote || '')}”</div>
    </button>`;
  }

  function renderTags(items, hot=false){
    if(!items || !items.length) return '<span class="tag-list empty">Ninguna</span>';
    return items.map(item=>`<span class="tag ${hot?'hot':''}">${escapeHTML(item)}</span>`).join('');
  }

  function escapeHTML(value){
    return String(value).replace(/[&<>'"]/g, char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  }

  function downloadText(filename, text){
    const blob = new Blob([text], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
  }

  function filePrompt(){
    return new Promise((resolve,reject)=>{
      const input = document.createElement('input');
      input.type = 'file'; input.accept = 'application/json,.json';
      input.addEventListener('change',()=>{
        const file = input.files && input.files[0];
        if(!file) return reject(new Error('No se eligió archivo'));
        const reader = new FileReader();
        reader.onload = ()=>resolve(String(reader.result || ''));
        reader.onerror = ()=>reject(reader.error || new Error('Error leyendo archivo'));
        reader.readAsText(file);
      });
      input.click();
    });
  }

  function enhanceInteractiveCards(root=document){
    $$('.card.selectable', root).forEach(card=>{
      if(card.dataset.enhanced === '1') return;
      card.dataset.enhanced = '1';
      card.addEventListener('pointermove', event=>{
        if(window.matchMedia('(pointer: coarse)').matches) return;
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) - 0.5;
        const y = ((event.clientY - rect.top) / rect.height) - 0.5;
        card.style.transform = `translateY(-6px) rotateX(${(-y*6).toFixed(2)}deg) rotateY(${(x*8).toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', ()=>{
        card.style.transform = '';
      });
    });
  }

  function impactBurst(text, kind='neutral'){
    const layer = $('#burstLayer');
    if(!layer) return;
    const badge = document.createElement('div');
    badge.className = `impact-burst ${kind}`;
    badge.textContent = text;
    layer.appendChild(badge);
    requestAnimationFrame(()=>badge.classList.add('show'));
    setTimeout(()=>{
      badge.classList.remove('show');
      setTimeout(()=>badge.remove(), 500);
    }, 1300);
  }

  window.U404 = window.U404 || {};
  window.U404.ui = {$,$$,showScreen,toast,modal,closeModal,renderCard,renderTags,escapeHTML,downloadText,filePrompt,enhanceInteractiveCards,impactBurst};
})();
