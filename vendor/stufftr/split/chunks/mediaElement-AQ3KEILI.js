import"./chunk-ZRPRUNOE.js";import{b as y}from"./chunk-JAGHQBXW.js";import"./chunk-KGJ6QQDT.js";import"./chunk-LDWVVMVQ.js";import"./chunk-ETAS3QH3.js";import{a as b}from"./chunk-VVDLXSLV.js";import"./chunk-IAMEMHRM.js";import"./chunk-X6EMPFOP.js";import"./chunk-4Z2NAEWO.js";import"./chunk-OXT47MGH.js";import"./chunk-FB4YXUDO.js";import"./chunk-DU374IZA.js";import"./chunk-VARFDIAG.js";import"./chunk-EQYRRVV4.js";import"./chunk-32VBOCWE.js";import"./chunk-S64VV5MA.js";import{L as v,N as g,a as h,b as m,f as u,h as d,i as p}from"./chunk-RAW67ZOH.js";import"./chunk-UM4QNRHE.js";import"./chunk-KVMUXFPB.js";var l=function(c,t,r,o){var a=arguments.length,s=a<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(c,t,r,o);else for(var e=c.length-1;e>=0;e--)(i=c[e])&&(s=(a<3?i(s):a>3?i(t,r,s):i(t,r))||s);return a>3&&s&&Object.defineProperty(t,r,s),s},n=class extends g{constructor(){super(...arguments),this.conversation="",this.messages=b}static{this.styles=[...v,h`
      .files {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
        gap: var(--str-space-2);
        align-items: center;
      }
    `]}render(){let{chat:t,messages:r}=this;if(!t)return u;let o=y(t.messages(this.conversation),t.pubkey),a=t.conversation(this.conversation)?.transport,s=t.transports.find(e=>e.id===a)?.level==="public"||o.some(e=>e.message.pubkey===t.pubkey),i=o.filter(e=>!e.deleted).reverse().flatMap(({message:e})=>t.attachments(e).map(f=>({message:e,file:f})));return i.length===0?m`<div class="str-empty">${r.noMedia}</div>`:m`<div class="files">
      ${i.map(({message:e,file:f})=>m`<str-chat-file
            exportparts="media, button"
            .chat=${t}
            .message=${e}
            .attachment=${f}
            .messages=${r}
            ?auto=${s}
          ></str-chat-file>`)}
    </div>`}};l([p({attribute:!1})],n.prototype,"chat",void 0);l([p()],n.prototype,"conversation",void 0);l([p({attribute:!1})],n.prototype,"messages",void 0);n=l([d("str-chat-media")],n);export{n as StrChatMedia};
//# sourceMappingURL=mediaElement-AQ3KEILI.js.map
