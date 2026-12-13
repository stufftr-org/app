import"./chunk-56A6CQZJ.js";import{a as M,b as B,c as le,d as O,e as ue,f as V,g as he,h as L,i as x,k as ce,l as de,m as pe,n as ge,o as me,p as fe,q as ve,r as _e}from"./chunk-WJLBEB4I.js";import{a as J,b as X,f as Te,h as Z,i as ee,j as te,k as ie,l as se,m as T,n as re,p as oe,q as C,r as ne,v as ae}from"./chunk-E4WLLHXY.js";import"./chunk-IHEASVQM.js";import{a as z}from"./chunk-5GPKZPBX.js";import{A as H,I as Y,b as E,c as P,o as K,y as Q}from"./chunk-W6NUPDG2.js";import"./chunk-DLB7RWLG.js";import"./chunk-VGOMVBEW.js";import"./chunk-BRMEKV3O.js";import"./chunk-S247YOGP.js";import"./chunk-X6EMPFOP.js";import"./chunk-4Z2NAEWO.js";import"./chunk-OXT47MGH.js";import{b as D,c as j}from"./chunk-EMZWKKXD.js";import{g as F}from"./chunk-C4QAO7CR.js";import"./chunk-VIQ7L2FZ.js";import"./chunk-PCTGBOBB.js";import"./chunk-FRCOT7PS.js";import"./chunk-MZMVIZKL.js";import"./chunk-FB4YXUDO.js";import"./chunk-D5ZH46QQ.js";import"./chunk-6FFPCOS2.js";import"./chunk-VRZDX2EP.js";import"./chunk-7QASVQ6V.js";import"./chunk-AINQYMKR.js";import"./chunk-U6DK3HJM.js";import"./chunk-YLHW7OCO.js";import{b as q}from"./chunk-QXYBH7YO.js";import{b as W}from"./chunk-36RCAI7N.js";import{a as A}from"./chunk-HKC2O3SH.js";import"./chunk-TZTVR7MY.js";import"./chunk-DU374IZA.js";import"./chunk-FUW42VKJ.js";import"./chunk-JO2CE4XL.js";import"./chunk-VARFDIAG.js";import"./chunk-EQYRRVV4.js";import"./chunk-OMVOEDAQ.js";import"./chunk-RHOZB4ER.js";import"./chunk-32VBOCWE.js";import"./chunk-S64VV5MA.js";import{L as m,N as f,a as k,b as n,f as a,h as g,i as c,j as h}from"./chunk-RAW67ZOH.js";import"./chunk-UM4QNRHE.js";import"./chunk-KVMUXFPB.js";var I=s=>!!s&&typeof s=="object"&&!Array.isArray(s)&&!!s.wikiEntity&&!s.geohash;function Oe(s,e){let t=x.resolveFromTags?.(s.tags,e);if(!t)return;let i=s.tags.find(o=>o[0]==="title")?.[1],r=s.tags.find(o=>o[0]==="d")?.[1]??"";return{...t,name:i??t.name,wikiEntity:{pubkey:s.pubkey,dTag:r}}}async function R(s,e,t=H){let i=s.wikiEntity;if(!i)return s;let r=await Y(i.dTag,t).catch(()=>[]),o=r.find(u=>u.pubkey===i.pubkey)??K(r),l=o?Oe(o,e):void 0;return l?{...s,...l,wikiEntity:i}:s}var ye=(s,e)=>{let t=i=>{let r=new FormData(i).get("name");typeof r=="string"&&r.trim()&&e(r.trim())};return n`<form
    class="search-row short-name"
    @submit=${i=>{i.preventDefault(),t(i.target)}}
  >
    <input
      class="search-input str-input"
      part="input"
      name="name"
      placeholder=${s.googleShortNamePlaceholder}
      aria-label=${s.googleShortNamePlaceholder}
    />
    <button class="str-button" part="button" type="submit">${s.googleShortFind}</button>
  </form>`},ke=(s,e,t)=>s.length?n`<div class="results" role="listbox" aria-label=${e.googleShortPick}>
        ${s.map(i=>n`<div
            class="result-item"
            role="option"
            tabindex="0"
            @click=${()=>t(i)}
            @keydown=${r=>{r.key==="Enter"&&t(i)}}
          >
            ${i.name??i.id}
            ${i.address?n`<div class="result-type">${i.address}</div>`:a}
          </div>`)}
      </div>`:a;var be=(s,e,t,i)=>n`<div class="results">
    ${s.map(r=>n`
        <div class="result-item" @click=${()=>i(r)}>
          ${r.display_name}
          <div class="result-type">
            ${e.length>1?`${t.levelLabel[X(r)]} \xB7 `:""}${r.class}/${r.type} ·
            ${r.osm_type}:${r.osm_id}
          </div>
        </div>
      `)}
  </div>`,we=(s,e,t)=>n`
  <div class="venue-card">
    ${s.name?n`<div class="venue-name">📍 ${s.name}</div>`:a}
    <div class="venue-meta">
      ${s.osmType&&s.osmId?n`<a href="${O(s.osmType,s.osmId)}" target="_blank" rel="noopener">
              OSM ${s.osmType}:${s.osmId} ↗
            </a>`:a}
    </div>
    <button class="str-button str-text str-small str-danger" part="button" @click=${t}>
      ${e.clearVenue}
    </button>
  </div>
`;var S=k`
  :host {
    display: block;
  }

  .container {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  /* Venue search */
  .search-row {
    display: flex;
    gap: 0.5rem;
  }

  .search-input {
    flex: 1;
  }

  /* Results */
  .results {
    border: 1px solid var(--str-color-outline-variant);
    border-radius: var(--str-radius-sm);
    max-height: 200px;
    overflow-y: auto;
    background: var(--str-color-surface-container-lowest);
    box-shadow: 0 4px 6px -1px color-mix(in srgb, var(--str-color-shadow) 10%, transparent);
  }

  .result-item {
    padding: 0.5rem 0.75rem;
    cursor: pointer;
    font-size: var(--str-text-sm);
    border-bottom: 1px solid var(--str-color-outline-variant);
    line-height: 1.4;
  }

  .result-item:last-child {
    border-bottom: none;
  }

  .result-item:hover {
    background: var(--str-color-primary-container);
  }

  .result-type {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }

  /* Venue card */
  .venue-card {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.625rem 0.75rem;
    background: var(--str-color-surface-container-low);
    border: 1px solid var(--str-color-outline-variant);
    border-radius: var(--str-radius-md);
  }

  .venue-name {
    font-weight: 600;
    font-size: var(--str-text-md);
    color: var(--str-color-success);
  }

  .venue-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }

  .venue-meta a {
    color: var(--str-color-primary);
    text-decoration: none;
  }

  .venue-meta a:hover {
    text-decoration: underline;
  }

  .loading {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
    padding: 0.25rem 0;
  }

`;var $e={syncLabel:"Also create/update the venue's wiki page",checking:"Checking the wiki page\u2026",willCreate:"No wiki page yet: it will be created from OpenStreetMap.",upToDate:s=>`Wiki page "${s}" is up to date and will be linked.`,willUpdate:s=>`OpenStreetMap changed: wiki page "${s}" will be updated.`,checkFailed:"Couldn't check the wiki page; it will be checked again when publishing.",osmAttribution:"\xA9 OpenStreetMap contributors",slugLabel:"Wiki page slug (permanent):",slugChecking:"checking\u2026",slugFree:"\u2713 free",slugTaken:"\u2717 used by another venue: change it, e.g. add a detail",slugUnknown:"? couldn't verify (a relay didn't answer)",googleLinkLabel:"Google Maps link (optional):",googleLinkPlaceholder:"https://www.google.com/maps/place/\u2026",googleLinkInvalid:"Not a Google Maps link to a place: open the place on Google Maps and copy the address bar's link.",googleShortLink:"Short links can only be opened by Google: open it, then paste the full link from the address bar (or add a Google key in the app to look them up).",googleShortLooking:"Looking it up on Google\u2026"},Se={viewOnOsm:"View on OSM \u2197",googleMaps:"Google Maps \u2197",wikiPage:"Venue wiki page",wikiPageLooking:"Looking for its page\u2026",wikiPageNone:"No wiki page for this place yet",googleCard:"On Google Maps"},U={searchPlaceholder:s=>s.length===1&&s[0]==="place"?"Search for a venue (OSM)\u2026":`Search for a ${s.map(e=>U.levelLabel[e]).join(", ")} (OSM)\u2026`,search:"\u{1F50D} Search",searching:"Searching\u2026",levelLabel:{country:"country",city:"city",place:"place"},googleShortLink:"Short links can only be opened by Google: open it, then paste the full link from the address bar (or add a Google key in the app to look them up).",googleShortName:"This link has no name with it: type the place's name to find it on Google.",googleShortNamePlaceholder:"Name of the place",googleShortFind:"Find",googleShortSearching:"Looking it up on Google\u2026",googleShortPick:"Which place is it?",googleShortNotFound:s=>`"${s}" wasn't found on Google: search for it by name, or click its spot on the map.`,googleNotOnOsm:s=>`${s?`"${s}" wasn't`:"This place wasn't"} found on OpenStreetMap around the link's spot: search for it by name (the Google link is kept), or click its spot on the map.`,googleNearby:s=>`Not found at the link's spot, but ${s?`"${s}"`:"places with its name"} nearby on OpenStreetMap: pick it if it's the same place, search by name, or click its spot on the map.`,googleLinkKept:"The Google Maps link goes with the place you pick (clear the search to drop it).",clearVenue:"Clear venue info"},Ee={intro:"Find the place on OpenStreetMap: its wiki page is created from it, or linked if it exists.",searchPlaceholder:"Search for a place (OSM)\u2026",search:"\u{1F50D} Search",searching:"Searching\u2026",noResults:"No places found",create:"Create / link the wiki page",creating:"Publishing\u2026",nothingLinked:'Nothing was linked: keep "Also create/update the wiki page" ticked'};var p=function(s,e,t,i){var r=arguments.length,o=r<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(o=(r<3?l(o):r>3?l(e,t,o):l(e,t))||o);return r>3&&o&&Object.defineProperty(e,t,o),o},d=class extends f{constructor(){super(...arguments),this.value=null,this.field=null,this.searchOnly=!1,this.searchQuery="",this.searchResults=[],this.isSearching=!1,this.showResults=!1,this.isResolving=!1,this.resolutionError=null,this._googlePlaces=[],this.searchTimeout=null,this.resolvedOsmId=null}static{this.styles=[...m,S]}get m(){return{...U,...this.messages}}get levels(){return J(this.config.levels)}get config(){return this.field?.metadata??{}}get precision(){return this.config.precision??6}async resolveVenueFromOsm(e,t){this.isResolving=!0,this.resolutionError=null;try{let i=await he(e,t);if(!i)throw new Error(`OSM ${e}:${t} not found`);return L(i,this.precision)}catch(i){let r=i instanceof Error?i.message:"Unknown error";return this.resolutionError=`Failed to resolve OSM data: ${r}`,console.error("OSM resolution failed:",i),null}finally{this.isResolving=!1}}async updated(e){if(super.updated(e),e.has("value")&&I(this.value)&&this.field){let t=this.value,i=await R(t,this.field);this.value===t&&i.geohash&&this.emitValue(i);return}if(e.has("value")&&this.value&&!this.config.multiple){let{osmType:t,osmId:i,geohash:r}=this.value,o=i?`${t}:${i}`:null;if(t&&i&&!r&&o!==this.resolvedOsmId){this.resolvedOsmId=o;let l=await this.resolveVenueFromOsm(t,i);if(l){let u={...this.value,...l};this.value=u,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:u},bubbles:!0,composed:!0})),this.requestUpdate()}}}}onSearchInput(e){if(this.searchQuery=e.target.value,this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchQuery.trim()||(this._googleLink=void 0,this._googleNote=void 0,this._shortLink=void 0,this._googlePlaces=[]),this.searchQuery.length<3){this.searchResults=[],this.showResults=!1;return}this.searchTimeout=setTimeout(()=>this.doSearch(),400)}async doSearch(){if(this.searchQuery.length<3)return;let e=M(this.searchQuery);if(e)return this._searchGoogleLink(e);this._googleLink&&(this._googleNote=this.m.googleLinkKept),this.isSearching=!0,this.showResults=!0;try{this.searchResults=await V(this.searchQuery,this.levels)}catch(t){console.error("Nominatim search failed:",t),this.searchResults=[]}finally{this.isSearching=!1}}async _searchGoogleLink(e){if(e.short)return this._lookUpShortLink(e);this._googleLink=e,this.showResults=!0,this.isSearching=!0;let{results:t,spot:i}=await ge(e,this.levels).catch(()=>({results:[],spot:!1}));this.searchResults=t,this.isSearching=!1,t.length===0?this._googleNote=this.m.googleNotOnOsm(e.name):this._googleNote=i?void 0:this.m.googleNearby(e.name)}async _lookUpShortLink(e){this._googleLink=void 0,this._shortLink=e,this._googlePlaces=[],this.searchResults=[],this._googleNote=e.name?this.m.googleShortSearching:this.m.googleShortName;let t=await ce(e);if(this._shortLink===e&&t.status!=="needs-name"){if(t.status==="found"&&t.places.length>1){this._googlePlaces=t.places,this._googleNote=this.m.googleShortPick;return}if(this._shortLink=void 0,t.status==="found"&&t.places[0])return this._pickGooglePlace(e,t.places[0]);this._googleNote=t.status==="no-key"?this.m.googleShortLink:this.m.googleShortNotFound(e.name??"")}}_pickGooglePlace(e,t){this._shortLink=void 0,this._googlePlaces=[],this._searchGoogleLink(de(e,t))}_onPaste(e){let t=e.clipboardData?.getData("text")??"",i=t.includes(`
`)?M(t):void 0;i?.short&&(e.preventDefault(),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchQuery=t.replace(/\s*\n\s*/g," \xB7 ").trim(),this._searchGoogleLink(i))}onSearchKeydown(e){e.key==="Enter"&&(e.preventDefault(),this.searchTimeout&&clearTimeout(this.searchTimeout),this.doSearch()),e.key==="Escape"&&(this.showResults=!1)}selectResult(e){this.resolvedOsmId=null;let t=L(e,this.precision),i=this.value&&!this.value.osmId?this.value.googleCid:void 0,r=this._googleLink?.placeId;this.emitValue({...t,googleCid:this._googleLink?.cid??i,...r?{googlePlaceId:r}:{}}),this._googleLink=void 0,this._googleNote=void 0,this.searchQuery="",this.showResults=!1,this.searchResults=[]}onGeoValueChanged(e){e.stopPropagation();let t=e.detail.value;if(!t){this.resolvedOsmId=null,this.value=null,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:null},bubbles:!0,composed:!0}));return}if(this.value&&this.value.geohash===t)return;this.resolvedOsmId=null;let i=this._googleLink;if(i){this._googleLink=void 0,this._googleNote=void 0,fe(i,t,this.precision).then(r=>this.emitValue(r));return}this.emitValue({geohash:t,lat:0,lon:0})}async ensureComplete(){if(!this.value)return!0;if(this.resolutionError)throw new Error(this.resolutionError);if(this.isResolving)throw new Error("Venue resolution in progress, please wait");let{osmType:e,osmId:t,geohash:i}=this.value;if(e&&t&&!i){let r=await this.resolveVenueFromOsm(e,t);if(!r)throw new Error(this.resolutionError||`Cannot resolve OSM ${e}:${t}`);return this.value={...this.value,...r},!0}return!0}emitValue(e){this.value=e,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}clearVenue(){this.resolvedOsmId=null,this.value&&this.emitValue({geohash:this.value.geohash,lat:this.value.lat,lon:this.value.lon})}render(){if(this.config.multiple)return n`<str-venue-list .value=${this.value??[]} .field=${this.field}></str-venue-list>`;if(this.searchOnly){let t=this._googleLink&&this._googleNote?this._renderMap():a;return n`<div class="container">${this.renderVenueSearch()} ${t}</div>`}let e=this.value?.name||this.value?.osmId;return n`
      <div class="container">
        ${this.renderVenueSearch()}
        
        ${this.isResolving?n`<div class="str-message str-info">🔄 Resolving OSM venue data…</div>`:a}
        
        ${this.resolutionError?n`<div class="str-message str-error" part="error">❌ ${this.resolutionError}</div>`:a}
        
        ${e?this.renderVenueCard():a}

        ${this._renderMap()}
      </div>
    `}_renderMap(){return n`<str-geo-input
      .value=${this.value?.geohash??null}
      .focusPoint=${me(this._googleLink)}
      .field=${this.field}
      .hideSearch=${!0}
      @str-value-changed=${this.onGeoValueChanged}
    ></str-geo-input>`}renderVenueSearch(){return n`
      <div class="search-row">
        <input
          class="search-input str-input" part="input"
          type="text"
          placeholder=${this.m.searchPlaceholder(this.levels)}
          .value=${this.searchQuery}
          @input=${this.onSearchInput}
          @paste=${e=>this._onPaste(e)}
          @keydown=${this.onSearchKeydown}
          @focus=${()=>{this.searchResults.length>0&&(this.showResults=!0)}}
        />
        <button
          class="str-button" part="button"
          @click=${()=>this.doSearch()}
          ?disabled=${this.isSearching}
        >
          ${this.isSearching?this.m.searching:this.m.search}
        </button>
      </div>

      ${this.isSearching?n`<div class="loading">${this.m.searching}</div>`:a}
      ${this._googleNote?n`<div class="loading">${this._googleNote}</div>`:a}
      ${this._renderShortLink()}
      ${this.showResults&&this.searchResults.length>0?be(this.searchResults,this.levels,this.m,e=>this.selectResult(e)):a}
    `}_renderShortLink(){let e=this._shortLink;return e?e.name?ke(this._googlePlaces,this.m,t=>this._pickGooglePlace(e,t)):ye(this.m,t=>{this._lookUpShortLink({...e,name:t})}):a}renderVenueCard(){return this.value?we(this.value,this.m,()=>this.clearVenue()):a}};p([c({type:Object})],d.prototype,"value",void 0);p([c({type:Object})],d.prototype,"field",void 0);p([c({attribute:!1})],d.prototype,"searchOnly",void 0);p([c({attribute:!1})],d.prototype,"messages",void 0);p([h()],d.prototype,"searchQuery",void 0);p([h()],d.prototype,"searchResults",void 0);p([h()],d.prototype,"isSearching",void 0);p([h()],d.prototype,"showResults",void 0);p([h()],d.prototype,"isResolving",void 0);p([h()],d.prototype,"resolutionError",void 0);p([h()],d.prototype,"_googleLink",void 0);p([h()],d.prototype,"_googleNote",void 0);p([h()],d.prototype,"_shortLink",void 0);p([h()],d.prototype,"_googlePlaces",void 0);d=p([g("str-venue-input")],d);var b=function(s,e,t,i){var r=arguments.length,o=r<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(o=(r<3?l(o):r>3?l(e,t,o):l(e,t))||o);return r>3&&o&&Object.defineProperty(e,t,o),o},v=class extends f{constructor(){super(...arguments),this.value=null,this.field=null,this.wikiOpen=!1,this._googleOpen=!1}static{this.styles=[...m,k`
    :host {
      display: block;
    }

    .venue-name {
      font-weight: 600;
      font-size: var(--str-text-md);
      color: var(--str-color-success);
      display: flex;
      align-items: center;
      gap: 0.375rem;
      margin-bottom: 0.125rem;
    }

    .venue-action {
      margin-left: auto;
      font-weight: 400;
    }

    .venue-wiki {
      margin-top: 0.5rem;
      font-size: var(--str-text-md);
    }

    .venue-wiki summary {
      cursor: pointer;
      color: var(--str-color-success);
      font-weight: 500;
      margin-bottom: 0.375rem;
    }

    .google-card {
      width: 100%;
      height: 18rem;
      border: 0;
      border-radius: var(--str-radius-sm);
    }

    .venue-links {
      display: flex;
      gap: 0.75rem;
      margin-top: 0.125rem;
    }

    .venue-link {
      font-size: var(--str-text-sm);
      color: var(--str-color-primary);
      text-decoration: none;
    }

    .venue-link:hover {
      text-decoration: underline;
    }

    .osm-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      font-size: var(--str-text-sm);
      color: var(--str-color-on-success-container);
      background: var(--str-color-success-container);
      padding: 0.125rem 0.5rem;
      border-radius: var(--str-radius-full);
    }

  `]}get m(){return{...Se,...this.messages}}willUpdate(e){if(!e.has("value"))return;this._fromPage=void 0,this._foundPage=void 0;let t=this.value;!I(t)||!this.field||t===this._loadingFor||(this._loadingFor=t,R(t,this.field).then(i=>{this.value===t&&i.geohash&&(this._fromPage=i)}))}render(){if(!this.value)return n`<span>No location</span>`;if(typeof this.value=="string")return n`<str-geo-view .value=${this.value} .field=${this.field}></str-geo-view>`;let e=this._fromPage??this.value;return n`
      ${e.name?n`<div class="venue-name">
              📍 ${e.name}
              ${this._renderActions(e)}
            </div>`:a}
      ${e.osmType&&e.osmId?n`<span class="osm-badge">OSM ${e.osmType}:${e.osmId}</span>`:a}

      ${e.geohash?n`<str-geo-view .value=${e.geohash} .field=${this.field}></str-geo-view>`:a}

      ${this.renderVenueLinks(e)}
      ${this.renderWikiPage(e)}
      ${this._renderGoogleCard(e)}
    `}_renderGoogleCard(e){let t=Z(e);return t?n`
      <details class="venue-wiki" @toggle=${i=>{this._googleOpen=i.target.open}}>
        <summary>${this.m.googleCard}</summary>
        ${this._googleOpen?n`<iframe class="google-card" src=${t} title=${this.m.googleCard} loading="lazy"
                referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`:a}
      </details>
    `:a}_renderActions(e){if(!e.wikiEntity)return a;let t=this.field?.metadata?.wikiEntity,i=E(t);return!i&&t&&P(t).then(r=>r&&this.requestUpdate()),i?W(i).map(r=>{let o=D(r.tagName);return j`<${o}
        class="venue-action"
        .target=${le(e)}
        .manifest=${i}
      ></${o}>`}):a}_mayHavePage(e){return e.wikiEntity?!0:!!this.field?.metadata?.wikiEntity&&T(e)}_onWikiToggle(e,t){this.wikiOpen=e,!(!e||t.wikiEntity||this._foundPage!==void 0)&&(this._foundPage="looking",ae(t).then(i=>{(this.value===t||this._fromPage===t)&&(this._foundPage=i??null)}))}renderWikiPage(e){if(!this._mayHavePage(e))return a;let t=this.field?.metadata?.wikiEntity,i=E(t);!i&&t&&this.wikiOpen&&P(t).then(u=>u&&this.requestUpdate());let r=this._foundPage,o=e.wikiEntity??(r&&r!=="looking"?r:void 0),l=o?n`<str-wiki-view .manifest=${i} .entityId=${o.dTag}></str-wiki-view>`:n`<p class="str-hint">${r==="looking"?this.m.wikiPageLooking:this.m.wikiPageNone}</p>`;return n`
      <details
        class="venue-wiki"
        @toggle=${u=>this._onWikiToggle(u.target.open,e)}
      >
        <summary>${this.m.wikiPage}</summary>
        ${this.wikiOpen?l:a}
      </details>
    `}renderVenueLinks(e){let t=e.osmType,i=e.osmId,r=e.googlePlaceId?ue(e.googlePlaceId):e.googleCid&&B(e.googleCid),o=!!(t&&i);return!o&&!r?a:n`
      <div class="venue-links">
        ${o?n`<a
              class="venue-link"
              href="${O(t,i)}"
              target="_blank"
              rel="noopener"
              >${this.m.viewOnOsm}</a
            >`:a}
        ${r?n`<a
              class="venue-link"
              href="${r}"
              target="_blank"
              rel="noopener"
              >${this.m.googleMaps}</a
            >`:a}
      </div>
    `}};b([c({type:Object})],v.prototype,"value",void 0);b([c({type:Object})],v.prototype,"field",void 0);b([c({attribute:!1})],v.prototype,"messages",void 0);b([h()],v.prototype,"wikiOpen",void 0);b([h()],v.prototype,"_foundPage",void 0);b([h()],v.prototype,"_fromPage",void 0);b([h()],v.prototype,"_googleOpen",void 0);v=b([g("str-venue-view")],v);var Pe=k`
  :host { display: block; margin: 0.75rem 0; font-size: var(--str-text-md); }
  .wiki-publish {
    gap: var(--str-space-2);
  }
  label.sync { display: flex; align-items: center; gap: 0.4rem; font-weight: 500; }
  .plan { margin: 0.35rem 0; color: var(--str-color-on-surface-variant); }
  .slug { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; margin: 0.35rem 0; }
  .slug-input { display: inline-flex; align-items: center; gap: 0.15rem; }
  .slug-input input {
    min-width: 12rem;
    min-height: 2.25em;
    font-family: var(--str-font-family-mono);
  }
  .slug code { font-size: 0.85em; color: var(--str-color-on-surface-variant); }
  .slug.free .slug-status { color: var(--str-color-success); }
  .slug.taken .slug-status { color: var(--str-color-error); font-weight: 500; }
  .slug.unknown .slug-status, .slug.checking .slug-status { color: var(--str-color-warning); }
  .qualifier { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; margin-bottom: 0.35rem; }
  .extra-link { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; margin: 0.35rem 0; }
  .extra-link input {
    flex: 1;
    min-width: 12rem;
    min-height: 2.25em;
  }
  .link-note { margin-bottom: 0.35rem; color: var(--str-color-warning); }
  .attribution { font-size: var(--str-text-xs); color: var(--str-color-on-surface-variant); }
  .attribution a { color: inherit; }
