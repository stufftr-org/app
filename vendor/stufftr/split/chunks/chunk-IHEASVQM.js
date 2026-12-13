import{A as N,B as ft,C as gt,D as _t,E as $,F as vt,I as x,K as wt,L as bt,M as yt,b as tt,c as it,d as rt,f as st,g as nt,k as at,l as ot,m as lt,n as dt,o as L,r as ht,s as ut,u as q,v as pt,w as mt,x as ct,z as v}from"./chunk-W6NUPDG2.js";import{a as k,b,c as y}from"./chunk-EMZWKKXD.js";import{g as J}from"./chunk-C4QAO7CR.js";import{R as Y}from"./chunk-PCTGBOBB.js";import{d as B}from"./chunk-U6DK3HJM.js";import{b as et}from"./chunk-QXYBH7YO.js";import{b as X,e as Z}from"./chunk-36RCAI7N.js";import{a as E,c as H}from"./chunk-HKC2O3SH.js";import{L as A,N as C,a as D,b as n,f as d,h as F,i as u,j as g}from"./chunk-RAW67ZOH.js";import{B as O,Ka as Q,Pa as W,ja as M,ka as z,na as S,oa as j,pa as U,qa as G,ta as T,ua as I}from"./chunk-UM4QNRHE.js";var At=(r,t)=>(Array.isArray(t)?t:[t]).map(e=>r.type==="enum"&&typeof e=="string"?S(r,e):nt(e)).join(", "),R=(r,t)=>{let i=E.get(r.uiPlugin);if(i?.renderView)return i.renderView(t,r);if(i?.viewTagName){let e=b(i.viewTagName);return y`<${e} .value=${t} .field=${r}></${e}>`}return i?.formatValue?.(t)||At(r,t)};var V={loading:"Loading\u2026",error:r=>`Error: ${r}`,notFound:"No entity found.",contributors:r=>`${r} contributor(s)`,allVersions:r=>`All versions (${r})`,allData:"All data",otherFields:"Fields not in this manifest",tags:"Tags",source:"Source",links:"Links",externalLink:r=>`${r} \u2197`,sourceAttribution:r=>r==="OpenStreetMap"?"\xA9 OpenStreetMap contributors":`Data from ${r}`,shownWithManifest:(r,t)=>`Shown with "${r}" by ${t}`};var Ct=r=>(t,i)=>!i.role||t.kind===v&&vt(t.content,i.role).includes(r),kt=({sections:r,page:t,versions:i,relays:e})=>{let a=t?.tags.find(s=>s[0]==="d")?.[1];return!r?.length||!t||!a?d:n`<str-post-sections
    .sections=${r}
    .target=${Y(i.length>0?i:[t])}
    .self=${[t]}
    .linkValue=${rt(t)}
    .itemFilter=${Ct(a)}
    .relays=${e}
  ></str-post-sections>`};var $t=D`
  :host {
    display: block;
    font-family: var(--str-font-family);
    font-size: var(--str-text-md);
    line-height: 1.5;
  }

  * { box-sizing: border-box; }

  .wiki-view {
    border: 1px solid var(--str-color-outline-variant);
    border-radius: var(--str-radius-md);
    background: var(--str-color-surface);
  }

  /* ── Header ── */
  .wiki-header {
    /* Round like the card, which can't clip: the menu opens over its edge */
    border-radius: var(--str-radius-md) var(--str-radius-md) 0 0;
    padding: 0.875rem 1.25rem;
    border-bottom: 1px solid var(--str-color-outline-variant);
    background: var(--str-color-surface-container-low);
    display: flex;
    align-items: baseline;
    gap: 0.625rem;
    flex-wrap: wrap;
  }
  .wiki-header h2 {
    font-size: var(--str-text-xl);
    font-weight: 500;
    margin: 0;
    color: var(--str-color-on-surface);
    flex: 1;
    flex: 1 1 10rem;
  }

  /* ── Infobox table ── */
  dl.wiki-infobox {
    display: grid;
    /* minmax(0, …): a wide value (a player, a map) can't widen the page */
    grid-template-columns: minmax(80px, auto) minmax(0, 1fr);
    margin: 0;
    padding: 0;
    border-bottom: 1px solid var(--str-color-outline-variant);
  }
  .wiki-field { display: contents; }

  .wiki-field dt,
  .wiki-field dd {
    padding: 0.45rem 1rem;
    border-bottom: 1px solid var(--str-color-outline-variant);
    margin: 0;
  }
  .wiki-field:last-child dt,
  .wiki-field:last-child dd { border-bottom: none; }

  .wiki-field dt[title] { cursor: help; text-decoration: underline dotted; }

  .wiki-field dt {
    font-size: var(--str-text-xs);
    font-weight: 600;
    color: var(--str-color-on-surface-variant);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    background: var(--str-color-surface-container-low);
    display: flex;
    align-items: center;
  }
  .wiki-field dd {
    color: var(--str-color-on-surface);
    font-size: var(--str-text-md);
    display: flex;
    align-items: center;
    min-width: 0;
  }
  /* A plugin's view (players, a map, a list) takes the row's width */
  .wiki-field dd > * { flex: 1; min-width: 0; }

  /* ── Prose ── */
  .wiki-prose {
    padding: 0.875rem 1.25rem;
    color: var(--str-color-on-surface);
    line-height: 1.7;
    font-size: var(--str-text-md);
    white-space: pre-wrap;
    word-break: break-word;
  }
  /* A plugin's view (e.g. formatted Markdown) lays out its own text */
  .wiki-prose > * { white-space: normal; }

  /* ── Sections (reviews, photos…): the same side padding as the text ── */
  str-post-sections { padding: 0 1.25rem 0.75rem; }

  /* ── Contributors ── */
  details.wiki-contributors { border-top: 1px solid var(--str-color-outline-variant); }
  details.wiki-contributors summary {
    padding: 0.5rem 1.25rem;
    cursor: pointer;
    font-size: var(--str-text-sm);
    color: var(--str-color-primary);
    font-weight: 500;
    user-select: none;
  }
  .wiki-contributor {
    display: flex;
    justify-content: space-between;
    padding: 0.2rem 1.25rem;
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
    font-family: var(--str-font-family-mono);
  }

  /* ── State messages ── */
  p {
    padding: 1.5rem;
    text-align: center;
    color: var(--str-color-on-surface-variant);
    margin: 0;
  }

  .wiki-sources {
    padding: 0.4rem 1.25rem;
    border-top: 1px solid var(--str-color-outline-variant);
    font-size: var(--str-text-xs);
    color: var(--str-color-on-surface-variant);
  }
  .wiki-sources a { color: inherit; }
  .wiki-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    padding: 0.5rem 1.25rem;
    border-top: 1px solid var(--str-color-outline-variant);
    font-size: var(--str-text-sm);
  }
  .wiki-links-label {
    font-weight: 600;
    color: var(--str-color-on-surface-variant);
  }
  .wiki-links a { color: var(--str-color-primary); }
  details.wiki-all-data {
    border-top: 1px solid var(--str-color-outline-variant);
    padding: 0.5rem 1.25rem;
    font-size: var(--str-text-sm);
  }
  details.wiki-all-data summary {
    cursor: pointer;
    color: var(--str-color-on-surface-variant);
    font-weight: 500;
  }
  details.wiki-all-data h4 { margin: 0.6rem 0 0.25rem; font-size: var(--str-text-sm); }
  details.wiki-all-data dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.15rem 0.75rem;
    margin: 0;
  }
  details.wiki-all-data dd { margin: 0; }
  details.wiki-all-data ul { margin: 0; padding-left: 1rem; word-break: break-all; }
  details.wiki-all-data pre {
    margin: 0;
    padding: 0.5rem;
    max-height: 16rem;
    overflow: auto;
    white-space: pre-wrap;
    background: var(--str-color-surface-container-low);
    border-radius: var(--str-radius-sm);
  }
`;var _=function(r,t,i,e){var a=arguments.length,s=a<3?t:e===null?e=Object.getOwnPropertyDescriptor(t,i):e,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(r,t,i,e);else for(var l=r.length-1;l>=0;l--)(o=r[l])&&(s=(a<3?o(s):a>3?o(t,i,s):o(t,i))||s);return a>3&&s&&Object.defineProperty(t,i,s),s},Lt={waitForAll:!0,relayTimeoutMs:5e3},m=class extends C{constructor(){super(...arguments),this.resolver=L,this.relays=N,this.hideSections=!1,this.hideMenu=!1,this._loading=!1,this._allEvents=[],this._fetchId=0}static{this.styles=[...A,$t]}willUpdate(t){t.has("address")&&this.address&&(this.entityId=this.address.split(":").slice(2).join(":")||this.entityId)}updated(t){t.has("manifest")&&this._resolveGiven(),["_winningEvent","manifest","_found","_givenResolved"].some(i=>t.has(i))&&this._loadPlugins(),(t.has("_winningEvent")||t.has("manifest"))&&this._findManifest(),this.event&&(t.has("event")||t.has("manifest"))?this._showEvent(this.event):(t.has("entityId")||t.has("entityIId")||t.has("manifest")||t.has("event"))&&this._fetch()}_showEvent(t){this._fetchId++,this._loading=!1,this._error=void 0,this._allEvents=[t],this._winningEvent=t,this._formData=$(t,this._manifest)}async _fetch(){let t=++this._fetchId;if(!this.entityId&&!this.entityIId){this._loading=!1,this._error=void 0,this._formData=void 0,this._winningEvent=void 0,this._allEvents=[];return}this._loading=!0,this._error=void 0;try{let i=await this._loadEvents(t);if(i===null)return;let e=this.resolver(i);this._allEvents=i,this._winningEvent=e??void 0,this._formData=e?$(e,this._manifest):void 0}catch(i){if(t!==this._fetchId)return;this._error=i instanceof Error?i.message:String(i)}finally{t===this._fetchId&&(this._loading=!1)}}async _loadEvents(t){if(this.entityId){let e=await x(this.entityId,this.relays);return t===this._fetchId?e:null}let i=await O({kinds:[v],"#i":[this.entityIId],limit:50},this.relays,Lt);return t!==this._fetchId?null:i.length===0?i:this._loadEntityVersions(i,t)}async _loadEntityVersions(t,i){let e=ut(t,this.resolver);if(!e)return[];let a=await x(e,this.relays);if(i!==this._fetchId)return null;let s=new Map;for(let o of[...t,...a])o.tags.find(l=>l[0]==="d")?.[1]===e&&s.set(o.id,o);return[...s.values()]}get _manifest(){return this._givenResolved??this.manifest??this._found?.manifest??ft}_resolveGiven(){let t=this.manifest;this._givenResolved=void 0,t?.extends&&it(t).then(i=>{this.manifest!==t||!i||(this._givenResolved=i,this._refreshData())})}async _findManifest(){let t=this._winningEvent;if(this.manifest||!t||this._manifestLookup===t.id)return;this._manifestLookup=t.id;let i=await Q(t,{relays:this.relays,registered:e=>tt(e)}).catch(()=>{});this._winningEvent!==t||this.manifest||!i||(this._found=i,this._refreshData())}_loadPlugins(){let t=this._manifest;this._pluginsFor!==t&&(this._pluginsFor=t,H(t).then(()=>{this._manifest===t&&this._refreshData()}))}_refreshData(){this._winningEvent&&(this._formData=$(this._winningEvent,this._manifest))}get _m(){return{...V,...this.messages}}_renderLinks(t){let i=lt(this._formData),e=[...st(t.tags),...at(this._manifest,t.tags,this._formData??{})].filter(a=>!i.has(ot(a.url)));return e.length===0?d:n`<div class="wiki-links">
      <span class="wiki-links-label">${this._m.links}</span>
      ${e.map(a=>n`<a href=${a.url} target="_blank" rel="noopener">${this._m.externalLink(a.provider)}</a>`)}
    </div>`}_renderAllData(t){let i=this._m,e=_t(t,this._manifest);return n`<details class="wiki-all-data">
      <summary>${i.allData}</summary>
      ${e.length>0?n`<h4>${i.otherFields}</h4>
            <dl>${e.map(([a,s])=>n`<dt>${a}</dt><dd>${s}</dd>`)}</dl>`:d}
      <h4>${i.tags}</h4>
      <ul>${t.tags.map(a=>n`<li><code>${a[0]}</code> ${a.slice(1).join(", ")}</li>`)}</ul>
      <h4>${i.source}</h4>
      <pre>${t.content}</pre>
    </details>`}_renderSources(t){let i=t.tags.filter(e=>e[0]==="source"&&e[1]);return i.length===0?d:n`<div class="wiki-sources">
      ${i.map(e=>e[2]?.startsWith("https://")?n`<a href=${e[2]} target="_blank" rel="noopener">${this._m.sourceAttribution(e[1])}</a>`:n`<span>${this._m.sourceAttribution(e[1])}</span>`)}
    </div>`}_renderMenu(t){return this.hideMenu||!t.sig?d:n`<str-post-menu .event=${t}></str-post-menu>`}_renderActions(t){let i=this._winningEvent,e=i?.tags.find(s=>s[0]==="d")?.[1];if(!i||!e)return d;let a=`${v}:${i.pubkey}:${e}`;return X(t).map(s=>{let o=b(s.tagName);return y`<${o} .target=${a} .manifest=${t}></${o}>`})}render(){let t=this._m;if(this._loading)return n`<slot name="loading"><p>${t.loading}</p></slot>`;if(this._error)return n`<slot name="error"><p>${t.error(this._error)}</p></slot>`;if(!this._winningEvent||!this._formData)return n`<slot name="empty"><p>${t.notFound}</p></slot>`;let{_manifest:i,_formData:e,_allEvents:a}=this,s=i.fields.filter(h=>h.visibility?.view!=="hidden"&&!h.attachTo).filter(h=>(Array.isArray(h.mapTo)?h.mapTo:[h.mapTo]).some(w=>w.kind!==v?!1:w.target==="table"?!0:w.target==="tag"?w.tagName!=="d"&&w.tagName!=="title":!1)).filter(h=>e[h.id]!==void 0),o=i.fields.find(h=>(Array.isArray(h.mapTo)?h.mapTo:[h.mapTo]).some(w=>w.kind===v&&w.target==="tag"&&w.tagName==="title")),l=this._winningEvent.tags.find(h=>h[0]==="title")?.[1],f=String(o?e[o.id]??l??e.__dTag??"":l??e.__dTag??"");return n`
      <div class="wiki-view" part="container">
        <header class="wiki-header" part="header">
          <h2>${f}</h2>
          <span class="wiki-badge str-badge" part="badge">${this.event?`${this.event.pubkey.slice(0,8)}\u2026 \xB7 ${new Date(this.event.created_at*1e3).toLocaleString()}`:t.contributors(ht(a))}</span>
          ${this._renderActions(i)}
          ${this._renderMenu(this._winningEvent)}
        </header>

        ${s.length>0?n`
          <dl class="wiki-infobox">
            ${s.map(h=>{let P=e[h.id],w=T(h),Ft=R(h,P);return n`
                <div class="wiki-field">
                  <dt title=${k(I(h))}>${w}</dt>
                  <dd>${Ft}</dd>
                </div>
              `})}
          </dl>
        `:d}

        ${this._renderProseField()}

        ${this._renderLinks(this._winningEvent)}
        ${this._renderSources(this._winningEvent)}
        ${this._found?.source==="other"&&!this.manifest?n`<p class="wiki-sources">
                ${t.shownWithManifest(this._found.manifest.id,`${this._found.pubkey?.slice(0,8)??""}\u2026`)}
              </p>`:d}
        ${this.hideSections?d:kt({sections:this._manifest.sections,page:this._winningEvent,versions:this._allEvents,relays:this.relays})}
        ${this._renderAllData(this._winningEvent)}
        ${this.event?d:this._renderVersionList()}
      </div>
    `}_renderVersionList(){let{_allEvents:t}=this;return n`
        <details class="wiki-contributors">
          <summary>${this._m.allVersions(t.length)}</summary>
          ${t.map(i=>n`
            <div class="wiki-contributor">
              <span>${i.pubkey.slice(0,8)}…</span>
              <span>${new Date(i.created_at*1e3).toLocaleDateString()}</span>
            </div>
          `)}
        </details>
    `}_renderProseField(){if(!this._formData)return d;let t=this._manifest.fields.find(e=>(Array.isArray(e.mapTo)?e.mapTo:[e.mapTo]).some(s=>s.kind===v&&s.target==="content"));if(!t)return d;let i=this._formData[t.id];return i?n`<div class="wiki-prose">${R(t,i)}</div>`:d}};_([u({type:String,attribute:"entity-id"})],m.prototype,"entityId",void 0);_([u({type:String,attribute:"entity-i-id"})],m.prototype,"entityIId",void 0);_([u({type:String})],m.prototype,"address",void 0);_([u({type:Object})],m.prototype,"manifest",void 0);_([u({attribute:!1})],m.prototype,"resolver",void 0);_([u({type:Array})],m.prototype,"relays",void 0);_([u({attribute:!1})],m.prototype,"event",void 0);_([u({attribute:!1})],m.prototype,"messages",void 0);_([u({type:Boolean,attribute:"hide-sections"})],m.prototype,"hideSections",void 0);_([u({type:Boolean,attribute:"hide-menu"})],m.prototype,"hideMenu",void 0);_([g()],m.prototype,"_loading",void 0);_([g()],m.prototype,"_error",void 0);_([g()],m.prototype,"_formData",void 0);_([g()],m.prototype,"_winningEvent",void 0);_([g()],m.prototype,"_allEvents",void 0);_([g()],m.prototype,"_givenResolved",void 0);_([g()],m.prototype,"_found",void 0);m=_([F("str-wiki-view")],m);var Et=(r,t,i)=>B(r,t).map(({field:e,value:a,tagName:s})=>{let o=b(s);return y`<${o}
      .value=${a}
      .field=${e}
      @str-value-changed=${l=>i(e.id,l.detail.value)}
    ></${o}>`});function xt(r,t,i,e){let a=typeof t=="string"?t:"";if(U(r)){let s=`field-${r.id}-options`;return n`
      <input
        class="str-input"
        part="input"
        id="field-${r.id}"
        type="search"
        list=${s}
        autocomplete="off"
        placeholder=${r.metadata?.placeholder??e.searchPlaceholder}
        ?required=${r.required}
        .value=${J(a?S(r,a):"")}
        @change=${o=>i(G(r,o.target.value))}
      />
      <datalist id=${s}>
        ${z(r).map(o=>n`<option value=${M(o)} label=${k(o.group)}></option>`)}
      </datalist>
    `}return n`
    <select
      class="str-input"
      part="input"
      id="field-${r.id}"
      ?required=${r.required}
      @change=${s=>i(s.target.value)}
    >
      <option value="" ?selected=${!a}>${e.selectPlaceholder}</option>
      ${j(r).map(({group:s,options:o})=>{let l=o.map(f=>n`<option value=${f.value} title=${k(f.description)} ?selected=${f.value===a}>${M(f)}</option>`);return s?n`<optgroup label=${s}>${l}</optgroup>`:l})}
    </select>
  `}var Nt=r=>r===""?void 0:Number(r);function St(r,t,i,e){let a=r.metadata?.placeholder??"";if(r.uiPlugin==="textarea")return n`
      <textarea
        class="str-input"
        part="input"
        id="field-${r.id}"
        .value=${String(t??"")}
        placeholder=${a}
        ?required=${r.required}
        @input=${o=>i(o.target.value)}
      ></textarea>
    `;if((r.uiPlugin==="select"||r.type==="enum")&&r.options?.length)return xt(r,t,i,e);let s=r.type==="number";return n`
    <input
      class="str-input"
      part="input"
      id="field-${r.id}"
      type=${s?"number":"text"}
      .value=${String(t??"")}
      placeholder=${a}
      ?required=${r.required}
      @input=${o=>{let l=o.target.value;i(s?Nt(l):l)}}
    />
  `}var K={noManifest:"No manifest provided.",loading:"Loading entity\u2026",published:"Published successfully.",newEntity:"New entity",editEntity:r=>`Edit: ${r}`,forkingFrom:r=>`Forking from ${r}\u2026`,titleLabel:"Title:",dTagLabel:"d-tag:",selectPlaceholder:"\u2014 select \u2014",searchPlaceholder:"Type to search\u2026",publish:"Publish",publishing:"Publishing\u2026",waitingForSigner:"Waiting for your signer to approve\u2026",publishFailed:"No relay accepted the entity. Check your connection and try again.",afterPublishFailed:r=>`Published, but: ${r.join("; ")}`,checkingSlug:"Checking whether the slug is free\u2026",slugFree:r=>`\u2713 "${r}" is free`,slugTaken:r=>`"${r}" is already used by another entity. Add a detail that tells them apart:`,slugUnknown:r=>`Couldn't check whether "${r}" is free (a relay didn't answer). If it's taken, publishing adds a version to that entity.`,checkAgain:"Check again",distinguishBy:"Distinguish by",distinguishPlaceholder:r=>r.length>0?`e.g. ${r.join(", ")}`:"A detail that tells them apart"};function Tt({status:r,dTag:t,messages:i,onCheckAgain:e}){switch(r){case"taken":return n`<p>${i.slugTaken(t)}</p>`;case"unknown":return n`<p>
        ${i.slugUnknown(t)}
        <button type="button" class="str-button str-small" part="button" @click=${e}>${i.checkAgain}</button>
      </p>`;case"free":return n`<p class="wiki-dtag-status str-hint">${i.slugFree(t)}</p>`;default:return n`<p class="wiki-dtag-status str-hint">${i.checkingSlug}</p>`}}function It(r){let{status:t,qualifier:i,suggestions:e,placeholder:a,messages:s,onQualifier:o}=r;return t==="idle"?d:t==="taken"||t==="unknown"||!!i?n`
    <div class="wiki-disambiguation str-message str-warning" role=${t==="taken"?"alert":"status"}>
      ${Tt(r)}
      ${e.length>0?n`<div class="wiki-suggestions">
            ${e.map(f=>n`<button type="button" class="str-chip" part="chip" @click=${()=>o(f)}>
                  ${f}
                </button>`)}
          </div>`:d}
      <label>
        ${s.distinguishBy}
        <input
          class="str-input"
          part="input"
          type="text"
          .value=${i}
          placeholder=${a}
          @input=${f=>o(f.target.value)}
        />
      </label>
    </div>
  `:Tt(r)}var Dt=D`
  :host {
    display: block;
  }

  form.str-wiki-composer {
    gap: 0;
    padding: 0;
    overflow: hidden;
  }

  /* ── Header ── */
  .wiki-composer-header {
    padding: 0.875rem 1.25rem;
    border-bottom: 1px solid var(--str-color-outline-variant);
    background: var(--str-color-surface-container-low);
  }
  .wiki-composer-header h3 {
    font-size: var(--str-text-lg);
    font-weight: 500;
    margin: 0 0 0.125rem 0;
  }
  .wiki-composer-header small {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }

  /* ── Fields ── */
  .wiki-fields {
    padding: 1rem 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
  }

  /* ── Plugin web components ── */
  .wiki-field > [id^="field-"] { width: 100%; }

  .wiki-error {
    margin: 0 1.25rem 0.75rem;
  }

  /* ── Actions ── */
  .wiki-composer-actions {
    padding: 0.875rem 1.25rem;
    border-top: 1px solid var(--str-color-outline-variant);
    background: var(--str-color-surface-container-low);
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 0.75rem;
  }

  .wiki-signing {
    order: -1;
  }

  /* ── State messages ── */
  :host > p {
    padding: 1.5rem;
    text-align: center;
    color: var(--str-color-on-surface-variant);
    margin: 0;
  }

  /* ── Identity preview ── */
  .wiki-identity-preview {
    margin-top: var(--str-space-2);
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    font-size: var(--str-text-sm);
  }
  .preview-label { color: var(--str-color-on-surface-variant); margin-right: 0.3rem; }
  .preview-value { font-weight: 500; }
  .preview-dtag  { font-family: var(--str-font-family-mono); color: var(--str-color-primary); }

  .wiki-disambiguation {
    margin: 0 0 var(--str-space-4);
  }
  .wiki-disambiguation p {
    margin: 0 0 var(--str-space-2);
    padding: 0;
    text-align: start;
    color: inherit;
  }
  .wiki-disambiguation label {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-1);
    font-weight: 500;
  }
  .wiki-suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-2);
    margin-bottom: var(--str-space-2);
  }
  .wiki-dtag-status {
    margin: 0 0 var(--str-space-3);
    padding: 0;
    text-align: start;
  }
`;var c=function(r,t,i,e){var a=arguments.length,s=a<3?t:e===null?e=Object.getOwnPropertyDescriptor(t,i):e,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(r,t,i,e);else for(var l=r.length-1;l>=0;l--)(o=r[l])&&(s=(a<3?o(s):a>3?o(t,i,s):o(t,i))||s);return a>3&&s&&Object.defineProperty(t,i,s),s},p=class extends C{constructor(){super(...arguments),this.resolver=L,this.relays=N,this.autoPublish=!1,this._loading=!1,this._publishing=!1,this._signing=!1,this._formData={},this._published=!1,this._qualifier="",this._qualifierChosen=!1,this._dTagStatus="idle",this._checkId=0,this._fetchId=0,this._onSigning=t=>{this._signing=t.detail.pending>0}}static{this.styles=[...A,Dt]}get _wikiConfig(){return this.manifest?.wikiConfig}get _activeQualifier(){return this._isNew?this._qualifier.trim():""}get _previewTitle(){if(this.manifest)return pt(this.manifest,this._formData,this._activeQualifier)}get _m(){return{...K,...this.messages}}get _isNew(){return!this._baseEvent&&!this.entityId}get _previewDTag(){if(this.entityId?.trim())return this.entityId.trim();if(this.manifest)return q(this.manifest,this._formData,this._activeQualifier)}connectedCallback(){super.connectedCallback(),window.addEventListener(W,this._onSigning)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(W,this._onSigning),clearTimeout(this._checkTimer)}_scheduleDTagCheck(){clearTimeout(this._checkTimer);let t=++this._checkId,i=this.manifest&&q(this.manifest,this._formData);if(!this._isNew||!i){this._dTagStatus="idle";return}this._dTagStatus="checking",this._checkTimer=setTimeout(async()=>{let e=this.manifest,a=this._qualifierChosen,{status:s,qualifier:o}=await wt(e,this._formData,{qualifier:a?this._activeQualifier:"",candidates:a?[]:this._suggestions(),relays:this.relays}).catch(()=>({status:"unknown",qualifier:this._qualifier}));t===this._checkId&&(this._qualifier=o,this._dTagStatus=s)},400)}_setQualifier(t){this._qualifier=t,this._qualifierChosen=!0,this._scheduleDTagCheck()}_suggestions(){return this.manifest?mt(this.manifest,this._formData,(t,i)=>E.get(t.uiPlugin)?.qualifiers?.(i,t)):[]}updated(t){if(!t.has("entityId")&&!t.has("manifest")&&!t.has("baseEvent"))return;let i=this.manifest?`${this.manifest.id}@${this.manifest.version}|${this.entityId??""}|${this.baseEvent?.id??""}`:void 0;i!==this._loadedKey&&(this._loadedKey=i,this._fetch())}_titleFieldId(){return this.manifest?.fields.find(t=>(Array.isArray(t.mapTo)?t.mapTo:[t.mapTo]).some(e=>e.kind===v&&e.target==="tag"&&e.tagName==="title"))?.id}async _fetch(){let t=++this._fetchId;if(!this.manifest||!this.entityId){this._formData={...this.prefill},this._baseEvent=void 0,this._loading=!1,this._error=void 0,this._published=!1,this._qualifier="",this._qualifierChosen=!1,this._scheduleDTagCheck();return}this._loading=!0,this._error=void 0,this._published=!1;try{let i=this.baseEvent??this.resolver(await x(this.entityId,this.relays));if(t!==this._fetchId)return;i?(this._baseEvent=i,this._formData=bt($(i,this.manifest),this.additions)):(this._baseEvent=void 0,this._formData={...this.prefill})}catch(i){if(t!==this._fetchId)return;this._error=i instanceof Error?i.message:String(i)}finally{t===this._fetchId&&(this._loading=!1)}}_onFieldChange(t,i){this._formData={...this._formData,[t]:i},this._scheduleDTagCheck(),this.dispatchEvent(new CustomEvent("str-wiki-field-change",{detail:{fieldId:t,value:i,formData:this._formData},bubbles:!0,composed:!0}))}_buildEvent(t,i=this._formData){let e=this._titleFieldId(),a=e?i[e]:void 0,s=!!this._activeQualifier,o=this.entityId?.trim()||(s?this._previewDTag:void 0),l=gt(t,i,{dTag:o,title:s?this._previewTitle:void 0,manifestRef:this.manifestRef}),f=o||l.tags.find(h=>h[0]==="d")?.[1]||et(a||t.id);return{unsignedEvent:l,dTag:f}}async _onSave(){if(!this.manifest)return;let t=dt(this.manifest,this._formData)??this._dTagError();if(t){this._error=t;return}this._publishing=!0,this._error=void 0;let i=this.manifest;try{let{unsignedEvent:e,dTag:a}=this._buildEvent(i);if(this.autoPublish){let s=await yt({manifest:i,formData:this._formData,build:h=>this._buildEvent(i,h),relays:this.relays,publishFailed:this._m.publishFailed}),{signedEvent:o,publishResults:l,afterPublishErrors:f}=s;f.length>0&&(this._error=this._m.afterPublishFailed(f.map(h=>h.message))),this.dispatchEvent(new CustomEvent("str-wiki-published",{detail:{event:s.unsignedEvent,results:{signedEvent:o,publishResults:l},dTag:s.dTag},bubbles:!0,composed:!0})),this._published=!0}else this.dispatchEvent(new CustomEvent("str-wiki-submit",{detail:{event:e,dTag:a,formData:{...this._formData},manifest:this.manifest},bubbles:!0,composed:!0}))}catch(e){this._error=e instanceof Error?e.message:String(e),this.dispatchEvent(new CustomEvent("str-wiki-error",{detail:{error:e},bubbles:!0,composed:!0}))}finally{this._publishing=!1}}_dTagError(){if(this._isNew){if(this._dTagStatus==="taken")return this._m.slugTaken(this._previewDTag??"");if(this._dTagStatus==="checking")return this._m.checkingSlug}}_renderDisambiguation(){return!this._isNew||!this.manifest?d:It({status:this._dTagStatus,dTag:this._previewDTag??"",qualifier:this._qualifier,suggestions:this._suggestions(),placeholder:this._m.distinguishPlaceholder(ct(this.manifest)),messages:this._m,onQualifier:t=>this._setQualifier(t),onCheckAgain:()=>this._scheduleDTagCheck()})}render(){let t=this._m;if(!this.manifest)return n`<p>${t.noManifest}</p>`;if(this._loading)return n`<slot name="loading"><p>${t.loading}</p></slot>`;if(this._published){let i=this._error?n`<p class="wiki-composer-error">${this._error}</p>`:d;return n`<slot name="success"><p>${t.published}</p></slot>${i}`}return n`
      <form novalidate class="str-wiki-composer str-card str-outlined" part="container" @submit=${i=>{i.preventDefault(),this._onSave()}}>
        <header class="wiki-composer-header" part="header">
          <h3>${this._baseEvent?t.editEntity(this._headerTitle()):t.newEntity}</h3>
          ${this._baseEvent?n`<small>${t.forkingFrom(this._baseEvent.pubkey.slice(0,8))}</small>`:d}
          ${this._wikiConfig?n`
            <div class="wiki-identity-preview str-message str-info">
              <span class="preview-item">
                <span class="preview-label">${t.titleLabel}</span>
                <span class="preview-value">${this._previewTitle??n`<em>—</em>`}</span>
              </span>
              <span class="preview-item">
                <span class="preview-label">${t.dTagLabel}</span>
                <code class="preview-dtag">${this._previewDTag??n`<em>—</em>`}</code>
              </span>
            </div>
          `:d}
        </header>

        ${this._renderDisambiguation()}

        <div class="wiki-fields">
          ${this.manifest.fields.filter(i=>i.visibility?.edit!=="hidden"&&!i.attachTo).map(i=>this._renderField(i))}
        </div>

        ${this._error?n`<p class="wiki-error str-message str-error" part="error" role="alert">${this._error}</p>`:d}

        ${Et(this.manifest,this._formData,(i,e)=>this._onFieldChange(i,e))}

        <div class="wiki-composer-actions" part="actions">
          <button
            type="submit"
            class="str-button str-filled"
            part="button primary"
            ?disabled=${this._publishing||!!this._dTagError()}>
            ${this._publishing?t.publishing:t.publish}
          </button>
          ${this._publishing&&this._signing?n`<span class="wiki-signing str-hint">${t.waitingForSigner}</span>`:d}
        </div>
      </form>
    `}_headerTitle(){let t=this._titleFieldId(),i=t?this._formData[t]:void 0;return String(this._previewTitle??i??this.entityId??"")}_renderField(t){let i=this._formData[t.id],e=T(t),a=I(t),s=a?n`<div class="str-hint">${a}</div>`:d;if(t.visibility?.edit==="readonly")return n`
        <div class="wiki-field str-field">
          <label class="str-label">${e}</label>
          <span>${String(i??"")}</span>
        </div>
      `;let o=E.get(t.uiPlugin),l=o?.inputTagName?this._renderPluginControl(t,i,o.inputTagName):St(t,i,f=>this._onFieldChange(t.id,f),this._m);return n`
      <div class="wiki-field str-field">
        <label
          class="str-label ${t.required?"str-required":""}"
          for=${k(o?.inputTagName?void 0:`field-${t.id}`)}>
          ${e}
        </label>
        ${s} ${l}
      </div>
    `}_renderPluginControl(t,i,e){let a=b(e);return y`<${a}
      id=${`field-${t.id}`}
      .value=${i}
      .field=${t}
      .manifest=${this.manifest}
      @str-value-changed=${s=>this._onFieldChange(t.id,s.detail.value)}
    ></${a}>`}};c([u({type:String,attribute:"entity-id"})],p.prototype,"entityId",void 0);c([u({type:Object})],p.prototype,"manifest",void 0);c([u({attribute:!1})],p.prototype,"resolver",void 0);c([u({type:Array})],p.prototype,"relays",void 0);c([u({type:Boolean,attribute:"auto-publish"})],p.prototype,"autoPublish",void 0);c([u({attribute:!1})],p.prototype,"baseEvent",void 0);c([u({attribute:!1})],p.prototype,"messages",void 0);c([u({type:String,attribute:"manifest-ref"})],p.prototype,"manifestRef",void 0);c([u({attribute:!1})],p.prototype,"prefill",void 0);c([u({attribute:!1})],p.prototype,"additions",void 0);c([g()],p.prototype,"_loading",void 0);c([g()],p.prototype,"_publishing",void 0);c([g()],p.prototype,"_signing",void 0);c([g()],p.prototype,"_error",void 0);c([g()],p.prototype,"_formData",void 0);c([g()],p.prototype,"_baseEvent",void 0);c([g()],p.prototype,"_published",void 0);c([g()],p.prototype,"_qualifier",void 0);c([g()],p.prototype,"_dTagStatus",void 0);p=c([F("str-wiki-composer")],p);Z({kinds:[v],tagName:"str-wiki-view"});export{V as a,m as b,K as c,p as d};
//# sourceMappingURL=chunk-IHEASVQM.js.map
