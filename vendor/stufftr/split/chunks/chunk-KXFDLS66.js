import{L as g,N as b,a as h,b as c,h as u,i as p,k as m}from"./chunk-RAW67ZOH.js";var i=function(s,o,r,l){var n=arguments.length,t=n<3?o:l===null?l=Object.getOwnPropertyDescriptor(o,r):l,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(s,o,r,l);else for(var d=s.length-1;d>=0;d--)(a=s[d])&&(t=(n<3?a(t):n>3?a(o,r,t):a(o,r))||t);return n>3&&t&&Object.defineProperty(o,r,t),t},e=class extends b{constructor(){super(...arguments),this.label="",this.heading="",this.variant="tonal"}static{this.styles=[...g,h`
      :host {
        display: inline-block;
      }
      str-dialog::part(dialog) {
        width: min(44rem, 100vw - 2rem);
      }
    `]}open(){this._dialog?.showModal(),this.dispatchEvent(new Event("str-open"))}close(){this._dialog?.close()}render(){return c`<button
        type="button"
        class="str-button str-${this.variant}"
        part="button"
        @click=${()=>this.open()}
      >
        ${this.label}
      </button>
      <str-dialog
        heading=${this.heading||this.label}
        backdrop-close
        exportparts="dialog, header"
        @close=${()=>this.dispatchEvent(new Event("close"))}
      >
        <slot></slot>
      </str-dialog>`}};i([p()],e.prototype,"label",void 0);i([p()],e.prototype,"heading",void 0);i([p()],e.prototype,"variant",void 0);i([m("str-dialog")],e.prototype,"_dialog",void 0);e=i([u("str-dialog-button")],e);
//# sourceMappingURL=chunk-KXFDLS66.js.map
