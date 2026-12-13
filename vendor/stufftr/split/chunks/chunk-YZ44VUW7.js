import{b as _,c as $,d as b,f as k,g as x,j as S}from"./chunk-ZM5BHPNX.js";import{g as w}from"./chunk-C4QAO7CR.js";import{L as y,N as g,a as d,b as n,f as h,h as v,i as c,j as u}from"./chunk-RAW67ZOH.js";var E={searchPlaceholder:"Search by name, or paste an npub",searching:"Searching\u2026",noResults:"Nobody found",searchFailed:l=>`Search failed: ${l}`,role:"Role",rolePlaceholder:"Role (optional)",remove:l=>`Remove ${l}`,known:"Known",follows:"Following"};var f=l=>l?.picture?n`<img class="avatar str-avatar" part="avatar" src=${l.picture} alt="" loading="lazy" />`:n`<span class="avatar str-avatar" part="avatar" aria-hidden="true"></span>`,U=(l,e,t)=>n`
  ${f(e)}
  <span class="name">${_(l,e)}</span>
  ${t?n`<span class="role">${t}</span>`:h}
`;var L=d`
  :host {
    display: block;
    font-size: var(--str-text-md);
  }

  .people {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
  }

  .person {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .avatar {
    width: 1.75rem;
    height: 1.75rem;
    background: var(--str-color-surface-container-highest);
  }

  .name {
    font-weight: 500;
    color: var(--str-color-on-surface);
  }

  .role {
    color: var(--str-color-on-surface-variant);
  }

  .role-input {
    width: 9rem;
    min-height: 2.25em;
  }

  .search {
    position: relative;
    margin-top: 0.375rem;
  }

  .results {
    position: absolute;
    z-index: 10;
    left: 0;
    right: 0;
    top: calc(100% + 0.25rem);
    max-height: 16rem;
    overflow-y: auto;

  }

  .result {
    width: 100%;
    height: auto;
    min-height: 3em;
    text-align: start;
  }

  /* A name and what tells it apart, each on one line, cut with … */
  .who {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .who > * {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .detail {
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
  }

  .mark {
    flex: none;
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-xs);
  }


  .note {
    padding: 0.375rem 0.5rem;
    color: var(--str-color-on-surface-variant);
  }
`;var i=function(l,e,t,s){var o=arguments.length,a=o<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(l,e,t,s);else for(var m=l.length-1;m>=0;m--)(p=l[m])&&(a=(o<3?p(a):o>3?p(e,t,a):p(e,t))||a);return o>3&&a&&Object.defineProperty(e,t,a),a},A=350,P=12,r=class extends g{constructor(){super(...arguments),this.known=[],this.exclude=[],this.messages={},this._query="",this._open=!1,this._near=[],this._found=[],this._searching=!1,this._error="",this._active=0,this._lookups=0}static{this.styles=[...y,L]}get _m(){return{...E,...this.messages}}get _selfItem(){let{self:e,selfLabel:t}=this,s=this._query.trim().toLowerCase();return!e||!t||s&&!t.toLowerCase().includes(s)?[]:[{pubkey:e,profile:{}}]}get _items(){let e=new Set(this.exclude);return k(this._selfItem,this._near,this._found).filter(t=>!e.has(t.pubkey)).slice(0,P)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer)}_pick(e){this.dispatchEvent(new CustomEvent("str-person-pick",{detail:e,bubbles:!0,composed:!0})),this._query="",this._found=[],this._active=0,this._lookUp("")}async _lookUp(e){let t=++this._lookups;clearTimeout(this._timer),this._error="",this._found=[],this._active=0;let s=e.trim().length>=2;this._searching=s,s&&(this._timer=setTimeout(()=>{this._search(e,t)},A));let o={known:this.known,...this.self?{self:this.self}:{}},a=await x(e,{...o,limit:P+this.exclude.length});t===this._lookups&&(this._near=a)}async _search(e,t){try{let s=a=>{t===this._lookups&&(this._found=a)},o=await b(e,{...this.searchRelays?{relays:this.searchRelays}:{},onFound:s});t===this._lookups&&(this._found=o)}catch(s){t===this._lookups&&(this._error=this._m.searchFailed(s instanceof Error?s.message:String(s)))}finally{t===this._lookups&&(this._searching=!1)}}_onInput(e){this._query=e,this._open=!0;let t=S(e);if(t){this._pick({pubkey:t.pubkey});return}this._lookUp(e)}_onFocus(){this._open=!0,this._lookUp(this._query)}_onKey(e){let t=this._items;if(e.key==="Escape"&&this._open)e.stopPropagation(),this._open=!1;else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault(),this._open=!0;let s=e.key==="ArrowDown"?1:-1;this._active=(this._active+s+t.length)%Math.max(t.length,1)}else if(e.key==="Enter"&&this._open&&t[this._active]){e.preventDefault();let{pubkey:s,profile:o}=t[this._active];this._pick({pubkey:s,profile:o})}}_note(e){return n`<div class="note">${e}</div>`}_row({pubkey:e,profile:t,relation:s},o){let a=this._m,p=e===this.self&&!!this.selfLabel,m=p?"":s==="known"?this.knownLabel??a.known:s==="follows"?a.follows:"";return n`<button
      type="button"
      class="result str-menu-item ${o===this._active?"str-active":""}"
      role="option"
      id=${`person-${o}`}
      aria-selected=${o===this._active?"true":"false"}
      tabindex="-1"
      @mousedown=${R=>R.preventDefault()}
      @click=${()=>this._pick({pubkey:e,profile:t})}
    >
      ${f(t)}
      <span class="who">
        <span class="name">${p?this.selfLabel:_(e,t)}</span>
        ${p?h:n`<span class="detail">${$(e,t)}</span>`}
      </span>
      ${m?n`<span class="mark">${m}</span>`:h}
    </button>`}_renderList(){let e=this._m,t=this._items;return this._open?t.length===0?this._error?n`<div class="results str-menu" part="menu">${this._note(this._error)}</div>`:this._searching?n`<div class="results str-menu" part="menu">${this._note(e.searching)}</div>`:this._query.trim().length<2?h:n`<div class="results str-menu" part="menu">${this._note(e.noResults)}</div>`:n`<div class="results str-menu" part="menu" role="listbox" id="people">
      ${t.map((s,o)=>this._row(s,o))}
      ${this._searching?this._note(e.searching):h}
      ${this._error?this._note(this._error):h}
    </div>`:h}render(){let e=this.placeholder??this._m.searchPlaceholder;return n`<div class="search">
      <input
        class="str-input"
        part="input"
        type="search"
        role="combobox"
        autocomplete="off"
        aria-autocomplete="list"
        aria-controls="people"
        aria-expanded=${this._open&&this._items.length>0?"true":"false"}
        aria-activedescendant=${this._open&&this._items.length>0?`person-${this._active}`:""}
        placeholder=${e}
        aria-label=${e}
        .value=${w(this._query)}
        @input=${t=>this._onInput(t.target.value)}
        @focus=${()=>this._onFocus()}
        @blur=${()=>{this._open=!1}}
        @keydown=${t=>this._onKey(t)}
      />
      ${this._renderList()}
    </div>`}};i([c({attribute:!1})],r.prototype,"known",void 0);i([c({attribute:!1})],r.prototype,"exclude",void 0);i([c()],r.prototype,"self",void 0);i([c({attribute:!1})],r.prototype,"searchRelays",void 0);i([c({attribute:!1})],r.prototype,"messages",void 0);i([c()],r.prototype,"placeholder",void 0);i([c()],r.prototype,"selfLabel",void 0);i([c()],r.prototype,"knownLabel",void 0);i([u()],r.prototype,"_query",void 0);i([u()],r.prototype,"_open",void 0);i([u()],r.prototype,"_near",void 0);i([u()],r.prototype,"_found",void 0);i([u()],r.prototype,"_searching",void 0);i([u()],r.prototype,"_error",void 0);i([u()],r.prototype,"_active",void 0);r=i([v("str-people-search")],r);export{E as a,U as b,L as c,r as d};
//# sourceMappingURL=chunk-YZ44VUW7.js.map
