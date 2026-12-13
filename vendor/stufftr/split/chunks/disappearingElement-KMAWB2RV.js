import{b}from"./chunk-QP2N4DKY.js";import{a as $}from"./chunk-VVDLXSLV.js";import{L as g,N as y,a as _,b as c,f as m,h as v,i as d,j as f}from"./chunk-RAW67ZOH.js";import"./chunk-KVMUXFPB.js";var o=function(h,s,t,r){var a=arguments.length,e=a<3?s:r===null?r=Object.getOwnPropertyDescriptor(s,t):r,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(h,s,t,r);else for(var n=h.length-1;n>=0;n--)(p=h[n])&&(e=(a<3?p(e):a>3?p(s,t,e):p(s,t))||e);return a>3&&e&&Object.defineProperty(s,t,e),e},i=class extends y{constructor(){super(...arguments),this.conversation="",this.messages=$,this._busy=!1,this._error=""}static{this.styles=[...g,_`
      p {
        margin: 0 0 var(--str-space-3);
      }
      fieldset {
        display: flex;
        flex-direction: column;
        gap: var(--str-space-2);
        margin: 0 0 var(--str-space-3);
        padding: 0;
        border: 0;
      }
      .option {
        display: flex;
        align-items: center;
        gap: var(--str-space-2);
      }
    `]}updated(s){(s.has("chat")||s.has("conversation"))&&this._load()}async _load(){this._state=await this.chat?.disappearing(this.conversation)}async _choose(s){this._busy=!0,this._error="";let t=await this.chat?.setDisappearing(this.conversation,s);t&&!t.success&&(this._error=this.messages.failed(t.error.message)),await this._load(),this._busy=!1}render(){let{_state:s,messages:t,chat:r}=this;if(!s||!r)return m;let{after:a=0,scope:e,canChange:p}=s,n=t.duration(a),u=e==="chat",S=a?u?t.disappearChat(n):t.disappearOwn(n):u?t.disappearOff:t.disappearOffOwn,C=r.conversation(this.conversation)?.transport,O=r.transports.find(l=>l.id===C)?.level==="public";return c`<p>${S}</p>
      ${p?c`<fieldset ?disabled=${this._busy} aria-label=${t.disappearing}>
              ${b.map(l=>c`<label class="option"
                    ><input
                      type="radio"
                      name="after"
                      .checked=${l===a}
                      @change=${()=>{this._choose(l)}}
                    />${t.duration(l)}</label
                  >`)}
            </fieldset>`:c`<p class="str-hint">${t.historyAdmins}</p>`}
      <p class="str-hint">${O?t.disappearPublic:t.disappearKept}</p>
      ${this._error?c`<div class="str-message str-error" part="error" role="alert">${this._error}</div>`:m}`}};o([d({attribute:!1})],i.prototype,"chat",void 0);o([d()],i.prototype,"conversation",void 0);o([d({attribute:!1})],i.prototype,"messages",void 0);o([f()],i.prototype,"_state",void 0);o([f()],i.prototype,"_busy",void 0);o([f()],i.prototype,"_error",void 0);i=o([v("str-chat-disappearing")],i);export{i as StrChatDisappearing};
//# sourceMappingURL=disappearingElement-KMAWB2RV.js.map
