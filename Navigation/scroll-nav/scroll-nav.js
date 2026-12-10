/* KINEX.js component — Scroll Nav (id: scroll-nav)
   A sticky bar that hides on the way down, returns on the way up, and tracks scroll progress.
   Load kinex.js from the CDN and use: <div data-kinex="scroll-nav">
   This is the registry entry: css + markup + groups, and on() when the component needs JS. */
const COMPONENT={
 'scroll-nav':{name:'Scroll Nav',hint:'Scroll the page to hide and reveal it',desc:'A sticky bar that hides on the way down, returns on the way up, and tracks scroll progress.',cat:'Navigation',
  inner:'<b>KINEX<i>.js</i></b>\n  <nav><a href="#work">Work</a><a href="#about">About</a><a href="#pricing">Pricing</a></nav>\n  <a class="kx-cta" href="#start">Start free</a>',
  /* kinex.js: paste the css AND the kinex function below */
  css:`/* kinex.js: paste this css */
.kx-snav{--kx-bg:#0b0b0fcc;--kx-fg:#f5f5f7;--kx-mute:#9a9aa6;--kx-accent:#30d158;--kx-radius:16px;position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:1.3rem;box-sizing:border-box;width:100%;padding:.72rem 1rem;border-radius:var(--kx-radius);background:var(--kx-bg);border:1px solid #ffffff17;box-shadow:0 12px 32px #00000066;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font-family:inherit;overflow:hidden;transition:transform .45s cubic-bezier(.2,.9,.3,1),opacity .3s}
.kx-snav.kx-hide{transform:translateY(-130%);opacity:.3}
.kx-snav>b{font-family:inherit;font-size:.95rem;font-weight:800;letter-spacing:-.01em;color:var(--kx-fg);white-space:nowrap}
.kx-snav>b i{font-style:normal;color:var(--kx-accent)}
.kx-snav nav{display:flex;gap:.1rem;margin-left:auto}
.kx-snav nav a{padding:.5em .85em;border-radius:9px;color:var(--kx-mute);font-family:inherit;font-size:.85rem;font-weight:600;text-decoration:none;transition:color .2s,background .2s;outline:none}
.kx-snav nav a:hover,.kx-snav nav a:focus-visible{color:var(--kx-fg);background:#ffffff0f}
.kx-snav .kx-cta{padding:.55em 1em;border-radius:9px;background:var(--kx-accent);color:#05130a;font-family:inherit;font-size:.82rem;font-weight:800;text-decoration:none;white-space:nowrap;transition:filter .2s,transform .2s}
.kx-snav .kx-cta:hover{filter:brightness(1.08);transform:translateY(-1px)}
.kx-snav::after{content:'';position:absolute;left:0;bottom:0;height:2px;width:100%;transform:scaleX(var(--kx-p,0));transform-origin:left;background:linear-gradient(90deg,var(--kx-accent),color-mix(in srgb,var(--kx-accent) 20%,transparent))}
@media(prefers-reduced-motion:reduce){.kx-snav{transition:none!important}}
@media(max-width:620px){.kx-snav nav{display:none}}`,
  html:'<div class="kx-snav"><b>KINEX<i>.js</i></b><nav><a href="#work">Work</a><a href="#about">About</a><a href="#pricing">Pricing</a></nav><a class="kx-cta" href="#start">Start free</a></div>',
  /* kinex.js: paste the scroll function below into the runtime table under the key "scroll-nav" */
  on:n=>{let last=window.scrollY||0;
   const onScroll=()=>{const y=window.scrollY||0,doc=document.documentElement,max=Math.max(1,doc.scrollHeight-window.innerHeight);
    n.style.setProperty('--kx-p',Math.min(1,Math.max(0,y/max)).toFixed(3));
    n.classList.toggle('kx-hide',y>last&&y>90);last=y};
   addEventListener('scroll',onScroll,{passive:true});onScroll()},
  groups:[
   {g:'Bar',f:[{l:'Background',v:'--kx-bg',t:'color',d:'#0b0b0f'},{l:'Text',v:'--kx-fg',t:'color',d:'#f5f5f7'},{l:'Links',v:'--kx-mute',t:'color',d:'#9a9aa6'},{l:'Accent',v:'--kx-accent',t:'color',d:'#30d158'}]},
   {g:'Shape',f:[{l:'Corners',v:'--kx-radius',t:'range',min:0,max:30,d:16,u:'px'}]}]}
}
