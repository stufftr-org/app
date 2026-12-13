import{L as g,N as _,b as h,h as f,i as n,k as u}from"./chunk-RAW67ZOH.js";var c={close:"Close"};var l=function(r,t,e,o){var a=arguments.length,s=a<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(r,t,e,o);else for(var p=r.length-1;p>=0;p--)(d=r[p])&&(s=(a<3?d(s):a>3?d(t,e,s):d(t,e))||s);return a>3&&s&&Object.defineProperty(t,e,s),s},m=(r,t,e)=>{let o=r.getBoundingClientRect();return t<o.left||t>o.right||e<o.top||e>o.bottom},i=class extends _{constructor(){super(...arguments),this.heading="",this.open=!1,this.backdropClose=!1,this._pressedOutside=!1}static{this.styles=[...g]}get _m(){return{...c,...this.messages}}showModal(){this.open=!0}close(){this.open=!1}updated(){let t=this._dialog;t&&(this.open&&!t.open?t.showModal():!this.open&&t.open&&t.close())}_onClose(){this._dialog?.open||(this.open=!1,this.dispatchEvent(new Event("close")))}_onPointerDown(t){this._pressedOutside=t.target===this._dialog&&m(this._dialog,t.clientX,t.clientY)}_onClick(t){let e=this._dialog,o=this._pressedOutside;this._pressedOutside=!1,!(!this.backdropClose||!o||!e||t.target!==e)&&m(e,t.clientX,t.clientY)&&this.close()}render(){return h`<dialog
      class="str-dialog"
      part="dialog"
      aria-label=${this.heading}
      @close=${()=>this._onClose()}
      @pointerdown=${t=>this._onPointerDown(t)}
      @click=${t=>this._onClick(t)}
    >
      <div class="str-dialog-header" part="header">
        <h2 class="str-dialog-title">${this.heading}</h2>
        <button type="button" class="str-button str-text" part="button" @click=${()=>this.close()}>
          ${this._m.close}
        </button>
      </div>
      <div class="str-dialog-body"><slot></slot></div>
    </dialog>`}};l([n()],i.prototype,"heading",void 0);l([n({type:Boolean,reflect:!0})],i.prototype,"open",void 0);l([n({type:Boolean,attribute:"backdrop-close"})],i.prototype,"backdropClose",void 0);l([n({attribute:!1})],i.prototype,"messages",void 0);l([u("dialog")],i.prototype,"_dialog",void 0);i=l([f("str-dialog")],i);
//# sourceMappingURL=chunk-UFC5DSPF.js.map
