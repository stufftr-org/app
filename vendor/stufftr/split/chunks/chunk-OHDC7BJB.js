import{a as Ke}from"./chunk-Q2K5SAAQ.js";import{a as We}from"./chunk-IPIR7V4S.js";import{a as C,b as y,c as _}from"./chunk-EMZWKKXD.js";import{g as nt}from"./chunk-C4QAO7CR.js";import{$ as Te,A as Et,B as de,C as pe,D as ce,E as ye,G as ot,I as _e,J as $e,K as we,L as xe,M as Se,X as Ee,Z as Pe,_ as ke,a as K,aa as Fe,b as Zt,ca as De,ga as Me,ha as Re,ia as Ae,ja as Ce,l as te,la as Ne,m as B,ma as Le,n as ae,na as Oe,oa as Ie,z as le}from"./chunk-PCTGBOBB.js";import{d as he}from"./chunk-FRCOT7PS.js";import{e as ee,f as re,g as st,h as se,i as ie,j as oe,l as ne}from"./chunk-MZMVIZKL.js";import{a as fe,b as ge,c as Pt,d as it}from"./chunk-FB4YXUDO.js";import{d as ue,e as me}from"./chunk-AINQYMKR.js";import{d as be}from"./chunk-U6DK3HJM.js";import{b as Ge,d as Tt,f as qe,h as He}from"./chunk-36RCAI7N.js";import{a as $,b as ve}from"./chunk-HKC2O3SH.js";import{f as Xt,i as Jt}from"./chunk-VARFDIAG.js";import{p as Qt}from"./chunk-EQYRRVV4.js";import{a as Be,i as ze,k as W,m as Ve}from"./chunk-RHOZB4ER.js";import{L as M,N as k,a as P,b as a,f as d,h as x,i as p,j as u,k as kt,q as Ue,r as je}from"./chunk-RAW67ZOH.js";import{D as jt,Ia as _t,Ka as $t,M as Bt,Na as wt,Oa as xt,Pa as rt,R as zt,Ta as St,U as Vt,Wa as Yt,a as q,b as ht,d as Z,e as It,f as Ut,fa as gt,g as H,ga as vt,ha as bt,i as tt,ja as yt,ka as Gt,l as ft,na as O,oa as qt,pa as Ht,qa as Kt,ta as D,ua as et,wa as Wt}from"./chunk-UM4QNRHE.js";var as=P`
  :host {
    display: block;
  }

  /* Messages: the same look as str-message */
  .error,
  .success {
    margin: var(--str-space-2) 0;
    padding: var(--str-space-3) var(--str-space-4);
    border: 1px solid;
    border-radius: var(--str-radius-sm);
    font-size: var(--str-text-md);
  }

  .error {
    background: var(--str-color-error-container);
    border-color: color-mix(in srgb, var(--str-color-error) 35%, transparent);
    color: var(--str-color-on-error-container);
  }

  .success {
    background: var(--str-color-success-container);
    border-color: color-mix(in srgb, var(--str-color-success) 35%, transparent);
    color: var(--str-color-on-success-container);
  }

  .loading {
    padding: var(--str-space-8) var(--str-space-4);
    color: var(--str-color-on-surface-variant);
    text-align: center;
  }

  /* Form fields: the same look as str-field / str-input */
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-1);
    margin-bottom: var(--str-space-4);
  }

  .field label {
    color: var(--str-color-on-surface);
    font-size: var(--str-text-sm);
    font-weight: 500;
  }

  .field input:not([type='checkbox']),
  .field textarea {
    width: 100%;
    min-height: 2.75em;
    padding: var(--str-space-2) var(--str-space-3);
    border: 1px solid var(--str-color-outline);
    border-radius: var(--str-radius-xs);
    background: var(--str-color-surface-container-lowest);
    color: var(--str-color-on-surface);
    font: inherit;
    font-size: var(--str-text-md);
    transition:
      border-color var(--str-motion-duration) var(--str-motion-easing),
      box-shadow var(--str-motion-duration) var(--str-motion-easing);
  }

  .field input:focus,
  .field textarea:focus {
    outline: none;
    border-color: var(--str-color-primary);
    box-shadow: inset 0 0 0 1px var(--str-color-primary);
  }

  /* A yes/no field: its box at the start, its own size */
  .field input[type='checkbox'] {
    align-self: flex-start;
    width: 1.25em;
    height: 1.25em;
    margin: 0;
    accent-color: var(--str-color-primary);
  }

  .field textarea {
    min-height: 6em;
    resize: vertical;
  }

  .field-error {
    color: var(--str-color-error);
    font-size: var(--str-text-sm);
  }

  /* Buttons without a primitive class: the look of str-button (outlined), .primary filled */
  button:not([class*='str-']) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--str-space-2);
    min-height: 2.5em;
    padding: 0 var(--str-space-4);
    border: 1px solid var(--str-color-outline-variant);
    border-radius: var(--str-radius-full);
    background: transparent;
    color: var(--str-color-primary);
    font: inherit;
    font-size: var(--str-text-md);
    font-weight: 500;
    cursor: pointer;
    transition:
      background-color var(--str-motion-duration) var(--str-motion-easing),
      box-shadow var(--str-motion-duration) var(--str-motion-easing);
  }

  button:not([class*='str-']):hover:not(:disabled) {
    background: color-mix(in srgb, currentColor 8%, transparent);
  }

  button:not([class*='str-']):focus-visible {
    outline: none;
    box-shadow: var(--str-focus-ring);
  }

  button:not([class*='str-']):disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  button:not([class*='str-']).primary {
    background: var(--str-color-primary);
    border-color: var(--str-color-primary);
    color: var(--str-color-on-primary);
  }

  button:not([class*='str-']).primary:hover:not(:disabled) {
    background: color-mix(in srgb, var(--str-color-on-primary) 10%, var(--str-color-primary));
    box-shadow: var(--str-elevation-1);
  }

  .required::after {
    content: ' *';
    color: var(--str-color-error);
  }
`,Y=[...M,as];var z=class extends k{dispatchCustomEvent(t,r,s={}){let i=new CustomEvent(t,{detail:r,bubbles:!0,composed:!0,...s});return this.dispatchEvent(i),i}showError(t){this.dispatchCustomEvent("str-post-error",{message:t})}};var Ft={};function Di(e){Ft={...Ft,...e}}var at=()=>Ft;var lt={completionSearching:"Searching\u2026",completionNone:e=>`Nothing found for \u201C${e}\u201D`,mentionOf:(e,t)=>`${e} is mentioned (${t})`};var X={...xe,...lt,submit:"Create Post",submitting:"Creating...",loadingManifest:"Loading Manifest...",published:e=>`Published to ${e} event(s)!`,created:"Post created successfully!",doneWithoutPost:"Done!",sendAt:"Publish at",sendAtHint:"Empty: now. Signed now, sent at that time while the app is open, else when it opens",scheduled:e=>`Saved to the outbox: published at ${e.toLocaleString()}`,saveDraft:"Save draft",draftSaved:"Draft saved in the outbox",queued:"Saved to the outbox: the photos upload on wifi or when you choose, then the post is published",afterPublishFailed:e=>`Published, but: ${e.join("; ")}`,stepSigning:"Waiting for your signer to approve\u2026",stepSigner:"Asking your signer who you are\u2026",savingDraft:"Saving the draft\u2026",signInToPublish:"Sign in to publish: posts are signed with your Nostr key.",invalidFields:"Please fix these fields:",unknownError:"Unknown error occurred",notLaterInSpace:"Posts in a private space are published now, with their files uploaded first.",filesElsewhere:"Photos of this draft are on another device: publish it there, or remove those photos to publish it here."};var Ye={identifier:()=>import("./web-IFT4OROU.js"),stars:()=>import("./web-OKWHX5QQ.js"),geo:()=>import("./web-KYULJTPT.js"),date:()=>import("./web-4AGMUATF.js"),profile:()=>import("./web-WURXUQ2J.js"),venue:()=>import("./web-UJBRNKVY.js"),media:()=>import("./web-OJC7HAUA.js"),reference:()=>import("./web-OZFEYFJG.js"),markdown:()=>import("./web-77LZ34EC.js"),hashtag:()=>import("./web-YM7DCHD5.js"),list:()=>import("./web-4EQL65W5.js"),qr:()=>import("./web-B23DHX3K.js"),links:()=>import("./web-GXP4MM3V.js"),payment:()=>import("./web-6O7N3QQ2.js")},Dt=new Map,ls=async e=>{let t=$.get(e);if(t&&(t.inputTagName||!Ye[e]))return;let r=Dt.get(e);if(r){await r;return}let s=Ye[e];if(!s||typeof window>"u")return;let i=s().finally(()=>{Dt.delete(e)});Dt.set(e,i),await i},I=async e=>{if(!e||typeof window>"u")return;let t=Array.from(new Set(e.fields.map(r=>r.uiPlugin).filter(Boolean)));await Promise.all(t.map(r=>ls(r)))};ve(I);var Xe={heading:e=>e===1?"Publish 1 event":`Publish ${e} events`,explanation:"This post was published in test mode: it is signed and only logged. These events go to the relays they were meant for, with the pages it created or linked.",kinds:{0:"profile",1:"note",20:"photo",21:"video",22:"short video",1111:"comment",30023:"article",30078:"app data",30818:"wiki page",31922:"event",31923:"event",31925:"RSVP"},kind:e=>`kind ${e}`,thisPost:"this post",newer:"relays already have a newer version: not sent",checking:"Checking the relays\u2026",publish:e=>e===1?"Publish 1 event":`Publish ${e} events`,publishing:"Publishing\u2026",published:"published",failed:e=>`not published: ${e}`,notLogged:"This post is not in the test-mode log.",close:"Close"};var Je=P`
  :host {
    display: block;
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface);
  }
  h3 {
    margin: 0 0 0.5rem;
    font-size: var(--str-text-lg);
  }
  p {
    margin: 0 0 0.75rem;
    color: var(--str-color-on-surface-variant);
  }
  ul {
    margin: 0 0 0.75rem;
    padding-left: 1.25rem;
  }
  li {
    margin: 0.25rem 0;
  }
  .kind,
  .note {
    color: var(--str-color-on-surface-variant);
  }
  .ok {
    color: var(--str-color-success);
  }
  .error {
    color: var(--str-color-error);
  }
`;var U=function(e,t,r,s){var i=arguments.length,o=i<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var l=e.length-1;l>=0;l--)(n=e[l])&&(o=(i<3?n(o):i>3?n(t,r,o):n(t,r))||o);return i>3&&o&&Object.defineProperty(t,r,o),o},N=class extends k{constructor(){super(...arguments),this.eventId="",this.messages={},this._bundle=[],this._publishing=!1}static{this.styles=[...M,Je]}get _m(){return{...Xe,...this.messages}}willUpdate(t){if(!t.has("eventId"))return;let r=gt(this.eventId);this._bundle=r,this._results=void 0,this._newer=void 0,vt(r).then(s=>{this._bundle===r&&(this._newer=s)})}get _toSend(){return this._bundle.filter(t=>!this._newer?.has(t.event.id))}async _publish(){this._publishing=!0;let t=await bt(this._toSend);this._publishing=!1,this._results=t,this.dispatchEvent(new CustomEvent("dry-run-published",{detail:t,bubbles:!0,composed:!0}))}_status(t){let r=this._m;if(this._newer?.has(t))return a`<span class="note">· ${r.newer}</span>`;let s=this._results?.find(i=>i.id===t);return s?s.ok?a`<span class="ok">· ${r.published}</span>`:a`<span class="error">· ${r.failed(s.error??"")}</span>`:d}render(){let t=this._m;if(this._bundle.length===0&&!this._results)return a`<p>${t.notLogged}</p>`;let r=this._toSend.length;return a`
      <h3>${t.heading(r)}</h3>
      <p>${t.explanation}</p>
      <ul>
        ${this._bundle.map(({event:s},i)=>a`<li>
            <span class="kind">${t.kinds[s.kind]??t.kind(s.kind)}:</span>
            ${Ce(s)||s.id.slice(0,8)}
            ${i===0?a`<span class="note">(${t.thisPost})</span>`:d}
            ${this._status(s.id)}
          </li>`)}
      </ul>
      ${this._results?d:a`<button
              type="button"
              class="str-button str-filled"
              part="button primary"
              ?disabled=${this._publishing||!this._newer||r===0}
              @click=${()=>{this._publish()}}
            >
              ${this._publishing?t.publishing:this._newer?t.publish(r):t.checking}
            </button>`}
    `}};U([p({attribute:"event-id"})],N.prototype,"eventId",void 0);U([p({type:Object,attribute:!1})],N.prototype,"messages",void 0);U([u()],N.prototype,"_bundle",void 0);U([u()],N.prototype,"_newer",void 0);U([u()],N.prototype,"_publishing",void 0);U([u()],N.prototype,"_results",void 0);N=U([x("str-dry-run-publish")],N);var Qe={menu:"More",copyNpub:"Copy author's npub",copyPointer:e=>`Copy ${e}`,copyJson:"Copy event JSON",rawData:"Raw data",publishForReal:"Publish for real\u2026",copied:"Copied",copyFailed:"Couldn't copy",close:"Close",author:"Author",kind:"Kind",dTag:"d tag",pointer:"Link",relays:"Found on",noRelays:"Not fetched from a relay in this session",tags:"Tags",json:"JSON",signature:"Signature"};var Ze=(e,t)=>t==="npub"?e.npub:t==="pointer"?e.pointer:e.json,tr=e=>e.pointer.split("1")[0]??"",er=({raw:e,messages:t,copied:r,onCopy:s,onRaw:i,onPublish:o,items:n,onItem:l,counts:c})=>{let g=(m,w)=>a`<button
    type="button"
    class="str-menu-item"
    role="menuitem"
    @click=${()=>s(m)}
  >
    ${w}${r?.target===m?a`<span class="copied str-hint">${r.ok?t.copied:t.copyFailed}</span>`:d}
  </button>`;return a`<div class="menu str-menu" part="menu" role="menu">
    ${e?a`${g("npub",t.copyNpub)} ${g("pointer",t.copyPointer(tr(e)))}
            ${g("json",t.copyJson)}
            <button type="button" class="str-menu-item" role="menuitem" @click=${i}>
              ${t.rawData}
            </button>`:d}
    ${o?a`<button type="button" class="str-menu-item" role="menuitem" @click=${o}>
            ${t.publishForReal}
          </button>`:d}
    ${n.map(m=>a`<button type="button" class="str-menu-item" role="menuitem" @click=${()=>l(m)}>
        ${c[m.id]?`${m.label} (${c[m.id]})`:m.label}
      </button>`)}
  </div>`},rr=(e,t)=>{let r=[{label:t.author,value:e.npub,code:!0},{label:t.kind,value:String(e.kind)},...e.dTag===void 0?[]:[{label:t.dTag,value:e.dTag,code:!0}],{label:t.pointer,value:e.pointer,code:!0,copy:t.copyPointer(tr(e))},e.relays.length>0?{label:t.relays,value:e.relays,code:!0}:{label:t.relays,value:t.noRelays}];return a`<str-event-data
    exportparts="button"
    .facts=${r}
    .tags=${e.tags}
    .json=${e.json}
    .signature=${e.sig}
    .messages=${t}
  ></str-event-data>`};var sr=P`
  :host {
    position: relative;
    display: inline-block;
    font-size: var(--str-text-sm);
  }
  .menu {
    position: absolute;
    right: 0;
    top: 100%;
    z-index: 10;
  }
  .item-dialog::part(dialog),
  .raw-dialog::part(dialog) {
    width: min(48rem, calc(100vw - 2 * var(--str-space-4)));
  }
`;var T=function(e,t,r,s){var i=arguments.length,o=i<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var l=e.length-1;l>=0;l--)(n=e[l])&&(o=(i<3?n(o):i>3?n(t,r,o):n(t,r))||o);return i>3&&o&&Object.defineProperty(t,r,o),o},ds=(e,t)=>{if(!t)return{event:e};let{manifest:r,manifestRef:s}=t;return{noEdit:!1,component:"composer",initial:s?{"manifest-ref":s}:r?{manifest:JSON.stringify(r)}:{}}},ps=(e,t)=>{let r=Object.entries(e.attributes??{}).map(([i,o])=>`${i}="${o}"`),s=y(e.tagName);return _`<${s}
    ${y(r.join(" "))}
    ${We(i=>{i&&Object.assign(i,t)})}
  ></${s}>`},E=class extends k{constructor(){super(...arguments),this.messages={},this.publishMessages={},this._open=!1,this._logged=!1,this._publishOpen=!1,this._counts={},this._onDryRunChange=()=>{let t=this.event?.id;this._logged=!!t&&ft().some(r=>r.event.id===t)},this._onDocumentClick=t=>{t.composedPath().includes(this)||(this._open=!1)}}static{this.styles=[...M,sr]}willUpdate(t){t.has("event")&&this._onDryRunChange()}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDocumentClick),window.addEventListener(tt,this._onDryRunChange)}disconnectedCallback(){document.removeEventListener("click",this._onDocumentClick),window.removeEventListener(tt,this._onDryRunChange),super.disconnectedCallback()}get _messages(){return{...Qe,...this.messages}}_raw(t){return Ae(t,this.relays)}async _copy(t){if(!this.event)return;let r=await navigator.clipboard?.writeText(Ze(this._raw(this.event),t)).then(()=>!0).catch(()=>!1);this._copied={target:t,ok:r??!1},setTimeout(()=>{this._copied?.target===t&&(this._copied=void 0)},1500)}_toggle(){if(this._open=!this._open,!!this._open)for(let{id:t,count:r}of Tt())r?.().then(s=>{this._counts={...this._counts,[t]:s}},()=>{})}async _showItem(t){this._open=!1,await t.load?.(),this._item=t}_showRaw(){this._open=!1,this._dialog?.showModal()}render(){let{event:t,composer:r}=this;if(!t&&!r)return d;let s=this._messages,i=t&&this._raw(t);return a`
      <button
        type="button"
        class="str-icon-button"
        part="button"
        aria-label=${s.menu}
        title=${s.menu}
        aria-haspopup="menu"
        aria-expanded=${this._open?"true":"false"}
        @click=${()=>this._toggle()}
      >
        ⋯
      </button>
      ${this._open?er({raw:i,messages:s,copied:this._copied,onCopy:o=>{this._copy(o)},onRaw:()=>this._showRaw(),items:Tt().filter(o=>!je(this,`no-${o.id}`)),onItem:o=>{this._showItem(o)},counts:this._counts,onPublish:this._logged?()=>{this._open=!1,this._publishOpen=!0,this._publishDialog?.showModal()}:void 0}):d}
      <str-dialog
        class="publish-dialog"
        exportparts="dialog, header, button"
        heading=${s.publishForReal}
        .messages=${{close:s.close}}
        @close=${()=>{this._publishOpen=!1}}
      >
        ${this._publishOpen&&t?a`<str-dry-run-publish
                event-id=${t.id}
                .messages=${this.publishMessages}
              ></str-dry-run-publish>`:d}
      </str-dialog>
      <str-dialog
        class="item-dialog"
        exportparts="dialog, header, button"
        heading=${this._item?.label??""}
        .open=${!!this._item}
        .messages=${{close:s.close}}
        @close=${()=>{this._item=void 0}}
        @outbox-edit=${()=>{this._item=void 0}}
      >
        ${this._item?ps(this._item,ds(t,r)):d}
      </str-dialog>
      <str-dialog
        class="raw-dialog"
        exportparts="dialog, header, button"
        heading=${s.rawData}
        .messages=${{close:s.close}}
      >
        ${i?rr(i,s):d}
      </str-dialog>
    `}};T([p({attribute:!1})],E.prototype,"event",void 0);T([p({attribute:!1})],E.prototype,"composer",void 0);T([p({type:Array,attribute:!1})],E.prototype,"relays",void 0);T([p({type:Object,attribute:!1})],E.prototype,"messages",void 0);T([p({type:Object,attribute:!1})],E.prototype,"publishMessages",void 0);T([u()],E.prototype,"_open",void 0);T([u()],E.prototype,"_copied",void 0);T([u()],E.prototype,"_logged",void 0);T([u()],E.prototype,"_publishOpen",void 0);T([u()],E.prototype,"_item",void 0);T([u()],E.prototype,"_counts",void 0);T([kt("str-dialog.raw-dialog")],E.prototype,"_dialog",void 0);T([kt("str-dialog.publish-dialog")],E.prototype,"_publishDialog",void 0);E=T([x("str-post-menu")],E);var ir=(e,t={})=>typeof e.id=="string"&&typeof e.sig=="string"?a`<str-post-menu .event=${e} .messages=${t}></str-post-menu>`:d;var dt=e=>e.space??st(e.replyToEventId)?.id??"";async function or(e,...t){let r=dt(e);if(r){let[o,,n,{sendAt:l}={}]=t;if(l!==void 0||Xt(o).length>0)throw new Error(X.notLaterInSpace);return{published:await se(ie(r),n)}}let s=W(),i=await Oe(s,...t);return i.queued&&(s.run(i.queued.id,Be()),Ve()),i}var cs=e=>Ne(W(),e);async function nr(e){let t=await ot(e.pubkey,e.autoPublish??!1);if(!t)return;let{manifest:r,formData:s,dTag:i,draftId:o}=e;return cs({pubkey:t,manifest:r,formData:s,dTag:i,draftId:o})}var us=e=>Le(W(),e),ms=async(e,t)=>{let{missingFiles:r,...s}=await us(t);Object.assign(e,{manifest:void 0,manifestRef:void 0,dTag:void 0},s)},ar=e=>e.hideMenu?d:a`<str-post-menu
        exportparts="button, menu, dialog, header"
        .composer=${e}
        @outbox-edit=${t=>{t.stopPropagation(),ms(e,t.detail)}}
      ></str-post-menu>`,lr=e=>W().remove(e),dr=(e,t)=>e.sendAt!==void 0?t.scheduled(new Date(e.sendAt*1e3)):t.queued;ze({sign:e=>Ie(e,{ensurePlugins:async t=>{await I(t)},messages:X})});var hs={sendingToRelays:"Sending to relays\u2026",relaysLeft:e=>`${e} ${e===1?"relay":"relays"} left`,sentToRelays:(e,t)=>`Sent to ${e} of ${t} relays`,relaysFailed:"No relay accepted it",dismiss:"Dismiss",cancel:"Cancel",region:"Background activity"},pr={};function Mo(e){pr=e}var Mt=(e={})=>({...hs,...pr,...e});var cr=P`
  :host {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: 2147483000;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: min(22rem, calc(100vw - 2rem));
    pointer-events: none;
    font-family: inherit;
  }
  .item {
    pointer-events: auto;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.25rem 0.5rem;
    padding: 0.625rem 0.75rem;
    background: var(--str-color-surface-container-high);
    color: var(--str-color-on-surface);
    border: 1px solid var(--str-color-outline-variant);
    border-radius: var(--str-radius-sm);
    box-shadow: var(--str-elevation-2);
    font-size: var(--str-text-md);
  }
  .item.done {
    border-color: color-mix(in srgb, var(--str-color-success) 40%, transparent);
  }
  .item.failed {
    border-color: color-mix(in srgb, var(--str-color-error) 40%, transparent);
  }
  .label {
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .detail {
    grid-column: 1 / -1;
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
    overflow-wrap: anywhere;
  }
  .item.failed .detail {
    color: var(--str-color-error);
  }
  .bar {
    grid-column: 1 / -1;
    height: 4px;
    background: var(--str-color-secondary-container);
    border-radius: var(--str-radius-full);
    overflow: hidden;
  }
  .fill {
    height: 100%;
    background: var(--str-color-primary);
    transition: width 0.3s;
  }
  .bar.unknown .fill {
    width: 30%;
    animation: slide 1.2s ease-in-out infinite;
  }
  @keyframes slide {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(340%);
    }
  }
`;var Rt=function(e,t,r,s){var i=arguments.length,o=i<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var l=e.length-1;l>=0;l--)(n=e[l])&&(o=(i<3?n(o):i>3?n(t,r,o):n(t,r))||o);return i>3&&o&&Object.defineProperty(t,r,o),o},pt=class extends k{constructor(){super(...arguments),this.messages={},this._activities=Pt()}static{this.styles=[...M,cr]}connectedCallback(){super.connectedCallback(),this._activities=Pt(),this._unsubscribe=it(t=>{this._activities=t})}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe?.()}render(){let t=this._activities.filter(s=>!s.hidden);if(t.length===0)return d;let r=Mt(this.messages);return a`
      <div role="status" aria-live="polite" aria-label=${r.region} style="display: contents">
        ${t.map(s=>gs(s,r))}
      </div>
    `}};Rt([p({type:Object})],pt.prototype,"messages",void 0);Rt([u()],pt.prototype,"_activities",void 0);pt=Rt([x("str-activity")],pt);var fs=(e,t)=>{let r=e.state==="running"?e.cancel:void 0;if(e.state==="running"&&!r)return d;let s=r?t.cancel:t.dismiss;return a`<button
    type="button"
    class="dismiss str-icon-button"
    part="button"
    title=${s}
    aria-label=${s}
    @click=${()=>r?r():fe(e.id)}
  >×</button>`},gs=(e,t)=>a`
  <div class="item ${e.state}">
    <span class="label">${e.state==="done"?"\u2713 ":""}${e.label}</span>
    ${fs(e,t)}
    ${e.detail?a`<span class="detail">${e.detail}</span>`:d}
    ${e.state==="running"?a`<div class="bar ${e.progress===void 0?"unknown":""}">
            <div
              class="fill"
              style=${e.progress===void 0?"":`width: ${Math.round(e.progress*100)}%`}
            ></div>
          </div>`:d}
  </div>
`,V,vs=e=>{let{pending:t,sent:r,failed:s}=e.detail,i=Mt();if(t>0){V??=ge(i.sendingToRelays,{warnOnLeave:!0}),V.update({detail:i.relaysLeft(t),progress:(r+s)/(r+s+t)});return}V&&(r===0?V.fail(i.relaysFailed):V.done(i.sentToRelays(r,r+s)),V=void 0)},bs=e=>{if(!e.some(r=>!r.hidden)||document.querySelector("str-activity"))return;let t=document.createElement("str-activity");document.querySelector(".dark")&&t.classList.add("dark"),document.body.append(t)},ur=e=>{e.preventDefault(),e.returnValue=""},mr=!1,ys=e=>{let t=e.some(r=>r.warnOnLeave&&r.state==="running");t!==mr&&(mr=t,t?window.addEventListener("beforeunload",ur):window.removeEventListener("beforeunload",ur))};typeof window<"u"&&typeof document<"u"&&(window.addEventListener(Yt,vs),it(bs),it(ys));var hr=(e,t,r)=>{let s=e.slice(Math.max(0,t-40-1),t),i=s.lastIndexOf(r);if(i<0)return;let o=s.slice(i+r.length),n=o.split(" ");if(/[^\S ]| {2}|^ /.test(o)||n.length>3||o.includes(r))return;let l=t-s.length+i,c=l>0?e[l-1]:"";if(!(c&&!/[\s([{]/.test(c)))return{start:l,end:t,query:o}},fr=(e,t,r)=>{let s=e.slice(t.end),i=s.startsWith(" ")?r:`${r} `;return{text:e.slice(0,t.start)+i+s,caret:t.start+i.length+(s.startsWith(" ")?1:0)}},_s=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),gr=(e,t)=>t.reduce((r,s)=>r.split(s.insert).join(s.shown),e),vr=(e,t)=>[...t].sort((r,s)=>s.shown.length-r.shown.length).reduce((r,s)=>r.replace(new RegExp(`${_s(s.shown)}(?![\\p{L}\\p{N}_])`,"gu"),s.insert),e),br=(e,t,r,s)=>r.some(o=>o.shown===e&&o.insert!==t)?`${e} (${s})`:e;var R=function(e,t,r,s){var i=arguments.length,o=i<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var l=e.length-1;l>=0;l--)(n=e[l])&&(o=(i<3?n(o):i>3?n(t,r,o):n(t,r))||o);return i>3&&o&&Object.defineProperty(t,r,o),o},$s=300,ws=2,F=class extends k{constructor(){super(...arguments),this.value="",this.completers=[],this.messages={},this._items=[],this._active=0,this._query="",this._mentions=[],this._searches=0}createRenderRoot(){return this}get _m(){return{...lt,...this.messages}}get _textarea(){return this.querySelector("textarea")}_close(){clearTimeout(this._timer),this._searches++,this._match=void 0,this._items=[],this._status=void 0}_caretMoved(){let t=this._textarea;if(!t)return;let r=t.selectionStart??0,s=t.value;this._at=this._mentions.find(i=>{for(let o=s.indexOf(i.shown);o>=0;o=s.indexOf(i.shown,o+1))if(r>o&&r<=o+i.shown.length)return!0;return!1})}_valueOf(t){return vr(t,this._mentions)}_onInput(t){let r=t.target;this.onInput?.(this._valueOf(r.value)),this._caretMoved();let s=r.selectionStart??r.value.length;for(let i of this.completers){let o=hr(r.value,s,i.trigger);if(!o||o.query.length<ws)continue;let n=r.value.slice(o.start);if(!this._mentions.some(l=>n.startsWith(l.shown))){this._match=o,this._query=o.query,this._status="searching",this._items=[],clearTimeout(this._timer),this._timer=setTimeout(()=>{this._search(i,o.query)},$s);return}}this._close()}async _search(t,r){let s=++this._searches,i=await t.search(r,t.field).catch(()=>[]);s===this._searches&&(this._items=i.slice(0,8),this._status=i.length?void 0:"none",this._active=0)}_pick(t){let r=this._textarea;if(!r||!this._match)return;let s=t.showAs?br(t.showAs,t.insert,this._mentions,`${t.insert.slice(6,16)}\u2026`):t.insert;t.showAs&&!this._mentions.some(n=>n.shown===s)&&(this._mentions=[...this._mentions,{shown:s,insert:t.insert}]);let{text:i,caret:o}=fr(r.value,this._match,s);this._close(),r.value=i,r.setSelectionRange(o,o),r.focus(),this.onInput?.(this._valueOf(i)),this._caretMoved()}_onKeydown(t){if(t.key==="Escape"&&this._status){t.preventDefault(),this._close();return}if(this._items.length===0)return;let r=this._items.length;if(t.key==="ArrowDown"||t.key==="ArrowUp")t.preventDefault(),this._active=(this._active+(t.key==="ArrowDown"?1:r-1))%r;else if(t.key==="Enter"||t.key==="Tab"){t.preventDefault();let s=this._items[this._active];s&&this._pick(s)}else t.key==="Escape"&&(t.preventDefault(),this._close())}render(){return a`
      <div class="completing">
        <textarea
          .value=${nt(gr(this.value,this._mentions))}
          @input=${this._onInput}
          @keydown=${this._onKeydown}
          @keyup=${()=>this._caretMoved()}
          @click=${()=>this._caretMoved()}
          @blur=${()=>{this._close(),this._at=void 0}}
          @paste=${t=>this.onPaste?.(t)}
          @drop=${t=>this.onDrop?.(t)}
          @dragover=${t=>t.preventDefault()}
          aria-autocomplete="list"
          aria-expanded=${this._items.length>0?"true":"false"}
        ></textarea>
        ${this._items.length>0?a`<ul class="completions" role="listbox">
                ${this._items.map((t,r)=>a`<li
                    role="option"
                    class=${r===this._active?"active":""}
                    aria-selected=${r===this._active?"true":"false"}
                    @mousedown=${s=>{s.preventDefault(),this._pick(t)}}
                  >
                    ${t.image?a`<img src=${t.image} alt="" />`:a`<span class="no-image"></span>`}
                    <span class="label">${t.label}</span>
                    ${t.detail?a`<span class="detail">${t.detail}</span>`:d}
                  </li>`)}
              </ul>`:this._renderNote()}
      </div>
    `}_renderNote(){let t=this._m;if(this._status){let o=this._status==="searching"?t.completionSearching:t.completionNone(this._query);return a`<div class="completions note" role="status">${o}</div>`}let r=this._at;if(!r)return d;let s=r.insert.replace(/^nostr:/,""),i=s.length>16?`${s.slice(0,9)}\u2026${s.slice(-4)}`:s;return a`<div class="completions note mention-note" role="status">
      ${t.mentionOf(r.shown,i)}
    </div>`}};R([p({attribute:!1})],F.prototype,"value",void 0);R([p({attribute:!1})],F.prototype,"completers",void 0);R([p({attribute:!1})],F.prototype,"onInput",void 0);R([p({attribute:!1})],F.prototype,"onPaste",void 0);R([p({attribute:!1})],F.prototype,"onDrop",void 0);R([p({attribute:!1})],F.prototype,"messages",void 0);R([u()],F.prototype,"_items",void 0);R([u()],F.prototype,"_active",void 0);R([u()],F.prototype,"_status",void 0);R([u()],F.prototype,"_query",void 0);R([u()],F.prototype,"_at",void 0);F=R([x("str-completing-textarea")],F);function yr(e,t,r){let s=typeof t=="string"?t:"";if(Ht(e)){let i=`enum-options-${e.id}`;return a`
      <input
        type="search"
        list=${i}
        autocomplete="off"
        placeholder=${e.metadata?.placeholder??"Type to search..."}
        .value=${nt(s?O(e,s):"")}
        @change=${o=>r(Kt(e,o.target.value))}
      />
      <datalist id=${i}>
        ${Gt(e).map(o=>a`<option value=${yt(o)} label=${C(o.group)}></option>`)}
      </datalist>
    `}return a`
    <select class="str-input" part="input" @change=${i=>r(i.target.value)}>
      <option value="">Select...</option>
      ${qt(e).map(({group:i,options:o})=>{let n=o.map(l=>a`<option value=${l.value} title=${C(l.description)} ?selected=${s===l.value}>${yt(l)}</option>`);return i?a`<optgroup label=${i}>${n}</optgroup>`:n})}
    </select>
  `}function _r(e){let t=e.metadata??{};return{min:typeof t.min=="number"?t.min:void 0,max:typeof t.max=="number"?t.max:void 0,step:typeof t.step=="number"&&t.step>0?t.step:void 0}}function xs(e,t){let r=e.trim();if(r.length===0)return;let s=Number.parseFloat(r);if(Number.isNaN(s))return;let{min:i,max:o,step:n}=_r(t),l=s;return typeof i=="number"&&(l=Math.max(i,l)),typeof o=="number"&&(l=Math.min(o,l)),typeof n=="number"&&typeof i=="number"&&(l=i+Math.round((l-i)/n)*n,l=Number(l.toFixed(10))),l}function $r(e){return e.uiPlugin==="hashtag"?"#":e.uiPlugin==="media"?"\u{1F5BC}\uFE0F":e.uiPlugin==="reference"?"\u{1F517}":"+"}function Ss(e,t){if(e.uiPlugin){let r=$.get(e.uiPlugin);if(r?.viewTagName){let s=y(r.viewTagName);return _`<${s} .value=${t} .field=${e}></${s}>`}}return a`<span class="readonly-value">${String(t)}</span>`}function Es(e,t,r){if(e.uiPlugin){let i=$.get(e.uiPlugin);if(i?.inputTagName){let o=y(i.inputTagName);return _`<${o}
        .value=${t}
        .field=${e}
        .manifest=${r.manifest}
        .activeKinds=${r.activeKinds}
        .error=${r.errors[e.id]}
        .pubkey=${r.pubkey}
        .uploadLater=${r.uploadLater??!1}
        @str-value-changed=${n=>r.onFieldChange(e.id,n.detail.value)}
      ></${o}>`}}let s=i=>{let o=i.target,n=o.value;e.type==="number"?n=xs(o.value,e):e.type==="boolean"&&(n=o.checked),r.onFieldChange(e.id,n)};switch(e.type){case"string":return e.uiPlugin==="textarea"||e.uiPlugin==="markdown"?Ps(e,t,r,s):a`<input type="text" @input=${s} .value=${String(t)} />`;case"number":{let i=_r(e),o=typeof i.min=="number"?String(i.min):void 0,n=typeof i.max=="number"?String(i.max):void 0,l=typeof i.step=="number"?String(i.step):void 0;return a`<input
        type="number"
        min=${C(o)}
        max=${C(n)}
        step=${C(l)}
        @input=${s}
        .value=${String(t)}
      />`}case"boolean":return a`<input type="checkbox" @change=${s} .checked=${!!t} />`;case"enum":return yr(e,t,i=>r.onFieldChange(e.id,i));default:return a`<input type="text" @input=${s} .value=${String(t)} />`}}function Ps(e,t,r,s){let i=Ts(e,r),o=ks(e,r);return o.length>0?a`<str-completing-textarea
        .value=${String(t)}
        .completers=${o}
        .onInput=${n=>r.onFieldChange(e.id,n)}
        .onPaste=${i.onPaste}
        .onDrop=${i.onDrop}
        .messages=${r.completionMessages??{}}
      ></str-completing-textarea>`:a`<textarea
      @input=${s}
      @paste=${n=>i.onPaste?.(n)}
      @drop=${n=>i.onDrop?.(n)}
      @dragover=${n=>n.preventDefault()}
      .value=${String(t)}
    ></textarea>`}function ks(e,t){return(t.attachedByTarget.get(e.id)??[]).flatMap(r=>{let s=$.get(r.uiPlugin)?.textareaCompletion;return s?[{...s,field:r}]:[]})}function Ts(e,t){let r=t.attachedByTarget.get(e.id)??[],s=[],i=[];for(let n of r){let l=$.get(n.uiPlugin);l?.handleTextareaPaste&&s.push({handler:l.handleTextareaPaste.bind(l),attachedField:n}),l?.handleTextareaDrop&&i.push({handler:l.handleTextareaDrop.bind(l),attachedField:n})}let o=n=>({formData:t.formData,getFormData:t.getFormData,onUpdateField:t.onFieldChange,attachedField:n});return!s.length&&!i.length?{}:{onPaste:s.length?n=>{for(let{handler:l,attachedField:c}of s)l(n,e,o(c))}:void 0,onDrop:i.length?n=>{for(let{handler:l,attachedField:c}of i)l(n,e,o(c))}:void 0}}function Fs(e,t){let r=t.attachedByTarget.get(e.id)??[],s=[];for(let i of r){let o=$.get(i.uiPlugin);if(!o?.getFieldActions)continue;let n=o.getFieldActions(i);for(let l of n){let c=()=>({field:i,targetField:e,formData:t.formData,getFormData:t.getFormData,onUpdateField:t.onFieldChange}),{onDropFiles:g}=l;s.push({id:l.id,icon:l.icon,label:l.label,setting:l.setting,runLabel:l.runLabel,dropLabel:l.dropLabel,dropFiles:g?m=>g(m,c()):void 0,run:()=>l.onClick(c())})}}return s}var wr=e=>($.get(e.uiPlugin)?.getFieldActions?.(e).length??0)>0,Ds=e=>Array.isArray(e)?e.length>0:e!=null&&e!=="";function Ms(e,t){let r=Fs(e,t),i=(t.attachedByTarget.get(e.id)??[]).filter(o=>o.metadata?.expandable&&o.visibility?.edit!=="hidden"&&!wr(o));return!r.length&&!i.length?d:a`
    <div class="field-toolbar">
      ${r.map(({setting:o,...n})=>o?a`<str-field-action-panel .action=${{...n,setting:o}}></str-field-action-panel>`:a`
              <button
                type="button"
                class="field-action str-icon-button"
                part="button"
                title=${n.label}
                aria-label=${n.label}
                @click=${()=>n.run()}
              >${Ue(n.icon)}</button>
            `)}
      ${i.map(o=>{let n=t.expandedFields.has(o.id),l=D(o),c=$r(o);return a`
          <button
            type="button"
            class="field-action str-icon-button ${n?"str-selected":""}"
            part="button"
            aria-pressed=${n}
            title=${l}
            aria-label=${l}
            @click=${()=>t.onToggleExpanded(o.id)}
          >${c}</button>
        `})}
    </div>
  `}function Rs(e,t){let s=(t.attachedByTarget.get(e.id)??[]).filter(i=>i.visibility?.edit!=="hidden"&&(t.expandedFields.has(i.id)||wr(i)&&Ds(t.formData[i.id])));return s.length?a`${s.map(i=>ct(i,!1,t))}`:d}function ct(e,t,r){let s=r.formData[e.id]??e.defaultValue??"",i=r.errors[e.id],o=e.required===!0,n=r.isReadonly(e),l=D(e),c=et(e),g=n?d:Ms(e,r);return a`
    <div
      class="field ${n?"field-readonly":""}"
      style="${t?"display: none;":""}"
    >
      <label class="str-label ${o?"str-required":""}" part="label">${l}</label>
      ${c?a`<div class="str-hint" part="hint">${c}</div>`:d}
      ${g}
      ${n?Ss(e,s):Es(e,s,r)}
      ${n?d:Rs(e,r)}
      ${i?a`<div class="str-field-error" part="error">${i}</div>`:d}
    </div>
  `}function xr(e,t){let r=t.expandedFields.has(e.id),s=D(e),i=$r(e);return a`
    <div class="expandable-field">
      <button
        type="button"
        class="str-chip ${r?"str-selected":""}"
        part="chip"
        aria-pressed=${r}
        @click=${()=>t.onToggleExpanded(e.id)}
      >
        <span class="expand-icon">${i}</span>
        <span>${s}</span>
        <span class="expand-chevron">${r?"\u25B2":"\u25BC"}</span>
      </button>
      ${r?ct(e,!1,t):d}
    </div>
  `}var Sr=(e,t,r,s)=>{let i=new Map;for(let l of e.fields){if(!l.attachTo)continue;let c=i.get(l.attachTo)??[];c.push(l),i.set(l.attachTo,c)}let o={...t,attachedByTarget:i},n=l=>t.activeKinds.length===0||[l.mapTo].flat().some(c=>t.activeKinds.includes(c.kind));return e.fields.map(l=>{if(!n(l)||l.attachTo&&l.visibility?.edit!=="hidden"||le(l,r)&&!Et(l,r,s))return"";let c=Et(l,r,s)||l.visibility?.edit==="hidden";return!c&&l.metadata?.expandable?xr(l,o):ct(l,c,o)})};var Er=(e,t,r,s)=>{let i=ce({manifest:e,errors:t,excludeFields:r,prefill:s});return i.length===0?"":a`
    <div class="hidden-field-errors str-message str-error" part="error" role="alert" aria-live="polite">
      <div class="hidden-field-errors-title">Some hidden fields failed validation:</div>
      <ul>
        ${i.map(([o,n])=>a`<li><strong>${o}</strong>: ${n}</li>`)}
      </ul>
    </div>
  `};var Pr=(e,t,r,s)=>{if(r||e.length<=1)return"";let i=e.find(o=>o.id===t);return a`
    <div class="publish-format-panel str-field">
      <label class="str-label" for="publish-format-select">Publish as</label>
      <select
        id="publish-format-select"
        class="str-input"
        part="input"
        .value=${t}
        @change=${o=>s(o.target.value)}
      >
        ${e.map(o=>a`<option value=${o.id}>${o.label}</option>`)}
      </select>
      ${i?.description?a`<p class="str-hint">${i.description}</p>`:""}
    </div>
  `},kr=(e,t,r)=>{let s=e.publishFormats??[];if(t&&s.some(n=>n.id===t))return t;let i=It(e);if(r)return i?.id??"";let o=Z(e);return o.length===0?i?.id??"":i&&o.some(n=>n.id===i.id)?i.id:o[0]?.id??""};var Tr=(e,t)=>{let{name:r,description:s}=e??{};return!r&&!s&&t.hideMenu?"":a`
    <div class="composer-header" part="header">
      <div>
        ${r?a`<h2 class="str-title" part="title">${r}</h2>`:d}
        ${s?a`<p class="str-hint">${s}</p>`:d}
      </div>
      ${ar(t)}
    </div>
  `};var Fr=({target:e,readonly:t,onUpdate:r})=>a`
    <div class="reply-target-panel str-card">
      <div class="reply-target-title str-label">${t?"Reply Context":"Reply Context (editable)"}</div>
      <div class="reply-target-grid">
        <label class="reply-target-field">
          <span>Reply to event id</span>
          <input
            class="str-input"
            part="input"
            type="text"
            .value=${e.replyToEventId??""}
            ?readonly=${t}
            @input=${i=>r("replyToEventId",i.target.value)}
            placeholder="Parent event id"
          />
        </label>
        <label class="reply-target-field">
          <span>Reply to pubkey</span>
          <input
            class="str-input"
            part="input"
            type="text"
            .value=${e.replyToPubkey??""}
            ?readonly=${t}
            @input=${i=>r("replyToPubkey",i.target.value)}
            placeholder="Parent author pubkey"
          />
        </label>
        <label class="reply-target-field">
          <span>Root event id</span>
          <input
            class="str-input"
            part="input"
            type="text"
            .value=${e.rootEventId??""}
            ?readonly=${t}
            @input=${i=>r("rootEventId",i.target.value)}
            placeholder="Thread root event id"
          />
        </label>
        <label class="reply-target-field">
          <span>Root pubkey</span>
          <input
            class="str-input"
            part="input"
            type="text"
            .value=${e.rootPubkey??""}
            ?readonly=${t}
            @input=${i=>r("rootPubkey",i.target.value)}
            placeholder="Thread root pubkey"
          />
        </label>
      </div>
    </div>
  `;var Dr=P`
  /* <str-completing-textarea>: suggestions while typing, e.g. @mentions */
  .completing {
    position: relative;
  }

  .completions {
    position: absolute;
    z-index: 20;
    left: 0;
    right: 0;
    top: calc(100% + 0.25rem);
    margin: 0;
    padding: 0.25rem;
    list-style: none;
    background: var(--str-color-surface-container-lowest);
    border: 1px solid var(--str-color-outline-variant);
    border-radius: var(--str-radius-sm);
    box-shadow: 0 4px 16px color-mix(in srgb, var(--str-color-shadow) 12%, transparent);
  }

  .completions li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.375rem 0.5rem;
    border-radius: var(--str-radius-sm);
    cursor: pointer;
    color: var(--str-color-on-surface);
  }

  .completions li.active {
    background: var(--str-color-primary-container);
  }

  .completions img,
  .completions .no-image {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    object-fit: cover;
    background: var(--str-color-surface-container-highest);
    flex: none;
  }

  .completions .detail {
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
  }

  /* Long names and details on one line, cut with … */
  .completions .label,
  .completions .detail {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .completions .detail {
    flex: 1;
  }

  /* Searching, nothing found, or whom the mention at the caret names */
  .completions.note {
    padding: 0.375rem 0.75rem;
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
  }

  .completions.mention-note {
    right: auto;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .composer-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--str-space-2);
    margin-bottom: var(--str-space-4);
  }

  .composer-header > div {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-1);
  }

  .str-message {
    margin-top: var(--str-space-2);
  }

  .composer-actions {
    margin-top: var(--str-space-4);
  }

  .send-at {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin-top: 1rem;
    font-size: var(--str-text-md);
  }

  .reply-target-panel {
    margin-bottom: var(--str-space-4);
  }

  .reply-target-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
  }

  .reply-target-field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }

  .reply-target-field input[readonly] {
    background: var(--str-color-surface-container);
    color: var(--str-color-on-surface-variant);
  }

  @media (max-width: 640px) {
    .reply-target-grid {
      grid-template-columns: 1fr;
    }
  }

  .publish-format-panel {
    margin-bottom: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .hidden-field-errors {
    margin-bottom: var(--str-space-4);
  }

  .hidden-field-errors-title {
    font-weight: 600;
    margin-bottom: 0.4rem;
  }

  .hidden-field-errors ul {
    margin: 0;
    padding-left: 1rem;
  }

  .hidden-field-errors li {
    margin: 0.15rem 0;
  }

  .field-readonly {
    opacity: 0.75;
    pointer-events: none;
  }

  .readonly-value {
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface-variant);
  }

  .expandable-field {
    margin-top: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .expand-chevron {
    font-size: var(--str-text-xs);
    opacity: 0.7;
  }

  .upload-status {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
    padding: 0.25rem 0;
    animation: pulse 1s infinite alternate;
  }

  @keyframes pulse {
    from { opacity: 1; }
    to { opacity: 0.5; }
  }

  /* Attached plugins' buttons under a text field, e.g. Add media */
  .field-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.375rem;
    margin-top: 0.375rem;
  }
`;var J={publishTo:"Publish to",everyone:"Everyone",private:e=>e?`Private: ${e}`:"Private",makePublic:"Make public",confirm:"Everyone will be able to read this, and it can't be taken back. Private posts it links to stay private.",cancel:"Cancel",publishing:"Publishing\u2026",madePublic:"Published for everyone."};var At=function(e,t,r,s){var i=arguments.length,o=i<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var l=e.length-1;l>=0;l--)(n=e[l])&&(o=(i<3?n(o):i>3?n(t,r,o):n(t,r))||o);return i>3&&o&&Object.defineProperty(t,r,o),o},Q=class extends k{constructor(){super(...arguments),this.value="",this.messages={}}static{this.styles=[...M]}connectedCallback(){super.connectedCallback(),this._stop=re(()=>this.requestUpdate())}disconnectedCallback(){this._stop?.(),super.disconnectedCallback()}_choose(t){this.value=t,this.dispatchEvent(new CustomEvent("destination-change",{detail:t}))}render(){let t={...J,...this.messages},r=ee().filter(s=>!s.readonly);return r.length===0?d:a`<label class="str-field" part="container">
      <span class="str-label" part="label">${t.publishTo}</span>
      <select
        class="str-input"
        part="input"
        @change=${s=>this._choose(s.target.value)}
      >
        <option value="" ?selected=${!this.value}>${t.everyone}</option>
        ${r.map(s=>a`<option value=${s.id} ?selected=${s.id===this.value}>${s.name}</option>`)}
      </select>
    </label>`}};At([p()],Q.prototype,"value",void 0);At([p({attribute:!1})],Q.prototype,"messages",void 0);Q=At([x("str-post-destination")],Q);var L=function(e,t,r,s){var i=arguments.length,o=i<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var l=e.length-1;l>=0;l--)(n=e[l])&&(o=(i<3?n(o):i>3?n(t,r,o):n(t,r))||o);return i>3&&o&&Object.defineProperty(t,r,o),o},A=class extends k{constructor(){super(...arguments),this.messages={},this._open=!1,this._busy=!1,this._error="",this._done=!1}static{this.styles=[...M,P`
      :host {
        display: inline-flex;
        align-items: center;
        gap: var(--str-space-1);
      }
    `]}async _makePublic(t){this._busy=!0,this._error="";let r=await ne(t,this.relays);if(this._busy=!1,!r.success){this._error=r.error.message;return}this._done=!0,this.dispatchEvent(new CustomEvent("made-public",{detail:r.data,bubbles:!0,composed:!0}))}_renderDialog(t,r){return a`<str-dialog
      exportparts="dialog, header"
      heading=${r.makePublic}
      open
      @close=${()=>this._open=!1}
    >
      <p class="str-message" role="status">${this._done?r.madePublic:r.confirm}</p>
      ${this._error?a`<p class="str-message str-error" part="error" role="alert">${this._error}</p>`:d}
      ${this._done?d:a`<div class="str-dialog-actions">
              <button class="str-button" part="button" @click=${()=>this._open=!1}>
                ${r.cancel}
              </button>
              <button
                class="str-button str-filled"
                part="button primary"
                ?disabled=${this._busy}
                @click=${()=>{this._makePublic(t)}}
              >
                ${this._busy?r.publishing:r.makePublic}
              </button>
            </div>`}
    </str-dialog>`}render(){let{event:t}=this;if(!t||!Qt(t))return d;let r={...J,...this.messages},s=jt()===t.pubkey;return a`<span class="str-badge str-info" part="badge"
        >🔒 ${r.private(st(t.id)?.name)}</span
      >
      ${s?a`<button
              type="button"
              class="str-button str-text"
              part="button"
              @click=${()=>{this._done=!1,this._open=!0}}
            >
              ${r.makePublic}
            </button>`:d}
      ${this._open?this._renderDialog(t,r):d}`}};L([p({attribute:!1})],A.prototype,"event",void 0);L([p({type:Array})],A.prototype,"relays",void 0);L([p({attribute:!1})],A.prototype,"messages",void 0);L([u()],A.prototype,"_open",void 0);L([u()],A.prototype,"_busy",void 0);L([u()],A.prototype,"_error",void 0);L([u()],A.prototype,"_done",void 0);A=L([x("str-post-private")],A);var Mr=(e,t,r)=>be(e,t).map(({field:s,value:i,tagName:o})=>{let n=y(o);return _`<${n}
      .value=${i}
      .field=${s}
      @str-value-changed=${l=>r(s.id,l.detail.value)}
    ></${n}>`}),Rr=(e,t)=>({success:e.events.length?t.published(e.events.length):t.doneWithoutPost,error:e.afterPublishErrors.length?t.afterPublishFailed(e.afterPublishErrors.map(r=>r.message)):void 0}),As=e=>{let t=new Date(e*1e3);return new Date(t.getTime()-t.getTimezoneOffset()*6e4).toISOString().slice(0,16)},Cs=(e,t)=>a`<label class="send-at">
    ${t.sendAt}
    <input
      class="str-input"
      part="input"
      type="datetime-local"
      .value=${e.value===void 0?"":As(e.value)}
      @change=${r=>{let{value:s}=r.target;e.onChange(s?Math.floor(new Date(s).getTime()/1e3):void 0)}}
    />
    <span class="str-hint">${t.sendAtHint}</span>
  </label>`,Ar=e=>{let{messages:t,composer:r}=e,s=t.submit;return e.isSubmitting?s=t.submitting:e.isResolvingManifestRef&&(s=t.loadingManifest),a`
    ${r?.autoPublish?a`<str-post-destination
            exportparts="container, label, input"
            .value=${dt(r)}
            @destination-change=${i=>r.space=i.detail}
          ></str-post-destination>`:""}
    ${e.sendAt?Cs(e.sendAt,t):""}
    <div class="composer-actions str-toolbar" part="actions">
      <button
        type="submit"
        class="str-button str-filled"
        part="button primary"
        ?disabled=${e.isSubmitting||e.isResolvingManifestRef}
      >
        ${s}
      </button>
      ${e.onSaveDraft?a`<button
              type="button"
              class="str-button"
              part="button"
              ?disabled=${e.isSubmitting}
              @click=${e.onSaveDraft}
            >
              ${t.saveDraft}
            </button>`:""}
      ${e.isSubmitting&&e.step?a`<span class="str-hint">${e.step}</span>`:""}
    </div>
    ${e.invalidFields.length>0?a`<div class="str-message str-error" part="error" role="alert">
            ${t.invalidFields} ${e.invalidFields.join(", ")}
          </div>`:""}
    ${e.error?a`<div class="str-message str-error" part="error" role="alert">${e.error}</div>`:""}
  `};var f=function(e,t,r,s){var i=arguments.length,o=i<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var l=e.length-1;l>=0;l--)(n=e[l])&&(o=(i<3?n(o):i>3?n(t,r,o):n(t,r))||o);return i>3&&o&&Object.defineProperty(t,r,o),o},h=class extends z{constructor(){super(...arguments),this.autoPublish=!1,this.showReplyTarget=!1,this.hideHeader=!1,this.hideMenu=!1,this.editableReplyTarget=!1,this.hidePublishFormatSelector=!1,this.drafts=at().drafts??!1,this.schedule=at().schedule??!1,this.uploadLater=at().uploadLater??!1,this._formData={},this.errors={},this.isSubmitting=!1,this.successMessage="",this._signing=!1,this._onSigning=t=>{this._signing=t.detail.pending>0},this._expandedFields=new Set,this.isResolvingManifestRef=!1,this.selectedPublishFormatId="",this._formatPicked=!1}static{this.styles=[Y,Dr]}get formData(){return this._formData}restart(t=this.prefill){this._formData={},this.prefill={...t}}get _m(){return{...X,...this.messages}}get _manifest(){return this.manifest||K}updated(t){super.updated(t);let r=t.has("manifest");t.has("prefill")&&this.draftId&&(this._formData={}),(r||t.has("prefill"))&&(this.initDefaults({resetUnknownFields:r}),r&&this._resetForManifest(this._manifest),this.ensureManifestPlugins()),t.has("manifestRef")&&this._resolveManifestRef()}connectedCallback(){super.connectedCallback(),window.addEventListener(rt,this._onSigning),this.ensureManifestPlugins()}disconnectedCallback(){window.removeEventListener(rt,this._onSigning),super.disconnectedCallback()}_resetForManifest(t){let{defaultFormatId:r,hidePublishFormatSelector:s}=this;this.selectedPublishFormatId=kr(t,r,s),this._formatPicked=!1,this.errors={},this.successMessage="",this._expandedFields=new Set,this.dispatchFormChange()}async _resolveManifestRef(){if(this.manifest)return!0;if(!this.manifestRef)return!1;this.isResolvingManifestRef=!0;try{let t=await _t(this.manifestRef,this.relays);return t?(this.manifest=t.manifest,this.initDefaults({resetUnknownFields:!0}),this._resetForManifest(t.manifest),this.ensureManifestPlugins(),!0):!1}catch{return!1}finally{this.isResolvingManifestRef=!1}}async ensureManifestPlugins(){await I(this._manifest),this.requestUpdate()}initDefaults({resetUnknownFields:t=!1}={}){this._formData=pe({manifest:this._manifest,prefill:this.prefill,currentFormData:this._formData,resetUnknownFields:t})}dispatchFormChange(){this.dispatchEvent(new CustomEvent("str-post-form-change",{detail:{formData:this._formData},bubbles:!0,composed:!0}))}handleFieldChange(t,r){let{[t]:s,...i}=this._formData;if(this._formData=r===void 0?i:{...i,[t]:r},this.errors[t]){let{[t]:n,...l}=this.errors;this.errors=l}let o=this._formatPicked?void 0:Se(this._manifest,this._formData);o&&(this.selectedPublishFormatId=o),this.dispatchFormChange()}showError(t){this._submitError=t,super.showError(t)}applyValidationError(t){t&&(t.type==="manifest"?this.showError(t.message):(this.errors=t.errors,this.updateComplete.then(()=>this.shadowRoot?.querySelector(".field-error")?.scrollIntoView({block:"center"}))))}async _submitContext(){if(!this.manifest&&this.manifestRef&&!await this._resolveManifestRef())throw new Error("Failed to resolve manifestRef. Unable to submit post.");let t=await ot(this.pubkey,this.autoPublish);if(!t)throw new Error(this._m.signInToPublish);return{manifest:this._manifest,pubkey:t}}async _busy(t,r){if(!this.isSubmitting){this.successMessage="",this._submitError=void 0,this.isSubmitting=!0,this._submitStep=t;try{await r()}catch(s){this.showError(s instanceof Error?s.message:this._m.unknownError)}finally{this.isSubmitting=!1,this._submitStep=void 0}}}handleSubmit(t){return t.preventDefault(),this._busy(this._m.stepSigner,async()=>{this.errors={};let{manifest:r,pubkey:s}=await this._submitContext();this._submitStep=void 0,await _e(this._m,l=>this._submitStep=l);let i=this._coordinate(r,this._formData,s);if("validationError"in i)return this.applyValidationError(i.validationError);if(Jt(this._formData).length)return this.showError(this._m.filesElsewhere);let{bundle:o,addressableDTag:n}=i;this.autoPublish?await this._publishOrQueue(r,s):(this.dispatchCustomEvent("str-post-submit",{bundle:o,dTag:n,formData:{...this._formData},manifest:r}),this.successMessage=this._m.created),this._formData={},this.draftId&&lr(this.draftId),this.draftId=this._sendAt=void 0})}async _publishOrQueue(t,r){let{published:s,queued:i}=await or(this,this._formData,r,()=>this._publish(t,r),{sendAt:this._sendAt,signLater:{manifest:t,options:this._coordinateOptions,relays:this.relays}});i?this.dispatchCustomEvent("str-post-queued",i):this.dispatchCustomEvent("str-post-published",s.events);let o=Rr(s,this._m);this.successMessage=i?dr(i,this._m):o.success,o.error&&this.showError(o.error)}_saveDraft(){let t=this.manifest??this.manifestRef??K,{pubkey:r,autoPublish:s,dTag:i,draftId:o,_formData:n}=this;return this._busy(this._m.savingDraft,async()=>{let l=await nr({pubkey:r,autoPublish:s,manifest:t,formData:n,dTag:i,draftId:o});if(!l)return this.showError(this._m.signInToPublish);this.draftId=l.id,this.successMessage=this._m.draftSaved,this.dispatchCustomEvent("str-post-draft-saved",l)})}get _coordinateOptions(){let{selectedPublishFormatId:t,manifestRef:r,dTag:s,extraTags:i}=this;return{selectedFormatId:t,manifestRef:r,dTag:s,extraTags:i,...this._replyTarget}}_coordinate(t,r,s){return ye(t,r,{pubkey:s,...this._coordinateOptions})}_publish(t,r){return $e({manifest:t,formData:this._formData,pubkey:r,relays:this.relays,coordinate:s=>this._coordinate(t,s,r),messages:this._m,onStep:s=>{this._submitStep=s},isSigning:()=>this._signing})}get _replyTarget(){let{replyToEventId:t,replyToPubkey:r,rootEventId:s,rootPubkey:i,rootAddress:o}=this;return{replyToEventId:t,replyToPubkey:r,rootEventId:s,rootPubkey:i,rootAddress:o}}render(){let t=this._manifest,r=Z(t),s={formData:this._formData,errors:this.errors,expandedFields:this._expandedFields,manifest:t,activeKinds:Ut(t,{selectedFormatId:this.selectedPublishFormatId||void 0}),pubkey:this.pubkey,uploadLater:this.uploadLater,completionMessages:this._m,getFormData:()=>this._formData,isReadonly:o=>de(o,this.readonlyFields),onFieldChange:(o,n)=>this.handleFieldChange(o,n),onToggleExpanded:o=>{let n=new Set(this._expandedFields);this._expandedFields.has(o)?n.delete(o):n.add(o),this._expandedFields=n}},i=this.showReplyTarget||this.editableReplyTarget;return a`
      <div class="composer str-card str-outlined" part="container">
        ${this.hideHeader?"":Tr(t.metadata,this)}
        ${this.successMessage?a`<div class="str-message str-success" role="status">${this.successMessage}</div>`:""}
        ${Er(t,this.errors,this.excludeFields,this.prefill)}
        <form novalidate @submit=${this.handleSubmit}>
          ${Pr(r,this.selectedPublishFormatId,this.hidePublishFormatSelector,o=>{this.selectedPublishFormatId=o,this._formatPicked=!0})}
          ${i?Fr({target:this._replyTarget,readonly:!this.editableReplyTarget,onUpdate:(o,n)=>this[o]=te(n)}):""}
          ${Sr(t,s,this.excludeFields,this.prefill)}
          ${this.autoPublish?Mr(t,this._formData,(o,n)=>this.handleFieldChange(o,n)):""}
          ${Ar({isSubmitting:this.isSubmitting,isResolvingManifestRef:this.isResolvingManifestRef,step:this._signing?this._m.stepSigning:this._submitStep,error:this._submitError,invalidFields:we(t,this.errors),messages:this._m,onSaveDraft:this.drafts?()=>{this._saveDraft()}:void 0,composer:this,sendAt:this.schedule?{value:this._sendAt,onChange:o=>this._sendAt=o}:void 0})}
        </form>
      </div>
    `}};f([p({type:Object})],h.prototype,"manifest",void 0);f([p({attribute:!1})],h.prototype,"messages",void 0);f([p({type:String})],h.prototype,"pubkey",void 0);f([p({type:String,attribute:"manifest-ref"})],h.prototype,"manifestRef",void 0);f([p({type:String,attribute:"d-tag"})],h.prototype,"dTag",void 0);f([p({type:Boolean,attribute:"auto-publish"})],h.prototype,"autoPublish",void 0);f([p({type:Array})],h.prototype,"relays",void 0);f([p({type:Array,attribute:"exclude-fields"})],h.prototype,"excludeFields",void 0);f([p({type:Array,attribute:"readonly-fields"})],h.prototype,"readonlyFields",void 0);f([p({type:Object})],h.prototype,"prefill",void 0);f([p({type:String,attribute:"reply-to-event-id"})],h.prototype,"replyToEventId",void 0);f([p({type:String,attribute:"reply-to-pubkey"})],h.prototype,"replyToPubkey",void 0);f([p({type:String,attribute:"root-event-id"})],h.prototype,"rootEventId",void 0);f([p({type:String,attribute:"root-pubkey"})],h.prototype,"rootPubkey",void 0);f([p({type:String,attribute:"root-address"})],h.prototype,"rootAddress",void 0);f([p({type:Boolean,attribute:"show-reply-target"})],h.prototype,"showReplyTarget",void 0);f([p({type:Boolean,attribute:"hide-header"})],h.prototype,"hideHeader",void 0);f([p({type:Boolean,attribute:"hide-menu"})],h.prototype,"hideMenu",void 0);f([p({type:Boolean,attribute:"editable-reply-target"})],h.prototype,"editableReplyTarget",void 0);f([p({type:Boolean,attribute:"hide-publish-format-selector"})],h.prototype,"hidePublishFormatSelector",void 0);f([p({type:String,attribute:"default-format-id"})],h.prototype,"defaultFormatId",void 0);f([p({type:String,attribute:"extra-tags"})],h.prototype,"extraTags",void 0);f([p({type:Boolean})],h.prototype,"drafts",void 0);f([p({type:String,attribute:"draft-id"})],h.prototype,"draftId",void 0);f([p({type:Boolean})],h.prototype,"schedule",void 0);f([p({type:Boolean,attribute:"upload-later"})],h.prototype,"uploadLater",void 0);f([p()],h.prototype,"space",void 0);f([u()],h.prototype,"_sendAt",void 0);f([u()],h.prototype,"_formData",void 0);f([u()],h.prototype,"errors",void 0);f([u()],h.prototype,"isSubmitting",void 0);f([u()],h.prototype,"successMessage",void 0);f([u()],h.prototype,"_submitStep",void 0);f([u()],h.prototype,"_signing",void 0);f([u()],h.prototype,"_submitError",void 0);f([u()],h.prototype,"_expandedFields",void 0);f([u()],h.prototype,"isResolvingManifestRef",void 0);f([u()],h.prototype,"selectedPublishFormatId",void 0);h=f([x("str-post-composer")],h);var ut={edit:"Edit",close:"Close",save:"Publish the changes",saving:"Publishing...",suggestHint:"You didn't publish this, so your changes go out as a comment: applied where you're one of its editors, shown as a suggestion otherwise.",suggestSubmit:"Suggest the changes",suggestSubmitting:"Sending..."};function Cr(e,t,r,s,i=ut){return t?a`
    <button type="button" class="view-edit-button str-button str-small" part="button" @click=${()=>s(e)}>
      ${r?i.close:i.edit}
    </button>
  `:d}function Nr(e,t){if(!t.showInlineComposer)return d;let{effectiveManifest:r,editPubkey:s,onComposerClose:i,messages:o}=t;if(s===void 0)return d;let n=e.tags.find(m=>m[0]==="d")?.[1],l=r?De(e,r):void 0,c=r?.publishFormats?.find(m=>m.kinds.includes(e.kind));if(Zt(e.kind)&&s===e.pubkey)return a`
      <div class="view-inline-composer">
        <str-post-composer
          .manifest=${r}
          .dTag=${n}
          .space=${oe(e)}
          .prefill=${l}
          .defaultFormatId=${c?.id}
          .messages=${{submit:o.save,submitting:o.saving}}
          auto-publish
          @str-post-published=${()=>i()}
        ></str-post-composer>
      </div>
    `;let g=s===e.pubkey;return a`
    <div class="view-inline-composer">
      ${g?d:a`<p class="view-edit-hint str-hint">${o.suggestHint}</p>`}
      <str-post-composer
        .manifest=${r}
        .prefill=${l}
        .pubkey=${s||void 0}
        .defaultFormatId=${c?.id}
        .messages=${g?{submit:o.save,submitting:o.saving}:{submit:o.suggestSubmit,submitting:o.suggestSubmitting}}
        @str-post-submit=${m=>{Ns(m,e,l??{},t)}}
      ></str-post-composer>
    </div>
  `}async function Ns(e,t,r,s){let i=s.effectiveManifest;if(!i)return;let{bundle:o}=e.detail,n=o.metadata?.sourceForm??{},l=await Me({event:t,manifest:i,values:n,original:r});l.success?s.onComposerClose():s.onError(l.error.message)}var ol=["activitypub","atproto","rss","web"],nl=(e,t="web")=>["proxy",e,t],Lr=e=>{let t=e.find(r=>r[0]==="proxy"&&r[1]);return t?.[1]?{id:t[1],protocol:t[2]??"web"}:void 0},mt=e=>/^https?:\/\//i.test(e),Ls=e=>{let t=/^at:\/\/([^/]+)\/app\.bsky\.feed\.post\/([^/?#]+)/.exec(e);return t?`https://bsky.app/profile/${t[1]}/post/${t[2]}`:void 0},Os=e=>{let t=e.indexOf("#");if(t<0)return mt(e)?e:void 0;let r=decodeURIComponent(e.slice(t+1));if(mt(r))return r;let s=e.slice(0,t);return mt(s)?s:void 0},Or=e=>e.protocol==="atproto"?Ls(e.id):e.protocol==="rss"?Os(e.id):mt(e.id)?e.id:void 0,Ir=e=>/^[a-z][a-z0-9+.-]*:\/\/(?:[^/?#@]*@)?([^/?#:]+)/i.exec(e)?.[1]?.replace(/^www\./i,"")??e;var Ur={suggestions:e=>e===1?"1 suggested change":`${e} suggested changes`,showWith:"Show with this change",showWithout:"Show without it"},Is=e=>e.content.split(`
