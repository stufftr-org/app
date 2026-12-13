var I=globalThis,L=I.ShadowRoot&&(I.ShadyCSS===void 0||I.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,tt=Symbol(),yt=new WeakMap,O=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==tt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(L&&t===void 0){let o=e!==void 0&&e.length===1;o&&(t=yt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&yt.set(e,t))}return t}toString(){return this.cssText}},B=r=>new O(typeof r=="string"?r:r+"",void 0,tt),et=(r,...t)=>{let e=r.length===1?r[0]:t.reduce((o,s,n)=>o+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+r[n+1],r[0]);return new O(e,r,tt)},xt=(r,t)=>{if(L)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let o=document.createElement("style"),s=I.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=e.cssText,r.appendChild(o)}},rt=L?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let o of t.cssRules)e+=o.cssText;return B(e)})(r):r;var{is:me,defineProperty:ve,getOwnPropertyDescriptor:ge,getOwnPropertyNames:be,getOwnPropertySymbols:$e,getPrototypeOf:ye}=Object,D=globalThis,_t=D.trustedTypes,xe=_t?_t.emptyScript:"",_e=D.reactiveElementPolyfillSupport,P=(r,t)=>r,R={toAttribute(r,t){switch(t){case Boolean:r=r?xe:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},V=(r,t)=>!me(r,t),St={attribute:!0,type:String,converter:R,reflect:!1,useDefault:!1,hasChanged:V};Symbol.metadata??=Symbol("metadata"),D.litPropertyMetadata??=new WeakMap;var g=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=St){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(t,o,e);s!==void 0&&ve(this.prototype,t,s)}}static getPropertyDescriptor(t,e,o){let{get:s,set:n}=ge(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:s,set(a){let l=s?.call(this);n?.call(this,a),this.requestUpdate(t,l,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??St}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let t=ye(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let e=this.properties,o=[...be(e),...$e(e)];for(let s of o)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[o,s]of e)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[e,o]of this.elementProperties){let s=this._$Eu(e,o);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let s of o)e.unshift(rt(s))}else t!==void 0&&e.push(rt(t));return e}static _$Eu(t,e){let o=e.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){let o=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,o);if(s!==void 0&&o.reflect===!0){let n=(o.converter?.toAttribute!==void 0?o.converter:R).toAttribute(e,o.type);this._$Em=t,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){let o=this.constructor,s=o._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let n=o.getPropertyOptions(s),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:R;this._$Em=s;let l=a.fromAttribute(e,n.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(t,e,o,s=!1,n){if(t!==void 0){let a=this.constructor;if(s===!1&&(n=this[t]),o??=a.getPropertyOptions(t),!((o.hasChanged??V)(n,e)||o.useDefault&&o.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,o))))return;this.C(t,e,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:s,wrapped:n},a){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),n!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,n]of o){let{wrapped:a}=n,l=this[s];a!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,n,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(e)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};g.elementStyles=[],g.shadowRootOptions={mode:"open"},g[P("elementProperties")]=new Map,g[P("finalized")]=new Map,_e?.({ReactiveElement:g}),(D.reactiveElementVersions??=[]).push("2.1.2");var st=globalThis,wt=r=>r,W=st.trustedTypes,At=W?W.createPolicy("lit-html",{createHTML:r=>r}):void 0,nt="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,it="?"+b,Se=`<${it}>`,w=document,U=()=>w.createComment(""),N=r=>r===null||typeof r!="object"&&typeof r!="function",at=Array.isArray,Tt=r=>at(r)||typeof r?.[Symbol.iterator]=="function",ot=`[ 	
\f\r]`,z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qt=/-->/g,kt=/>/g,_=RegExp(`>|${ot}(?:([^\\s"'>=/]+)(${ot}*=${ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ct=/'/g,Et=/"/g,Mt=/^(?:script|style|textarea|title)$/i,ct=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),Zt=ct(1),Fe=ct(2),Ke=ct(3),A=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Ht=new WeakMap,S=w.createTreeWalker(w,129);function Ot(r,t){if(!at(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return At!==void 0?At.createHTML(t):t}var Pt=(r,t)=>{let e=r.length-1,o=[],s,n=t===2?"<svg>":t===3?"<math>":"",a=z;for(let l=0;l<e;l++){let c=r[l],p,u,d=-1,v=0;for(;v<c.length&&(a.lastIndex=v,u=a.exec(c),u!==null);)v=a.lastIndex,a===z?u[1]==="!--"?a=qt:u[1]!==void 0?a=kt:u[2]!==void 0?(Mt.test(u[2])&&(s=RegExp("</"+u[2],"g")),a=_):u[3]!==void 0&&(a=_):a===_?u[0]===">"?(a=s??z,d=-1):u[1]===void 0?d=-2:(d=a.lastIndex-u[2].length,p=u[1],a=u[3]===void 0?_:u[3]==='"'?Et:Ct):a===Et||a===Ct?a=_:a===qt||a===kt?a=z:(a=_,s=void 0);let $=a===_&&r[l+1].startsWith("/>")?" ":"";n+=a===z?c+Se:d>=0?(o.push(p),c.slice(0,d)+nt+c.slice(d)+b+$):c+b+(d===-2?l:$)}return[Ot(r,n+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},Q=class r{constructor({strings:t,_$litType$:e},o){let s;this.parts=[];let n=0,a=0,l=t.length-1,c=this.parts,[p,u]=Pt(t,e);if(this.el=r.createElement(p,o),S.currentNode=this.el.content,e===2||e===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=S.nextNode())!==null&&c.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(nt)){let v=u[a++],$=s.getAttribute(d).split(b),j=/([.?@])?(.*)/.exec(v);c.push({type:1,index:n,name:j[2],strings:$,ctor:j[1]==="."?K:j[1]==="?"?J:j[1]==="@"?X:k}),s.removeAttribute(d)}else d.startsWith(b)&&(c.push({type:6,index:n}),s.removeAttribute(d));if(Mt.test(s.tagName)){let d=s.textContent.split(b),v=d.length-1;if(v>0){s.textContent=W?W.emptyScript:"";for(let $=0;$<v;$++)s.append(d[$],U()),S.nextNode(),c.push({type:2,index:++n});s.append(d[v],U())}}}else if(s.nodeType===8)if(s.data===it)c.push({type:2,index:n});else{let d=-1;for(;(d=s.data.indexOf(b,d+1))!==-1;)c.push({type:7,index:n}),d+=b.length-1}n++}}static createElement(t,e){let o=w.createElement("template");return o.innerHTML=t,o}};function q(r,t,e=r,o){if(t===A)return t;let s=o!==void 0?e._$Co?.[o]:e._$Cl,n=N(t)?void 0:t._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(r),s._$AT(r,e,o)),o!==void 0?(e._$Co??=[])[o]=s:e._$Cl=s),s!==void 0&&(t=q(r,s._$AS(r,t.values),s,o)),t}var F=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:o}=this._$AD,s=(t?.creationScope??w).importNode(e,!0);S.currentNode=s;let n=S.nextNode(),a=0,l=0,c=o[0];for(;c!==void 0;){if(a===c.index){let p;c.type===2?p=new H(n,n.nextSibling,this,t):c.type===1?p=new c.ctor(n,c.name,c.strings,this,t):c.type===6&&(p=new G(n,this,t)),this._$AV.push(p),c=o[++l]}a!==c?.index&&(n=S.nextNode(),a++)}return S.currentNode=w,s}p(t){let e=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}},H=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,o,s){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=q(this,t,e),N(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==A&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Tt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(w.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:o}=t,s=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=Q.createElement(Ot(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(e);else{let n=new F(s,this),a=n.u(this.options);n.p(e),this.T(a),this._$AH=n}}_$AC(t){let e=Ht.get(t.strings);return e===void 0&&Ht.set(t.strings,e=new Q(t)),e}k(t){at(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,o,s=0;for(let n of t)s===e.length?e.push(o=new r(this.O(U()),this.O(U()),this,this.options)):o=e[s],o._$AI(n),s++;s<e.length&&(this._$AR(o&&o._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let o=wt(t).nextSibling;wt(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},k=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,s,n){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=h}_$AI(t,e=this,o,s){let n=this.strings,a=!1;if(n===void 0)t=q(this,t,e,0),a=!N(t)||t!==this._$AH&&t!==A,a&&(this._$AH=t);else{let l=t,c,p;for(t=n[0],c=0;c<n.length-1;c++)p=q(this,l[o+c],e,c),p===A&&(p=this._$AH[c]),a||=!N(p)||p!==this._$AH[c],p===h?t=h:t!==h&&(t+=(p??"")+n[c+1]),this._$AH[c]=p}a&&!s&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},K=class extends k{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}},J=class extends k{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}},X=class extends k{constructor(t,e,o,s,n){super(t,e,o,s,n),this.type=5}_$AI(t,e=this){if((t=q(this,t,e,0)??h)===A)return;let o=this._$AH,s=t===h&&o!==h||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,n=t!==h&&(o===h||s);s&&this.element.removeEventListener(this.name,this,o),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},G=class{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){q(this,t)}},Je={M:nt,P:b,A:it,C:1,L:Pt,R:F,D:Tt,V:q,I:H,H:k,N:J,U:X,B:K,F:G},we=st.litHtmlPolyfillSupport;we?.(Q,H),(st.litHtmlVersions??=[]).push("3.3.2");var Rt=(r,t,e)=>{let o=e?.renderBefore??t,s=o._$litPart$;if(s===void 0){let n=e?.renderBefore??null;o._$litPart$=s=new H(t.insertBefore(U(),n),n,void 0,e??{})}return s._$AI(r),s};var lt=globalThis,y=class extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Rt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};y._$litElement$=!0,y.finalized=!0,lt.litElementHydrateSupport?.({LitElement:y});var Ae=lt.litElementPolyfillSupport;Ae?.({LitElement:y});(lt.litElementVersions??=[]).push("4.2.2");var lr=r=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(r,t)}):customElements.define(r,t)};var qe={attribute:!0,type:String,converter:R,reflect:!1,hasChanged:V},ke=(r=qe,t,e)=>{let{kind:o,metadata:s}=e,n=globalThis.litPropertyMetadata.get(s);if(n===void 0&&globalThis.litPropertyMetadata.set(s,n=new Map),o==="setter"&&((r=Object.create(r)).wrapped=!0),n.set(e.name,r),o==="accessor"){let{name:a}=e;return{set(l){let c=t.get.call(this);t.set.call(this,l),this.requestUpdate(a,c,r,!0,l)},init(l){return l!==void 0&&this.C(a,void 0,r,l),l}}}if(o==="setter"){let{name:a}=e;return function(l){let c=this[a];t.call(this,l),this.requestUpdate(a,c,r,!0,l)}}throw Error("Unsupported decorator location: "+o)};function zt(r){return(t,e)=>typeof e=="object"?ke(r,t,e):((o,s,n)=>{let a=s.hasOwnProperty(n);return s.constructor.createProperty(n,o),a?Object.getOwnPropertyDescriptor(s,n):void 0})(r,t,e)}function fr(r){return zt({...r,state:!0,attribute:!1})}var C=(r,t,e)=>(e.configurable=!0,e.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(r,t,e),e);function br(r,t){return(e,o,s)=>{let n=a=>a.renderRoot?.querySelector(r)??null;if(t){let{get:a,set:l}=typeof o=="object"?e:s??(()=>{let c=Symbol();return{get(){return this[c]},set(p){this[c]=p}}})();return C(e,o,{get(){let c=a.call(this);return c===void 0&&(c=n(this),(c!==null||this.hasUpdated)&&l.call(this,c)),c}})}return C(e,o,{get(){return n(this)}})}}var Ut=(r,t)=>r==="dark"||r==="system"&&t;var Nt=r=>{let{NostrBridge:t}=globalThis;t?.setTheme?.(r==="system"?"auto":r)},Ce=(r,t=globalThis.document?.documentElement)=>{if(!t)return()=>{};t===globalThis.document?.documentElement&&Nt(r);let e=globalThis.matchMedia?.("(prefers-color-scheme: dark)"),o=()=>{t.classList.toggle("dark",Ut(r,e?.matches??!1))};return o(),r!=="system"||!e?()=>{}:(e.addEventListener("change",o),()=>e.removeEventListener("change",o))};var Y={add:"M450-450H200v-60h250v-250h60v250h250v60H510v250h-60v-250Z",send:"M120-160v-640l760 320-760 320Zm60-93 544-227-544-230v168l242 62-242 60v167Zm0 0v-457 457Z",close:"m249-207-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z",bold:"M275-200v-560h228q66 0 114.5 42T666-612q0 38-21 70t-56 49v6q43 14 69.5 50t26.5 81q0 68-52.5 112T510-200H275Zm86-76h144q38 0 66-25t28-63q0-37-28-62t-66-25H361v175Zm0-247h136q35 0 60.5-23t25.5-58q0-35-25.5-58.5T497-686H361v163Z",italic:"M224-199v-80h134l139-409H338v-80h380v80H584L445-279h159v80H224Z",strike:"M80-410v-60h800v60H80Zm350-120v-170H200v-100h560v100H530v170H430Zm0 370v-190h100v190H430Z",code:"M320-242 80-482l242-242 43 43-199 199 197 197-43 43Zm318 2-43-43 199-199-197-197 43-43 240 240-242 242Z",heading:"M430-160v-540H200v-100h560v100H530v540H430Z",quote:"m248-240 94-162q-5 1-11 1.5t-11 .5q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 21-5.5 41T458-480L320-240h-72Zm360 0 94-162q-5 1-11 1.5t-11 .5q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 21-5.5 41T818-480L680-240h-72ZM376.5-503.5Q400-527 400-560t-23.5-56.5Q353-640 320-640t-56.5 23.5Q240-593 240-560t23.5 56.5Q287-480 320-480t56.5-23.5Zm360 0Q760-527 760-560t-23.5-56.5Q713-640 680-640t-56.5 23.5Q600-593 600-560t23.5 56.5Q647-480 680-480t56.5-23.5ZM680-560Zm-360 0Z",list:"M377-198v-60h463v60H377Zm0-252v-60h463v60H377Zm0-253v-60h463v60H377ZM189-161q-28.05 0-48.02-19Q121-199 121-227.5t19.5-48q19.5-19.5 48-19.5t47.5 19.98q19 19.97 19 48.02 0 27.23-19.39 46.61Q216.23-161 189-161Zm0-252q-28.05 0-48.02-19.5Q121-452 121-480t19.98-47.5Q160.95-547 189-547q27.23 0 46.61 19.5Q255-508 255-480t-19.39 47.5Q216.23-413 189-413Zm-48.5-272.5Q121-705 121-733t19.5-47.5Q160-800 188-800t47.5 19.5Q255-761 255-733t-19.5 47.5Q216-666 188-666t-47.5-19.5Z",numbered:"M120-80v-60h100v-30h-60v-60h60v-30H120v-60h120q17 0 28.5 11.5T280-280v40q0 17-11.5 28.5T240-200q17 0 28.5 11.5T280-160v40q0 17-11.5 28.5T240-80H120Zm0-280v-110q0-17 11.5-28.5T160-510h60v-30H120v-60h120q17 0 28.5 11.5T280-560v70q0 17-11.5 28.5T240-450h-60v30h100v60H120Zm60-280v-180h-60v-60h120v240h-60Zm189 431v-60h471v60H369Zm0-243v-60h471v60H369Zm0-243v-60h471v60H369Z",link:"M450-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h170v60H280q-58.33 0-99.17 40.76-40.83 40.77-40.83 99Q140-422 180.83-381q40.84 41 99.17 41h170v60ZM325-450v-60h310v60H325Zm185 170v-60h170q58.33 0 99.17-40.76 40.83-40.77 40.83-99Q820-538 779.17-579q-40.84-41-99.17-41H510v-60h170q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H510Z",rule:"M160-450v-60h640v60H160Z",image:"M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm0-60h600v-600H180v600Zm56-97h489L578-473 446-302l-93-127-117 152Zm-56 97v-600 600Z",file:"M319-250h322v-60H319v60Zm0-170h322v-60H319v60ZM220-80q-24 0-42-18t-18-42v-680q0-24 18-42t42-18h361l219 219v521q0 24-18 42t-42 18H220Zm331-554v-186H220v680h520v-494H551ZM220-820v186-186 680-680Z",upload:"M450-313v-371L330-564l-43-43 193-193 193 193-43 43-120-120v371h-60ZM220-160q-24 0-42-18t-18-42v-143h60v143h520v-143h60v143q0 24-18 42t-42 18H220Z",camera:"M479.5-267q72.5 0 121.5-49t49-121.5q0-72.5-49-121T479.5-607q-72.5 0-121 48.5t-48.5 121q0 72.5 48.5 121.5t121 49Zm0-60q-47.5 0-78.5-31.5t-31-79q0-47.5 31-78.5t78.5-31q47.5 0 79 31t31.5 78.5q0 47.5-31.5 79t-79 31.5ZM140-120q-24 0-42-18t-18-42v-513q0-23 18-41.5t42-18.5h147l73-87h240l73 87h147q23 0 41.5 18.5T880-693v513q0 24-18.5 42T820-120H140Zm0-60h680v-513H645l-73-87H388l-73 87H140v513Zm340-257Z",more:"M207.86-432Q188-432 174-446.14t-14-34Q160-500 174.14-514t34-14Q228-528 242-513.86t14 34Q256-460 241.86-446t-34 14Zm272 0Q460-432 446-446.14t-14-34Q432-500 446.14-514t34-14Q500-528 514-513.86t14 34Q528-460 513.86-446t-34 14Zm272 0Q732-432 718-446.14t-14-34Q704-500 718.14-514t34-14Q772-528 786-513.86t14 34Q800-460 785.86-446t-34 14Z",format:"M200-200v-60h560v60H200Zm76-160 175-440h58l175 440h-55l-45-119H376l-45 119h-55Zm117-164h174l-85-222h-4l-85 222Z",location:"M529.5-510.5Q550-531 550-560t-20.5-49.5Q509-630 480-630t-49.5 20.5Q410-589 410-560t20.5 49.5Q451-490 480-490t49.5-20.5ZM480-159q133-121 196.5-219.5T740-552q0-118-75.5-193T480-820q-109 0-184.5 75T220-552q0 75 65 173.5T480-159Zm0 79Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z",date:"M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-60h65v60h340v-60h65v60h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z",star:"m323-245 157-94 157 95-42-178 138-120-182-16-71-168-71 167-182 16 138 120-42 178Zm-90 125 65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-355Z",place:"M840-519v339q0 24-18 42t-42 18H179q-24 0-42-18t-18-42v-339q-28-24-37-59t2-70l43-135q8-27 28-42t46-15h553q28 0 49 15.5t29 41.5l44 135q11 35 1.5 70T840-519Zm-270-31q29 0 49-19t16-46l-25-165H510v165q0 26 17 45.5t43 19.5Zm-187 0q28 0 47.5-19t19.5-46v-165H350l-25 165q-4 26 14 45.5t44 19.5Zm-182 0q24 0 41.5-16.5T263-607l26-173H189l-46 146q-10 31 8 57.5t50 26.5Zm557 0q32 0 50.5-26t8.5-58l-46-146H671l26 173q3 24 20.5 40.5T758-550ZM179-180h601v-311q1 1-6.5 1H758q-25 0-47.5-10.5T666-533q-16 20-40 31.5T573-490q-30 0-51.5-8.5T480-527q-15 18-38 27.5t-52 9.5q-31 0-55-11t-41-32q-24 21-47 32t-46 11h-13.5q-6.5 0-8.5-1v311Zm601 0H179h601Z",tag:"m239-160 40-159H120l15-60h159l51-202H186l15-60h159l39-159h59l-39 159h203l39-159h59l-39 159h159l-15 60H666l-51 202h159l-15 60H600l-40 159h-59l40-159H338l-40 159h-59Zm114-219h203l51-202H404l-51 202Z",payment:"M540-420q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM220-280q-24.75 0-42.37-17.63Q160-315.25 160-340v-400q0-24.75 17.63-42.38Q195.25-800 220-800h640q24.75 0 42.38 17.62Q920-764.75 920-740v400q0 24.75-17.62 42.37Q884.75-280 860-280H220Zm100-60h440q0-42 29-71t71-29v-200q-42 0-71-29t-29-71H320q0 42-29 71t-71 29v200q42 0 71 29t29 71Zm480 180H100q-24.75 0-42.37-17.63Q40-195.25 40-220v-460h60v460h700v60ZM220-340v-400 400Z"},dt="0 -960 960 960",Ir=r=>`<svg class="str-icon" viewBox="${dt}" aria-hidden="true" focusable="false"><path d="${Y[r]}"/></svg>`;var f=new Map,pt=new Set,ht=()=>{for(let r of pt)r()},ut=r=>r.toLowerCase(),Ee=(r,t,e={})=>{let o={css:t,mode:e.mode??"add"},s=ut(r),n=new Map(f);return n.set(s,[...f.get(s)??[],o]),f=n,ht(),()=>{let l=(f.get(s)??[]).filter(p=>p!==o),c=new Map(f);l.length?c.set(s,l):c.delete(s),f=c,ht()}},Br=(r="*")=>Ee(r,"",{mode:"replace"}),Dr=r=>{if(r===void 0)f=new Map;else{let t=new Map(f);t.delete(ut(r)),f=t}ht()},Qt=r=>{let t=[...f.get("*")??[],...f.get(ut(r))??[]],e=t.map(o=>o.mode).lastIndexOf("replace");return{replace:e>=0,css:t.slice(Math.max(e,0)).map(o=>o.css).filter(o=>o.trim()!=="")}},jt=r=>(pt.add(r),()=>pt.delete(r));var x={app:"str-app",headline:"str-headline",title:"str-title",button:"str-button",iconButton:"str-icon-button",icon:"str-icon",field:"str-field",label:"str-label",input:"str-input",hint:"str-hint",fieldError:"str-field-error",checkbox:"str-checkbox",chip:"str-chip",badge:"str-badge",card:"str-card",cardHeader:"str-card-header",cardIcon:"str-card-icon",cardTitle:"str-card-title",cardSubtitle:"str-card-subtitle",list:"str-list",listItem:"str-list-item",divider:"str-divider",dialog:"str-dialog",dialogHeader:"str-dialog-header",dialogTitle:"str-dialog-title",dialogBody:"str-dialog-body",dialogActions:"str-dialog-actions",menu:"str-menu",menuItem:"str-menu-item",segmented:"str-segmented",segment:"str-segment",tabs:"str-tabs",tab:"str-tab",message:"str-message",snackbar:"str-snackbar",empty:"str-empty",loading:"str-loading",progress:"str-progress",avatar:"str-avatar",toolbar:"str-toolbar",spacer:"str-spacer"};var He={container:"container",card:"card",header:"header",title:"title",content:"content",footer:"footer",actions:"actions",button:"button",primary:"primary",input:"input",label:"label",hint:"hint",error:"error",chip:"chip",badge:"badge",dialog:"dialog",menu:"menu",avatar:"avatar",media:"media"},Wr=Object.values(He).join(", ");var E=x,It=()=>`
.${E.card} {
  display: flex;
  flex-direction: column;
  gap: var(--str-space-3);
  padding: var(--str-space-4);
  border: 1px solid transparent;
  border-radius: var(--str-radius-md);
  background: var(--str-color-surface-container-low);
  color: var(--str-color-on-surface);
}
.${E.card}.str-outlined {
  background: var(--str-color-surface);
  border-color: var(--str-color-outline-variant);
}
.${E.card}.str-elevated {
  background: var(--str-color-surface-container-low);
  box-shadow: var(--str-elevation-1);
}
.${E.cardHeader} {
  display: flex;
  align-items: center;
  gap: var(--str-space-3);
  min-width: 0;
}
.${E.cardIcon} {
  display: grid;
  flex: none;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--str-radius-full);
  background: var(--str-color-primary-container);
  color: var(--str-color-on-primary-container);
  font-size: var(--str-text-xl);
  line-height: 1;
}
.${E.cardTitle} {
  margin: 0;
  font-size: var(--str-text-lg);
  font-weight: 600;
  line-height: 1.3;
}
.${E.cardSubtitle} {
  margin: 0;
  color: var(--str-color-on-surface-variant);
  font-size: var(--str-text-sm);
  overflow-wrap: anywhere;
}
`;var T=x,Lt=()=>`
.${T.dialog} {
  width: min(36rem, calc(100vw - 2 * var(--str-space-4)));
  max-height: calc(100vh - 2 * var(--str-space-8));
  padding: 0;
  border: 0;
  border-radius: var(--str-radius-lg);
  background: var(--str-color-surface-container-high);
  color: var(--str-color-on-surface);
  box-shadow: var(--str-elevation-3);
  font-family: var(--str-font-family);
  font-size: var(--str-text-md);
}
.${T.dialog}::backdrop {
  background: color-mix(in srgb, var(--str-color-scrim) 40%, transparent);
}
.${T.dialogHeader} {
  display: flex;
  align-items: center;
  gap: var(--str-space-2);
  padding: var(--str-space-4) var(--str-space-4) var(--str-space-2) var(--str-space-6);
}
.${T.dialogTitle} {
  flex: 1;
  margin: 0;
  font-size: var(--str-text-xl);
  font-weight: 500;
}
.${T.dialogBody} {
  padding: var(--str-space-2) var(--str-space-6);
  overflow: auto;
}
.${T.dialogActions} {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--str-space-2);
  padding: var(--str-space-4) var(--str-space-6) var(--str-space-5);
}
/* Their content isn't part of the page, also before the component has loaded */
:is(str-dialog, str-dialog-button):not(:defined) {
  display: none;
}
`;var M=x,Bt=()=>`
.${M.snackbar} {
  position: fixed;
  inset-inline: var(--str-space-4);
  inset-block-end: var(--str-space-4);
  z-index: 1000;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--str-space-2) var(--str-space-3);
  max-width: 36rem;
  margin-inline: auto;
  padding: var(--str-space-2) var(--str-space-2) var(--str-space-2) var(--str-space-4);
  border-radius: var(--str-radius-sm);
  background: var(--str-color-inverse-surface);
  color: var(--str-color-inverse-on-surface);
  box-shadow: var(--str-elevation-3);
  font-size: var(--str-text-sm);
}
.${M.snackbar} > :first-child {
  flex: 1 1 12rem;
}
.${M.snackbar} .${M.button} {
  color: var(--str-color-inverse-on-surface);
  border-color: color-mix(in srgb, var(--str-color-inverse-on-surface) 40%, transparent);
  background: transparent;
}
.${M.snackbar} .${M.button}.str-filled {
  background: var(--str-color-inverse-on-surface);
  color: var(--str-color-inverse-surface);
}
`;var Te="str.primitives",i=x,Me=["primary","error","success","warning","info","tertiary"],Dt=r=>Me.map(t=>`${r}.str-${t} {
  background: var(--str-color-${t}-container);
  color: var(--str-color-on-${t}-container);
  border-color: color-mix(in srgb, var(--str-color-${t}) 35%, transparent);
}`).join(`
`),Ze=`
[class^='str-'],
[class*=' str-'] {
  box-sizing: border-box;
}
.${i.app} {
  background: var(--str-color-surface);
  color: var(--str-color-on-surface);
  font-family: var(--str-font-family);
  font-size: var(--str-text-md);
  line-height: var(--str-line-height);
}
.${i.headline} {
  margin: 0;
  font-size: var(--str-text-2xl);
  font-weight: 400;
  line-height: 1.25;
}
.${i.title} {
  margin: 0;
  font-size: var(--str-text-lg);
  font-weight: 500;
  line-height: 1.35;
}
.${i.button} {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--str-space-2);
  min-height: 2.5em;
  padding: 0 var(--str-space-4);
  border: 1px solid var(--str-color-outline-variant);
  border-radius: var(--str-radius-full);
  background: transparent;
  color: var(--str-color-primary);
  font: inherit;
  font-size: var(--str-text-md);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: 0.01em;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--str-motion-duration) var(--str-motion-easing),
    box-shadow var(--str-motion-duration) var(--str-motion-easing),
    border-color var(--str-motion-duration) var(--str-motion-easing);
}
.${i.button}:hover:not(:disabled) {
  background: color-mix(in srgb, currentColor 8%, transparent);
}
.${i.button}:focus-visible {
  outline: none;
  box-shadow: var(--str-focus-ring);
}
.${i.button}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.${i.button}.str-filled {
  background: var(--str-color-primary);
  border-color: var(--str-color-primary);
  color: var(--str-color-on-primary);
}
.${i.button}.str-filled:hover:not(:disabled) {
  background: color-mix(in srgb, var(--str-color-on-primary) 10%, var(--str-color-primary));
  box-shadow: var(--str-elevation-1);
}
.${i.button}.str-tonal {
  background: var(--str-color-secondary-container);
  border-color: transparent;
  color: var(--str-color-on-secondary-container);
}
.${i.button}.str-tonal:hover:not(:disabled) {
  background: color-mix(in srgb, var(--str-color-on-secondary-container) 10%, var(--str-color-secondary-container));
}
.${i.button}.str-outlined {
  border-color: var(--str-color-outline);
}
.${i.button}.str-text {
  border-color: transparent;
  padding: 0 var(--str-space-3);
}
.${i.button}.str-danger {
  color: var(--str-color-error);
}
.${i.button}.str-danger.str-filled {
  background: var(--str-color-error);
  border-color: var(--str-color-error);
  color: var(--str-color-on-error);
}
.${i.button}.str-small {
  min-height: 2em;
  padding: 0 var(--str-space-3);
  font-size: var(--str-text-sm);
}
.${i.iconButton} {
  display: inline-grid;
  place-items: center;
  width: 2.25em;
  height: 2.25em;
  padding: 0;
  border: 0;
  border-radius: var(--str-radius-full);
  background: transparent;
  color: var(--str-color-on-surface-variant);
  font: inherit;
  font-size: var(--str-text-md);
  line-height: 1;
  cursor: pointer;
}
.${i.iconButton}:hover:not(:disabled) {
  background: color-mix(in srgb, currentColor 10%, transparent);
}
.${i.iconButton}:focus-visible {
  outline: none;
  box-shadow: var(--str-focus-ring);
}
.${i.iconButton}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.${i.iconButton}.str-filled {
  background: var(--str-color-primary);
  color: var(--str-color-on-primary);
}
.${i.iconButton}.str-filled:hover:not(:disabled) {
  background: color-mix(in srgb, var(--str-color-on-primary) 8%, var(--str-color-primary));
}
.${i.icon} {
  width: 1.25em;
  height: 1.25em;
  flex: none;
  fill: currentColor;
}

.${i.field} {
  display: flex;
  flex-direction: column;
  gap: var(--str-space-1);
  min-width: 0;
}
.${i.label} {
  color: var(--str-color-on-surface);
  font-size: var(--str-text-sm);
  font-weight: 500;
}
.${i.label}.str-required::after {
  content: ' *';
  color: var(--str-color-error);
}
.${i.input} {
  width: 100%;
  min-height: 2.75em;
  padding: var(--str-space-2) var(--str-space-3);
  border: 1px solid var(--str-color-outline);
  border-radius: var(--str-radius-xs);
  background: var(--str-color-surface-container-lowest);
  color: var(--str-color-on-surface);
  font: inherit;
  font-size: var(--str-text-md);
  transition:
    border-color var(--str-motion-duration) var(--str-motion-easing),
    box-shadow var(--str-motion-duration) var(--str-motion-easing);
}
/* The browser's arrow sits against the border: one of ours, in the text color, inset like the text */
select.${i.input}:not([multiple]) {
  appearance: none;
  padding-inline-end: calc(var(--str-space-3) * 2 + 0.6em);
  background-image:
    linear-gradient(45deg, transparent 50%, currentColor 50%),
    linear-gradient(135deg, currentColor 50%, transparent 50%);
  background-position:
    calc(100% - var(--str-space-3) - 0.3em) 55%,
    calc(100% - var(--str-space-3)) 55%;
  background-size: 0.3em 0.3em;
  background-repeat: no-repeat;
}
textarea.${i.input} {
  min-height: 6em;
  resize: vertical;
  line-height: var(--str-line-height);
}
.${i.input}::placeholder {
  color: var(--str-color-on-surface-variant);
  opacity: 0.8;
}
.${i.input}:hover:not(:disabled):not(:focus) {
  border-color: var(--str-color-on-surface);
}
.${i.input}:focus {
  outline: none;
  border-color: var(--str-color-primary);
  box-shadow: inset 0 0 0 1px var(--str-color-primary);
}
.${i.input}:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.${i.input}[aria-invalid='true'],
.${i.input}.str-invalid {
  border-color: var(--str-color-error);
}
.${i.hint} {
  color: var(--str-color-on-surface-variant);
  font-size: var(--str-text-sm);
}
.${i.fieldError} {
  color: var(--str-color-error);
  font-size: var(--str-text-sm);
}
.${i.checkbox} {
  display: inline-flex;
  align-items: center;
  gap: var(--str-space-2);
  color: var(--str-color-on-surface);
  font-size: var(--str-text-md);
  cursor: pointer;
}
.${i.checkbox} input {
  width: 1.15em;
  height: 1.15em;
  margin: 0;
  accent-color: var(--str-color-primary);
}

.${i.chip} {
  display: inline-flex;
  align-items: center;
  gap: var(--str-space-1);
  min-height: 2em;
  padding: 0 var(--str-space-3);
  border: 1px solid var(--str-color-outline-variant);
  border-radius: var(--str-radius-sm);
  background: transparent;
  color: var(--str-color-on-surface-variant);
  font: inherit;
  font-size: var(--str-text-sm);
  font-weight: 500;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
}
button.${i.chip},
a.${i.chip} {
  cursor: pointer;
}
button.${i.chip}:hover,
a.${i.chip}:hover {
  background: color-mix(in srgb, currentColor 8%, transparent);
}
.${i.chip}:focus-visible {
  outline: none;
  box-shadow: var(--str-focus-ring);
}
.${i.chip}.str-selected,
.${i.chip}[aria-pressed='true'] {
  background: var(--str-color-secondary-container);
  border-color: transparent;
  color: var(--str-color-on-secondary-container);
}
.${i.badge} {
  display: inline-flex;
  align-items: center;
  gap: var(--str-space-1);
  padding: 0.1em 0.6em;
  border: 1px solid var(--str-color-outline-variant);
  border-radius: var(--str-radius-full);
  background: var(--str-color-surface-container-high);
  color: var(--str-color-on-surface-variant);
  font-size: var(--str-text-xs);
  font-weight: 500;
  line-height: 1.5;
  white-space: nowrap;
}
${Dt(`.${i.badge}`)}

${It()}
${Bt()}
.${i.list} {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
.${i.listItem} {
  display: flex;
  align-items: center;
  gap: var(--str-space-3);
  min-height: 3em;
  padding: var(--str-space-2) var(--str-space-4);
  color: var(--str-color-on-surface);
  text-align: start;
}
.${i.listItem} + .${i.listItem} {
  border-top: 1px solid var(--str-color-outline-variant);
}
button.${i.listItem} {
  width: 100%;
  border: 0;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
button.${i.listItem}:hover,
.${i.listItem}.str-active {
  background: color-mix(in srgb, var(--str-color-on-surface) 8%, transparent);
}
.${i.divider} {
  height: 0;
  margin: var(--str-space-2) 0;
  border: 0;
  border-top: 1px solid var(--str-color-outline-variant);
}

${Lt()}
.${i.menu} {
  display: flex;
  flex-direction: column;
  min-width: 12rem;
  padding: var(--str-space-2) 0;
  border-radius: var(--str-radius-xs);
  background: var(--str-color-surface-container);
  color: var(--str-color-on-surface);
  box-shadow: var(--str-elevation-2);
}
.${i.menuItem} {
  display: flex;
  align-items: center;
  gap: var(--str-space-3);
  min-height: 2.75em;
  padding: 0 var(--str-space-4);
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: var(--str-text-md);
  text-align: start;
  text-decoration: none;
  cursor: pointer;
}
.${i.menuItem}:hover,
.${i.menuItem}:focus-visible {
  outline: none;
  background: color-mix(in srgb, var(--str-color-on-surface) 8%, transparent);
}
.${i.menuItem}.str-danger {
  color: var(--str-color-error);
}
.${i.segmented} {
  display: inline-flex;
  align-self: flex-start;
  width: fit-content;
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  border: 1px solid var(--str-color-outline);
  border-radius: var(--str-radius-full);
  overflow: hidden;
}
.${i.segment} {
  min-height: 2.25em;
  padding: 0 var(--str-space-4);
  border: 0;
  background: transparent;
  color: var(--str-color-on-surface);
  font: inherit;
  font-size: var(--str-text-sm);
  font-weight: 500;
  cursor: pointer;
}
.${i.segment} + .${i.segment} {
  border-left: 1px solid var(--str-color-outline);
}
.${i.segment}:hover {
  background: color-mix(in srgb, var(--str-color-on-surface) 8%, transparent);
}
.${i.segment}[aria-pressed='true'],
.${i.segment}[aria-selected='true'],
.${i.segment}.str-selected {
  background: var(--str-color-secondary-container);
  color: var(--str-color-on-secondary-container);
}
.${i.tabs} {
  display: flex;
  gap: var(--str-space-1);
  border-bottom: 1px solid var(--str-color-outline-variant);
  overflow-x: auto;
}
.${i.tab} {
  padding: var(--str-space-3) var(--str-space-4);
  border: 0;
  border-bottom: 3px solid transparent;
  background: transparent;
  color: var(--str-color-on-surface-variant);
  font: inherit;
  font-size: var(--str-text-md);
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}
.${i.tab}[aria-selected='true'],
.${i.tab}.str-selected {
  border-bottom-color: var(--str-color-primary);
  color: var(--str-color-primary);
}

.${i.message} {
  padding: var(--str-space-3) var(--str-space-4);
  border: 1px solid var(--str-color-outline-variant);
  border-radius: var(--str-radius-sm);
  background: var(--str-color-surface-container);
  color: var(--str-color-on-surface);
  font-size: var(--str-text-md);
  overflow-wrap: anywhere;
}
${Dt(`.${i.message}`)}
.${i.empty},
.${i.loading} {
  padding: var(--str-space-8) var(--str-space-4);
  color: var(--str-color-on-surface-variant);
  text-align: center;
}
.${i.progress} {
  width: 100%;
  height: 4px;
  border: 0;
  border-radius: var(--str-radius-full);
  background: var(--str-color-secondary-container);
  accent-color: var(--str-color-primary);
  overflow: hidden;
  appearance: none;
}
.${i.progress}::-webkit-progress-bar {
  background: var(--str-color-secondary-container);
}
.${i.progress}::-webkit-progress-value {
  background: var(--str-color-primary);
}
.${i.progress}::-moz-progress-bar {
  background: var(--str-color-primary);
}
.${i.avatar} {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 2.5em;
  height: 2.5em;
  border-radius: var(--str-radius-full);
  background: var(--str-color-primary-container);
  color: var(--str-color-on-primary-container);
  font-weight: 500;
  object-fit: cover;
  overflow: hidden;
}
.${i.toolbar} {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--str-space-2);
}
.${i.spacer} {
  flex: 1;
}
@media (prefers-reduced-motion: reduce) {
  .${i.button}, .${i.iconButton}, .${i.input} {
    transition: none;
  }
}
`,Oe=()=>Ze.trim(),Vt=()=>`@layer ${Te} {
${Oe()}
}
`;var Wt=["primary","on-primary","secondary","on-secondary","tertiary","on-tertiary","error","on-error","success","on-success","warning","on-warning","info","on-info","rating","surface","on-surface","on-surface-variant","surface-container-lowest","surface-container-low","surface-container","surface-container-high","surface-container-highest","outline","outline-variant","inverse-surface","inverse-on-surface","scrim","on-scrim","shadow"],Ft=["primary","secondary","tertiary","error","success","warning","info"],Kt={light:{primary:"#4f46e5","on-primary":"#ffffff",secondary:"#5c5d72","on-secondary":"#ffffff",tertiary:"#7c3aed","on-tertiary":"#ffffff",error:"#ba1a1a","on-error":"#ffffff",success:"#146c2e","on-success":"#ffffff",warning:"#8a5100","on-warning":"#ffffff",info:"#0b57d0","on-info":"#ffffff",rating:"#e8a200",surface:"#fcfcff","on-surface":"#1b1b21","on-surface-variant":"#46464f","surface-container-lowest":"#ffffff","surface-container-low":"#f6f5fa","surface-container":"#f0eff4","surface-container-high":"#eae9ef","surface-container-highest":"#e4e3e9",outline:"#777680","outline-variant":"#c7c5d0","inverse-surface":"#303036","inverse-on-surface":"#f3f0f7",scrim:"#000000","on-scrim":"#ffffff",shadow:"#000000"},dark:{primary:"#c3c0ff","on-primary":"#1e1a6d",secondary:"#c4c4dd","on-secondary":"#2d2f42",tertiary:"#d2bbff","on-tertiary":"#3b1a75",error:"#ffb4ab","on-error":"#690005",success:"#7fdc8f","on-success":"#003913",warning:"#ffb95c","on-warning":"#472a00",info:"#a8c7fa","on-info":"#062e6f",rating:"#ffc94a",surface:"#131318","on-surface":"#e4e1e9","on-surface-variant":"#c7c5d0","surface-container-lowest":"#0e0e13","surface-container-low":"#1b1b21","surface-container":"#1f1f25","surface-container-high":"#2a292f","surface-container-highest":"#35343a",outline:"#918f9a","outline-variant":"#46464f","inverse-surface":"#e4e1e9","inverse-on-surface":"#303036",scrim:"#000000","on-scrim":"#ffffff",shadow:"#000000"}},ft={light:{container:14,onContainer:72},dark:{container:26,onContainer:62}},Jt={light:{1:"0 1px 2px rgb(0 0 0 / 0.18), 0 1px 3px 1px rgb(0 0 0 / 0.08)",2:"0 1px 2px rgb(0 0 0 / 0.18), 0 2px 6px 2px rgb(0 0 0 / 0.1)",3:"0 4px 8px 3px rgb(0 0 0 / 0.1), 0 1px 3px rgb(0 0 0 / 0.18)"},dark:{1:"0 1px 2px rgb(0 0 0 / 0.5), 0 1px 3px 1px rgb(0 0 0 / 0.3)",2:"0 1px 2px rgb(0 0 0 / 0.5), 0 2px 6px 2px rgb(0 0 0 / 0.3)",3:"0 4px 8px 3px rgb(0 0 0 / 0.3), 0 1px 3px rgb(0 0 0 / 0.5)"}},Xt={"font-family":'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',"font-family-mono":"ui-monospace, SFMono-Regular, Menlo, Consolas, monospace","font-size":"14px","line-height":"1.5"},Gt=["xs","sm","md","lg","xl","2xl"],Yt={xs:.786,sm:.857,md:1,lg:1.143,xl:1.286,"2xl":1.714},te={radius:"8px",space:"4px"},ee=["xs","sm","md","lg"],re={xs:.5,sm:1,md:1.5,lg:2},oe={1:1,2:2,3:3,4:4,5:5,6:6,8:8},se={duration:"150ms",easing:"cubic-bezier(0.2, 0, 0, 1)"},m=(r,t)=>`--str-${r}-${t}`,Z=(r,t)=>`var(${m(r,t)})`;var Pe="str.tokens",mt=(r,t)=>`${r} {
${t.map(([e,o])=>`  ${e}: ${o};`).join(`
`)}
}`,ne=r=>[...Wt.map(t=>[m("color",t),Kt[r][t]]),...["1","2","3"].map(t=>[m("elevation",t),Jt[r][t]]),["--str-mix-container",`${ft[r].container}%`],["--str-mix-on-container",`${ft[r].onContainer}%`]],Re=[...Object.entries(Xt).map(([r,t])=>[`--str-${r}`,t]),...Object.entries(te).map(([r,t])=>[`--str-${r}`,t]),...Object.entries(se).map(([r,t])=>[m("motion",r),t])],vt=[...Ft.flatMap(r=>[[m("color",`${r}-container`),`color-mix(in srgb, ${Z("color",r)} var(--str-mix-container), ${Z("color","surface")})`],[m("color",`on-${r}-container`),`color-mix(in srgb, ${Z("color",r)} var(--str-mix-on-container), ${Z("color","on-surface")})`]]),["--str-focus-ring",`0 0 0 3px color-mix(in srgb, ${Z("color","primary")} 35%, transparent)`]],ie=[...Gt.map(r=>[`--str-text-${r}`,`calc(var(--str-font-size) * ${Yt[r]})`]),...ee.map(r=>[m("radius",r),`calc(var(--str-radius) * ${re[r]})`]),[m("radius","full"),"9999px"],...Object.entries(oe).map(([r,t])=>[m("space",r),`calc(var(--str-space) * ${t})`])],ze=()=>[mt(":root",[...ne("light"),...Re,...vt,...ie]),mt(".dark",[["color-scheme","dark"],...ne("dark"),...vt]),mt(".str-theme",[...vt,...ie])].join(`

`),ae=()=>`@layer ${Pe} {
${ze()}
}
`;var le=et`
  :host {
    color: var(--str-color-on-surface);
    font-family: var(--str-font-family);
    font-size: var(--str-text-md);
    line-height: var(--str-line-height);
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  [hidden] {
    display: none !important;
  }
`,de=B(Vt()),Ue=[le,de],ce=new WeakSet,gt=(r=globalThis.document)=>{if(!r||ce.has(r))return;ce.add(r);let t=ae(),e=r.defaultView;if(e&&"adoptedStyleSheets"in r&&"replaceSync"in e.CSSStyleSheet.prototype){let s=new e.CSSStyleSheet;s.replaceSync(t),r.adoptedStyleSheets=[s,...r.adoptedStyleSheets];return}let o=r.createElement("style");o.dataset.strTokens="",o.textContent=t,r.head.prepend(o)};var pe=new Map,Ne=r=>"adoptedStyleSheets"in r&&typeof CSSStyleSheet<"u"&&"replaceSync"in CSSStyleSheet.prototype,Qe=r=>{let t=pe.get(r);if(t)return t;let e=new CSSStyleSheet;return e.replaceSync(r),pe.set(r,e),e},he=(r,t)=>{let{root:e}=r;if(Ne(e)){let n=r.own??e.adoptedStyleSheets.filter(l=>!r.added.includes(l)),a=t.css.map(Qe);return!t.replace&&a.length===0&&r.added.length===0?{root:e,own:n,added:a}:(e.adoptedStyleSheets=[...t.replace?[]:n,...a],{root:e,own:n,added:a})}let o=r.own??[...e.querySelectorAll(":scope > style")].filter(n=>!r.added.includes(n));for(let n of r.added)n.remove();for(let n of o)n.disabled=t.replace;let s=t.css.map(n=>{let a=e.ownerDocument.createElement("style");return a.dataset.strOverride="",a.textContent=n,e.appendChild(a),a});return{root:e,own:o,added:s}};var bt=new Set,ue=!1,je=()=>{for(let r of bt)r._applyStyleOverrides()},$t=class extends y{createRenderRoot(){let t=super.createRenderRoot();return t instanceof ShadowRoot&&(this._rootStyles={root:t,own:void 0,added:[]},this._applyStyleOverrides()),t}connectedCallback(){gt(this.ownerDocument),super.connectedCallback(),bt.add(this),ue||(jt(je),ue=!0),this._applyStyleOverrides()}disconnectedCallback(){super.disconnectedCallback(),bt.delete(this)}_applyStyleOverrides(){this._rootStyles&&(this._rootStyles=he(this._rootStyles,Qt(this.localName)))}};var fe=r=>Zt`<svg class="str-icon" viewBox=${dt} aria-hidden="true" focusable="false">
    <path d=${Y[r]}></path>
  </svg>`,Ie=r=>Object.hasOwn(Y,r)?fe(r):r;function Le(r,t){for(let e=r;e;){if(e.hasAttribute(t))return!0;let o=e.getRootNode();e=e.parentElement??(o instanceof ShadowRoot?o.host:null)}return!1}export{et as a,Zt as b,Fe as c,Ke as d,A as e,h as f,Je as g,lr as h,zt as i,fr as j,br as k,Ce as l,Y as m,dt as n,Ir as o,fe as p,Ie as q,Le as r,Ee as s,Br as t,Dr as u,x as v,He as w,Wr as x,Vt as y,Ft as z,Kt as A,ft as B,Jt as C,Xt as D,Gt as E,Yt as F,te as G,ee as H,re as I,oe as J,ae as K,Ue as L,gt as M,$t as N};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=chunk-RAW67ZOH.js.map
