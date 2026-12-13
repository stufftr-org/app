import{e as C,f,h as b,i as L,j as E,m as F,n as N,o as B,p as z,q as P}from"./chunk-AXLRCMBS.js";import{a as U}from"./chunk-YNUGJXJJ.js";import{g as A}from"./chunk-C4QAO7CR.js";import{a as D,b as O,c as q}from"./chunk-VIQ7L2FZ.js";import{g as I}from"./chunk-36RCAI7N.js";import{a as R}from"./chunk-HKC2O3SH.js";import{L as g,N as v,a as T,b as l,e as j,f as u,h as y,i as d,j as w,k as M}from"./chunk-RAW67ZOH.js";var $={play:o=>`\u25B6 Play on ${o}`,loadsFrom:o=>`Loads the player from ${o}`,providers:{},more:"More",qrCode:"QR code",copy:"Copy link",copied:"Copied",share:"Share",open:"Open",placeholder:"A link: YouTube, Spotify, Ko-fi, any site (https:// may be left out)",addLink:"Add link",edit:"Edit",done:"Done",details:"Label and description",remove:"Remove",labelPlaceholder:"Label (optional)",iconPlaceholder:"Emoji",descriptionPlaceholder:"Description (optional)",bandcampHint:"For a player, paste Bandcamp's embed code instead (on the album's page: Share / Embed)"};var _=T`
  :host {
    display: block;
  }

  .embeds {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .frame {
    width: 100%;
    border: 0;
    border-radius: var(--str-radius-sm);
    display: block;
  }

  .video {
    aspect-ratio: 16 / 9;
    max-width: 40rem;
  }

  .placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    width: 100%;
    border: 1px dashed var(--str-color-outline-variant);
    border-radius: var(--str-radius-sm);
    background: var(--str-color-surface-container-low);
    color: var(--str-color-on-surface);
    font: inherit;
    cursor: pointer;
  }

  .placeholder .note {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }

  .link {
    color: var(--str-color-primary);
    word-break: break-all;
  }

  /* A player's link, under it */
  .source {
    display: block;
    margin-top: 0.25rem;
    font-size: var(--str-text-sm);
  }

  .row {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }

  .row .str-input {
    flex: 1;
  }

  .link-row {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  /* <str-link>: a link and its ⋯ menu */
  .link-line {
    display: flex;
    align-items: flex-start;
    gap: var(--str-space-2);
    min-width: 0;
  }

  .link-body {
    flex: 1;
    min-width: 0;
  }

  .link-button {
    justify-content: center;
    width: 100%;
    text-decoration: none;
    font-weight: 600;
  }

  /* A site's own colours (its rule's data, e.g. Buy Me a Coffee's yellow) */
  .link-button.brand {
    background: var(--str-brand-background);
    color: var(--str-brand-color);
    border-color: transparent;
  }

  .link-button.brand:hover {
    filter: brightness(0.95);
  }

  .card {
    min-width: 0;
  }

  .card-head {
    display: flex;
    align-items: flex-start;
    gap: var(--str-space-2);
  }

  .card-head .str-card-header {
    flex: 1;
  }

  /* Links as cards of one shape in a grid; with grid-items they join the parent's grid */
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
    gap: var(--str-space-4);
    align-items: start;
  }

  :host([grid-items]) {
    display: contents;
  }

  :host([grid-items]) .cards {
    display: contents;
  }

  .details {
    display: grid;
    grid-template-columns: 4rem minmax(0, 1fr);
    gap: var(--str-space-2);
  }

  .details .wide {
    grid-column: 1 / -1;
  }

  str-dialog::part(dialog) {
    width: min(100vw - 1rem, 100dvh - 7rem, 32rem);
  }

`;var k=function(o,t,e,r){var s=arguments.length,i=s<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,r);else for(var a=o.length-1;a>=0;a--)(n=o[a])&&(i=(s<3?n(i):s>3?n(t,e,i):n(t,e))||i);return s>3&&i&&Object.defineProperty(t,e,i),i},h=class extends v{constructor(){super(...arguments),this.url="",this.autoplayLoad=!1,this.messages={},this._loaded=!1}static{this.styles=[...g,_]}get _m(){return{...$,...this.messages}}updated(t){t.has("url")&&t.get("url")!==void 0&&(this._loaded=!1)}render(){let t=f(this.url,this.rules??b());return t.format!=="embed"?this.url?l`<a class="link" href=${this.url} target="_blank" rel="noopener noreferrer"
            >${this.url}</a
          >`:u:l`${this._player(t)}${L(void 0,this.showUrl)?l`<a class="link source" href=${this.url} target="_blank" rel="noopener noreferrer"
            >${E(this.url)} ↗</a
          >`:u}`}_player(t){let e=this._m,r=t.rule?.provider??"",s=e.providers[r]??t.rule?.name??r,i=t.height?`height: ${t.height}px`:"";return!this._loaded&&!this.autoplayLoad?l`<button
        type="button"
        class=${`placeholder ${t.height?"":"video"}`}
        style=${t.height?`min-height: ${Math.min(t.height,152)}px`:""}
        @click=${()=>{this._loaded=!0}}
      >
        <span>${e.play(s)}</span>
        <span class="note">${e.loadsFrom(s)}</span>
      </button>`:l`<iframe
      class=${`frame ${t.height?"":"video"}`}
      style=${i}
      src=${t.src}
      title=${s}
      loading="lazy"
      referrerpolicy="strict-origin-when-cross-origin"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      allowfullscreen
    ></iframe>`}};k([d()],h.prototype,"url",void 0);k([d({type:Boolean,attribute:"autoplay-load"})],h.prototype,"autoplayLoad",void 0);k([d({type:Object})],h.prototype,"messages",void 0);k([d({attribute:!1})],h.prototype,"rules",void 0);k([d({attribute:"show-url",converter:o=>o===null?void 0:o!=="false"})],h.prototype,"showUrl",void 0);k([w()],h.prototype,"_loaded",void 0);h=k([y("str-embed")],h);var K="important",W=" !"+K,G=O(class extends q{constructor(o){if(super(o),o.type!==D.ATTRIBUTE||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((t,e)=>{let r=o[e];return r==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(o,[t]){let{style:e}=o.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let r of this.ft)t[r]==null&&(this.ft.delete(r),r.includes("-")?e.removeProperty(r):e[r]=null);for(let r in t){let s=t[r];if(s!=null){this.ft.add(r);let i=typeof s=="string"&&s.endsWith(W);r.includes("-")||i?e.setProperty(r,i?s.slice(0,-11):s,i?K:""):e[r]=s}}return j}});var c=function(o,t,e,r){var s=arguments.length,i=s<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,r);else for(var a=o.length-1;a>=0;a--)(n=o[a])&&(i=(s<3?n(i):s>3?n(t,e,i):n(t,e))||i);return s>3&&i&&Object.defineProperty(t,e,i),i},V=(o,t)=>o.icon??t.rule?.icon??(t.format==="qr"?"\u25A6":"\u{1F517}"),p=class extends v{constructor(){super(...arguments),this.url="",this.card=!1,this.hideMenu=!1,this.messages={},this._copied=!1}static{this.styles=[...g,_]}get _m(){return{...$,...this.messages}}get _entry(){return this.entry??{url:this.url}}async _copy(t){this._copied=await U(t),setTimeout(()=>{this._copied=!1},1500)}_menu(t,e){if(this.hideMenu)return u;let r=this._m,s=typeof navigator<"u"&&typeof navigator.share=="function",i=/^https?:/i.test(t.url);return l`<str-menu-button .label=${r.more} exportparts="button, menu">
        ${t.format==="qr"?u:l`<button type="button" class="str-menu-item" role="menuitem" @click=${()=>this._qrDialog?.showModal()}>
                ▦ ${r.qrCode}
              </button>`}
        <button type="button" class="str-menu-item" role="menuitem" @click=${()=>{this._copy(t.url)}}>
          ⧉ ${this._copied?r.copied:r.copy}
        </button>
        ${s?l`<button
                type="button"
                class="str-menu-item"
                role="menuitem"
                @click=${()=>{navigator.share({title:e,url:t.url}).catch(()=>{})}}
              >
                ⇪ ${r.share}
              </button>`:u}
        <a
          class="str-menu-item"
          role="menuitem"
          href=${t.url}
          target=${i?"_blank":u}
          rel="noopener noreferrer"
          >↗ ${r.open}</a
        >
      </str-menu-button>
      <str-dialog heading=${e} backdrop-close>
        <str-qr .text=${t.url}></str-qr>
      </str-dialog>`}_body(t,e,r,s){let i=V(t,e);switch(e.format){case"embed":return l`<str-embed
          .url=${e.url}
          .rules=${s}
          .showUrl=${L(this.field)}
          .messages=${this.messages}
        ></str-embed>`;case"qr":return l`<str-qr .text=${e.url}></str-qr>`;case"button":{let n=e.rule?.brand;return l`<a
          class="str-button link-button ${n?"brand":"str-filled"}"
          part="link"
          style=${n?G({"--str-brand-background":n.background,"--str-brand-color":n.color}):u}
          href=${e.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span aria-hidden="true">${i}</span> ${r} ↗
        </a>`}default:return l`<a class="link" part="link" href=${e.url} target="_blank" rel="noopener noreferrer">
          ${t.icon?l`<span aria-hidden="true">${t.icon}</span> `:u}${t.label??E(e.url)}
          ↗
        </a>`}}render(){let t=this._entry;if(!t.url.trim())return u;let e=this.rules??b(this.field),r=f(t.url,e),s=t.label??r.rule?.name??E(r.url),i=this._body(t,r,s,e);return this.card?l`<div class="str-card str-outlined card" part="card">
      <div class="card-head">
        <div class="str-card-header">
          <span class="str-card-icon" aria-hidden="true">${V(t,r)}</span>
          <div>
            <p class="str-card-title">${s}</p>
            <p class="str-card-subtitle">${t.description??E(r.url)}</p>
          </div>
        </div>
        ${this._menu(r,s)}
      </div>
      ${i}
    </div>`:l`<div class="link-line">
        <div class="link-body">${i}</div>
        ${this._menu(r,s)}
      </div>`}};c([d()],p.prototype,"url",void 0);c([d({attribute:!1})],p.prototype,"entry",void 0);c([d({attribute:!1})],p.prototype,"field",void 0);c([d({attribute:!1})],p.prototype,"rules",void 0);c([d({type:Boolean,reflect:!0})],p.prototype,"card",void 0);c([d({type:Boolean,attribute:"hide-menu"})],p.prototype,"hideMenu",void 0);c([d({attribute:!1})],p.prototype,"messages",void 0);c([w()],p.prototype,"_copied",void 0);c([M("str-dialog")],p.prototype,"_qrDialog",void 0);p=c([y("str-link")],p);var m=function(o,t,e,r){var s=arguments.length,i=s<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(o,t,e,r);else for(var a=o.length-1;a>=0;a--)(n=o[a])&&(i=(s<3?n(i):s>3?n(t,e,i):n(t,e))||i);return s>3&&i&&Object.defineProperty(t,e,i),i},x=class extends v{constructor(){super(...arguments),this.messages={},this.gridItems=!1}static{this.styles=[...g,_]}render(){let t=B(this.value,this.field);if(t.length===0)return u;let e=this.gridItems||this.field?.metadata?.layout==="cards";return l`<div class=${e?"cards":"embeds"}>
      ${t.map(r=>l`<str-link
          .entry=${r}
          .field=${this.field}
          .card=${e}
          .messages=${this.messages}
          exportparts="card, link, button, menu"
        ></str-link>`)}
    </div>`}};m([d({attribute:!1})],x.prototype,"value",void 0);m([d({attribute:!1})],x.prototype,"field",void 0);m([d({attribute:!1})],x.prototype,"messages",void 0);m([d({type:Boolean,reflect:!0,attribute:"grid-items"})],x.prototype,"gridItems",void 0);x=m([y("str-links-view")],x);var S=class extends v{constructor(){super(...arguments),this.messages={}}static{this.styles=[...g,_]}get _m(){return{...$,...this.messages}}get _multiple(){return this.field?.metadata?.multiple===!0}get _current(){if(this._rows)return this._rows;let t=(Array.isArray(this.value)?this.value:[this.value]).map(N).filter(e=>e!==void 0).map(e=>({...e,editing:!1}));return t.length>0?t:[{url:"",editing:!0}]}_emit(t){this._rows=t;let e=t.filter(s=>s.url.trim()).map(({editing:s,details:i,...n})=>z(n)),r=e.length===0?void 0:this._multiple?e:e[0];this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:r},bubbles:!0,composed:!0}))}_update(t,e,r){this._emit(t.map((s,i)=>{if(i!==e)return s;let n={...s,...r};for(let a of["label","icon","description"])n[a]?.trim()||delete n[a];return n}))}_preview(t,e,r){let s=this._m,i=f(e.url,b(this.field));return l`<div class="link-row" part="item">
      <str-link .entry=${e} .field=${this.field} .messages=${this.messages} hide-menu></str-link>
      ${i.rule?.provider==="bandcamp"&&i.format!=="embed"?l`<p class="str-hint">${s.bandcampHint}</p>`:u}
      <div class="str-toolbar">
        <button
          type="button"
          class="str-button str-small"
          part="button"
          @click=${()=>this._update(t,r,{editing:!0})}
        >
          ${s.edit}
        </button>
        <button
          type="button"
          class="str-button str-small str-text str-danger"
          part="button"
          @click=${()=>this._emit(t.filter((n,a)=>a!==r))}
        >
          ${s.remove}
        </button>
      </div>
    </div>`}_editor(t,e,r){let s=this._m,i=(n,a,H="")=>l`<input
        class="str-input ${H}"
        part="input"
        placeholder=${a}
        aria-label=${a}
        .value=${A(e[n]??"")}
        @change=${Q=>this._update(t,r,{[n]:Q.target.value.trim()})}
      />`;return l`<div class="link-row">
      <div class="row">
        <input
          class="str-input"
          part="input"
          type="text"
          inputmode="url"
          placeholder=${s.placeholder}
          .value=${A(e.url)}
          @change=${n=>{let a=C(F(n.target.value));this._update(t,r,{url:a,editing:!a||e.details===!0})}}
          @keydown=${n=>{n.key==="Enter"&&(n.preventDefault(),n.target.blur())}}
        />
      </div>
      ${e.details?l`<div class="details">
              ${i("icon",s.iconPlaceholder)} ${i("label",s.labelPlaceholder)}
              ${i("description",s.descriptionPlaceholder,"wide")}
            </div>`:u}
      <div class="str-toolbar">
        ${e.details?u:l`<button
                type="button"
                class="str-button str-small str-text"
                part="button"
                @click=${()=>this._update(t,r,{details:!0})}
              >
                ${s.details}
              </button>`}
        ${e.url.trim()?l`<button
                type="button"
                class="str-button str-small"
                part="button"
                @click=${()=>this._update(t,r,{editing:!1,details:!1})}
              >
                ${s.done}
              </button>`:u}
        ${t.length>1?l`<button
                type="button"
                class="str-button str-small str-text str-danger"
                part="button"
                @click=${()=>this._emit(t.filter((n,a)=>a!==r))}
              >
                ${s.remove}
              </button>`:u}
      </div>
    </div>`}render(){let t=this._m,e=this._current;return l`<div class="embeds">
      ${e.map((r,s)=>r.url.trim()&&!r.editing?this._preview(e,r,s):this._editor(e,r,s))}
      ${this._multiple&&e.every(r=>r.url.trim())?l`<div>
              <button
                type="button"
                class="str-button str-small"
                part="button"
                @click=${()=>{this._rows=[...e,{url:"",editing:!0}]}}
              >
                ${t.addLink}
              </button>
            </div>`:u}
    </div>`}};m([d({attribute:!1})],S.prototype,"value",void 0);m([d({attribute:!1})],S.prototype,"field",void 0);m([d({attribute:!1})],S.prototype,"messages",void 0);m([w()],S.prototype,"_rows",void 0);S=m([y("str-links-input")],S);R.register({...P,inputTagName:"str-links-input",viewTagName:"str-links-view"});I({matches:o=>f(o,b()).format==="embed",tagName:"str-embed"});export{$ as a,h as b,p as c,x as d,S as e};
/*! Bundled license information:

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=chunk-HMHVLZMX.js.map
