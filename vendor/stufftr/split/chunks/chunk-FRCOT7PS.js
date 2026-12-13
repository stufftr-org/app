import{a as E,b as K,c as z}from"./chunk-7QASVQ6V.js";import{a as G,d as N}from"./chunk-AINQYMKR.js";import{a as U}from"./chunk-YLHW7OCO.js";import{L as T,N as x,a as I,b as m,f as k,h as _,i as l,j as Y,k as B,p as Z}from"./chunk-RAW67ZOH.js";import{Ea as C,a as w,b as $,f as v,g as O,ia as D,la as P,sa as M,ta as A}from"./chunk-UM4QNRHE.js";var q=t=>[t.mapTo].flat(),ne=(t,e)=>!$(e)&&q(t).some(r=>r.kind===e&&r.target==="tag"&&r.tagName==="a")&&q(t).some(r=>r.kind===e&&r.target==="content"),W=t=>{if(typeof t=="string")return t.trim()!=="";let e=Array.isArray(t)?t:[t];return e.length>0&&e.every(r=>typeof r=="string"?r.trim()!=="":typeof r=="object"&&r)},j=t=>{if(typeof t=="string")return t.startsWith("30818:")?t:void 0;let e=t;if(e&&typeof e.dTag=="string"&&e.dTag&&typeof e.resolvedPubkey=="string"&&e.resolvedPubkey)return`30818:${e.resolvedPubkey}:${e.dTag}`;let r=e?.wikiEntity;if(r&&typeof r.dTag=="string"&&typeof r.pubkey=="string")return`30818:${r.pubkey}:${r.dTag}`};function F(t){return(Array.isArray(t)?t:[t]).flatMap(e=>j(e)??[])}var oe=t=>typeof t=="string"&&/^https?:\/\/[^\s(),]+$/.test(t),ie=t=>{if(j(t)||typeof t!="object"||!t)return;let{displayName:e,externalIds:r}=t,n=typeof e=="string"?e.replace(/\s+/g," ").trim():"",s=Array.isArray(r)?r.filter(oe):[];return n?{name:n,links:s}:void 0};function ae(t,e){let r=A(t);return(Array.isArray(e)?e:[e]).flatMap(n=>{let s=j(n);if(s){let a=G(s);return a?[`${r}: nostr:${a}`]:[]}let o=ie(n);return o?[`${r}: ${o.name}${o.links.length?` (${o.links.join(", ")})`:""}`]:[]})}var L=/^(.+?):\s*nostr:(naddr1[02-9ac-hj-np-z]+)\s*$/i,Ne=t=>{let[,e="",r=""]=t.trim().match(L)??[],n=r?N(r):void 0;return n?{label:e.trim(),address:n}:void 0},ce=/^(.+?):\s*(\S.*?)(?:\s*\((https?:\/\/[^\s(),]+(?:,\s*https?:\/\/[^\s(),]+)*)\))?$/,J=(t,e)=>{let[,r="",n="",s=""]=t.match(ce)??[],o=e.find(a=>A(a)===r.trim());if(!(!o||!n))return{field:o,named:{name:n,links:s?s.split(/,\s*/):[]}}};function de(t,e){let r=t.split(`
`),n=c=>L.test(c)||!!J(c,e),s=r.length;for(;s>0&&n(r[s-1]?.trim()??"");)s--;let o=new Map,a=new Map,i=(c,p,f)=>c.set(p,[...c.get(p)??[],f]),d=0;for(let c of r.slice(s).map(p=>p.trim())){let[,p="",f=""]=c.match(L)??[],g=f?void 0:J(c,e);if(g&&i(a,g.field.id,g.named),!f)continue;let V=N(f),R=e.find(se=>A(se)===p.trim())??e[d++];V&&R&&i(o,R.id,V)}return{text:r.slice(0,s).join(`
`).trimEnd(),roles:o,named:a}}function Q(t,e){let r=i=>typeof i=="object"&&i!==null,n=i=>Array.isArray(i)&&i.length===0,s=i=>{let d=e[i.id];return i.type==="ref"||(Array.isArray(d)?d.some(r):r(d))},o=t.filter(i=>!s(i)).map(i=>e[i.id]).filter(i=>i!=null&&!n(i)).map(i=>Array.isArray(i)?i.join(", "):i),a=t.filter(s).flatMap(i=>ae(i,e[i.id]));return[...o,...a].join(`
`)}var H=(t,e)=>t.type==="ref"||t.metadata?.linkOnly===!0?F(e)[0]??e:e,le=t=>{let[,e="",...r]=t.split(":"),n=r.join(":");return{dTag:n,resolvedPubkey:e,externalIds:[],wikiEntity:{pubkey:e,dTag:n}}},pe=({name:t,links:e})=>({dTag:"",resolvedPubkey:"",externalIds:e,displayName:t,unlinked:!0}),fe=(t,e)=>{let r=new Set(e.flatMap(s=>s.links)),n=t.flatMap(s=>s[0]==="i"&&s[1]&&!r.has(s[1])?[s[1]]:[]);return n.length?[{dTag:"",resolvedPubkey:"",externalIds:n,unlinked:!0}]:[]};function Ie(t,e){let r=e.filter(c=>ne(c,t.kind));if(r.length===0)return{text:t.content,values:{},tags:t.tags};let{text:n,roles:s,named:o}=de(t.content,r),a={};for(let c of r){let p=o.get(c.id)??[],f=[...(s.get(c.id)??[]).map(le),...p.map(pe)];f.length!==0&&(a[c.id]=c.metadata?.multiple?[...f,...fe(t.tags,p)]:f[0])}let i=new Set([...s.values()].flat()),d=t.tags.filter(c=>!(c[0]==="a"&&i.has(c[1]??"")));return{text:n,values:a,tags:d}}function X(t,e){switch(t.type){case"string":if(typeof e!="string"&&!Array.isArray(e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a string or string array`,code:"INVALID_TYPE"}};if(Array.isArray(e)&&e.some(r=>typeof r!="string"))return{success:!1,error:{field:t.id,message:`Field "${t.id}" array must contain only strings`,code:"INVALID_TYPE"}};break;case"number":if(typeof e!="number"||Number.isNaN(e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a valid number`,code:"INVALID_TYPE"}};break;case"boolean":if(typeof e!="boolean")return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a boolean`,code:"INVALID_TYPE"}};break;case"enum":if(!P(t,e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be one of: ${t.options?.map(D).join(", ")}`,code:"INVALID_ENUM_VALUE"}};break;case"geo":if(typeof e=="object"&&e!==null&&"geohash"in e){if(!E(e.geohash))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must contain a valid geohash`,code:"INVALID_GEO"}}}else if(!E(e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a valid geohash string`,code:"INVALID_GEO"}};break;case"ref":if(!W(e))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a reference`,code:"INVALID_REF"}};break;case"date":{let r=typeof e=="object"&&e!==null?Reflect.get(e,"start"):"";if(typeof r!="string"||r.trim()==="")return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be a date`,code:"INVALID_DATE"}};break}case"profile":{if(!(Array.isArray(e)?e:[e]).every(s=>{let o=typeof s=="object"&&s!==null?Reflect.get(s,"pubkey"):"";return typeof o=="string"&&/^[0-9a-f]{64}$/.test(o)}))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must name people by their public key`,code:"INVALID_PROFILE"}};break}case"object":{if(!(Array.isArray(e)?e:[e]).every(n=>typeof n=="object"&&n!==null&&!Array.isArray(n)))return{success:!1,error:{field:t.id,message:`Field "${t.id}" must be an object or a list of objects`,code:"INVALID_TYPE"}};break}}return{success:!0,data:void 0}}var ue=(t,e,r={})=>{let n=[],s=v(t,r);for(let o of t.fields){let a=s.length===0||w(o).some(i=>s.includes(i.kind));o.required&&a&&!(o.id in e)&&n.push({field:o.id,message:`Required field "${o.id}" is missing`,code:"MISSING_REQUIRED_FIELD"})}for(let[o,a]of Object.entries(e)){let i=t.fields.find(c=>c.id===o);if(!i){n.push({field:o,message:`Unknown field "${o}" not in manifest`,code:"UNKNOWN_FIELD"});continue}let d=X(i,a);d.success||n.push(d.error)}return n.length>0?{success:!1,error:n}:{success:!0,data:void 0}},me=(t,e,r,n)=>{if(!(t<3e4||t>=4e4||e.some(o=>o.mapTo.tagName==="d"))){if(n!==void 0){r.push(["d",n]);return}r.push(["d",""])}},he=(t,e,r)=>{if(e.length===0)return $(t)?"{}":"";if(!$(t))return Q(e,r);let n={};for(let s of e){let o=r[s.id];if(o===void 0)continue;let a=H(s,o);s.mapTo.path?ke(n,s.mapTo.path,a):n[s.id]=a}return JSON.stringify(n)},S=(t,e,r,n,s)=>{let a=n.tagSerializer?.(r,s)??(s.type==="ref"?F(r)[0]:void 0)??Ae(r);if(!a)return;let i=Array.isArray(s.mapTo)?[]:s.mapTo.tagExtra??[];t.push([e,a,...i])},ge=(t,e,r,n)=>{let s=K(e);if(!s){S(t,"g",e,r,n);return}t.push(...z(s))},ye=(t,e,r,n)=>{for(let s of t){let o=e[s.id];if(!(o===void 0||!s.mapTo.tagName)){if(Array.isArray(o)){for(let a of o)S(n,s.mapTo.tagName,a,r,s);continue}if(s.mapTo.tagName==="g"){ge(n,o,r,s);continue}S(n,s.mapTo.tagName,o,r,s)}}},be=(t,e,r,n)=>{if(r)for(let s of t){let o=e[s.id];if(o===void 0)continue;let a=r(o,s);if(a)for(let i of a)n.push(i)}},ee=t=>{let e=new Set,r=[];for(let n of t){let s=JSON.stringify(n);e.has(s)||(e.add(s),r.push(n))}return r},$e=(t,e,r,n)=>{let s=[],o=e.filter(d=>d.mapTo.target==="content"),a=e.filter(d=>d.mapTo.target==="tag");me(t,a,s,n.dTag);let i=he(t,o,r);return ye(a,r,n,s),be(a,r,n.extraTagsFn,s),n.manifestRef&&s.push(["a",n.manifestRef]),{kind:t,created_at:n.createdAt||Math.floor(Date.now()/1e3),tags:U(ee(s)),content:i,pubkey:n.pubkey||""}},Ae=t=>typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):typeof t=="object"&&t!==null?JSON.stringify(t):String(t),ke=(t,e,r)=>{let n=e.split("."),s=t;for(let o=0;o<n.length-1;o++){let a=n[o];a in s||(s[a]={}),s=s[a]}s[n[n.length-1]]=r},_e=t=>t,Ke=(t,e,r={})=>{let n=M(t);if(!n.success)return n;let s=ue(t,e,r);if(!s.success)return s;let o=v(t,r),a=t.linkManifest===!1?{...r,manifestRef:void 0}:r,i=[];for(let p of o){let f=O(t,p,o);if(f.length===0)continue;let g=$e(p,f,e,a);i.push(t.linkManifest===!1?g:{...g,tags:ee([...g.tags,...C(t.id)])})}return{success:!0,data:{events:_e(i),manifest:t,metadata:{createdAt:r.createdAt||Math.floor(Date.now()/1e3),sourceForm:e,addressableDTag:r.dTag}}}};var te=I`
  :host {
    display: block;
  }
  .drop {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--str-space-2);
    padding: var(--str-space-4) var(--str-space-3);
    border: 2px dashed var(--str-color-outline-variant);
    border-radius: var(--str-radius-sm);
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
    text-align: center;
  }
  .drop.over {
    border-color: var(--str-color-primary);
    background: color-mix(in srgb, var(--str-color-primary) 6%, transparent);
  }
  .drop .str-icon {
    width: 2em;
    height: 2em;
    color: var(--str-color-primary);
  }
  input[type='file'] {
    display: none;
  }
