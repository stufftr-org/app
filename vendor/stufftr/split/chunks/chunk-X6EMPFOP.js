import{a as f}from"./chunk-DU374IZA.js";import{L as x,N as _,a as g,b as r,f as n,h as v,i as p,j as b,k as h}from"./chunk-RAW67ZOH.js";var m={label:"Photos and videos",previous:"Previous",next:"Next",position:(a,t)=>`${a} / ${t}`,fullScreen:"Full screen",close:"Close"};var y=g`
  dialog {
    width: min(64rem, calc(100vw - 2 * var(--str-space-4)));
    max-height: calc(100dvh - 2 * var(--str-space-4));
    padding: var(--str-space-3);
  }
  dialog::backdrop {
    background: var(--str-color-scrim);
    opacity: 0.8;
  }
  .slide {
    margin: 0;
  }
  /* Full screen: the photo as large as the screen, on the scrim */
  .slide:fullscreen {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: var(--str-space-3);
    box-sizing: border-box;
    background: var(--str-color-scrim);
    color: var(--str-color-on-scrim);
  }
  .stage {
    position: relative;
    touch-action: pan-y;
  }
  img,
  video {
    display: block;
    max-width: 100%;
    max-height: 78dvh;
    margin: 0 auto;
    border-radius: var(--str-radius-sm);
  }
  .slide:fullscreen img,
  .slide:fullscreen video {
    max-height: calc(100vh - 6rem);
  }
  .nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: var(--str-color-scrim);
    color: var(--str-color-on-scrim);
    opacity: 0.7;
    font-size: var(--str-text-xl);
  }
  .nav:hover,
  .nav:focus-visible {
    opacity: 1;
  }
  .prev {
    left: var(--str-space-2);
  }
  .next {
    right: var(--str-space-2);
  }
  figcaption {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1rem;
    margin-top: 0.5rem;
    font-size: var(--str-text-md);
  }
  .alt {
    flex-basis: 100%;
  }
  .byline {
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-sm);
  }
  .tools {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-left: auto;
  }
  .slide:fullscreen .count,
  .slide:fullscreen button {
    color: var(--str-color-on-scrim);
  }
  a {
    color: var(--str-color-primary);
  }
`;var c=function(a,t,e,o){var s=arguments.length,i=s<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,e):o,d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(a,t,e,o);else for(var u=a.length-1;u>=0;u--)(d=a[u])&&(i=(s<3?d(i):s>3?d(t,e,i):d(t,e))||i);return s>3&&i&&Object.defineProperty(t,e,i),i},$=40,l=class extends _{constructor(){super(...arguments),this.slides=[]}static{this.styles=[...x,y]}get _m(){return{...m,...this.messages}}async open(t=0){this._index=f(t,0,this.slides.length),await this.updateComplete,this._dialog?.open||this._dialog?.showModal()}close(){document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),this._dialog?.close()}_go(t){this._index!==void 0&&(this._index=f(this._index,t,this.slides.length))}_onKey(t){if(t.key==="ArrowRight")this._go(1);else if(t.key==="ArrowLeft")this._go(-1);else return;t.preventDefault()}_onTouchEnd(t){let e=this._touchX,o=t.changedTouches[0]?.clientX;this._touchX=void 0,!(e===void 0||o===void 0||Math.abs(o-e)<$)&&this._go(o<e?1:-1)}_fullScreen(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):this._slide?.requestFullscreen().catch(()=>{})}_renderSlide(t){return t.media==="video"?r`<video src=${t.url} poster=${t.poster??n} controls autoplay playsinline></video>`:r`<img src=${t.url} alt=${t.alt??""} referrerpolicy="no-referrer" />`}render(){let t=this._m,e=this._index===void 0?void 0:this.slides[this._index],o=this.slides.length>1;return r`<dialog
      class="str-dialog"
      part="dialog"
      aria-label=${t.label}
      @close=${()=>{this._index=void 0}}
      @keydown=${s=>this._onKey(s)}
      @touchstart=${s=>{this._touchX=s.touches[0]?.clientX}}
      @touchend=${s=>this._onTouchEnd(s)}
    >
      ${e?r`<figure class="slide">
              <div class="stage">
                ${this._renderSlide(e)}
                ${o?r`<button type="button" class="nav prev str-icon-button" part="button" aria-label=${t.previous} @click=${()=>this._go(-1)}>‹</button>
                      <button type="button" class="nav next str-icon-button" part="button" aria-label=${t.next} @click=${()=>this._go(1)}>›</button>`:n}
              </div>
              <figcaption>
                ${e.alt?r`<div class="alt">${e.alt}</div>`:n}
                ${e.caption??n}
                <span class="tools">
                  ${o?r`<span class="count str-hint">${t.position((this._index??0)+1,this.slides.length)}</span>`:n}
                  ${document.fullscreenEnabled?r`<button type="button" class="str-button str-text str-small" part="button" @click=${()=>this._fullScreen()}>${t.fullScreen}</button>`:n}
                  <button type="button" class="close str-button str-text str-small" part="button" @click=${()=>this.close()}>${t.close}</button>
                </span>
              </figcaption>
            </figure>`:n}
    </dialog>`}};c([p({attribute:!1})],l.prototype,"slides",void 0);c([p({attribute:!1})],l.prototype,"messages",void 0);c([b()],l.prototype,"_index",void 0);c([h("dialog")],l.prototype,"_dialog",void 0);c([h(".slide")],l.prototype,"_slide",void 0);l=c([v("str-lightbox")],l);
//# sourceMappingURL=chunk-X6EMPFOP.js.map
