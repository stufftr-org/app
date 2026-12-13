import{e as gt}from"./chunk-S247YOGP.js";import{a as tt,b as z,c as et,d as rt,i as st,j as at,k as nt,l as P,m as T,n as lt,o as dt,p as pt,q as ct,r as ht,s as ut,t as mt,u as ft}from"./chunk-4Z2NAEWO.js";import{c as S,d as X,e as E,f as I,g as D,h as M,l as k,m as y,n as O,q,r as R,s as A,w as it,x as ot}from"./chunk-OXT47MGH.js";import{Q as B}from"./chunk-PCTGBOBB.js";import{a as K,b as Y}from"./chunk-FB4YXUDO.js";import{a as Q,b as V,c as H}from"./chunk-AINQYMKR.js";import{i as J}from"./chunk-36RCAI7N.js";import{a as W}from"./chunk-HKC2O3SH.js";import{i as Z}from"./chunk-RHOZB4ER.js";import{L as $,N as w,a as b,b as a,f as d,h as x,i as p,j as h,k as F}from"./chunk-RAW67ZOH.js";import{Oa as N,x as G}from"./chunk-UM4QNRHE.js";var _t=()=>typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,j=(i,t)=>i.split(",").map(e=>e.trim()).some(e=>e==="*/*"||e===`${t}/*`||e.startsWith(`${t}/`)),vt=(i,t,e,r,o)=>{let s=(n,l)=>j(i,n)?a`<label class="camera str-button str-tonal str-small" part="button">
          ${l}
          <input
            class="camera-input"
            type="file"
            accept="${n}/*"
            capture="environment"
            @change=${g=>{let U=g.target;o(Array.from(U.files??[])),U.value=""}}
          />
        </label>`:d;return a`<div class="phone-picker str-toolbar">
      <button type="button" class="str-button str-tonal str-small" part="button" @click=${r}>
        ${t.chooseFiles}
      </button>
      ${s("image",t.takePhoto)} ${s("video",t.recordVideo)}
    </div>
    <div class="str-hint" part="hint">${e}</div>`};var Lt=i=>{let e=(i.startsWith("blob:")?decodeURIComponent(i.split("#")[1]??""):"")||i;return e.length>30?`${e.slice(0,27)}\u2026`:e},Et=(i,t)=>y(i)?a`<img src=${mt(i)} alt="Media ${t+1}" />`:k(i)?a`<video src=${i} muted></video>
      <span class="badge">▶</span>`:a`<div class="placeholder">${Lt(i)}</div>`,At=(i,{messages:t,onAlt:e})=>a`<input
    class="alt-input str-input"
    part="input"
    type="text"
    .value=${E(i).alt??""}
    placeholder=${t.altPlaceholder}
    aria-label=${t.altLabel}
    @change=${r=>e(i,r.target.value.trim())}
  />`,yt=i=>{let{urls:t,messages:e}=i;return a`<div class="gallery">
    ${t.map((r,o)=>a`<div class="gallery-item">
        <div class="gallery-card">
          ${Et(r,o)}
          <button
            type="button"
            class="remove-btn"
            part="button"
            title=${e.remove}
            aria-label=${e.remove}
            @click=${()=>i.onRemove(o)}
          >
            ×
          </button>
        </div>
        ${i.alt&&y(r)?At(r,i):d}
      </div>`)}
  </div>`};var bt=b`
  :host {
    display: block;
  }
  .container {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .upload-later {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    margin-top: 0.5rem;
    font-size: var(--str-text-sm);
  }
  /* Gallery */
  .gallery {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .gallery-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    width: 120px;
  }
  .alt-input {
    min-height: 2em;
    padding: var(--str-space-1) var(--str-space-2);
    font-size: var(--str-text-sm);
  }

  .gallery-card {
    position: relative;
    border: 1px solid var(--str-color-outline-variant);
    border-radius: var(--str-radius-sm);
    overflow: hidden;
    width: 120px;
    height: 90px;
    background: var(--str-color-surface-container);
  }
  .gallery-card img,
  .gallery-card video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .gallery-card .badge {
    position: absolute;
    bottom: 4px;
    left: 4px;
    background: color-mix(in srgb, var(--str-color-scrim) 60%, transparent);
    color: var(--str-color-on-scrim);
    padding: 0 4px;
    border-radius: var(--str-radius-xs);
    font-size: var(--str-text-xs);
  }
  .gallery-card .placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--str-text-xs);
    color: var(--str-color-on-surface-variant);
    padding: 0.25rem;
    word-break: break-all;
    text-align: center;
  }
  .gallery-card .remove-btn {
    position: absolute;
    top: 2px;
    right: 2px;
    background: color-mix(in srgb, var(--str-color-scrim) 60%, transparent);
    color: var(--str-color-on-scrim);
    border: none;
    border-radius: 50%;
    width: 22px;
    height: 22px;
    cursor: pointer;
    font-size: var(--str-text-sm);
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .gallery-card .remove-btn:hover {
    background: color-mix(in srgb, var(--str-color-error) 80%, transparent);
  }

  /* Phones: one row of buttons, no "or" */
  .phone-picker {
    flex-wrap: wrap;
    gap: var(--str-space-2);
  }
  .touch .separator {
    display: none;
  }
  .camera-input,
  .file-input {
    display: none;
  }

  /* URL input */
  .url-row {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }
  .separator {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 0.05em;
  }
  .url-input {
    flex: 1;
  }

  /* Progress & status */
  .progress-bar {
    height: 4px;
    background: var(--str-color-secondary-container);
    border-radius: var(--str-radius-full);
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: var(--str-color-primary);
    transition: width 0.3s;
    border-radius: var(--str-radius-xs);
  }
  .upload-status {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
    text-align: center;
  }

`;var m=function(i,t,e,r){var o=arguments.length,s=o<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(i,t,e,r);else for(var l=i.length-1;l>=0;l--)(n=i[l])&&(s=(o<3?n(s):o>3?n(t,e,s):n(t,e))||s);return o>3&&s&&Object.defineProperty(t,e,s),s},c=class extends w{constructor(){super(...arguments),this.value=[],this.field=null,this.messages={},this._uploading="",this._uploadDetail="",this._uploadProgress=0,this._uploadError="",this.defer=!1,this.uploadLater=!1,this._uploadLater=pt(),this._uploadNote="",this._urlInput="",this._touch=_t(),this._quality="",this.addFiles=t=>this._uploadFiles(t),this._handlePaste=t=>{let e=tt(t,this._config.accept);e.length!==0&&(t.preventDefault(),this._uploadFiles(e))}}static{this.styles=[...$,bt]}connectedCallback(){super.connectedCallback(),this.addEventListener("paste",this._handlePaste)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("paste",this._handlePaste)}get _m(){return q(this.messages)}get _config(){return this.field?.metadata||{}}get _accept(){return this._config.accept?.join(",")??"image/*,video/*"}get _maxSize(){return this._config.maxSize??at}get _maxMb(){return Math.round(this._maxSize/(1024*1024))}get _maxFiles(){return this._config.maxFiles??10}get _urls(){return S(this.value)}_emitValue(t){this.value=t,this.dispatchEvent(new CustomEvent("str-value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}_addUrl(t){this._urls.length>=this._maxFiles||this._emitValue([...this._urls,t])}_removeUrl(t){this._emitValue(this._urls.filter((e,r)=>r!==t))}_openFilePicker(){this.shadowRoot?.querySelector(".file-input")?.click()}_handleFileSelected(t){let e=t.target;e.files&&(this._uploadFiles(Array.from(e.files)),e.value="")}_pickQuality(t){M(t)&&(this._quality=t,z(t))}async _uploadFiles(t){let e=t.slice(0,this._maxFiles-this._urls.length),r=new AbortController;this._abort=r,this._uploadError="";for(let[o,s]of e.entries()){if(r.signal.aborted)break;let n=e.length>1?` (${o+1}/${e.length})`:"";await this._uploadFile(s,n,r)}this._uploading=""}async _uploadFile(t,e,r){let o=this._m;this._uploading=`${o.preparing(t.name)}${e}`,this._uploadDetail="",this._uploadProgress=0;let s=Y(o.uploading(t.name),{blocksPublish:!0,hidden:!0,cancel:()=>r.abort()});try{let n=M(this._quality)?this._quality:P(this._config),l=await et(t,n);if(l.size>this._maxSize)throw new Error(o.tooLarge(this._maxMb));if(this._uploadDetail=o.sizes(R(t.size),R(l.size)),this.defer){this._addUrl(rt(l)),s.done();return}let g=this._offersUploadLater&&this._uploadLater?await this._prepareLater(l):void 0;if(g){this._addUrl(g),s.done();return}this._uploading=`${o.uploading(t.name)}${e}`;let{url:U}=await st(l,{config:this._config,signal:r.signal,onProgress:v=>{this._uploadProgress=Math.round(v*100)},onWait:v=>{this._uploading=v?o.waitingForConnection(t.name):o.interrupted(t.name),this._uploadProgress=void 0},onRetry:(v,kt)=>{this._uploading=o.retrying(t.name,v,kt),this._uploadProgress=0},onServer:v=>{this._uploading=o.otherServer(t.name,v),this._uploadProgress=0}});this._addUrl(U),s.done()}catch(n){if(r.signal.aborted){K(s.id);return}this._uploadError=nt(n,t.name,o),s.fail(this._uploadError)}}get _offersUploadLater(){return this.uploadLater&&this._config.uploadLater!==!1}async _prepareLater(t){let{url:e}=await ht(t,this._config);return e.startsWith("pending:")&&(this._uploadNote=this._m.uploadLaterSignLater),e}_handleUrlKeypress(t){t.key==="Enter"&&(t.preventDefault(),this._applyUrl())}_applyUrl(){let t=this._urlInput.trim();t&&(this._addUrl(t),this._urlInput="")}render(){let t=this._m,e=this._config.allowUpload!==!1,r=this._showUrl,o=this._urls.length<this._maxFiles;return a`
      <div class="container ${this._touch?"touch":""}">
        ${this._urls.length>0?this._renderGallery():d}
        ${o&&e?this._renderDropZone():d}
        ${o&&e&&this._config.qualityChoice!==!1&&j(this._accept,"image")?this._renderQuality():d}
        ${o&&e&&this._offersUploadLater?this._renderUploadLater():d}
        ${o&&e&&r?a`<div class="url-row"><span class="separator">${t.or}</span></div>`:d}
        ${o&&r?a`
              <div class="url-row">
                <input
                  class="url-input str-input" part="input"
                  type="url"
                  placeholder=${t.urlPlaceholder}
                  .value=${this._urlInput}
                  @input=${s=>{this._urlInput=s.target.value}}
                  @keypress=${this._handleUrlKeypress}
                />
              </div>
            `:d}
        ${this._uploading?this._renderUploadStatus():d}
        ${this._uploadError?a`<div class="str-message str-error" part="error">${this._uploadError}</div>`:d}

        ${this._renderCount(o&&e)}
      </div>
    `}_renderCount(t){if(this._touch&&t)return d;let e=this._m;return a`<div class="str-hint" part="hint">${e.fileCount(this._urls.length,this._maxFiles)}</div>`}_renderUploadStatus(){return a`
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${this._uploadProgress??0}%"></div>
      </div>
      <div class="upload-status" role="status">
        ${this._uploading}
        ${this._uploadProgress===void 0?d:`${this._uploadProgress}%`}
        ${this._uploadDetail?a`· ${this._uploadDetail}`:d}
        <button type="button" class="str-button str-text str-small" part="button" @click=${()=>this._abort?.abort()}>
          ${this._m.cancel}
        </button>
      </div>
    `}_renderUploadLater(){let t=this._m;return a`
      <label class="upload-later str-checkbox">
        <input
          type="checkbox"
          .checked=${this._uploadLater}
          @change=${e=>{this._uploadLater=e.target.checked,this._uploadNote="",ct(this._uploadLater)}}
        />
        ${t.uploadLater}
      </label>
      <span class="str-hint" part="hint">${this._uploadNote||(this._uploadLater?t.uploadLaterHint:"")}</span>
    `}_renderQuality(){let t=this._m,e=M(this._quality)?this._quality:P(this._config),r=I.map(o=>({value:o,label:t.qualityLevels[o],description:t.qualityDescription(o,D[o]?.maxSide)}));return a`<str-choice-list
      class="quality"
      label=${t.quality}
      hint=${this._config.keepMetadata?t.qualityHintKeepsMetadata:t.qualityHint}
      value=${e}
      .options=${r}
      ?disabled=${this._uploading!==""}
      @change=${o=>this._pickQuality(o.detail)}
    ></str-choice-list>`}_renderGallery(){return yt({urls:this._urls,messages:this._m,alt:this._config.alt===!0,onRemove:t=>this._removeUrl(t),onAlt:(t,e)=>{X({url:t,alt:e}),this._emitValue([...this._urls])}})}get _showUrl(){return this._config.allowUrl!==!1&&!this.defer}_dropHint(t){return this.defer?this._m.keptHint(this._maxMb):this._m.dropHint(t,this._maxMb)}_renderDropZone(){let t=this._m,[e]=it(this._config),r=e?ot(e):"";if(this._touch){let o=`${this._dropHint(r)} \xB7 ${t.fileCount(this._urls.length,this._maxFiles)}`;return a`${vt(this._accept,t,o,()=>this._openFilePicker(),s=>{this._uploadFiles(s)})}
        <input class="file-input" type="file" accept=${this._accept} multiple @change=${this._handleFileSelected} />`}return a`<str-drop-zone
      class="drop-zone"
      label=${A(this._config.accept,t)}
      hint=${`${t.dropOrPaste} \xB7 ${this._dropHint(r)}`}
      accept=${this._accept}
      multiple
      ?disabled=${this._uploading!==""}
      @files=${o=>{this._uploadFiles(o.detail)}}
    ></str-drop-zone>`}};m([p({type:Array})],c.prototype,"value",void 0);m([p({type:Object})],c.prototype,"field",void 0);m([p({type:Object})],c.prototype,"messages",void 0);m([h()],c.prototype,"_uploading",void 0);m([h()],c.prototype,"_uploadDetail",void 0);m([h()],c.prototype,"_uploadProgress",void 0);m([h()],c.prototype,"_uploadError",void 0);m([p({type:Boolean})],c.prototype,"defer",void 0);m([p({type:Boolean,attribute:"upload-later"})],c.prototype,"uploadLater",void 0);m([h()],c.prototype,"_uploadLater",void 0);m([h()],c.prototype,"_uploadNote",void 0);m([h()],c.prototype,"_urlInput",void 0);m([h()],c.prototype,"_quality",void 0);c=m([x("str-media-input")],c);var xt=b`
    :host {
      display: block;
      line-height: 1.3;
    }
    .gallery {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .media-view {
      border-radius: var(--str-radius-sm);
      overflow: hidden;
      background: var(--str-color-surface-container-low);
      border: 1px solid var(--str-color-outline-variant);
      max-width: min(220px, 100%);
    }
    /* One photo (e.g. an event's image): shown large */
    .gallery.single .media-view {
      max-width: 100%;
    }
    .gallery.single img,
    .gallery.single video {
      max-height: min(28rem, 70vh);
    }
    .open {
      display: block;
      width: 100%;
      padding: 0;
      border: 0;
      background: none;
      cursor: zoom-in;
    }
    img {
      display: block;
      width: 100%;
      max-height: 180px;
      object-fit: contain;
      border-radius: var(--str-radius-sm);
    }
    video {
      display: block;
      width: 100%;
      max-height: 180px;
      border-radius: var(--str-radius-sm);
    }
    .media-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem;
      color: var(--str-color-primary);
      text-decoration: none;
      font-size: var(--str-text-md);
      word-break: break-all;
      border: 1px solid var(--str-color-outline-variant);
      border-radius: var(--str-radius-sm);
    }
    .media-link:hover {
      text-decoration: underline;
    }
    .media-icon {
      font-size: var(--str-text-xl);
      flex-shrink: 0;
    }
    .empty {
      font-size: var(--str-text-md);
      color: var(--str-color-on-surface-variant);
    }
  `;var L=function(i,t,e,r){var o=arguments.length,s=o<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(i,t,e,r);else for(var l=i.length-1;l>=0;l--)(n=i[l])&&(s=(o<3?n(s):o>3?n(t,e,s):n(t,e))||s);return o>3&&s&&Object.defineProperty(t,e,s),s},_=class extends w{constructor(){super(...arguments),this.value=[],this.field=null,this._shown=new Map,this._alternatives=new Map}static{this.styles=[...$,xt]}get _slides(){return S(this.value).flatMap(t=>k(t)?[{url:t,media:"video"}]:y(t)?[{url:this._shown.get(t)??t,media:"image",alt:E(t).alt}]:[])}_openSlide(t){let e=S(this.value).filter(r=>k(r)||y(r)).indexOf(t);this._lightbox?.open(Math.max(e,0))}async _tryElsewhere(t){if(!this._alternatives.has(t)){let r=this.field?.metadata?.blossomServers;this._alternatives.set(t,await ft(t,this.author,r))}let e=this._alternatives.get(t)?.shift();e&&(this._shown=new Map(this._shown).set(t,e))}render(){let t=S(this.value);return t.length===0?a`<span class="empty">No media</span>`:a`<div class="gallery ${t.length===1?"single":""}">
        ${t.map(e=>this.renderItem(e))}
      </div>
      <str-lightbox exportparts="dialog, button" .slides=${this._slides}></str-lightbox>`}renderItem(t){return k(t)?a`
        <div class="media-view">
          <video src=${t} controls preload="metadata"></video>
        </div>
      `:y(t)?a`
        <div class="media-view">
          <button type="button" class="open" part="button" @click=${()=>this._openSlide(t)}>
            <img
              src=${this._shown.get(t)??t}
              alt=${E(t).alt??"Media"}
              @error=${()=>{this._tryElsewhere(t)}}
            />
          </button>
        </div>
      `:a`
      <a class="media-link" href=${t} target="_blank" rel="noopener">
        <span class="media-icon">🔗</span>
        ${t}
      </a>
    `}};L([p({type:Array})],_.prototype,"value",void 0);L([p({type:Object})],_.prototype,"field",void 0);L([p({type:String})],_.prototype,"author",void 0);L([h()],_.prototype,"_shown",void 0);L([F("str-lightbox")],_.prototype,"_lightbox",void 0);_=L([x("str-media-view")],_);var C={heading:"Photos and videos",loading:"Loading photos\u2026",empty:"No photos yet",showMore:"Show more",close:"Close",openPost:"Open post",byline:(i,t)=>`${i} \xB7 ${t}`,photoAlt:i=>`Photo by ${i}`,video:"Video"};var Pt=(i,t="https://njump.me/")=>{let{id:e,pubkey:r,kind:o,tags:s}=i.event,n=s.find(g=>g[0]==="d")?.[1],l=o>=3e4&&o<4e4&&n!==void 0?Q(`${o}:${r}:${n}`):void 0;return`${t}${l??V(e,{author:r,kind:o})??e}`},$t=(i,t)=>{let e=t.get(i);return e||`${(H(i)??i).slice(0,12)}\u2026`},Ut=i=>new Date(i.event.created_at*1e3).toLocaleDateString(),Ft=(i,t,e)=>{if(i.media==="image")return a`<img src=${i.url} alt=${t} loading="lazy" referrerpolicy="no-referrer" />`;let r=i.image?a`<img src=${i.image} alt=${t} loading="lazy" referrerpolicy="no-referrer" />`:a`<video src=${i.url} preload="metadata" muted></video>`;return a`${r}<span class="badge" aria-label=${e.video}>▶</span>`},wt=(i,t,e,r)=>a`<div class="grid">
  ${i.map(o=>{let s=o.alt??e.photoAlt($t(o.event.pubkey,t));return a`<button type="button" class="thumb" title=${s} @click=${()=>r(o)}>
      ${Ft(o,s,e)}
    </button>`})}
</div>`,St=(i,t,e)=>{let r=$t(i.event.pubkey,t);return{url:i.url,media:i.media,alt:i.alt??(i.media==="image"?e.photoAlt(r):void 0),poster:i.image,caption:a`<span class="byline">${e.byline(r,Ut(i))}</span>
      <a href=${Pt(i)} target="_blank" rel="noopener noreferrer">${e.openPost}</a>`}};var Mt=b`
  :host {
    display: block;
    margin-top: 1rem;
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  h3 {
    font-size: var(--str-text-lg);
    margin: 0 0 0.375rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(6rem, 1fr));
    gap: 0.375rem;
  }
  .thumb {
    padding: 0;
    border: none;
    background: var(--str-color-surface-container);
    border-radius: var(--str-radius-sm);
    overflow: hidden;
    cursor: pointer;
    aspect-ratio: 1;
  }
  .thumb {
    position: relative;
  }
  .thumb img,
  .thumb video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .badge {
    position: absolute;
    right: 0.25rem;
    bottom: 0.25rem;
    padding: 0.125rem 0.375rem;
    font-size: var(--str-text-sm);
    color: var(--str-color-on-scrim);
    background: color-mix(in srgb, var(--str-color-scrim) 55%, transparent);
    border-radius: var(--str-radius-xs);
  }
  .status {
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
  }
  button.more {
    margin-top: 0.5rem;
  }
`;var f=function(i,t,e,r){var o=arguments.length,s=o<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,e):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(i,t,e,r);else for(var l=i.length-1;l>=0;l--)(n=i[l])&&(s=(o<3?n(s):o>3?n(t,e,s):n(t,e))||s);return o>3&&s&&Object.defineProperty(t,e,s),s},u=class extends w{constructor(){super(...arguments),this.targets=[],this.config={},this.relays=G,this._shown=12,this._names=new Map,this._loads=0}static{this.styles=[...$,Mt]}get _m(){return{...C,...this.messages}}updated(t){["items","targets","events","config","excludeKinds","relays"].some(r=>t.has(r))&&this._load()}async _posts(){if(this.items)return this.items;let{targets:t,posts:e}=await B(this.targets,{kinds:this.config.kinds,relays:this.relays,loadTargets:this.events===void 0}).catch(()=>({targets:[],posts:[]})),r=new Set(this.excludeKinds??[]);return[...this.events??[],...t,...e.filter(o=>!r.has(o.kind))]}async _load(){let t=++this._loads;this._items=void 0,this._shown=this.section?.limit??this.config.limit??12;let e=await this._posts();if(t!==this._loads)return;let r=new Set;this._items=e.flatMap(s=>gt([s]).filter(n=>{let l=n.sha256??n.url;return r.has(l)?!1:(r.add(l),!0)}));let o=await N(this._items.map(s=>s.event.pubkey)).catch(()=>new Map);t===this._loads&&(this._names=new Map([...o].flatMap(([s,n])=>{let l=n?.display_name||n?.name;return l?[[s,l]]:[]})))}_openItem(t){this._lightbox?.open(this._items?.indexOf(t)??0)}render(){let t=this._m,e=this._items;return a`
      ${this.items?d:a`<h3>${this.config.label??t.heading}</h3>`}
      ${e===void 0?a`<div class="str-hint">${t.loading}</div>`:d}
      ${e?.length===0?a`<div class="str-hint">${t.empty}</div>`:d}
      ${e?.length?wt(e.slice(0,this._shown),this._names,t,r=>this._openItem(r)):d}
      ${e&&e.length>this._shown?a`<button type="button" class="more str-button str-text str-small" part="button" @click=${()=>{this._shown*=2}}>${t.showMore}</button>`:d}
      <str-lightbox
        exportparts="dialog, button"
        .slides=${(e??[]).map(r=>St(r,this._names,t))}
        .messages=${{close:t.close}}
      ></str-lightbox>
    `}};f([p({attribute:!1})],u.prototype,"items",void 0);f([p({attribute:!1})],u.prototype,"section",void 0);f([p({type:Array})],u.prototype,"targets",void 0);f([p({attribute:!1})],u.prototype,"events",void 0);f([p({attribute:!1})],u.prototype,"config",void 0);f([p({type:Array,attribute:"exclude-kinds"})],u.prototype,"excludeKinds",void 0);f([p({type:Array})],u.prototype,"relays",void 0);f([p({attribute:!1})],u.prototype,"messages",void 0);f([h()],u.prototype,"_items",void 0);f([h()],u.prototype,"_shown",void 0);f([h()],u.prototype,"_names",void 0);f([F("str-lightbox")],u.prototype,"_lightbox",void 0);u=f([x("str-media-gallery")],u);Z({upload:ut});J({view:"gallery",tagName:"str-media-gallery"});var It=i=>/^(image|video)\//.test(i.type);W.register({...O,inputTagName:"str-media-input",viewTagName:"str-media-view",handleTextareaPaste:lt,handleTextareaDrop:dt,getFieldActions:i=>{let t=i.metadata??{},e=q();return[{id:"media-upload",icon:"image",label:e.addMedia,runLabel:A(t.accept,e),dropLabel:e.dropMedia,onDropFiles:(r,{targetField:o,formData:s,getFormData:n,onUpdateField:l})=>T(r.filter(It),o,{formData:s,getFormData:n,onUpdateField:l,attachedField:i}),setting:t.qualityChoice===!1?void 0:{label:e.quality,options:I.map(r=>({value:r,label:e.qualityLevels[r],description:e.qualityDescription(r,D[r]?.maxSide)})),value:P(t),onChange:r=>{M(r)&&z(r)},hint:t.keepMetadata?e.qualityHintKeepsMetadata:e.qualityHint},onClick:({targetField:r,formData:o,getFormData:s,onUpdateField:n})=>{let l=document.createElement("input");l.type="file",l.accept=t.accept?.join(",")??"image/*,video/*",l.multiple=!0,l.onchange=()=>{let g=Array.from(l.files??[]);g.length&&T(g,r,{formData:o,getFormData:s,onUpdateField:n,attachedField:i})},l.click()}}]}});export{c as a,_ as b,C as c,u as d};
//# sourceMappingURL=chunk-BRMEKV3O.js.map