`;var $=function(s,e,t,i){var r=arguments.length,o=r<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(o=(r<3?l(o):r>3?l(e,t,o):l(e,t))||o);return r>3&&o&&Object.defineProperty(e,t,o),o},w=class extends f{constructor(){super(...arguments),this.value=null,this.field=null,this._plan={kind:"checking"},this._slug="checking",this._link={text:""},this._plannedKey="",this._checkedDTag="",this._planId=0,this._slugId=0}static{this.styles=[...m,Pe]}get _m(){return{...$e,...this.messages}}get _venue(){return Array.isArray(this.value)?null:this.value}get _manifest(){return E(this.field?.metadata?.wikiEntity)}_resolveManifest(){let e=this.field?.metadata?.wikiEntity;!e||e===this._resolvedRef||this._manifest||(this._resolvedRef=e,P(e).then(t=>{t&&this.requestUpdate()}))}get _enabled(){let e=!this._venue?.level||this._venue.level==="place";return!!this._manifest&&!!this._venue&&e&&T(this._venue)}get _dTag(){let e=this._manifest;if(!(this._plan.kind!=="create"||!e||!this._venue))return ne(e,this._plan.data,this._venue.wikiSlug)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._slugTimer)}updated(){if(Array.isArray(this.value))return;this._resolveManifest();let e=this._enabled&&this._venue?re(this._venue):"";e&&e!==this._plannedKey&&(this._plannedKey=e,this._loadPlan());let t=this._dTag;t&&t!==this._checkedDTag&&(this._checkedDTag=t,this._checkSlug(t))}async _loadPlan(){let e=++this._planId,t=this._venue,i=this._manifest;if(!(!t||!i)){this._plan={kind:"checking"};try{let{planVenueEntity:r}=await import("./wikiSync-RNQTLFQQ.js"),{action:o,osm:l}=await r(t);if(e!==this._planId)return;this._plan=o.kind==="create"?{kind:"create",data:te(t,l,i)}:{kind:o.kind,title:o.base.tags.find(u=>u[0]==="title")?.[1]??""}}catch{e===this._planId&&(this._plan={kind:"error"})}}}_checkSlug(e){clearTimeout(this._slugTimer);let t=++this._slugId;this._slug="checking",this._slugTimer=setTimeout(async()=>{let{slugAvailability:i}=await import("./wikiSync-RNQTLFQQ.js"),{DEFAULT_WIKI_RELAYS:r}=await import("./dist-2OGM3TLF.js"),o=await i(e,r).catch(()=>"unknown");t===this._slugId&&(this._slug=o)},400)}_emit(e){this._venue&&this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:{...this._venue,...e}},bubbles:!0,composed:!0}))}_planText(){let e=this._m,t=this._plan;return t.kind==="create"?e.willCreate:t.kind==="update"?e.willUpdate(t.title):t.kind==="none"?e.upToDate(t.title):t.kind==="error"?e.checkFailed:e.checking}_renderSlug(){let e=this._dTag,t=this._manifest;if(!e||!t||!this._venue)return a;let i=this._m,r=Q(t),o={checking:i.slugChecking,free:i.slugFree,taken:i.slugTaken,unknown:i.slugUnknown}[this._slug];return n`
      <label class="slug ${this._slug}">
        ${i.slugLabel}
        <span class="slug-input">
          ${r.prefix?n`<code>${r.prefix}</code>`:a}
          <input
            type="text"
            .value=${this._venue.wikiSlug??C(e,r)}
            @input=${l=>this._emit({wikiSlug:l.target.value})}
          />
          ${r.suffix?n`<code>${r.suffix}</code>`:a}
        </span>
        <span class="slug-status">${o}</span>
      </label>
      ${this._slug==="taken"?this._renderSuggestions(C(e,r)):a}
    `}_renderGoogleLink(){if(!this._venue)return a;let{text:e,problem:t}=this._link;if(!e&&(this._plan.kind!=="create"||!ve(this._venue)))return a;let i=this._m,r=t==="short"?i.googleShortLink:t==="looking"?i.googleShortLooking:t&&i.googleLinkInvalid;return n`
      <label class="extra-link">
        ${i.googleLinkLabel}
        <input
          class="str-input"
          part="input"
          type="url"
          .value=${e}
          placeholder=${i.googleLinkPlaceholder}
          @input=${o=>this._setLink(o.target.value)}
        />
      </label>
      ${r?n`<div class="link-note">${r}</div>`:a}
    `}_setLink(e){let t=_e(e);this._link={text:e,problem:"problem"in t?t.problem:void 0},"change"in t?this._emit({...t.change,googlePlaceId:void 0}):t.problem==="short"&&this._lookUpShortLink(e)}async _lookUpShortLink(e){let t=this._venue;if(!t)return;this._link={text:e,problem:"looking"};let i=await pe(t);this._link.text===e&&(this._link={text:e,problem:i?void 0:"short"},i&&this._emit({googleCid:void 0,googlePlaceId:i}))}_renderSuggestions(e){return this._venue?n`
      <div class="qualifier">
        ${oe(this._venue).map(t=>n`<button type="button" class="str-chip" part="chip" @click=${()=>this._emit({wikiSlug:`${e}-${q(t)}`})}>
              + ${t}
            </button>`)}
      </div>
    `:a}_renderList(e){return e.map((t,i)=>n`<str-venue-wiki-publish
        .value=${t}
        .field=${this.field}
        .messages=${this.messages}
        @str-value-changed=${r=>{r.stopPropagation();let o=e.map((l,u)=>u===i?r.detail.value:l);this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:o},bubbles:!0,composed:!0}))}}
      ></str-venue-wiki-publish>`)}render(){if(Array.isArray(this.value))return this._renderList(this.value);if(!this._enabled||!this._venue)return a;let e=this._m,t=!!this.field&&ie(this.field),i=!!this.field&&se(this._venue,this.field);return n`
      <div class="wiki-publish str-card" part="card">
        ${t?a:n`<label class="sync str-checkbox">
                <input
                  type="checkbox"
                  .checked=${i}
                  @change=${r=>this._emit({syncWiki:r.target.checked})}
                />
                ${e.syncLabel}
              </label>`}
        ${i?n`<p class="plan">${this._planText()}</p>
                ${this._renderSlug()}${this._renderGoogleLink()}`:a}
        <div class="attribution">
          <a href=${ee} target="_blank" rel="noopener">${e.osmAttribution}</a>
        </div>
      </div>
    `}};$([c({attribute:!1})],w.prototype,"value",void 0);$([c({attribute:!1})],w.prototype,"field",void 0);$([c({attribute:!1})],w.prototype,"messages",void 0);$([h()],w.prototype,"_plan",void 0);$([h()],w.prototype,"_slug",void 0);$([h()],w.prototype,"_link",void 0);w=$([g("str-venue-wiki-publish")],w);var y=function(s,e,t,i){var r=arguments.length,o=r<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(o=(r<3?l(o):r>3?l(e,t,o):l(e,t))||o);return r>3&&o&&Object.defineProperty(e,t,o),o},Le=s=>({id:"venue",type:"geo",uiPlugin:"venue",mapTo:{kind:30818,target:"tag",tagName:"g"},metadata:{wikiEntity:s}}),Ve=(s,e)=>{let t=s.find(i=>i[0]==="a")?.[1]?.match(/^30818:([^:]+):(.+)$/);return t?{pubkey:t[1],dTag:t[2],displayName:e.name?.split(",")[0]?.trim()||void 0}:void 0},_=class extends f{constructor(){super(...arguments),this.query="",this._busy=!1}static{this.styles=[...m,S]}get _m(){return{...Ee,...this.messages}}async _search(){this._busy=!0,this._error=void 0;try{this._results=await V(this.query,["place"])}catch(e){this._error=e instanceof Error?e.message:String(e)}finally{this._busy=!1}}async _create(){if(!(!this._venue||!this.manifest)){this._busy=!0,this._error=void 0;try{let{syncVenueEntity:e}=await import("./wikiSync-RNQTLFQQ.js"),t=Ve(await e(this._venue,Le(this.manifest)),this._venue);if(!t)throw new Error(this._m.nothingLinked);this.dispatchEvent(new CustomEvent("wiki-entity-created",{detail:t,bubbles:!0,composed:!0}))}catch(e){this._error=e instanceof Error?e.message:String(e)}finally{this._busy=!1}}}render(){let e=this._m;return this._venue&&this.manifest?n`
        <div class="venue-name">📍 ${this._venue.name}</div>
        <str-venue-wiki-publish
          .value=${this._venue}
          .field=${Le(this.manifest)}
          @str-value-changed=${t=>{this._venue=t.detail.value}}
        ></str-venue-wiki-publish>
        ${this._error?n`<div class="str-message str-error" part="error">${this._error}</div>`:a}
        <button class="str-button" part="button" type="button" ?disabled=${this._busy} @click=${()=>this._create()}>
          ${this._busy?e.creating:e.create}
        </button>
      `:n`
      <p>${e.intro}</p>
      <div class="search-row">
        <input
          class="search-input str-input" part="input"
          type="text"
          placeholder=${e.searchPlaceholder}
          .value=${this.query}
          @input=${t=>{this.query=t.target.value}}
          @keydown=${t=>t.key==="Enter"&&this._search()}
        />
        <button class="str-button" part="button" type="button" ?disabled=${this._busy} @click=${()=>this._search()}>
          ${this._busy?e.searching:e.search}
        </button>
      </div>
      ${this._error?n`<div class="str-message str-error" part="error">${this._error}</div>`:a}
      ${this._results?.length===0?n`<div class="loading">${e.noResults}</div>`:a}
      ${this._results?.length?n`<div class="results">
              ${this._results.map(t=>n`
                  <div class="result-item" @click=${()=>{this._venue=L(t)}}>
                    ${t.display_name}
                    <div class="result-type">${t.class}/${t.type} · ${t.osm_type}:${t.osm_id}</div>
                  </div>
                `)}
            </div>`:a}
    `}firstUpdated(){this.query.trim().length>=3&&this._search()}};y([c({attribute:!1})],_.prototype,"manifest",void 0);y([c({attribute:!1})],_.prototype,"query",void 0);y([c({attribute:!1})],_.prototype,"relays",void 0);y([c({attribute:!1})],_.prototype,"messages",void 0);y([h()],_.prototype,"_results",void 0);y([h()],_.prototype,"_venue",void 0);y([h()],_.prototype,"_busy",void 0);y([h()],_.prototype,"_error",void 0);_=y([g("str-venue-entity-create")],_);var G=function(s,e,t,i){var r=arguments.length,o=r<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,i);else for(var u=s.length-1;u>=0;u--)(l=s[u])&&(o=(r<3?l(o):r>3?l(e,t,o):l(e,t))||o);return r>3&&o&&Object.defineProperty(e,t,o),o},xe=s=>s.osmId?`${s.osmType}:${s.osmId}`:s.googleCid?`gcid:${s.googleCid}`:s.wikiEntity?.dTag??s.geohash,Ie=s=>s.name?.split(",")[0]?.trim()||s.wikiEntity?.dTag||s.geohash,N=class extends f{constructor(){super(...arguments),this.value=[],this.field=null}static{this.styles=[...m,S,k`
      /* One venue per row: its name, and × to remove it at the end */
      .venue-entry {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 0.375rem;
      }
      .venue-entry .clear-btn {
        color: var(--str-color-error);
      }
    `]}_emit(e){this.value=e,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}_onPicked(e){e.stopPropagation();let t=e.detail.value;if(!t?.osmId&&!t?.googleCid)return;let i=this.value.filter(r=>xe(r)!==xe(t));this._emit([...i,t])}render(){let e=this.field&&{...this.field,metadata:{...this.field.metadata,multiple:!1}};return n`
      ${this.value.map((t,i)=>n`
          <div class="venue-card venue-entry">
            <span class="venue-name">📍 ${Ie(t)}</span>
            <button
              type="button"
              class="clear-btn str-icon-button" part="button"
              aria-label="Remove"
              @click=${()=>this._emit(this.value.filter((r,o)=>o!==i))}
            >
              ×
            </button>
          </div>
        `)}
      <str-venue-input
        .value=${F(null)}
        .field=${e}
        .searchOnly=${!0}
        @str-value-changed=${t=>this._onPicked(t)}
      ></str-venue-input>
    `}};G([c({attribute:!1})],N.prototype,"value",void 0);G([c({attribute:!1})],N.prototype,"field",void 0);N=G([g("str-venue-list")],N);A.register({...x,inputTagName:"str-venue-input",viewTagName:"str-venue-view",publishSummaryTagName:"str-venue-wiki-publish"});z({tagName:"str-venue-entity-create",matches:s=>s.fields.some(e=>e.metadata?.sources?.osm!==void 0)});export{d as StrVenueInput,v as StrVenueView,Te as configureVenuePlugin,x as venuePlugin};
//# sourceMappingURL=web-UJBRNKVY.js.map
