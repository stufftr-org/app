import{a as F,b as A,e as Et,g as R,q as Tt,u as I}from"./chunk-OHDC7BJB.js";import{b as bt,c as _t}from"./chunk-EMZWKKXD.js";import{B as dt,N,P as D,U as pt,V as ht,W as mt,Y as ct,c as k,d as W,e as Y,ea as ft,f as J,fa as ut,g as Q,h as Z,j as X,o as tt,p as O,s as et,t as st,ta as yt,u as it,ua as vt,v as ot,w as rt,x as nt,y as at}from"./chunk-PCTGBOBB.js";import{c as lt}from"./chunk-AINQYMKR.js";import{f as $t,j as wt,l as St}from"./chunk-36RCAI7N.js";import{L as C,N as L,a as S,b as a,f,h as b,i as n,j as m,k as gt,x as _}from"./chunk-RAW67ZOH.js";import{B as x,Ia as w,Oa as z,f as V,ta as H,x as T}from"./chunk-UM4QNRHE.js";var qt=i=>typeof i.addFiles=="function",U=i=>{for(let t of i.querySelectorAll("*")){if(qt(t))return t;let e=t.shadowRoot?U(t.shadowRoot):void 0;if(e)return e}},Gt=i=>new Promise(t=>setTimeout(t,i));async function Vt(i,t,e=5e3){if(t.length===0)return!1;await i.updateComplete;let s=U(i.shadowRoot??i);for(let o=0;!s&&o<e;o+=100)await Gt(100),s=U(i.shadowRoot??i);return s?(await s.addFiles(t),!0):!1}var At=new Set(["manifest","manifestRef","prefill","messages","pubkey","autoPublish","dTag","draftId","replyToEventId","replyToPubkey","rootEventId","rootPubkey","rootAddress","showReplyTarget","editableReplyTarget"]),K={readonlyFields:"Fixed",excludeFields:"Hidden"},Rt={relays:{label:"Relays",description:"One per line; empty: the user\u2019s own"},extraTags:{label:"Extra tags",description:"Added to every post: tagname:value, comma separated"},drafts:{label:"Offer \u201CSave draft\u201D"},schedule:{label:"Offer \u201CPublish at\u201D"},uploadLater:{label:"Offer \u201CUpload later\u201D for photos"},defaultFormatId:{label:"Publish format",description:"Its id, chosen first"},hidePublishFormatSelector:{label:"Hide the publish format choice"},hideHeader:{label:"Hide the post type\u2019s title"}},Ht=new Map([[Boolean,"boolean"],[String,"string"],[Number,"number"],[Array,"list"]]);function P(){return[...I.elementProperties.entries()].flatMap(([t,e])=>{let s=String(t),o=Ht.get(e.type);return e.state||s.startsWith("_")||At.has(s)||!o?[]:[{name:s,kind:o}]})}var zt=i=>{let t=i.replace(/([A-Z])/g," $1").toLowerCase();return t.charAt(0).toUpperCase()+t.slice(1)},j=(i,t,e,s="")=>({id:i,type:t,uiPlugin:s,mapTo:[],metadata:e}),Wt=(i,t,e)=>e.fields.map(s=>j(`${i}.${s.id}`,"boolean",{label:`${t}: ${H(s)}`}));function Yt(i){let t=P().flatMap(({name:e,kind:s})=>{let o=K[e];if(o)return i?Wt(e,o,i):[];let r=Rt[e],d={label:r?.label??zt(e),description:r?.description};return s==="list"?[j(e,"string",d,"textarea")]:[j(e,s,d)]});return{id:"stufftr-composer-options",version:"1",linkManifest:!1,metadata:{name:"Composer options"},fields:t}}var xt=i=>typeof i=="string"?i.split(`
`).map(t=>t.trim()).filter(Boolean):[];function Jt(i){let t={};for(let{name:e,kind:s}of P())if(K[e]){let o=Object.entries(i).filter(([r,d])=>r.startsWith(`${e}.`)&&d===!0).map(([r])=>r.slice(e.length+1));o.length&&(t[e]=o)}else s==="list"?xt(i[e]).length&&(t[e]=xt(i[e])):i[e]!==void 0&&i[e]!==""&&(t[e]=i[e]);return t}function Qt(i){let t={};for(let{name:e,kind:s}of P()){let o=i[e];if(o!==void 0)if(K[e]&&Array.isArray(o))for(let r of o)t[`${e}.${r}`]=!0;else s==="list"&&Array.isArray(o)?t[e]=o.join(`
`):t[e]=o}return t}var Ft=new WeakMap,Zt=i=>{let t=i?.manifest;return t?"json"in t?{json:t.json}:{ref:"address"in t?t.address:t.id}:{}},Xt=(i,t)=>{let e=Ft.get(i)??new Map;Ft.set(i,e);let s=i;for(let{name:o}of P())e.has(o)||e.set(o,s[o]),s[o]=o in t?t[o]:e.get(o)};function te(i,t,e={}){Xt(i,t?.composer??{});let{json:s,ref:o}=Zt(t);i.manifest=s,i.manifestRef=o;let r=new Set(i.readonlyFields??[]),d=Object.entries(yt(s,e)).filter(([p])=>!r.has(p));i.restart(vt(t,Object.fromEntries(d)))}var E=function(i,t,e,s){var o=arguments.length,r=o<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,t,e,s);else for(var p=i.length-1;p>=0;p--)(d=i[p])&&(r=(o<3?d(r):o>3?d(t,e,r):d(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},v=class extends A{constructor(){super(...arguments),this.value={},this._expanded=new Set}static{this.styles=[F,Tt]}get _manifest(){return this.manifest??this._resolved}updated(t){if(t.has("manifestRef")&&!this.manifest&&this.manifestRef&&w(this.manifestRef).then(e=>{this._resolved=e?.manifest}),t.has("manifest")||t.has("_resolved")){let e=this._manifest;e&&R(e).then(()=>this.requestUpdate())}}_set(t,e){let{[t]:s,...o}=this.value;this.value=e===void 0?o:{...o,[t]:e},this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value}}))}render(){let t=this._manifest;if(!t)return f;let e={formData:this.value,errors:{},expandedFields:this._expanded,manifest:t,activeKinds:V(t,{}),getFormData:()=>this.value,isReadonly:s=>dt(s,this.readonlyFields),onFieldChange:(s,o)=>this._set(s,o),onToggleExpanded:s=>{let o=new Set(this._expanded);o.delete(s)||o.add(s),this._expanded=o}};return a`<div class="fields" part="container">
      ${Et(t,e,this.excludeFields,this.value)}
    </div>`}};E([n({type:Object})],v.prototype,"manifest",void 0);E([n({type:String,attribute:"manifest-ref"})],v.prototype,"manifestRef",void 0);E([n({attribute:!1})],v.prototype,"value",void 0);E([n({type:Array,attribute:"readonly-fields"})],v.prototype,"readonlyFields",void 0);E([n({type:Array,attribute:"exclude-fields"})],v.prototype,"excludeFields",void 0);E([m()],v.prototype,"_resolved",void 0);E([m()],v.prototype,"_expanded",void 0);v=E([b("str-post-fields")],v);var Pt=i=>i.length>0?a`
      <div class="reaction-summary">
        ${i.map(({reaction:t,count:e,authors:s})=>a`
            <span class="reaction-chip str-badge" part="badge" title=${s.join(", ")}>
              ${t} ${e}
              ${s.length>0?a`<span class="reaction-authors"> ${s.join(", ")}</span>`:""}
            </span>
          `)}
      </div>
    `:"",Mt=({commentsEnabled:i,reactionsEnabled:t,reactionOptions:e,pendingKey:s,eventId:o,onComment:r,onReact:d})=>a`
  <div class="event-actions str-toolbar" part="actions">
    ${i?a`
          <button class="str-button str-tonal str-small" part="button" type="button" @click=${r}>
            Comment
          </button>
        `:""}
    ${t?e?.map(p=>a`
            <button
              class="str-chip"
              part="chip"
              type="button"
              ?disabled=${s===`${o}:${p}`}
              @click=${()=>d(p)}
            >
              ${p}
            </button>
          `):""}
  </div>
`;var ee=i=>Array.isArray(i)?i:i&&typeof i=="object"&&"events"in i&&Array.isArray(i.events)?i.events:[],Ot=(i,t)=>i?.replyToEventId!==void 0&&i.rootEventId===t,Nt=(i,t,e,s,o,r={})=>{let d=t.filter(p=>!ct(p.content));return d.length===0?"":a`
    <div class="reply-list">
      <div class="reply-header str-label">Comments</div>
      ${d.map(p=>a`
          <div>
            <str-post-view
              exportparts=${_}
              .event=${p}
              .manifest=${e}
              .excludeFields=${s}
              ?hide-menu=${r.hideMenu}
              .menuMessages=${r.menuMessages}
            ></str-post-view>
            ${o(p,i)}
          </div>
        `)}
    </div>
  `},Ct=async({detail:i,interactionEvents:t,profileMap:e,relays:s})=>{let o=ee(i);return o.length===0?{publishedEvents:o,interactionEvents:t,profileMap:e}:{publishedEvents:o,interactionEvents:Q(t,o),profileMap:await O(o,e,s)}};var B={loading:"Loading...",empty:"No posts yet",sendComment:"Comment"};var q=S`

  .event-item {
    margin-bottom: 0.75rem;
  }

  .event-actions {
    margin: var(--str-space-3) 0 var(--str-space-2);
  }

  .reaction-summary,
  .reply-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .reaction-summary {
    margin: 0.5rem 0 0.75rem;
    flex-direction: row;
    flex-wrap: wrap;
  }

  .reaction-authors {
    margin-left: 0.15rem;
    font-size: var(--str-text-xs);
    opacity: 0.9;
    max-width: 280px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .reply-list {
    margin-top: 0.75rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--str-color-outline-variant);
  }

  .reply-header {
    font-size: var(--str-text-sm);
    font-weight: 600;
    color: var(--str-color-on-surface-variant);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .reply-composer {
    margin-top: 0.75rem;
  }

  .status {
    margin-bottom: var(--str-space-4);
  }

`;var M=(i,t)=>{let e=et(i.reactions,t.displayName),s=Ot(t.activeReplyTarget,i.root.id);return a`
    <div class="event-item">
      <str-post-view
        exportparts=${_}
        .event=${i.root}
        .manifest=${t.manifest}
        .interactionEvents=${i.replies}
        .excludeFields=${t.excludeFields}
        ?editable=${t.editable}
        .showKind=${t.showKind}
        .showTags=${t.showTags}
        .trustedEditors=${t.trustedEditors}
        ?hide-menu=${t.hideMenu}
        .menuMessages=${t.menuMessages}
      ></str-post-view>
      ${Pt(e)}
      ${t.renderEventActions(i.root,i.root)}
      ${s?a`
            <div class="reply-composer">
              <str-post-composer
                auto-publish
                hide-header
                .schedule=${!1}
                .messages=${t.sendComment?{submit:t.sendComment}:void 0}
                .manifest=${t.commentManifest}
                .excludeFields=${t.excludeFields}
                .replyToEventId=${t.activeReplyTarget?.replyToEventId}
                .replyToPubkey=${t.activeReplyTarget?.replyToPubkey}
                .rootEventId=${t.activeReplyTarget?.rootEventId}
                .rootPubkey=${t.activeReplyTarget?.rootPubkey}
                .rootAddress=${t.activeReplyTarget?.rootAddress}
                @str-post-published=${t.onCommentPublished}
              ></str-post-composer>
            </div>
          `:""}
      ${Nt(i.root,i.replies,t.commentManifest,t.excludeFields,t.renderEventActions,t)}
    </div>
  `};var h=function(i,t,e,s){var o=arguments.length,r=o<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,t,e,s);else for(var p=i.length-1;p>=0;p--)(d=i[p])&&(r=(o<3?d(r):o>3?d(t,e,r):d(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},se=["authors","kinds","ids","limit","since","until","search","relays","manifest","filterTags","tagFilters","filters","commentsEnabled","reactionsEnabled"],l=class extends A{static{this.styles=[F,q]}get _m(){return{...B,...this.messages}}constructor(){super(),this.events=[],this.isLoading=!1,this.interactionEvents=[],this.statusTone="info",this.profileMap={},this.interactionLoadKey="",this._loadCount=0,this.showKind=!1,this.showTags=!1,this.commentsEnabled=!0,this.reactionsEnabled=!0,this.commentManifest=J,this.reactionOptions=[...Y]}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.shouldLoad()&&this.loadEvents()}updated(t){se.some(e=>t.has(e))&&this.shouldLoad()&&this.loadEvents(),t.has("manifestRef")&&this._resolveManifestRef()}async _resolveManifestRef(){if(!this.manifest&&this.manifestRef)try{let t=await w(this.manifestRef,this.relays);t&&(this.manifest=t.manifest)}catch{}}shouldLoad(){return!!(this.authors&&this.authors.length>0||this.kinds&&this.kinds.length>0||this.ids&&this.ids.length>0||this.since!==void 0||this.until!==void 0||this.search&&this.search.trim().length>0||this.filterTags&&this.filterTags.trim().length>0||this.tagFilters&&Object.keys(this.tagFilters).length>0||this.filters&&this.filters.length>0)}get readRelays(){return this.relays??this.authorRelays}scheduleInteractionsAndProfiles(t){let e=ot(t);!e||e===this.interactionLoadKey||(this.interactionLoadKey=e,this.loadInteractionsAndProfiles(t))}_showEvents(t,e,s=!0){return t!==this._loadCount?!1:(this.isLoading&&(this.interactionEvents=[],this.interactionLoadKey=""),this.events=e,this.isLoading=!1,s&&this.scheduleInteractionsAndProfiles(e),!0)}async loadEvents(){let t=++this._loadCount;this.isLoading=!0;try{let e=it({filters:this.filters,ids:this.ids,authors:this.authors,kinds:this.kinds,manifest:this.manifest,search:this.search,limit:this.limit,since:this.since,until:this.until,filterTags:this.filterTags,tagFilters:this.tagFilters}),s,o=p=>{s===void 0&&setTimeout(()=>{s&&this._showEvents(t,s,!1),s=void 0},300),s=p},{events:r,readRelays:d}=await at(e,{relays:this.relays,authors:this.authors,onUpdate:o});t===this._loadCount&&(this.authorRelays=d),s=void 0,this._showEvents(t,r)}catch(e){console.error("Failed to load events:",e),this._showEvents(t,[])}}displayName(t){return tt(this.profileMap,t)}async loadInteractions(t){let e=nt(t,{comments:this.commentsEnabled,reactions:this.reactionsEnabled});if(e.length!==0)try{let s=await x(e,this.readRelays,{waitForAll:!0});this.interactionEvents=rt(this.interactionEvents,s)}catch(s){console.warn("Failed to load interaction events:",s)}}async loadInteractionsAndProfiles(t){try{await this.loadInteractions(t);let e=await O([...this.events,...this.interactionEvents],this.profileMap,this.readRelays);this.profileMap={...this.profileMap,...e}}catch(e){console.warn("Failed to load interactions/profiles:",e)}}showStatus(t,e="info"){this.statusMessage=t,this.statusTone=e}async publishReaction(t,e){let s=`${t.id}:${e}`;this.reactionPendingKey=s,this.showStatus(`Publishing ${e} reaction...`);try{let o=await st({event:t,reaction:e,relays:this.relays,interactionEvents:this.interactionEvents,profileMap:this.profileMap});this.interactionEvents=o.interactionEvents,this.profileMap=o.profileMap,this.dispatchCustomEvent("str-post-interaction-published",o.signedEvent),this.showStatus(`Published ${e} reaction.`)}catch(o){let r=o instanceof Error?o.message:"Failed to publish reaction.";this.showError(r),this.showStatus(r,"error")}finally{this.reactionPendingKey=void 0}}openReplyComposer(t,e){this.activeReplyTarget=Z(t,e)}handleCommentPublished(t){Ct({detail:t.detail,interactionEvents:this.interactionEvents,profileMap:this.profileMap,relays:this.relays}).then(({publishedEvents:e,interactionEvents:s,profileMap:o})=>{e.length!==0&&(this.interactionEvents=s,this.profileMap=o,this.activeReplyTarget=void 0,this.dispatchCustomEvent("str-post-interaction-published",e),this.showStatus(`Published ${e.length} comment event(s).`))})}renderEventActions(t,e){return Mt({commentsEnabled:this.commentsEnabled,reactionsEnabled:this.reactionsEnabled,reactionOptions:this.reactionOptions,pendingKey:this.reactionPendingKey,eventId:t.id,onComment:()=>this.openReplyComposer(t,e),onReact:s=>this.publishReaction(t,s)})}async refresh(){this.shouldLoad()&&await this.loadEvents()}get _threadContext(){return{manifest:this.manifest,commentManifest:this.commentManifest,excludeFields:this.excludeFields,editable:this.editable,showKind:this.showKind,showTags:this.showTags,activeReplyTarget:this.activeReplyTarget,sendComment:this._m.sendComment,trustedEditors:this.trustedEditors,hideMenu:this.hideMenu,menuMessages:this.menuMessages,displayName:t=>this.displayName(t),renderEventActions:(t,e)=>this.renderEventActions(t,e),onCommentPublished:t=>this.handleCommentPublished(t)}}render(){let t=this._m;if(this.isLoading&&!this.layout)return a`<div class="feed"><div class="loading str-loading">${t.loading}</div></div>`;let e=X(this.events,this.interactionEvents),s=this._threadContext,o=this.layout?this.layout(e,s,{loading:this.isLoading}):e.length===0?a`<div class="empty str-empty">${t.empty}</div>`:e.map(r=>M(r,s));return a`
      <div class="feed">
        ${this.statusMessage?a`<div class="status str-message str-${this.statusTone}" role="status">${this.statusMessage}</div>`:""}
        ${o}
      </div>
    `}};h([n({type:Array})],l.prototype,"authors",void 0);h([n({type:Array})],l.prototype,"kinds",void 0);h([n({type:Array})],l.prototype,"ids",void 0);h([n({type:Number})],l.prototype,"since",void 0);h([n({type:Number})],l.prototype,"until",void 0);h([n({type:String})],l.prototype,"search",void 0);h([n({type:Number})],l.prototype,"limit",void 0);h([n({type:Array})],l.prototype,"relays",void 0);h([n({type:Object})],l.prototype,"manifest",void 0);h([n({type:String,attribute:"manifest-ref"})],l.prototype,"manifestRef",void 0);h([n({type:Boolean,attribute:"show-kind"})],l.prototype,"showKind",void 0);h([n({type:Boolean,attribute:"show-tags"})],l.prototype,"showTags",void 0);h([n({type:Boolean,attribute:"comments-enabled"})],l.prototype,"commentsEnabled",void 0);h([n({type:Boolean,attribute:"reactions-enabled"})],l.prototype,"reactionsEnabled",void 0);h([n({type:Object,attribute:!1})],l.prototype,"commentManifest",void 0);h([n({type:Array,attribute:!1})],l.prototype,"reactionOptions",void 0);h([n({type:String,attribute:"filter-tags"})],l.prototype,"filterTags",void 0);h([m()],l.prototype,"events",void 0);h([m()],l.prototype,"isLoading",void 0);h([m()],l.prototype,"interactionEvents",void 0);h([m()],l.prototype,"activeReplyTarget",void 0);h([m()],l.prototype,"reactionPendingKey",void 0);h([m()],l.prototype,"statusMessage",void 0);h([m()],l.prototype,"statusTone",void 0);h([m()],l.prototype,"profileMap",void 0);h([n({type:Object})],l.prototype,"tagFilters",void 0);h([n({type:Array,attribute:"exclude-fields"})],l.prototype,"excludeFields",void 0);h([n({type:Boolean})],l.prototype,"editable",void 0);h([n({type:Boolean,attribute:"hide-menu"})],l.prototype,"hideMenu",void 0);h([n({attribute:!1})],l.prototype,"menuMessages",void 0);h([n({type:Array})],l.prototype,"filters",void 0);h([n({attribute:!1})],l.prototype,"layout",void 0);h([n({type:Array,attribute:!1})],l.prototype,"trustedEditors",void 0);h([n({type:Object,attribute:!1})],l.prototype,"messages",void 0);l=h([b("str-post-feed")],l);var G={loading:"Loading\u2026",empty:"Nothing yet",showMore:"Show more",add:()=>"Add",close:"Close",queued:"Your post waits in the outbox: it's published when its files upload.",noComposer:"The form couldn't be loaded",alsoShowOn:"Also show on",byline:(i,t)=>`${i} \xB7 ${t}`,stats:(i,t,e)=>t===void 0?`${i} in total`:`${i} in total \xB7 \u2605 ${t.toFixed(1)}${e?` / ${e}`:""}`};var ie=(i,t)=>t.get(i)??`${(lt(i)??i).slice(0,12)}\u2026`,Lt=i=>i.tags.find(t=>t[0]==="title")?.[1]??i.tags.find(t=>t[0]==="d")?.[1]??"",oe=(i,t)=>{let e=i.target;if(!e.open||e.querySelector(".item-view"))return;let s=W(t),o=s?$t(t.kind):void 0,r=document.createElement(o?.tagName??"str-post-view");r.className="item-view",o&&s?r.address=s:r.event=t,e.appendChild(r)},kt=(i,t,e)=>a`${i.map(s=>{let o=new Date(s.created_at*1e3).toLocaleDateString(),r=s.kind===30818?Lt(s):a`<div>${mt(s)||Lt(s)}</div>
          <div class="byline">${e.byline(ie(s.pubkey,t),o)}</div>`;return a`<details class="item" @toggle=${d=>oe(d,s)}>
    <summary>${r}</summary>
  </details>`})}`,Dt=(i,t,e,s)=>{let o=i.view&&i.view!=="list"?wt(i.view):void 0;if(!o)return s();let r=bt(o.tagName);return _t`<${r} .items=${t} .section=${i} .relays=${e}></${r}>`},It=(i,t,e)=>{let s=i.add?.field;if(!s||e===void 0)return{};let o=t.fields.find(r=>r.id===s);return{[s]:o?.metadata?.multiple?[e]:e}},Ut=(i,t,e,s)=>i.length===0?f:a`<fieldset class="also" part="also">
        <legend class="str-label">${e.alsoShowOn}</legend>
        ${i.map(o=>a`<label class="also-page">
            <input
              type="checkbox"
              class="str-checkbox"
              .checked=${t.has(o.address)}
              @change=${r=>s(o.address,r.target.checked)}
            />
            ${o.label}
          </label>`)}
      </fieldset>`,jt=(i,t,e)=>i.stats&&t?a`<div class="stats">${e.stats(t.count,t.average,i.stats.max)}</div>`:f;var Kt=S`
  :host {
    display: block;
  }
  section {
    margin-top: 1rem;
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  .head {
    margin-bottom: var(--str-space-2);
  }
  .item {
    padding: 0.375rem 0;
    border-top: 1px solid var(--str-color-outline-variant);
    font-size: var(--str-text-md);
  }
  summary {
    cursor: pointer;
  }
  /* The text next to the marker; the byline below it */
  summary > div:first-child {
    display: inline;
  }
  .item-view {
    display: block;
    margin-top: 0.375rem;
  }
  .byline,
  .status {
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
  }
  .byline {
    font-size: var(--str-text-sm);
  }
  .stats {
    font-size: var(--str-text-md);
    margin-bottom: 0.375rem;
  }
  button.more {
    margin-top: 0.375rem;
  }
  dialog {
    width: min(48rem, calc(100vw - 2 * var(--str-space-4)));
  }
  .also {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-2) var(--str-space-4);
    margin: 0 0 var(--str-space-3);
    padding: var(--str-space-2) var(--str-space-3);
    border: 1px solid var(--str-color-outline-variant);
    border-radius: var(--str-radius-sm);
  }
  .also-page {
    display: inline-flex;
    align-items: center;
    gap: var(--str-space-1);
  }
`;var u=function(i,t,e,s){var o=arguments.length,r=o<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,t,e,s);else for(var p=i.length-1;p>=0;p--)(d=i[p])&&(r=(o<3?d(r):o>3?d(t,e,r):d(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},re=async(i,t)=>typeof i=="object"?i:i.startsWith("30078:")?(await w(i,t).catch(()=>{}))?.manifest:St()?.resolve(i),c=class extends L{constructor(){super(...arguments),this.sections=[],this.target={addresses:[],ids:[],links:[]},this.relays=T,this._items=[],this._shown=[],this._names=new Map,this._also=[],this._alsoTicked=new Set,this._loadedFor=""}static{this.styles=[...C,Kt]}get _m(){return{...G,...this.messages}}willUpdate(t){if(!["sections","target","self","relays"].some(s=>t.has(s)))return;let e=JSON.stringify([this.sections,this.target,this.self?.map(s=>s.id),this.relays]);e!==this._loadedFor&&(this._loadedFor=e,this._items=[],this._shown=this.sections.map(s=>s.limit??20),this.sections.forEach((s,o)=>{this._load(o)}))}async _load(t){let e=this.sections[t],s=this._loadedFor;if(!e)return;let o=await pt(e,this.target,{relays:this.relays,self:this.self,matches:this.itemFilter}).catch(()=>[]);if(s!==this._loadedFor)return;let r=[...this._items];r[t]=o,this._items=r,this._loadNames(o)}async _loadNames(t){let e=t.map(r=>r.pubkey).filter(r=>!this._names.has(r));if(e.length===0)return;let s=await z(e).catch(()=>new Map),o=new Map(this._names);for(let[r,d]of s){let p=d?.display_name||d?.name;p&&o.set(r,p)}this._names=o}async _openAdd(t){let e=this.sections[t]?.add?.manifest;if(!e)return;let s=await re(e,this.relays)??null;this._also=[],this._alsoTicked=new Set,this._queuedIn=void 0,this._adding={index:t,manifest:s},await this.updateComplete,this._dialog?.showModal(),this._loadAlso(t)}async _loadAlso(t){let e=this.sections[t],[s]=this.target.addresses;if(!e||!this.manifest||!s)return;await R(this.manifest);let o=d=>{if(this._adding?.index!==t)return;let p=new Set(this._also.map(y=>y.address));this._also=d,this._alsoTicked=new Set([...[...this._alsoTicked].filter(y=>p.has(y)),...d.filter(y=>y.checked&&!p.has(y.address)).map(y=>y.address)])},r=await ut(e,this.manifest,s,{event:this.self?.[0],relays:this.relays,onOptions:o});o(r)}_tickAlso(t,e){let s=new Set(this._alsoTicked);e?s.add(t):s.delete(t),this._alsoTicked=s}_published(t){this._dialog?.close(),this._adding=void 0,this._load(t)}_queued(t){this._dialog?.close(),this._adding=void 0,this._queuedIn=t}_renderComposer(){let t=this._adding,e=t?this.sections[t.index]:void 0;return!t||!e?f:t.manifest?a`${Ut(this._also,this._alsoTicked,this._m,(s,o)=>this._tickAlso(s,o))}
      <str-post-composer
      auto-publish
      .manifest=${t.manifest}
      .prefill=${It(e,t.manifest,this.linkValue)}
      .extraTags=${ft([...this._alsoTicked])||void 0}
      @str-post-published=${()=>this._published(t.index)}
      @str-post-queued=${()=>this._queued(t.index)}
    ></str-post-composer>`:a`<p class="status">${this._m.noComposer}</p>`}_renderSection(t,e){let s=this._m,o=this._items[e],r=this._shown[e]??20,d=o&&t.stats?ht(o,t.stats.tag):void 0,p=()=>a`
      ${kt((o??[]).slice(0,r),this._names,s)}
      ${o&&o.length>r?a`<button type="button" class="more str-button str-text str-small" part="button" @click=${()=>{this._shown=this._shown.map((y,Bt)=>Bt===e?y*2:y)}}>${s.showMore}</button>`:f}
    `;return a`<section>
      <div class="head" part="header">
        <h3 class="str-title" part="title">${t.label}</h3>
        ${t.add?a`<button type="button" class="str-button str-tonal str-small" part="button" @click=${()=>{this._openAdd(e)}}>
                ${s.add(t.label)}
              </button>`:f}
      </div>
      ${o===void 0?a`<div class="status">${s.loading}</div>`:f}
      ${o?.length===0?a`<div class="status">${s.empty}</div>`:f}
      ${this._queuedIn===e?a`<div class="str-message str-info" part="message" role="status">${s.queued}</div>`:f}
      ${jt(t,d,s)}
      ${o?.length?Dt(t,o,this.relays,p):f}
    </section>`}render(){let t=this._m,e=this._adding?this.sections[this._adding.index]:void 0;return a`
      ${this.sections.map((s,o)=>this._renderSection(s,o))}
      <str-dialog
        exportparts="dialog, header, button"
        heading=${e?`${t.add(e.label)}: ${e.label}`:""}
        .messages=${{close:t.close}}
        @close=${()=>{this._adding=void 0}}
      >
        ${this._renderComposer()}
      </str-dialog>
    `}};u([n({attribute:!1})],c.prototype,"sections",void 0);u([n({attribute:!1})],c.prototype,"target",void 0);u([n({attribute:!1})],c.prototype,"self",void 0);u([n({attribute:!1})],c.prototype,"linkValue",void 0);u([n({attribute:!1})],c.prototype,"manifest",void 0);u([n({attribute:!1})],c.prototype,"itemFilter",void 0);u([n({type:Array})],c.prototype,"relays",void 0);u([n({attribute:!1})],c.prototype,"messages",void 0);u([m()],c.prototype,"_items",void 0);u([m()],c.prototype,"_shown",void 0);u([m()],c.prototype,"_names",void 0);u([m()],c.prototype,"_adding",void 0);u([m()],c.prototype,"_also",void 0);u([m()],c.prototype,"_alsoTicked",void 0);u([m()],c.prototype,"_queuedIn",void 0);u([gt("str-dialog")],c.prototype,"_dialog",void 0);c=u([b("str-post-sections")],c);var $=function(i,t,e,s){var o=arguments.length,r=o<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,t,e,s);else for(var p=i.length-1;p>=0;p--)(d=i[p])&&(r=(o<3?d(r):o>3?d(t,e,r):d(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},g=class extends L{constructor(){super(...arguments),this.address="",this.thread=!1,this.editable=!1,this.hideSections=!1,this._filters=[],this._loads=0,this._layout=(t,e)=>{let[s]=k(t.map(r=>r.root)),o=t.find(r=>r.root===s);return o?M(o,e):a``}}static{this.styles=[...C,S`
      :host {
        display: block;
        margin: 0.5rem 0;
      }
    `]}willUpdate(t){t.has("address")&&(this._filters=N(this.address)?D([this.address]):[])}updated(t){this.thread||(t.has("address")||t.has("relays")||t.has("thread"))&&this._load()}async _load(){let t=++this._loads;if(this._event=void 0,!N(this.address))return;let e=await x(D([this.address]),this.relays??T,{waitForAll:!0}).catch(()=>[]);t===this._loads&&(this._event=k(e)[0])}render(){return a`${this._renderEvent()}${this._renderSections()}`}_renderSections(){let t=this.manifest?.sections;return!t?.length||!this.thread||this.hideSections?f:N(this.address)?a`<str-post-sections
      exportparts=${_}
      .sections=${t}
      .target=${{addresses:[this.address],ids:[],links:[]}}
      .linkValue=${this.address}
      .manifest=${this.manifest}
      .relays=${this.relays??T}
    ></str-post-sections>`:f}_renderEvent(){return this.thread?this._filters.length?a`<str-post-feed
            exportparts=${_}
            .filters=${this._filters}
            .relays=${this.relays}
            .manifest=${this.manifest}
            .layout=${this._layout}
            .editable=${this.editable}
          ></str-post-feed>`:f:this._event?a`<str-post-view
          exportparts=${_}
          .event=${this._event}
          .manifest=${this.manifest}
          .editable=${this.editable}
        ></str-post-view>`:f}};$([n()],g.prototype,"address",void 0);$([n({type:Array})],g.prototype,"relays",void 0);$([n({attribute:!1})],g.prototype,"manifest",void 0);$([n({type:Boolean})],g.prototype,"thread",void 0);$([n({type:Boolean})],g.prototype,"editable",void 0);$([n({type:Boolean,attribute:"hide-sections"})],g.prototype,"hideSections",void 0);$([m()],g.prototype,"_event",void 0);g=$([b("str-post-address")],g);export{Vt as a,At as b,Rt as c,P as d,Yt as e,Jt as f,Qt as g,te as h,v as i,B as j,q as k,M as l,l as m,G as n,c as o,g as p};
//# sourceMappingURL=chunk-XQGNC7HO.js.map
