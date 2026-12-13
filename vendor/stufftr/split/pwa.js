import"./chunks/chunk-KXFDLS66.js";import{a as tt,b as et,c as ot,d as H,e as rt,f as nt,g as st}from"./chunks/chunk-KWASFMYV.js";import"./chunks/chunk-EMQHM433.js";import"./chunks/chunk-UFC5DSPF.js";import"./chunks/chunk-TZTVR7MY.js";import"./chunks/chunk-DU374IZA.js";import"./chunks/chunk-FUW42VKJ.js";import"./chunks/chunk-OMVOEDAQ.js";import{d as D,k as j}from"./chunks/chunk-RHOZB4ER.js";import"./chunks/chunk-32VBOCWE.js";import"./chunks/chunk-S64VV5MA.js";import{L as S,N as v,a as u,b as l,f as h,h as m,i as c,j as p,x as W}from"./chunks/chunk-RAW67ZOH.js";import{Ta as G}from"./chunks/chunk-UM4QNRHE.js";import"./chunks/chunk-KVMUXFPB.js";var b,V=!1,I=new Set,O=()=>{for(let t of I)t()};typeof window<"u"&&(window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),b=t,O()}),window.addEventListener("appinstalled",()=>{V=!0,b=void 0,O()}));var M=()=>typeof window<"u"&&(window.matchMedia?.("(display-mode: standalone)").matches||navigator.standalone===!0),at=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function _(){return V||M()?"installed":b?"available":at()?"manual-ios":"unavailable"}function N(t){return I.add(t),()=>{I.delete(t)}}async function x(){let t=b;if(!t)return!1;b=void 0,await t.prompt();let{outcome:e}=await t.userChoice;return O(),e==="accepted"}var A={install:"Install app",iosHeading:"Install on iPhone or iPad",iosSteps:["Open this page in Safari.","Tap Share (the square with an arrow) in the toolbar.","Choose \u201CAdd to Home Screen\u201D, then Add.","Open the app from its icon on your home screen."]};var q=u`
  :host {
    display: inline-block;
  }
  :host([hidden]) {
    display: none;
  }
  ol {
    margin: 0;
    padding-inline-start: var(--str-space-5);
    display: flex;
    flex-direction: column;
    gap: var(--str-space-2);
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface);
  }
`;var L=function(t,e,o,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,o):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(t,e,o,n);else for(var i=t.length-1;i>=0;i--)(a=t[i])&&(r=(s<3?a(r):s>3?a(e,o,r):a(e,o))||r);return s>3&&r&&Object.defineProperty(e,o,r),r},E=class extends v{constructor(){super(...arguments),this.messages={},this.variant="tonal",this._state=_()}static{this.styles=[...S,q]}get _m(){return{...A,...this.messages}}connectedCallback(){super.connectedCallback(),this._stop=N(()=>{this._state=_(),this._state==="installed"&&this.dispatchEvent(new Event("installed"))}),this._state=_()}disconnectedCallback(){this._stop?.(),super.disconnectedCallback()}updated(){this.hidden=this._state==="installed"||this._state==="unavailable"}render(){let e=this._m;return this._state==="available"?l`<button
        type="button"
        class="str-button str-${this.variant}"
        part="button"
        @click=${()=>{x()}}
      >
        ${e.install}
      </button>`:this._state==="manual-ios"?l`<str-dialog-button
        label=${e.install}
        heading=${e.iosHeading}
        variant=${this.variant}
        exportparts=${W}
      >
        <ol>
          ${e.iosSteps.map(o=>l`<li>${o}</li>`)}
        </ol>
      </str-dialog-button>`:h}};L([c({attribute:!1})],E.prototype,"messages",void 0);L([c()],E.prototype,"variant",void 0);L([p()],E.prototype,"_state",void 0);E=L([m("str-post-install")],E);var P={offline:t=>t===0?"You\u2019re offline. What you post now is kept and goes out when you\u2019re back online.":`You\u2019re offline. ${t===1?"1 post goes":`${t} posts go`} out when you\u2019re back online.`};var B=u`
  :host {
    display: block;
  }
  :host([hidden]) {
    display: none;
  }
`;var g=function(t,e,o,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,o):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(t,e,o,n);else for(var i=t.length-1;i>=0;i--)(a=t[i])&&(r=(s<3?a(r):s>3?a(e,o,r):a(e,o))||r);return s>3&&r&&Object.defineProperty(e,o,r),r},it=t=>t.state!=="draft"&&t.state!=="published",f=class extends v{constructor(){super(...arguments),this.messages={},this._online=typeof navigator>"u"?!0:navigator.onLine,this._waiting=0,this._changed=()=>{this._online=navigator.onLine,this._count()}}static{this.styles=[...S,B]}async _count(){if(this._online)return;let e=await G().catch(()=>{}),o=await(this.outbox??j()).list(e).catch(()=>[]);this._waiting=o.filter(it).length}connectedCallback(){super.connectedCallback();for(let e of["online","offline",D])window.addEventListener(e,this._changed);this._changed()}disconnectedCallback(){for(let e of["online","offline",D])window.removeEventListener(e,this._changed);super.disconnectedCallback()}updated(){this.hidden=this._online}render(){return this._online?h:l`<div class="str-message str-warning" part="container" role="status">
      ${{...P,...this.messages}.offline(this._waiting)}
    </div>`}};g([c({attribute:!1})],f.prototype,"messages",void 0);g([c({attribute:!1})],f.prototype,"outbox",void 0);g([p()],f.prototype,"_online",void 0);g([p()],f.prototype,"_waiting",void 0);f=g([m("str-post-offline")],f);var K="none",T,F=new Set,C=t=>{K=t;for(let e of F)e(t)},lt=t=>{t.waiting&&navigator.serviceWorker.controller&&C("available"),t.addEventListener("updatefound",()=>{let e=t.installing;e?.addEventListener("statechange",()=>{e.state==="installed"&&navigator.serviceWorker.controller&&C("available")})})},d=()=>({state:()=>K,subscribe:t=>(F.add(t),()=>{F.delete(t)}),apply:()=>{let t=T?.waiting;t&&(C("applying"),navigator.serviceWorker.addEventListener("controllerchange",()=>location.reload(),{once:!0}),t.postMessage(H.skipWaiting))},check:async()=>{await T?.update().catch(()=>{})}});async function Y(t="./sw.js",e={}){let o=d();if(!("serviceWorker"in navigator))return o;try{T=await navigator.serviceWorker.register(t,{type:e.type??"classic",...e.scope?{scope:e.scope}:{}}),lt(T),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&o.check()})}catch{}return o}var k={available:"A new version of the app is available.",reload:"Reload",later:"Later",applying:"Updating\u2026"};var z=u`
  :host {
    display: contents;
  }
`;var U=function(t,e,o,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,o):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(t,e,o,n);else for(var i=t.length-1;i>=0;i--)(a=t[i])&&(r=(s<3?a(r):s>3?a(e,o,r):a(e,o))||r);return s>3&&r&&Object.defineProperty(e,o,r),r},y=class extends v{constructor(){super(...arguments),this.messages={},this._state=d().state(),this._later=!1}static{this.styles=[...S,z]}get _m(){return{...k,...this.messages}}connectedCallback(){super.connectedCallback(),this._stop=d().subscribe(e=>{this._state=e}),this._state=d().state()}disconnectedCallback(){this._stop?.(),super.disconnectedCallback()}render(){let e=this._m;return this._state==="none"||this._state==="available"&&this._later?h:this._state==="applying"?l`<div class="str-snackbar" part="container" role="status">
        <span>${e.applying}</span>
      </div>`:l`<div class="str-snackbar" part="container" role="status">
      <span>${e.available}</span>
      <button
        type="button"
        class="str-button str-text str-small"
        part="button"
        @click=${()=>{this._later=!0}}
      >
        ${e.later}
      </button>
      <button
        type="button"
        class="str-button str-filled str-small"
        part="button primary"
        @click=${()=>d().apply()}
      >
        ${e.reload}
      </button>
    </div>`}};U([c({attribute:!1})],y.prototype,"messages",void 0);U([p()],y.prototype,"_state",void 0);U([p()],y.prototype,"_later",void 0);y=U([m("str-post-update")],y);var ct="stufftr-pwa",$="shares";var pt=()=>new Promise((t,e)=>{let o=indexedDB.open(ct,1);o.onupgradeneeded=()=>o.result.createObjectStore($,{keyPath:"id"}),o.onsuccess=()=>t(o.result),o.onerror=()=>e(o.error)}),X=async(t,e)=>{let o=await pt();try{return await new Promise((n,s)=>{let r=e(o.transaction($,t).objectStore($));r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)})}finally{o.close()}};async function J(t){let e=await X("readonly",o=>o.get(t));return e&&await X("readwrite",o=>o.delete(t)),e?.payload}var w="stufftr:share";function Q(t){window.dispatchEvent(new CustomEvent(w,{detail:t}))}async function R(){let t=new URL(location.href),e=t.searchParams.get("share");if(e)return t.searchParams.delete("share"),history.replaceState(history.state,"",t.href),e==="failed"?null:await J(e).catch(()=>{})??null}function Z(t){let e=o=>t(o.detail);return window.addEventListener(w,e),R().then(o=>{o&&t(o)}),()=>window.removeEventListener(w,e)}export{A as DEFAULT_INSTALL_MESSAGES,P as DEFAULT_OFFLINE_MESSAGES,k as DEFAULT_UPDATE_MESSAGES,w as SHARE_EVENT,ot as buildWebManifest,_ as installState,st as isEmptyShare,M as isStandalone,Z as onShare,x as promptInstall,d as pwaUpdates,Y as registerServiceWorker,Q as shareIntoPage,tt as shareTargetEntry,rt as sharedLinks,nt as sharedText,R as takeSharedPayload,et as themeColorMeta};
//# sourceMappingURL=pwa.js.map
