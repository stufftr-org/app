import{a as w}from"./chunk-HKC2O3SH.js";import{L as m,N as y,a as f,b as l,f as p,h as d,i as c,j as T}from"./chunk-RAW67ZOH.js";import"./chunk-KVMUXFPB.js";var h=e=>e.toLowerCase().replace(/^#+/,"").replace(/[^\w\u0080-\uffff-]/g,"").trim(),S=e=>/^[\d-]+$/.test(e),$=e=>{let t=e.match(/#[\w\u0080-\uffff][\w\u0080-\uffff-]*/g);return t?[...new Set(t.map(h).filter(r=>r&&!S(r)))]:[]},x={id:"hashtag",type:"string",enrichFormData:(e,t)=>{let r=t.metadata??{};if(r.autoExtract===!1)return{};let s=t.attachTo??r.autoExtractFrom;if(!s)return{};let a=typeof e[s]=="string"?e[s]:"";if(!a)return{};let i=Array.isArray(e[t.id])?e[t.id]:[],n=new Set(i),o=$(a).filter(A=>!n.has(A));return o.length?{[t.id]:[...i,...o]}:{}},validate:(e,t)=>{if(!Array.isArray(e))return{success:!1,error:{field:t.id,message:"Hashtags must be an array of strings",code:"INVALID_TYPE"}};let s=(t.metadata||{}).maxTags??20;if(e.length>s)return{success:!1,error:{field:t.id,message:`Maximum ${s} hashtags allowed`,code:"TOO_MANY_TAGS"}};for(let a of e)if(typeof a!="string"||a.trim().length===0)return{success:!1,error:{field:t.id,message:"Each hashtag must be a non-empty string",code:"INVALID_TAG"}};return{success:!0,data:void 0}},serializeValue:e=>Array.isArray(e)?e.join(","):String(e),deserializeValue:e=>e?e.split(",").map(h).filter(Boolean):[],formatValue:e=>Array.isArray(e)?e.map(t=>`#${t}`).join(" "):"",jsonSchema:()=>({type:"array",items:{type:"string",description:"A lowercase word or words joined by -, without #"}})};var V=f`
  :host {
    display: block;
  }
  .container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  /* Looks like str-input, with chips inside */
  .chip-box {
    display: flex;
    flex-wrap: wrap;
    gap: var(--str-space-2);
    align-items: center;
    min-height: 2.75em;
    padding: var(--str-space-1) var(--str-space-2);
    border: 1px solid var(--str-color-outline);
    border-radius: var(--str-radius-xs);
    background: var(--str-color-surface-container-lowest);
    cursor: text;
  }
  .chip-box:focus-within {
    border-color: var(--str-color-primary);
    box-shadow: inset 0 0 0 1px var(--str-color-primary);
  }

  .chip {
    border-color: transparent;
    background: var(--str-color-tertiary-container);
    color: var(--str-color-on-tertiary-container);
  }
  .chip .remove {
    background: none;
    border: none;
    cursor: pointer;
    color: inherit;
    padding: 0 2px;
    font-size: var(--str-text-lg);
    line-height: 1;
  }

  .inline-input {
    flex: 1;
    min-width: 100px;
    padding: 0.2rem;
    border: none;
    outline: none;
    background: transparent;
    color: inherit;
    font: inherit;
  }

  .suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
  }

`;var v=function(e,t,r,s){var a=arguments.length,i=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(e,t,r,s);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(i=(a<3?n(i):a>3?n(t,r,i):n(t,r))||i);return a>3&&i&&Object.defineProperty(t,r,i),i},u=class extends y{constructor(){super(...arguments),this.value=[],this.field=null,this.inputValue=""}static{this.styles=[...m,V]}get tags(){return Array.isArray(this.value)?this.value.filter(t=>typeof t=="string"):typeof this.value=="string"?this.value.split(/[\s,]+/).map(h).filter(t=>t.length>0):[]}get config(){return this.field?.metadata||{}}get maxTags(){return this.config.maxTags??20}get suggestions(){return(this.config.suggestions??[]).filter(t=>!this.tags.includes(t))}emitValue(t){this.value=t,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}addTags(t){let r=this.tags,s=t.split(/[,\s]+/).map(h).filter(a=>a.length>0&&!r.includes(a));s.length!==0&&(r.length+s.length>this.maxTags||(this.emitValue([...r,...s]),this.inputValue=""))}removeTag(t){this.emitValue(this.tags.filter(r=>r!==t))}handleKeydown(t){(t.key==="Enter"||t.key===",")&&(t.preventDefault(),this.addTags(this.inputValue)),t.key==="Backspace"&&this.inputValue===""&&this.tags.length>0&&this.emitValue(this.tags.slice(0,-1))}handleBlur(){this.inputValue.trim()&&this.addTags(this.inputValue)}focusInput(){this.shadowRoot?.querySelector(".inline-input")?.focus()}render(){let t=this.tags;return l`
      <div class="container">
        <div class="chip-box" @click=${this.focusInput}>
          ${t.map(r=>l`
              <span class="chip str-chip" part="chip">
                #${r}
                <button
                  type="button"
                  class="remove" part="button"
                  @click=${()=>this.removeTag(r)}
                >
                  ×
                </button>
              </span>
            `)}
          ${t.length<this.maxTags?l`
                <input
                  class="inline-input"
                  type="text"
                  placeholder=${t.length===0?"Add hashtags\u2026":""}
                  .value=${this.inputValue}
                  @input=${r=>{this.inputValue=r.target.value}}
                  @keydown=${this.handleKeydown}
                  @blur=${this.handleBlur}
                />
              `:p}
        </div>

        ${this.suggestions.length>0?l`
              <div class="suggestions">
                ${this.suggestions.map(r=>l`
                    <button
                      type="button"
                      class="str-chip" part="chip"
                      @click=${()=>this.addTags(r)}
                    >
                      #${r}
                    </button>
                  `)}
              </div>
            `:p}

        <div class="str-hint" part="hint">
          Press Enter or comma to add. #hashtags in your post content are
          auto-included.
        </div>
      </div>
    `}};v([c({type:Object})],u.prototype,"value",void 0);v([c({type:Object})],u.prototype,"field",void 0);v([T()],u.prototype,"inputValue",void 0);u=v([d("str-hashtag-input")],u);var b=function(e,t,r,s){var a=arguments.length,i=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(e,t,r,s);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(i=(a<3?n(i):a>3?n(t,r,i):n(t,r))||i);return a>3&&i&&Object.defineProperty(t,r,i),i},g=class extends y{constructor(){super(...arguments),this.value=[],this.field=null}static{this.styles=[...m,f`
    :host {
      display: block;
    }
    .tags {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      align-items: center;
      max-width: 100%;
    }
    .tag {
      border-color: transparent;
      background: var(--str-color-tertiary-container);
      color: var(--str-color-on-tertiary-container);
    }
  `]}render(){let t=Array.isArray(this.value)?this.value:[];return t.length===0?p:l`<div class="tags">${t.map(r=>l`<span class="tag str-chip" part="chip">#${r}</span>`)}</div>`}};b([c({type:Array})],g.prototype,"value",void 0);b([c({type:Object})],g.prototype,"field",void 0);g=b([d("str-hashtag-view")],g);w.register({...x,inputTagName:"str-hashtag-input",viewTagName:"str-hashtag-view"});export{u as StrHashtagInput,g as StrHashtagView,x as hashtagPlugin};
//# sourceMappingURL=web-YM7DCHD5.js.map
