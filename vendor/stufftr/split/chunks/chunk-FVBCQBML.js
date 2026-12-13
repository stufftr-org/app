import{a as T,c as B,e as x}from"./chunk-FUW42VKJ.js";import{a as E,f as C,g as A,i as _,q as z,r as D,s as N,t as F,u as M}from"./chunk-EQYRRVV4.js";import{b as H,h as j,k as K}from"./chunk-RHOZB4ER.js";import{l as O}from"./chunk-32VBOCWE.js";import{L as $,N as w,a as v,b as a,f as c,h as g,i as p,j as u}from"./chunk-RAW67ZOH.js";import{D as L,h as P}from"./chunk-UM4QNRHE.js";var U={dropped:(r,t)=>`${r} no longer has ${t} of your events.`,sendAgain:"Send them again",otherRelay:"Use another relay",findRelay:"Find a relay",dismiss:"Dismiss",mute:"Stop checking this relay",checkNow:"Check now",checking:"Checking your relays\u2026",lastChecked:r=>r?`Relays last checked ${r.toLocaleString()}`:"Relays not checked yet",sending:"Sending\u2026",optionalHeading:"Also send these older copies? Only if you know they are your latest.",kinds:{profile:"Profile",follows:"Follow list",relays:"Relay list",other:"Event"},confirm:"Send",sent:(r,t)=>t?`Sent ${r}, ${t} failed.`:`Sent ${r} again.`,skippedNewer:r=>`${r} left out: a newer version is on your relays.`};var G=r=>`stufftr:relay-health:${r}`;function y(r){try{P();let t=JSON.parse(localStorage.getItem(G(r))??"{}");return{dismissed:{},muted:[],...t}}catch{return{dismissed:{},muted:[]}}}function S(r,t){try{localStorage.setItem(G(r),JSON.stringify(t))}catch{}}var R=r=>r.missing.map(t=>t.id).sort().join(","),I=(r,t)=>r.dismissed[t.relay]===R(t);var V=v`
  :host {
    display: block;
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface);
  }
  .relay {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-2);
    margin-bottom: var(--str-space-2);
  }
  .status {
    justify-content: space-between;
    margin-bottom: var(--str-space-2);
  }
  .note {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }
  .optional {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-1);
  }
  label {
    display: flex;
    gap: var(--str-space-2);
    align-items: center;
  }
`;var m=function(r,t,e,s){var o=arguments.length,i=o<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(r,t,e,s);else for(var l=r.length-1;l>=0;l--)(n=r[l])&&(i=(o<3?n(i):o>3?n(t,e,i):n(t,e))||i);return o>3&&i&&Object.defineProperty(t,e,i),i},h=class extends w{constructor(){super(...arguments),this.showStatus=!1,this.referenced=!1,this.messages={},this._rows=new Map,this._checking=!1,this._prefsVersion=0}static{this.styles=[...$,V]}get _m(){return{...U,...this.messages}}connectedCallback(){super.connectedCallback(),this._checkIfDue()}get _pubkey(){return this.pubkey??L()}async _checkIfDue(){let t=this._pubkey;if(!this.store||!t)return;let e=Math.floor(Date.now()/1e3);!z(y(t).lastCheck,e,this.every)||!H()||await this.check()}async check(){let t=this._pubkey;if(!this.store||!t||this._checking)return;this._checking=!0;let e=y(t);try{let s=(await D(this.store,t)).filter(o=>!e.muted.includes(o));this.report=await N(this.store,t,{relays:s,since:e.lastCheck,referenced:this.referenced}),S(t,{...y(t),lastCheck:this.report.checkedAt}),this._rows=new Map}catch{}finally{this._checking=!1}}_remember(t){let e=this._pubkey;e&&(S(e,t(y(e))),this._prefsVersion++)}_dismiss(t){this._remember(e=>({...e,dismissed:{...e.dismissed,[t.relay]:R(t)}}))}_mute(t){this._remember(e=>({...e,muted:[...new Set([...e.muted,t.relay])]}))}_setRow(t,e){this._rows=new Map(this._rows).set(t,e)}_reportFor(t){let e=this.report?.relays.find(s=>s.relay===t);return e&&this.report?{...this.report,relays:[e]}:void 0}async _sendAgain(t){let e=this._reportFor(t);if(!e)return;this._setRow(t,{step:"busy"});let s=await F(e);s.items.some((i,n)=>!s.ticked[n]&&s.states[n]==="none")?this._setRow(t,{step:"choose",plan:s}):await this._send(t,s)}async _send(t,e){this._setRow(t,{step:"busy"});let s=await M(e),o=new Set(s.filter(b=>b.status!=="failed").map(b=>b.eventId)).size,i=new Set(s.filter(b=>b.status==="failed").map(b=>b.eventId)).size,n=e.states.filter(b=>b==="newer").length,l=this._m,k=[l.sent(o,i),n?l.skippedNewer(n):""].join(" ").trim();this._setRow(t,{step:"done",text:k})}_toggle(t,e,s,o){let i=e.ticked.map((n,l)=>l===s?o:n);this._setRow(t,{step:"choose",plan:{...e,ticked:i}})}_otherRelay(t){this.dispatchEvent(new CustomEvent("relay-health-other",{detail:{relay:t.relay,missing:t.missing},bubbles:!0,composed:!0}))}_renderChoose(t,e){let s=this._m;return a`<div class="optional" part="content">
      <span>${s.optionalHeading}</span>
      ${e.items.map((o,i)=>o.kind!=="other"&&e.states[i]==="none"?a`<label part="label"
              ><input
                type="checkbox"
                .checked=${e.ticked[i]??!1}
                @change=${n=>this._toggle(t,e,i,n.target.checked)}
              />${s.kinds[o.kind]}</label
            >`:c)}
      <div class="str-toolbar" part="actions">
        <button
          class="str-button str-filled str-small"
          part="button primary"
          @click=${()=>this._send(t,e)}
        >
          ${s.confirm}
        </button>
      </div>
    </div>`}_renderActions(t){let e=this._m;return a`<div class="str-toolbar" part="actions">
      <button
        class="str-button str-filled str-small"
        part="button primary"
        @click=${()=>this._sendAgain(t.relay)}
      >
        ${e.sendAgain}
      </button>
      <button class="str-button str-small" part="button" @click=${()=>this._otherRelay(t)}>
        ${e.otherRelay}
      </button>
      ${this.relayPage?a`<a
              class="str-button str-text str-small"
              part="button"
              href=${this.relayPage}
              target="_blank"
              rel="noopener"
              >${e.findRelay}</a
            >`:c}
      <button class="str-button str-text str-small" part="button" @click=${()=>this._dismiss(t)}>
        ${e.dismiss}
      </button>
      <button class="str-button str-text str-small" part="button" @click=${()=>this._mute(t)}>
        ${e.mute}
      </button>
    </div>`}_renderRelay(t){let e=this._m,s=this._rows.get(t.relay)??{step:"idle"};return a`<div class="relay str-message str-warning" part="card">
      <span part="title">${e.dropped(t.relay,t.missing.length)}</span>
      ${s.step==="idle"?this._renderActions(t):c}
      ${s.step==="busy"?a`<span part="hint">${e.sending}</span>`:c}
      ${s.step==="choose"?this._renderChoose(t.relay,s.plan):c}
      ${s.step==="done"?a`<span part="hint">${s.text}</span>`:c}
    </div>`}_renderStatus(t){let e=this._m,s=t.lastCheck?new Date(t.lastCheck*1e3):void 0;return a`<div class="status str-toolbar" part="header">
      <span class="note" part="hint">${this._checking?e.checking:e.lastChecked(s)}</span>
      <button
        class="str-button str-text str-small"
        part="button"
        ?disabled=${this._checking||!this.store}
        @click=${()=>this.check()}
      >
        ${e.checkNow}
      </button>
    </div>`}render(){let t=this._pubkey,e=t?y(t):{dismissed:{},muted:[]};this._prefsVersion;let s=(this.report?.relays??[]).filter(o=>o.answered&&o.missing.length>0&&!e.muted.includes(o.relay)&&!I(e,o));return s.length===0&&!this.showStatus?c:a`<div part="container">
      ${this.showStatus?this._renderStatus(e):c}
      ${s.map(o=>this._renderRelay(o))}
    </div>`}};m([p({attribute:!1})],h.prototype,"store",void 0);m([p({attribute:!1})],h.prototype,"report",void 0);m([p()],h.prototype,"pubkey",void 0);m([p({attribute:"relay-page"})],h.prototype,"relayPage",void 0);m([p({type:Number})],h.prototype,"every",void 0);m([p({type:Boolean,attribute:"show-status"})],h.prototype,"showStatus",void 0);m([p({type:Boolean})],h.prototype,"referenced",void 0);m([p({type:Object,attribute:!1})],h.prototype,"messages",void 0);m([u()],h.prototype,"_rows",void 0);m([u()],h.prototype,"_checking",void 0);m([u()],h.prototype,"_prefsVersion",void 0);h=m([g("str-post-relay-health")],h);var W=r=>r<1024?`${r} B`:r<1048576?`${Math.round(r/1024)} KB`:r<1073741824?`${(r/1024/1024).toFixed(1)} MB`:`${(r/1024/1024/1024).toFixed(1)} GB`,q={heading:"Storage on this device",used:(r,t)=>`${r} used of ${t} available`,unknownUsage:"This browser does not say how much space is used.",persisted:"This browser keeps the data.",persist:"Keep data on this device",evictionNote:"Browsers may clear this site's data when they were not asked to keep it: all of it at once, the outbox too. Safari clears it after 7 days without use unless the app is installed on the home screen.",categories:{own:"Your events",referenced:"Events you responded to",followed:"People you follow",conversation:"Open conversations",seen:"Other events you read"},outbox:"Outbox (drafts and posts not sent yet)",amount:(r,t)=>`${r} \xB7 ${t}`,alwaysKept:"Always kept",kept:{},free:"Free space",confirmFree:(r,t,e)=>r==="own"||r==="referenced"?`Remove these ${t} events (${e}) from this device? Relays hold copies of some; for the rest this device may have the only copy, and removing them loses them.`:`Remove ${t} events (${e}) from this device? They are read from relays again when needed.`,limit:r=>`Limit ${r}`,limitLabel:"Limit",overLimit:r=>r==="own"||r==="referenced"?"Over the limit: the rest is kept until relays hold copies (relay health checks them).":"Over the limit: the least recently read go first.",remove:"Remove",removeHeld:"Remove those relays hold",removeAll:"Remove all, also the only copies",cancel:"Cancel",freed:(r,t)=>`Removed ${r} events (${t}).`,size:W};var Y=v`
  :host {
    display: block;
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface);
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--str-space-2);
    padding-inline: 0;
  }
  .label {
    flex: 1;
  }
  .amount,
  .note {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }
  .summary {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-2);
    margin-bottom: var(--str-space-3);
  }
  .confirm,
  .full {
    flex-basis: 100%;
  }
  .limit {
    display: flex;
    align-items: center;
    gap: var(--str-space-1);
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }
  .limit input {
    width: 5rem;
  }
`;var f=function(r,t,e,s){var o=arguments.length,i=o<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(r,t,e,s);else for(var l=r.length-1;l>=0;l--)(n=r[l])&&(i=(o<3?n(i):o>3?n(t,e,i):n(t,e))||i);return o>3&&i&&Object.defineProperty(t,e,i),i},J=1024*1024,d=class extends w{constructor(){super(...arguments),this.messages={},this._usage=_(),this._outbox={count:0,bytes:0},this._kept=[],this._result=""}static{this.styles=[...$,Y]}get _m(){return{...q,...this.messages}}get _store(){return this.cache?.store??this.store}connectedCallback(){super.connectedCallback(),this._load(),this._unfollow=B(()=>{this._load()})}disconnectedCallback(){super.disconnectedCallback(),this._unfollow?.()}async _load(){let t={count:0,bytes:0},[e,s,o,i,n]=await Promise.all([x(),this._store?.backend.usage().catch(()=>_())??Promise.resolve(_()),this.cache?.budget().catch(()=>{}),(this.outbox??K()).list().catch(()=>[]),Promise.all(T().map(async l=>({data:l,usage:await l.usage().catch(()=>t)})))]);this._kept=n,this._estimate=e,this._usage=s,this._budget=o,this._outbox={count:i.length,bytes:i.reduce((l,k)=>l+O(k),0)}}async _persist(){await j(),this._estimate=await x()}async _free(t,e=!1){let s=this._store;if(!s)return;let o=await s.backend.leastRecentlyUsed(t),i=await A(s,e?o:C(o));t==="own"&&this.cache?.forgetCoverage(),this._confirming=void 0,this._result=this._m.freed(i.count,this._m.size(i.bytes)),await this._load()}async _setLimit(t,e){if(!this.cache||!Number.isFinite(e)||e<0)return;let s={...await this.cache.budget(),[t]:Math.round(e*J)},o=await this.cache.setBudget(s);this._result=o.count?this._m.freed(o.count,this._m.size(o.bytes)):"",await this._load()}_renderSummary(){let t=this._m,e=this._estimate,s=e?.usage!==void 0&&e.quota!==void 0?t.used(t.size(e.usage),t.size(e.quota)):t.unknownUsage;return a`<div class="summary" part="content">
      <span>${s}</span>
      ${e?.persisted?a`<span class="note" part="hint">${t.persisted}</span>`:a`<p class="str-message str-info" part="hint">${t.evictionNote}</p>
              <div class="str-toolbar" part="actions">
                <button class="str-button str-small" part="button" @click=${()=>this._persist()}>
                  ${t.persist}
                </button>
              </div>`}
    </div>`}_renderConfirm(t,e){let s=this._m,o=t==="own"||t==="referenced";return a`<div class="confirm str-message str-warning" part="content">
      <span>${s.confirmFree(t,e.count,s.size(e.bytes))}</span>
      <div class="str-toolbar" part="actions">
        <button
          class="str-button str-filled str-small ${o?"":"str-danger"}"
          part="button primary"
          @click=${()=>this._free(t)}
        >
          ${o?s.removeHeld:s.remove}
        </button>
        ${o?a`<button
                class="str-button str-danger str-small"
                part="button"
                @click=${()=>this._free(t,!0)}
              >
                ${s.removeAll}
              </button>`:c}
        <button
          class="str-button str-text str-small"
          part="button"
          @click=${()=>{this._confirming=void 0}}
        >
          ${s.cancel}
        </button>
      </div>
    </div>`}_renderLimit(t){let e=this._m,s=this._budget?.[t];return s===void 0?c:this.cache?a`<label class="limit" part="label"
      >${e.limitLabel}
      <input
        class="str-input"
        part="input"
        type="number"
        min="0"
        step="1"
        .value=${String(Math.round(s/J))}
        @change=${o=>this._setLimit(t,Number(o.target.value))}
      />
      MB</label
    >`:a`<span class="amount" part="hint">${e.limit(e.size(s))}</span>`}_renderCategory(t){let e=this._m,s=this._usage[t],o=this._budget?.[t],i=o!==void 0&&s.bytes>o;return a`<li class="str-list-item" part="card">
      <span class="label" part="label">${e.categories[t]}</span>
      <span class="amount" part="hint">${e.amount(s.count,e.size(s.bytes))}</span>
      ${this._renderLimit(t)}
      <button
        class="str-button str-text str-small"
        part="button"
        ?disabled=${s.count===0}
        @click=${()=>{this._confirming=t,this._result=""}}
      >
        ${e.free}
      </button>
      ${i?a`<span class="note full" part="hint">${e.overLimit(t)}</span>`:c}
      ${this._confirming===t?this._renderConfirm(t,s):c}
    </li>`}render(){let t=this._m;return a`<div part="container">
      <h3 class="str-title" part="title">${t.heading}</h3>
      ${this._renderSummary()}
      <ul>
        ${this._store?E.map(e=>this._renderCategory(e)):c}
        <li class="str-list-item" part="card">
          <span class="label" part="label">${t.outbox}</span>
          <span class="amount" part="hint"
            >${t.amount(this._outbox.count,t.size(this._outbox.bytes))}</span
          >
          <span class="str-badge" part="badge">${t.alwaysKept}</span>
        </li>
        ${this._kept.map(({data:e,usage:s})=>a`<li class="str-list-item" part="card">
            <span class="label" part="label">${t.kept[e.id]??e.label}</span>
            <span class="amount" part="hint">${t.amount(s.count,t.size(s.bytes))}</span>
            <span class="str-badge" part="badge">${t.alwaysKept}</span>
          </li>`)}
      </ul>
      ${this._result?a`<p class="str-message str-success" part="hint">${this._result}</p>`:c}
    </div>`}};f([p({attribute:!1})],d.prototype,"cache",void 0);f([p({attribute:!1})],d.prototype,"store",void 0);f([p({attribute:!1})],d.prototype,"outbox",void 0);f([p({type:Object,attribute:!1})],d.prototype,"messages",void 0);f([u()],d.prototype,"_estimate",void 0);f([u()],d.prototype,"_usage",void 0);f([u()],d.prototype,"_budget",void 0);f([u()],d.prototype,"_outbox",void 0);f([u()],d.prototype,"_kept",void 0);f([u()],d.prototype,"_confirming",void 0);f([u()],d.prototype,"_result",void 0);d=f([g("str-post-storage")],d);
//# sourceMappingURL=chunk-FVBCQBML.js.map
