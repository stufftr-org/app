import{L as v,N as E,a as _,b as d,f as u,h as f,i as p,j as h}from"./chunk-RAW67ZOH.js";var m={more:"More"};var c=function(t,e,o,n){var r=arguments.length,s=r<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,o):n,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(t,e,o,n);else for(var a=t.length-1;a>=0;a--)(l=t[a])&&(s=(r<3?l(s):r>3?l(e,o,s):l(e,o))||s);return r>3&&s&&Object.defineProperty(e,o,s),s},y=(t,e,o)=>{let n=t.bottom>o/2&&t.top>o-t.bottom,r=n?t.top:o-t.bottom,s=n?`bottom: ${o-t.top+4}px`:`top: ${t.bottom+4}px`,l=t.right<e/2?`left: ${Math.max(8,t.left)}px`:`right: ${Math.max(8,e-t.right)}px`;return`${s}; ${l}; max-height: ${r-12}px; overflow-y: auto`},i=class extends E{constructor(){super(...arguments),this.icon="\u22EF",this._open=!1,this._place="",this._onOutside=e=>{e.composedPath().includes(this)||(this._open=!1)},this._onKey=e=>{e.key==="Escape"&&(this._open=!1)},this._close=()=>{this._open=!1}}static{this.styles=[...v,_`
      :host {
        position: relative;
        display: inline-block;
      }
      .str-menu {
        position: fixed;
        z-index: 1000;
      }
    `]}_toggle(e){let o=e.getBoundingClientRect();this._place=y(o,window.innerWidth,window.innerHeight),this._open=!this._open}updated(e){e.has("_open")&&(this._open?this._listen():this._unlisten())}_listen(){document.addEventListener("click",this._onOutside,!0),document.addEventListener("keydown",this._onKey),window.addEventListener("scroll",this._close,!0),window.addEventListener("resize",this._close)}_unlisten(){document.removeEventListener("click",this._onOutside,!0),document.removeEventListener("keydown",this._onKey),window.removeEventListener("scroll",this._close,!0),window.removeEventListener("resize",this._close)}disconnectedCallback(){super.disconnectedCallback(),this._unlisten()}render(){let e=this.label??{...m,...this.messages}.more;return d`<button
        type="button"
        class="str-icon-button"
        part="button"
        aria-label=${e}
        title=${e}
        aria-haspopup="menu"
        aria-expanded=${this._open?"true":"false"}
        @click=${o=>this._toggle(o.currentTarget)}
      >
        <slot name="icon">${this.icon}</slot>
      </button>
      ${this._open?d`<div
              class="str-menu"
              part="menu"
              role="menu"
              style=${this._place}
              @click=${()=>{this._open=!1}}
            >
              <slot></slot>
            </div>`:u}`}};c([p()],i.prototype,"label",void 0);c([p()],i.prototype,"icon",void 0);c([p({attribute:!1})],i.prototype,"messages",void 0);c([h()],i.prototype,"_open",void 0);c([h()],i.prototype,"_place",void 0);i=c([f("str-menu-button")],i);
//# sourceMappingURL=chunk-OYT72ZWC.js.map
