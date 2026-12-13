import{a as g}from"./chunk-C25X37LG.js";import{a as _,e as S}from"./chunk-DSFFN75P.js";import"./chunk-KGJ6QQDT.js";import"./chunk-LDWVVMVQ.js";import"./chunk-ETAS3QH3.js";import{a as $}from"./chunk-XEWPHXXH.js";import{e as v,f as b}from"./chunk-OAIK2JFI.js";import{a as w}from"./chunk-VVDLXSLV.js";import"./chunk-IAMEMHRM.js";import"./chunk-EVUUJJQ3.js";import"./chunk-2NCJX3R4.js";import"./chunk-4Z2NAEWO.js";import"./chunk-OXT47MGH.js";import"./chunk-FB4YXUDO.js";import"./chunk-AINQYMKR.js";import"./chunk-VARFDIAG.js";import"./chunk-EQYRRVV4.js";import"./chunk-32VBOCWE.js";import"./chunk-S64VV5MA.js";import{L as d,N as y,b as u,f,h as m,i as p,j as c}from"./chunk-RAW67ZOH.js";import"./chunk-UM4QNRHE.js";import"./chunk-KVMUXFPB.js";var n=function(h,e,s,i){var t=arguments.length,r=t<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,s):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(h,e,s,i);else for(var l=h.length-1;l>=0;l--)(a=h[l])&&(r=(t<3?a(r):t>3?a(e,s,r):a(e,s))||r);return t>3&&r&&Object.defineProperty(e,s,r),r},o=class extends y{constructor(){super(...arguments),this.level="public",this.messages=w,this._list=[],this._query="",this._busy=!1,this._error=""}static{this.styles=[...d]}async firstUpdated(){this._list=await this.chat?.list()??[]}async _forward({conversation:e,level:s}){let{chat:i,entry:t,messages:r}=this;if(!i||!t||!_(s,this.level)&&!confirm(r.forwardLess))return;this._busy=!0,this._error="";let a=await g(i,t.message,e.id,t.text);this._busy=!1,a.success?this.dispatchEvent(new Event("close")):this._error=r.failed(a.error.message)}render(){let{chat:e,messages:s}=this;if(!e)return f;let i=this._list.filter(t=>S(t,this._query,e.pubkey));return u`<input
        class="str-input"
        part="input"
        type="search"
        aria-label=${s.search}
        placeholder=${s.search}
        @input=${t=>{this._query=t.target.value}}
      />
      ${this._error?u`<div class="str-message str-error" part="error" role="alert">${this._error}</div>`:f}
      ${i.map(t=>{let{conversation:r,level:a}=t,l=v(r,e.pubkey,s.you);return u`<button
          type="button"
          class="str-list-item"
          part="card"
          aria-label=${s.forwardTo(l)}
          ?disabled=${this._busy}
          @click=${()=>{this._forward(t)}}
        >
          ${$(l,b(r,e.pubkey))}
          <span>${l}<br /><span class="str-hint">${s.levels[a]}</span></span>
        </button>`})}`}};n([p({attribute:!1})],o.prototype,"chat",void 0);n([p({attribute:!1})],o.prototype,"entry",void 0);n([p({attribute:!1})],o.prototype,"level",void 0);n([p({attribute:!1})],o.prototype,"messages",void 0);n([c()],o.prototype,"_list",void 0);n([c()],o.prototype,"_query",void 0);n([c()],o.prototype,"_busy",void 0);n([c()],o.prototype,"_error",void 0);o=n([m("str-chat-forward")],o);export{o as StrChatForward};
//# sourceMappingURL=forwardElement-ASU46UG5.js.map
