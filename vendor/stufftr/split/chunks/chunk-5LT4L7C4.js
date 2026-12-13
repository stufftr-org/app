import{a as d}from"./chunk-FCETJP2G.js";import{a as x}from"./chunk-ADYBMVYI.js";import{c as S}from"./chunk-36RCAI7N.js";import{a as w}from"./chunk-TZTVR7MY.js";import{L as v,N as b,a as h,b as u,f as m,h as f,i as _,j as c,q as g}from"./chunk-RAW67ZOH.js";S({id:"local",label:d.heading,tagName:"str-post-local",load:()=>import("./local-AO7QQMV4.js"),attributes:{"no-edit":""},count:w});var $=h`
    :host {
      display: inline-block;
    }
    .panel {
      position: fixed;
      inset: auto;
      margin: 0;
      width: min(20rem, calc(100vw - 1rem));
      max-height: calc(100vh - 1rem);
      overflow: auto;
      padding: 0.75rem;
      background: var(--str-color-surface-container-lowest);
      color: var(--str-color-on-surface);
      border: 1px solid var(--str-color-outline-variant);
      border-radius: var(--str-radius-sm);
      box-shadow: 0 8px 24px color-mix(in srgb, var(--str-color-shadow) 15%, transparent);
      font-size: var(--str-text-md);
    }
    str-choice-list {
      margin-top: var(--str-space-3);
    }
`;var a=function(s,t,e,i){var o=arguments.length,r=o<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,t,e,i);else for(var p=s.length-1;p>=0;p--)(l=s[p])&&(r=(o<3?l(r):o>3?l(t,e,r):l(t,e))||r);return o>3&&r&&Object.defineProperty(t,e,r),r},n=class extends b{constructor(){super(...arguments),this._value="",this._open=!1,this._place=()=>{let t=this._panel(),e=this.renderRoot.querySelector(".field-action");if(!t||!e)return;t.style.maxHeight="";let{top:i,left:o}=x(e.getBoundingClientRect(),t.getBoundingClientRect(),{width:window.innerWidth,height:window.innerHeight},"start");t.style.top=`${i}px`,t.style.left=`${o}px`,t.style.maxHeight=`${window.innerHeight-i-8}px`}}static{this.styles=[...v,$]}disconnectedCallback(){super.disconnectedCallback(),this._listen(!1)}_panel(){return this.renderRoot.querySelector(".panel")}_listen(t){let e=t?"addEventListener":"removeEventListener";window[e]("scroll",this._place,!0),window[e]("resize",this._place)}_onToggle(t){this._open=t.newState==="open",this._listen(this._open),this._open&&this._place()}_close(){let t=this._panel();t?.matches(":popover-open")&&t.hidePopover()}_run(){this._close(),this.action?.run()}get addFiles(){let t=this.action?.dropFiles;return t?e=>t(e):void 0}_dropped(t){this.action?.dropFiles&&(this._close(),this.action.dropFiles(t))}_pick(t){this._value=t,this.action?.setting.onChange(t)}render(){let t=this.action;if(!t)return m;let{setting:e}=t,i=this._value||e.value;return u`
      <button
        type="button"
        class="field-action str-icon-button"
        part="button"
        title=${t.label}
        aria-label=${t.label}
        aria-haspopup="dialog"
        aria-expanded=${this._open?"true":"false"}
        popovertarget="panel"
      >${g(t.icon)}</button>
      <div
        id="panel"
        class="panel"
        part="menu"
        popover="auto"
        role="dialog"
        aria-label=${t.label}
        @toggle=${this._onToggle}
      >
        <str-drop-zone
          pick="none"
          label=${t.runLabel??t.label}
          hint=${t.dropFiles?t.dropLabel??"":""}
          @choose=${this._run}
          @files=${o=>this._dropped(o.detail)}
        ></str-drop-zone>
        <str-choice-list
          label=${e.label}
          hint=${e.hint??""}
          value=${i}
          .options=${e.options}
          @change=${o=>this._pick(o.detail)}
        ></str-choice-list>
      </div>
    `}};a([_({attribute:!1})],n.prototype,"action",void 0);a([c()],n.prototype,"_value",void 0);a([c()],n.prototype,"_open",void 0);n=a([f("str-field-action-panel")],n);
//# sourceMappingURL=chunk-5LT4L7C4.js.map
