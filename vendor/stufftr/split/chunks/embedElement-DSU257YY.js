import{a as E,b as O,c as P,d as m,e as N,f as _,g as k,h as I,i as A,j as M,k as b,l as U}from"./chunk-OZX6AQZE.js";import{a as S}from"./chunk-ZIMFKBQH.js";import"./chunk-XQGNC7HO.js";import"./chunk-OHDC7BJB.js";import"./chunk-3LHPUWC5.js";import"./chunk-5LT4L7C4.js";import"./chunk-YNUGJXJJ.js";import"./chunk-FCETJP2G.js";import"./chunk-Q2K5SAAQ.js";import"./chunk-IPIR7V4S.js";import"./chunk-EMZWKKXD.js";import"./chunk-C4QAO7CR.js";import"./chunk-VIQ7L2FZ.js";import"./chunk-PCTGBOBB.js";import"./chunk-FRCOT7PS.js";import"./chunk-MZMVIZKL.js";import"./chunk-FB4YXUDO.js";import"./chunk-D5ZH46QQ.js";import"./chunk-6FFPCOS2.js";import"./chunk-VRZDX2EP.js";import"./chunk-7QASVQ6V.js";import"./chunk-AINQYMKR.js";import"./chunk-U6DK3HJM.js";import"./chunk-YLHW7OCO.js";import"./chunk-ADYBMVYI.js";import"./chunk-36RCAI7N.js";import"./chunk-HKC2O3SH.js";import"./chunk-KWASFMYV.js";import"./chunk-EMQHM433.js";import"./chunk-UFC5DSPF.js";import"./chunk-TZTVR7MY.js";import"./chunk-DU374IZA.js";import"./chunk-FUW42VKJ.js";import"./chunk-JO2CE4XL.js";import"./chunk-VARFDIAG.js";import"./chunk-EQYRRVV4.js";import"./chunk-OMVOEDAQ.js";import"./chunk-RHOZB4ER.js";import"./chunk-32VBOCWE.js";import"./chunk-S64VV5MA.js";import{L as w,N as x,a as f,b as o,f as h,h as g,i as d,j as l,k as $,x as y}from"./chunk-RAW67ZOH.js";import"./chunk-UM4QNRHE.js";import"./chunk-KVMUXFPB.js";var D=new Map([[Boolean,"boolean"],[String,"string"],[void 0,"string"],[Number,"number"],[Array,"list"],[Object,"json"]]);function v(u){return[...customElements.get(u)?.elementProperties?.entries()??[]].flatMap(([e,s])=>{let i=D.get(s.type);return s.state||s.attribute===!1||!i||String(e).startsWith("_")?[]:[{name:typeof s.attribute=="string"?s.attribute:String(e).toLowerCase(),kind:i}]})}var j=f`
  :host {
    display: block;
    color: var(--str-color-on-surface);
  }
  .body,
  .group {
    display: grid;
    gap: var(--str-space-3);
  }
  .group {
    border: none;
    margin: 0;
    padding: 0;
  }
  pre {
    margin: 0;
    padding: var(--str-space-3);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    font-family: var(--str-font-family-mono);
    font-size: var(--str-text-sm);
    background: var(--str-color-surface-container-low);
    border-radius: var(--str-radius-xs);
  }
  .url {
    overflow-wrap: anywhere;
    color: var(--str-color-primary);
  }
`;var a=function(u,t,e,s){var i=arguments.length,r=i<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(u,t,e,s);else for(var c=u.length-1;c>=0;c--)(p=u[c])&&(r=(i<3?p(r):i>3?p(t,e,r):p(t,e))||r);return i>3&&r&&Object.defineProperty(t,e,r),r},B={calendar:()=>import("./web-LK5K4KCF.js"),article:()=>import("./web-EGEBKQ5P.js"),list:()=>import("./web-4EQL65W5.js"),chat:()=>import("./web-LX2CDAAD.js"),wiki:()=>import("./web-NSDUQUGA.js")},R=()=>`p${crypto.randomUUID().replace(/-/g,"").slice(0,11)}`,n=class extends x{constructor(){super(...arguments),this.component="feed",this.initial={},this.preview=!1,this.messages={},this._tab="snippet",this._value={},this._more="",this._on={signIn:!0,offline:!1,sync:!1,preview:!0,installable:!1,reuse:!0},this._text={name:R()}}static{this.styles=[...w,j]}get _m(){return{...S,...this.messages}}willUpdate(t){if(t.has("event")&&this.event){let{component:e,attributes:s}=N(this.event);this.component=e;let{title:i,description:r,image:p}=I(this.event),c=location.protocol==="https:"?location.href:void 0;this._text={...this._text,title:i,description:r,image:p,sourceUrl:c},this._load(s)}else t.has("component")?this._load(this.initial):t.has("initial")&&(this._value={...this._value,...b(this._options,this.initial)})}async _load(t){let e=m(this.component);await B[e?.module??""]?.(),this._value=b(v(e?.tagName??""),t)}get _options(){return v(m(this.component)?.tagName??"")}get _embed(){let{signIn:t,offline:e,sync:s}=this._on,i={...M(this._options,this._value),...U(this._more)};return{component:this.component,attributes:i,signIn:t,offline:e,sync:s}}get _page(){let t=this._text;return{title:t.title||m(this.component)?.label||"",description:t.description||void 0,image:t.image||void 0,preview:this._on.preview,source:t.sourceUrl?{label:t.sourceLabel||"See more",url:t.sourceUrl}:void 0,openIn:t.openIn||void 0,installable:this._on.installable}}async _deploy(t=!1){this._error=this._done=void 0;let e=k(this._embed,this._page);if(!e.success){this._error=e.error.message;return}let{title:s,description:i}=this._page,r=await O(e.data,{name:this._text.name??"",title:s,description:i,reuse:this._on.reuse,replace:t,onStep:p=>{this._step=p}});this._step=void 0,r.success?this._done=r.data:this._error=r.error.message}updated(){let t=this._previewBox,e=m(this.component)?.tagName,{attributes:s}=this._embed,i=JSON.stringify([e,s]);if(!t||!e||t.dataset.key===i||!_(this._embed).success)return;t.dataset.key=i;let r=document.createElement(e);for(let[p,c]of Object.entries(s))r.setAttribute(p,c);t.replaceChildren(r)}_switch(t){return o`<label class="str-checkbox" part="label"
      ><input
        type="checkbox"
        .checked=${this._on[t]}
        @change=${e=>{this._on={...this._on,[t]:e.target.checked}}}
      />${this._m[t]}</label
    >`}_input(t,e){return o`<label part="label"
      >${this._m[t]}
      <input
        class="str-input"
        part="input"
        .value=${this._text[t]??""}
        @input=${s=>{this._text={...this._text,[t]:s.target.value}}}
      />${e?o`<span class="str-hint" part="hint">${e}</span>`:h}</label
    >`}_renderSnippet(){let t=_(this._embed);return t.success?o`<span class="str-hint" part="hint">${this._m.snippetHint}</span>
      <pre part="content">${t.data}</pre>
      <str-copy .text=${t.data} exportparts="button"></str-copy>`:o`<div class="str-message str-error" part="error">${t.error.message}</div>`}_renderResult(){let t=this._m;if(this._step)return o`<span class="str-hint" role="status">${t.steps[this._step]}</span>`;if(this._error===E)return o`<div class="str-message str-warning" part="error">${t.exists}</div>
        <button type="button" class="str-button" part="button" @click=${()=>this._deploy(!0)}>
          ${t.replace}
        </button>`;if(this._error)return o`<div class="str-message str-error" part="error">${this._error}</div>`;if(!this._done)return h;let{url:e,reused:s,dryRun:i}=this._done,r=i?t.testMode:s?t.reused:t.deployed;return o`<div class="str-message str-success" role="status">
        ${r} <a class="url" href=${e} target="_blank" rel="noopener">${e}</a>
      </div>
      <str-copy .text=${e} exportparts="button"></str-copy>`}_renderPage(){let t=this._m;return o`<span class="str-hint" part="hint">${t.pageHint}</span>
      ${this._input("title")} ${this._input("description")} ${this._input("image")}
      <details part="content">
        <summary>${t.more}</summary>
        <div class="group">
          ${this._switch("preview")} ${this._switch("reuse")} ${this._switch("installable")}
          ${this._input("sourceLabel")} ${this._input("sourceUrl")} ${this._input("openIn")}
          ${this._input("name",t.nameHint)}
        </div>
      </details>
      <div class="str-toolbar" part="actions">
        <button
          type="button"
          class="str-button str-filled"
          part="button primary"
          ?disabled=${!!this._step}
          @click=${()=>this._deploy()}
        >
          ${t.deploy}
        </button>
      </div>
      ${this._renderResult()}`}_renderOptions(){let t=this._m;return o`<details part="content">
      <summary>${t.options}</summary>
      <div class="group">
        <str-post-fields
          exportparts=${y}
          .manifest=${A(this._options)}
          .value=${this._value}
          @change=${e=>{e.detail?.value&&(this._value=e.detail.value)}}
        ></str-post-fields>
        <label part="label"
          >${t.moreAttributes}
          <textarea
            class="str-input"
            part="input"
            rows="3"
            .value=${this._more}
            @input=${e=>{this._more=e.target.value}}
          ></textarea>
          <span class="str-hint" part="hint">${t.moreAttributesHint}</span></label
        >
      </div>
    </details>`}render(){let t=this._m,e=s=>o`<button
      type="button"
      class="str-segment"
      part="button"
      aria-pressed=${this._tab===s}
      @click=${()=>{this._tab=s}}
    >
      ${t[s]}
    </button>`;return o`<div class="body" part="container">
      ${this.event?h:o`<label part="label"
              >${t.component}
              <select
                class="str-input"
                part="input"
                @change=${s=>{this.component=s.target.value}}
              >
                ${P.map(s=>o`<option value=${s.id} ?selected=${s.id===this.component}>${s.label}</option>`)}
              </select></label
            >`}
      ${this._renderOptions()}
      <fieldset class="group">
        ${this._switch("signIn")} ${this._switch("offline")} ${this._switch("sync")}
      </fieldset>
      <div class="str-segmented" role="group">${e("snippet")} ${e("page")}</div>
      ${this._tab==="snippet"?this._renderSnippet():this._renderPage()}
      ${this.preview?o`<h3 class="str-title" part="title">${t.livePreview}</h3>
              <div class="preview"></div>`:h}
    </div>`}};a([d({attribute:!1})],n.prototype,"event",void 0);a([d()],n.prototype,"component",void 0);a([d({attribute:!1})],n.prototype,"initial",void 0);a([d({type:Boolean})],n.prototype,"preview",void 0);a([d({type:Object,attribute:!1})],n.prototype,"messages",void 0);a([l()],n.prototype,"_tab",void 0);a([l()],n.prototype,"_value",void 0);a([l()],n.prototype,"_more",void 0);a([l()],n.prototype,"_on",void 0);a([l()],n.prototype,"_text",void 0);a([l()],n.prototype,"_step",void 0);a([l()],n.prototype,"_done",void 0);a([l()],n.prototype,"_error",void 0);a([$(".preview")],n.prototype,"_previewBox",void 0);n=a([g("str-post-embed")],n);export{n as NostrPostEmbed};
//# sourceMappingURL=embedElement-DSU257YY.js.map