`).flatMap(t=>{let r=Ee(t);return r?[r]:[]}),jr=(e,{accepted:t,onToggle:r,messages:s})=>e.length===0?d:a`
    <details class="view-updates view-suggestions">
      <summary class="view-updates-summary">${s.suggestions(e.length)}</summary>
      <ul class="view-updates-list">
        ${e.map(i=>{let o=i.id,n=o!==void 0&&t.has(o);return a`<li>
            <span class="view-suggestion-author" title=${i.pubkey}
              >${B(i.pubkey)}</span
            >:
            ${Is(i).map(l=>a`<span class="view-suggestion-line"><strong>${l.fieldId}</strong>: ${l.rawValue}</span>`)}
            ${o?a`<button
                    type="button"
                    class="view-suggestion-toggle str-chip"
                    part="chip"
                    aria-pressed=${n?"true":"false"}
                    @click=${()=>r(o)}
                  >
                    ${n?s.showWithout:s.showWith}
                  </button>`:d}
          </li>`})}
      </ul>
    </details>
  `;var Us=/(https?:\/\/[^\s<>"']+)|(nostr:((?:npub|nprofile|note|nevent|naddr)1[023456789acdefghjklmnpqrstuvwxyz]+))|(?<![\w&/#])#([\w\u0080-￿][\w\u0080-￿-]*)/giu,js=/[.,;:!?)\]}'"]+$/,Bs=/\.(png|jpe?g|gif|webp|svg|avif)(\?|#|$)/i,zs=/\.(mp4|webm|mov|m4v|mkv)(\?|#|$)/i,Vs=e=>{let t=new Map;for(let r of e){if(r[0]!=="imeta")continue;let s=r.slice(1),i=s.find(n=>n.startsWith("url "))?.slice(4),o=s.find(n=>n.startsWith("m "))?.slice(2)??"";i&&(o.startsWith("video/")?t.set(i,"video"):(o.startsWith("image/")||!o)&&t.set(i,"image"))}return t},Gs=(e,t)=>{let r=t.get(e);if(r)return r;let s=e.split("#")[0]??e;if(Bs.test(s))return"image";if(zs.test(s))return"video"},Br=(e,t)=>{if(!t)return;let r=e[e.length-1];r?.type==="text"?e[e.length-1]={type:"text",text:r.text+t}:e.push({type:"text",text:t})},Ct=(e,t=[])=>{let r=Vs(t),s=[],i=0;for(let o of e.matchAll(Us)){let n=o.index??0,[l,c,g,m,w]=o;if(Br(s,e.slice(i,n)),i=n+l.length,c){let S=c.replace(js,"");i=n+S.length,s.push({type:"url",url:S,media:Gs(S,r)})}else if(g&&m){let S=m.toLowerCase();s.push({type:"nostr",uri:g,id:S,...me(S)})}else w&&s.push({type:"hashtag",tag:w})}return Br(s,e.slice(i)),s},zr=e=>[...new Set(e.flatMap(t=>t.type==="nostr"&&t.pubkey?[t.pubkey]:[]))],Vr=e=>[...new Set(e.flatMap(t=>t.type==="nostr"?t.relays??[]:[]))],Gr=(e,t)=>{let r=t.toLowerCase();return e.some(s=>s.type==="url"&&s.url===t||s.type==="hashtag"&&s.tag.toLowerCase()===r||s.type==="nostr"&&(s.id===r||s.pubkey===r))};var qs=e=>{let t=e.tags.find(r=>r[0]==="d")?.[1];return e.kind>=3e4&&e.kind<4e4&&t!==void 0?`${e.kind}:${e.pubkey}:${t}`:e.id};function qr(e,t){let r=qs(e);return!t||!r?d:Ge(t).map(s=>{let i=y(s.tagName);return _`<${i} class="view-action" .target=${r} .manifest=${t}></${i}>`})}var Nt="https://njump.me/",Hs=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),Ks=e=>e.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>").replace(/`([^`]+)`/g,'<code class="note-code">$1</code>').replace(/^### (.*?)$/gm,'<h4 class="note-heading">$1</h4>').replace(/^## (.*?)$/gm,'<h3 class="note-heading">$1</h3>').replace(/^# (.*?)$/gm,'<h2 class="note-heading">$1</h2>').replace(/\n/g,"<br>"),Ws=e=>e.replace(/^https?:\/\/(www\.)?/i,"").replace(/\/$/,""),Ys=e=>e.length>20?`${e.slice(0,12)}\u2026${e.slice(-6)}`:e,Xs=(e,t)=>{let r=e.pubkey?t?.get(e.pubkey):void 0,s=r?.display_name||r?.name;return s?`@${s}`:Ys(e.id)},Js=async(e,t)=>{let r=e.target,s=r.dataset.original??r.getAttribute("src")??"";if(!t||!Bt(s))return;r.dataset.original=s;let i=Number(r.dataset.tried??0),o=await Vt(t).catch(()=>[]),n=zt(s,o)[i];n&&(r.dataset.tried=String(i+1),r.src=n)},Qs=(e,t)=>{switch(e.type){case"text":return a`${Ke(Ks(Hs(e.text)))}`;case"url":return e.media==="image"?a`<a class="note-media" href=${e.url} target="_blank" rel="noopener noreferrer"
          ><img
            src=${e.url}
            alt=""
            loading="lazy"
            referrerpolicy="no-referrer"
            @error=${r=>{Js(r,t.author)}}
        /></a>`:e.media==="video"?a`<video class="note-media" src=${e.url} controls preload="metadata"></video>`:Zs(e.url);case"hashtag":return a`<span class="note-hashtag">#${e.tag}</span>`;case"nostr":{let r=e.id.startsWith("naddr1")?ue(e.id):void 0,s=r?qe(Number(r.split(":")[0])):void 0;if(r&&s){let i=y(s.tagName);return _`<${i} class="note-embed" .address=${r}></${i}>`}return a`<a
        class="note-link"
        href=${`${t.nostrLinkBase??Nt}${e.id}`}
        target="_blank"
        rel="noopener noreferrer"
        title=${e.id}
        >${Xs(e,t.profiles)}</a
      >`}}},Zs=e=>{let t=He(e);if(t){let r=y(t.tagName);return _`<${r} class="note-embed" .url=${e}></${r}>`}return a`<a class="note-link" href=${e} target="_blank" rel="noopener noreferrer"
    >${Ws(e)}</a
  >`},Hr=(e,t={})=>a`<div class="note-text">${e.map(r=>Qs(r,t))}</div>`;var ti=(e,t)=>{let r=t.split("."),s=e;for(let i of r){if(s==null||typeof s!="object")return;s=s[i]}return s},ei=(e,t)=>e.type==="enum"&&typeof t=="string"?O(e,t):String(t),ri=e=>e.uiPlugin==="markdown",Lt=(e,t,r,s)=>{let i=a`<span class="linked-field-label" title=${C(et(e))}
    >${D(e)}:</span
  >`;if(!s?.viewTagName)return{card:!1,template:a`<div class="linked-field">${i} <span>${ei(e,t)}</span></div>`};let o=y(s.viewTagName),n=r.cards&&!ri(e),l=_`<${o}
    .value=${t}
    .field=${e}
    .author=${r.author}
    .address=${r.address}
    ?grid-items=${n}
  ></${o}>`;return n?{card:!0,template:l}:r.cards?{card:!1,template:a`<div class="linked-text">${l}</div>`}:{card:!1,template:a`<div class="linked-field">${i} ${l}</div>`}},si=(e,t,r)=>{let s=e[1],i=t.uiPlugin?$.get(t.uiPlugin):void 0,o=s;return i?.deserializeValue?o=i.deserializeValue(s,t):t.type==="number"&&(o=Number(s)),Lt(t,o,r,i)},ii=e=>{let t=new Map;for(let r of e)for(let s of q(r)){if(s.target!=="tag"||!s.tagName)continue;let i=t.get(s.tagName)??[];i.push(r),t.set(s.tagName,i)}return t},oi=(e,t)=>{let r=new Map;for(let s of e){if(!s[1]||!t.has(s[0]))continue;let i=r.get(s[0])??[];i.push(s),r.set(s[0],i)}return r},ni=(e,t,r,s)=>{let i=e?.resolveFromTags?.(s,t);if(i!==void 0)return i;if(t.uiPlugin==="geo"&&r.length>1)return r.map(o=>o[1]).reduce((o,n)=>o.length>=n.length?o:n);if(r.length>1||t.uiPlugin==="hashtag"||t.uiPlugin==="media")return r.map(o=>o[1])},ai=(e,t,r)=>{let s=ii(t),i=oi(e,s),o=[];for(let[n,l]of i){let c=s.get(n)??[];for(let g of c){if(g.visibility?.view==="hidden")continue;let m=g.uiPlugin?$.get(g.uiPlugin):void 0,w=ni(m,g,l,e);if(w!==void 0){o.push(Lt(g,w,r,m));continue}o.push(si(l[0],g,r))}}return o},li=(e,t,r)=>{let s=[];for(let i of e){if(i.visibility?.view==="hidden")continue;let o=!Array.isArray(i.mapTo)&&i.mapTo.path?ti(t,i.mapTo.path):t[i.id];if(o==null)continue;let n=i.uiPlugin?$.get(i.uiPlugin):void 0;s.push(Lt(i,o,r,n))}return s},di=e=>{if(e.kind<3e4||e.kind>=4e4||!e.pubkey)return;let t=e.tags.find(r=>r[0]==="d")?.[1]??"";return`${e.kind}:${e.pubkey}:${t}`},Kr=(e,t)=>{let r=[],s=H(t,e.kind,[e.kind]);if(s.length===0)return[];let i={author:e.pubkey||void 0,address:di(e),cards:t.viewLayout==="cards"},o=s.filter(m=>m.mapTo.target==="content");if(o.length>0&&ht(e.kind)&&e.content)try{let m=JSON.parse(e.content);r.push(...li(o,m,i))}catch{}let l=s.filter(m=>m.mapTo.target==="tag"&&m.mapTo.tagName);l.length>0&&r.push(...ai(e.tags,l,i));let c=r.filter(m=>!m.card).map(m=>m.template),g=r.filter(m=>m.card).map(m=>m.template);return g.length>0?[...c,a`<div class="view-cards">${g}</div>`]:c},Wr=(e,t)=>{if(e.length===0||!t)return"";let r=[];for(let s of e)r.push(...Kr(s,t));return r.length===0?"":a` <div class="linked-data">${r}</div> `},Yr=(e,t)=>{if(!t)return"";let r=Kr(e,t);return r.length===0?"":a`${r}`},Xr=(e,t)=>!t||!ht(e.kind)?!1:H(t,e.kind,[e.kind]).some(r=>r.mapTo.target==="content");var Ot={allData:e=>`All data (${e} tag${e===1?"":"s"})`,kind:"Kind",author:"Author",eventId:"Event ID",created:"Created",tags:"Tags",content:"Content",shownWithManifest:(e,t)=>`Shown with "${e}" by ${t}`};function Jr(e,t){return a`
    <details class="view-raw">
      <summary>${t.allData(e.tags.length)}</summary>
      <dl>
        <dt>${t.kind}</dt><dd>${e.kind}</dd>
        <dt>${t.author}</dt><dd><code>${e.pubkey}</code></dd>
        ${e.id?a`<dt>${t.eventId}</dt><dd><code>${e.id}</code></dd>`:""}
        <dt>${t.created}</dt><dd>${new Date(e.created_at*1e3).toLocaleString()}</dd>
      </dl>
      <h4>${t.tags}</h4>
      <div class="view-tags">
        ${e.tags.map(r=>a`<span class="tag str-chip" part="chip"><span class="tag-name">${r[0]}:</span> ${r.slice(1).join(", ")}</span>`)}
      </div>
      ${e.content?a`<h4>${t.content}</h4><pre>${e.content}</pre>`:""}
    </details>
  `}var Qr=(e,t)=>e?a`<div class="view-manifest-note">
        ${t.shownWithManifest(e.manifest.id,B(e.pubkey??""))}
      </div>`:d;var pi=e=>$.get(e.uiPlugin)?.viewTagName,ci=(e,t)=>{let r=e.target;if(!r.open||r.querySelector("str-wiki-view"))return;let s=document.createElement("str-wiki-view");s.entityId=t,r.appendChild(s)},ui=(e,t)=>{let r=pi(e);if(r){let s=y(r);return[_`<div class="post-role">
        <div class="post-role-label">${D(e)}</div>
        <${s} .value=${t} .field=${e} .hideLabel=${!0}></${s}>
      </div>`]}return[t].flat().flatMap(s=>{if(s.dTag){let i=s.dTag;return[a`<details class="post-role" @toggle=${o=>ci(o,i)}>
          <summary>${D(e)}: ${i}</summary>
        </details>`]}return s.displayName?[a`<div class="post-role">${D(e)}: ${s.displayName}</div>`]:[]})};function Zr(e,t){if(!t)return{text:e.content,rows:d,tags:e.tags,fields:[]};let{text:r,values:s,tags:i}=he(e,t.fields),o=t.fields.flatMap(n=>n.id in s?ui(n,s[n.id]):[]);return{text:r,rows:o.length>0?a`${o}`:d,tags:i,fields:Object.keys(s)}}var ts={importedFrom:e=>`Imported from ${e}`},es=(e,t)=>{let r=Lr(e);if(!r)return d;let s=Or(r),i=s?Ir(s):r.protocol;return a`<div class="view-source str-hint" part="source">
    ${s?a`<a href=${s} target="_blank" rel="noopener noreferrer">${t.importedFrom(i)}</a>`:t.importedFrom(i)}
  </div>`};var rs=P`

  /* Wraps on narrow screens: the event actions (RSVP, Add to calendar, …) go to the next row */
  .view-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--str-space-2) var(--str-space-3);
    margin-bottom: var(--str-space-2);
    font-size: var(--str-text-sm);
  }

  .view-action {
    max-width: 100%;
  }

  .view-avatar {
    width: 2em;
    height: 2em;
  }

  .view-author {
    font-weight: 600;
    color: var(--str-color-on-surface);
    max-width: 220px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .view-pubkey {
    font-family: var(--str-font-family-mono);
    color: var(--str-color-on-surface-variant);
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .view-timestamp {
    color: var(--str-color-on-surface-variant);
    margin-left: auto;
    white-space: nowrap;
  }

  .view-content {
    white-space: normal;
    word-break: break-word;
    line-height: 1.6;
    color: var(--str-color-on-surface);
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .view-content > * {
    margin: 0;
  }

  .view-content str-hashtag-view,
  .view-content str-media-view,
  .linked-field str-hashtag-view,
  .linked-field str-media-view {
    align-self: start;
  }

  .view-source {
    margin-top: var(--str-space-2);
    font-size: var(--str-text-sm);
  }
  .view-source a {
    color: inherit;
  }
  .view-manifest-note {
    margin-top: 0.5rem;
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }

  .note-link,
  .note-hashtag {
    color: var(--str-color-primary);
    text-decoration: none;
    word-break: break-all;
  }

  .note-link:hover {
    text-decoration: underline;
  }

  /* An event or a link shown by its view (a calendar event, a YouTube player) */
  .note-embed {
    display: block;
    margin: 0.5rem 0;
    white-space: normal;
  }

  .note-media {
    display: block;
    width: fit-content;
    max-width: 100%;
    margin: 0.5rem 0;
  }

  .note-media img,
  video.note-media {
    display: block;
    max-width: 100%;
    max-height: 28rem;
    border-radius: var(--str-radius-sm);
  }

  .note-code {
    background: var(--str-color-surface-container);
    padding: 2px 4px;
    border-radius: var(--str-radius-xs);
    font-family: var(--str-font-family-mono);
  }

  .note-heading {
    margin: 1rem 0 0.5rem 0;
    font-size: var(--str-text-xl);
  }

  .view-tags {
    margin-top: 0.5rem;
    padding-top: 0.5rem;
    border-top: 1px solid var(--str-color-outline-variant);
  }

  .tag {
    margin: var(--str-space-1) var(--str-space-1) var(--str-space-1) 0;
  }

  .tag-name {
    font-weight: 600;
    margin-right: 0.25rem;
  }

  .view-id {
    margin-top: 0.35rem;
    font-size: var(--str-text-xs);
    font-family: var(--str-font-family-mono);
    color: var(--str-color-on-surface-variant);
    word-break: break-all;
  }

  .linked-data {
    margin-top: 0.5rem;
    padding-top: 0.5rem;
    border-top: 1px solid var(--str-color-outline-variant);
  }

  .linked-data-label {
    font-size: var(--str-text-xs);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--str-color-on-surface-variant);
    margin-bottom: 0.5rem;
  }

  /* viewLayout: 'cards': plugin fields as one grid of cards; text fields above without labels */
  .view-cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
    gap: var(--str-space-4);
    align-items: start;
    margin: var(--str-space-3) 0;
  }

  .linked-text {
    margin-bottom: var(--str-space-3);
  }

  .linked-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.25rem;
    font-size: var(--str-text-md);
  }

  .linked-field-label[title] {
    cursor: help;
    text-decoration: underline dotted;
  }

  .linked-field-label {
    font-weight: 500;
    color: var(--str-color-on-surface-variant);
    min-width: 100px;
  }

  .view-edit-button {
    margin-top: var(--str-space-2);
  }

  .view-updates {
    margin-top: 0.5rem;
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }

  .view-updates-summary {
    cursor: pointer;
    user-select: none;
    color: var(--str-color-on-surface-variant);
  }

  .view-updates-list {
    margin: 0.25rem 0 0 1rem;
    padding: 0;
    list-style: disc;
  }

  .view-updates-list li {
    margin-bottom: 0.125rem;
  }

  .view-suggestion-author {
    font-family: var(--str-font-family-mono);
  }
  .view-suggestion-line {
    margin-right: 0.5rem;
  }
  .view-suggestion-toggle {
    margin-left: var(--str-space-1);
  }

  .view-inline-composer {
    margin-top: 1rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--str-color-outline-variant);
  }
  .view-edit-hint {
    margin: 0 0 0.5rem;
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface-variant);
  }

  details.view-raw {
    margin-top: 0.75rem;
    font-size: var(--str-text-sm);
  }
  details.view-raw summary {
    cursor: pointer;
    color: var(--str-color-on-surface-variant);
    font-weight: 500;
  }
  details.view-raw dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.15rem 0.75rem;
    margin: 0.5rem 0;
    word-break: break-all;
  }
  details.view-raw dd { margin: 0; }
  details.view-raw h4 { margin: 0.6rem 0 0.25rem; font-size: var(--str-text-sm); }
  details.view-raw pre {
    margin: 0;
    padding: 0.5rem;
    max-height: 16rem;
    overflow: auto;
    white-space: pre-wrap;
    border-radius: var(--str-radius-sm);
    background: var(--str-color-surface-container-low);
  }

  /* A referenced entity in a role (e.g. "Tasted at"), its wiki page opens on demand */
  .post-role {
    margin-top: 0.5rem;
    font-size: var(--str-text-md);
  }
  .post-role-label {
    color: var(--str-color-on-surface-variant);
    margin-bottom: 0.25rem;
  }
  .post-role summary {
    cursor: pointer;
    color: var(--str-color-on-surface-variant);
  }

  /* Tag fields with a built-in input: a title tag as heading, others as label: value */
  .tag-title {
    font-size: var(--str-text-lg);
    font-weight: 600;
    margin: 0.25rem 0;
  }
  .tag-row {
    font-size: var(--str-text-md);
    margin: 0.25rem 0;
  }
  .tag-label {
    color: var(--str-color-on-surface-variant);
  }

