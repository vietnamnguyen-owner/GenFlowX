/* GenFlowX: one preference store and navigation shell for every page. */
(function(){
  'use strict';
  const keys={language:'genflowx_site_language',theme:'genflowx_site_theme'};
  // A real cross-document Features link must land before the first visible
  // Home paint. Keep browser history restoration untouched on back/forward.
  const featureEntry=location.hash==='#features' &&
    (performance.getEntriesByType('navigation')[0]?.type||'navigate')==='navigate';
  let entryTimer=0,localScrollTimer=0;
  if(featureEntry){
    document.documentElement.classList.add('feature-entry-pending');
    // Fail open even if a browser cannot resolve its font readiness.
    entryTimer=setTimeout(finishFeatureEntry,2500);
  }
  function finishFeatureEntry(){
    const html=document.documentElement;
    if(!html.classList.contains('feature-entry-pending'))return;
    const target=document.getElementById('features');
    if(target)target.scrollIntoView({behavior:'auto',block:'start'});
    updateLandingNav();
    html.classList.remove('feature-entry-pending');
    clearTimeout(entryTimer);
  }
  function clearLocalScroll(){
    document.documentElement.classList.remove('local-anchor-scroll');
    clearTimeout(localScrollTimer);
  }
  function localAnchorScroll(event){
    const a=event.target.closest('a[href]');
    if(!a||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
    const url=new URL(a.href,location.href);
    if(url.protocol!==location.protocol||url.host!==location.host||url.pathname!==location.pathname||url.search!==location.search||!url.hash||url.hash==='#main-content')return;
    let key;try{key=decodeURIComponent(url.hash.slice(1))}catch{return}
    if(!document.getElementById(key))return;
    clearLocalScroll();document.documentElement.classList.add('local-anchor-scroll');
    localScrollTimer=setTimeout(clearLocalScroll,1500);
  }
  const localFile=location.protocol==='file:';
  const directory=location.pathname.slice(0,location.pathname.lastIndexOf('/')+1);
  const valid=(k,v)=>k==='language'?['en','vi'].includes(v):['light','dark'].includes(v);
  const defaults={language:'en',theme:'light'};
  let prefs={...defaults};
  function read(){
    const query=new URLSearchParams(location.search);
    let tabPrefs={};
    if(localFile)try{
      const data=JSON.parse(window.name);
      if(data.genflowxPreview===directory)tabPrefs=data.preferences||{};
    }catch{}
    for(const k of Object.keys(keys)){
      let value;
      try{value=localStorage.getItem(keys[k])}catch{}
      // file:// storage varies between browsers. Propagate only these two
      // non-sensitive preferences between extracted local HTML pages.
      if(localFile)value=tabPrefs[k]||query.get(k)||value;
      if(window.__GF_PREVIEW_PREFS__&&valid(k,window.__GF_PREVIEW_PREFS__[k]))value=window.__GF_PREVIEW_PREFS__[k];
      prefs[k]=valid(k,value)?value:defaults[k];
    }
    applyRoot();
  }
  function applyRoot(){
    document.documentElement.lang=prefs.language;
    document.documentElement.dataset.theme=prefs.theme;
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=prefs.theme==='dark'?'#111015':'#ffffff';
  }
  function persist(){
    if(window.__GF_PREVIEW_PREFS__)window.__GF_PREVIEW_PREFS__={...prefs};
    for(const k of Object.keys(keys))try{localStorage.setItem(keys[k],prefs[k])}catch{}
    if(localFile){
      try{window.name=JSON.stringify({genflowxPreview:directory,preferences:prefs})}catch{}
      try{
        const url=new URL(location.href);
        for(const k of Object.keys(keys))url.searchParams.set(k,prefs[k]);
        history.replaceState(history.state,'',url.href);
      }catch{}
    }
  }
  function render(){
    applyRoot();
    const vi=prefs.language==='vi',dark=prefs.theme==='dark';
    document.querySelectorAll('[data-l],[data-lang-block]').forEach(el=>{
      el.hidden=(el.dataset.l||el.dataset.langBlock)!==prefs.language;
    });
    const lang=document.getElementById('language-toggle'),theme=document.getElementById('theme');
    if(lang){
      lang.textContent=vi?'VIE':'ENG';
      lang.setAttribute('aria-label',vi?'Chuyển sang tiếng Anh':'Switch to Vietnamese');
    }
    if(theme){
      theme.setAttribute('aria-label',dark?(vi?'Chuyển sang chế độ sáng':'Switch to light mode'):(vi?'Chuyển sang chế độ tối':'Switch to dark mode'));
      theme.setAttribute('aria-pressed',String(dark));
      theme.querySelector('[data-icon="light"]').hidden=dark;
      theme.querySelector('[data-icon="dark"]').hidden=!dark;
    }
    document.querySelector('.site-logo')?.setAttribute('aria-label',vi?'Trang chủ GenFlowX':'GenFlowX home');
    document.querySelector('#nav')?.setAttribute('aria-label',vi?'Điều hướng chính':'Main navigation');
    document.querySelector('.guide-sidebar nav')?.setAttribute('aria-label',vi?'Chủ đề hướng dẫn':'Guide topics');
    document.querySelectorAll('.doc-outline').forEach(n=>n.setAttribute('aria-label',vi?'Các mục trên trang':'Page sections'));
    document.querySelector('.article-next')?.setAttribute('aria-label',vi?'Chủ đề liên quan':'Related topics');
    const menu=document.getElementById('menu');
    if(menu)menu.setAttribute('aria-label',menu.getAttribute('aria-expanded')==='true'?(vi?'Đóng menu':'Close menu'):'Menu');
    if(document.body.classList.contains('interior-page')){
      const heading=document.querySelector('main h1 [data-l]:not([hidden])');
      if(heading)document.title=heading.textContent+' | GenFlowX';
    }
    document.dispatchEvent(new CustomEvent('genflowx:preferences',{detail:{...prefs}}));
    updateLinks();
    scheduleLandingNav();
  }
  function updateLinks(){
    if(!localFile)return;
    document.querySelectorAll('a[href]').forEach(a=>{
      const href=a.getAttribute('href');
      if(!href||href.startsWith('#'))return;
      let u;try{u=new URL(href,location.href)}catch{return}
      if(u.protocol!=='file:'||u.pathname.slice(0,u.pathname.lastIndexOf('/')+1)!==directory||!u.pathname.endsWith('.html'))return;
      for(const k of Object.keys(keys))u.searchParams.set(k,prefs[k]);
      // Keep links portable rather than embedding the local extraction path.
      a.setAttribute('href',u.pathname.slice(directory.length)+u.search+u.hash);
    });
  }
  function menuOpen(open,focus=false){
    const nav=document.getElementById('nav'),menu=document.getElementById('menu');
    if(!nav||!menu)return;
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?(prefs.language==='vi'?'Đóng menu':'Close menu'):'Menu');
    menu.querySelector('[data-icon="closed"]').hidden=open;
    menu.querySelector('[data-icon="open"]').hidden=!open;
    if(focus)menu.focus();
  }
  // Landing sections share the Home document. Use actual section geometry, not the
  // URL hash alone: manual scroll, scroll restoration and deep links stay in sync.
  let navFrame=0;
  function updateLandingNav(){
    navFrame=0;
    const features=document.getElementById('features'),header=document.querySelector('.site-header');
    if(!features||!header||document.body.classList.contains('interior-page'))return;
    const home=document.querySelector('#nav a[href="#top"]'),feature=document.querySelector('#nav a[href="#features"]');
    if(!home||!feature)return;
    // Target scroll-margin aligns the anchor below the sticky header at a 14px gap.
    const active=features.getBoundingClientRect().top<=header.getBoundingClientRect().bottom+24;
    if(active){home.removeAttribute('aria-current');feature.setAttribute('aria-current','location')}
    else{feature.removeAttribute('aria-current');home.setAttribute('aria-current','page')}
  }
  function scheduleLandingNav(){
    if(!navFrame)navFrame=requestAnimationFrame(updateLandingNav);
  }
  function goLegacy(){
    let key;try{key=decodeURIComponent(location.hash.slice(1))}catch{return}
    if(!key||document.getElementById(key))return;
    const target=Array.from(document.querySelectorAll('[data-legacy-hashes]')).find(el=>el.dataset.legacyHashes.split(' ').includes(key));
    if(!target)return;
    try{
      const u=new URL(location.href);u.hash=target.id;history.replaceState(history.state,'',u.href);
    }catch{}
    target.scrollIntoView({behavior:'auto',block:'start'});
  }
  read();
  window.Site={
    get language(){return prefs.language},
    get theme(){return prefs.theme},
    closeMenu:()=>menuOpen(false),
    refresh:()=>{read();render()},
    acceptPreviewPreferences:(next)=>{for(const k of Object.keys(keys))if(valid(k,next[k]))prefs[k]=next[k];persist();render()},
  };
  document.addEventListener('DOMContentLoaded',()=>{
    const menu=document.getElementById('menu');
    document.getElementById('language-toggle').addEventListener('click',()=>{prefs.language=prefs.language==='en'?'vi':'en';persist();render()});
    document.getElementById('theme').addEventListener('click',()=>{prefs.theme=prefs.theme==='light'?'dark':'light';persist();render()});
    menu.addEventListener('click',()=>menuOpen(menu.getAttribute('aria-expanded')!=='true'));
    document.getElementById('nav').addEventListener('click',e=>{if(e.target.closest('a'))menuOpen(false)});
    document.addEventListener('click',e=>{if(!e.target.closest('#menu,#nav'))menuOpen(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){menuOpen(false,true)}});
    const mq=matchMedia('(max-width:820px)');
    mq.addEventListener('change',()=>menuOpen(false));
    // Hash targets are unique and language-independent; old localized links
    // from the current published site still land at the intended section.
    render();goLegacy();scheduleLandingNav();
    if(featureEntry){
      const target=document.getElementById('features');
      if(target)target.scrollIntoView({behavior:'auto',block:'start'});
      Promise.resolve(document.fonts?.ready).then(finishFeatureEntry,finishFeatureEntry);
    }
    document.addEventListener('click',localAnchorScroll,true);

    document.querySelectorAll('a[href="#main-content"]').forEach(a=>a.addEventListener('click',()=>document.getElementById('main-content').focus({preventScroll:true})));
  });
  window.addEventListener('pageshow',()=>{clearLocalScroll();read();render();menuOpen(false);goLegacy();scheduleLandingNav()});
  window.addEventListener('scrollend',clearLocalScroll);
  window.addEventListener('hashchange',()=>{goLegacy();scheduleLandingNav()});
  window.addEventListener('popstate',scheduleLandingNav);
  window.addEventListener('scroll',scheduleLandingNav,{passive:true});
  window.addEventListener('resize',scheduleLandingNav);
  window.addEventListener('load',scheduleLandingNav);
  window.addEventListener('storage',e=>{if(Object.values(keys).includes(e.key)&&!localFile){read();render()}});
})();
