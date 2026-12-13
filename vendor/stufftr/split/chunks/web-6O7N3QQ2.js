import"./chunk-CZSZTW4O.js";import{c as I,d as k,e as G,h as Z,k as b,l as A,m as D,n as U,o as C,s as B,t as j,u as N,v as F,w as H,x as R,y as Q}from"./chunk-DK2HAWBH.js";import"./chunk-KFBV2HTU.js";import"./chunk-YNUGJXJJ.js";import"./chunk-Q2K5SAAQ.js";import"./chunk-VIQ7L2FZ.js";import"./chunk-AINQYMKR.js";import{a as O}from"./chunk-HKC2O3SH.js";import"./chunk-UFC5DSPF.js";import{L as y,N as v,a as M,b as a,f as l,h as _,i as p,j as d}from"./chunk-RAW67ZOH.js";import"./chunk-UM4QNRHE.js";import"./chunk-KVMUXFPB.js";var P={title:"Lightning",description:"Instant Bitcoin payment",setAmount:"Pay or zap a set amount",loading:"Loading\u2026",retry:"Try again",sats:n=>`${n.toLocaleString()} sats`,customAmount:"Other amount",message:"Message (optional)",asZap:"Send as a zap",zapPublic:"Zaps are public: anyone can see who zapped whom, how much and the message.",zapPrivateContext:"This is a private conversation, but a zap is not: its receipt on relays shows who paid whom.",zapNeedsSigner:"Sign in with Nostr to send a zap, or pay without one.",zapButton:n=>`\u26A1 Zap ${n.toLocaleString()} sats`,invoiceButton:n=>`\u26A1 Pay ${n.toLocaleString()} sats`,requesting:"Getting the invoice\u2026",payWithWallet:"Pay with browser wallet",paying:"Paying\u2026",waiting:"Waiting for the payment\u2026",zapReceived:"Zap received. Thank you!",paid:"Paid. Thank you!",newPayment:"Back",amountRange:(n,e)=>`Amount must be ${n.toLocaleString()}\u2013${e.toLocaleString()} sats`,placeholder:"name@wallet.com or npub1\u2026",add:"Add",remove:"Remove",invalidTarget:"Not a Lightning address, LNURL or npub"};var W=n=>{let e=n.replace(/^(lightning|nostr):/i,"");return e.includes("@")||e.length<=24?e:`${e.slice(0,12)}\u2026${e.slice(-6)}`},T=(n,e,t,s)=>{let r=n.includes(e)?"":String(e);return a`<div class="amounts" role="group">
    ${n.map(i=>a`<button
        type="button"
        class="str-chip ${i===e?"str-selected":""}"
        part="button"
        aria-pressed=${i===e}
        @click=${()=>s(i)}
      >
        ${t.sats(i)}
      </button>`)}
    <input
      class="str-input"
      part="input"
      type="number"
      min="1"
      step="1"
      inputmode="numeric"
      placeholder=${t.customAmount}
      aria-label=${t.customAmount}
      .value=${r}
      @input=${i=>{let o=Math.floor(Number(i.target.value));o>0&&s(o)}}
    />
  </div>`},Y=(n,e,t,s)=>{let r=a`<button type="button" class="str-button str-small" part="button" @click=${s.onNew}>
    ${t.newPayment}
  </button>`;if(e==="paid"||e==="zapped")return a`<p class="str-message str-success" role="status">
        ${e==="zapped"?t.zapReceived:t.paid}
      </p>
      <div>${r}</div>`;let i=n.zapRequest!==void 0||n.verify!==void 0;return a`<str-qr .text=${`lightning:${n.pr}`}></str-qr>
    <div class="ln-actions">
      ${s.onWallet?a`<button
              type="button"
              class="str-button str-filled"
              part="button primary"
              ?disabled=${e==="paying"}
              @click=${s.onWallet}
            >
              ${e==="paying"?t.paying:t.payWithWallet}
            </button>`:l}
      ${r}
    </div>
    ${i?a`<p class="str-hint" role="status">${t.waiting}</p>`:l}`},V=n=>{let{signerCanZap:e,serviceZaps:t,zap:s,privateContext:r,m:i,onChange:o}=n,u=e?a`<label class="zap-choice">
        <input
          type="checkbox"
          class="str-checkbox"
          .checked=${s}
          @change=${L=>o(L.target.checked)}
        />
        ${i.asZap}
      </label>`:t?a`<p class="str-hint">${i.zapNeedsSigner}</p>`:l,z=s?a`<p class="str-hint">${r?i.zapPrivateContext:i.zapPublic}</p>`:l;return a`${u}${z}`},q=(n,e,t)=>a`<div class="str-card-header">
    <span class="str-card-icon" aria-hidden="true">${n}</span>
    <div>
      <p class="str-card-title">${e}</p>
      ${t?a`<p class="str-card-subtitle">${t}</p>`:l}
    </div>
  </div>`;var $=M`
  :host {
    display: block;
  }

  .ln {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-3);
    min-width: 0;
  }

  .wide {
    width: 100%;
    justify-content: center;
  }

  .amounts {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-2);
    align-items: center;
  }

  .amounts input {
    width: 10rem;
  }

  .ln textarea {
    width: 100%;
    box-sizing: border-box;
  }

  .ln-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-2);
    align-items: center;
  }

  .zap-choice {
    display: flex;
    gap: var(--str-space-2);
    align-items: center;
  }

  /* Cards of one shape in a grid; with grid-items they join the parent's grid */
  .lns {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
    gap: var(--str-space-4);
    align-items: start;
  }

  :host([grid-items]) {
    display: contents;
  }

  :host([grid-items]) .lns {
    display: contents;
  }

  .ln-rows {
    display: flex;
    flex-direction: column;
    gap: var(--str-space-3);
  }

  .ln-row {
    display: flex;
    gap: var(--str-space-2);
    align-items: center;
  }

  .ln-row input {
    flex: 1;
    min-width: 0;
  }
`;var m=function(n,e,t,s){var r=arguments.length,i=r<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,s);else for(var u=n.length-1;u>=0;u--)(o=n[u])&&(i=(r<3?o(i):r>3?o(e,t,i):o(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},J=3e3,K=600*1e3,c=class extends v{constructor(){super(...arguments),this.target="",this.amounts=A,this.privateContext=!1,this.messages={},this._comment="",this._zap=!0,this._status="idle",this._amountOpen=!1}static{this.styles=[...y,$]}get _m(){return{...P,...this.messages}}get _deps(){return this.deps??B()}willUpdate(e){let t=`${this.target}|${this.recipient??""}`;(e.has("target")||e.has("recipient"))&&t!==this._loaded&&(this._loaded=t,this._load())}disconnectedCallback(){super.disconnectedCallback(),this._stopWatching()}async _load(){this._reset(),this._payee=void 0,this.target.trim()&&(this._payee=await j(this.target,this.recipient,this._deps))}_reset(){this._stopWatching(),this._payment=void 0,this._status="idle",this._error=void 0}get _canZap(){return this._payee?.success===!0&&N(this._payee.data)&&this._deps.signEvent!==void 0}async _request(e){let t=this._amount??this.amounts[0]??A[0]??21;this._status="requesting",this._error=void 0;let s=await F(e,{amountSats:t,comment:this._comment,zap:this._zap&&this._canZap,address:this.address},this._deps);if(!s.success){this._status="idle",this._error=s.error.message;return}this._payment=s.data,this._status="invoice",this._watch(e,s.data),R()&&this._payWithWallet()}async _payWithWallet(){if(!this._payment)return;this._status="paying";let e=await Q(this._payment.pr);this._status==="paying"&&(e.success?this._status=this._payment.zapRequest?"invoice":"paid":(this._status="invoice",this._error=e.error.message))}_watch(e,t){if(this._stopWatching(),!t.zapRequest&&!t.verify)return;let s=Date.now()+K;this._timer=setInterval(async()=>{if(Date.now()>s)return this._stopWatching();(t.zapRequest?await H(e,t,this._deps)!==void 0:await Z(t.verify??"",this._deps.fetchJson))&&this._payment===t&&(this._status=t.zapRequest?"zapped":"paid",this._stopWatching())},J)}_stopWatching(){clearInterval(this._timer),this._timer=void 0}_form(e){let t=this._m,s=this._zap&&this._canZap,r=this._amount??this.amounts[0]??0,{minSendable:i,maxSendable:o,commentAllowed:u}=e.params,z=r*1e3>=i&&r*1e3<=o,L=this._status==="requesting";return a`
      ${T(this.amounts,r,t,w=>{this._amount=w})}
      ${s||u>0?a`<textarea
              class="str-input"
              part="input"
              rows="2"
              maxlength=${s?280:u}
              placeholder=${t.message}
              aria-label=${t.message}
              .value=${this._comment}
              @input=${w=>{this._comment=w.target.value}}
            ></textarea>`:l}
      ${V({signerCanZap:this._canZap,serviceZaps:N(e),zap:s,privateContext:this.privateContext,m:t,onChange:w=>{this._zap=w}})}
      ${z?l:a`<p class="str-message str-error">
              ${t.amountRange(Math.ceil(i/1e3),Math.floor(o/1e3))}
            </p>`}
      <div class="ln-actions">
        <button
          type="button"
          class="str-button str-filled"
          part="button primary"
          ?disabled=${L||!z}
          @click=${()=>this._request(e)}
        >
          ${L?t.requesting:s?t.zapButton(r):t.invoiceButton(r)}
        </button>
      </div>
    `}_staticQr(e){let t=this._payee?.success?this._payee.data:void 0,s=I(e),r=t?.url??(s?k(s):void 0);if(!r)return a`<p class="str-hint">${this._m.loading}</p>`;let i=t?.address??(s?.type==="address"?s.address:void 0);return a`<str-qr .text=${G(r)} .caption=${i??W(e)}></str-qr>`}_amountPart(){let e=this._m,t=this._payee;return t&&!t.success?a`<p class="str-message str-error">${t.error.message}</p>
        <div>
          <button type="button" class="str-button str-small" part="button" @click=${()=>this._load()}>
            ${e.retry}
          </button>
        </div>`:this._amountOpen?t?this._form(t.data):l:a`<button
        type="button"
        class="str-button str-tonal wide"
        part="button"
        ?disabled=${!t}
        @click=${()=>{this._amountOpen=!0}}
      >
        ${e.setAmount}
      </button>`}render(){let e=this._m,t=this.target.trim();if(!t)return l;let s=this._payment?Y(this._payment,this._status,e,{onWallet:R()?()=>this._payWithWallet():void 0,onNew:()=>this._reset()}):a`${this._staticQr(t)}${this._amountPart()}`;return a`<div class="ln str-card str-outlined" part="card">
      ${q("\u26A1",e.title,e.description)}
      ${s}
      ${this._error?a`<p class="str-message str-error">${this._error}</p>`:l}
    </div>`}};m([p()],c.prototype,"target",void 0);m([p()],c.prototype,"recipient",void 0);m([p()],c.prototype,"address",void 0);m([p({attribute:!1})],c.prototype,"amounts",void 0);m([p({type:Boolean,attribute:"private-context"})],c.prototype,"privateContext",void 0);m([p({attribute:!1})],c.prototype,"messages",void 0);m([p({attribute:!1})],c.prototype,"deps",void 0);m([d()],c.prototype,"_payee",void 0);m([d()],c.prototype,"_amount",void 0);m([d()],c.prototype,"_comment",void 0);m([d()],c.prototype,"_zap",void 0);m([d()],c.prototype,"_status",void 0);m([d()],c.prototype,"_payment",void 0);m([d()],c.prototype,"_error",void 0);m([d()],c.prototype,"_amountOpen",void 0);c=m([_("str-lightning")],c);var E={...P,methods:{},qrAmount:"Set an amount",anyAmount:"Any amount",placeholder:"name@wallet.com, npub1\u2026 or a Bitcoin address",detected:(n,e)=>`${n} ${e}`,invalidPayment:"Not a Lightning address, npub or Bitcoin address"};var S=function(n,e,t,s){var r=arguments.length,i=r<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,s);else for(var u=n.length-1;u>=0;u--)(o=n[u])&&(i=(r<3?o(i):r>3?o(e,t,i):o(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},f=class extends v{constructor(){super(...arguments),this.value="",this.amounts=A,this.messages={},this._amountOpen=!1}static{this.styles=[...y,$]}get _m(){return{...E,...this.messages}}_amountPart(e){let t=this._m;return e?this._amountOpen?a`${T(this.amounts,this._amount??0,t,s=>{this._amount=s})}
      <div>
        <button
          type="button"
          class="str-button str-small"
          part="button"
          @click=${()=>{this._amountOpen=!1,this._amount=void 0}}
        >
          ${t.anyAmount}
        </button>
      </div>`:a`<button
        type="button"
        class="str-button str-tonal wide"
        part="button"
        @click=${()=>{this._amountOpen=!0,this._amount=this.amounts[0]}}
      >
        ${t.qrAmount}
      </button>`:l}render(){let e=b(this.value);if(!e?.method.qr)return l;let{method:t,value:s}=e,r=this._m.methods[t.id]??{},i=t.qr?.(s,this._amount),o=t.qr?.(s,1)!==t.qr?.(s);return a`<div class="ln str-card str-outlined" part="card">
      ${q(t.icon,r.name??t.name,r.description??t.description)}
      ${i?a`<str-qr .text=${i} .caption=${t.display?.(s)??s}></str-qr>`:l}
      ${this._amountPart(o)}
    </div>`}};S([p()],f.prototype,"value",void 0);S([p({attribute:!1})],f.prototype,"amounts",void 0);S([p({attribute:!1})],f.prototype,"messages",void 0);S([d()],f.prototype,"_amount",void 0);S([d()],f.prototype,"_amountOpen",void 0);f=S([_("str-payment-qr")],f);var h=function(n,e,t,s){var r=arguments.length,i=r<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,s);else for(var u=n.length-1;u>=0;u--)(o=n[u])&&(i=(r<3?o(i):r>3?o(e,t,i):o(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},g=class extends v{constructor(){super(...arguments),this.privateContext=!1,this.gridItems=!1,this.messages={}}static{this.styles=[...y,$]}render(){let e=U(this.value);if(e.length===0)return l;let t=D(this.field);return a`<div class="lns">
      ${e.map(s=>{let r=b(s);return r?r.method.dynamic?a`<str-lightning
            .target=${r.value}
            .recipient=${this.recipient??this.author}
            .address=${this.address}
            .amounts=${t}
            .privateContext=${this.privateContext}
            .messages=${this.messages}
            exportparts="card, button, input"
          ></str-lightning>`:a`<str-payment-qr
          .value=${r.value}
          .amounts=${t}
          .messages=${this.messages}
          exportparts="card, button, input"
        ></str-payment-qr>`:l})}
    </div>`}};h([p({attribute:!1})],g.prototype,"value",void 0);h([p({attribute:!1})],g.prototype,"field",void 0);h([p({attribute:!1})],g.prototype,"author",void 0);h([p({attribute:!1})],g.prototype,"recipient",void 0);h([p({attribute:!1})],g.prototype,"address",void 0);h([p({type:Boolean,attribute:"private-context"})],g.prototype,"privateContext",void 0);h([p({type:Boolean,reflect:!0,attribute:"grid-items"})],g.prototype,"gridItems",void 0);h([p({attribute:!1})],g.prototype,"messages",void 0);g=h([_("str-payment-view")],g);var x=class extends v{constructor(){super(...arguments),this.messages={},this._blank=0}static{this.styles=[...y,$]}get _m(){return{...E,...this.messages}}get _multiple(){return this.field?.metadata?.multiple===!0}get _rows(){let t=[...(Array.isArray(this.value)?this.value:[this.value]).filter(s=>typeof s=="string"),...Array(this._blank).fill("")];return t.length>0?t:[""]}_emit(e){this._blank=e.filter(r=>!r.trim()).length;let t=e.map(r=>r.trim()).filter(Boolean).map(r=>b(r)?.value??r),s=t.length===0?void 0:this._multiple?t:t[0];this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:s},bubbles:!0,composed:!0}))}_status(e){let t=this._m;if(!e.trim())return l;let s=b(e);if(!s)return a`<span class="str-field-error" part="error">${t.invalidPayment}</span>`;let r=t.methods[s.method.id]?.name??s.method.name;return a`<span class="str-hint">${t.detected(s.method.icon,r)} ✓</span>`}render(){let e=this._m,t=this._rows;return a`<div class="ln-rows">
      ${t.map((s,r)=>{let i=s.trim()!==""&&!b(s);return a`<div>
          <div class="ln-row">
            <input
              class="str-input ${i?"str-invalid":""}"
              part="input"
              .value=${s}
              placeholder=${e.placeholder}
              aria-invalid=${i?"true":"false"}
              @change=${o=>{let u=[...t];u[r]=o.target.value,this._emit(u)}}
            />
            ${t.length>1?a`<button
                    type="button"
                    class="str-button str-small"
                    part="button"
                    @click=${()=>this._emit(t.filter((o,u)=>u!==r))}
                  >
                    ${e.remove}
                  </button>`:l}
          </div>
          ${this._status(s)}
        </div>`})}
      ${this._multiple&&t.every(s=>s.trim())?a`<div>
              <button
                type="button"
                class="str-button str-small"
                part="button"
                @click=${()=>{this._blank+=1}}
              >
                ${e.add}
              </button>
            </div>`:l}
    </div>`}};h([p({attribute:!1})],x.prototype,"value",void 0);h([p({attribute:!1})],x.prototype,"field",void 0);h([p({attribute:!1})],x.prototype,"messages",void 0);h([d()],x.prototype,"_blank",void 0);x=h([_("str-payment-input")],x);O.register({...C,inputTagName:"str-payment-input",viewTagName:"str-payment-view"});export{P as DEFAULT_LIGHTNING_MESSAGES,E as DEFAULT_PAYMENT_MESSAGES,c as StrLightning,x as StrPaymentInput,f as StrPaymentQr,g as StrPaymentView,C as paymentPlugin,W as targetLabel};
//# sourceMappingURL=web-6O7N3QQ2.js.map
