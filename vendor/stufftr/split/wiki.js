import{a as C,d as Ie}from"./chunks/chunk-CKHEEGPG.js";import{a as Pe}from"./chunks/chunk-ET3ARX7I.js";import{b as $e,c as M,d as h,e as W,f as Y,g as D,h as N,i as H,j as J,k as Q,l as X}from"./chunks/chunk-E2ZGUZKF.js";import{a as ge,f as be,j as xe,k as we,m as Ee}from"./chunks/chunk-WJLBEB4I.js";import{f as ye,t as _e,u as ve,z as ke}from"./chunks/chunk-E4WLLHXY.js";import"./chunks/chunk-IHEASVQM.js";import{a as Je,b as O}from"./chunks/chunk-5GPKZPBX.js";import{A as m,B as tt,C as it,D as rt,E as st,G as nt,H as at,I as ot,J as lt,a as he,b as p,c as B,d as He,e as Qe,f as Xe,k as Ze,o as L,p as et,q as ue,y,z as _}from"./chunks/chunk-W6NUPDG2.js";import"./chunks/chunk-UOLH35XY.js";import"./chunks/chunk-DLB7RWLG.js";import"./chunks/chunk-VGOMVBEW.js";import"./chunks/chunk-BRMEKV3O.js";import"./chunks/chunk-S247YOGP.js";import"./chunks/chunk-X6EMPFOP.js";import"./chunks/chunk-4Z2NAEWO.js";import"./chunks/chunk-OXT47MGH.js";import{a as Te}from"./chunks/chunk-IPIR7V4S.js";import{b as z,c as me}from"./chunks/chunk-EMZWKKXD.js";import"./chunks/chunk-C4QAO7CR.js";import"./chunks/chunk-VIQ7L2FZ.js";import"./chunks/chunk-PCTGBOBB.js";import"./chunks/chunk-FRCOT7PS.js";import"./chunks/chunk-MZMVIZKL.js";import"./chunks/chunk-FB4YXUDO.js";import"./chunks/chunk-D5ZH46QQ.js";import"./chunks/chunk-6FFPCOS2.js";import"./chunks/chunk-VRZDX2EP.js";import"./chunks/chunk-7QASVQ6V.js";import"./chunks/chunk-AINQYMKR.js";import"./chunks/chunk-U6DK3HJM.js";import"./chunks/chunk-YLHW7OCO.js";import{b as Ye}from"./chunks/chunk-QXYBH7YO.js";import{a as ze,b as Be}from"./chunks/chunk-36RCAI7N.js";import{a as G}from"./chunks/chunk-HKC2O3SH.js";import"./chunks/chunk-UFC5DSPF.js";import"./chunks/chunk-TZTVR7MY.js";import"./chunks/chunk-DU374IZA.js";import"./chunks/chunk-FUW42VKJ.js";import"./chunks/chunk-JO2CE4XL.js";import"./chunks/chunk-VARFDIAG.js";import"./chunks/chunk-EQYRRVV4.js";import"./chunks/chunk-OMVOEDAQ.js";import"./chunks/chunk-RHOZB4ER.js";import"./chunks/chunk-32VBOCWE.js";import"./chunks/chunk-S64VV5MA.js";import{L as $,N as I,a as E,b as l,f as c,h as T,i as d,j as g}from"./chunks/chunk-RAW67ZOH.js";import{B as w,ta as fe}from"./chunks/chunk-UM4QNRHE.js";import"./chunks/chunk-KVMUXFPB.js";var Se;function Le(i){Se=i}var Z=(i,e)=>Se?.(i,e);var Me=i=>!!i.unlinked&&!i.displayName,K=i=>i.some(Me)&&i.some(e=>!e.unlinked&&!e.displayName),ct=(i,e)=>e.filter(t=>t.pubkey===i.resolvedPubkey&&t.tags.some(r=>r[0]==="d"&&r[1]===i.dTag)).sort((t,r)=>r.created_at-t.created_at)[0],U=(i,e)=>{let t=i.find(Me);if(!t)return i;let r=new Set(t.externalIds),n=!1,s=i.flatMap(o=>{if(o===t)return[];let a=o.unlinked?void 0:ct(o,e);if(!a)return[o];let k=M(a),R=k.externalIds.filter(b=>r.has(b));for(let b of R)r.delete(b);return n=!0,[{...o,displayName:o.displayName??k.displayName,externalIds:[...new Set([...o.externalIds,...R])]}]});return n?r.size?[...s,{...t,externalIds:[...r]}]:s:i};async function q(i,e=m){if(!K(i))return i;let t=[...new Set(i.filter(n=>!n.unlinked).map(n=>n.dTag))],r=await w([{kinds:[_],"#d":t}],e).catch(()=>[]);return U(i,r)}var ee=i=>{let e=h(i).filter(t=>!t.unlinked&&t.dTag);return e.filter((t,r)=>e.findIndex(n=>n.dTag===t.dTag)===r)};async function te(i,e){let t=ee(i).map(s=>s.dTag),r=[...new Set(h(i).filter(s=>s.unlinked).flatMap(s=>s.externalIds??[]))],n=[...t.length?[{kinds:[_],"#d":t}]:[],...r.length?[{kinds:[_],"#i":r}]:[]];return n.length?await w(n,e).catch(()=>[]):[]}var ie=i=>{let e=new Map;for(let t of[...i].sort((r,n)=>r.created_at-n.created_at)){let r=t.tags.find(s=>s[0]==="d")?.[1],n=t.tags.find(s=>s[0]==="title")?.[1];r&&n&&e.set(r,n)}return e};var Ae=i=>i.tags.find(e=>e[0]==="d")?.[1]??"",De=(i,e)=>e.filter(t=>t.tags.some(r=>r[0]==="i"&&i.includes(r[1]??""))).sort((t,r)=>r.created_at-t.created_at)[0],Ne=(i,e)=>({dTag:Ae(i),resolvedPubkey:i.pubkey,externalIds:e.externalIds,...e.displayName?{displayName:e.displayName}:{}}),dt=(i,e)=>i.flatMap(t=>{if(!t.unlinked)return[t];if(t.displayName){let s=De(t.externalIds,e);return[s?Ne(s,t):t]}let r=t.externalIds.map(s=>De([s],e)),n=t.externalIds.filter((s,o)=>!r[o]);return[...r.flatMap((s,o)=>s?[Ne(s,{...t,displayName:"",externalIds:[t.externalIds[o]??""]})]:[]),...n.length?[{...t,externalIds:n}]:[]]}),pt=i=>/^https?:\/\/\S+$/.test(i),re=(i,e=[],t)=>{let r=t?e.filter(a=>D(Ae(a),t)):e,n=dt(U(h(i),e),r),s=n.filter(a=>a.unlinked),o=a=>(a.externalIds??[]).filter(pt);return{linked:ee(n),named:s.flatMap(a=>a.displayName?[{name:a.displayName,links:o(a)}]:[]),links:[...new Set(s.filter(a=>!a.displayName).flatMap(o))]}};var A={searchPlaceholder:"Search entities\u2026",searchLabel:"Search for an entity",searching:"Searching\u2026",noResults:i=>`No entities found for "${i}"`,alreadyExists:i=>`"${i}" already exists (above).`,create:i=>`+ Create "${i}"`,createAnother:i=>`+ Create another "${i}"`,distinctSlug:"with a distinct slug",createDialogTitle:i=>`Create ${i??"entity"}`,addWithPost:"Add: published with the post",versions:i=>`${i} version${i===1?"":"s"}`,preview:"Preview",previewLabel:i=>`Preview ${i}`,remove:"Remove",close:"Close",noPage:"no page yet",createPage:"Create page",createOnPublish:i=>`Also create the page of ${i}`,nameOnly:"Only a name, no links: tick it if you are sure who it is",foundBy:i=>i==="link"?"found by its links: check it":"found by its name: check it",itsThem:"It's them",notThem:"Not them",checkFound:i=>`Check that the page found for ${i} is theirs (\u{1F441} next to it)`},se={openPage:"Open page"};var P=function(i,e,t,r){var n=arguments.length,s=n<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(i,e,t,r);else for(var a=i.length-1;a>=0;a--)(o=i[a])&&(s=(n<3?o(s):n>3?o(e,t,s):o(e,t))||s);return n>3&&s&&Object.defineProperty(e,t,s),s},ft=i=>i.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,""),Fe=i=>i.map(e=>l`<a href=${e} target="_blank" rel="noopener noreferrer">${ft(e)}</a>`),v=class extends I{constructor(){super(...arguments),this.hideLabel=!1,this.messages={},this._pages=[]}static{this.styles=[...$,E`
    :host { display: block; margin: 0.5rem 0; font-size: var(--str-text-md); }
    .label { color: var(--str-color-on-surface-variant); margin-bottom: 0.25rem; }
    details, .named, .links { margin: 0.25rem 0; }
    summary { cursor: pointer; font-weight: 500; }
    .named { font-weight: 500; }
    .named a, .links a, .open { font-weight: 400; color: var(--str-color-primary); margin-left: 0.375rem; }

  `]}get _config(){return this.field?.metadata??{}}updated(e){if(!e.has("value"))return;let t=this.value;te(t,this._config.relays??m).then(r=>{this.value===t&&(this._pages=r)})}_open(e,t){let r=e.target;if(!r.open||r.querySelector("str-wiki-view"))return;let n=document.createElement("str-wiki-view");n.entityId=t.dTag,n.manifest=p(this._config.entityManifest),this._config.relays&&(n.relays=this._config.relays),r.appendChild(n)}_pageLink(e,t){let r=Z(e,t);if(!r)return c;let n={...se,...this.messages};return l`<a class="open" part="link" href=${r} @click=${s=>s.stopPropagation()}
      >${n.openPage}</a
    >`}render(){let e=p(this._config.entityManifest),t=e?y(e):void 0,{linked:r,named:n,links:s}=re(this.value,this._pages,t);if(!r.length&&!n.length&&!s.length)return c;let o=ie(this._pages);return l`
      ${this.field&&!this.hideLabel?l`<div class="label">${fe(this.field)}</div>`:c}
      ${r.map(a=>l`
          <details @toggle=${k=>this._open(k,a)}>
            <summary>
              ${o.get(a.dTag)??a.displayName??a.dTag}
              ${this._pageLink(a,e)}
            </summary>
          </details>
        `)}
      ${n.map(a=>l`<div class="named">${a.name}${Fe(a.links)}</div>`)}
      ${s.length?l`<div class="links">${Fe(s)}</div>`:c}
    `}};P([d({attribute:!1})],v.prototype,"value",void 0);P([d({attribute:!1})],v.prototype,"field",void 0);P([d({type:Boolean,attribute:"hide-label"})],v.prototype,"hideLabel",void 0);P([d({type:Object,attribute:!1})],v.prototype,"messages",void 0);P([g()],v.prototype,"_pages",void 0);v=P([T("str-wiki-entity-view")],v);var S=i=>!!i.match,ne=i=>{let{match:e,...t}=i;return t},ae=i=>i.match?.instead??i;var V=function(i,e,t,r){var n=arguments.length,s=n<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(i,e,t,r);else for(var a=i.length-1;a>=0;a--)(o=i[a])&&(s=(n<3?o(s):n>3?o(e,t,s):o(e,t))||s);return n>3&&s&&Object.defineProperty(e,t,s),s},F=class extends I{constructor(){super(...arguments),this.value=null,this.field=null}static{this.styles=[...$,E`
    :host { display: block; margin: 0.75rem 0; font-size: var(--str-text-md); }
    .pages {
      gap: 0;
    }
    label { display: flex; align-items: center; gap: 0.4rem; font-weight: 500; }
    .hint { margin: 0.15rem 0 0.5rem 1.4rem; color: var(--str-color-on-surface-variant); }
    .check { margin-bottom: 0.4rem; color: var(--str-color-warning); }

  `]}_toggle(e,t){let r=s=>s===e?{...s,createPage:t}:s,n=Array.isArray(this.value)?this.value.map(r):r(e);this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:n},bubbles:!0,composed:!0}))}render(){let e={...A,...this.messages},t=h(this.value),r=t.filter(s=>s.unlinked&&s.displayName),n=t.filter(S);return!r.length&&!n.length?c:l`<div class="pages str-card" part="card">
      ${n.map(s=>l`<div class="check">${e.checkFound(s.displayName??s.dTag)}</div>`)}
      ${r.map(s=>l`<label>
            <input
              type="checkbox"
              .checked=${C(s)}
              @change=${o=>this._toggle(s,o.target.checked)}
            />
            ${e.createOnPublish(s.displayName??"")}
          </label>
          ${s.externalIds.length?c:l`<div class="hint">${e.nameOnly}</div>`}`)}
    </div>`}};V([d({attribute:!1})],F.prototype,"value",void 0);V([d({attribute:!1})],F.prototype,"field",void 0);V([d({attribute:!1})],F.prototype,"messages",void 0);F=V([T("str-wiki-entity-publish")],F);var mt=["str-value-changed","str-wiki-field-change","str-wiki-submit","str-wiki-published","str-wiki-error","wiki-entity-create"],Re=new WeakSet,ht=i=>{if(!(!i||Re.has(i))){Re.add(i);for(let e of mt)i.addEventListener(e,t=>t.stopPropagation())}},Oe=({title:i,body:e,closeLabel:t,onClose:r})=>l`
  <str-dialog
    open
    backdrop-close
    exportparts="dialog, header, button"
    heading=${i}
    .messages=${{close:t}}
    @close=${r}
    ${Te(ht)}
  >
    ${e}
  </str-dialog>
`;var oe=(i,e,t)=>{let r=Y(i),n=r?e.formData[r]:void 0,s=e.event.tags.find(a=>a[0]==="title")?.[1],o=e.event.tags.filter(a=>a[0]==="i"&&a[1]).map(a=>a[1]);return{dTag:"",resolvedPubkey:"",externalIds:[...new Set([...o,...t?.externalIds??[]])],displayName:typeof n=="string"&&n.trim()||s||t?.displayName,unlinked:!0,prefill:{...e.formData},createPage:!0}},le=(i,e,t)=>t&&i.includes(t)?i.map(r=>r===t?e:r):[...i,e];var Ce=i=>!i.unlinked||!!i.displayName,We=(i,{messages:e,onRemove:t,onCreate:r,preview:n})=>l`
  <div
    class="selected ${i.unlinked?"unlinked":""} ${S(i)?"unconfirmed":""}"
  >
    <span class="selected-name">${i.displayName??i.dTag}</span>
    ${i.unlinked?l`<span class="selected-slug">${e.noPage}</span>
            <button type="button" class="chip-create str-button str-text str-small" part="button" @click=${r}>${e.createPage}</button>`:l`<span class="selected-slug"
              >${i.match?e.foundBy(i.match.by):i.dTag}</span
            >${n(i.dTag)}`}
    <button type="button" class="clear-btn str-icon-button" part="button" @click=${t} aria-label=${e.remove}>×</button>
  </div>
`,Ke=(i,{messages:e,onConfirm:t,onReject:r})=>i&&S(i)?l`<div class="match-actions str-toolbar" part="actions">
        <button type="button" class="match-confirm str-button str-filled str-small" part="button primary" @click=${t}>${e.itsThem}</button>
        <button type="button" class="match-reject str-button str-small" part="button" @click=${r}>${e.notThem}</button>
      </div>`:c;async function Ue(i){let{fetchFn:e,query:t,baseFilter:r,fallbackFilter:n,nip50Limit:s=30,fallbackLimit:o=20,relays:a,getId:k=x=>x.id}=i,R={...r,search:t,limit:s},b=[e(R,a).catch(()=>[])];if(n){let x={...r,...n,limit:o};b.push(e(x,a).catch(()=>[]))}let Ge=await Promise.all(b),ce=new Set,de=[];for(let x of Ge.flat()){let pe=k(x);ce.has(pe)||(ce.add(pe),de.push(x))}return de}async function j(i,e={}){let t=e.entityManifest?y(e.entityManifest):{prefix:"",suffix:""},n=(await Ue({fetchFn:w,query:i,baseFilter:{kinds:[_]},fallbackFilter:{"#d":[N(i,t)]},nip50Limit:30,fallbackLimit:20,relays:e.relays??m,getId:s=>s.id})).filter(s=>X(s.tags,i)&&D(s.tags.find(o=>o[0]==="d")?.[1]??"",t));return[...ue(n).values()].flatMap(s=>{let o=L(s);return o?[{event:o,versions:s.length}]:[]})}var qe=E`
  :host {
    display: block;
    font-family: inherit;
  }

  /* ── Selected chip ── */
  .selected {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.45rem 0.75rem;
    background: var(--str-color-secondary-container);
    border: 1px solid transparent;
    border-radius: var(--str-radius-sm);
    color: var(--str-color-on-secondary-container);
  }
  .selected-name {
    font-size: var(--str-text-md);
    font-weight: 500;
    flex: 1;
  }
  .selected-slug {
    font-size: var(--str-text-xs);
    opacity: 0.8;
    font-family: var(--str-font-family-mono);
  }
  .selected.unlinked {
    background: none;
    border-style: dashed;
  }
  .selected.unlinked .selected-slug { font-family: inherit; font-style: italic; }
  .selected.unconfirmed { border-style: dashed; border-color: var(--str-color-warning); }
  .selected.unconfirmed .selected-slug { font-family: inherit; color: var(--str-color-warning); }
  .match-actions { margin-top: var(--str-space-4); }

  /* ── Picker wrapper ── */
  .picker { position: relative; }

  /* ── Dropdown ── */
  .dropdown {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    z-index: 100;
    padding: 0;
    overflow: hidden;
  }

  .result-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.625rem 0.875rem;
    cursor: pointer;
    border-bottom: 1px solid var(--str-color-outline-variant);
    transition: background 0.1s;
    outline: none;
  }
  .result-item:last-of-type { border-bottom: none; }
  .result-item:hover,
  .result-item:focus {
    background: color-mix(in srgb, var(--str-color-primary) 8%, transparent);
  }
  .result-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }
  .result-line {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    min-width: 0;
  }
  .result-title {
    font-size: var(--str-text-md);
    font-weight: 500;
    color: var(--str-color-on-surface);
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .result-meta,
  .result-slug {
    flex-shrink: 0;
    font-size: var(--str-text-xs);
    color: var(--str-color-on-surface-variant);
  }
  .result-slug {
    font-family: var(--str-font-family-mono);
  }
  .result-snippet {
    min-width: 0;
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .status-row {
    padding: 0.625rem 0.875rem;
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }

  .create-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    padding: 0.625rem 0.875rem;
    background: none;
    border: none;
    border-top: 1px solid var(--str-color-outline-variant);
    cursor: pointer;
    font-size: var(--str-text-md);
    font-weight: 500;
    color: var(--str-color-primary);
    text-align: left;
    transition: background 0.1s;
  }
  .create-dtag {
    margin-left: auto;
    font-family: var(--str-font-family-mono);
    font-size: var(--str-text-sm);
    font-weight: 400;
    color: var(--str-color-on-surface-variant);
  }
  .create-btn:hover {
    background: color-mix(in srgb, var(--str-color-primary) 8%, transparent);
  }
`;var u=function(i,e,t,r){var n=arguments.length,s=n<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(i,e,t,r);else for(var a=i.length-1;a>=0;a--)(o=i[a])&&(s=(n<3?o(s):n>3?o(e,t,s):o(e,t))||s);return n>3&&s&&Object.defineProperty(e,t,s),s},f=class extends I{constructor(){super(...arguments),this._query="",this._results=[],this._searching=!1,this._searchId=0}static{this.styles=[...$,qe]}get _m(){return{...A,...this.messages}}get _config(){return this.field?.metadata??{}}get _picked(){return h(this.value)}_emit(e){this.value=e,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}get _minLen(){return this._config.minSearchLength??2}get _affixes(){let e=p(this._config.entityManifest);return e?y(e):{prefix:"",suffix:""}}get _relays(){return this._config.relays??m}_onInput(e){if(this._query=e.target.value,clearTimeout(this._debounceTimer),this._query.length<this._minLen){this._searchId++,this._searching=!1,this._results=[];return}this._searching=!0,this._debounceTimer=setTimeout(()=>{this._search()},300)}willUpdate(e){e.has("value")&&this._splitLinks()}async _splitLinks(){let e=this.value;if(!Array.isArray(e)||!K(e))return;let t=await q(e,this._relays);this.value===e&&t!==e&&this._emit(t)}updated(e){if(!e.has("field"))return;let t=this._config.entityManifest;t&&!p(t)&&B(t).then(r=>r&&this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._debounceTimer),this._searchId++}async _search(){let e=++this._searchId;this._searching=!0;try{let t=await j(this._query,{entityManifest:p(this._config.entityManifest),relays:this._relays});if(e!==this._searchId)return;this._results=t}catch{if(e!==this._searchId)return;this._results=[]}finally{e===this._searchId&&(this._searching=!1)}}_onSelect(e){let t=L([e]);if(!t)return;let r=this._creating?.replaces,n=M(t),s=r?{...n,externalIds:[...new Set([...n.externalIds,...r.externalIds])]}:n;if(this._results=[],this._query="",!this._config.multiple){this._emit(s);return}let o=this._picked.filter(a=>a!==r&&(a.unlinked||a.dTag!==s.dTag));this._emit([...o,s])}_remove(e){if(!this._config.multiple){this._emit(void 0);return}let t=this._picked.filter(r=>r!==e);this._emit(t.length>0?t:void 0)}_createFor(e){let t=p(this._config.entityManifest);t&&(this._creating={manifest:t,prefill:e.prefill??W(t,e.displayName??""),creatorTag:O(t)?.tagName,replaces:e})}_renderPicked(e){return We(e,{messages:this._m,onRemove:()=>this._remove(e),onCreate:()=>this._createFor(e),preview:t=>this._previewButton(t)})}_onCreateRequest(){if(!this.dispatchEvent(new CustomEvent("wiki-entity-create",{detail:{query:this._query,entityManifest:this._config.entityManifest},bubbles:!0,composed:!0,cancelable:!0})))return;let t=p(this._config.entityManifest);t&&(this._creating={manifest:t,prefill:W(t,this._query),creatorTag:O(t)?.tagName})}_createDTagHint(){let e=this._affixes;return!e.prefix&&!e.suffix?c:l`<span class="create-dtag">${N(this._query,e)}</span>`}_renderCreateOption(){let{dTag:e,exists:t}=H(this._query,this._results.map(n=>n.event.tags.find(s=>s[0]==="d")?.[1]??""),this._affixes),r=this._m;return l`
      ${this._results.length===0?l`<div class="status-row">${r.noResults(this._query)}</div>`:c}
      ${t?l`<div class="status-row">${r.alreadyExists(e)}</div>`:c}
      <button class="create-btn" type="button" @click=${this._onCreateRequest}>
        ${t?r.createAnother(this._query):r.create(this._query)}
        ${t?l`<span class="create-dtag">${r.distinctSlug}</span>`:this._createDTagHint()}
      </button>
    `}_onEntityCreated(e){let{dTag:t,pubkey:r,displayName:n}=e.detail,s=[["d",t],...n?[["title",n]]:[]];this._onSelect({kind:30818,pubkey:r,tags:s,content:"",created_at:0,id:"",sig:""}),this._creating=void 0}_onPageFilled(e){let t=this._creating;if(!t)return;let r=oe(t.manifest,e.detail,t.replaces);this._emit(this._config.multiple?le(this._picked,r,t.replaces):r),this._creating=void 0}_renderModal(e,t,r){return Oe({title:e,body:t,closeLabel:this._m.close,onClose:r})}_renderCreateDialog(){let e=this._creating;return e?this._renderModal(this._m.createDialogTitle(e.manifest.metadata?.name),e.creatorTag?me`<${z(e.creatorTag)}
            .manifest=${e.manifest}
            .query=${this._query}
            .relays=${this._relays}
            @wiki-entity-created=${t=>this._onEntityCreated(t)}
          ></${z(e.creatorTag)}>`:l`
        <str-wiki-composer
          .manifest=${e.manifest}
          .prefill=${e.prefill}
          .relays=${this._relays}
          .messages=${{publish:this._m.addWithPost}}
          @str-wiki-submit=${t=>this._onPageFilled(t)}
        ></str-wiki-composer>
      `,()=>{this._creating=void 0}):c}_renderPreview(){let e=this._previewDTag;if(!e)return c;let t=p(this._config.entityManifest),r=this._picked.find(n=>!n.unlinked&&n.dTag===e);return this._renderModal(e,l`
        <str-wiki-view
          .manifest=${t}
          .entityId=${e}
          .relays=${this._relays}
        ></str-wiki-view>
        ${Ke(r,{messages:this._m,onConfirm:()=>r&&this._settleMatch(r,ne(r)),onReject:()=>r&&this._settleMatch(r,ae(r))})}
      `,()=>{this._previewDTag=void 0})}_settleMatch(e,t){this._previewDTag=void 0,this._emit(this._config.multiple?this._picked.map(r=>r===e?t:r):t)}_previewButton(e){let t=r=>{r.stopPropagation(),this._previewDTag=e};return l`
      <button
        type="button"
        class="preview-btn str-icon-button" part="button"
        title=${this._m.preview}
        aria-label=${this._m.previewLabel(e)}
        @click=${t}
        @keydown=${r=>r.stopPropagation()}
      >👁</button>
    `}_renderResult({event:e,versions:t}){let r=e.tags.find(a=>a[0]==="d")?.[1]??"",n=e.tags.find(a=>a[0]==="title")?.[1]??r,s=J(e.tags,e.content),o=()=>this._onSelect(e);return l`
      <div
        role="option"
        class="result-item"
        @click=${o}
        @keydown=${a=>{(a.key===" "||a.key==="Enter")&&(a.preventDefault(),o())}}
        tabindex="0"
      >
        <div class="result-main">
          <div class="result-line">
            <span class="result-title">${n}</span>
            <span class="result-meta">
              ${new Date(e.created_at*1e3).toLocaleDateString()} ·
              ${this._m.versions(t)}
            </span>
          </div>
          <div class="result-line">
            <span class="result-slug">${r}</span>
            ${s?l`<span class="result-snippet">${s}</span>`:c}
          </div>
        </div>
        ${this._previewButton(r)}
      </div>
    `}render(){let e=this._picked;if(e.length>0&&!this._config.multiple)return l`<div class="picked">${this._renderPicked(e[0])}</div>
        ${this._renderPreview()}`;let t=this._searching||this._results.length>0||this._query.length>=this._minLen&&!this._searching;return l`
      <div class="picker">
        ${e.filter(Ce).map(r=>this._renderPicked(r))}
        <input
          class="str-input" part="input"
          type="search"
          placeholder=${this._m.searchPlaceholder}
          .value=${this._query}
          @input=${this._onInput}
          aria-label=${this._m.searchLabel}
          autocomplete="off"
        />
        ${t?l`
              <div class="dropdown str-menu" part="menu" role="listbox">
                ${this._searching?l`<div class="status-row">${this._m.searching}</div>`:c}
                ${this._results.map(r=>this._renderResult(r))}
                ${!this._searching&&this._query.length>=this._minLen?this._renderCreateOption():c}
              </div>
            `:c}
        ${this._renderCreateDialog()}
        ${this._renderPreview()}
      </div>
    `}};u([d({attribute:!1})],f.prototype,"value",void 0);u([d({attribute:!1})],f.prototype,"field",void 0);u([d({attribute:!1})],f.prototype,"messages",void 0);u([g()],f.prototype,"_query",void 0);u([g()],f.prototype,"_results",void 0);u([g()],f.prototype,"_previewDTag",void 0);u([g()],f.prototype,"_searching",void 0);u([g()],f.prototype,"_creating",void 0);f=u([T("wiki-entity-picker")],f);var Ve={inputTagName:"wiki-entity-picker",viewTagName:"str-wiki-entity-view",publishSummaryTagName:"str-wiki-entity-publish"},je=G.get("wiki-entity-picker");je?Object.assign(je,Ve):G.register({...Q,...Ve});export{m as DEFAULT_WIKI_RELAYS,tt as STANDARD_WIKI_MANIFEST,_ as WIKI_KIND,nt as buildWikiATag,lt as checkEntityDTag,et as collectEntityATags,ye as configureVenuePlugin,Ie as createEntityPage,C as createsPage,L as defaultResolver,O as entityCreatorFor,$e as entityJsonSchema,Xe as entityLinks,y as entityTypeAffixes,Be as eventActionsFor,Qe as externalIdLink,at as extractExternalIds,ot as fetchEntityVersions,_e as fetchOsmElement,ve as findVenueEntity,p as getEntityManifest,Ee as googlePlaceIdForVenue,we as lookUpShortLink,Ze as manifestLinks,it as manifestToWikiEvent,Ye as normalizeDTag,He as pageLinkValue,ge as parseGoogleMapsUrl,Je as registerEntityCreator,he as registerEntityManifest,ze as registerEventAction,Pe as resolveEntities,B as resolveEntityManifest,j as searchEntities,xe as searchGooglePlaces,be as searchNominatim,Le as setEntityPageHref,ke as syncVenueEntity,rt as unmappedTableRows,st as wikiEventToManifestData,q as withPageLinks};
//# sourceMappingURL=wiki.js.map
