import"./chunk-FVBCQBML.js";import{a as E}from"./chunk-FCETJP2G.js";import"./chunk-EMQHM433.js";import"./chunk-DU374IZA.js";import"./chunk-FUW42VKJ.js";import"./chunk-DAPDWW3D.js";import"./chunk-EQYRRVV4.js";import{n as x,p as b}from"./chunk-RHOZB4ER.js";import"./chunk-32VBOCWE.js";import"./chunk-S64VV5MA.js";import{L as u,N as y,a as d,b as a,f as m,h,i as f,x as s}from"./chunk-RAW67ZOH.js";import"./chunk-UM4QNRHE.js";import"./chunk-KVMUXFPB.js";var $=function(e,t,o,n){var p=arguments.length,r=p<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,o):n,c;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,o,n);else for(var l=e.length-1;l>=0;l--)(c=e[l])&&(r=(p<3?c(r):p>3?c(t,o,r):c(t,o))||r);return p>3&&r&&Object.defineProperty(t,o,r),r},i=class extends y{constructor(){super(...arguments),this.noEdit=!1}static{this.styles=[...u,d`
      .sections {
        display: grid;
        gap: var(--str-space-6);
      }
    `]}connectedCallback(){super.connectedCallback(),this._stop=b(()=>this.requestUpdate())}disconnectedCallback(){this._stop?.(),super.disconnectedCallback()}render(){let{cache:t,sync:o}=x();return a`<div class="sections" part="container">
      <str-post-outbox exportparts=${s} ?no-edit=${this.noEdit}></str-post-outbox>
      ${o?a`<str-post-sync exportparts=${s} .sync=${o}></str-post-sync>`:m}
      <str-post-storage exportparts=${s} .cache=${t}></str-post-storage>
      ${t?a`<str-post-relay-health
              exportparts=${s}
              show-status
              .store=${t.store}
            ></str-post-relay-health>`:m}
    </div>`}};$([f({type:Boolean,attribute:"no-edit"})],i.prototype,"noEdit",void 0);i=$([h("str-post-local")],i);export{E as DEFAULT_LOCAL_MESSAGES,i as NostrPostLocal};
//# sourceMappingURL=local-AO7QQMV4.js.map
