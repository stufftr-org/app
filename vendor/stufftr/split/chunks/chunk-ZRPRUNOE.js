import{d as y}from"./chunk-KGJ6QQDT.js";import{a as v}from"./chunk-VVDLXSLV.js";import{L as g,N as _,a as h,b as l,f as m,h as f,i as n,j as p,k as b}from"./chunk-RAW67ZOH.js";var a=function(d,t,e,o){var i=arguments.length,r=i<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,u;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(d,t,e,o);else for(var c=d.length-1;c>=0;c--)(u=d[c])&&(r=(i<3?u(r):i>3?u(t,e,r):u(t,e))||r);return i>3&&r&&Object.defineProperty(t,e,r),r},s=class extends _{constructor(){super(...arguments),this.auto=!1,this.messages=v,this._state="idle"}static{this.styles=[...g,h`
      :host {
        display: block;
      }
      img,
      video {
        display: block;
        max-width: 100%;
        max-height: 20rem;
        border-radius: var(--str-radius-md);
      }
      .photo {
        padding: 0;
        border: 0;
        background: none;
        cursor: zoom-in;
      }
    `]}connectedCallback(){super.connectedCallback(),this.auto&&!this._url&&this.requestUpdate()}updated(){this.auto&&this.isConnected&&this._state==="idle"&&!this._url&&this._load()}async _load(){let{chat:t,message:e,attachment:o}=this;if(!t||!e||!o||this._state==="loading")return;this._state="loading";let i=await y(t,e,o);i.success&&(this._url=i.data),this._state=i.success?"idle":"failed"}render(){let{attachment:t,messages:e,_url:o}=this;if(!t)return m;let i=t.name??e.file;return o?t.type.startsWith("image/")&&t.type!=="image/svg+xml"?l`<button
          type="button"
          class="photo"
          aria-label=${i}
          @click=${()=>{this._lightbox?.open()}}
        >
          <img part="media" src=${o} alt=${t.name??""} />
        </button>
        <str-lightbox .slides=${[{url:o,media:"image"}]}></str-lightbox>`:t.type.startsWith("video/")?l`<video part="media" src=${o} controls playsinline></video>`:t.type.startsWith("audio/")?l`<audio part="media" src=${o} controls></audio>`:l`<a class="str-button str-tonal" part="button" href=${o} download=${i}
      >${e.download(i)}</a
    >`:l`<button
        type="button"
        class="str-button str-tonal"
        part="button"
        title=${e.loadHint}
        ?disabled=${this._state==="loading"}
        @click=${()=>{this._load()}}
      >
        ${this._state==="loading"?e.loading:this._state==="failed"?e.retry:e.load(i)}
      </button>`}};a([n({attribute:!1})],s.prototype,"chat",void 0);a([n({attribute:!1})],s.prototype,"message",void 0);a([n({attribute:!1})],s.prototype,"attachment",void 0);a([n({type:Boolean})],s.prototype,"auto",void 0);a([n({attribute:!1})],s.prototype,"messages",void 0);a([p()],s.prototype,"_url",void 0);a([p()],s.prototype,"_state",void 0);a([b("str-lightbox")],s.prototype,"_lightbox",void 0);s=a([f("str-chat-file")],s);
//# sourceMappingURL=chunk-ZRPRUNOE.js.map
