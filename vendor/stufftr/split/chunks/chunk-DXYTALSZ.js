import{b as $,c as I,g as x,h as E,i as K,j as W,k as B}from"./chunk-2NCJX3R4.js";import{L as b,N as y,a as g,b as u,h as v,i as l,j as M,k as L,p as D}from"./chunk-RAW67ZOH.js";var F=g`
  :host {
    display: block;
  }
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--str-space-1);
  }
  .sep {
    width: 1px;
    height: 1.25em;
    margin: 0 var(--str-space-1);
    background: var(--str-color-outline-variant);
  }
  .str-icon-button {
    grid-auto-flow: column;
  }
  /* Heading levels share an icon: their number beside it */
  .level {
    font-size: var(--str-text-xs);
    font-weight: 700;
  }
`;var C=function(s,t,e,n){var r=arguments.length,o=r<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,e):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,t,e,n);else for(var i=s.length-1;i>=0;i--)(a=s[i])&&(o=(r<3?a(o):r>3?a(t,e,o):a(t,e))||o);return r>3&&o&&Object.defineProperty(t,e,o),o},S={h1:"1",h2:"2",h3:"3"},_=class extends y{constructor(){super(...arguments),this.formats=$}static{this.styles=[...b,F]}_fire(t){this.dispatchEvent(new CustomEvent("markdown-format",{detail:t,bubbles:!0,composed:!0}))}render(){let t={...E,...this.messages},e={...E.formats,...this.messages?.formats},n=this.formats.filter(r=>S[r]).length>1;return u`<div class="toolbar" part="toolbar" role="toolbar" aria-label=${t.toolbar}>
      ${this.formats.map((r,o)=>{let{group:a,icon:i}=x[r],A=this.formats[o-1],Q=A!==void 0&&x[A].group!==a,N=K(r,e);return u`${Q?u`<span class="sep" aria-hidden="true"></span>`:""}
          <button
            type="button"
            class="str-icon-button ${r}"
            part="button"
            title=${N}
            aria-label=${N}
            @mousedown=${V=>V.preventDefault()}
            @click=${()=>this._fire(r)}
          >
            ${D(i)}${n&&S[r]?u`<span class="level">${S[r]}</span>`:""}
          </button>`})}
    </div>`}};C([l({attribute:!1})],_.prototype,"formats",void 0);C([l({attribute:!1})],_.prototype,"messages",void 0);_=C([v("str-markdown-toolbar")],_);var k={linkUrl:"Link address",code:"code"};var U=/nostr:(?:npub1|nprofile1)[a-z0-9]{20,}/g,X=new Set(["CODE","PRE","A"]),O=s=>B(s).replace(/>\n+</g,"><").replace(/<br>\n/g,"<br>").trim(),J=(s,t)=>{let e=document.createElement("span");return e.className="mention",e.contentEditable="false",e.dataset.uri=s,e.textContent=q(s,t),e},q=(s,t)=>t?.(s)??`@${s.slice(6,18)}\u2026`;function Z(s){let t=document.createTreeWalker(s,NodeFilter.SHOW_TEXT),e=[];for(let n=t.nextNode();n;n=t.nextNode()){let r=n.parentElement;!(!r||r.closest(".mention")||X.has(r.tagName))&&(n.textContent??"").match(U)&&e.push(n)}return e}function w(s,t){for(let e of s.querySelectorAll("span.mention[data-uri]")){let n=q(e.dataset.uri??"",t);e.textContent!==n&&(e.textContent=n)}for(let e of Z(s)){let n=e.textContent??"",r=document.createDocumentFragment(),o=0;for(let a of n.matchAll(U))r.append(n.slice(o,a.index),J(a[0],t)),o=a.index+a[0].length;r.append(n.slice(o)),e.replaceWith(r)}}function h(s){let t=s.getRootNode(),e=document.getSelection(),n;if(t instanceof ShadowRoot&&e&&"getComposedRanges"in e){let o=e.getComposedRanges;try{n=o.call(e,{shadowRoots:[t]})[0]}catch{n=o.call(e,t)[0]}}else if(t instanceof ShadowRoot&&"getSelection"in t){let o=t.getSelection();n=o&&o.rangeCount>0?o.getRangeAt(0):void 0}else e&&e.rangeCount>0&&(n=e.getRangeAt(0));if(!n||!s.contains(n.startContainer)||!s.contains(n.endContainer))return;let r=document.createRange();return r.setStart(n.startContainer,n.startOffset),r.setEnd(n.endContainer,n.endOffset),r}function d(s){document.getSelection()?.setBaseAndExtent(s.startContainer,s.startOffset,s.endContainer,s.endOffset)}function f(s,t,e){for(let n=t;n&&n!==s;n=n.parentNode)if(n instanceof HTMLElement&&e.includes(n.tagName))return n;return null}function z(s,t){let e=document.createRange();return e.setStart(t.endContainer,t.endOffset),e.setEnd(s,s.childNodes.length),e.toString()===""}var tt=["TABLE","UL","OL","HR"],P=["P","DIV","H1","H2","H3","H4","H5","H6","LI","BLOCKQUOTE","PRE"];function R(s,t){let e=f(s,t.startContainer,P)??s,n=document.createRange();n.setStart(e,0),n.setEnd(t.startContainer,t.startOffset);let r=Array.from(n.cloneContents().childNodes),o="";for(let a of r.reverse()){if(a instanceof HTMLElement&&(a.tagName==="BR"||P.includes(a.tagName)||tt.includes(a.tagName)))break;o=(a.textContent??"")+o}return o}function G(s){let t={"#":"h1","##":"h2","###":"h3","-":"list","*":"list","+":"list","1.":"numbered",">":"quote"},e=/^(\S+)[  ]$/.exec(s)?.[1];return e?t[e]:void 0}var T=s=>!s.textContent?.trim()&&!s.querySelector("img, hr, .mention");var j=g`
  :host {
    display: block;
  }
  .box {
    position: relative;
    min-height: var(--str-markdown-wysiwyg-min-height, 2.75em);
    max-height: var(--str-markdown-wysiwyg-max-height, 10em);
    overflow-y: auto;
    overflow-wrap: anywhere;
    line-height: var(--str-line-height);
    cursor: text;
  }
  .box.empty::before {
    content: attr(placeholder);
    position: absolute;
    color: var(--str-color-on-surface-variant);
    opacity: 0.8;
    pointer-events: none;
  }
  .box > :first-child {
    margin-top: 0;
  }
  .box > :last-child {
    margin-bottom: 0;
  }
  p,
  ul,
  ol,
  blockquote,
  pre,
  table {
    margin: 0 0 var(--str-space-2);
  }
  h1,
  h2,
  h3 {
    margin: var(--str-space-3) 0 var(--str-space-2);
    line-height: 1.25;
  }
  h1 {
    font-size: var(--str-text-2xl);
  }
  h2 {
    font-size: var(--str-text-xl);
  }
  h3 {
    font-size: var(--str-text-lg);
  }
  ul,
  ol {
    padding-left: var(--str-space-5);
  }
  blockquote {
    padding-left: var(--str-space-3);
    border-left: 3px solid var(--str-color-outline-variant);
    color: var(--str-color-on-surface-variant);
  }
  code {
    padding: 0 var(--str-space-1);
    font-family: var(--str-font-family-mono);
    background: var(--str-color-surface-container-high);
    border-radius: var(--str-radius-xs);
  }
  pre {
    padding: var(--str-space-2) var(--str-space-3);
    overflow-x: auto;
    background: var(--str-color-surface-container-high);
    border-radius: var(--str-radius-sm);
  }
  pre code {
    padding: 0;
    background: none;
  }
  a {
    color: var(--str-color-primary);
  }
  img {
    max-width: 100%;
    border-radius: var(--str-radius-sm);
  }
  hr {
    border: none;
    border-top: 1px solid var(--str-color-outline-variant);
    margin: var(--str-space-3) 0;
  }
  table {
    border-collapse: collapse;
  }
  th,
  td {
    padding: var(--str-space-1) var(--str-space-2);
    border: 1px solid var(--str-color-outline-variant);
  }
  .mention {
    padding: 0 var(--str-space-1);
    border-radius: var(--str-radius-xs);
    background: var(--str-color-surface-container-high);
    color: var(--str-color-primary);
    white-space: nowrap;
  }
`;var m=function(s,t,e,n){var r=arguments.length,o=r<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,e):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,t,e,n);else for(var i=s.length-1;i>=0;i--)(a=s[i])&&(o=(r<3?a(o):r>3?a(t,e,o):a(t,e))||o);return r>3&&o&&Object.defineProperty(t,e,o),o},et={h1:"H1",h2:"H2",h3:"H3"},nt={bold:"bold",italic:"italic",strike:"strikeThrough",list:"insertUnorderedList",numbered:"insertOrderedList",rule:"insertHorizontalRule"},Y=new Set(["P","DIV","H1","H2","H3","H4","H5","H6"]),ot=/^(https?:|mailto:|nostr:)/i,H=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]??t),rt=s=>s.replace(/(^|[^:\w])((?:npub1|nprofile1)[a-z0-9]{20,})/g,"$1nostr:$2"),c=(s,t)=>document.execCommand(s,!1,t),p=class extends y{constructor(){super(...arguments),this.value="",this.placeholder="",this.label="",this._empty=!0}static{this.styles=[...b,j]}updated(t){let e=this._box;e&&(this.value!==this._shown?this._paint(e):t.has("names")&&w(e,this.names))}focus(t){let e=this._box;if(!e)return;let n=this.shadowRoot?.activeElement===e;e.focus(t),(!n||!h(e))&&this._caretAtEnd(e)}format(t){let e=this._box;if(!e)return;e.focus();let n=h(e)??this._caretAtEnd(e),r=et[t],o=nt[t];r?c("formatBlock",f(e,n.startContainer,[r])?"P":r):t==="quote"?f(e,n.startContainer,["BLOCKQUOTE"])?c("outdent"):c("formatBlock","BLOCKQUOTE"):t==="code"?this._code(e,n):t==="link"?this._link(e,n):o&&c(o),this._sync(e)}_caretAtEnd(t){let e=t.lastElementChild,n=document.createRange();return n.selectNodeContents(e&&Y.has(e.tagName)?e:t),n.collapse(!1),d(n),n}_paint(t){t.innerHTML=O(this.value);let e=t.lastElementChild;e&&!Y.has(e.tagName)&&t.append(Object.assign(document.createElement("p"),{innerHTML:"<br>"})),w(t,this.names),this._shown=this.value,this._empty=T(t),this.shadowRoot?.activeElement===t&&this._caretAtEnd(t)}_sync(t){this._empty=T(t);let e=this._empty?"":W(t);this._shown=e,this.value=e}_code(t,e){let n=f(t,e.commonAncestorContainer,["CODE"]);if(n){let i=document.createRange();i.selectNode(n),d(i),c("insertText",n.textContent??"");return}let r={...k,...this.messages},o=e.toString()||r.code;c("insertHTML",`<code data-new="">${H(o)}</code>`);let a=t.querySelector("code[data-new]");if(a?.removeAttribute("data-new"),a&&e.collapsed){let i=document.createRange();i.selectNodeContents(a),d(i)}}_link(t,e){let n=f(t,e.commonAncestorContainer,["A"]);if(n){let a=document.createRange();a.selectNodeContents(n),d(a),c("unlink");return}let r={...k,...this.messages},o=globalThis.prompt?.(r.linkUrl,"https://")?.trim();t.focus(),d(e),!(!o||!ot.test(o)||o==="https://")&&(e.collapsed?c("insertHTML",`<a href="${H(o)}">${H(o)}</a>`):c("createLink",o))}_onInput(t){let e=this._box;if(!e)return;let n=t;if(n.inputType==="insertText"&&n.data===" "){let r=h(e),o=r&&R(e,r),a=o?G(o):void 0;if(r&&o&&a){r.setStart(r.startContainer,Math.max(0,r.startOffset-o.length)),d(r),c("delete"),this.format(a);return}}this._sync(e)}_onBeforeInput(t){let e=this._box;e&&(t.inputType==="insertFromPaste"||t.inputType==="insertFromDrop"?this._paste(e,t):t.inputType==="insertParagraph"&&this._paragraph(e,t))}_paste(t,e){let n=e.dataTransfer,r=n&&n.files.length===0?n.getData("text/plain"):"";if(!r)return;e.preventDefault();let o=this.names?rt(r):r;/\n|[*_`#>[\]~|]/.test(o)?c("insertHTML",O(o)):c("insertText",o),w(t,this.names),this._sync(t)}_paragraph(t,e){let n=h(t);if(!n)return;if(R(t,n).trim()==="---"){e.preventDefault(),n.setStart(n.startContainer,Math.max(0,n.startOffset-3)),d(n),c("delete"),c("insertHorizontalRule"),this._sync(t);return}let r=f(t,n.startContainer,["H1","H2","H3","H4","H5","H6"]);if(!r||!n.collapsed||!z(r,n))return;e.preventDefault();let o=document.createElement("p");o.append(document.createElement("br")),r.after(o);let a=document.createRange();a.setStart(o,0),d(a),this._sync(t)}_onKey(t){let e=I(t);e?(t.preventDefault(),this.format(e)):(t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="u"&&t.preventDefault()}render(){return u`<div
      class="box str-input ${this._empty?"empty":""}"
      part="input"
      contenteditable="true"
      role="textbox"
      aria-multiline="true"
      aria-label=${this.label||this.placeholder}
      placeholder=${this.placeholder}
      aria-placeholder=${this.placeholder}
      @input=${t=>this._onInput(t)}
      @beforeinput=${t=>this._onBeforeInput(t)}
      @keydown=${t=>this._onKey(t)}
      @focus=${()=>c("defaultParagraphSeparator","p")}
    ></div>`}};m([l()],p.prototype,"value",void 0);m([l()],p.prototype,"placeholder",void 0);m([l()],p.prototype,"label",void 0);m([l({attribute:!1})],p.prototype,"names",void 0);m([l({attribute:!1})],p.prototype,"messages",void 0);m([M()],p.prototype,"_empty",void 0);m([L(".box")],p.prototype,"_box",void 0);p=m([v("str-markdown-wysiwyg")],p);export{_ as a,k as b,p as c};
//# sourceMappingURL=chunk-DXYTALSZ.js.map
