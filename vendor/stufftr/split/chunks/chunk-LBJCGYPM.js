import{d as Bt,e as He,f as zt,g as Ht,h as rt,i as B,j as q,k as xt,l as Xe,m as K,n as Ze,o as G,p as ts,q as kt,r as nt,s as ns,t as as,u as cs,w as ls,y as ps,z as gs}from"./chunk-BZJRDOGX.js";import{b as Be,c as ze}from"./chunk-JAGHQBXW.js";import{b as We,c as Wt,d as qt,e as Kt,f as $t,g as qe,h as Ke,i as Ge,j as Ve}from"./chunk-FWYY7E7F.js";import{b as ds}from"./chunk-C25X37LG.js";import{a as Ne,c as hs,d as us,e as fs,f as ms}from"./chunk-DSFFN75P.js";import{a as Je,b as Qe}from"./chunk-KGJ6QQDT.js";import{b as Ae,c as Fe,d as Le,e as je,f as Ie,g as Re,h as Me,j as W,k as Ue}from"./chunk-ETAS3QH3.js";import{a as V,b as rs,c as Pt}from"./chunk-KSQ75ODT.js";import{a as tt,b as Ct,c as Et}from"./chunk-XEWPHXXH.js";import{a as $,b as es,c as Gt,d as St,e as ss,f as is,g as os}from"./chunk-OAIK2JFI.js";import{c as De}from"./chunk-QP2N4DKY.js";import{a as P}from"./chunk-VVDLXSLV.js";import{a as Ye}from"./chunk-IAMEMHRM.js";import{f as Oe,h as Te}from"./chunk-AXLRCMBS.js";import{k as Ee}from"./chunk-2NCJX3R4.js";import{e as wt,f as Se,p as Ce}from"./chunk-4Z2NAEWO.js";import{a as Pe}from"./chunk-Q2K5SAAQ.js";import{b as Z,c as U,d as be,e as we,f as yt,g as ot}from"./chunk-C4QAO7CR.js";import{a as _t,b as Q,c as X}from"./chunk-VIQ7L2FZ.js";import{f as me}from"./chunk-FRCOT7PS.js";import{h as ge}from"./chunk-FB4YXUDO.js";import{c as gt}from"./chunk-AINQYMKR.js";import{d as ke}from"./chunk-36RCAI7N.js";import{a as vt}from"./chunk-HKC2O3SH.js";import{b as Mt,d as Ut}from"./chunk-FUW42VKJ.js";import{a as xe}from"./chunk-OMVOEDAQ.js";import{a as $e,f as bt}from"./chunk-RHOZB4ER.js";import{L as C,N as T,a as A,b as c,e as z,f as l,h as S,i as p,j as u,k as ve,p as H,q as _e,r as ye,x as Rt}from"./chunk-RAW67ZOH.js";import{F as J,Ia as mt,Oa as I,Qa as ue,Ta as it,Va as fe,h as he}from"./chunk-UM4QNRHE.js";var F=s=>new Promise((t,e)=>{s.onsuccess=()=>t(s.result),s.onerror=()=>e(s.error)}),pi=async s=>{await bt(s);let t=indexedDB.open(s,1);return t.onupgradeneeded=()=>{let e=t.result;e.createObjectStore("conversations",{keyPath:"id"}),e.createObjectStore("messages",{keyPath:["conversation","id"]}).createIndex("conversation","conversation"),e.createObjectStore("known")},F(t)};function vs(s){let t,e=async(i,o)=>(t??=pi(`stufftr-chat:${s}`),(await t).transaction(i,o).objectStore(i));return{conversations:async()=>await F((await e("conversations","readonly")).getAll()),putConversation:async i=>{await F((await e("conversations","readwrite")).put(i))},messages:async i=>{let o=await e("messages","readonly"),r=i===void 0?o.getAll():o.index("conversation").getAll(i);return await F(r)},putMessage:async i=>{await F((await e("messages","readwrite")).put(i))},removeMessage:async(i,o)=>{await F((await e("messages","readwrite")).delete([i,o]))},removeConversation:async i=>{await F((await e("conversations","readwrite")).delete(i));let o=IDBKeyRange.bound([i],[i,[]]);await F((await e("messages","readwrite")).delete(o))},isKnown:async i=>await F((await e("known","readonly")).getKey(i))!==void 0,markKnown:async i=>{await F((await e("known","readwrite")).put(1,i))},clear:async()=>{for(let i of["conversations","messages","known"])await F((await e(i,"readwrite")).clear())}}}var _s=()=>{let s=window.nostr?.nip44;if(!s)throw new Error("Your signer can't encrypt messages (NIP-44)");return s};var ys=()=>({getPublicKey:it,signEvent:async s=>await ue({...s,pubkey:await it()},{exact:!0}),nip44:{encrypt:async(s,t)=>_s().encrypt(s,t),decrypt:async(s,t)=>_s().decrypt(s,t)}});var at=s=>new Promise((t,e)=>{s.onsuccess=()=>t(s.result),s.onerror=()=>e(s.error)}),Vt="files",ct="stufftr:chat-files",Ot=async s=>{await bt("stufftr-chat-files");let t=indexedDB.open("stufftr-chat-files",1);return t.onupgradeneeded=()=>{t.result.createObjectStore(Vt,{keyPath:"id",autoIncrement:!0})},(await at(t)).transaction(Vt,s).objectStore(Vt)},Yt=()=>!navigator.onLine||Ce()&&$e().wifi===!1,Jt=async s=>(await at((await Ot("readonly")).getAll())).filter(e=>e.pubkey===s);async function Qt(s){for(let{id:t}of await Jt(s))t!==void 0&&await at((await Ot("readwrite")).delete(t))}var bs=async(s,t)=>(await Jt(s.pubkey)).filter(e=>e.conversation===t).length;async function ws(s,t,e){let i={pubkey:s.pubkey,conversation:t,file:e};await at((await Ot("readwrite")).add(i)),window.dispatchEvent(new Event(ct))}async function Xt(s,t=!1){let e=async()=>{for(let{id:i,conversation:o,file:r}of await Jt(s.pubkey)){if(!t&&Yt())return;!(await Je(s,o,r)).success||i===void 0||(await at((await Ot("readwrite")).delete(i)),window.dispatchEvent(new Event(ct)))}};navigator.locks?await navigator.locks.request(`stufftr-chat-files:${s.pubkey}`,e):await e()}var di=1440*60;async function hi(s){let t=Date.now()/1e3-di;for(let{conversation:e}of await s.list()){let i=s.messages(e.id).filter(o=>o.state==="failed"&&o.pubkey===s.pubkey&&o.created_at>t).sort((o,r)=>o.created_at-r.created_at);for(let o of i)await s.retry(e.id,o)}}function $s(s){let t=()=>{Xt(s).catch(()=>{})},e=()=>{hi(s).then(t)};return window.addEventListener("online",e),t(),()=>window.removeEventListener("online",e)}var Ss=new Map([["nip17",He],["nip28",zt],["nip29",Ht]]),Y=new Map,Tt=new Map,xs,ks=!1;function ui(){ks||(ks=!0,Mt({id:"chats",label:"Chats (messages)",usage:()=>Ut(["stufftr-chat:"],["messages"])}),Mt({id:"chatFiles",label:"Files waiting to be sent",usage:()=>Ut(["stufftr-chat-files"])}))}function uo(s,t){Ss.set(s,t)}var fi=async()=>(await Promise.allSettled([...Ss.values()].map(async t=>t()))).flatMap(t=>t.status==="fulfilled"?[t.value]:[]);async function fo(s){await(await Y.get(s)?.catch(()=>{}))?.forget(),await te(s),await Qt(s)}function mi(s){let t=async()=>{let i=await Ve(s);return await te(s),i.success&&await Qt(s),i},e=Tt.get(s)??t().finally(()=>Tt.delete(s));return Tt.set(s,e),e}function gi(s,t){let e=Y.get(s);if(e)return e;ui();let i=Promise.resolve(Tt.get(s)).then(fi).then(async o=>{let r=()=>{},n=new Promise(d=>{r=d}),a=await Bt({signer:t,transports:o,store:vs(s),settings:xe(),ready:n}),m=[$s(a)],_={...a,stop:()=>{for(let d of m.splice(0))d();a.stop()}};return m.push(We(_,r)),_});return Y.set(s,i),i.catch(()=>Y.delete(s)),i}async function te(s){let t=Y.get(s);Y.delete(s),(await t?.catch(()=>{}))?.stop()}async function Dt(){let s=await it();if(!Y.has(s)){let e=J(i=>{i||(e(),Ge(s)?mi(s):te(s))})}let t=ys();return gi(s,{...t,getPublicKey:async()=>s,signEvent:async e=>{let i=await t.signEvent(e);if(i.pubkey!==s)throw new Error("Another account is signed in now");return i}})}var Zt=()=>Promise.reject(new Error("Sign in first"));function Cs(){return xs??=Bt({signer:{getPublicKey:async()=>"0".repeat(64),signEvent:Zt,nip44:{encrypt:Zt,decrypt:Zt}},transports:[zt(),Ht()]}),xs}var ee=s=>/^0+$/.test(s.pubkey);var lt=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(r=(o<3?n(r):o>3?n(t,e,r):n(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},Es=()=>globalThis.NostrBridge,L=class extends T{constructor(){super(...arguments),this._ready=!1,this._signedOut=!1,this._changed=()=>this.requestUpdate()}get _m(){return{...P,...this.messages}}connectedCallback(){super.connectedCallback(),this._unfollow=J(t=>{this._signedOut=!t,this._connect()}),this._connect()}disconnectedCallback(){super.disconnectedCallback(),this._unfollow?.(),this._stop?.(),this._chat=void 0}willUpdate(t){t.has("theme")&&this.classList.toggle("dark",this.theme==="dark"),t.has("chat")&&this.hasUpdated&&this._connect()}_guest(){}async _connect(){let t=()=>this._signedOut||Es()?.getAuthState().loggedIn===!1,i=await(this.chat||t()||!fe()?void 0:Dt())?.catch(()=>{}),r=this.chat??(t()?void 0:i)??await this._guest()?.catch(()=>{});this._ready=!0,!(!this.isConnected||r===this._chat)&&(this._stop?.(),this._chat=r,this._stop=r?.subscribe(this._changed),this._started())}_started(){}_signIn(){let t=this._m;return this._ready?c`<div class="str-empty">
      <p>${t.signInHint}</p>
      <button
        type="button"
        class="str-button str-filled"
        part="button primary"
        @click=${()=>{this._signedOut=!1,ge("chat")||Es()?.login(),this._connect()}}
      >
        ${t.signIn}
      </button>
    </div>`:c`<div class="str-loading">${t.loading}</div>`}};lt([p({attribute:!1})],L.prototype,"chat",void 0);lt([p({attribute:!1})],L.prototype,"messages",void 0);lt([p({reflect:!0})],L.prototype,"theme",void 0);lt([u()],L.prototype,"_chat",void 0);lt([u()],L.prototype,"_ready",void 0);var Nt=s=>typeof s=="string"?s:s.join(","),Ps=s=>{let{members:t,relays:e,plugins:i,viewPlugins:o,...r}=s;return{...r,...t?{members:Nt(t)}:{},...e?{relays:Nt(e)}:{},...i?{plugins:Nt(i)}:{},...o?{viewPlugins:Nt(o)}:{}}};var Os=(s,t)=>c`<str-dialog open heading=${s.label} @close=${t}>${s.view}</str-dialog>`,Ts=(s,t)=>c`<str-dialog open heading=${s.addPerson} @close=${t.close}>
  <form
    class="choice"
    @submit=${e=>{e.preventDefault(),t.add(String(new FormData(e.target).get("people")??""))}}
  >
    <label class="str-field">
      <span class="str-label">${s.people}</span>
      <input class="str-input" name="people" required />
      <span class="str-hint">${s.peopleHint}</span>
    </label>
    <button type="submit" class="str-button str-filled">${s.add}</button>
  </form>
</str-dialog>`,Ds=(s,t)=>c`<div
  class="notice str-message str-success"
>
  <p>${s.upgradeText}</p>
  <button type="button" class="str-button str-tonal str-small" part="button" @click=${t}>
    ${s.upgrade}
  </button>
</div>`;var Ns=({transports:s},t,e)=>t==="high"&&Ne("basic",e)?s.filter(i=>i.level==="basic").map(i=>i.id):[],vi=({transport:s,target:t,relays:e},i,o)=>i==="public"?{transport:s,target:t,...e?.length?{relays:e.join(",")}:{}}:{members:gt(o)??o},As="str-chat-history",_i=[As,"str-chat-search","str-chat-media","str-chat-disappearing","str-chat-posts"],Fs=(s,t,{id:e,transport:i},o)=>[...t.transports.find(r=>r.id===i)?.capabilities.disappearing?[{id:"disappearing",label:o.disappearing,tagName:"str-chat-disappearing",load:()=>import("./disappearingElement-KMAWB2RV.js")}]:[],{id:"search",label:o.searchChat,tagName:"str-chat-search",load:()=>import("./searchElement-Q64PZY4I.js")},{id:"media",label:o.allMedia,tagName:"str-chat-media",load:()=>import("./mediaElement-AQ3KEILI.js")},...qe()&&t.transports.find(r=>r.id===i)?.readOnce?[{id:"posts",label:o.posts,tagName:"str-chat-posts",load:()=>import("./postsElement-HQ5MMWHY.js")}]:[],...Ke(t.pubkey)?.shared(e)?[{id:"history",label:o.history,tagName:As,load:()=>import("./historyElement-WIZRTPYD.js")}]:[],...ke().filter(r=>!ye(s,`no-${r.id}`))];async function Ls(s,t,e,i){await s.load?.();let o=document.createElement(s.tagName);for(let[a,h]of Object.entries(s.attributes??{}))o.setAttribute(a,h);if(_i.includes(s.tagName))return Object.assign(o,{chat:t,conversation:e.id,messages:i});let r=t.transports.find(a=>a.id===e.transport)?.level??"public",n=vi(e,r,t.pubkey);return Object.assign(o,{component:"chat",initial:n})}var yi=(s,t)=>{let{_editing:e,_replyTo:i}=s;if(e)return je(e.message,t);let o=(t.match(/n(?:pub|profile)1[02-9ac-hj-np-z]+/g)??[]).flatMap(r=>G(r)??[]);return Ae(t,{...i?{replyTo:i.message}:{},mentions:o})};async function js(s,t,e=[]){let i=t?yi(s,t):void 0;if(s._cancel(),s._setDraft(""),e.length===0){i&&await s._send(i);return}let o=s._open?.id,r=await s._writer();if(!(!r||!o)){if(Yt()){for(let n of e)await ws(r,o,n);i&&await s._send(i);return}s._uploading=!0,s._report(await Qe(r,o,e,i)),s._uploading=!1}}async function Is(s,t){return s?typeof s!="string"?s:s.trim().startsWith("{")?Ze(s)??B(t):(await mt(s).catch(()=>{}))?.manifest??B(t):B(t)}var Rs=A`
  :host {
    display: flex;
    flex-direction: column;
    min-height: 20rem;
    height: 100%;
    background: var(--str-color-surface);
    color: var(--str-color-on-surface);
    overflow: hidden;
    container-type: inline-size;
  }
  .header {
    display: flex;
    align-items: center;
    gap: var(--str-space-3);
    padding: var(--str-space-2) var(--str-space-3);
    border-bottom: 1px solid var(--str-color-outline-variant);
  }
  .names {
    flex: 1;
    min-width: 0;
  }
  .name {
    overflow: hidden;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .about {
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-xs);
  }
  .header > .str-badge {
    flex-shrink: 0;
  }
  /* Narrow (phones): the badge is its lock, the name gets the room; its text stays for readers */
  @container (max-width: 30rem) {
    .header .level-text:not(:only-child) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
  /* The newest message stays in view: the box scrolls from its end */
  .scroll {
    display: flex;
    flex: 1;
    flex-direction: column-reverse;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .messages {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-1);
    padding: var(--str-space-3);
  }
  .day {
    align-self: center;
    margin: var(--str-space-3) 0 var(--str-space-1);
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-xs);
  }
  .row {
    display: flex;
    align-items: flex-end;
    gap: var(--str-space-1);
    max-width: min(85%, 40rem);
  }
  .row.own {
    flex-direction: row-reverse;
    align-self: flex-end;
  }
  .row.found .bubble {
    outline: 3px solid var(--str-color-primary);
    outline-offset: 2px;
  }
  .row.first {
    margin-top: var(--str-space-2);
  }
  .row .str-avatar {
    width: 2em;
    height: 2em;
    font-size: var(--str-text-sm);
  }
  .indent {
    flex: none;
    width: 2em;
    font-size: var(--str-text-sm);
  }
  .bubble {
    min-width: 0;
    padding: var(--str-space-2) var(--str-space-3);
    border-radius: var(--str-radius-lg);
    background: var(--str-color-surface-container-high);
    overflow-wrap: anywhere;
  }
  .own .bubble {
    background: var(--str-color-primary);
    color: var(--str-color-on-primary);
  }
  .own .bubble a {
    color: inherit;
  }
  /* Plugins' and apps' views bring their own colours, made for the page's surface */
  .own str-chat-lazy {
    display: block;
    padding: var(--str-space-2);
    border-radius: var(--str-radius-md);
    background: var(--str-color-surface);
    color: var(--str-color-on-surface);
  }
  .bubble :is(p, ul, ol, pre, blockquote) {
    margin: 0 0 var(--str-space-1);
  }
  .bubble pre {
    overflow-x: auto;
  }
  .author {
    color: var(--str-color-primary);
    font-size: var(--str-text-sm);
    font-weight: 600;
  }
  .quote {
    display: block;
    width: 100%;
    padding-block: 0;
    padding-inline-end: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
    margin-bottom: var(--str-space-1);
    padding-inline-start: var(--str-space-2);
    border-inline-start: 3px solid currentColor;
    font-size: var(--str-text-sm);
    opacity: 0.8;
  }
  .meta {
    display: flex;
    justify-content: flex-end;
    gap: var(--str-space-1);
    font-size: var(--str-text-xs);
    opacity: 0.75;
  }
  .gone {
    font-style: italic;
    opacity: 0.75;
  }
  .reactions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-1);
    margin: var(--str-space-1) 0;
  }
  .own .reactions {
    justify-content: flex-end;
  }
  .reactions img {
    height: 1.2em;
  }
  .quick {
    display: flex;
    padding: 0 var(--str-space-2);
  }
  .column {
    min-width: 0;
  }
  .row str-menu-button {
    opacity: 0.6;
  }
  .row str-menu-button:is(:hover, :focus-within) {
    opacity: 1;
  }
  .notice {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--str-space-2);
    margin: var(--str-space-2) var(--str-space-3);
  }
  .notice p {
    flex: 1 1 14rem;
    margin: 0;
  }
  .choice {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-3);
    max-width: 30rem;
    margin: auto;
    padding: var(--str-space-4);
  }
  .choice p {
    margin: 0;
  }
`,Ms=A`
  :host {
    display: block;
    padding: var(--str-space-2) var(--str-space-3);
    /* Room for a button floating over the page's corner, e.g. the sign-in widget's */
    padding-inline-end: calc(var(--str-space-3) + var(--str-chat-end-space, 0px));
    border-top: 1px solid var(--str-color-outline-variant);
  }
  /* ＋, the box and Send: one height on the box's first line; as the box grows they stay at its
     bottom */
  .line {
    display: flex;
    align-items: flex-end;
    gap: var(--str-space-2);
  }
  .line > str-menu-button::part(button),
  .line > str-field-action-panel::part(button),
  .line > .files,
  .line > .send {
    width: 2.75em;
    height: 2.75em;
  }
  .line > .text {
    flex: 1;
    min-width: 0;
  }
  .staged {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-2);
    padding-bottom: var(--str-space-2);
  }
  .staged-file {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: var(--str-space-1);
    padding: var(--str-space-1);
    border: 1px solid var(--str-color-outline-variant);
    border-radius: var(--str-radius-sm);
  }
  .staged-file img {
    width: 4em;
    height: 4em;
    object-fit: cover;
    border-radius: var(--str-radius-xs);
  }
  .staged-file .name {
    max-width: 12em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--str-text-sm);
  }
  .text {
    flex: 1;
    min-width: 0;
  }
  textarea {
    min-height: 2.75em;
    max-height: 10em;
    field-sizing: content;
    resize: none;
  }
  .format {
    display: flex;
    align-items: center;
    gap: var(--str-space-1);
    padding-bottom: var(--str-space-2);
  }
  .format str-markdown-toolbar {
    flex: 1;
    min-width: 0;
  }
  .context {
    display: flex;
    align-items: center;
    gap: var(--str-space-2);
    padding-bottom: var(--str-space-2);
    font-size: var(--str-text-sm);
  }
  .context span {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .security {
    padding-top: var(--str-space-1);
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-xs);
  }
  .matches {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-1);
    padding-bottom: var(--str-space-2);
  }
  input[type='file'] {
    display: none;
  }
`,Us=A`
  :host {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--str-color-surface);
    color: var(--str-color-on-surface);
    overflow: hidden;
  }
  .top {
    display: flex;
    align-items: center;
    gap: var(--str-space-2);
    padding: var(--str-space-2) var(--str-space-3);
  }
  .top h2 {
    flex: 1;
    margin: 0;
    font-size: var(--str-text-xl);
  }
  .search {
    padding: 0 var(--str-space-3) var(--str-space-2);
  }
  .device {
    margin: 0 var(--str-space-3) var(--str-space-2);
  }
  .device p {
    margin: 0;
  }
  .device code {
    display: block;
    margin: var(--str-space-2) 0;
    font-size: var(--str-text-lg);
  }
  .rows {
    flex: 1;
    overflow-y: auto;
  }
  .rows .str-list-item + .str-list-item {
    border-top: 0;
  }
  .text {
    flex: 1;
    min-width: 0;
  }
  .text > div {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .last {
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
  }
  .side {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: var(--str-space-1);
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-xs);
  }
  .unread .name,
  .unread .last {
    font-weight: 600;
  }
  .form {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-3);
  }
  .picked {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-1);
  }
  .person {
    gap: var(--str-space-1);
    max-width: 100%;
  }
  .person > span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .person .str-avatar,
  .person button {
    flex: none;
  }
  .person .str-avatar {
    width: 1.5em;
    height: 1.5em;
  }
`,Bs=A`
  :host {
    display: block;
    height: 100%;
    min-height: 24rem;
    container-type: inline-size;
    overflow: hidden;
  }
  .panel {
    display: grid;
    grid-template-columns: minmax(16rem, 22rem) 1fr;
    height: 100%;
  }
  .panel > str-chat-list {
    border-inline-end: 1px solid var(--str-color-outline-variant);
  }
  .panel > * {
    min-width: 0;
    min-height: 0;
  }
  .stacked {
    grid-template-columns: 1fr;
  }
  .stacked > str-chat-list {
    border: 0;
  }
  .stacked.open > str-chat-list,
  .stacked:not(.open) > :not(str-chat-list) {
    display: none;
  }
  /* Going back only means something where one is shown at a time */
  .back {
    display: none;
  }
  .stacked .back {
    display: inline-grid;
  }
  @container (max-width: 44rem) {
    .auto .back {
      display: inline-grid;
    }
    .auto {
      grid-template-columns: 1fr;
    }
    .auto > str-chat-list {
      border: 0;
    }
    .auto.open > str-chat-list,
    .auto:not(.open) > :not(str-chat-list) {
      display: none;
    }
  }
`;var zs=(s,t,e)=>c`<div class="format">
    <str-markdown-toolbar
      .messages=${{toolbar:s.formatting,formats:s.formats}}
      @markdown-format=${i=>t(i.detail)}
    ></str-markdown-toolbar>
    <button
      type="button"
      class="str-icon-button close"
      part="button"
      title=${s.hideFormatting}
      aria-label=${s.hideFormatting}
      @click=${e}
    >
      ${H("close")}
    </button>
  </div>`;var ie=(s,t)=>t.metadata?.label??s.messages.plugins[t.uiPlugin]??t.id,bi={media:"image",geo:"location",date:"date",stars:"star",venue:"place",reference:"link",hashtag:"tag",payment:"payment"},se=(s,t,e)=>c`<button type="button" class="str-menu-item" role="menuitem" @click=${t}>
    ${e?H(e):l}${s}
  </button>`;function oe(s){let t=q(s.form).files;if(!t||!s._mediaReady)return;let e=ie(s,t),[i]=nt("media",e,t).fields,[o]=i&&vt.get("media")?.getFieldActions?.(i)||[];if(!o)return;let r=t.metadata;return{media:o,label:e,run:()=>wi(s,r?.accept)}}function Hs(s){let{messages:t,form:e}=s,{attach:i}=q(e),o=xt(e),r=s.filesButton?void 0:oe(s);if(!o&&i.length===0&&!r)return l;let n=()=>{r?.media.setting?s._filesOpen=!0:r?.run()};return c`<str-menu-button label=${t.attach}>
    <span slot="icon">${H("add")}</span>
    ${r?se(r.label,n,"image"):l}
    ${o?se(s._formatting?t.hideFormatting:t.formatting,()=>{s._formatting=!s._formatting,s._box?.focus()},"format"):l}
    ${i.map(a=>se(ie(s,a),()=>{s._openField(a)},bi[a.uiPlugin]))}
  </str-menu-button>`}function Ws(s){let{_field:t,messages:e}=s;if(!t)return l;let i=ie(s,t),o=n=>{s._value=n.detail.value.value},r=n=>{let a=n.detail?.label;a&&!s._about&&(s._about=a)};return c`<str-dialog
    open
    heading=${i}
    @close=${()=>{s._field=void 0}}
  >
    <str-post-fields
      .manifest=${nt(t.uiPlugin,i,t)}
      @change=${o}
      @str-value-changed=${r}
    ></str-post-fields>
    <label class="str-field">
      <span class="str-label">${e.fieldAbout}</span>
      <input
        class="str-input"
        part="input"
        .value=${ot(s._about)}
        @input=${n=>{s._about=n.target.value}}
      />
    </label>
    <div class="str-dialog-actions">
      <button
        type="button"
        class="str-button str-filled"
        ?disabled=${s._value===void 0||s._value===""}
        @click=${()=>s._sendField(t,i)}
      >
        ${e.send}
      </button>
    </div>
  </str-dialog>`}function wi(s,t){let e=document.createElement("input");e.type="file",e.multiple=!0,t?.length&&(e.accept=t.join(",")),e.onchange=()=>{s._keep([...e.files??[]])},e.click()}function qs(s){let t=s.filesButton?oe(s):void 0;if(!t)return l;let{media:e,label:i,run:o}=t;if(!e.setting)return c`<button
      type="button"
      class="files str-icon-button"
      part="button"
      title=${i}
      aria-label=${i}
      @click=${o}
    >
      ${_e(e.icon)}
    </button>`;let r={icon:e.icon,label:i,runLabel:e.runLabel,setting:e.setting,run:o,dropLabel:e.dropLabel,dropFiles:n=>s._keep(n)};return c`<str-field-action-panel .action=${r}></str-field-action-panel>`}function Ks(s){let t=s._filesOpen?oe(s):void 0,e=t?.media.setting;if(!t||!e)return l;let i=()=>{s._filesOpen=!1};return c`<str-dialog open heading=${t.label} @close=${i}>
    <str-drop-zone
      pick="none"
      label=${t.media.runLabel??t.label}
      hint=${t.media.dropLabel??""}
      @choose=${()=>{i(),t.run()}}
      @files=${o=>{i(),s._keep(o.detail)}}
    ></str-drop-zone>
    <str-choice-list
      label=${e.label}
      hint=${e.hint??""}
      value=${e.value}
      .options=${e.options}
      @change=${o=>e.onChange(o.detail)}
    ></str-choice-list>
  </str-dialog>`}function Gs(s){if(s._staged.length===0)return l;let t=s.messages;return c`<div class="staged">
    ${s._staged.map(e=>{let i=wt(e),o=i?.name??"",r=i?.type.startsWith("image/")?c`<img src=${e} alt=${o} />`:c`<span class="name">${o}</span>`;return c`<span class="staged-file" part="chip">
        ${r}
        <button
          type="button"
          class="str-icon-button str-small"
          part="button"
          title=${t.removeFile(o)}
          aria-label=${t.removeFile(o)}
          @click=${()=>s._stage(s._staged.filter(n=>n!==e))}
        >
          ✕
        </button>
      </span>`})}
  </div>`}async function At(s){let{ensurePluginsForManifest:t}=await import("./dist-MKG5UCNR.js");await t(nt(s,s))}async function Vs(s){await At(s.plugin);let t=vt.get(s.plugin);if(!t?.viewTagName)return t?.renderView?.(s.value,s.field);let e=document.createElement(t.viewTagName);return Object.assign(e,{value:s.value,field:s.field})}async function Ys(s,{data:t,manifest:e}){if(!e||typeof t!="object"||t===null)return;await import("./dist-MKG5UCNR.js");let i=(await mt(e))?.manifest;if(!i)return;let o=me(i,t);if(!o.success)return;let{id:r,pubkey:n,created_at:a}=s,[h,...m]=o.data.events.map(d=>({...d,id:r,pubkey:n,created_at:a}));if(!h)return;let _=document.createElement("str-post-view");return Object.assign(_,{event:h,linkedEvents:m,manifest:i,hideMenu:!0})}var w=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(r=(o<3?n(r):o>3?n(t,e,r):n(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},$i=s=>/(?:^|\s)@([^\s@]*)$/.exec(s)?.[1],xi=()=>matchMedia("(hover: hover)").matches,Js=(s="")=>s.match(/nostr:\S+/g)??[],b=class extends T{constructor(){super(...arguments),this.text="",this.context="",this.people=[],this.form=B(rt),this.mentions=!0,this.security="",this.securityHint="",this.uploading=!1,this.filesButton=!1,this.messages=P,this._about="",this._formatting=!1,this._filesOpen=!1,this._names=t=>{let e=G(t);return e?`@${$(e)}`:void 0},this._mediaReady=!1,this._fileError="",this._staged=[]}static{this.styles=[...C,Ms]}updated(t){if(t.has("form")&&q(this.form).files&&!this._mediaReady&&At("media").then(()=>{this._mediaReady=!0}),t.has("context")&&this.context&&this._box?.focus(),t.has("text")){let e=new Set(Js(t.get("text")));Js(this.text).some(i=>!e.has(i))&&this._loadNames(this.text)}}_fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e}))}_setText(t){this.text=t,this._fire("chat-text",t)}_stage(t){for(let e of this._staged)t.includes(e)||Se(e);this._staged=t}_send(){let t=this.text.trim(),e=this._staged.flatMap(i=>wt(i)??[]);!t&&e.length===0||(this._fire("chat-send",{text:t,files:e}),this._stage([]),this._fileError="")}_onKey(t){t.key!=="Enter"||t.shiftKey||t.isComposing||!xi()||(t.preventDefault(),this._send())}async _keep(t){let e=q(this.form).files;if(!e||t.length===0)return;let i=e.metadata,{urls:o,tooLarge:r}=await Ye(t,i,this._staged.length);this._stage([...this._staged,...o]),this._fileError=r.length>0?this.messages.tooLarge(r):""}_onPaste(t){let e=[...t.clipboardData?.files??[]];!q(this.form).files||e.length===0||(t.preventDefault(),this._keep(e))}async _openField(t){await At(t.uiPlugin),this._value=void 0,this._about="",this._field=t}_sendField(t,e){let i=as(t.uiPlugin,this._value,this._about.trim()||e);this._field=void 0,this._fire("chat-send",{draft:i})}async _loadNames(t){let e=[...t.matchAll(/nostr:((?:npub1|nprofile1)[a-z0-9]+)/g)].flatMap(o=>G(o[1]??"")??[]);if(e.length===0||(await I(e)).size===0)return;let i=this._names;this._names=o=>i(o)}_mention(t,e){let i=this.text.slice(0,this.text.length-e.length-1);this._setText(`${i}nostr:${gt(t)??t} `),this._box?.focus()}_matches(){let t=this.mentions?$i(this.text):void 0;if(t===void 0)return l;let e=this.people.filter(i=>$(i).toLowerCase().includes(t.toLowerCase())).slice(0,6);return e.length===0?l:c`<div class="matches">
          ${e.map(i=>c`<button
                type="button"
                class="str-chip"
                part="chip"
                @click=${()=>this._mention(i,t)}
              >
                @${$(i)}
              </button>`)}
        </div>`}_textBox(){let t=this.messages,e=r=>this._setText(r.target.value),i=r=>this._onKey(r),o=r=>this._onPaste(r);return xt(this.form)?c`<str-markdown-wysiwyg
          class="text"
          exportparts="input"
          .placeholder=${t.placeholder}
          .value=${ot(this.text)}
          .names=${this._names}
          @input=${e}
          @keydown=${i}
          @paste=${o}
        ></str-markdown-wysiwyg>`:c`<textarea
          class="text str-input"
          part="input"
          rows="1"
          aria-label=${t.placeholder}
          placeholder=${t.placeholder}
          .value=${ot(this.text)}
          .names=${this._names}
          @input=${e}
          @keydown=${i}
          @paste=${o}
        ></textarea>`}render(){let t=this.messages;return c`${this.context?c`<div class="context">
            <span>${this.context}</span>
            <button
              type="button"
              class="str-button str-text str-small"
              part="button"
              @click=${()=>this._fire("chat-cancel")}
            >
              ${t.cancel}
            </button>
          </div>`:l}
      ${this._matches()}
      ${this._formatting?zs(t,e=>this._box?.format(e),()=>{this._formatting=!1}):l}
      ${Gs(this)}
      <div class="line">
        ${Hs(this)} ${qs(this)}
        ${this._textBox()}
        <button
          type="button"
          class="send str-icon-button str-filled"
          part="button primary"
          aria-label=${t.send}
          title=${t.send}
          ?disabled=${!this.text.trim()&&this._staged.length===0}
          @click=${()=>this._send()}
        >
          ${H("send")}
        </button>
      </div>
      <div class="security" part="hint" title=${this.securityHint}>
        ${this._fileError||(this.uploading?t.uploading:this.security)}
      </div>
      ${Ws(this)} ${Ks(this)}`}};w([p()],b.prototype,"text",void 0);w([p()],b.prototype,"context",void 0);w([p({attribute:!1})],b.prototype,"people",void 0);w([p({attribute:!1})],b.prototype,"form",void 0);w([p({type:Boolean})],b.prototype,"mentions",void 0);w([p()],b.prototype,"security",void 0);w([p({attribute:"security-hint"})],b.prototype,"securityHint",void 0);w([p({type:Boolean})],b.prototype,"uploading",void 0);w([p({type:Boolean,attribute:"files-button"})],b.prototype,"filesButton",void 0);w([p({attribute:!1})],b.prototype,"messages",void 0);w([u()],b.prototype,"_field",void 0);w([u()],b.prototype,"_value",void 0);w([u()],b.prototype,"_about",void 0);w([u()],b.prototype,"_formatting",void 0);w([u()],b.prototype,"_filesOpen",void 0);w([u()],b.prototype,"_names",void 0);w([u()],b.prototype,"_mediaReady",void 0);w([u()],b.prototype,"_fileError",void 0);w([u()],b.prototype,"_staged",void 0);w([ve(".text")],b.prototype,"_box",void 0);b=w([S("str-chat-input")],b);var Qs=(s,t,e)=>{let i=new Map;for(let o=t;o<=e;o++)i.set(s[o],o);return i},pt=Q(class extends X{constructor(s){if(super(s),s.type!==_t.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,t,e){let i;e===void 0?e=t:t!==void 0&&(i=t);let o=[],r=[],n=0;for(let a of s)o[n]=i?i(a,n):n,r[n]=e(a,n),n++;return{values:r,keys:o}}render(s,t,e){return this.dt(s,t,e).values}update(s,[t,e,i]){let o=we(s),{values:r,keys:n}=this.dt(t,e,i);if(!Array.isArray(o))return this.ut=n,r;let a=this.ut??=[],h=[],m,_,d=0,v=o.length-1,y=0,x=r.length-1;for(;d<=v&&y<=x;)if(o[d]===null)d++;else if(o[v]===null)v--;else if(a[d]===n[y])h[y]=U(o[d],r[y]),d++,y++;else if(a[v]===n[x])h[x]=U(o[v],r[x]),v--,x--;else if(a[d]===n[x])h[x]=U(o[d],r[x]),Z(s,h[x+1],o[d]),d++,x--;else if(a[v]===n[y])h[y]=U(o[v],r[y]),Z(s,o[d],o[v]),v--,y++;else if(m===void 0&&(m=Qs(n,y,x),_=Qs(a,d,v)),m.has(a[d]))if(m.has(a[v])){let N=_.get(n[y]),It=N!==void 0?o[N]:null;if(It===null){let de=Z(s,o[d]);U(de,r[y]),h[y]=de}else h[y]=U(It,r[y]),Z(s,o[d],It),o[N]=null;y++}else yt(o[v]),v--;else yt(o[d]),d++;for(;y<=x;){let N=Z(s,h[x+1]);U(N,r[y]),h[y++]=N}for(;d<=v;){let N=o[d++];N!==null&&yt(N)}return this.ut=n,be(s,h),z}});var Xs=Q(class extends X{constructor(s){if(super(s),s.type!==_t.ATTRIBUTE||s.name!=="class"||s.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(s){return" "+Object.keys(s).filter(t=>s[t]).join(" ")+" "}update(s,[t]){if(this.st===void 0){this.st=new Set,s.strings!==void 0&&(this.nt=new Set(s.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(let i in t)t[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(t)}let e=s.element.classList;for(let i of this.st)i in t||(e.remove(i),this.st.delete(i));for(let i in t){let o=!!t[i];o===this.st.has(i)||this.nt?.has(i)||(o?(e.add(i),this.st.add(i)):(e.remove(i),this.st.delete(i)))}return z}});var ki={},Zs=Q(class extends X{constructor(){super(...arguments),this.ot=ki}render(s,t){return t()}update(s,[t,e]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((i,o)=>i===this.ot[o]))return z}else if(this.ot===t)return z;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,e)}});var R=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(r=(o<3?n(r):o>3?n(t,e,r):n(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},j=class extends T{constructor(){super(...arguments),this.text="",this.heading="",this.what="",this.auto=!1,this.messages=P,this._asked=!1}static{this.styles=[...C]}updated(){this.auto&&!this._asked&&this._load()}async _load(){this._asked=!0,this._view=await this.load?.().catch(()=>{})}render(){return this._view?c`${this.heading?c`<div class="str-label">${this.heading}</div>`:l}
        ${this._view}`:this._asked?c`<div>${this.text}</div>`:c`<div>${this.text}</div>
      <button
        type="button"
        class="str-button str-tonal str-small"
        part="button"
        title=${this.messages.loadHint}
        @click=${()=>{this._load()}}
      >
        ${this.messages.load(this.what)}
      </button>`}};R([p({attribute:!1})],j.prototype,"load",void 0);R([p()],j.prototype,"text",void 0);R([p()],j.prototype,"heading",void 0);R([p()],j.prototype,"what",void 0);R([p({type:Boolean})],j.prototype,"auto",void 0);R([p({attribute:!1})],j.prototype,"messages",void 0);R([u()],j.prototype,"_view",void 0);R([u()],j.prototype,"_asked",void 0);j=R([S("str-chat-lazy")],j);var Si=/(?:nostr:|@)*(n(?:pub|profile)1[02-9ac-hj-np-z]+)/g,Ci=s=>s.replace(/[\\`*_{}[\]()#+\-.!|<>~]/g,"\\$&"),ti=(s,t)=>s.replace(Si,(e,i)=>{let o=G(i);return o?t($(o)):e}),Ei=s=>(s.match(/https:\/\/[^\s<>)"]+/g)??[]).find(t=>Oe(t,Te()).format==="embed"),Pi=(s,t)=>{let e=t.level==="public",i=K(t.plugins,"markdown")?Pe(Ee(ti(s,r=>`**@${Ci(r)}**`),{images:e})):ti(s,r=>`@${r}`),o=K(t.plugins,"links")?Ei(s):void 0;return c`<div class="content" part="content">${i}</div>
    ${o?c`<str-embed .url=${o} .showUrl=${!1} ?autoplay-load=${e}></str-embed>`:l}`},re=(s,t)=>{let e=W(s.message)?.resharedFrom;return e?c`<div class="meta">${t.sharedAgain($(e.pubkey))}</div>`:l},Oi=({message:s},{plugins:t,messages:e})=>{let i=cs(s);if(i)return K(t,i.plugin)?{load:()=>Vs(i),what:e.plugins[i.plugin]??i.plugin,heading:i.label,auto:ns(i.plugin)}:void 0;let o=W(s);return o?.manifest?{load:()=>Ys(s,o),what:e.details,heading:"",auto:!1}:void 0},ei=(s,t)=>{let{chat:e,conversation:i,level:o,messages:r}=t,{message:n,text:a}=s;if(s.deleted)return c`<div class="gone">${r.deleted}</div>`;let h=o==="public",m=n.pubkey===e.pubkey,_=ps(n);if(_){let x=Zs([n.id],()=>_({message:n,data:W(n)?.data,conversation:i,level:o,pubkey:e.pubkey,reply:N=>e.send(i.id,N)}));return c`${x}${re(s,r)}`}let d=Oi(s,t);if(d)return c`<str-chat-lazy
        .load=${d.load}
        .text=${a}
        .what=${d.what}
        .heading=${d.heading}
        .messages=${r}
        ?auto=${h||m||d.auto}
      ></str-chat-lazy
      >${re(s,r)}`;let v=K(t.plugins,"media")?e.attachments(n):[],y=v.some(x=>x.url===a)?"":a;return c`${v.map(x=>c`<str-chat-file
        .chat=${e}
        .message=${n}
        .attachment=${x}
        .messages=${r}
        ?auto=${m||h||t.trusted}
      ></str-chat-file>`)}${y?Pi(y,t):l}${re(s,r)}`};var si=(s,{chat:t,conversation:e,level:i,messages:o,on:r})=>{let{message:n}=s,a=async(h,m,_)=>{await _();let d=document.createElement(m);r.show(h,Object.assign(d,{chat:t,conversation:e,level:i,entry:s,messages:o}))};return[{label:o.forward,run:()=>{a(o.forward,"str-chat-forward",()=>import("./forwardElement-ASU46UG5.js"))}},...t.attachments(n).length>0?[{label:o.save,run:()=>{ds(t,n).then(r.report)}}]:[],{label:o.info,run:()=>{a(o.info,"str-chat-info",()=>import("./infoElement-LUJCKY2T.js"))}}]};var Ti=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"],M=(s,t,e=!1)=>c`<button
    type="button"
    class="str-menu-item ${e?"str-danger":""}"
    role="menuitem"
    @click=${t}
  >
    ${s}
  </button>`,Di=(s,t)=>{let{messages:e,on:i,chat:o,canWrite:r,level:n}=t,{message:a,text:h}=s,m=a.pubkey===o.pubkey,_=!W(a)&&o.attachments(a).length===0;return c`<str-menu-button label=${e.messageMenu}>
    ${r?c`<div class="quick">
              ${Ti.map(d=>c`<button
                    type="button"
                    class="str-icon-button"
                    aria-label=${e.react(d)}
                    @click=${()=>i.react(a,d)}
                  >
                    ${d}
                  </button>`)}
            </div>
            ${M(e.reply,()=>i.reply(s))}`:l}
    ${h?M(e.copy,()=>{navigator.clipboard.writeText(h)}):l}
    ${si(s,t).map(({label:d,run:v})=>M(d,v))}
    ${r&&W(a)?M(e.shareAgain,()=>i.shareAgain(a)):l}
    ${ls(a,n).map(d=>M(d.label,()=>i.act(d,a)))}
    ${r&&m&&_&&n!=="public"?M(e.edit,()=>i.edit(s)):l}
    ${r&&!m&&t.conversation.transport==="nip28"?[M(e.hide,()=>i.send(Re(a))),M(e.hidePerson($(a.pubkey)),()=>i.send(Me(a.pubkey)))]:l}
    ${r&&m?M(e.delete,()=>i.remove(a),!0):l}
  </str-menu-button>`},Ni=(s,t)=>{let e=t.entries.get(Fe(s)??"");return e?c`<button type="button" class="quote" @click=${()=>t.on.jump(e.message.id)}>
        ${$(e.message.pubkey)}: ${e.deleted?t.messages.deleted:e.text.slice(0,120)}
      </button>`:l},Ai=(s,{conversation:t,messages:e})=>{let i=De(s,t);return i?c`<span title=${e.disappearsAt(new Date(i*1e3).toLocaleString())}>⏱</span>`:l},Fi=({message:s,edited:t},e)=>{let{messages:i,on:o,chat:r}=e;return c`
  <div class="meta">
    ${t?c`<span>${i.edited}</span>`:l} ${Ai(s,e)}
    <time datetime=${new Date(s.created_at*1e3).toISOString()}
      >${Ct(s.created_at)}</time
    >
    ${s.pubkey!==r.pubkey?l:s.state==="failed"?c`<button
              type="button"
              class="str-button str-danger str-small"
              @click=${()=>o.retry(s)}
            >
              ${i.notSent} · ${i.retry}
            </button>`:s.state==="sending"?c`<span title=${i.sending} aria-label=${i.sending}>◌</span>`:c`<span title=${i.sent} aria-label=${i.sent}>✓</span>`}
  </div>
`},Li=({message:s,reactions:t},e)=>t.length===0?l:c`<div class="reactions">
        ${t.map(({emoji:i,image:o,pubkeys:r})=>c`<button
              type="button"
              class="str-chip"
              part="chip"
              title=${r.map($).join(", ")}
              aria-pressed=${r.includes(e.chat.pubkey)}
              ?disabled=${!e.canWrite||r.includes(e.chat.pubkey)}
              @click=${()=>e.on.react(s,i,o)}
            >
              ${o&&e.level==="public"?c`<img src=${o} alt=${i} referrerpolicy="no-referrer" />`:i}
              ${r.length>1?r.length:l}
            </button>`)}
      </div>`,ii=(s,t,e)=>{let{message:i}=s,o=i.pubkey===e.chat.pubkey,r=e.conversation.members.length!==2,n=$(i.pubkey);return c`<div class=${Xs({row:!0,own:o,first:t})} data-id=${i.id}>
    ${o||!r?l:t?tt(n,St(i.pubkey)):c`<span class="indent"></span>`}
    <div class="column">
      <div class="bubble" part="card">
        ${t&&!o&&r?c`<div class="author">${n}</div>`:l}
        ${Ni(i,e)} ${ei(s,e)} ${Fi(s,e)}
      </div>
      ${Li(s,e)}
    </div>
    ${s.deleted?l:Di(s,e)}
  </div>`};var ji=300,Ii=(s,t)=>{let[e,i]=[s[t-1]?.message,s[t]?.message];return e?.pubkey!==i?.pubkey||(i?.created_at??0)-(e?.created_at??0)>ji},oi=s=>{let t=s.messages,e=ze([...s.entries.values()]);if(e.length===0){let{chat:i,conversation:o}=s,r=i.transports.find(n=>n.id===o.transport)?.readOnce;return c`<div class="str-empty">
      <p>${t.noMessages}</p>
      ${r?c`<p class="str-hint">${t.olderElsewhere}</p>`:""}
    </div>`}return c`<div class="messages" role="log">
    ${pt(e,({day:i})=>i,({entries:i})=>c`<div class="day">
          ${Et(i[0]?.message.created_at??0,t)}
        </div>
        ${pt(i,o=>o.message.id,(o,r)=>ii(o,Ii(i,r),s))}`)}
  </div>`},ne=(s,t)=>{let e=s.shadowRoot?.querySelector(`[data-id="${CSS.escape(t)}"]`);e?.scrollIntoView({block:"center"}),e?.classList.add("found"),setTimeout(()=>e?.classList.remove("found"),2e3)};var dt=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(r=(o<3?n(r):o>3?n(t,e,r):n(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},et=class extends T{constructor(){super(...arguments),this.conversation="",this.messages=P,this._count=0,this._load=async()=>{let{chat:t,conversation:e}=this;this._count=t?await bs(t,e).catch(()=>0):0}}static{this.styles=[...C,A`
      :host {
        padding: 0 var(--str-space-3);
        color: var(--str-color-on-surface-variant);
        font-size: var(--str-text-sm);
      }
    `]}connectedCallback(){super.connectedCallback(),window.addEventListener(ct,this._load)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(ct,this._load)}updated(t){(t.has("chat")||t.has("conversation"))&&this._load()}render(){let{chat:t,messages:e}=this;return t&&this._count>0?c`<span>${e.waiting(this._count)}</span>
          <button
            type="button"
            class="str-button str-text str-small"
            part="button"
            @click=${()=>{Xt(t,!0)}}
          >
            ${e.sendNow}
          </button>`:l}};dt([p({attribute:!1})],et.prototype,"chat",void 0);dt([p()],et.prototype,"conversation",void 0);dt([p({attribute:!1})],et.prototype,"messages",void 0);dt([u()],et.prototype,"_count",void 0);et=dt([S("str-chat-waiting")],et);var g=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(r=(o<3?n(r):o>3?n(t,e,r):n(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},Ft=s=>(s??"").split(/[\s,]+/).filter(Boolean),f=class extends L{constructor(){super(...arguments),this.transport="auto",this.mode="read-write",this.minSecurity="public",this.allowDowngrade=!0,this.filesButton=!1,this.heading="",this._opened={type:"none"},this._opening=!1,this._settings={},this._form=B(rt),this._text="",this._uploading=!1,this._notice="",this._inviting=!1,this._asked="",this._changed=({conversation:t,message:e})=>{if(t&&this._opened.type==="error"&&t===this.conversation){this._asked="",this._openAsked();return}t&&t!==this._open?.id||(e&&(I([e.pubkey]).then(()=>this.requestUpdate()),this._read()),this.requestUpdate())}}static{this.styles=[...C,Rs]}get _open(){let t=this._opened;return t.type==="open"?this._chat?.conversation(t.conversation.id):void 0}get _transport(){return this._chat?.transports.find(t=>t.id===this._open?.transport)}get _viewPlugins(){return Xe(this._form,this.viewPlugins?Ft(this.viewPlugins):void 0)}willUpdate(t){if(t.has("config")&&this.config&&Object.assign(this,Ps(this.config)),t.has("input")||t.has("plugins")){let e=this.plugins===void 0?rt:Ft(this.plugins);Is(this.input,e).then(i=>{this._form=i})}super.willUpdate(t)}updated(){this._openAsked()}disconnectedCallback(){super.disconnectedCallback(),this._unwatch?.(),this._asked=""}_guest(){return Cs()}_started(){this._asked="",this._opened={type:"none"}}async _openAsked(){let{_chat:t,conversation:e,transport:i,target:o,members:r,relays:n}=this,{minSecurity:a,allowDowngrade:h}=this,m=JSON.stringify([e,i,o,r,n,a,h]);if(!t||m===this._asked)return;this._asked=m,this._opening=!0;let _=await kt(t,{transport:i,...e||o?{target:e??o}:{},members:Ft(r),relays:Ft(n),minSecurity:a,allowDowngrade:h});this._asked===m&&(this._opening=!1,await this._show(_))}async _show(t){let e=this._chat;if(this._unwatch?.(),this._unwatch=void 0,this._upgrade=void 0,this._replyTo=void 0,this._editing=void 0,this._notice="",this._opened=t,!e||t.type!=="open")return;let{id:i,members:o}=t.conversation;if(this._unwatch=e.watch(i),this._settings=await e.settings(i),this._text=this._settings.draft??"",I([...o]).then(()=>this.requestUpdate()),this.dispatchEvent(new CustomEvent("chat-open",{detail:t.conversation})),this._read(),this._transport?.level!=="basic"||this._settings.acceptedDowngrade)return;let n=o.filter(h=>h!==e.pubkey),a=await e.choose(n);a.type==="use"&&a.level==="high"&&this._open?.id===i&&(this._upgrade=a.transport)}async _read(){let{_chat:t,_open:e}=this;t&&e&&document.visibilityState==="visible"&&await t.markRead(e.id)}_report(t){t.success||(this._notice=this._m.failed(t.error.message))}async _writer(){let t=this._chat;if(!t||!ee(t))return t;let e=await Dt().catch(()=>{});if(!e){this._notice=this._m.signInHint;return}let i=this._open;return i&&await e.open(i.transport,i.target,i.relays),this._connect(),e}async _send(t){let e=this._open?.id,i=await this._writer();!i||!e||(this._notice="",this._report(await i.send(e,t)))}_setDraft(t){this._text=t;let{_chat:e,_open:i}=this;e&&i&&!this._editing&&e.configure(i.id,{draft:t})}_cancel(){this._editing&&(this._text=""),this._editing=void 0,this._replyTo=void 0}async _switchTo(t,e,i=!1){let o=this._chat;if(!o)return;let r=e.filter(a=>a!==o.pubkey),n=await o.create(t,{members:r});this._report(n),n.success&&(i&&await o.configure(n.data.id,{acceptedDowngrade:!0}),await this._show({type:"open",conversation:n.data}))}_switchDown(t){confirm(`${this._m.continueWith(V(t,this._m))}? ${this._m.lessWarning}`)&&this._switchTo(t,this._open?.members??[],!0)}async _configure(t){let{_chat:e,_open:i}=this;!e||!i||(await e.configure(i.id,t),this._settings=await e.settings(i.id))}async _leave(){let{_chat:t,_open:e}=this;if(!t||!e||!confirm(this._m.leaveConfirm))return;let i=await t.leave(e.id);this._report(i),i.success&&(this._opened={type:"none"},this.dispatchEvent(new CustomEvent("chat-left",{detail:e})))}async _invite(t){let{_chat:e,_open:i}=this,o=ts(t);if(!(!e||!i)){this._inviting=!1,o||(this._notice=this._m.notPeople);for(let r of o??[])this._report(await e.invite(i.id,r))}}_act(t,e){let{_chat:i,_open:o,_transport:r}=this;if(!i||!o||!r)return;let n=t.run({message:e,conversation:o,level:r.level,pubkey:i.pubkey,reply:a=>i.send(o.id,a)});n instanceof HTMLElement&&this._showPanel(t.label,n)}_showPanel(t,e){let i=()=>{this._panel?.view===e&&(this._panel=void 0)};e.addEventListener("close",i,{once:!0}),e.addEventListener("chat-jump",o=>{i(),this.updateComplete.then(()=>ne(this,o.detail))}),this._panel={label:t,view:e}}async _showItem(t,e,i){this._showPanel(t.label,await Ls(t,e,i,this._m))}_rowContext(t,e,i){let o=Be(t.messages(e.id),t.pubkey);return{chat:t,conversation:e,level:i,plugins:this._viewPlugins,messages:this._m,trusted:o.some(r=>r.message.pubkey===t.pubkey),canWrite:this.mode!=="read",entries:new Map(o.map(r=>[r.message.id,r])),on:{react:(r,n,a)=>{this._send(Le(r,n,a))},reply:r=>{this._editing=void 0,this._replyTo=r},edit:r=>{this._replyTo=void 0,this._editing=r,this._text=r.text},send:r=>{this._send(r)},remove:r=>{this._send(Ie(r))},shareAgain:r=>{let n=Ue(r);n&&this._send(n)},retry:r=>{t.retry(e.id,r).then(n=>this._report(n))},act:(r,n)=>this._act(r,n),show:(r,n)=>this._showPanel(r,n),report:r=>this._report(r),jump:r=>ne(this,r)}}}_input(t,e){let i=this._m,{_replyTo:o,_editing:r}=this,n=r?i.editing:o?`${i.replyingTo($(o.message.pubkey))}: ${o.text}`:"",a=t.members.length>0?t.members:[...new Set(this._chat?.messages(t.id).map(h=>h.pubkey))];return c`<str-chat-waiting
        .chat=${this._chat}
        .conversation=${t.id}
        .messages=${i}
      ></str-chat-waiting>
      <str-chat-input
      exportparts="input, button, primary, hint"
      .text=${this._text}
      .context=${n}
      .people=${a.filter(h=>h!==this._chat?.pubkey)}
      .form=${this._form}
      .mentions=${K(this._viewPlugins,"profile")}
      .security=${`${V(t.transport,i)} \xB7 ${i.levels[e]}`}
      .securityHint=${i.levelHints[e]}
      ?uploading=${this._uploading}
      ?files-button=${this.filesButton}
      .messages=${i}
      @chat-text=${h=>this._setDraft(h.detail)}
      @chat-send=${({detail:h})=>h.draft?void this._send(h.draft):void js(this,h.text??"",h.files)}
      @chat-cancel=${()=>this._cancel()}
    ></str-chat-input>`}_dialogs(){return this._panel?Os(this._panel,()=>{this._panel=void 0}):this._inviting?Ts(this._m,{add:t=>{this._invite(t)},close:()=>{this._inviting=!1}}):l}_without(){let t=this._m,e=this._opened;return e.type==="choose"?Pt(e,t,{invite:()=>{navigator.clipboard.writeText(t.inviteText),this._notice=t.invited},use:o=>{this._switchTo(o,e.members)}}):this._opening?c`<div class="str-loading">${t.loading}</div>`:this._chat&&ee(this._chat)&&(this.members||e.type==="error")?this._signIn():c`<div class="str-empty">
      ${e.type==="error"?t.failed(e.error.message):t.nothingOpen}
    </div>`}render(){let{_chat:t,_open:e,_transport:i,_m:o}=this;if(!t)return this._signIn();let r=this._notice?c`<div class="notice str-message" role="status">${this._notice}</div>`:l;if(!e||!i)return c`<slot name="back"></slot>${this._without()}${r}`;let{level:n}=i;return c`${rs({conversation:e,level:n,settings:this._settings,pubkey:t.pubkey,heading:this.heading,messages:o,canInvite:i.capabilities.invite,lower:this.allowDowngrade?Ns(t,n,this.minSecurity):[],items:Fs(this,t,e,o),on:{configure:a=>{this._configure(a)},invite:()=>{this._inviting=!0},switchTo:a=>this._switchDown(a),show:a=>{this._showItem(a,t,e)},leave:()=>{this._leave()}}})}
      ${this._upgrade?Ds(o,()=>{this._switchTo(this._upgrade??"",e.members)}):l}
      <div class="scroll">
        ${this.mode==="write"?l:oi(this._rowContext(t,e,n))}
      </div>
      ${r}${this.mode==="read"?l:this._input(e,n)}
      ${this._dialogs()}`}};g([p()],f.prototype,"conversation",void 0);g([p()],f.prototype,"transport",void 0);g([p()],f.prototype,"target",void 0);g([p()],f.prototype,"members",void 0);g([p()],f.prototype,"relays",void 0);g([p()],f.prototype,"plugins",void 0);g([p()],f.prototype,"input",void 0);g([p({attribute:"view-plugins"})],f.prototype,"viewPlugins",void 0);g([p()],f.prototype,"mode",void 0);g([p({attribute:"min-security"})],f.prototype,"minSecurity",void 0);g([p({attribute:"allow-downgrade",converter:s=>s!=="false"})],f.prototype,"allowDowngrade",void 0);g([p({type:Boolean,attribute:"files-button"})],f.prototype,"filesButton",void 0);g([p()],f.prototype,"heading",void 0);g([p({type:Object})],f.prototype,"config",void 0);g([u()],f.prototype,"_opened",void 0);g([u()],f.prototype,"_opening",void 0);g([u()],f.prototype,"_settings",void 0);g([u()],f.prototype,"_form",void 0);g([u()],f.prototype,"_text",void 0);g([u()],f.prototype,"_replyTo",void 0);g([u()],f.prototype,"_editing",void 0);g([u()],f.prototype,"_uploading",void 0);g([u()],f.prototype,"_notice",void 0);g([u()],f.prototype,"_upgrade",void 0);g([u()],f.prototype,"_inviting",void 0);g([u()],f.prototype,"_panel",void 0);f=g([S("str-chat")],f);var ht=(s,t,e="str-text")=>c`<button type="button" class="str-button ${e} str-small" part="button" @click=${t}>
    ${s}
  </button>`,ae=(s,t,e)=>c`<div class="device str-message str-info" role="status">
    <p>${s}</p>
    ${t?c`<code>${t}</code>`:l}
    <div class="str-toolbar">${e}</div>
  </div>`,ri=({state:s,devices:t,messages:e,error:i,run:o})=>c`${s.requests.map(({code:r})=>ae(e.deviceAsks,r,c`${ht(e.deviceAdd,()=>o(()=>t.answer(r,!0)),"str-filled")}
      ${ht(e.deviceRefuse,()=>o(()=>t.answer(r,!1)))}`))}
  ${s.code?ae(e.deviceCompare,s.code,ht(e.cancel,()=>{t.dismiss()})):s.isNew?ae(e.deviceNew,"",c`${ht(e.deviceAsk,()=>o(t.ask),"str-tonal")}
            ${ht(e.notNow,()=>{t.dismiss()})}`):l}
  ${i?c`<div class="str-message str-error" role="alert">${i}</div>`:l}`;var ce=s=>t=>{t.preventDefault();let e=new FormData(t.target);s(i=>String(e.get(i)??"").trim())},Lt=(s,t,e="",i=!1)=>c`<label class="str-field">
    <span class="str-label">${t}</span>
    <input class="str-input" part="input" name=${s} ?required=${i} />
    ${e?c`<span class="str-hint">${e}</span>`:l}
  </label>`,le=s=>c`<button type="submit" class="str-button str-filled" part="button primary">${s}</button>`,Ri=({pubkey:s,profile:t},e,i)=>s===e?i.noteToSelf:t?.display_name?.trim()||t?.name?.trim()||$(s),Mi=({messages:s,picked:t,known:e,self:i,on:o})=>c`<div class="str-field">
    <span class="str-label">${s.people}</span>
    ${t.length>0?c`<div class="picked">
          ${t.map(r=>{let n=Ri(r,i,s),a=r.profile?.picture?.startsWith("https://")?r.profile.picture:St(r.pubkey);return c`<span class="str-chip person">
              ${tt(n,a)} <span>${n}</span>
              <button
                type="button"
                class="str-icon-button"
                part="button"
                aria-label=${s.removePerson(n)}
                @click=${()=>o.unpick(r.pubkey)}
              >×</button>
            </span>`})}
        </div>`:l}
    <str-people-search
      .known=${e}
      selfLabel=${s.noteToSelf}
      knownLabel=${s.inYourChats}
      .exclude=${t.map(r=>r.pubkey)}
      self=${i}
      placeholder=${s.peopleHint}
      exportparts="input, menu"
      @str-person-pick=${r=>o.pick(r.detail)}
    ></str-people-search>
  </div>`,Ui=s=>{let{messages:t,create:e,transports:i,defaultTransport:o,on:r}=s;return c`<form class="form" @submit=${ce(n=>r.start(n("title")))}>
    ${Mi(s)}
    ${e.includes("group")?Lt("title",t.groupTitle):l}
    <label class="str-field">
      <span class="str-label">${t.defaultTransport}</span>
      <select
        class="str-input"
        part="input"
        @change=${n=>r.prefer(n.target.value)}
      >
        <option value="auto" ?selected=${o==="auto"}>${t.automatic}</option>
        ${i.filter(n=>n.level!=="public").map(n=>c`<option value=${n.id} ?selected=${o===n.id}>
                ${V(n.id,t)}
              </option>`)}
      </select>
    </label>
    ${le(t.create)}
  </form>`},Bi=({messages:s,on:t})=>c`<form class="form" @submit=${ce(e=>t.open(e("target")))}>
      ${Lt("target",s.openChannel,s.channelHint,!0)} ${le(s.openChannel)}
    </form>
    <hr class="str-divider" />
    <form class="form" @submit=${ce(e=>t.channel(e("title"),e("about")))}>
      ${Lt("title",s.newChannel,"",!0)} ${Lt("about",s.about)} ${le(s.newChannel)}
    </form>`,ni=s=>{let{messages:t,create:e,error:i,hidden:o,on:r}=s,n=e.includes("dm")||e.includes("group");return c`<str-dialog .open=${!o} heading=${t.newChat} @close=${r.close}>
    ${i?c`<div class="str-message str-error" role="alert">${i}</div>`:l}
    ${n?Ui(s):l}
    ${n&&e.includes("channel")?c`<hr class="str-divider" />`:l}
    ${e.includes("channel")?Bi(s):l}
  </str-dialog>`};var pe=0,ai=()=>pe>0&&"Notification"in globalThis&&Notification.permission==="default",ci=async()=>"Notification"in globalThis&&await Notification.requestPermission()==="granted",zi=()=>"Notification"in globalThis&&Notification.permission==="granted";function Sa(s,t={}){let e=({pubkey:n,message:a})=>s.length>1?`${$(a.pubkey)} \u2192 ${$(n)}`:$(a.pubkey),i=async n=>{if(!zi())return;let{pubkey:a,conversation:h,message:m}=n,_=(t.title??e)(n),d={body:(t.text??(()=>es(m.content).slice(0,200)))(n),tag:`${a}:${h.id}`,data:{pubkey:a,conversation:h.id},...t.icon?{icon:t.icon}:{}};try{let v=new Notification(_,d);v.onclick=()=>{window.focus(),t.onClick?.(n),v.close()}}catch{await(await navigator.serviceWorker?.getRegistration())?.showNotification(_,d)}};pe++;let o=gs(s,n=>{i(n)},n=>document.visibilityState==="visible"&&(t.isShown?.(n)??!0)),r=!1;return()=>{r||(r=!0,pe--,o())}}var ut=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(r=(o<3?n(r):o>3?n(t,e,r):n(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},Hi=10080*60*1e3,li=s=>`stufftr-chat:offer-later:${s}`,Wi=s=>{try{return he(),Date.now()-Number(localStorage.getItem(li(s))??0)<Hi}catch{return!1}},qi=s=>{try{localStorage.setItem(li(s),String(Date.now()))}catch{}},st=class extends T{constructor(){super(...arguments),this.pubkey="",this.hasChats=!1,this.messages=P,this._hidden=new Set}static{this.styles=[...C,A`
      .notice {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--str-space-2);
        margin: var(--str-space-2) var(--str-space-3);
      }
      span {
        flex: 1;
        min-width: 10rem;
      }
    `]}connectedCallback(){super.connectedCallback(),this._stop=$t(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._stop?.()}get _offer(){if(!this.hasChats)return;let t=e=>!this._hidden.has(e)&&!Wi(e);if(t("notify")&&ai())return"notify";if(t("sync")&&Kt(this.pubkey))return"sync"}_hide(t){this._hidden=new Set([...this._hidden,t])}async _turnOn(t){if(this._hide(t),t==="notify"){await ci();return}Kt(this.pubkey)?.turnOn?.(),this.dispatchEvent(new CustomEvent("chat-sync-show",{bubbles:!0,composed:!0}))}render(){let t=this.messages,e=this._offer;return e?c`<div class="notice str-message str-info" role="status">
      <span>${e==="notify"?t.notifyOffer:t.syncOffer}</span>
      <button
        type="button"
        class="str-button str-tonal str-small"
        part="button"
        @click=${()=>{this._turnOn(e)}}
      >
        ${t.offerTurnOn}
      </button>
      <button
        type="button"
        class="str-button str-text str-small"
        part="button"
        @click=${()=>{qi(e),this._hide(e)}}
      >
        ${t.offerLater}
      </button>
    </div>`:l}};ut([p()],st.prototype,"pubkey",void 0);ut([p({type:Boolean,attribute:!1})],st.prototype,"hasChats",void 0);ut([p({attribute:!1})],st.prototype,"messages",void 0);ut([u()],st.prototype,"_hidden",void 0);st=ut([S("str-chat-offers")],st);var jt=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(r=(o<3?n(r):o>3?n(t,e,r):n(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},Ki=new Set(["recoveryPhrase","setupStrong"]),ft=class extends T{constructor(){super(...arguments),this.pubkey="",this.messages=P,this._open=!1}static{this.styles=[...C,A`
      .notice {
        display: flex;
        align-items: center;
        gap: var(--str-space-2);
        margin: var(--str-space-2) var(--str-space-3);
      }
      span {
        flex: 1;
      }
      str-post-sync {
        display: block;
        margin: var(--str-space-2) var(--str-space-3);
      }
    `]}connectedCallback(){super.connectedCallback(),this._stop=$t(()=>{let t=Wt(this.pubkey)?.state().state;(!t||t==="ready"||t==="off")&&(this._open=!1),this.requestUpdate()})}disconnectedCallback(){super.disconnectedCallback(),this._stop?.()}async show(){let t=qt(this.pubkey),{state:e,action:i}=t?.state()??{};e==="needsUserAction"&&!Ki.has(i??"")&&t?.unlock?.(),await import("./sync-NANY6U64.js"),this._open=!0}render(){let t=this.messages,e=this._open?Wt(this.pubkey):qt(this.pubkey);return e?this._open?c`<str-post-sync .sync=${e}></str-post-sync>`:c`<div class="notice str-message str-info" role="status">
      <span>${t.syncWaits}</span>
      <button
        type="button"
        class="str-button str-tonal str-small"
        part="button"
        @click=${()=>{this.show()}}
      >
        ${t.syncOpen}
      </button>
    </div>`:l}};jt([p()],ft.prototype,"pubkey",void 0);jt([p({attribute:!1})],ft.prototype,"messages",void 0);jt([u()],ft.prototype,"_open",void 0);ft=jt([S("str-chat-sync")],ft);var D=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(r=(o<3?n(r):o>3?n(t,e,r):n(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},Gi=(s,t)=>c`<span
  class="str-badge str-primary"
  part="badge"
  aria-label=${s?t.unread(s):t.markedUnread}
  >${s||"\u2022"}</span
>`,E=class extends L{constructor(){super(...arguments),this.filter="",this.create="dm,group",this._list=[],this._query="",this._new=!1,this._picked=[],this._error="",this._starting=!1,this._default="auto",this._deviceError="",this._title="",this._named=new Set,this._changed=()=>{this._load()}}static{this.styles=[...C,Us]}_started(){this._list=[],this._load()}async _load(){let t=this._chat,e=await t?.list()??[];if(t!==this._chat)return;this._list=e,this._default=await t?.defaultTransport()??"auto",this._devices=await t?.devices?.state();let i=e.flatMap(o=>o.conversation.members.slice(0,8));(await I(i)).size>0&&this.requestUpdate()}_select(t){this._close(),this._chat?.markRead(t.id),this.dispatchEvent(new CustomEvent("chat-select",{detail:t,bubbles:!0,composed:!0}))}_closed(){this._starting||this._close()}async _startWith(t){this._starting||(this._error="",this._starting=!0,await t().catch(e=>{this._error=this._m.failed(e instanceof Error?e.message:String(e))}),this._starting=!1)}async _device(t){this._deviceError="";let e=await t().catch(i=>({success:!1,error:i instanceof Error?i:new Error(String(i))}));e.success||(this._deviceError=this._m.failed(e.error.message))}_close(){this._new=!1,this._picked=[],this._choice=void 0,this._error=""}_take(t){t.success?this._select(t.data):this._error=this._m.failed(t.error.message)}async _start(t){let e=this._chat,i=this._picked.map(r=>r.pubkey);if(!e)return;if(i.length===0){this._error=this._m.noPeople;return}this._title=t;let o=await kt(e,{members:i,transport:this._default,...t?{title:t}:{}});o.type==="open"?this._select(o.conversation):o.type==="error"?this._error=this._m.failed(o.error.message):o.type==="choose"&&(await I(i),this._choice=o,this._new=!1)}async _use(t,e){let i=this._chat,o=this._title;if(!i)return;let r=await i.create(t,{members:e,...o?{title:o}:{}});this._take(r)}_lastLine({last:t,lastText:e,settings:i}){if(i.draft)return`\u270E ${Gt(i.draft)}`;let r=t&&!e&&(this._chat?.attachments(t).length??0)>0?this._m.file:Gt(e);return t?.pubkey===this._chat?.pubkey&&r?`${this._m.you}: ${r}`:r}_row(t){let{conversation:e,last:i,unread:o,settings:r,level:n}=t,a=this._m,h=this._chat?.pubkey??"",m=ss(e,h,a.you),_=e.id===this.selected,d=o>0||!!r.unread,v=i?new Date(i.created_at*1e3).toDateString()===new Date().toDateString()?Ct(i.created_at):Et(i.created_at,a):"";return c`<button
      type="button"
      class="str-list-item ${_?"str-active":""} ${d?"unread":""}"
      part="card"
      aria-current=${_?"true":"false"}
      @click=${()=>this._select(e)}
    >
      ${tt(m,is(e,h))}
      <div class="text">
        <div class="name">${m}</div>
        <div class="last">
          ${this._lastLine(t)}
        </div>
      </div>
      <div class="side">
        ${this._named.has(e.id)?c`<span>${a.transports[e.transport]??e.transport}</span>`:l}
        <span title=${`${V(e.transport,a)} \xB7 ${a.levels[n]}`}
          >${r.pinned?"\u{1F4CC} ":""}${r.muted?"\u{1F515} ":""}${v}</span
        >
        ${d?Gi(o,a):l}
      </div>
    </button>`}_dialogs(){let{_chat:t,_m:e,_choice:i}=this;return i?c`<str-dialog .open=${!this._starting} heading=${e.newChat} @close=${()=>this._closed()}>
        ${this._error?c`<div class="str-message str-error" role="alert">${this._error}</div>`:l}
        ${Pt(i,e,{invite:()=>{navigator.clipboard.writeText(e.inviteText)},use:o=>{this._startWith(()=>this._use(o,i.members))}})}
      </str-dialog>`:!this._new||!t?l:ni({messages:e,create:this.create.split(","),transports:t.transports,defaultTransport:this._default,error:this._error,picked:this._picked,known:os(this._list.map(o=>o.conversation),t.pubkey),self:t.pubkey,hidden:this._starting,on:{start:o=>{this._startWith(()=>this._start(o))},pick:o=>{this._picked=[...this._picked,o],this._error="",o.profile||I([o.pubkey]).then(()=>this.requestUpdate())},unpick:o=>{this._picked=this._picked.filter(r=>r.pubkey!==o)},channel:(o,r)=>{this._startWith(async()=>this._take(await t.create("nip28",{title:o,about:r})))},open:o=>{this._startWith(async()=>this._take(await t.open(o.includes("'")?"nip29":"nip28",o)))},prefer:o=>{this._default=o,t.setDefaultTransport(o)},close:()=>this._closed()}})}render(){let{_chat:t,_m:e}=this;if(!t)return this._signIn();let i=typeof this.filter=="string"?hs(this.filter):this.filter,o=this._list.filter(n=>us(n,i)).filter(n=>fs(n,this._query,t.pubkey));this._named=ms(o);let r=t.locked();return c`<div class="top" part="header">
        <slot name="start"></slot>
        <h2>${e.chats}</h2>
        ${this.create==="none"?l:c`<button
                type="button"
                class="str-button str-tonal"
                part="button"
                @click=${()=>{this._new=!0,this._picked=[]}}
              >
                ${e.newChat}
              </button>`}
        <slot name="end"></slot>
      </div>
      <div class="search">
        <input
          class="str-input"
          part="input"
          type="search"
          aria-label=${e.search}
          placeholder=${e.search}
          .value=${this._query}
          @input=${n=>{this._query=n.target.value}}
        />
      </div>
      ${r>0?c`<div class="top str-message str-info">
              <span class="text">${e.locked(r)}</span>
              <button
                type="button"
                class="str-button str-tonal str-small"
                part="button"
                @click=${()=>{t.unlock()}}
              >
                ${e.unlock}
              </button>
            </div>`:l}
      <str-chat-sync .pubkey=${t.pubkey} .messages=${e}></str-chat-sync>
      <str-chat-offers
        @chat-sync-show=${()=>{this.renderRoot.querySelector("str-chat-sync")?.show()}}
        .pubkey=${t.pubkey}
        .hasChats=${this._list.length>0}
        .messages=${e}
      ></str-chat-offers>
      ${this._starting?c`<div class="str-message str-info" role="status">${e.starting}</div>`:l}
      ${t.devices&&this._devices?ri({state:this._devices,devices:t.devices,messages:e,error:this._deviceError,run:n=>{this._device(n)}}):l}
      <div class="rows" part="content">
        ${pt(o,n=>n.conversation.id,n=>this._row(n))}
        ${o.length===0?c`<div class="str-empty">
                ${e.noChats}${this.create==="none"?l:c`<br />${e.noChatsHint}`}
              </div>`:l}
      </div>
      ${this._dialogs()}`}};D([p()],E.prototype,"selected",void 0);D([p()],E.prototype,"filter",void 0);D([p()],E.prototype,"create",void 0);D([u()],E.prototype,"_list",void 0);D([u()],E.prototype,"_query",void 0);D([u()],E.prototype,"_new",void 0);D([u()],E.prototype,"_picked",void 0);D([u()],E.prototype,"_error",void 0);D([u()],E.prototype,"_starting",void 0);D([u()],E.prototype,"_default",void 0);D([u()],E.prototype,"_choice",void 0);D([u()],E.prototype,"_devices",void 0);D([u()],E.prototype,"_deviceError",void 0);E=D([S("str-chat-list")],E);var O=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(r=(o<3?n(r):o>3?n(t,e,r):n(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},k=class extends T{constructor(){super(...arguments),this.layout="auto",this.filter="",this.create="dm,group",this.mode="read-write",this.minSecurity="public",this.allowDowngrade=!0,this.filesButton=!1}static{this.styles=[...C,Bs]}connectedCallback(){super.connectedCallback(),this._unfollow=J(t=>{!t&&!this.chat&&(this.conversation=void 0)})}disconnectedCallback(){super.disconnectedCallback(),this._unfollow?.()}willUpdate(t){t.has("theme")&&this.classList.toggle("dark",this.theme==="dark"),t.has("chat")&&t.get("chat")!==void 0&&(this.conversation=void 0)}_open(t){this.conversation=t}render(){let t={...P,...this.messages},{conversation:e}=this;return c`<div class="panel ${this.layout} ${e?"open":""}" part="container">
      <str-chat-list
        exportparts=${Rt}
        .chat=${this.chat}
        .messages=${this.messages}
        .selected=${e}
        .filter=${this.filter}
        .create=${this.create}
        @chat-select=${i=>this._open(i.detail.id)}
      >
        <slot name="start" slot="start"></slot>
        <slot name="end" slot="end"></slot>
      </str-chat-list>
      <str-chat
        exportparts=${Rt}
        .chat=${this.chat}
        .messages=${this.messages}
        .conversation=${e}
        .plugins=${this.plugins}
        .input=${this.input}
        .viewPlugins=${this.viewPlugins}
        .mode=${this.mode}
        .minSecurity=${this.minSecurity}
        .allowDowngrade=${this.allowDowngrade}
        ?files-button=${this.filesButton}
        @chat-open=${i=>this._open(i.detail.id)}
        @chat-left=${()=>this._open(void 0)}
      >
        <button
          slot="back"
          type="button"
          class="str-icon-button back"
          part="button"
          aria-label=${t.back}
          title=${t.back}
          @click=${()=>this._open(void 0)}
        >
          ←
        </button>
      </str-chat>
    </div>`}};O([p({attribute:!1})],k.prototype,"chat",void 0);O([p({attribute:!1})],k.prototype,"messages",void 0);O([p({reflect:!0})],k.prototype,"conversation",void 0);O([p()],k.prototype,"layout",void 0);O([p()],k.prototype,"filter",void 0);O([p()],k.prototype,"create",void 0);O([p()],k.prototype,"plugins",void 0);O([p()],k.prototype,"input",void 0);O([p({attribute:"view-plugins"})],k.prototype,"viewPlugins",void 0);O([p()],k.prototype,"mode",void 0);O([p({attribute:"min-security"})],k.prototype,"minSecurity",void 0);O([p({attribute:"allow-downgrade",converter:s=>s!=="false"})],k.prototype,"allowDowngrade",void 0);O([p({type:Boolean,attribute:"files-button"})],k.prototype,"filesButton",void 0);O([p({reflect:!0})],k.prototype,"theme",void 0);k=O([S("str-chat-panel")],k);export{ys as a,uo as b,fo as c,mi as d,gi as e,te as f,Dt as g,f as h,ci as i,zi as j,Sa as k,E as l,k as m};
/*! Bundled license information:

lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/guard.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=chunk-LBJCGYPM.js.map
