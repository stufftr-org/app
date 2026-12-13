import{h as y}from"./chunk-FWYY7E7F.js";import"./chunk-SXV6DID5.js";import"./chunk-QEUBGJQG.js";import"./chunk-ETAS3QH3.js";import"./chunk-QP2N4DKY.js";import{a as v}from"./chunk-VVDLXSLV.js";import"./chunk-MZMVIZKL.js";import"./chunk-D5ZH46QQ.js";import"./chunk-6FFPCOS2.js";import"./chunk-VRZDX2EP.js";import"./chunk-TZTVR7MY.js";import"./chunk-FUW42VKJ.js";import"./chunk-JO2CE4XL.js";import"./chunk-VARFDIAG.js";import"./chunk-EQYRRVV4.js";import"./chunk-OMVOEDAQ.js";import"./chunk-RHOZB4ER.js";import"./chunk-32VBOCWE.js";import"./chunk-S64VV5MA.js";import{L as b,N as _,a as f,b as h,f as u,h as m,i as p,j as d}from"./chunk-RAW67ZOH.js";import"./chunk-UM4QNRHE.js";import"./chunk-KVMUXFPB.js";var a=function(n,t,s,r){var e=arguments.length,o=e<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,s):r,c;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(n,t,s,r);else for(var l=n.length-1;l>=0;l--)(c=n[l])&&(o=(e<3?c(o):e>3?c(t,s,o):c(t,s))||o);return e>3&&o&&Object.defineProperty(t,s,o),o},i=class extends _{constructor(){super(...arguments),this.conversation="",this.messages=v,this._error="",this._busy=!1}static{this.styles=[...b,f`
      p {
        margin: 0 0 var(--str-space-3);
      }
    `]}willUpdate(t){t.has("chat")&&(this._stop?.(),this._stop=this.chat?.subscribe(()=>this.requestUpdate()))}disconnectedCallback(){super.disconnectedCallback(),this._stop?.()}async _share(t){this._busy=!0;let s=await y(this.chat?.pubkey??"")?.setShared(this.conversation,t);this._busy=!1,this._error=s&&!s.success?this.messages.failed(s.error.message):""}render(){let t=this.messages,s=y(this.chat?.pubkey??""),r=s?.shared(this.conversation);if(!s||!r)return u;let e=r.since!==void 0;return h`<p>${e?t.historyShared:t.historyNotShared}</p>
      ${r.canChange?h`<p>
              <button
                type="button"
                class="str-button str-tonal"
                part="button"
                ?disabled=${this._busy}
                @click=${()=>{this._share(!e)}}
              >
                ${e?t.historyStop:t.historyShare}
              </button>
            </p>`:h`<p class="str-hint">${t.historyAdmins}</p>`}
      <p>${s.isOwn()?t.historyOwn:t.historyDevice}</p>
      ${this._error?h`<div class="str-message str-error" part="error" role="alert">${this._error}</div>`:u}`}};a([p({attribute:!1})],i.prototype,"chat",void 0);a([p()],i.prototype,"conversation",void 0);a([p({attribute:!1})],i.prototype,"messages",void 0);a([d()],i.prototype,"_error",void 0);a([d()],i.prototype,"_busy",void 0);i=a([m("str-chat-history")],i);export{i as StrChatHistory};
//# sourceMappingURL=historyElement-WIZRTPYD.js.map