`;var mi=e=>new Set(e.fields.filter(t=>q(t).some(r=>r.tagName==="proxy")).map(t=>t.id)),hi=(e,t)=>{let r=new Map;if(!e)return r;let s=mi(e);for(let i of H(e,t,[t]))if(!(Array.isArray(i.mapTo)||s.has(i.id))&&i.mapTo.target==="tag"&&i.mapTo.tagName){let o=r.get(i.mapTo.tagName)??[];o.push(i),r.set(i.mapTo.tagName,o)}return r},fi=(e,t,r)=>{let s=new Map;for(let[i,o]of e)!i||!o||!t.has(i)||Gr(r,o)||s.set(i,[...s.get(i)??[],o]);return s},gi=(e,t,r)=>e.deserializeValue?e.deserializeValue(r,t):t.type==="number"?Number(r):r,vi=(e,t,r,s)=>{let i=e.resolveFromTags?.(s,t);return i!==void 0?i:t.uiPlugin==="geo"?r.reduce((o,n)=>o.length>=n.length?o:n):r.length>1||t.uiPlugin==="hashtag"||t.uiPlugin==="media"?r:gi(e,t,r[0]??"")},bi=new Set(["text","textarea","number","select"]),yi=(e,t,r)=>{if(t==="title")return a`<div class="tag-title">${r.map(i=>O(e,i)).join(", ")}</div>`;let s=r.map((i,o)=>{let n=o>0?", ":"";return/^https?:\/\/\S+$/.test(i)?a`${n}<a href=${i} target="_blank" rel="noopener noreferrer">${i}</a>`:a`${n}${O(e,i)}`});return a`<div class="tag-row"><span class="tag-label">${D(e)}:</span> ${s}</div>`},_i=(e,t,r,s,i)=>{let o=$.get(e.uiPlugin);if(!o){let c=e.metadata?.multiple===!0?r:r.slice(0,1);return bi.has(e.uiPlugin)?yi(e,t,c):void 0}if(!o.viewTagName)return;let n=vi(o,e,r,s),l=y(o.viewTagName);return _`<${l} .value=${n} .field=${e} .author=${i}></${l}>`},$i=({kind:e,manifest:t,tags:r,tokens:s,excludeFields:i,author:o})=>{let n=hi(t,e),l=[],c=[];for(let[g,m]of fi(r,n,s))for(let w of n.get(g)??[]){if(w.visibility?.view==="hidden"||i?.includes(w.id))continue;let S=_i(w,g,m,r,o);S&&(g==="title"?c.push(S):l.push({fieldId:w.id,template:S}))}return{titles:c,entries:l}},wi=(e,t)=>e?.fields.find(r=>q(r).some(s=>s.kind===t&&s.target==="content")),xi=(e,t,r)=>{let s=e?$.get(e.uiPlugin)?.viewTagName:void 0;if(e&&s&&t){let i=y(s);return _`<${i} .value=${t} .field=${e}></${i}>`}return r&&r!==d?a`${r}`:void 0},ss=({kind:e,manifest:t,tags:r,tokens:s,excludeFields:i,author:o,content:n,text:l})=>{let{titles:c,entries:g}=$i({kind:e,manifest:t,tags:r,tokens:s,excludeFields:i,author:o}),m=wi(t,e),w=xi(m,l,n);w&&g.push({fieldId:m?.id??"",template:w});let S=t?Wt(t):[],j=G=>S.indexOf(G),os=[...g].sort((G,ns)=>j(G.fieldId)-j(ns.fieldId));return[...c,...os.map(G=>G.template)]};var is=(e,t)=>{let r=Fe(e,t);return r.length===0?d:a`
    <details class="view-updates">
      <summary class="view-updates-summary">
        ${r.length} applied update${r.length>1?"s":""}
      </summary>
      <ul class="view-updates-list">
        ${r.map(s=>a`<li><strong>${s.fieldId}</strong>: ${s.rawValue}</li>`)}
      </ul>
    </details>
  `};var b=function(e,t,r,s){var i=arguments.length,o=i<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var l=e.length-1;l>=0;l--)(n=e[l])&&(o=(i<3?n(o):i>3?n(t,r,o):n(t,r))||o);return i>3&&o&&Object.defineProperty(t,r,o),o},v=class extends z{static{this.styles=[Y,rs]}_toggleSuggestion(t){let r=new Set(this._accepted);r.delete(t)||r.add(t),this._accepted=r}constructor(){super(),this._showInlineComposer=!1,this._accepted=new Set,this.nostrLinkBase=Nt,this._mentionProfiles=new Map,this.showTags=!1,this.showKind=!1}get effectiveManifest(){return this.manifest??this._resolvedManifest??K}get allLinkedEvents(){return this.linkedEvents??this._fetchedLinkedEvents??[]}updated(t){super.updated(t),(t.has("event")||t.has("manifest"))&&this.event&&(this.manifest||this._tryFetchManifest(),this._ensureManifestPlugins(),this.linkedEvents||this._tryFetchLinkedEvents(),this._tryFetchAuthorProfile(),this._fetchMentionProfiles())}connectedCallback(){super.connectedCallback(),this._ensureManifestPlugins()}async _ensureManifestPlugins(){await I(this.effectiveManifest),this.requestUpdate()}async _tryFetchAuthorProfile(){if(!this.event?.pubkey)return;let t=this.event.pubkey;if(this._lastFetchedProfilePubkey===t)return;this._lastFetchedProfilePubkey=t;let r=await wt(t);this.event?.pubkey===t&&(this._authorProfile=r)}async _fetchMentionProfiles(){let t=this.event,r=t?Ct(t.content):[],s=zr(r);if(s.length===0)return;let i=await xt(s,{hints:Vr(r)});this.event===t&&(this._mentionProfiles=i)}async _tryFetchManifest(){let t=this.event;if(!t)return;let r=t.id??JSON.stringify(t.tags);if(this._lastManifestLookup!==r){this._lastManifestLookup=r;try{let s=await $t(t);if(this.event!==t||!s)return;this._resolvedManifest=s.manifest,this._manifestSource=s.source==="other"?s:void 0}catch(s){console.warn("Failed to auto-fetch manifest from relay:",s)}}}async _tryFetchLinkedEvents(){let{event:t,effectiveManifest:r}=this,s=`${t?.id}:${r?.id}`;if(!t||!r||this._lastFetchedLinkedId===s)return;this._lastFetchedLinkedId=s;let i=await Re(t,r);i.length>0&&this.event===t&&(this._fetchedLinkedEvents=i)}formatTimestamp(t){return new Date(t*1e3).toLocaleString()}authorDisplayName(t){return ae(this._authorProfile,t)}handleEditRequest(t){let r=t.tags.find(i=>i[0]==="d")?.[1];if(!this.dispatchCustomEvent("str-post-edit-request",{event:t,dTag:r},{cancelable:!0}).defaultPrevented){let i=!this._showInlineComposer;this._showInlineComposer=i,i&&this._editPubkey===void 0&&St().then(o=>{this._editPubkey=o},()=>{this._editPubkey=""})}}get editState(){return{showInlineComposer:this._showInlineComposer,editPubkey:this._editPubkey,effectiveManifest:this.effectiveManifest,onComposerClose:()=>{this._showInlineComposer=!1},onError:t=>this.showError(t),messages:{...ut,...this.messages}}}render(){if(!this.event)return a`<div class="error">
        No event provided. Please set the event property.
      </div>`;let t=ke(this.event,this.effectiveManifest,this.interactionEvents,this.trustedEditors,this._accepted),{kind:r,created_at:s,pubkey:i}=t,o=Zr(t,this.effectiveManifest),{text:n,rows:l,tags:c}=o,g=!!(this.showKind||this.showTags),m=Yr(t,this.effectiveManifest),w=Xr(t,this.effectiveManifest)&&!!m,S=Ct(n,c);return a`
      <div class="view str-card str-outlined" part="card">
        <div class="view-header" part="header">
          ${this.showKind?a`<span class="str-badge str-primary" part="badge">Kind ${r}</span>`:""}
          ${this._authorProfile?.picture?a`
                <img
                  class="view-avatar str-avatar"
                  part="avatar"
                  src=${this._authorProfile.picture}
                  alt="Author avatar"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                />
              `:""}
          <span class="view-author" title=${i}>${this.authorDisplayName(i)}</span>
          ${g?a`<span class="view-pubkey" title=${i}>${B(i)}</span>`:""}
          <span class="view-timestamp"
            >${this.formatTimestamp(s)}</span
          >
          <str-post-private .event=${t}></str-post-private>
          ${qr(t,this.effectiveManifest)}
          ${this.hideMenu?"":ir(t,this.menuMessages)}
        </div>

        <div class="view-content" part="content">
          ${w?m:ss({kind:r,manifest:this.effectiveManifest,tags:c,tokens:S,excludeFields:[...this.excludeFields??[],...o.fields],author:i,text:n,content:n?Hr(S,{nostrLinkBase:this.nostrLinkBase,profiles:this._mentionProfiles,author:i}):d})} ${l}
          ${es(c,{...ts,...this.messages})}
        </div>
        ${this.manifest?d:Qr(this._manifestSource,{...Ot,...this.messages})}

        ${Wr(this.allLinkedEvents,this.effectiveManifest)}
        ${is(this.interactionEvents,Pe(this.event,this.trustedEditors))}
        ${jr(Te(this.event,this.interactionEvents,this.trustedEditors),{accepted:this._accepted,onToggle:j=>this._toggleSuggestion(j),messages:{...Ur,...this.messages}})}
        ${g?Jr(t,{...Ot,...this.messages}):""}
        ${Cr(t,this.editable,this._showInlineComposer,j=>this.handleEditRequest(j),{...ut,...this.messages})}
        ${Nr(t,this.editState)}
      </div>
    `}};b([p({type:Object})],v.prototype,"event",void 0);b([p({type:Object})],v.prototype,"manifest",void 0);b([p({type:Array})],v.prototype,"linkedEvents",void 0);b([p({type:Array,attribute:!1})],v.prototype,"interactionEvents",void 0);b([p({type:Boolean})],v.prototype,"editable",void 0);b([u()],v.prototype,"_showInlineComposer",void 0);b([u()],v.prototype,"_editPubkey",void 0);b([u()],v.prototype,"_accepted",void 0);b([p({type:Boolean,attribute:"show-tags"})],v.prototype,"showTags",void 0);b([p({type:Boolean,attribute:"show-kind"})],v.prototype,"showKind",void 0);b([p({attribute:!1})],v.prototype,"messages",void 0);b([p({attribute:"nostr-link-base"})],v.prototype,"nostrLinkBase",void 0);b([p({type:Array,attribute:!1})],v.prototype,"trustedEditors",void 0);b([p({type:Array,attribute:"exclude-fields"})],v.prototype,"excludeFields",void 0);b([p({type:Boolean,attribute:"hide-menu"})],v.prototype,"hideMenu",void 0);b([p({attribute:!1})],v.prototype,"menuMessages",void 0);b([u()],v.prototype,"_resolvedManifest",void 0);b([u()],v.prototype,"_fetchedLinkedEvents",void 0);b([u()],v.prototype,"_manifestSource",void 0);b([u()],v.prototype,"_authorProfile",void 0);b([u()],v.prototype,"_mentionProfiles",void 0);v=b([x("str-post-view")],v);export{Y as a,z as b,Di as c,at as d,Sr as e,X as f,I as g,Xe as h,N as i,Qe as j,E as k,ir as l,or as m,cs as n,us as o,lr as p,Dr as q,hs as r,Mo as s,pt as t,h as u,ut as v,ol as w,nl as x,Lr as y,Or as z,Ir as A,Ur as B,v as C};
//# sourceMappingURL=chunk-OHDC7BJB.js.map
