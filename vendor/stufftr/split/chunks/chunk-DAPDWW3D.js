import{L as f,N as v,a as y,b as n,f as i,h as g,i as u,j as d}from"./chunk-RAW67ZOH.js";var b={heading:"Sync between your devices",off:"Drafts and settings stay on this device. Turn sync on to have them on every device you sign in on (photos stay where they were added).",turnOn:"Turn sync on",signedOut:"Sync starts once you sign in.",connecting:"Connecting\u2026",slow:"Still connecting. Your signer may be waiting for you: check its window or app (e.g. Amber), then wait, or turn sync off and on again.",steps:{publicKey:"Waiting for your signer to say who you are.",signerInfo:"Asking your signer what it supports.",signerKey:"Waiting for your signer\u2019s key for this app. It may ask you to approve.",signature:"Waiting for your signer to sign. Approve it in your signer.",encryption:"Waiting for your signer to encrypt or decrypt. Approve it in your signer.",passkey:"Waiting for your passkey.",lookingUpVault:"Looking for your synced data on the relays.",creatingVault:"Setting up sync for this app.",publishingVault:"Saving the sync setup to the relays.",openingDatabase:"Opening the synced data on this device."},otherTab:"Sync is on in another tab of this app. It continues here when you close that tab.",ready:o=>o?"Synced. Only you can read it.":"Synced. As private as your Nostr direct messages: apps you let decrypt can read it.",turnOff:"Turn sync off on this device",partsHeading:"What syncs",secretsHeading:"Keys and passwords",secretsWarning:o=>o?"They sync encrypted: only you can read them. Keep one on this device if you never want it elsewhere.":"They sync encrypted, readable with your Nostr sign-in: an app or device that has your signer could read them. Keep one on this device if that\u2019s too much.",thisDevice:"This device",allDevices:"All devices",actions:{confirmWeak:"First time on this device: your data opens through your Nostr signer. If you made it strict on another device, use your passkey or recovery phrase instead.",signerUnlock:"Your signer opens your synced data.",passkey:"Use your passkey to open your synced data.",recoveryPhrase:"Enter your recovery phrase to open your synced data on this device.",setupStrong:"Set up a passkey or recovery phrase to continue."},unlock:"Unlock",phraseLabel:"Recovery phrase (12 words)",reasons:{replaced:"Your synced data's key on the relays was replaced by something this device doesn't trust.",ambiguous:"Your synced data's key on the relays changed, and this device can't verify the change.",missing:"Your synced data's key wasn't found, or not every relay answered."},useAnotherDevice:"Open the app on a device that is still signed in: it restores the key. Then sign in here again.",choices:{republishCopy:"Restore this device's copy",followRelay:"Use the version on the relays",restorePhrase:"Use recovery phrase",startNew:"Start over (empty)"},retry:"Try again"};var m=y`
  :host {
    display: block;
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface);
  }
  .body {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-2);
  }
  .note {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }
  .parts {
    border: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--str-space-1);
  }
  .parts label {
    flex-direction: row;
    align-items: center;
    gap: var(--str-space-2);
  }
  .secret {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--str-space-2);
  }
  label {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-1);
  }
`;var l=function(o,e,t,s){var r=arguments.length,a=r<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(o,e,t,s);else for(var h=o.length-1;h>=0;h--)(p=o[h])&&(a=(r<3?p(a):r>3?p(e,t,a):p(e,t))||a);return r>3&&a&&Object.defineProperty(e,t,a),a},c=class extends v{constructor(){super(...arguments),this.messages={},this._state={state:"off"},this._phrase="",this._secrets=[]}static{this.styles=[...f,m]}get _m(){return{...b,...this.messages}}connectedCallback(){super.connectedCallback(),this._listen()}disconnectedCallback(){this._unsubscribe?.(),super.disconnectedCallback()}updated(e){e.has("sync")&&this._listen()}_listen(){this._unsubscribe?.(),this.sync&&(this._state=this.sync.state(),this._unsubscribe=this.sync.subscribe(e=>{this._state=e,this._loadSecrets()}),this._loadSecrets())}_button(e,t,s=!1){return n`<button
      type="button"
      class="str-button str-small ${s?"str-filled":""}"
      part=${s?"button primary":"button"}
      ?disabled=${!this.sync}
      @click=${t}
    >
      ${e}
    </button>`}_phraseInput(){return n`<label part="label"
      >${this._m.phraseLabel}
      <input
        class="str-input"
        part="input"
        autocomplete="off"
        .value=${this._phrase}
        @input=${e=>{this._phrase=e.target.value}}
    /></label>`}_renderParts(){let e=this.sync?.parts()??[];return e.length<2&&e.every(t=>t.on)?i:n`<fieldset class="parts" part="content">
      <legend class="note" part="hint">${this._m.partsHeading}</legend>
      ${e.map(t=>n`<label class="str-checkbox" part="label"
          ><input
            type="checkbox"
            .checked=${t.on}
            @change=${async s=>{await this.sync?.setPart(t.name,s.target.checked),await this._loadSecrets(),this.requestUpdate()}}
          />${t.label}</label
        >`)}
    </fieldset>`}async _loadSecrets(){this._secrets=this.sync?await this.sync.secrets().catch(()=>[]):[]}_renderSecrets(e){if(this._secrets.length===0)return i;let t=this._m,s=(r,a,p,h)=>n`<button
        type="button"
        class="str-segment"
        part="button"
        aria-pressed=${h}
        @click=${async()=>{await this.sync?.setSynced(r,a),await this._loadSecrets()}}
      >
        ${p}
      </button>`;return n`<fieldset class="parts" part="content">
      <legend class="note" part="hint">${t.secretsHeading}</legend>
      <span class="str-message str-warning" part="hint">${t.secretsWarning(e)}</span>
      ${this._secrets.map(r=>n`<div class="secret">
          <span>${r.label}</span>
          <div class="str-segmented" role="group" aria-label=${r.label}>
            ${s(r.name,!1,t.thisDevice,!r.synced)}
            ${s(r.name,!0,t.allDevices,r.synced)}
          </div>
        </div>`)}
    </fieldset>`}_choose(e){this.sync?.resolveVaultChange(e,e==="restorePhrase"?this._phrase:void 0)}_renderConnecting(e){let t=this._m,s=e.step&&!e.otherTab?n`<span part="hint">${t.steps[e.step]}</span>`:i;return e.slow?n`<span class="note" part="hint">${t.slow}</span>${s}
      <div class="str-toolbar" part="actions">
        ${this._button(t.turnOff,()=>this.sync?.turnOff())}
      </div>`:n`<span class="note" part="hint">${e.otherTab?t.otherTab:t.connecting}</span>${s}`}_renderState(){let e=this._m,t=this._state,s=this.sync;if(t.state==="off")return n`<span>${e.off}</span>
        <div class="str-toolbar" part="actions">${this._button(e.turnOn,()=>s?.turnOn(),!0)}</div>`;if(t.state==="connecting")return this._renderConnecting(t);if(t.state==="signedOut")return n`<span class="note" part="hint">${e.signedOut}</span>`;if(t.state==="ready")return n`<span>${e.ready(t.status?.level==="strong")}</span>
        ${this._renderParts()} ${this._renderSecrets(t.status?.level==="strong")}
        <div class="str-toolbar" part="actions">${this._button(e.turnOff,()=>s?.turnOff())}</div>`;if(t.state==="needsUserAction"){let r=t.action==="recoveryPhrase";return n`<span>${e.actions[t.action]}</span>
        ${r?this._phraseInput():i}
        <div class="str-toolbar" part="actions">
          ${this._button(e.unlock,()=>s?.unlock(r?this._phrase:void 0),!0)}
        </div>`}return t.state==="vaultChanged"?n`<span class="str-message str-warning" part="hint">${e.reasons[t.reason]}</span>
        ${t.advice==="useAnotherDevice"?n`<span>${e.useAnotherDevice}</span>`:i}
        ${t.options.includes("restorePhrase")?this._phraseInput():i}
        <div class="str-toolbar" part="actions">
          ${t.options.map(r=>this._button(e.choices[r],()=>this._choose(r)))}
        </div>`:n`<span class="str-message str-error" part="error">${t.message}</span>
      <div class="str-toolbar" part="actions">${this._button(e.retry,()=>s?.turnOn())}</div>`}render(){return n`<div class="body" part="container">
      <h3 class="str-title" part="title">${this._m.heading}</h3>
      ${this._renderState()}
    </div>`}};l([u({attribute:!1})],c.prototype,"sync",void 0);l([u({type:Object,attribute:!1})],c.prototype,"messages",void 0);l([d()],c.prototype,"_state",void 0);l([d()],c.prototype,"_phrase",void 0);l([d()],c.prototype,"_secrets",void 0);c=l([g("str-post-sync")],c);export{b as a,c as b};
//# sourceMappingURL=chunk-DAPDWW3D.js.map
