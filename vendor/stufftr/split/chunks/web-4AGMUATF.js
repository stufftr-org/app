import{a as D,b as Z,c as $,f as A,j,k as O,l as P,q as R,t as _}from"./chunk-5Q7EXSUJ.js";import"./chunk-7QASVQ6V.js";import{a as x}from"./chunk-HKC2O3SH.js";import{L as b,N as w,a as v,b as s,f as g,h as y,i as d,j as z}from"./chunk-RAW67ZOH.js";import"./chunk-KVMUXFPB.js";var G=(i,e,t,n)=>s`
  <label>
    ${t}
    <input
      class="tz str-input"
      part="input"
      type="text"
      list="str-date-time-zones"
      autocomplete="off"
      aria-invalid=${e?"true":"false"}
      .value=${i??$()}
      @focus=${r=>r.target.select()}
      @change=${r=>n(r.target.value.trim())}
    />
    <datalist id="str-date-time-zones">
      ${D().map(r=>s`<option value=${r}></option>`)}
    </datalist>
  </label>
`,V=(i,e,t)=>e?[]:[i.endTooEarly?t.endBeforeStart:void 0,i.unknownZone!==void 0?t.unknownTimeZone(i.unknownZone):void 0].flatMap(r=>r?[s`<p class="error str-field-error" role="alert">${r}</p>`]:[]);var f={start:"Start",end:"End",addEnd:"Add end",removeEnd:"Remove end",timeZone:"Time zone",endBeforeStart:"The end is before the start",unknownTimeZone:i=>`Unknown time zone: ${i}. Pick one from the list`,yourTime:i=>`Your time: ${i}`,inYourTime:"your time",zoneGuessed:"guessed from the place"};var m=function(i,e,t,n){var r=arguments.length,o=r<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,e,t,n);else for(var l=i.length-1;l>=0;l--)(a=i[l])&&(o=(r<3?a(o):r>3?a(e,t,o):a(e,t))||o);return r>3&&o&&Object.defineProperty(e,t,o),o},p=class extends w{constructor(){super(...arguments),this.messages={},this._endShown=!1}static{this.styles=[...b,v`
    :host {
      display: block;
    }

    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: 0.5rem 0.75rem;
    }

    label {
      display: flex;
      flex-direction: column;
      gap: var(--str-space-1);
      font-size: var(--str-text-sm);
      font-weight: 500;
    }

    label .str-input {
      width: auto;
      font-weight: 400;
    }

    .tz {
      width: 12rem;
    }

    .error {
      margin: var(--str-space-1) 0 0;
    }

  `]}get _m(){return{...f,...this.messages}}_emit(e){this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}_update(e,t){let n={...this.value??{start:""},...e};t&&!n.tzid&&(n.tzid=$()),n.end||delete n.end,this._emit(n.start?n:void 0)}_removeEnd(){if(this._endShown=!1,!this.value?.end)return;let{end:e,...t}=this.value;this._emit(t)}render(){let e=this.field?R(this.field,this.activeKinds)==="time":!1,t=e?"time":"day",n=e?"datetime-local":"date",r=u=>u?A(u,t):"",o=this._m,a=this._endShown||!!this.value?.end,l=u=>F=>this._update({[u]:F.target.value},e),E=this.value?O(this.value,t):!1,h=this.value?.tzid,T=e&&h!==void 0&&!Z(h);return s`
      <div class="row">
        <label>
          ${o.start}
          <input
            class="str-input"
            part="input"
            type=${n}
            .value=${r(this.value?.start)}
            @change=${l("start")}
          />
        </label>
        ${a?s`
              <label>
                ${o.end}
                <input
                  class="str-input"
                  part="input"
                  type=${n}
                  min=${r(this.value?.start)}
                  aria-invalid=${E||this.error?"true":"false"}
                  .value=${r(this.value?.end)}
                  @change=${l("end")}
                />
              </label>
              <button type="button" class="str-button str-text str-small" part="button" @click=${this._removeEnd}>${o.removeEnd}</button>
            `:s`<button type="button" class="str-button str-text str-small" part="button" @click=${()=>{this._endShown=!0}}>${o.addEnd}</button>`}
        ${e?G(h,T,o.timeZone,u=>this._update({tzid:u},e)):""}
      </div>
      ${V({endTooEarly:E,unknownZone:T?h:void 0},this.error,o)}
    `}};m([d({type:Object})],p.prototype,"value",void 0);m([d({type:Object})],p.prototype,"field",void 0);m([d({type:Array})],p.prototype,"activeKinds",void 0);m([d({type:Object})],p.prototype,"messages",void 0);m([d({type:String})],p.prototype,"error",void 0);m([z()],p.prototype,"_endShown",void 0);p=m([y("str-date-input")],p);var S=function(i,e,t,n){var r=arguments.length,o=r<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,e,t,n);else for(var l=i.length-1;l>=0;l--)(a=i[l])&&(o=(r<3?a(o):r>3?a(e,t,o):a(e,t))||o);return r>3&&o&&Object.defineProperty(e,t,o),o},c=class extends w{constructor(){super(...arguments),this.messages={}}static{this.styles=[...b,v`
    :host {
      display: block;
    }

    .date {
      padding: 0.25rem 0;
    }

    .tz,
    .viewer {
      font-size: var(--str-text-sm);
      color: var(--str-color-on-surface-variant);
    }

    .tz {
      margin-left: 0.375rem;
    }

  `]}render(){if(!j(this.value))return s``;let e={...f,...this.messages},t=P(this.value),r=(t.zone&&t.zoneGuessed?`${t.zone}, ${e.zoneGuessed}`:t.zone)??(t.inViewerZone?e.inYourTime:void 0);return s`<div class="date">
      ${t.text}${r?s`<span class="tz">${r}</span>`:g}
      ${t.viewerText?s`<div class="viewer">${e.yourTime(t.viewerText)}</div>`:g}
    </div>`}};S([d({type:Object})],c.prototype,"value",void 0);S([d({type:Object})],c.prototype,"field",void 0);S([d({type:Object})],c.prototype,"messages",void 0);c=S([y("str-date-view")],c);x.register({..._,inputTagName:"str-date-input",viewTagName:"str-date-view"});export{f as DEFAULT_DATE_MESSAGES,p as StrDateInput,c as StrDateView,_ as datePlugin};
//# sourceMappingURL=web-4AGMUATF.js.map
