import{L as u,N as v,a as g,b as e,f as l,h,i as p}from"./chunk-RAW67ZOH.js";var m={tags:"Tags",json:"JSON",copyJson:"Copy event JSON",signature:"Signature"};var y=g`
  :host {
    display: block;
    font-size: var(--str-text-sm);
  }
  dl {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: var(--str-space-1) var(--str-space-3);
    margin: 0;
  }
  dt {
    color: var(--str-color-on-surface-variant);
  }
  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }
  ul {
    margin: 0;
    padding-left: var(--str-space-4);
  }
  h4 {
    display: flex;
    gap: var(--str-space-3);
    align-items: center;
    margin: var(--str-space-4) 0 var(--str-space-1);
  }
  td {
    padding: 0 var(--str-space-2) var(--str-space-1) 0;
    vertical-align: top;
    overflow-wrap: anywhere;
  }
  pre,
  .sig {
    display: block;
    margin: 0;
    padding: var(--str-space-2);
    overflow: auto;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    background: var(--str-color-surface-container-low);
    border-radius: var(--str-radius-xs);
  }
`;var c=function(d,r,t,a){var i=arguments.length,s=i<3?r:a===null?a=Object.getOwnPropertyDescriptor(r,t):a,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(d,r,t,a);else for(var f=d.length-1;f>=0;f--)(o=d[f])&&(s=(i<3?o(s):i>3?o(r,t,s):o(r,t))||s);return i>3&&s&&Object.defineProperty(r,t,s),s},n=class extends v{constructor(){super(...arguments),this.facts=[],this.tags=[],this.json="",this.signature=""}static{this.styles=[...u,y]}_fact({label:r,value:t,code:a,copy:i}){let s=o=>a?e`<code>${o}</code>`:o;return e`<dt>${r}</dt>
      <dd>
        ${typeof t=="string"?s(t):e`<ul>${t.map(o=>e`<li>${s(o)}</li>`)}</ul>`}
        ${i&&typeof t=="string"?e`<str-copy exportparts="button" .text=${t} .label=${i}></str-copy>`:l}
      </dd>`}render(){let r={...m,...this.messages};return e`<dl>${this.facts.map(t=>this._fact(t))}</dl>
      ${this.tags.length>0?e`<h4>${r.tags}</h4>
              <table>
                ${this.tags.map(t=>e`<tr>${t.map(a=>e`<td><code>${a}</code></td>`)}</tr>`)}
              </table>`:l}
      ${this.json?e`<h4>
                ${r.json}
                <str-copy exportparts="button" .text=${this.json} .label=${r.copyJson}></str-copy>
              </h4>
              <pre>${this.json}</pre>`:l}
      ${this.signature?e`<h4>${r.signature}</h4>
              <code class="sig">${this.signature}</code>`:l}`}};c([p({attribute:!1})],n.prototype,"facts",void 0);c([p({attribute:!1})],n.prototype,"tags",void 0);c([p()],n.prototype,"json",void 0);c([p()],n.prototype,"signature",void 0);c([p({attribute:!1})],n.prototype,"messages",void 0);n=c([h("str-event-data")],n);
//# sourceMappingURL=chunk-3LHPUWC5.js.map
