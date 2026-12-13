import{a as St}from"./chunk-QXYBH7YO.js";import{a as yt}from"./chunk-ADYBMVYI.js";import{a as bt,e as wt,l as vt}from"./chunk-36RCAI7N.js";import{a as _t}from"./chunk-HKC2O3SH.js";import{L as K,N as I,a as gt,b as l,f as p,h as A,i as d,j as c}from"./chunk-RAW67ZOH.js";import{Aa as C,B as F,Ba as pt,Ca as ht,H as ct,I as ut,Ta as L,Ua as mt,Va as W,Za as ft,x as R}from"./chunk-UM4QNRHE.js";var h={set:30003,standard:10003},de={set:31924};var Qt=[10003],Lt=[30003,31924],tt=(e,t)=>e.find(s=>s[0]===t)?.[1],k=(e,t,s)=>`${e}:${t}:${s}`;function y(e){let t=Lt.includes(e.kind);if(!t&&!Qt.includes(e.kind))return null;let s=t?tt(e.tags,"d")??"":"";if(t&&!s)return null;let r=[];for(let[i,o,n]of e.tags)(i==="a"||i==="e")&&o&&r.push({tag:i,value:o,relay:n||void 0});return{address:k(e.kind,e.pubkey,s),kind:e.kind,pubkey:e.pubkey,dTag:s,title:tt(e.tags,"title")||void 0,description:tt(e.tags,"description")||void 0,items:r,createdAt:e.created_at,event:e}}var Tt=e=>{let t=e.match(/^(\d+):[^:]*:(.+)$/);return t&&Number(t[1])===30818?t[2]:void 0};function kt(e,t){if(e.tag!==t.tag)return!1;if(e.value===t.value)return!0;let s=e.tag==="a"?Tt(e.value):void 0;return s!==void 0&&s===Tt(t.value)}var D=(e,t)=>e.items.some(s=>kt(s,t)),N=(e,t)=>/^\d+:/.test(e)?{tag:"a",value:e,relay:t}:{tag:"e",value:e,relay:t},et=(e,t)=>Math.max(t,e.created_at+1),Xt=e=>e.relay?[e.tag,e.value,e.relay]:[e.tag,e.value];function $t(e,t,s){let r=y(e);return r&&D(r,t)?e:{...e,created_at:et(e,s),tags:[...e.tags,Xt(t)]}}function xt(e,t,s){let r=e.tags.filter(([i,o])=>!((i==="a"||i==="e")&&o&&kt({tag:i,value:o},t)));return{...e,created_at:et(e,s),tags:r}}var Et=(e,t)=>({kind:10003,pubkey:e,created_at:t,content:"",tags:[]}),At=(e,t)=>{let s=St(e,{foldAccents:!0,punctuation:"separate"});return`${C}:${s||t}`},Kt=e=>{let t=ht.find(s=>e.dTag.startsWith(`${s}:`));return t?e.dTag.slice(t.length+1).match(/^([^:]+):./)?.[1]:void 0},Zt=e=>e.startsWith(`${C}:`)?`${pt}:${e.slice(C.length+1)}`:void 0,G=(e,t,s=r=>r.title)=>{let r=t.trim().toLowerCase();return e.find(i=>s(i)?.trim().toLowerCase()===r)};function st(e,t){let s=[["d",e.dTag],["title",e.title]];return e.description&&s.push(["description",e.description]),{kind:e.kind??30003,pubkey:e.pubkey,created_at:t,content:"",tags:s}}var It=(e,t)=>({kind:5,pubkey:e.pubkey,created_at:et(e.event,t),content:"",tags:[["a",e.address],["k",String(e.kind)]]});function te(e){let t=new Map;for(let s of e){if(s.kind!==5)continue;let r=s.tags.filter(([i,o])=>i==="a"&&o?.split(":")[1]===s.pubkey).map(([,i])=>i??"");for(let i of r)t.set(i,Math.max(t.get(i)??0,s.created_at))}return t}function Nt(e){let t=new Map;for(let r of e){let i=y(r),o=i&&t.get(i.address);i&&(!o||i.createdAt>o.createdAt)&&t.set(i.address,i)}let s=te(e);return[...t.values()].filter(r=>r.createdAt>(s.get(r.address)??-1)).sort((r,i)=>+(i.kind===10003)-+(r.kind===10003)||(r.title??r.dTag).localeCompare(i.title??i.dTag))}function q(e,t,s=h){if(s.standard!==10003||e.some(i=>i.kind===10003&&i.pubkey===t))return e;let r=y(Et(t,0));return r?[r,...e]:e}var ee=(e,t)=>e.map(s=>({dTag:s.dTag??`${C}:${t}:${s.id}`,label:s.label})),$=e=>e?ee(e.lists??[],e.listType??e.id):[];function rt(e,t){let[s,r="",...i]=e.split(":"),o=i.join(":");return Number(s)===10003?y(Et(r,0)):!Lt.includes(Number(s))||!r||!o?null:y(st({pubkey:r,dTag:o,title:t??o,kind:Number(s)},0))}function Ot(e,t,s,r=h){let i=t.flatMap(n=>{let a=k(r.set,s,n.dTag),U=Zt(n.dTag),Ht=U&&k(r.set,s,U),dt=e.find(Z=>Z.address===a)??e.find(Z=>Z.address===Ht)??rt(a,n.label);return dt?[dt]:[]}),o=new Set(i.map(n=>n.address));return[...i,...e.filter(n=>!o.has(n.address))]}function Dt(e){let t=e.tags.find(s=>s[0]==="d")?.[1];return e.kind>=3e4&&e.kind<4e4&&t!==void 0?N(k(e.kind,e.pubkey,t)):e.id?N(e.id):void 0}function it(e){if(Array.isArray(e))return e.flatMap(it);if(typeof e=="string")return/^30818:[^:]+:.+/.test(e)?[N(e)]:[];if(!e||typeof e!="object")return[];let t=e,s=t.wikiEntity??{pubkey:t.resolvedPubkey??t.pubkey,dTag:t.dTag};return s.pubkey&&s.dTag?[N(k(30818,s.pubkey,s.dTag))]:[]}var ot=()=>Math.floor(Date.now()/1e3),Mt=(e,t)=>ct(e,t.relays??R);async function B(e,t={}){let s=t.listKind??h,r=await Mt(e,t),i=s.standard?[s.standard,s.set]:[s.set],o=await F([{kinds:i,authors:[e]},{kinds:[5],authors:[e],"#k":[String(s.set)]}],r,{waitForAll:!0,complete:!0});return q(Nt(o),e,s)}async function Pt(e={}){return B(await L(),e)}async function Rt(e,t){let s=e.dTag!==""?{kinds:[e.kind],authors:[e.pubkey],"#d":[e.dTag]}:{kinds:[e.kind],authors:[e.pubkey]};return(await F(s,await Mt(e.pubkey,t),{waitForAll:!0,complete:!0})).reduce((i,o)=>o.created_at>i.created_at?o:i,e.event)}var T=e=>({success:!1,error:e instanceof Error?e:new Error(String(e))});async function Ft(e,t){try{let s=await ut(e.pubkey,t.relays??R),r=e.tags.filter(n=>n.length>0),{signedEvent:i,publishResults:o}=await ft({...e,tags:r},s);return o.success===0?T(new Error("No relay accepted the event")):{success:!0,data:i}}catch(s){return T(s)}}async function Ct(e,t){let s=await Ft(e,t);if(!s.success)return s;let r=y(s.data);return r?{success:!0,data:r}:T(new Error("Not a list event"))}var Bt=(e,t,s={})=>z(e,[t],s);async function z(e,t,s={}){try{let r=await Rt(e,s),i=ot(),o=t.reduce((a,U)=>$t(a,U,i),r),n=o===r&&r.created_at>0&&y(r);return n?{success:!0,data:n}:Ct({...o,created_at:Math.max(i,r.created_at+1)},s)}catch(r){return T(r)}}async function Y(e,t,s={}){try{let r=await Rt(e,s);return Ct(xt(r,t,ot()),s)}catch(r){return T(r)}}async function H(e,t={}){try{let s=await L(),r=At(e.title,Math.random().toString(36).slice(2,8)),i=(t.listKind??h).set,o=y(st({...e,pubkey:s,dTag:r,kind:i},0));return o?z(o,e.items??[],t):T(new Error("Not a list event"))}catch(s){return T(s)}}async function jt(e,t={}){if(e.dTag==="")return T(new Error("Only sets can be deleted"));let s=await Ft(It(e,ot()),t);return s.success?{success:!0,data:void 0}:s}var nt="new:",Ut=e=>e.address??`${nt}${e.title??""}`,J=e=>(Array.isArray(e)?e:[]).filter(t=>typeof t=="string"&&t.length>0).map(t=>t.startsWith(nt)?{title:t.slice(nt.length)}:{address:t});async function at(e,t){let s=e?.metadata?.saveField;if(typeof s!="string")return $(t);let r=t?.fields.find(n=>n.id===s),i=r?.metadata?.wikiEntity??r?.metadata?.entityManifest,o=vt();return!i||!o?[]:$(await o.resolve(i).catch(()=>{}))}function se(e,t){let s=e.metadata?.saveField;if(typeof s=="string")return it(t.formData[s]);let r=t.events[0]&&Dt(t.events[0]);return r?[r]:[]}async function re(e,t,s={}){if(t.length===0||e.length===0)return;let r=o=>s.presets?.find(n=>s.pubkey&&k(30003,s.pubkey,n.dTag)===o)?.label,i=[];for(let o of e){let n=o.address?rt(o.address,o.title??r(o.address)):null,a=n?await z(n,t,s):await H({title:o.title??"",items:t},s);a.success||i.push(`${o.title??o.address}: ${a.error.message}`)}if(i.length>0)throw new Error(`Saving to lists failed (${i.join("; ")})`)}var Te=e=>({id:e.id??`${e.saveField??"post"}_lists`,type:"string",uiPlugin:"list",mapTo:{kind:1,target:"tag",tagName:"lists"},required:e.required,metadata:{label:e.label,...e.saveField?{saveField:e.saveField}:{}}}),Wt={id:"list",type:"string",serializeValue:()=>"",formatValue:e=>J(e).map(t=>t.title??t.address).join(", "),afterPublish:async(e,t,s)=>{let r=t.metadata?.relays;await re(J(e),se(t,s),{relays:Array.isArray(r)?r:void 0,presets:await at(t,s.manifest),pubkey:s.pubkey})}};var b=(e,t)=>e.title??(e.kind===10003?t.bookmarks:t.untitled);function M(e,t){let s=new Map;for(let r of e){let i=b(r,t).toLowerCase();s.set(i,(s.get(i)??0)+1)}return new Map(e.map(r=>{let i=b(r,t),o=(s.get(i.toLowerCase())??0)>1?Kt(r):void 0;return[r.address,o?t.titleWithType(i,o):i]}))}var x={pubkey:"",lists:null,waitingForSigner:!1,error:""},ie=2e4,Gt=Symbol("timed out"),oe=(e,t)=>new Promise((s,r)=>{let i=setTimeout(()=>r(Gt),t);e.then(o=>{clearTimeout(i),s(o)},o=>{clearTimeout(i),r(o)})}),qt=e=>e instanceof Error?e.message:String(e);async function Q(e,t,s,r,i=h){if(r){s({...x,pubkey:r}),await Vt(r,{relays:e,listKind:i},t,s);return}if(!W()){s({error:t.noSigner});return}s({...x,waitingForSigner:!0});let o=L(),n;try{n=await oe(o,ie)}catch(a){if(a!==Gt){s({waitingForSigner:!1,error:t.failed(qt(a))});return}if(mt(),s({waitingForSigner:!1,error:t.signerNoAnswer}),n=await o.catch(()=>""),!n)return}s({pubkey:n,waitingForSigner:!1,error:""}),await Vt(n,{relays:e,listKind:i},t,s)}async function Vt(e,t,s,r){try{r({lists:await B(e,t)})}catch(i){r({error:s.failed(qt(i))})}}var j=(e,t,s=h)=>e.pubkey?Ot(e.lists??q([],e.pubkey,s),t,e.pubkey,s):[];var E={save:"Save",saved:"Saved",bookmarks:"Bookmarks",untitled:"Untitled list",loading:"Loading your lists\u2026",waitingForSigner:"Waiting for your signer\u2026",signerNoAnswer:"Your signer didn't answer. Check it for a pending request, then try again.",retry:"Try again",noSigner:"Sign in with a Nostr signer to use lists.",itemCount:e=>e===1?"1 item":`${e} items`,newListPlaceholder:"New list",createList:"Create",creating:"Creating\u2026",close:"Close",emptyList:"Nothing saved yet",noLists:"No lists yet",remove:"Remove",deleteList:"Delete list",confirmDelete:e=>`Delete the list "${e}"?`,unknownItem:e=>e,fieldHint:"Saved to the lists you tick when you publish. Lists for its type come first.",titleWithType:(e,t)=>`${e} (${t})`,newListChoice:e=>`${e} (new)`,addNewList:"Add",failed:e=>`Failed: ${e}`};function X(e,t,s){return e.error?l`<div class="str-message str-error" part="error">
      ${e.error}
      <button type="button" class="str-button str-small" part="button" @click=${s}>${t.retry}</button>
    </div>`:e.waitingForSigner?l`<div class="str-hint">${t.waitingForSigner}</div>`:e.lists?p:l`<div class="str-hint">${t.loading}</div>`}var P=gt`
  :host {
    display: inline-block;
    position: relative;
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface);
  }

  .save-btn[aria-pressed='true'] {
    background: var(--str-color-secondary-container);
    border-color: transparent;
    color: var(--str-color-on-secondary-container);
  }

  .panel {
    position: absolute;
    z-index: 10;
    top: calc(100% + 0.25rem);
    left: 0;
    min-width: 16rem;
    padding: var(--str-space-3);
    border: 0;
    gap: var(--str-space-2);
  }

  /* Shown as a popover (top layer): placed by <str-list-save> next to its button */
  .panel[popover] {
    position: fixed;
    inset: auto;
    margin: 0;
    color: inherit;
    max-height: calc(100vh - 1rem);
    overflow: auto;
  }
  /* In a view's header the button sits at the right edge: open the panel leftwards */
  :host(.view-action) .panel {
    left: auto;
    right: 0;
  }

  .list-option {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.25rem;
    cursor: pointer;
  }

  .count {
    margin-left: auto;
  }

  .new-list .str-input {
    flex: 1;
    min-width: 0;
    min-height: 2.25em;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
  }

  /* <str-list-view>, <str-list-input> */
  :host(str-list-view),
  :host(str-list-input) {
    display: block;
  }

  .list {
    margin-bottom: 1rem;
  }

  .list-header {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
  }

  .list-header h3 {
    margin: 0 0 0.375rem;
    font-size: var(--str-text-lg);
    font-weight: 500;
  }

  .list-description {
    margin: 0 0 0.375rem;
    color: var(--str-color-on-surface-variant);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.25rem 0;
    border-bottom: 1px solid var(--str-color-outline-variant);
  }

  .item-title {
    flex: 1;
    padding: 0;
    border: 0;
    background: none;
    color: var(--str-color-primary);
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
`;var w=function(e,t,s,r){var i=arguments.length,o=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,s):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,s,r);else for(var a=e.length-1;a>=0;a--)(n=e[a])&&(o=(i<3?n(o):i>3?n(t,s,o):n(t,s))||o);return i>3&&o&&Object.defineProperty(t,s,o),o},f=class extends I{constructor(){super(...arguments),this.value=null,this.field=null,this.messages={},this._my=x,this._presets=[],this._newTitle="",this._loads=0}static{this.styles=[...K,P]}get _m(){return{...E,...this.messages}}get _choices(){return J(this.value)}updated(t){(t.has("field")||t.has("manifest"))&&at(this.field,this.manifest).then(s=>{this._presets=s})}firstUpdated(){this._load()}willUpdate(t){t.has("pubkey")&&this.pubkey&&this.pubkey!==this._my.pubkey&&this.hasUpdated&&this._load()}_load(){let t=this.field?.metadata?.relays,s=++this._loads;return Q(t,this._m,r=>{s===this._loads&&(this._my={...this._my,...r})},this.pubkey)}_emit(t){this.value=t.length>0?t.map(Ut):null,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:this.value},bubbles:!0,composed:!0}))}_toggle(t,s){let r=this._choices.filter(i=>i.address!==t.address);this._emit(s?[...r,{address:t.address}]:r)}_addNew(t){t.preventDefault();let s=this._newTitle.trim();if(!s||this._choices.some(i=>!i.address&&i.title===s))return;this._newTitle="";let r=G(j(this._my,this._presets),s,i=>b(i,this._m));if(r){this._choices.some(i=>i.address===r.address)||this._toggle(r,!0);return}this._emit([...this._choices,{title:s}])}render(){let t=this._m,s=new Set(this._choices.map(n=>n.address)),r=this._choices.filter(n=>!n.address&&n.title),i=j(this._my,this._presets),o=M(i,t);return l`
      ${i.map(n=>l`<label class="list-option">
          <input
            type="checkbox"
            .checked=${s.has(n.address)}
            @change=${a=>this._toggle(n,a.target.checked)}
          />
          <span>${o.get(n.address)}</span>
          <span class="count str-badge" part="badge">${t.itemCount(n.items.length)}</span>
        </label>`)}
      ${r.map(n=>l`<label class="list-option">
          <input
            type="checkbox"
            checked
            @change=${()=>this._emit(this._choices.filter(a=>a.title!==n.title||a.address))}
          />
          <span>${t.newListChoice(n.title??"")}</span>
        </label>`)}
      ${X(this._my,t,()=>{this._load()})}
      <form class="new-list str-toolbar" @submit=${this._addNew}>
        <input
          class="str-input"
          part="input"
          .value=${this._newTitle}
          placeholder=${t.newListPlaceholder}
          aria-label=${t.newListPlaceholder}
          @input=${n=>{this._newTitle=n.target.value}}
        />
        <button type="submit" class="str-button str-small" part="button" ?disabled=${!this._newTitle.trim()}>${t.addNewList}</button>
      </form>
      <div class="str-hint">${t.fieldHint}</div>
    `}};w([d({attribute:!1})],f.prototype,"value",void 0);w([d({attribute:!1})],f.prototype,"field",void 0);w([d({attribute:!1})],f.prototype,"manifest",void 0);w([d({attribute:!1})],f.prototype,"pubkey",void 0);w([d({type:Object})],f.prototype,"messages",void 0);w([c()],f.prototype,"_my",void 0);w([c()],f.prototype,"_presets",void 0);w([c()],f.prototype,"_newTitle",void 0);f=w([A("str-list-input")],f);var m=function(e,t,s,r){var i=arguments.length,o=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,s):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,s,r);else for(var a=e.length-1;a>=0;a--)(n=e[a])&&(o=(i<3?n(o):i>3?n(t,s,o):n(t,s))||o);return i>3&&o&&Object.defineProperty(t,s,o),o},u=class extends I{constructor(){super(...arguments),this.target="",this.messages={},this.listKind=h,this._open=!1,this._my=x,this._busy="",this._error="",this._newTitle="",this._placePanel=()=>{let t=this.renderRoot.querySelector(".panel"),s=this.renderRoot.querySelector(".save-btn");if(!t||!s||typeof t.showPopover!="function")return;t.matches(":popover-open")||t.showPopover();let{top:r,left:i}=yt(s.getBoundingClientRect(),t.getBoundingClientRect(),{width:window.innerWidth,height:window.innerHeight});t.style.top=`${r}px`,t.style.left=`${i}px`,t.style.right="auto"},this._loads=0}static{this.styles=[...K,P]}get _m(){return{...E,...this.messages}}get _item(){return N(this.target,this.relay)}get _lists(){let t=this.listKind===h?$(this.manifest):[];return j(this._my,t,this.listKind)}updated(t){if(t.has("target")&&t.get("target")!==void 0&&(this._loads++,this._my=x,this._open&&this._load()),t.has("_open")){let s=this._open?window.addEventListener:window.removeEventListener;s("scroll",this._placePanel,!0),s("resize",this._placePanel)}this._open&&this._placePanel()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("scroll",this._placePanel,!0),window.removeEventListener("resize",this._placePanel)}async _toggleOpen(){this._open=!this._open,this._open&&!this._my.lists&&!this._my.waitingForSigner&&await this._load()}_load(){let t=++this._loads;return Q(this.relays,this._m,s=>{t===this._loads&&(this._my={...this._my,...s})},void 0,this.listKind)}_published(t){let s=this._my.lists??[];this._my={...this._my,lists:s.some(r=>r.address===t.address)?s.map(r=>r.address===t.address?t:r):[...s,t]},this.dispatchEvent(new CustomEvent("str-list-change",{detail:{list:t},bubbles:!0,composed:!0}))}async _toggle(t){this._busy=t.address,this._error="";let s={relays:this.relays,listKind:this.listKind},r=D(t,this._item)?await Y(t,this._item,s):await Bt(t,this._item,s);this._busy="",r.success?this._published(r.data):this._error=this._m.failed(r.error.message)}async _create(t){t.preventDefault();let s=this._newTitle.trim();if(!s)return;let r=G(this._lists,s,o=>b(o,this._m));if(r){this._newTitle="",D(r,this._item)||await this._toggle(r);return}this._busy="new",this._error="";let i=await H({title:s,items:[this._item]},{relays:this.relays,listKind:this.listKind});this._busy="",i.success?(this._newTitle="",this._published(i.data)):this._error=this._m.failed(i.error.message)}_renderPanel(){let t=this._m,s=this._item,r=this._lists,i=M(r,t);return l`
      <div class="panel str-menu" part="menu" popover="manual" role="dialog" aria-label=${t.save}>
        ${this._error?l`<div class="str-message str-error" part="error">${this._error}</div>`:p}
        ${r.map(o=>l`
            <label class="list-option">
              <input
                type="checkbox"
                .checked=${D(o,s)}
                ?disabled=${this._busy!==""||!this._my.lists}
                @change=${()=>this._toggle(o)}
              />
              <span>${i.get(o.address)}</span>
              <span class="count str-badge" part="badge">${t.itemCount(o.items.length)}</span>
            </label>
          `)}
        ${X(this._my,t,()=>{this._load()})}
        ${this._my.lists?l`<form class="new-list str-toolbar" @submit=${this._create}>
                <input
                  class="str-input"
                  part="input"
                  .value=${this._newTitle}
                  placeholder=${t.newListPlaceholder}
                  aria-label=${t.newListPlaceholder}
                  @input=${o=>{this._newTitle=o.target.value}}
                />
                <button type="submit" class="str-button str-small" part="button" ?disabled=${this._busy!==""||!this._newTitle.trim()}>
                  ${this._busy==="new"?t.creating:t.createList}
                </button>
              </form>`:p}
        <div class="actions">
          <button type="button" class="str-button str-small" part="button" @click=${this._toggleOpen}>${t.close}</button>
        </div>
      </div>
    `}render(){if(!this.target)return p;let t=(this._my.lists??[]).some(s=>D(s,this._item));return l`
      <button
        type="button"
        class="save-btn str-button str-small"
        part="button"
        aria-pressed=${t?"true":"false"}
        aria-expanded=${this._open?"true":"false"}
        @click=${this._toggleOpen}
      >
        ${t?`\u2605 ${this._m.saved}`:`\u2606 ${this._m.save}`}
      </button>
      ${this._open?this._renderPanel():p}
    `}};m([d()],u.prototype,"target",void 0);m([d()],u.prototype,"relay",void 0);m([d({type:Array})],u.prototype,"relays",void 0);m([d({attribute:!1})],u.prototype,"manifest",void 0);m([d({type:Object})],u.prototype,"messages",void 0);m([d({attribute:!1})],u.prototype,"listKind",void 0);m([c()],u.prototype,"_open",void 0);m([c()],u.prototype,"_my",void 0);m([c()],u.prototype,"_busy",void 0);m([c()],u.prototype,"_error",void 0);m([c()],u.prototype,"_newTitle",void 0);u=m([A("str-list-save")],u);var zt=e=>{let t=e.match(/^(\d+):([^:]*):(.*)$/);return t?{kind:Number(t[1]),pubkey:t[2]??"",dTag:t[3]??""}:null},lt=(e,t)=>e.tags.find(s=>s[0]===t)?.[1];function ne(e){let t=lt(e,"title")||lt(e,"d");if(t)return t;let s=e.content.trim().replace(/\s+/g," ");return s.length>80?`${s.slice(0,79)}\u2026`:s}function ae(e){let t=[],s=[],r=[];for(let i of e){if(i.tag==="e"){s.push(i.value);continue}let o=zt(i.value);o&&(o.kind===30818?t.push(o.dTag):r.push({kinds:[o.kind],authors:[o.pubkey],"#d":[o.dTag]}))}return t.length>0&&r.push({kinds:[30818],"#d":t}),s.length>0&&r.push({ids:s}),r}function le(e,t){let s=e.tag==="a"?zt(e.value):null;return t.filter(i=>e.tag==="e"?i.id===e.value:!s||i.kind!==s.kind||lt(i,"d")!==s.dTag?!1:s.kind===30818||i.pubkey===s.pubkey).reduce((i,o)=>!i||o.created_at>i.created_at?o:i,void 0)}async function Yt(e,t=R){let s=ae(e),r=new Map;if(s.length===0)return r;let i=await F(s,t,{waitForAll:!0});for(let o of e){let n=le(o,i);n&&r.set(o.value,ne(n))}return r}var v=function(e,t,s,r){var i=arguments.length,o=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,s):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,s,r);else for(var a=e.length-1;a>=0;a--)(n=e[a])&&(o=(i<3?n(o):i>3?n(t,s,o):n(t,s))||o);return i>3&&o&&Object.defineProperty(t,s,o),o},_=class extends I{constructor(){super(...arguments),this.address="",this.messages={},this._lists=null,this._titles=new Map,this._me="",this._busy=!1,this._error=""}static{this.styles=[...K,P]}get _m(){return{...E,...this.messages}}updated(t){(t.has("address")||t.has("relays"))&&this._load()}async _load(){this._lists=null,this._error="";let t={relays:this.relays};try{this._me=W()?await L().catch(()=>""):"";let s=this.address.split(":")[1];if(!this.address&&!this._me){this._error=this._m.noSigner;return}let r=s?await B(s,t):await Pt(t);this._lists=this.address?r.filter(i=>i.address===this.address):r,this._titles=await Yt(this._lists.flatMap(i=>i.items),this.relays)}catch(s){this._error=this._m.failed(s instanceof Error?s.message:String(s))}}_changed(t,s=!1){this._lists=(this._lists??[]).flatMap(r=>r.address!==t.address?[r]:s?[]:[t]),this.dispatchEvent(new CustomEvent("str-list-change",{detail:s?{list:t,deleted:s}:{list:t},bubbles:!0,composed:!0}))}async _remove(t,s){this._busy=!0;let r=await Y(t,s,{relays:this.relays});this._busy=!1,r.success?this._changed(r.data):this._error=this._m.failed(r.error.message)}async _delete(t){if(!confirm(this._m.confirmDelete(b(t,this._m))))return;this._busy=!0;let s=await jt(t,{relays:this.relays});this._busy=!1,s.success?this._changed(t,!0):this._error=this._m.failed(s.error.message)}_select(t,s,r){this.dispatchEvent(new CustomEvent("str-list-item-select",{detail:{item:s,list:t,title:r},bubbles:!0,composed:!0}))}_renderList(t){let s=this._m,r=t.pubkey===this._me;return l`
      <section class="list" part="card">
        <div class="list-header" part="header">
          <h3>${M(this._lists??[],s).get(t.address)??b(t,s)}</h3>
          <span class="count str-badge" part="badge">${s.itemCount(t.items.length)}</span>
          ${r&&t.kind===30003?l`<button class="str-button str-text str-small str-danger" part="button" ?disabled=${this._busy} @click=${()=>this._delete(t)}>
                  ${s.deleteList}
                </button>`:p}
        </div>
        ${t.description?l`<p class="list-description">${t.description}</p>`:p}
        ${t.items.length===0?l`<div class="str-hint">${s.emptyList}</div>`:l`<ul>
                ${t.items.map(i=>{let o=this._titles.get(i.value)??s.unknownItem(i.value);return l`<li>
                    <button class="item-title" @click=${()=>this._select(t,i,o)}>
                      ${o}
                    </button>
                    ${r?l`<button
                          class="str-button str-text str-small"
                          part="button"
                          ?disabled=${this._busy}
                          @click=${()=>this._remove(t,i)}
                        >
                            ${s.remove}
                          </button>`:p}
                  </li>`})}
              </ul>`}
      </section>
    `}render(){let t=this._m;if(this._error&&!this._lists)return l`<div class="str-message str-error" part="error">${this._error}</div>`;if(!this._lists)return l`<div class="str-hint">${t.loading}</div>`;let s=this._lists.filter(r=>r.items.length>0||r.createdAt>0);return l`
      ${this._error?l`<div class="str-message str-error" part="error">${this._error}</div>`:p}
      ${s.length===0?l`<div class="str-hint">${t.noLists}</div>`:s.map(r=>this._renderList(r))}
    `}};v([d()],_.prototype,"address",void 0);v([d({type:Array})],_.prototype,"relays",void 0);v([d({type:Object})],_.prototype,"messages",void 0);v([c()],_.prototype,"_lists",void 0);v([c()],_.prototype,"_titles",void 0);v([c()],_.prototype,"_me",void 0);v([c()],_.prototype,"_busy",void 0);v([c()],_.prototype,"_error",void 0);_=v([A("str-list-view")],_);_t.register({...Wt,inputTagName:"str-list-input"});bt({tagName:"str-list-save",matches:e=>$(e).length>0});wt({kinds:[10003,30003],tagName:"str-list-view"});export{h as a,de as b,D as c,N as d,Nt as e,B as f,Pt as g,Bt as h,Y as i,H as j,jt as k,se as l,re as m,Te as n,Wt as o,E as p,f as q,u as r,_ as s};
//# sourceMappingURL=chunk-HB6Q4VBJ.js.map