`,re=I`
  :host {
    display: block;
  }
  fieldset {
    margin: 0;
    padding: 0;
    border: 0;
  }
  legend {
    margin-bottom: var(--str-space-1);
    padding: 0;
    font-weight: 600;
  }
  .option {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0 var(--str-space-2);
    padding: var(--str-space-1) var(--str-space-1);
    border-radius: var(--str-radius-sm);
    cursor: pointer;
  }
  .option:hover {
    background: var(--str-color-surface-container-low);
  }
  .option input {
    grid-row: span 2;
    align-self: start;
    margin: 0.2em 0 0;
  }
  .description,
  .hint {
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
  }
  .hint {
    margin: var(--str-space-2) 0 0;
  }
`;var b=function(t,e,r,n){var s=arguments.length,o=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,r):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,n);else for(var i=t.length-1;i>=0;i--)(a=t[i])&&(o=(s<3?a(o):s>3?a(e,r,o):a(e,r))||o);return s>3&&o&&Object.defineProperty(e,r,o),o},Te=0,y=class extends x{constructor(){super(...arguments),this.label="",this.hint="",this.value="",this.options=[],this.disabled=!1,this._name=`str-choice-${++Te}`}static{this.styles=[...T,re]}_pick(e){this.value=e,this.dispatchEvent(new CustomEvent("change",{detail:e,bubbles:!0,composed:!0}))}render(){return m`<fieldset ?disabled=${this.disabled}>
        ${this.label?m`<legend>${this.label}</legend>`:k}
        ${this.options.map(e=>m`<label class="option">
            <input
              type="radio"
              name=${this._name}
              .value=${e.value}
              .checked=${e.value===this.value}
              @change=${()=>this._pick(e.value)}
            />
            <span>${e.label}</span>
            ${e.description?m`<span class="description">${e.description}</span>`:k}
          </label>`)}
      </fieldset>
      ${this.hint?m`<p class="hint">${this.hint}</p>`:k}`}};b([l()],y.prototype,"label",void 0);b([l()],y.prototype,"hint",void 0);b([l()],y.prototype,"value",void 0);b([l({attribute:!1})],y.prototype,"options",void 0);b([l({type:Boolean})],y.prototype,"disabled",void 0);y=b([_("str-choice-list")],y);var h=function(t,e,r,n){var s=arguments.length,o=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,r):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,n);else for(var i=t.length-1;i>=0;i--)(a=t[i])&&(o=(s<3?a(o):s>3?a(e,r,o):a(e,r))||o);return s>3&&o&&Object.defineProperty(e,r,o),o},u=class extends x{constructor(){super(...arguments),this.label="",this.hint="",this.accept="",this.multiple=!1,this.disabled=!1,this.pick="files",this._over=!1}static{this.styles=[...T,te]}_fire(e,r){this.dispatchEvent(new CustomEvent(e,{detail:r,bubbles:!0,composed:!0}))}_choose(){this.pick==="none"?this._fire("choose"):this._input?.click()}_drop(e){e.preventDefault(),this._over=!1;let r=[...e.dataTransfer?.files??[]];r.length>0&&!this.disabled&&this._fire("files",r)}render(){return m`<div
      class="drop ${this._over?"over":""}"
      @dragover=${e=>{this.disabled||(e.preventDefault(),this._over=!0)}}
      @dragleave=${()=>{this._over=!1}}
      @drop=${e=>this._drop(e)}
    >
      ${Z("upload")}
      <button
        type="button"
        class="str-button str-filled str-small"
        part="button primary"
        ?disabled=${this.disabled}
        @click=${()=>this._choose()}
      >
        ${this.label}
      </button>
      ${this.hint?m`<span>${this.hint}</span>`:""}
      <input
        type="file"
        accept=${this.accept}
        ?multiple=${this.multiple}
        @change=${e=>{let r=e.target,n=[...r.files??[]];r.value="",n.length>0&&this._fire("files",n)}}
      />
    </div>`}};h([l()],u.prototype,"label",void 0);h([l()],u.prototype,"hint",void 0);h([l()],u.prototype,"accept",void 0);h([l({type:Boolean})],u.prototype,"multiple",void 0);h([l({type:Boolean})],u.prototype,"disabled",void 0);h([l()],u.prototype,"pick",void 0);h([Y()],u.prototype,"_over",void 0);h([B("input[type=file]")],u.prototype,"_input",void 0);u=h([_("str-drop-zone")],u);export{F as a,Ne as b,de as c,Ie as d,ue as e,Ke as f};
//# sourceMappingURL=chunk-FRCOT7PS.js.map
