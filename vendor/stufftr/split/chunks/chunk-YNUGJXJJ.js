import{L as h,N as _,b as d,h as m,i as l,j as f}from"./chunk-RAW67ZOH.js";var u={copy:"Copy",copied:"Copied",failed:"Couldn't copy"};var i=function(r,t,o,n){var c=arguments.length,e=c<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,o):n,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(r,t,o,n);else for(var a=r.length-1;a>=0;a--)(p=r[a])&&(e=(c<3?p(e):c>3?p(t,o,e):p(t,o))||e);return c>3&&e&&Object.defineProperty(t,o,e),e},y=1500,b=async r=>typeof navigator>"u"||!navigator.clipboard?!1:navigator.clipboard.writeText(r).then(()=>!0).catch(()=>!1),s=class extends _{constructor(){super(...arguments),this.text=""}static{this.styles=[...h]}get _m(){return{...u,...this.messages}}async _copy(){let t=await b(this.text);this._result=t,this.dispatchEvent(new CustomEvent("str-copied",{detail:{ok:t},bubbles:!0,composed:!0})),clearTimeout(this._timer),this._timer=setTimeout(()=>{this._result=void 0},y)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer)}render(){let t=this._m,o=this._result===void 0?this.label??t.copy:this._result?t.copied:t.failed;return d`<button
      type="button"
      class="str-button str-small"
      part="button"
      aria-live="polite"
      ?disabled=${!this.text}
      @click=${()=>this._copy()}
    >
      ${o}
    </button>`}};i([l()],s.prototype,"text",void 0);i([l()],s.prototype,"label",void 0);i([l({attribute:!1})],s.prototype,"messages",void 0);i([f()],s.prototype,"_result",void 0);s=i([m("str-copy")],s);export{b as a};
//# sourceMappingURL=chunk-YNUGJXJJ.js.map
