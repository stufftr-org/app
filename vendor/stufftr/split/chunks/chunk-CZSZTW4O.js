import{c as R,d as E,e as Q,f as A,g as q}from"./chunk-KFBV2HTU.js";import{a as x}from"./chunk-Q2K5SAAQ.js";import{a as _}from"./chunk-HKC2O3SH.js";import{L as v,N as b,a as S,b as n,f as p,h as g,i as l,j as $,k}from"./chunk-RAW67ZOH.js";var w={qrCode:"QR code",fullScreen:"Show the QR code full screen",openInApp:"Open in wallet",openLink:"Open link",tooLong:"Too long for a QR code",placeholder:"lightning:\u2026, bitcoin:\u2026, nostr:\u2026 or https://\u2026",add:"Add",remove:"Remove"};var y=S`
  /* Never wider than its container: a long invoice's code shrinks to fit (it stays scannable) */
  :host {
    display: block;
    min-width: 0;
    max-width: 100%;
  }

  .qr {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--str-space-2);
    width: 100%;
    min-width: 0;
  }

  /* QR codes scan best dark on light, so the image keeps its own white square in dark themes */
  .qr-image {
    max-width: 100%;
    padding: 0;
    border: 0;
    line-height: 0;
    border-radius: var(--str-radius-sm);
    overflow: hidden;
    background: none;
    cursor: zoom-in;
  }

  .qr-image:focus-visible {
    outline: 2px solid var(--str-color-primary);
    outline-offset: 2px;
  }

  str-dialog::part(dialog) {
    width: min(100vw - 1rem, 100dvh - 7rem);
  }

  .qr-large {
    line-height: 0;
    border-radius: var(--str-radius-sm);
    overflow: hidden;
  }

  .qr-large svg {
    width: 100%;
    height: auto;
  }

  .qr-large-text {
    display: block;
    margin: var(--str-space-3) 0 0;
  }

  .qr-image svg {
    width: 100%;
    height: auto;
  }

  .qr-text {
    max-width: 100%;
    font-family: var(--str-font-family-mono);
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
    overflow-wrap: anywhere;
    text-align: center;
  }

  .qr-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-2);
    justify-content: center;
  }

  .qrs {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-4);
  }

  .qr-row {
    display: flex;
    gap: var(--str-space-2);
    align-items: center;
  }

  .qr-row input {
    flex: 1;
    min-width: 0;
  }
`;var u=function(i,t,e,r){var s=arguments.length,o=s<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,r);else for(var h=i.length-1;h>=0;h--)(a=i[h])&&(o=(s<3?a(o):s>3?a(t,e,o):a(t,e))||o);return s>3&&o&&Object.defineProperty(t,e,o),o},O=48,T=i=>i.length<=O?i:`${i.slice(0,30)}\u2026${i.slice(-14)}`,L=i=>Math.max(12,i*.25),m=class extends b{constructor(){super(...arguments),this.text="",this.showText=!0,this.showLink=!0,this.messages={}}static{this.styles=[...v,y]}get _m(){return{...w,...this.messages}}_link(t){let e=R(t);if(!this.showLink||!e)return p;let r=this._m;return e==="https:"?n`<a class="str-button str-small" part="link" href=${t} target="_blank" rel="noopener noreferrer"
          >${r.openLink}</a
        >`:n`<a class="str-button str-small str-filled" part="link" href=${t}>${r.openInApp}</a>`}_fullScreen(t,e){return n`<str-dialog heading=${this._m.qrCode} backdrop-close>
      <div class="qr-large">${x(t)}</div>
      <p class="qr-text qr-large-text">${e}</p>
    </str-dialog>`}render(){let t=this.text.trim();if(!t)return p;let e=this._m,r=Q(t,{label:e.qrCode});if(!r.success)return n`<p class="str-message str-error">${e.tooLong}</p>`;let s=E(t),o=s.success?L(s.data.size):12,a=this.caption?.trim()||t;return n`<div class="qr">
      <button
        type="button"
        class="qr-image"
        part="image"
        style="width: ${o}rem"
        title=${e.fullScreen}
        aria-label=${e.fullScreen}
        @click=${()=>this._dialog?.showModal()}
      >
        ${x(r.data)}
      </button>
      ${this.showText?n`<span class="qr-text" part="text" title=${a}>${T(a)}</span>`:p}
      <div class="qr-actions">
        <str-copy .text=${a} exportparts="button"></str-copy>
        ${this._link(t)}
      </div>
      ${this._fullScreen(r.data,a)}
    </div>`}};u([l()],m.prototype,"text",void 0);u([l()],m.prototype,"caption",void 0);u([l({type:Boolean,attribute:"show-text"})],m.prototype,"showText",void 0);u([l({type:Boolean,attribute:"show-link"})],m.prototype,"showLink",void 0);u([l({attribute:!1})],m.prototype,"messages",void 0);u([k("str-dialog")],m.prototype,"_dialog",void 0);m=u([g("str-qr")],m);var c=function(i,t,e,r){var s=arguments.length,o=s<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,t,e,r);else for(var h=i.length-1;h>=0;h--)(a=i[h])&&(o=(s<3?a(o):s>3?a(t,e,o):a(t,e))||o);return s>3&&o&&Object.defineProperty(t,e,o),o},f=class extends b{constructor(){super(...arguments),this.messages={}}static{this.styles=[...v,y]}render(){let t=A(this.value);return t.length===0?p:n`<div class="qrs">
      ${t.map(e=>n`<str-qr .text=${e} .messages=${this.messages}></str-qr>`)}
    </div>`}};c([l({attribute:!1})],f.prototype,"value",void 0);c([l({attribute:!1})],f.prototype,"field",void 0);c([l({attribute:!1})],f.prototype,"messages",void 0);f=c([g("str-qr-view")],f);var d=class extends b{constructor(){super(...arguments),this.messages={},this._blank=0}static{this.styles=[...v,y]}get _m(){return{...w,...this.messages}}get _multiple(){return this.field?.metadata?.multiple===!0}get _rows(){let e=[...(Array.isArray(this.value)?this.value:[this.value]).filter(r=>typeof r=="string"),...Array(this._blank).fill("")];return e.length>0?e:[""]}_emit(t){this._blank=t.filter(s=>!s.trim()).length;let e=t.map(s=>s.trim()).filter(Boolean),r=e.length===0?void 0:this._multiple?e:e[0];this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:r},bubbles:!0,composed:!0}))}_set(t,e,r){let s=[...t];s[e]=r,this._emit(s)}render(){let t=this._m,e=this._rows;return n`<div class="qrs">
      ${e.map((r,s)=>n`<div>
          <div class="qr-row">
            <input
              class="str-input"
              part="input"
              .value=${r}
              placeholder=${t.placeholder}
              @change=${o=>this._set(e,s,o.target.value)}
            />
            ${e.length>1?n`<button
                    type="button"
                    class="str-button str-small"
                    part="button"
                    @click=${()=>this._emit(e.filter((o,a)=>a!==s))}
                  >
                    ${t.remove}
                  </button>`:p}
          </div>
          ${r.trim()?n`<str-qr .text=${r.trim()} .messages=${this.messages}></str-qr>`:p}
        </div>`)}
      ${this._multiple&&e.every(r=>r.trim())?n`<button
              type="button"
              class="str-button str-small"
              part="button"
              @click=${()=>{this._blank+=1}}
            >
              ${t.add}
            </button>`:p}
    </div>`}};c([l({attribute:!1})],d.prototype,"value",void 0);c([l({attribute:!1})],d.prototype,"field",void 0);c([l({attribute:!1})],d.prototype,"messages",void 0);c([$()],d.prototype,"_blank",void 0);d=c([g("str-qr-input")],d);_.register({...q,inputTagName:"str-qr-input",viewTagName:"str-qr-view"});export{w as a,T as b,L as c,m as d,f as e,d as f};
//# sourceMappingURL=chunk-CZSZTW4O.js.map
