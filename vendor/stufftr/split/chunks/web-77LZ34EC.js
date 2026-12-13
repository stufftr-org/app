import{a as U,b as B,c as H}from"./chunk-DXYTALSZ.js";import{a as k,c as N,d as O,e as R,k as D}from"./chunk-2NCJX3R4.js";import{a as A}from"./chunk-Q2K5SAAQ.js";import"./chunk-VIQ7L2FZ.js";import{a as $}from"./chunk-HKC2O3SH.js";import{L as h,N as f,a as m,b as c,h as u,i as a,j as M,k as _}from"./chunk-RAW67ZOH.js";import"./chunk-KVMUXFPB.js";var E={placeholder:"Write your content...",visual:"Visual",markdown:"Markdown",length:o=>`${o} characters \xB7 Markdown`};var I=m`
  :host {
    display: block;
  }
  .container {
    border: 1px solid var(--str-color-outline);
    border-radius: var(--str-radius-xs);
    overflow: hidden;
    background: var(--str-color-surface-container-lowest);
  }
  .container:focus-within {
    border-color: var(--str-color-primary);
    box-shadow: inset 0 0 0 1px var(--str-color-primary);
  }
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--str-space-2);
    padding: var(--str-space-1) var(--str-space-2);
    border-bottom: 1px solid var(--str-color-outline-variant);
    background: var(--str-color-surface-container-low);
  }
  .toolbar-spacer {
    flex: 1;
  }
  /* The editor fills the card: its own border and the chat's height limit aren't wanted here */
  .editor {
    --str-markdown-live-max-height: none;
    --str-markdown-wysiwyg-max-height: none;
  }
  .editor::part(input) {
    min-height: var(--str-markdown-input-min-height, 200px);
    padding: var(--str-space-3) var(--str-space-4);
    border: 0;
    border-radius: 0;
    box-shadow: none;
    background: transparent;
  }
  .footer {
    padding: var(--str-space-1) var(--str-space-3);
    border-top: 1px solid var(--str-color-outline-variant);
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-xs);
    text-align: right;
  }
`;var S=o=>o.replace(/[&<>\u00a0]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;","\xA0":"&nbsp;"})[t]??t),W='<br data-end="">',K=o=>S(o).replace(/"/g,"&quot;"),F=({text:o,marks:t},e)=>{let r=t.filter(i=>i!=="item"),n=t.includes("mention")?e?.(o):void 0,s=n?` contenteditable="false" data-name="${K(n)}"`:"";return r.length?`<span class="${r.map(i=>`m-${i}`).join(" ")}"${s}>${S(o)}</span>`:S(o)};function z(o,t){let e="",r=!1;for(let n of R(o))!r&&n.marks.includes("item")&&(e+='<span class="m-item">',r=!0),e+=F(n,t),r&&n.text===`
`&&(e+="</span>",r=!1);return r&&(e+="</span>"),o.endsWith(`
`)?e+W:e}var q=o=>o instanceof HTMLElement&&(o.tagName==="DIV"||o.tagName==="P"),G=o=>o instanceof HTMLBRElement&&o.dataset.end!==void 0,V=(o,t)=>o.nodeType===Node.TEXT_NODE?o.textContent?.length??0:o instanceof HTMLBRElement?G(o)||!o.nextSibling?0:1:q(o)&&t>0&&o.previousSibling?1:0;function C(o){let t=[],e=0,r=n=>{for(let s of n.childNodes){let i=V(s,e);i>0&&t.push({node:s,start:e,length:i}),e+=i,s.nodeType===Node.ELEMENT_NODE&&r(s)}};return r(o),t}function x(o){return C(o).map(({node:t})=>t.nodeType===Node.TEXT_NODE?t.textContent??"":`
`).join("")}function L(o,t,e){let r=document.createRange();return r.setStart(o,0),r.setEnd(t,e),x(r.cloneContents()).length}function P(o,t){for(let r of C(o)){let n=r.start+r.length,s=t===n&&r.node.parentElement?.classList.contains("m-item")&&r.node.textContent?.endsWith(`
`);if(r.node.nodeType===Node.TEXT_NODE&&t<=n&&!s)return[r.node,t-r.start];if(r.node.nodeType!==Node.TEXT_NODE&&t===r.start){let i=r.node.parentNode??o;return[i,Array.prototype.indexOf.call(i.childNodes,r.node)]}}let e=o.lastChild instanceof HTMLBRElement?o.childNodes.length-1:o.childNodes.length;return[o,Math.max(0,e)]}function v(o){let t=o.getRootNode(),e=document.getSelection(),r;if(t instanceof ShadowRoot&&e&&"getComposedRanges"in e){let n=e.getComposedRanges;try{r=n.call(e,{shadowRoots:[t]})[0]}catch{r=n.call(e,t)[0]}}else if(t instanceof ShadowRoot&&"getSelection"in t){let n=t.getSelection();r=n&&n.rangeCount>0?n.getRangeAt(0):void 0}else e&&e.rangeCount>0&&(r=e.getRangeAt(0));if(!(!r||!o.contains(r.startContainer)||!o.contains(r.endContainer)))return{start:L(o,r.startContainer,r.startOffset),end:L(o,r.endContainer,r.endOffset)}}function w(o,t,e){let[r,n]=P(o,t),[s,i]=P(o,e);document.getSelection()?.setBaseAndExtent(r,n,s,i)}var j=m`
  :host {
    display: block;
  }
  .box {
    min-height: 2.75em;
    max-height: var(--str-markdown-live-max-height, 10em);
    overflow-y: auto;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    line-height: var(--str-line-height);
    cursor: text;
  }
  .box:empty::before {
    content: attr(placeholder);
    color: var(--str-color-on-surface-variant);
    opacity: 0.8;
    pointer-events: none;
  }
  .m-sign {
    color: var(--str-color-on-surface-variant);
    opacity: 0.6;
  }
  .m-bold,
  .m-heading {
    font-weight: 700;
  }
  .m-h1 {
    font-size: var(--str-text-2xl);
  }
  .m-h2 {
    font-size: var(--str-text-xl);
  }
  .m-h3 {
    font-size: var(--str-text-lg);
  }
  /* A list item's line: wrapped lines start under its text, not under the sign */
  .m-item {
    display: block;
    padding-left: var(--str-space-5);
  }
  .m-bullet {
    display: inline-block;
    min-width: var(--str-space-5);
    margin-left: calc(-1 * var(--str-space-5));
    color: var(--str-color-primary);
    opacity: 1;
  }
  /* A mention shows its name; its text (nostr:npub1…) stays in the box, hidden */
  .m-mention[data-name] {
    font-size: 0;
  }
  .m-mention[data-name]::before {
    content: attr(data-name);
    padding: 0 var(--str-space-1);
    border-radius: var(--str-radius-xs);
    background: var(--str-color-surface-container-high);
    color: var(--str-color-primary);
    font-size: var(--str-text-md);
  }
  .m-image {
    color: var(--str-color-primary);
  }
  .m-rule {
    display: inline-block;
    width: 100%;
    background: linear-gradient(var(--str-color-outline-variant), var(--str-color-outline-variant))
      center / 100% 1px no-repeat;
  }
  .m-italic {
    font-style: italic;
  }
  .m-strike {
    text-decoration: line-through;
  }
  .m-code {
    font-family: var(--str-font-family-mono);
    background: var(--str-color-surface-container-high);
    border-radius: var(--str-radius-xs);
  }
  .m-link {
    color: var(--str-color-primary);
  }
  .m-quote {
    color: var(--str-color-on-surface-variant);
    font-style: italic;
  }
`;var g=function(o,t,e,r){var n=arguments.length,s=n<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(o,t,e,r);else for(var l=o.length-1;l>=0;l--)(i=o[l])&&(s=(n<3?i(s):n>3?i(t,e,s):i(t,e))||s);return n>3&&s&&Object.defineProperty(t,e,s),s},X=o=>o.replace(/(^|[^:\w])((?:npub1|nprofile1)[a-z0-9]{20,})/g,"$1nostr:$2"),Y=1e3,J=100,d=class extends f{constructor(){super(...arguments),this.value="",this.placeholder="",this.label="",this._history=[],this._step=-1,this._typedAt=0,this._composing=!1}static{this.styles=[...h,j]}updated(t){let e=this._box;if(!e)return;if(x(e)===this.value){let n=t.has("names")?v(e):void 0;this._paint()&&n&&w(e,n.start,n.end);return}let r=this.value.length;this._history=[{text:this.value,start:r,end:r}],this._step=0,this._paint(),this._focused()&&w(e,r,r)}focus(t){let e=this._box;if(!e)return;let r=this._focused();e.focus(t),(!r||!v(e))&&w(e,this.value.length,this.value.length)}format(t){let e=this._box;if(!e)return;let r=v(e)??{start:this.value.length,end:this.value.length};e.focus(),this._apply(O({text:this.value,...r},t))}_focused(){return this.shadowRoot?.activeElement===this._box}_paint(){let t=this._box,e=z(this.value,this.names);return!t||t.innerHTML===e?!1:(t.innerHTML=e,!0)}_remember(t,e){let r=Date.now(),n=e&&r-this._typedAt<Y&&this._step>0;this._typedAt=e?r:0,this._history=[...this._history.slice(0,n?this._step:this._step+1),t].slice(-J),this._step=this._history.length-1}_show(t){this.value=t.text,this._paint(),this._box&&w(this._box,t.start,t.end),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}_apply(t){this._remember(t,!1),this._show(t)}_undo(t){let e=this._history[this._step+t];e&&(this._step+=t,this._show(e))}_onInput(t){let e=this._box;if(this._composing||!e)return;let r=x(e).replaceAll("\xA0"," "),n=v(e)??{start:r.length,end:r.length};this._remember({text:r,...n},!0),this.value=r,this._paint()&&w(e,n.start,n.end),t&&this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}_onBeforeInput(t){if(this._box)if(t.inputType==="historyUndo"||t.inputType==="historyRedo")t.preventDefault(),this._undo(t.inputType==="historyUndo"?-1:1);else if(t.inputType==="insertFromPaste"&&this.names){let r=t.dataTransfer?.getData("text/plain")??"",n=X(r);if(n===r)return;t.preventDefault(),this._insert(n)}else(t.inputType==="insertParagraph"||t.inputType==="insertLineBreak")&&(t.preventDefault(),this._insert(`
`))}_insert(t){let e=this._box;if(!e)return;let r=this.value.length,n=v(e)??{start:r,end:r},s=this.value.slice(0,n.start)+t+this.value.slice(n.end),i=n.start+t.length;this._apply({text:s,start:i,end:i})}_onKey(t){let e=N(t);if(e){t.preventDefault(),this.format(e);return}let r=t.key.toLowerCase();(t.ctrlKey||t.metaKey)&&(r==="z"||r==="y")&&(t.preventDefault(),this._undo(r==="y"||t.shiftKey?1:-1))}render(){return c`<div
      class="box str-input"
      part="input"
      contenteditable="plaintext-only"
      role="textbox"
      aria-multiline="true"
      aria-label=${this.label||this.placeholder}
      placeholder=${this.placeholder}
      aria-placeholder=${this.placeholder}
      @input=${()=>this._onInput(!1)}
      @beforeinput=${t=>this._onBeforeInput(t)}
      @keydown=${t=>this._onKey(t)}
      @compositionstart=${()=>{this._composing=!0}}
      @compositionend=${()=>{this._composing=!1,this._onInput(!0)}}
    ></div>`}};g([a()],d.prototype,"value",void 0);g([a()],d.prototype,"placeholder",void 0);g([a()],d.prototype,"label",void 0);g([a({attribute:!1})],d.prototype,"names",void 0);g([_(".box")],d.prototype,"_box",void 0);d=g([u("str-markdown-live")],d);var y=function(o,t,e,r){var n=arguments.length,s=n<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(o,t,e,r);else for(var l=o.length-1;l>=0;l--)(i=o[l])&&(s=(n<3?i(s):n>3?i(t,e,s):i(t,e))||s);return n>3&&s&&Object.defineProperty(t,e,s),s},p=class extends f{constructor(){super(...arguments),this.value="",this.field=null}static{this.styles=[...h,I]}get _config(){return this.field?.metadata||{}}get _current(){return this._mode??this._config.defaultMode??"wysiwyg"}_onInput(t){let e=t.currentTarget.value;e!==(this.value??"")&&(this.value=e,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:e},bubbles:!0,composed:!0})))}_switch(t){this._mode=t}_modeButton(t,e){return c`<button
      type="button"
      class="str-segment"
      part="button"
      aria-pressed=${this._current===t}
      @click=${()=>this._switch(t)}
    >
      ${e}
    </button>`}render(){let t={...E,...this.messages},e=this.value??"",r={label:this.field?.metadata?.label??"",placeholder:this._config.placeholder??t.placeholder,style:`--str-markdown-input-min-height:${this._config.minHeight??200}px`},n=s=>this._onInput(s);return c`<div class="container" part="card">
      <div class="toolbar">
        <str-markdown-toolbar
          .messages=${t.toolbar}
          @markdown-format=${s=>this._editor?.format(s.detail)}
        ></str-markdown-toolbar>
        <span class="toolbar-spacer"></span>
        <div class="str-segmented" role="group">
          ${this._modeButton("wysiwyg",t.visual)} ${this._modeButton("raw",t.markdown)}
        </div>
      </div>
      ${this._current==="wysiwyg"?c`<str-markdown-wysiwyg
              class="editor"
              style=${r.style}
              label=${r.label}
              placeholder=${r.placeholder}
              .value=${e}
              .messages=${t.editor}
              @input=${n}
            ></str-markdown-wysiwyg>`:c`<str-markdown-live
              class="editor"
              style=${r.style}
              label=${r.label}
              placeholder=${r.placeholder}
              .value=${e}
              @input=${n}
            ></str-markdown-live>`}
      <div class="footer">${t.length(e.length)}</div>
    </div>`}};y([a({type:String})],p.prototype,"value",void 0);y([a({type:Object})],p.prototype,"field",void 0);y([a({attribute:!1})],p.prototype,"messages",void 0);y([M()],p.prototype,"_mode",void 0);y([_(".editor")],p.prototype,"_editor",void 0);p=y([u("str-markdown-input")],p);var T=function(o,t,e,r){var n=arguments.length,s=n<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(o,t,e,r);else for(var l=o.length-1;l>=0;l--)(i=o[l])&&(s=(n<3?i(s):n>3?i(t,e,s):i(t,e))||s);return n>3&&s&&Object.defineProperty(t,e,s),s},b=class extends f{constructor(){super(...arguments),this.value="",this.field=null}static{this.styles=[...h,m`
    :host {
      display: block;
    }

    .markdown-view {
      line-height: 1.7;
      color: var(--str-color-on-surface);
      font-size: var(--str-text-md);
    }

    .markdown-view h1 {
      font-size: var(--str-text-2xl);
      margin: 1rem 0 0.5rem;
      font-weight: 700;
    }

    .markdown-view h2 {
      font-size: var(--str-text-xl);
      margin: 1rem 0 0.5rem;
      font-weight: 600;
    }

    .markdown-view h3 {
      font-size: var(--str-text-xl);
      margin: 0.75rem 0 0.5rem;
      font-weight: 600;
    }

    .markdown-view strong {
      font-weight: 700;
    }

    .markdown-view em {
      font-style: italic;
    }

    .markdown-view s {
      text-decoration: line-through;
    }

    .markdown-view code {
      background: var(--str-color-surface-container);
      padding: 2px 5px;
      border-radius: var(--str-radius-xs);
      font-family: var(--str-font-family-mono);
      font-size: 0.875em;
    }

    .markdown-view pre {
      background: var(--str-color-inverse-surface);
      color: var(--str-color-on-surface-variant);
      padding: 0.75rem 1rem;
      border-radius: var(--str-radius-sm);
      overflow-x: auto;
      font-family: var(--str-font-family-mono);
      font-size: var(--str-text-md);
      line-height: 1.5;
    }

    .markdown-view pre code {
      background: none;
      padding: 0;
      color: inherit;
    }

    .markdown-view blockquote {
      border-left: 3px solid var(--str-color-outline-variant);
      padding-left: 0.75rem;
      margin: 0.5rem 0;
      color: var(--str-color-on-surface-variant);
      font-style: italic;
    }

    .markdown-view a {
      color: var(--str-color-primary);
      text-decoration: underline;
    }

    .markdown-view a:hover {
      color: var(--str-color-primary);
    }

    .markdown-view img {
      max-width: 100%;
      border-radius: var(--str-radius-sm);
    }

    .markdown-view hr {
      border: none;
      border-top: 1px solid var(--str-color-outline-variant);
      margin: 1rem 0;
    }

    .markdown-view ul,
    .markdown-view ol {
      padding-left: 1.5rem;
      margin: 0.5rem 0;
    }

    .markdown-view li {
      margin: 0.25rem 0;
    }

    .empty {
      font-size: var(--str-text-md);
      color: var(--str-color-on-surface-variant);
      font-style: italic;
    }

  `]}render(){return this.value?c`
      <div class="markdown-view">${A(D(this.value))}</div>
    `:c`<span class="empty">No content</span>`}};T([a({type:String})],b.prototype,"value",void 0);T([a({type:Object})],b.prototype,"field",void 0);b=T([u("str-markdown-view")],b);$.register({...k,inputTagName:"str-markdown-input",viewTagName:"str-markdown-view"});export{E as DEFAULT_MARKDOWN_INPUT_MESSAGES,B as DEFAULT_MARKDOWN_WYSIWYG_MESSAGES,p as StrMarkdownInput,d as StrMarkdownLive,U as StrMarkdownToolbar,b as StrMarkdownView,H as StrMarkdownWysiwyg,k as markdownPlugin};
//# sourceMappingURL=web-77LZ34EC.js.map
