import{b as v,d as b}from"./chunk-JAGHQBXW.js";import"./chunk-ETAS3QH3.js";import{b as S,c as E}from"./chunk-XEWPHXXH.js";import{a as _}from"./chunk-OAIK2JFI.js";import{a as $}from"./chunk-VVDLXSLV.js";import"./chunk-EVUUJJQ3.js";import"./chunk-2NCJX3R4.js";import"./chunk-AINQYMKR.js";import{L as d,N as y,b as p,f as u,h as m,i as h,j as f}from"./chunk-RAW67ZOH.js";import"./chunk-UM4QNRHE.js";import"./chunk-KVMUXFPB.js";var n=function(c,e,r,s){var o=arguments.length,t=o<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,r):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(c,e,r,s);else for(var l=c.length-1;l>=0;l--)(a=c[l])&&(t=(o<3?a(t):o>3?a(e,r,t):a(e,r))||t);return o>3&&t&&Object.defineProperty(e,r,t),t},i=class extends y{constructor(){super(...arguments),this.conversation="",this.messages=$,this._query=""}static{this.styles=[...d]}render(){let{chat:e,messages:r,_query:s}=this;if(!e)return u;let o=b(v(e.messages(this.conversation),e.pubkey),s);return p`<input
        class="str-input"
        part="input"
        type="search"
        autofocus
        aria-label=${r.searchChat}
        placeholder=${r.searchChat}
        @input=${t=>{this._query=t.target.value}}
      />
      ${o.map(({message:t,text:a})=>p`<button
            type="button"
            class="str-list-item"
            part="card"
            @click=${()=>this.dispatchEvent(new CustomEvent("chat-jump",{detail:t.id}))}
          >
            <span
              ><span class="str-hint"
                >${_(t.pubkey)} · ${E(t.created_at,r)}
                ${S(t.created_at)}</span
              ><br />${a.slice(0,200)}</span
            >
          </button>`)}
      ${s.trim()&&o.length===0?p`<div class="str-empty">${r.nothingFound}</div>`:u}`}};n([h({attribute:!1})],i.prototype,"chat",void 0);n([h()],i.prototype,"conversation",void 0);n([h({attribute:!1})],i.prototype,"messages",void 0);n([f()],i.prototype,"_query",void 0);i=n([m("str-chat-search")],i);export{i as StrChatSearch};
//# sourceMappingURL=searchElement-Q64PZY4I.js.map
