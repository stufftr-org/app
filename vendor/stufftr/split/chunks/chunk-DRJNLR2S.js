import{a as E,b,c as g}from"./chunk-YZ44VUW7.js";import{b as A,i as u,k as M,n as S,o as $,q as w}from"./chunk-ZM5BHPNX.js";import{a as x}from"./chunk-HKC2O3SH.js";import{L as y,N as _,b as n,f as j,h as d,i as a,j as v}from"./chunk-RAW67ZOH.js";import{Oa as h}from"./chunk-UM4QNRHE.js";var c=function(s,t,r,o){var p=arguments.length,e=p<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(s,t,r,o);else for(var l=s.length-1;l>=0;l--)(i=s[l])&&(e=(p<3?i(e):p>3?i(t,r,e):i(t,r))||e);return p>3&&e&&Object.defineProperty(t,r,e),e},f=class extends _{constructor(){super(...arguments),this.messages={},this._profiles=new Map}static{this.styles=[...y,g]}get _m(){return{...E,...this.messages}}get _people(){return u(this.value)}updated(t){if(!t.has("value"))return;let r=this._people.map(o=>o.pubkey).filter(o=>!this._profiles.has(o));r.length!==0&&h(r).then(o=>{o.size>0&&(this._profiles=new Map([...this._profiles,...o]))})}_emit(t){this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:t.length>0?t:void 0},bubbles:!0,composed:!0}))}_pick({pubkey:t,profile:r}){r&&(this._profiles=new Map([...this._profiles,[t,r]])),this._emit(S(this._people,{pubkey:t}))}render(){let t=this._m,r=M(this.field),o=this.field?.metadata?.searchRelays,p=Array.isArray(o)?o.filter(e=>typeof e=="string"):void 0;return n`
      <div class="people">
        ${this._people.map(e=>{let i=this._profiles.get(e.pubkey),l=A(e.pubkey,i);return n`
            <div class="person">
              ${b(e.pubkey,i)}
              <input
                class="role-input str-input"
                part="input"
                list="str-profile-roles"
                aria-label=${t.role}
                placeholder=${t.rolePlaceholder}
                .value=${e.role??""}
                @change=${k=>{let O=k.target.value.trim(),{role:I,...R}=e;this._emit(S($(this._people,e.pubkey),O?{...R,role:O}:R))}}
              />
              <button
                type="button"
                class="remove str-icon-button"
                part="button"
                aria-label=${t.remove(l)}
                @click=${()=>this._emit($(this._people,e.pubkey))}
              >
                ×
              </button>
            </div>
          `})}
      </div>
      <datalist id="str-profile-roles">
        ${r.map(e=>n`<option value=${e}></option>`)}
      </datalist>
      <str-people-search
        .exclude=${this._people.map(e=>e.pubkey)}
        .searchRelays=${p}
        .messages=${this.messages}
        exportparts="input, menu"
        @str-person-pick=${e=>this._pick(e.detail)}
      ></str-people-search>
    `}};c([a({type:Array})],f.prototype,"value",void 0);c([a({type:Object})],f.prototype,"field",void 0);c([a({type:Object})],f.prototype,"messages",void 0);c([v()],f.prototype,"_profiles",void 0);f=c([d("str-profile-input")],f);var P=function(s,t,r,o){var p=arguments.length,e=p<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(s,t,r,o);else for(var l=s.length-1;l>=0;l--)(i=s[l])&&(e=(p<3?i(e):p>3?i(t,r,e):i(t,r))||e);return p>3&&e&&Object.defineProperty(t,r,e),e},m=class extends _{constructor(){super(...arguments),this._profiles=new Map}static{this.styles=[...y,g]}updated(t){if(!t.has("value"))return;let r=u(this.value);r.length!==0&&h(r.map(o=>o.pubkey),{hints:r.flatMap(o=>o.relay?[o.relay]:[])}).then(o=>{this._profiles=o})}render(){let t=u(this.value);return t.length===0?j:n`<div class="people">
      ${t.map(r=>n`<div class="person">
          ${b(r.pubkey,this._profiles.get(r.pubkey),r.role)}
        </div>`)}
    </div>`}};P([a({type:Array})],m.prototype,"value",void 0);P([a({type:Object})],m.prototype,"field",void 0);P([v()],m.prototype,"_profiles",void 0);m=P([d("str-profile-view")],m);x.register({...w,inputTagName:"str-profile-input",viewTagName:"str-profile-view"});export{f as a,m as b};
//# sourceMappingURL=chunk-DRJNLR2S.js.map
