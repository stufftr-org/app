import{a as x}from"./chunk-HKC2O3SH.js";import{L as h,N as d,a as u,b as l,h as f,i as c}from"./chunk-RAW67ZOH.js";import"./chunk-KVMUXFPB.js";var g={id:"stars",type:"number",validate:(r,t)=>{if(typeof r!="number")return{success:!1,error:{field:t.id,message:"Rating must be a number",code:"INVALID_TYPE"}};let e=t.metadata||{},n=e.min??1,a=e.max??5,s=e.step&&e.step>0?e.step:void 0;if(r<n||r>a)return{success:!1,error:{field:t.id,message:`Rating must be between ${n} and ${a}`,code:"OUT_OF_RANGE"}};if(s){let i=n+Math.round((r-n)/s)*s;if(Math.abs(i-r)>1e-8)return{success:!1,error:{field:t.id,message:`Rating must use step ${s}`,code:"INVALID_VALUE"}}}return{success:!0,data:void 0}},jsonSchema:r=>{let t=r.metadata||{};return{type:"number",description:`From ${t.min??1} to ${t.max??5}`}},formatValue:r=>typeof r!="number"?"0":"\u2605".repeat(r)+"\u2606".repeat(Math.max(0,5-r)),serializeValue:(r,t)=>{let e=typeof r=="number"?r:0,a=(t?.metadata||{}).max??5;return`${e.toString()}/${a}`},deserializeValue:r=>r.includes("/")?Number(r.split("/")[0]):Number(r)};var v=function(r,t,e,n){var a=arguments.length,s=a<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,e):n,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(r,t,e,n);else for(var o=r.length-1;o>=0;o--)(i=r[o])&&(s=(a<3?i(s):a>3?i(t,e,s):i(t,e))||s);return a>3&&s&&Object.defineProperty(t,e,s),s},p=class extends d{constructor(){super(...arguments),this.value=0,this.field=null}static{this.styles=[...h,u`
    :host {
      display: block;
    }

    .stars-row {
      display: flex;
      align-items: center;
      gap: 0.125rem;
      flex-wrap: wrap;
    }

    .star {
      font-size: var(--str-text-2xl);
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0.125rem;
      transition:
        transform 0.1s,
        color 0.15s;
      line-height: 1;
      position: relative;
      width: 1.75rem;
      height: 1.75rem;
    }

    .star:hover {
      transform: scale(1.2);
    }

    .star-glyph {
      position: absolute;
      inset: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      user-select: none;
    }

    .star-bg {
      color: var(--str-color-outline-variant);
    }

    .star-fill {
      color: var(--str-color-rating);
      overflow: hidden;
      white-space: nowrap;
    }

    .value-label {
      margin-left: 0.5rem;
      font-size: var(--str-text-md);
      color: var(--str-color-on-surface-variant);
    }

    .value-input {
      margin-left: 0.5rem;
      width: 5rem;
      min-height: 2.25em;
      padding: var(--str-space-1) var(--str-space-2);
    }
  `]}get config(){return this.field?.metadata||{}}get max(){return this.config.max??5}get min(){return this.config.min??1}get step(){let t=this.config.step??1;return t>0?t:1}clampAndSnap(t){let e=Math.min(this.max,Math.max(this.min,t)),n=this.min+Math.round((e-this.min)/this.step)*this.step;return Number(n.toFixed(10))}emitValue(t){this.value=t,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}selectStar(t,e){if(this.step>=1){this.emitValue(this.clampAndSnap(e));return}let a=t.currentTarget.getBoundingClientRect(),s=Math.min(a.width,Math.max(0,t.clientX-a.left)),i=a.width>0?s/a.width:1,o=e-1+i;this.emitValue(this.clampAndSnap(o))}onManualInput(t){let e=t.target,n=Number.parseFloat(e.value);Number.isNaN(n)||this.emitValue(this.clampAndSnap(n))}fillPercent(t){let e=this.value-(t-1);return Math.max(0,Math.min(1,e))*100}render(){let t=[];for(let e=1;e<=this.max;e++){let n=this.fillPercent(e);t.push(l`
        <button
          type="button"
          class="star"
          @click=${a=>this.selectStar(a,e)}
          title="${e} star${e>1?"s":""}"
        >
          <span class="star-glyph star-bg">★</span>
          <span class="star-glyph star-fill" style="width: ${n}%">★</span>
        </button>
      `)}return l`
      <div class="stars-row">
        ${t}
        <input
          class="value-input str-input"
          part="input"
          type="number"
          min="${this.min}"
          max="${this.max}"
          step="${this.step}"
          .value=${String(this.value||"")}
          @input=${this.onManualInput}
          aria-label="Rating value"
        />
        ${this.config.showNumber?l`<span class="value-label">${this.value}/${this.max}</span>`:""}
      </div>
    `}};v([c({type:Number})],p.prototype,"value",void 0);v([c({type:Object})],p.prototype,"field",void 0);p=v([f("str-stars-input")],p);var b=function(r,t,e,n){var a=arguments.length,s=a<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,e):n,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(r,t,e,n);else for(var o=r.length-1;o>=0;o--)(i=r[o])&&(s=(a<3?i(s):a>3?i(t,e,s):i(t,e))||s);return a>3&&s&&Object.defineProperty(t,e,s),s},m=class extends d{constructor(){super(...arguments),this.value=0,this.field=null}static{this.styles=[...h,u`
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
    }

    .stars {
      display: inline-flex;
      gap: 0.0625rem;
    }

    .star {
      font-size: var(--str-text-xl);
      line-height: 1;
    }

    .active {
      color: var(--str-color-rating);
    }

    .inactive {
      color: var(--str-color-outline-variant);
    }

    .rating-text {
      font-size: var(--str-text-md);
      color: var(--str-color-on-surface-variant);
      margin-left: 0.25rem;
    }
  `]}get config(){return this.field?.metadata||{}}render(){let t=this.config.max??5,e=typeof this.value=="number"?this.value:0,n=[];for(let a=1;a<=t;a++){let s=a<=e;n.push(l`<span class="star ${s?"active":"inactive"}"
          >${s?"\u2605":"\u2606"}</span
        >`)}return l`
      <span class="stars">${n}</span>
      <span class="rating-text">${e}/${t}</span>
    `}};b([c({type:Number})],m.prototype,"value",void 0);b([c({type:Object})],m.prototype,"field",void 0);m=b([f("str-stars-view")],m);x.register({...g,inputTagName:"str-stars-input",viewTagName:"str-stars-view"});export{p as StrStarsInput,m as StrStarsView,g as starsPlugin};
//# sourceMappingURL=web-OKWHX5QQ.js.map
