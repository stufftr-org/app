var Up=()=>{Ag(),qg()},Ag=()=>{Cg();let t=Mp("dispose","Symbol.dispose"),e=Mp("asyncDispose","Symbol.asyncDispose");typeof globalThis.DisposableStack!="function"&&Zr(globalThis,"DisposableStack",Lg(t)),typeof globalThis.AsyncDisposableStack!="function"&&Zr(globalThis,"AsyncDisposableStack",Rg(t,e))},Fp="An error was suppressed during disposal.",Xr=(t,e)=>`Cannot call ${t}.prototype.${e} on an already-disposed DisposableStack`,Zr=(t,e,r)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:!0,value:r})},Qp=(t,e,r)=>{Zr(t,e,Object.getOwnPropertyDescriptor(t,r)?.value)},eo=(t,e)=>{if(t)throw new ReferenceError(e)},$p=(t,e)=>new globalThis.SuppressedError(t,e,Fp),jp=t=>{if((typeof t!="object"||t===null)&&typeof t!="function")throw new TypeError("Disposable value must be an object or function.");return t},zc=(t,e)=>{let r=t[e];if(r!==void 0){if(typeof r!="function")throw new TypeError("Disposable method must be a function.");return r}},Mp=(t,e)=>{let r=globalThis.Symbol,o=Object.getOwnPropertyDescriptor(r,t)?.value,n=typeof o=="symbol"?o:void 0;if(n!=null)return n;let s=Symbol(e);return Object.defineProperty(r,t,{configurable:!1,enumerable:!1,writable:!1,value:s}),s},Cg=()=>{if(typeof globalThis.SuppressedError=="function")return;class t extends Error{error;suppressed;constructor(r,o,n){super(n??Fp),this.name="SuppressedError",this.error=r,this.suppressed=o}}Zr(globalThis,"SuppressedError",t)},Lg=t=>{class e{#e=!1;#t=[];get disposed(){return this.#e}use(o){if(eo(this.#e,Xr("DisposableStack","use")),o==null)return o;let n=jp(o),s=zc(n,t);if(s==null)throw new TypeError("Resource does not implement Symbol.dispose.");return this.#t.push({dispose:()=>{s.call(n)}}),o}adopt(o,n){if(eo(this.#e,Xr("DisposableStack","adopt")),typeof n!="function")throw new TypeError("onDispose must be a function.");return this.#t.push({dispose:()=>{n(o)}}),o}defer(o){if(eo(this.#e,Xr("DisposableStack","defer")),typeof o!="function")throw new TypeError("onDispose must be a function.");this.#t.push({dispose:()=>{o()}})}move(){eo(this.#e,Xr("DisposableStack","move"));let o=new e;return o.#t=this.#t,this.#t=[],this.#e=!0,o}dispose(){if(this.#e)return;this.#e=!0;let o=this.#t;this.#t=[];let n,s=!1;for(let i=o.length-1;i>=0;i--)try{o[i].dispose()}catch(c){n=s?$p(c,n):c,s=!0}if(s)throw n}}return Qp(e.prototype,t,"dispose"),Object.defineProperty(e.prototype,Symbol.toStringTag,{configurable:!0,enumerable:!1,writable:!1,value:"DisposableStack"}),e},Rg=(t,e)=>{class r{#e=!1;#t=[];get disposed(){return this.#e}use(n){if(eo(this.#e,Xr("AsyncDisposableStack","use")),n==null)return n;let s=jp(n),i=zc(s,e);if(i!=null)return this.#t.push({dispose:async()=>{await i.call(s)}}),n;let c=zc(s,t);if(c!=null)return this.#t.push({dispose:()=>Promise.resolve().then(()=>{c.call(s)})}),n;throw new TypeError("Resource does not implement Symbol.asyncDispose or Symbol.dispose.")}adopt(n,s){if(eo(this.#e,Xr("AsyncDisposableStack","adopt")),typeof s!="function")throw new TypeError("onDisposeAsync must be a function.");return this.#t.push({dispose:()=>Promise.resolve().then(()=>s(n))}),n}defer(n){if(eo(this.#e,Xr("AsyncDisposableStack","defer")),typeof n!="function")throw new TypeError("onDisposeAsync must be a function.");this.#t.push({dispose:()=>Promise.resolve().then(()=>n())})}move(){eo(this.#e,Xr("AsyncDisposableStack","move"));let n=new r;return n.#t=this.#t,this.#t=[],this.#e=!0,n}async disposeAsync(){if(this.#e)return;this.#e=!0;let n=this.#t;this.#t=[];let s,i=!1;for(let c=n.length-1;c>=0;c--)try{await n[c].dispose()}catch(l){s=i?$p(l,s):l,i=!0}if(i)throw s}}return Qp(r.prototype,e,"disposeAsync"),Object.defineProperty(r.prototype,Symbol.toStringTag,{configurable:!0,enumerable:!1,writable:!1,value:"AsyncDisposableStack"}),r},qg=()=>{let t=function(r,o){return this.has(r)||this.set(r,o),this.get(r)},e=function(r,o){return this.has(r)||this.set(r,o(r)),this.get(r)};typeof Map.prototype.getOrInsert!="function"&&Zr(Map.prototype,"getOrInsert",t),typeof Map.prototype.getOrInsertComputed!="function"&&Zr(Map.prototype,"getOrInsertComputed",e),typeof WeakMap.prototype.getOrInsert!="function"&&Zr(WeakMap.prototype,"getOrInsert",t),typeof WeakMap.prototype.getOrInsertComputed!="function"&&Zr(WeakMap.prototype,"getOrInsertComputed",e)};var Vc=Object.freeze(Object.create(null)),yr=t=>{if(t===null||typeof t!="object")return!1;let e=Object.getPrototypeOf(t);return e===null||e===Vc?!0:e===Object.prototype?"hasOwnProperty"in e&&"isPrototypeOf"in e:Object.getPrototypeOf(e)===null&&(Object.hasOwn(e,"hasOwnProperty")&&Object.hasOwn(e,"isPrototypeOf")||Object.isFrozen(e)&&Reflect.ownKeys(e).length===0)},zp=t=>typeof t=="function";var vo=t=>Object.entries(t);var wi=(t,e)=>{let r=Object.create(null);for(let o in t)r[o]=e(t[o],o);return r};function $e(t){let e=Object.create(null);return t===void 0?e:Object.assign(e,t)}var Ni=(t,e)=>Object.hasOwn(t,e)?t[e]:void 0;var Kc=(t,e)=>Object.is(t,e),Vp=(t,e)=>t===e||Object.is(t,e),ds=Kc,Ei=Kc;var Kp=t=>(e,r)=>{if(e===r)return!0;if(e.length!==r.length)return!1;for(let o=0;o<e.length;o++)if(!t(e[o],r[o]))return!1;return!0},Hp=Kp(Kc),Hc=Kp(Ei),Wr=Hc,Si=t=>(e,r)=>{if(e===r)return!0;for(let o in t)if(!t[o](e[o],r[o]))return!1;return!0};var ee=(t,e,r={})=>{if(t)return;let o=Object.hasOwn(r,"actual")?r.actual:t,n=Object.hasOwn(r,"expected")?r.expected:!0,s=r.operator??"==",i=r.stackStartFn??ee;if(Gp!==void 0){let l=new Gp.AssertionError({message:e,actual:o,expected:n,operator:r.diff==="full"?"deepStrictEqual":s,diff:r.diff,stackStartFn:i});throw r.diff==="full"&&(l.operator=s),r.cause!==void 0&&Object.defineProperty(l,"cause",{configurable:!0,value:r.cause,writable:!0}),l}let c=Object.assign(new Error(e,r.cause===void 0?void 0:{cause:r.cause}),{name:"AssertionError",code:"ERR_ASSERTION",actual:o,expected:n,generatedMessage:!1,operator:s});throw Error.captureStackTrace?.(c,i),c},Gp=globalThis.process?.getBuiltinModule?.("node:assert/strict");var Te=(t,e="Expected value to be non-nullable.")=>{ee(t!=null,e,{actual:t,expected:null,operator:"!=",stackStartFn:Te})};var Ao=(t,e="Expected a non-empty readonly array.")=>{ee(t.length>0,e,{actual:t.length,expected:0,operator:">",stackStartFn:Ao})},Co=t=>{ee(!t.disposed,"Cannot use a disposed object.",{actual:t.disposed,expected:!1,operator:"==",stackStartFn:Co})};var Lo=t=>{throw new Error(`exhaustiveCheck unhandled case: ${JSON.stringify(t)}`)},jt=t=>t;function Nt(t,e=null){let r=t,o=e?.move()??new DisposableStack;for(let[n,s]of Object.entries(t))zp(s)&&(r[n]=(...i)=>(Co(o),s(...i)));return o instanceof AsyncDisposableStack?t[Symbol.asyncDispose]=()=>o.disposeAsync():t[Symbol.dispose]=()=>o.dispose(),t}var Dg=t=>()=>t;var Wg=Dg(void 0),Et=Wg;var Bg=[],zt=t=>new Array(t);function yt(t){return t.length>0}var Gc=(t,e)=>[...t,e];function to(t,e){return t.map(e)}function nn(t){if(t.length===0)return Bg;let e=Math.min(...to(t,o=>o.length)),r=zt(e);for(let o=0;o<e;o++)r[o]=to(t,n=>n[o]);return r}var ro=t=>t[0];function Jc(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var Ti=t=>t?`"${t}" `:"";function _i(t,e=""){if(typeof t!="boolean")throw new TypeError(Ti(e)+"expected boolean, got type="+typeof t);return t}function Ro(t,e=""){if(typeof t!="number")throw new TypeError(Ti(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(Ti(e)+"expected integer >= 0, got "+t);return t}function je(t,e,r=""){if(Jc(t)&&(e===void 0||t.length===e))return t;e!==void 0&&Ro(e,"length");let o=Jc(t),n=e!==void 0?` of length ${e}`:"",s=o?`length=${t.length}`:`type=${typeof t}`,i=Ti(r)+"expected Uint8Array"+n+", got "+s;throw o?new RangeError(i):new TypeError(i)}var Jp=(t,e)=>{if(t===null||typeof t!="object"||Array.isArray(t))throw new TypeError(e==="object"?"expected valid options object":`"${e}" expected object, got type=${typeof t}`)};function Yc(t,e=!0){if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Xp(t,e){je(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function xr(t){return new Uint32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4))}function Ct(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function Pg(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var Vt=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Mg(t){return t<<24&4278190080|t<<8&16711680|t>>>8&65280|t>>>24&255}function Ug(t){for(let e=0;e<t.length;e++)t[e]=Mg(t[e]);return t}var Lt=Vt?t=>t:Ug,Zp=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Fg=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function ed(t){if(je(t),Zp)return t.toHex();let e="";for(let r=0;r<t.length;r++)e+=Fg[t[r]];return e}function Yp(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t>=97&&t<=102?t-87:void 0}function td(t){if(typeof t!="string")throw new TypeError("hex string expected, got "+typeof t);if(Zp)try{return Uint8Array.fromHex(t)}catch(n){throw n instanceof SyntaxError?new RangeError(n.message):n}let e=t.length,r=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);let o=new Uint8Array(r);for(let n=0,s=0;n<r;n++,s+=2){let i=Yp(t.charCodeAt(s)),c=Yp(t.charCodeAt(s+1));if(i===void 0||c===void 0){let l=t[s]+t[s+1];throw new RangeError('hex string expected, got non-hex character "'+l+'" at index '+s)}o[n]=i*16+c}return o}function rd(t){if(typeof t!="string")throw new TypeError("string expected");return new Uint8Array(new TextEncoder().encode(t))}function od(t){return new TextDecoder().decode(t)}function Qg(t,e){return!t.byteLength||!e.byteLength?!1:t.buffer===e.buffer&&t.byteOffset<e.byteOffset+e.byteLength&&e.byteOffset<t.byteOffset+t.byteLength}function nd(t,e){if(Qg(t,e)&&t.byteOffset<e.byteOffset)throw new Error("complex overlap of input and output is not supported")}function sd(t,e){return Jp(t,"defaults"),Jp(e,"opts"),Object.assign(t,e)}function id(t,e){if(t=je(t),e=je(e),t.length!==e.length)return!1;let r=0;for(let o=0;o<t.length;o++)r|=t[o]^e[o];return r===0}function ad(t,e,r){let o=e,n=r||(()=>[]),s=(c,l)=>o(l,...n(c)).update(c).digest(),i=o(new Uint8Array(t),...n(new Uint8Array(0)));return s.outputLen=i.outputLen,s.blockLen=i.blockLen,s.create=(c,...l)=>o(c,...l),s}var cd=(t,e)=>{function r(o,...n){if(je(o,void 0,"key"),t.nonceLength!==void 0){let m=n[0];je(m,t.varSizeNonce?void 0:t.nonceLength,"nonce")}let s=t.tagLength,i=t.nonceLength!==void 0?1:0;if(!t.withAAD){for(let m=i;m<n.length;m++)if(Jc(n[m]))throw new Error("AAD not supported")}t.withAAD&&n[i]!==void 0&&je(n[i],void 0,"AAD");let c=e(o,...n),l=(m,d)=>{if(d!==void 0){if(m!==2)throw new Error("cipher output not supported");je(d,void 0,"output")}},u=!1;return{encrypt(m,d){if(u)throw new Error("cannot encrypt() twice with same key + nonce");return u=!0,je(m,void 0,"data"),l(c.encrypt.length,d),c.encrypt(m,d)},decrypt(m,d){if(je(m,void 0,"data"),s&&m.length<s)throw new Error('"ciphertext" expected length >= tagLength='+s);return l(c.decrypt.length,d),c.decrypt(m,d)}}}return Object.assign(r,t),r};function fs(t,e,r=!0){if(e===void 0)return new Uint8Array(t);if(je(e,t,"output"),r&&!ms(e))throw new Error("invalid output, must be aligned");return e}function ld(t,e,r){Ro(t),Ro(e),_i(r);let o=new Uint8Array(16),n=Pg(o);return n.setBigUint64(0,BigInt(e),r),n.setBigUint64(8,BigInt(t),r),o}function ms(t){return t.byteOffset%4===0}function sn(t){return Uint8Array.from(je(t))}function I(t){return t===void 0?$g:{ok:!0,value:t}}var $g={ok:!0,value:void 0},v=t=>({ok:!1,error:t});var oo=t=>{if(t.ok)return t.value;throw new Error("getOrThrow",{cause:t.error})},ud=t=>t.ok?t.value:null,ki=t=>t.value;function ie(t,e){try{return I(t())}catch(r){return v(e?e(r):r)}}async function Zt(t,e){try{return I(await t())}catch(r){return v(e?e(r):r)}}var Ii=BigInt(4294967295),pd=BigInt(32);function jg(t,e=!1){return e?{h:Number(t&Ii),l:Number(t>>pd&Ii)}:{h:Number(t>>pd&Ii)|0,l:Number(t&Ii)|0}}function dd(t,e=!1){let r=t.length,o=new Uint32Array(r),n=new Uint32Array(r);for(let s=0;s<r;s++){let{h:i,l:c}=jg(t[s],e);[o[s],n[s]]=[i,c]}return[o,n]}var zg=t=>t/2**32|0,Vg=t=>t>>>0;function fd(t,e,r,o){let n=zg(r),s=Vg(r);t.setUint32(e,o?s:n,o),t.setUint32(e+4,o?n:s,o)}var Xc=(t,e,r)=>t>>>r,Zc=(t,e,r)=>t<<32-r|e>>>r,qo=(t,e,r)=>t>>>r|e<<32-r,Do=(t,e,r)=>t<<32-r|e>>>r,hs=(t,e,r)=>t<<64-r|e>>>r-32,ys=(t,e,r)=>t>>>r-32|e<<64-r;function gr(t,e,r,o){let n=(e>>>0)+(o>>>0);return{h:t+r+(n/2**32|0)|0,l:n|0}}var md=(t,e,r)=>(t>>>0)+(e>>>0)+(r>>>0),hd=(t,e,r,o)=>e+r+o+(t/2**32|0)|0,yd=(t,e,r,o)=>(t>>>0)+(e>>>0)+(r>>>0)+(o>>>0),xd=(t,e,r,o,n)=>e+r+o+n+(t/2**32|0)|0,gd=(t,e,r,o,n)=>(t>>>0)+(e>>>0)+(r>>>0)+(o>>>0)+(n>>>0),bd=(t,e,r,o,n,s)=>e+r+o+n+s+(t/2**32|0)|0;function wd(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var el=t=>t?`"${t}" `:"";function xs(t,e=""){if(typeof t!="number")throw new TypeError(el(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(el(e)+"expected integer >= 0, got "+t);return t}function Wo(t,e,r=""){if(wd(t)&&(e===void 0||t.length===e))return t;e!==void 0&&xs(e,"length");let o=wd(t),n=e!==void 0?` of length ${e}`:"",s=o?`length=${t.length}`:`type=${typeof t}`,i=el(r)+"expected Uint8Array"+n+", got "+s;throw o?new RangeError(i):new TypeError(i)}function Ed(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(xs(t.outputLen),xs(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var Hg=(t,e)=>{if(t===null||typeof t!="object"||Array.isArray(t))throw new TypeError((e==="object"?"":`"${e}" `)+"expected object, got type="+typeof t)},Nd=(t,e)=>{Hg(t,e);let r=Object.getPrototypeOf(t);if(r!==Object.prototype&&r!==null)throw new TypeError(`"${e}" expected plain object`);if(Object.hasOwn(t,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function an(t,e=!0){if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function Oi(t,e){Wo(t,void 0,"output");let r=e.outputLen;if(!(t.length>=r))throw new RangeError('"output" expected length >= '+r)}function no(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function vi(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function er(t,e){return t<<32-e|t>>>e}function tl(t){if(typeof t!="string")throw new TypeError("string expected");let e=new TextEncoder().encode(t);try{return new Uint8Array(e)}finally{no(e)}}function Gg(t,e,r="opts"){return Nd(t,"defaults"),e!==void 0&&Nd(e,r),Object.assign(Object.create(null),t,e)}function rl(t,e={}){if(typeof t!="function")throw new TypeError('"hashCons" expected function, got type='+typeof t);e=Gg({},e,"info");let r=(n,s)=>t(s).update(n).digest(),o=t(void 0);return r.outputLen=o.outputLen,r.blockLen=o.blockLen,r.canXOF=o.canXOF,r.create=n=>t(n),Object.assign(r,e),Object.freeze(r)}function ol(t=32){xs(t,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(t>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${t}`);return e.getRandomValues(new Uint8Array(t))}var nl=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});function Sd(t,e,r){return t&e^~t&r}function Td(t,e,r){return t&e^t&r^e&r}var gs=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,r,o,n){this.blockLen=e,this.outputLen=r,this.padOffset=o,this.isLE=n,this.buffer=new Uint8Array(e),this.view=vi(this.buffer)}update(e){an(this),Wo(e);let{view:r,buffer:o,blockLen:n}=this,s=e.length,i=!1;for(let c=0;c<s;){let l=Math.min(n-this.pos,s-c);if(l===n){let u=vi(e);for(;n<=s-c;c+=n)this.process(u,c);i=!0;continue}o.set(c===0&&l===s?e:e.subarray(c,c+l),this.pos),this.pos+=l,c+=l,this.pos===n&&(this.process(r,0),this.pos=0,i=!0)}return this.length+=e.length,i&&this.roundClean(),this}digestInto(e){an(this),Oi(e,this),this.finished=!0;let{buffer:r,view:o,blockLen:n,isLE:s}=this,{pos:i}=this;r[i++]=128,r.fill(0,i),this.padOffset>n-i&&(this.process(o,0),r.fill(0)),fd(o,n-8,this.length*8,s),this.process(o,0),this.roundClean();let c=e===r?o:vi(e),l=this.outputLen,u=l/4,f=this.get();if(l%4||u>f.length)throw new Error("invalid outputLen");for(let m=0;m<u;m++)c.setUint32(4*m,f[m],s)}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let o=e.slice(0,r);return this.destroy(),o}_cloneIntoMeta(e){let{buffer:r,length:o,finished:n,destroyed:s,pos:i}=this;return e.destroyed=s,e.finished=n,e.length=o,e.pos=i,i&&e.buffer.set(r),e}clone(){return this._cloneInto()}},_d=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var kd=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var Jg=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),so=new Uint32Array(64),sl=class extends gs{A=0;B=0;C=0;D=0;E=0;F=0;G=0;H=0;constructor(e,r){super(64,e,8,!1),this.A=r[0]|0,this.B=r[1]|0,this.C=r[2]|0,this.D=r[3]|0,this.E=r[4]|0,this.F=r[5]|0,this.G=r[6]|0,this.H=r[7]|0}get(){let{A:e,B:r,C:o,D:n,E:s,F:i,G:c,H:l}=this;return[e,r,o,n,s,i,c,l]}set(e,r,o,n,s,i,c,l){this.A=e|0,this.B=r|0,this.C=o|0,this.D=n|0,this.E=s|0,this.F=i|0,this.G=c|0,this.H=l|0}_cloneInto(e){return(e||=new this.constructor).set(...this.get()),this._cloneIntoMeta(e)}process(e,r){for(let m=0;m<16;m++,r+=4)so[m]=e.getUint32(r,!1);for(let m=16;m<64;m++){let d=so[m-15],p=so[m-2],h=er(d,7)^er(d,18)^d>>>3,w=er(p,17)^er(p,19)^p>>>10;so[m]=w+so[m-7]+h+so[m-16]|0}let{A:o,B:n,C:s,D:i,E:c,F:l,G:u,H:f}=this;for(let m=0;m<64;m++){let d=er(c,6)^er(c,11)^er(c,25),p=f+d+Sd(c,l,u)+Jg[m]+so[m]|0,w=(er(o,2)^er(o,13)^er(o,22))+Td(o,n,s)|0;f=u,u=l,l=c,c=i+p|0,i=s,s=n,n=o,o=p+w|0}o=o+this.A|0,n=n+this.B|0,s=s+this.C|0,i=i+this.D|0,c=c+this.E|0,l=l+this.F|0,u=u+this.G|0,f=f+this.H|0,this.set(o,n,s,i,c,l,u,f)}roundClean(){no(so)}destroy(){this.destroyed=!0,this.set(0,0,0,0,0,0,0,0),no(this.buffer)}},il=class extends sl{constructor(){super(32,_d)}};var Id=dd(["0x428a2f98d728ae22","0x7137449123ef65cd","0xb5c0fbcfec4d3b2f","0xe9b5dba58189dbbc","0x3956c25bf348b538","0x59f111f1b605d019","0x923f82a4af194f9b","0xab1c5ed5da6d8118","0xd807aa98a3030242","0x12835b0145706fbe","0x243185be4ee4b28c","0x550c7dc3d5ffb4e2","0x72be5d74f27b896f","0x80deb1fe3b1696b1","0x9bdc06a725c71235","0xc19bf174cf692694","0xe49b69c19ef14ad2","0xefbe4786384f25e3","0x0fc19dc68b8cd5b5","0x240ca1cc77ac9c65","0x2de92c6f592b0275","0x4a7484aa6ea6e483","0x5cb0a9dcbd41fbd4","0x76f988da831153b5","0x983e5152ee66dfab","0xa831c66d2db43210","0xb00327c898fb213f","0xbf597fc7beef0ee4","0xc6e00bf33da88fc2","0xd5a79147930aa725","0x06ca6351e003826f","0x142929670a0e6e70","0x27b70a8546d22ffc","0x2e1b21385c26c926","0x4d2c6dfc5ac42aed","0x53380d139d95b3df","0x650a73548baf63de","0x766a0abb3c77b2a8","0x81c2c92e47edaee6","0x92722c851482353b","0xa2bfe8a14cf10364","0xa81a664bbc423001","0xc24b8b70d0f89791","0xc76c51a30654be30","0xd192e819d6ef5218","0xd69906245565a910","0xf40e35855771202a","0x106aa07032bbd1b8","0x19a4c116b8d2d0c8","0x1e376c085141ab53","0x2748774cdf8eeb99","0x34b0bcb5e19b48a8","0x391c0cb3c5c95a63","0x4ed8aa4ae3418acb","0x5b9cca4f7763e373","0x682e6ff3d6b2b8a3","0x748f82ee5defb2fc","0x78a5636f43172f60","0x84c87814a1f0ab72","0x8cc702081a6439ec","0x90befffa23631e28","0xa4506cebde82bde9","0xbef9a3f7b2c67915","0xc67178f2e372532b","0xca273eceea26619c","0xd186b8c721c0c207","0xeada7dd6cde0eb1e","0xf57d4f7fee6ed178","0x06f067aa72176fba","0x0a637dc5a2c898a6","0x113f9804bef90dae","0x1b710b35131c471b","0x28db77f523047d84","0x32caab7b40c72493","0x3c9ebe0a15c9bebc","0x431d67c49c100d4c","0x4cc5d4becb3e42b6","0x597f299cfc657e2a","0x5fcb6fab3ad6faec","0x6c44198c4a475817"].map(t=>BigInt(t))),Yg=Id[0],Xg=Id[1],io=new Uint32Array(80),ao=new Uint32Array(80),al=class extends gs{Ah=0;Al=0;Bh=0;Bl=0;Ch=0;Cl=0;Dh=0;Dl=0;Eh=0;El=0;Fh=0;Fl=0;Gh=0;Gl=0;Hh=0;Hl=0;constructor(e,r){super(128,e,16,!1),this.Ah=r[0]|0,this.Al=r[1]|0,this.Bh=r[2]|0,this.Bl=r[3]|0,this.Ch=r[4]|0,this.Cl=r[5]|0,this.Dh=r[6]|0,this.Dl=r[7]|0,this.Eh=r[8]|0,this.El=r[9]|0,this.Fh=r[10]|0,this.Fl=r[11]|0,this.Gh=r[12]|0,this.Gl=r[13]|0,this.Hh=r[14]|0,this.Hl=r[15]|0}get(){let{Ah:e,Al:r,Bh:o,Bl:n,Ch:s,Cl:i,Dh:c,Dl:l,Eh:u,El:f,Fh:m,Fl:d,Gh:p,Gl:h,Hh:w,Hl:N}=this;return[e,r,o,n,s,i,c,l,u,f,m,d,p,h,w,N]}set(e,r,o,n,s,i,c,l,u,f,m,d,p,h,w,N){this.Ah=e|0,this.Al=r|0,this.Bh=o|0,this.Bl=n|0,this.Ch=s|0,this.Cl=i|0,this.Dh=c|0,this.Dl=l|0,this.Eh=u|0,this.El=f|0,this.Fh=m|0,this.Fl=d|0,this.Gh=p|0,this.Gl=h|0,this.Hh=w|0,this.Hl=N|0}_cloneInto(e){return(e||=new this.constructor).set(...this.get()),this._cloneIntoMeta(e)}process(e,r){for(let q=0;q<16;q++,r+=4)io[q]=e.getUint32(r),ao[q]=e.getUint32(r+=4);for(let q=16;q<80;q++){let g=io[q-15]|0,L=ao[q-15]|0,W=qo(g,L,1)^qo(g,L,8)^Xc(g,L,7),R=Do(g,L,1)^Do(g,L,8)^Zc(g,L,7),E=io[q-2]|0,b=ao[q-2]|0,B=qo(E,b,19)^hs(E,b,61)^Xc(E,b,6),y=Do(E,b,19)^ys(E,b,61)^Zc(E,b,6),x=yd(R,y,ao[q-7],ao[q-16]),_=xd(x,W,B,io[q-7],io[q-16]);io[q]=_|0,ao[q]=x|0}let{Ah:o,Al:n,Bh:s,Bl:i,Ch:c,Cl:l,Dh:u,Dl:f,Eh:m,El:d,Fh:p,Fl:h,Gh:w,Gl:N,Hh:O,Hl:C}=this;for(let q=0;q<80;q++){let g=qo(m,d,14)^qo(m,d,18)^hs(m,d,41),L=Do(m,d,14)^Do(m,d,18)^ys(m,d,41),W=m&p^~m&w,R=d&h^~d&N,E=gd(C,L,R,Xg[q],ao[q]),b=bd(E,O,g,W,Yg[q],io[q]),B=E|0,y=qo(o,n,28)^hs(o,n,34)^hs(o,n,39),x=Do(o,n,28)^ys(o,n,34)^ys(o,n,39),_=o&s^o&c^s&c,A=n&i^n&l^i&l;O=w|0,C=N|0,w=p|0,N=h|0,p=m|0,h=d|0,{h:m,l:d}=gr(u|0,f|0,b|0,B|0),u=c|0,f=l|0,c=s|0,l=i|0,s=o|0,i=n|0;let P=md(B,x,A);o=hd(P,b,y,_),n=P|0}({h:o,l:n}=gr(this.Ah|0,this.Al|0,o|0,n|0)),{h:s,l:i}=gr(this.Bh|0,this.Bl|0,s|0,i|0),{h:c,l}=gr(this.Ch|0,this.Cl|0,c|0,l|0),{h:u,l:f}=gr(this.Dh|0,this.Dl|0,u|0,f|0),{h:m,l:d}=gr(this.Eh|0,this.El|0,m|0,d|0),{h:p,l:h}=gr(this.Fh|0,this.Fl|0,p|0,h|0),{h:w,l:N}=gr(this.Gh|0,this.Gl|0,w|0,N|0),{h:O,l:C}=gr(this.Hh|0,this.Hl|0,O|0,C|0),this.set(o,n,s,i,c,l,u,f,m,d,p,h,w,N,O,C)}roundClean(){no(io,ao)}destroy(){this.destroyed=!0,no(this.buffer),this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0)}},cl=class extends al{constructor(){super(64,kd)}};var Od=rl(()=>new il,nl(1));var Ai=rl(()=>new cl,nl(3));var Ci=class{oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(e,r){if(Ed(e),Wo(r,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let o=this.blockLen,n=new Uint8Array(o);n.set(r.length>o?e.create().update(r).digest():r);for(let s=0;s<n.length;s++)n[s]^=54;this.iHash.update(n),this.oHash=e.create();for(let s=0;s<n.length;s++)n[s]^=106;this.oHash.update(n),no(n)}update(e){return an(this),this.iHash.update(e),this}digestInto(e){an(this),Oi(e,this),this.finished=!0;let r=e.subarray(0,this.outputLen);this.iHash.digestInto(r),this.oHash.update(r),this.oHash.digestInto(r),this.destroy()}digest(){let e=new Uint8Array(this.oHash.outputLen);return this.digestInto(e),e}_cloneInto(e){e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:r,iHash:o,finished:n,destroyed:s,blockLen:i,outputLen:c,canXOF:l}=this;return e=e,e.finished=n,e.destroyed=s,e.blockLen=i,e.outputLen=c,e.canXOF=l,e.oHash=r._cloneInto(e.oHash),e.iHash=o._cloneInto(e.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},ll=(()=>{let t=((e,r,o)=>new Ci(e,r).update(o).digest());return t.create=(e,r)=>new Ci(e,r),t})();function vd(t){for(let e=0;e<t.length;e++){let r=t.charCodeAt(e);if(r>=55296&&r<=56319){if(e+1>=t.length)return!1;let o=t.charCodeAt(++e);if(o<56320||o>57343)return!1}else if(r>=56320&&r<=57343)return!1}return!0}function Zg(t){if(typeof t!="string")throw new TypeError("invalid mnemonic type: "+typeof t);if(!vd(t))throw new TypeError("expected well-formed Unicode string");return t.normalize("NFKD")}function eb(t){let e=Zg(t),r=e.split(" ");if(![12,15,18,21,24].includes(r.length))throw new Error("Invalid mnemonic");return{nfkd:e,words:r}}function tb(t){if(Wo(t),![16,20,24,28,32].includes(t.length))throw new RangeError("invalid entropy length")}var rb=t=>{let e=8-t.length/4;return Od(t)[0]>>e<<e};function ob(t){if(!Array.isArray(t)||t.length!==2048||typeof t[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");t.forEach(e=>{if(typeof e!="string")throw new TypeError("wordlist: non-string element: "+e);if(!vd(e))throw new TypeError("wordlist: expected well-formed Unicode string")})}function nb(t,e){ob(e);let r=t.length/3*4,o=new Uint8Array(r+1),n=0,s=0,i=0;for(let l of t){let u=e.indexOf(l);if(u===-1)throw new Error("Unknown word: "+l);for(n=n<<11|u,s+=11;s>=8;)s-=8,o[i++]=n>>>s&255;n&=(1<<s)-1}s>0&&(o[i]=n<<8-s);let c=o.subarray(0,r);if(o[r]!==rb(c))throw new Error("Invalid checksum");return Uint8Array.from(c)}function ul(t,e){let{words:r}=eb(t),o=nb(r,e);return tb(o),o}function Ad(t,e){try{ul(t,e)}catch{return!1}return!0}var Li=Object.freeze(`abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split(`
`));var pl=(t,e=2166136261)=>{for(let r=0;r<t.length;r++)e=Math.imul(e^t[r],16777619);return e>>>0};var sb="HermesInternal"in globalThis;var dl=!1,fl=!sb&&typeof globalThis.Buffer<"u";var te=t=>{if(typeof t=="string")return JSON.stringify(t);if(t===null||typeof t!="object")return String(t);try{let e=JSON.stringify(t);if(typeof e=="string")return e}catch{}try{return String(t)}catch{return"[Unserializable value]"}};var Ri=t=>`A value ${te(t.value)} is not a ${t.expected.toLowerCase()}.`,Ld=t=>t.kind==="NotObject"?`A value ${te(t.value)} is not an object.`:"The value is an object, but an Object Output must be a plain object or have a null prototype.";var Rd=Ri;var qd=Ri,Dd=Ri,Wd=Ri;var ml=t=>`A value ${te(t.value)} does not have the expected object tag ${te(t.expected)}.`;var hl=t=>`The value ${te(t.value)} is not strictly equal to the expected literal: ${String(t.expected)}.`,Bd=()=>"A value does not match any allowed variant.",Pd=t=>`The value ${te(t.value)} is not a canonical ISO date-time string.`;var Md=t=>`The value ${te(t.value)} must be trimmed.`;var Ud=t=>`The value ${te(t.value)} does not meet the minimum length of ${t.min}.`,Fd=t=>`The value ${te(t.value)} exceeds the maximum length of ${t.max}.`;var Qd=t=>`The value ${te(t.value)} does not have the required length of ${t.exact}.`;var $d=t=>`The value ${te(t.value)} is not a valid Base64Url string.`;var jd=()=>"The value is not a valid English BIP39 mnemonic.";var zd=t=>`The value ${te(t.value)} is not a valid Id.`;var Vd=t=>`The value ${te(t.value)} must be non-negative (>= 0).`;var Kd=t=>`The value ${te(t.value)} must be positive (> 0).`;var Hd=t=>`The value ${te(t.value)} must be a safe integer.`;var Gd=t=>`The value ${te(t.value)} must be less than ${t.max}.`,Jd=t=>`The value ${te(t.value)} must be less than or equal to ${t.max}.`,Yd=()=>"The value must not be NaN.",Xd=t=>`The value ${te(t.value)} must be finite.`;var Zd=t=>{if(t.reason.kind==="NotRecord")return`A value ${te(t.reason.value)} is not a Record.`;if(t.reason.kind==="NotPlainRecord")return"The value is an object, but a Record Output must be a plain object or have a null prototype.";let e=t.reason.issues[0];switch(e.kind){case"Key":return`Property key ${te(e.key)} is invalid.`;case"Value":return`The value of property ${te(e.key)} is invalid.`;case"Accessor":return`A Record property ${te(e.key)} must be a data property.`;case"NonEnumerable":return`A Record property ${te(e.key)} must be enumerable.`;case"Collision":return`Record keys ${te(e.previousKey)} and ${te(e.key)} decode to the same key ${te(e.outputKey)}.`}};var yl=t=>{if(t.reason.kind!=="Properties")return Ld(t.reason);let e=Reflect.ownKeys(t.reason.errors).at(0);Te(e);let r=t.reason.errors[e];if(Te(r),r.type==="ObjectPropertyAccess")switch(r.reason){case"Accessor":return"An Object property must be a data property. Materialize accessor values into plain data before using this Type or use a different Type.";case"NonEnumerable":return"An Object property must be enumerable. Make it enumerable or use a different Type."}return r.type==="ObjectMissingProperty"?`The required property ${te(e)} is missing.`:typeof e=="symbol"?"An Object property key must be a string. Remove the symbol property or use a different Type.":r.type==="ObjectExcessProperty"?`The property ${te(e)} is not allowed. Remove it or use a different Type.`:`The property ${te(e)} is invalid.`},ef=t=>{switch(t.reason.kind){case"Object":return Ld(t.reason.error.reason);case"PropertyAccess":{let e=`The discriminator property ${te(t.reason.key)}`;return t.reason.reason==="Accessor"?`${e} must be a data property.`:t.reason.reason==="Inherited"?`${e} must be an own property.`:`${e} must be enumerable.`}case"Discriminator":return`The discriminator property ${te(t.reason.key)} has an unexpected value ${te(t.reason.value)}.`;case"Member":return`The selected variant ${te(t.reason.discriminator)} is invalid.`}};var tf=t=>`The value ${te(t.value)} cannot be parsed into a JsonValue.`;var rr=globalThis.Symbol(),wr=globalThis.Symbol(),Di=(t,e)=>{let r=zt(t.length+1);for(let o=0;o<t.length;o++)r[o]=t[o];return r[t.length]=e,r},cn=(t,e,r,o)=>[{name:t,error:e,path:o,formatError:r}],ib=(t,e,r,o)=>(n,s,i)=>{let c=n.reason;if(c.kind!==e)return cn(t,n,r,i);let l=c.issues,u=s==="first"?1:l.length,f=[];for(let m=0;m<u;m++){let d=l[m],p=Di(i,"key"in d?d.key:d.index);if(d.error===void 0){f.push({name:t,error:s==="first"?n:{type:t,reason:{kind:e,issues:[d]}},path:p,formatError:r});continue}let h=o(d)[wr](d.error,s,p);if(u===1)return h;for(let w of h)f.push(w)}return f},uf=t=>t.formatError(t.error),Wi=(t,e=uf)=>{let r=e(t);if(t.alternatives===void 0)return r;for(let{index:o,name:n,issues:s}of t.alternatives)for(let i of s){let c="";for(let u of i.path)c+=typeof u=="string"?`[${JSON.stringify(u)}]`:`[${globalThis.String(u)}]`;let l=Wi(i,e);r+=`
- ${o}: ${n}${c}: ${l.includes(`
`)?l.replaceAll(`
`,`
  `):l}`}return r};function un(t,e){if(t===void 0)return;let r=t,o=r[rr](e);o.ok||ee(!1,`Expected ${r.name}.`,{cause:o.error,stackStartFn:un})}var Bo=(t,e,r,o,n=Ae)=>{if(e(o))return;let i=r(o,n).error;ee(!1,`Expected ${t}.`,{cause:i})};function ab(t,e,r,o,n){if(typeof e=="function"){let s=rf(e);return Es(t,s,r,{check:i=>{let c=s(i);return c.ok?void 0:c.error}})}return Mi(t,e,rf(r),o,!1,n?.path)}var rf=t=>e=>{let r=t(e);return r.ok&&ee(globalThis.Object.is(r.value,e),"A Type refinement must return its input."),r};var Es=(t,e,r,{getTypeIssues:o,isOutput:n,check:s}={})=>{let i=r,c=o??((d,p,h)=>cn(d.type==="TypeOf"?t:d.type,d,i,h)),l=n??(s?d=>s(d,Ae)===void 0:d=>e(d).ok),u=(d,p=Ae)=>(Bo(t,l,e,d,p),I(d)),f=d=>(Bo(t,l,e,d),d);return{"~evolu/instance":"Type",name:t,parent:null,fromUnknown:e,formatError:r,is:l,from:u,to:f,orThrow:(d,p=Ae)=>(Bo(t,l,e,d,p),d),orNull:f,"~standard":{version:1,vendor:"evolu",validate:d=>{let p=e(d,pf);return p.ok?{value:p.value}:{issues:c(p.error,"all",[]).map(h=>({message:Wi(h),path:h.path}))}}},[rr]:e,[Br]:I,[Kt]:jt,[wr]:c,[Pr]:s,[Bi]:void 0,[ff]:void 0,[mf]:void 0}},Mi=(t,e,r,o,n=!1,s)=>{let i=e,c=o,l=o?(x,_,A)=>x.type===t?cn(t,x,c,s?[...A,...s]:A):i[wr](x,_,A):i[wr],u=r,f=n?x=>{if(!x.ok)return x;let _=u(x.value);return _.ok?x:_}:x=>x.ok?u(x.value):x,m=i.fromUnknown,d=i[rr],p=i[Br],h=(x,_=Ae)=>f(p(x,_));p.parent&&(h.parent=Pi(p.parent,x=>cb(x,f)));let w=Ss(h),N=n?i[Bi]:void 0,O=N?[...N,u]:[u],C=O.length,q=i;if(n)for(;q[Bi];)q=q.parent;let g=q.is,L=x=>{if(!g(x))return!1;for(let _=0;_<C;_++){let A=O[_];if(!A(x).ok)return!1}return!0},W=q[Pr],R=W&&((x,_)=>{let A=W(x,_);if(A!==void 0)return A;for(let P=0;P<C;P++){let M=O[P],F=M(x);if(!F.ok)return F.error}}),E=q.fromUnknown,b=C>1?(x,_=Ae)=>{let A=E(x,_);if(!A.ok)return A;for(let P=0;P<C;P++){let M=O[P],F=M(A.value);if(!F.ok)return F}return A}:(x,_=Ae)=>f(m(x,_));return Po(t,i,b,L,d===m?b:(x,_=Ae)=>f(d(x,_)),w,jt,l,{check:R,refinements:n?O:void 0})};var Ae={errors:"first"},pf={errors:"all"},Kt=globalThis.Symbol(),Br=globalThis.Symbol(),df=globalThis.Symbol(),ff=globalThis.Symbol(),mf=globalThis.Symbol(),Pr=globalThis.Symbol(),Bi=globalThis.Symbol(),bl=t=>(e,r=Ae)=>{let o=t(e,r);return o===void 0?I(e):v(o)},hf=t=>{let e=[];for(let r of t){let o=r[Pr];if(o===void 0)return;e.push(o)}return e},cb=(t,e)=>(r,o=Ae)=>e(t(r,o),o);var Pi=(t,e)=>{let r=e(t);return t.parent&&(r.parent=Pi(t.parent,e)),r},Ss=t=>{if(!t)return I;let e=r=>I(r);return e.parent=t,e},of=t=>t.fromUnknown,nf=t=>t[rr],yf=t=>t.is;function br(t){for(;t.parent!=null;)t=t.parent;return t}var Po=(t,e,r,o,n,s,i,c,{additionalProperties:l,formatIssue:u=uf,check:f,refinements:m}={})=>{let d=e,p=d?.[Kt],h=i;if(p){h=L=>p(i(L));let g=(L,W=Ae)=>i(L,W);p.parent&&(g.parent=Pi(p.parent,L=>W=>L(i(W)))),h.parent=g}let w=d?.[wr]===c?d.formatError:g=>Wi(c(g,"first",[])[0],u),N=(g,L=Ae)=>(Bo(t,o,n,g,L),s(g,L));s.parent&&(N.parent=xf(d,s.parent));let O=br(N),C=g=>(Bo(t,o,n,g),h(g));h.parent&&(C.parent=Pi(h.parent,g=>L=>(Bo(t,o,n,L),g(L))));let q={"~evolu/instance":"Type",name:t,parent:e,fromUnknown:r,formatError:w,is:o,from:N,to:C,orThrow:(g,L=Ae)=>{let W=O(g,L);if(W.ok)return W.value;throw new Error(w(W.error),{cause:W.error})},orNull:(g,L=Ae)=>ud(O(g,L)),"~standard":{version:1,vendor:"evolu",validate:g=>{let L=r(g,pf);return L.ok?{value:L.value}:{issues:c(L.error,"all",[]).map(W=>({message:Wi(W,u),path:W.path}))}}},[rr]:n,[Br]:s,[Kt]:h,[wr]:c,[Pr]:f,[Bi]:m,[ff]:void 0,[mf]:void 0};return l!==void 0&&globalThis.Object.assign(q,l),q},xf=(t,e)=>{let{name:r,is:o}=t,n=t[rr],s=(i,c=Ae)=>(Bo(r,o,n,i,c),e(i,c));return e.parent&&(s.parent=xf(t.parent,e.parent)),s},ln=Es("Unknown",I,jt,{isOutput:()=>!0,check:()=>{}});var Ui=(t,e)=>{let r=t.toLowerCase();return Es(t,o=>typeof o===r?I(o):v({type:"TypeOf",expected:t,value:o}),e,{isOutput:o=>typeof o===r,check:o=>typeof o===r?void 0:{type:"TypeOf",expected:t,value:o}})},We=Ui("String",Rd),gf=Ui("Number",qd),lb=Ui("BigInt",Dd),Fi=Ui("Boolean",Wd);function ub(t,e){let r=`[object ${t}]`;return e===void 0?Es(t,o=>qi(o,r)?I(o):v({type:"ObjectTag",expected:t,value:o}),ml,{isOutput:o=>qi(o,r),check:o=>qi(o,r)?void 0:{type:"ObjectTag",expected:t,value:o}}):globalThis.Object.assign(Mi("ObjectTag",e,o=>qi(o,r)?I(o):v({type:"ObjectTag",expected:t,value:o}),ml),{expected:t})}var qi=(t,e)=>t!==null&&(typeof t=="object"||typeof t=="function")&&globalThis.Object.prototype.toString.call(t)===e;var Nr=ub("Uint8Array");var ws=t=>{let e=t,r=typeof e=="string"?We:typeof e=="number"?gf:typeof e=="bigint"?lb:typeof e=="boolean"?Fi:null;return globalThis.Object.assign(r?Mi("Literal",r,o=>o===e?I():v({type:"Literal",expected:e,value:o}),hl,!0):Es("Literal",o=>o===e?I(o):v({type:"Literal",expected:e,value:o}),hl,{isOutput:o=>o===e,check:o=>o===e?void 0:{type:"Literal",expected:e,value:o}}),{expected:e,[df]:!0})};var wl=ws(null);function Mo(...t){let e=t.map(O=>O!==null&&typeof O=="object"?O:ws(O)),r=e.map(br),o=cf(r),n=o?bl(o):bs(r,of),s=sf(e),i=Po("Union",null,n,af(r),o?n:bs(r,nf),I,jt,sf(r),{check:o}),c=t.every(O=>O===null||typeof O!="object"),l=O=>t.indexOf(O)!==-1,u=cf(e),f=u&&c?(O,C)=>l(O)?void 0:u(O,C):u,m=f?bl(f):bs(e,of),d=f?m:bs(e,nf),p=bs(e,(O,C)=>{let q=br(O[Br]),g=r[C].is;return(L,W)=>g(L)?q(L,W):void 0}),h=O=>e.find(C=>C.is(O)),w=Ss(p),N=O=>{let C=h(O);return Te(C),C[Kt](O)};return Po("Union",i,m,c?l:af(e),d,w,N,s,{additionalProperties:{members:e,[df]:!0},check:f})}var sf=t=>(e,r,o)=>[{name:"Union",error:e,path:o,formatError:Bd,alternatives:e.errors.map(({index:n,error:s})=>({index:n,name:t[n].name,issues:t[n][wr](s,"all",[])}))}],af=t=>{if(t.length===2){let r=t[0].is,o=t[1].is;return n=>r(n)||o(n)}let e;return r=>{let o=e??=t.map(yf);for(let n=0;n<o.length;n++)if(o[n](r))return!0;return!1}},cf=t=>{let e=hf(t);if(e!==void 0)return(r,o)=>{let n,s;for(let i=0;i<e.length;i++){let c=e[i](r,o);if(c===void 0)return;n===void 0?n={index:i,error:c}:o.errors==="all"&&(s??=[n]).push({index:i,error:c})}return Te(n),{type:"Union",errors:s??[n]}}},bs=(t,e)=>{let r;return(o,n=Ae)=>{let s=r??=t.map(e),i,c;for(let l=0;l<s.length;l++){let u=s[l](o,n);if(u!==void 0){if(u.ok)return u;i===void 0?i={index:l,error:u.error}:n.errors==="all"&&(c??=[i]).push({index:l,error:u.error})}}return Te(i),v({type:"Union",errors:c??[i]})}};var Mr=t=>Mo(t,wl);function le(t,e,r,o,n){return Mi(t,e,r??(()=>I()),o,!0,n?.path)}var co=le("DateIso",We,t=>t.length===24&&new globalThis.Date(t).toJSON()===t?I():v({type:"DateIso",value:t}),Pd);var pb=t=>le("Trimmed",t,e=>e===e.trim()?I():v({type:"Trimmed",value:e}),Md),db=pb(We);var Nl=t=>e=>{let r=`MinLength${t}`;return le(r,e,o=>o.length>=t?I():v({type:r,value:o,min:t}),Ud)},fb=Nl(1)(db),El=t=>e=>{let r=`MaxLength${t}`;return le(r,e,o=>o.length<=t?I():v({type:r,value:o,max:t}),Fd)},Sl=El(100)(fb);var or=t=>e=>{let r=`Length${t}`;return le(r,e,o=>o.length===t?I():v({type:r,value:o,exact:t}),Qd)};var bf={base64:{alphabet:"base64",omitPadding:!1},base64url:{alphabet:"base64url",omitPadding:!0}},wf=(t,e)=>{if(fl)return globalThis.Buffer.from(t).toString(e);if("toBase64"in globalThis.Uint8Array.prototype)return t.toBase64(bf[e]);let o=Array.from(t,s=>globalThis.String.fromCodePoint(s)).join(""),n=btoa(o);return e==="base64"?n:n.replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},Nf=(t,e)=>{if(fl){let s=globalThis.Buffer.from(t,e);return new globalThis.Uint8Array(s)}if("fromBase64"in globalThis.Uint8Array)return globalThis.Uint8Array.fromBase64(t,bf[e]);let o=t;if(e==="base64url")for(o=t.replaceAll("-","+").replaceAll("_","/");o.length%4!==0;)o+="=";let n=atob(o);return globalThis.Uint8Array.from(n,s=>s.charCodeAt(0))},Tl=le("Base64Url",We,t=>{let e=ie(()=>Nf(t,"base64url"));return e.ok&&wf(e.value,"base64url")===t?I():v({type:"Base64Url",value:t})},$d),Qi=t=>wf(t,"base64url"),_l=t=>Nf(t,"base64url");var Ef=ab("Mnemonic",We,t=>/^[a-z]+(?: [a-z]+)*$/u.test(t)&&Ad(t,Li)?I(t):v({type:"Mnemonic"}),jd);var Er=le("Id",We,t=>t.length===22&&Tl.from.parent(t).ok?I():v({type:"Id",value:t}),zd),Sf=(t,...e)=>Qi(t.randomBytes.create(16));var $i=le("IdBytes",or(16)(Nr)),Tf=16,Uo=t=>_l(t),Fo=t=>Qi(t);var mb=t=>le("NonNegative",t,e=>e>=0?I():v({type:"NonNegative",value:e}),Vd);var kl=t=>le("Positive",t,e=>e>0?I():v({type:"Positive",value:e}),Kd);var hb=t=>le("NonNaN",t,e=>globalThis.Number.isNaN(e)?v({type:"NonNaN",value:e}):I(),Yd),Il=hb(gf),yb=t=>le("Finite",t,e=>globalThis.Number.isFinite(e)?I():v({type:"Finite",value:e}),Xd),Ts=yb(Il);var xb=t=>le("Int",t,e=>globalThis.Number.isSafeInteger(e)?I():v({type:"Int",value:e}),Hd),_f=xb(Ts),we=mb(_f),Ur=we.orThrow(0),ji=kl(we);var _s=ji.orThrow(1);var kf=t=>e=>{let r=`LessThan${t}`;return le(r,e,o=>o<t?I():v({type:r,value:o,max:t}),Gd)};var If=t=>e=>{let r=`LessThanOrEqualTo${t}`;return le(r,e,o=>o<=t?I():v({type:r,value:o,max:t}),Jd)};var gb=(t,e)=>(r,o,n)=>{let s=r;if(s.reason.kind!=="Properties")return cn("Object",r,yl,n);let i=s.reason.errors,c=Reflect.ownKeys(i);Te(c[0]);let l=o==="first"?1:c.length,u=[];for(let f=0;f<l;f++){let m=c[f],d=i[m],p=typeof m=="string"&&t!==void 0&&globalThis.Object.hasOwn(t,m)?t[m]:void 0;if(d.type==="ObjectPropertyAccess"||d.type==="ObjectMissingProperty"||d.type==="ObjectExcessProperty"||p===void 0&&e===void 0){let w=r;if(o==="all"){let N=$e();N[m]=d,w={type:"Object",reason:{kind:"Properties",errors:N}}}u.push({name:"Object",error:w,path:Di(n,m),formatError:yl});continue}let h=p===void 0?e[wr](d,o,n.slice()):Nb(p)[wr](d,o,Di(n,m));if(l===1)return h;for(let w of h)u.push(w)}return u},ks=t=>{let e=globalThis.Object.getOwnPropertyNames(t);return globalThis.Object.getOwnPropertySymbols(t).length===0?e:Reflect.ownKeys(t)},Of=t=>{let e=[];for(let r of Reflect.ownKeys(t)){if(typeof r!="string")break;e.push(r)}return e};var pn=(t,e)=>{let r=t,o=e,n=(g,L,W,R)=>g===null||typeof g!="object"?v({type:"Record",reason:{kind:"NotRecord",value:g}}):yr(g)?lf(g,L,W,R):v({type:"Record",reason:{kind:"NotPlainRecord",value:g}}),s=r[Pr],i=o[Pr],c=s&&i&&((g,L)=>{if(g===null||typeof g!="object")return{type:"Record",reason:{kind:"NotRecord",value:g}};if(!yr(g))return{type:"Record",reason:{kind:"NotPlainRecord",value:g}};let W;for(let R of ks(g)){let E=s(R,L);if(E!==void 0&&((W??=[]).push({kind:"Key",key:R,error:E}),L.errors==="first"))break;let b=globalThis.Object.getOwnPropertyDescriptor(g,R);if(ee(b!==void 0,"Record property descriptor is missing."),"value"in b){if(b.enumerable){let B=i(b.value,L);if(B!==void 0&&((W??=[]).push({kind:"Value",key:R,error:B}),L.errors==="first"))break}else if((W??=[]).push({kind:"NonEnumerable",key:R}),L.errors==="first")break}else if((W??=[]).push({kind:"Accessor",key:R}),L.errors==="first")break}return W===void 0?void 0:{type:"Record",reason:{kind:"Entries",issues:W}}}),l=c?bl(c):(g,L=Ae)=>n(g,r.fromUnknown,o.fromUnknown,L),u=c?l:(g,L=Ae)=>n(g,r[rr],o[rr],L),f=br(r),m=br(o),d=f!==r||m!==o?pn(f,m):null,h=Ss(d?(g,L=Ae)=>lf(g,br(r[Br]),br(o[Br]),L):void 0),w=r[Kt],N=o[Kt],O=w===jt&&N===jt?jt:g=>{let L=$e(),W=!1;for(let R of globalThis.Object.keys(g)){let E=g[R],b=w(R),B=N(E);ee(!globalThis.Object.hasOwn(L,b),"Record key Type encoding must not produce duplicate keys."),L[b]=B,(R!==b||!globalThis.Object.is(E,B))&&(W=!0)}return W?L:g},C=g=>{if(g===null||typeof g!="object"||!yr(g))return!1;let L=globalThis.Object.getOwnPropertySymbols(g).length!==0,W=L?Of(g):globalThis.Object.getOwnPropertyNames(g);for(let R=0;R<W.length;R++){let E=W[R];if(!r.is(E))return!1;let b=globalThis.Object.getOwnPropertyDescriptor(g,E);if(b===void 0||!("value"in b)||!b.enumerable||!o.is(b.value))return!1}return!L},q=ib("Record","Entries",Zd,g=>g.kind==="Key"?r:o);return Po("Record",d,l,C,u,h,O,q,{additionalProperties:{key:r,value:o},check:c})},lf=(t,e,r,o)=>{let n,s=$e(),i=$e(),c=!1;for(let l of ks(t)){let u=e(l,o);if(!u.ok&&((n??=[]).push({kind:"Key",key:l,error:u.error}),o.errors==="first"))break;let f=globalThis.Object.getOwnPropertyDescriptor(t,l);ee(f!==void 0,"Record property descriptor is missing.");let m,d=!1;if("value"in f){if(f.enumerable)m=f.value,d=!0;else if((n??=[]).push({kind:"NonEnumerable",key:l}),o.errors==="first")break}else if((n??=[]).push({kind:"Accessor",key:l}),o.errors==="first")break;let p=d?r(m,o):void 0;if(p!==void 0&&!p.ok&&((n??=[]).push({kind:"Value",key:l,error:p.error}),o.errors==="first"))break;if(!u.ok)continue;let h=u.value;if(globalThis.Object.hasOwn(i,h)){if((n??=[]).push({kind:"Collision",key:l,previousKey:i[h],outputKey:h}),o.errors==="first")break;continue}i[h]=l,!(!d||!p?.ok)&&(s[h]=p.value,(l!==h||!globalThis.Object.is(m,p.value))&&(c=!0))}return n==null?I(c?s:t):v({type:"Record",reason:{kind:"Entries",issues:n}})};var bb=t=>wb(t),vf=globalThis.Symbol(),wb=t=>({type:t,[vf]:!0});var Ol=globalThis.Symbol();function Ht(t,e){return Ns(Af(t),e)}var Ns=(t,e,r=globalThis.Object.keys(t))=>{let o=t,n=r.length,s=zt(n),i=zt(n);for(let y=0;y<n;y++){let x=o[r[y]];if(Lf(x))return x[Ol].createObject(t,e);let _=Cf(x),A=_?x.type:x;s[y]=A,i[y]=_}let c=s.map(y=>y[Pr]),l=e?.value[Pr],u=!c.includes(void 0)&&(e===void 0||l!==void 0),f,m=(y,x,_)=>{if(y===null||typeof y!="object")return v({type:"Object",reason:{kind:"NotObject",value:y}});let A=y;if(!yr(A))return v({type:"Object",reason:{kind:"UnexpectedPrototype",value:A}});let P=ks(A),M=u?void 0:zt(n+P.length),F,V,T=P.length===n;for(let S=0;(F===void 0||x.errors!=="first")&&S<n;S++){let k=r[S];T&&P[S]!==k&&(T=!1);let $=globalThis.Object.getOwnPropertyDescriptor(A,k);M!==void 0&&(M[S]=$);let j;if($===void 0){if(i[S])continue;j={type:"ObjectMissingProperty"}}else if(!("value"in $))j={type:"ObjectPropertyAccess",reason:"Accessor"};else if(!$.enumerable)j={type:"ObjectPropertyAccess",reason:"NonEnumerable"};else{let H=$.value,Y=c[S];if(Y!==void 0){let Z=Y(H,x);if(Z===void 0){V!==void 0&&F===void 0&&(V[k]=H);continue}j=Z}else{let Z=_?s[S][rr](H,x):s[S].fromUnknown(H,x);if(Z.ok){if(F!==void 0||_)continue;if(V===void 0){if(globalThis.Object.is(Z.value,H))continue;V=d(M,P,S)}V[k]=Z.value;continue}j=Z.error}}F??=$e(),F[k]=j}let D=T?0:P.length;for(let S=0;(F===void 0||x.errors!=="first")&&S<D;S++){let k=P[S],$=n+S;if(typeof k=="string"&&(S<n&&k===r[S]||globalThis.Object.hasOwn(o,k))){M!==void 0&&(M[$]=void 0);continue}let j=globalThis.Object.getOwnPropertyDescriptor(A,k);ee(j!==void 0,"Object property is missing."),M!==void 0&&(M[$]=j);let H;if(e===void 0)H={type:"ObjectExcessProperty"};else if(typeof k!="string")H=xl({kind:"Key",key:k,error:{type:"TypeOf",expected:"String",value:k}});else if(!("value"in j))H={type:"ObjectPropertyAccess",reason:"Accessor"};else if(!j.enumerable)H={type:"ObjectPropertyAccess",reason:"NonEnumerable"};else{let Y=j.value,Z;if(l!==void 0){let de=l(Y,x);if(de===void 0){V!==void 0&&F===void 0&&(V[k]=Y);continue}Z=de}else{let de=_?e.value[rr](Y,x):e.value.fromUnknown(Y,x);if(de.ok){if(F!==void 0||_)continue;if(V===void 0){if(globalThis.Object.is(de.value,Y))continue;V=d(M,P,$)}V[k]=de.value;continue}Z=de.error}H=xl({kind:"Value",key:k,error:Z})}F??=$e(),F[k]=H}return F!==void 0?v({type:"Object",reason:{kind:"Properties",errors:F}}):V===void 0?void 0:I(V)},d=(y,x,_)=>{let A=globalThis.Object.create(null);for(let P=0;P<_;P++){let M=y[P];M!==void 0&&(A[P<n?r[P]:x[P-n]]=M.value)}return A},p=u?(y,x)=>{let _=m(y,x,!1);return _?.ok===!1?_.error:void 0}:void 0,h=(y,x=Ae)=>m(y,x,!1)??I(y),w=u?h:(y,x=Ae)=>m(y,x,!0)??I(y),N=!1,O=e===void 0||e.value[Kt]===jt;for(let y=0;y<n;y++){let x=s[y];x[Kt]!==jt&&(O=!1),x.parent!=null&&(N=!0)}let C=null;if(N||e?.parent){let y=$e();for(let x=0;x<n;x++){let _=br(s[x]);y[r[x]]=i[x]?bb(_):_}C=Ns(y,e?.parent??e,r)}let q,g=e?br(e.value[Br]):void 0,W=Ss(C?(y,x=Ae)=>{let _=q??=s.map(M=>br(M[Br])),A,P;for(let M=0;M<n;M++){let F=r[M];if(!globalThis.Object.hasOwn(y,F))continue;let V=y[F],T=_[M](V,x);if(T.ok){globalThis.Object.is(T.value,V)||((P??=$e(y))[F]=T.value);continue}if((A??=$e())[F]=T.error,x.errors==="first")break}if(g!==void 0&&(A===void 0||x.errors==="all"))for(let M of globalThis.Object.keys(y)){if(globalThis.Object.hasOwn(o,M))continue;let F=y[M],V=g(F,x);if(V.ok){globalThis.Object.is(V.value,F)||((P??=$e(y))[M]=V.value);continue}if((A??=$e())[M]=xl({kind:"Value",key:M,error:V.error}),x.errors==="first")break}return A===void 0?I(P??y):v({type:"Object",reason:{kind:"Properties",errors:A}})}:void 0),R=O?jt:y=>{let x;for(let _=0;_<n;_++){let A=r[_];if(!globalThis.Object.hasOwn(y,A))continue;let P=y[A],M=s[_][Kt](P);globalThis.Object.is(M,P)||((x??=$e(y))[A]=M)}if(e)for(let _ of globalThis.Object.keys(y)){if(globalThis.Object.hasOwn(o,_))continue;let A=y[_],P=e.value[Kt](A);globalThis.Object.is(A,P)||((x??=$e(y))[_]=P)}return x??y},E=y=>{let x=f??=s.map(yf);for(let _=0;_<n;_++){let A=globalThis.Object.getOwnPropertyDescriptor(y,r[_]);if(A===void 0){if(!i[_])return!1;continue}if(!("value"in A)||!A.enumerable||!x[_](A.value))return!1}return!0},b=e===void 0?y=>{if(y===null||typeof y!="object"||!yr(y)||!E(y))return!1;let x=globalThis.Object.getOwnPropertyNames(y);for(let _=0;_<x.length;_++){let A=x[_];if(!(_<n&&A===r[_])&&!globalThis.Object.hasOwn(o,A))return!1}return globalThis.Object.getOwnPropertySymbols(y).length===0}:y=>{if(y===null||typeof y!="object"||!yr(y)||!E(y))return!1;let x=globalThis.Object.getOwnPropertySymbols(y).length!==0,_=x?Of(y):globalThis.Object.getOwnPropertyNames(y);for(let A=0;A<_.length;A++){let P=_[A];if(A<n&&P===r[A]||globalThis.Object.hasOwn(o,P))continue;let M=globalThis.Object.getOwnPropertyDescriptor(y,P);if(M===void 0||!("value"in M)||!M.enumerable||!e.value.is(M.value))return!1}return!x},B=gb(o,e);return Po("Object",C,h,b,w,W,R,B,{additionalProperties:e?{props:o,record:e}:{props:o},check:p})};var Af=(t,e=$e())=>{let r="Object schema properties must be own string-keyed data properties.";ee(yr(t),r);for(let o of ks(t)){let n=globalThis.Object.getOwnPropertyDescriptor(t,o);ee(typeof o=="string"&&n!==void 0&&"value"in n,r),e[o]=n.value}return e},Cf=t=>vf in t,Lf=t=>Ol in t,Nb=t=>Lf(t)?t[Ol].output:Cf(t)?t.type:t,xl=t=>({type:"Record",reason:{kind:"Entries",issues:[t]}});function Eb(t,e){return Sb("ok",Ns({ok:ws(!0),value:t}),Ns({ok:ws(!1),error:e}))}var Rf=Eb(ln,ln);function qf(t,e={},r){ee(!globalThis.Object.hasOwn(e,"type"),'The "type" schema property is reserved by typed.');let o=$e();return o.type=ws(t),Ns(Af(e,o),r)}function Sb(...t){let e=typeof t[0]=="string",r=e?t[0]:"type",o=e?t.slice(1):t,n=[],s=new Map;for(let E of o){let b=E.props[r].expected;n.push(b),s.set(b,E)}let i=E=>{if(E===null||typeof E!="object")return v({type:"DiscriminatedUnion",reason:{kind:"Object",error:{type:"Object",reason:{kind:"NotObject",value:E}}}});if(!yr(E))return v({type:"DiscriminatedUnion",reason:{kind:"Object",error:{type:"Object",reason:{kind:"UnexpectedPrototype",value:E}}}});let b=E,B=globalThis.Object.getOwnPropertyDescriptor(b,r),y;if(B===void 0){if(r in b)return v({type:"DiscriminatedUnion",reason:{kind:"PropertyAccess",key:r,reason:"Inherited"}});y=void 0}else if("value"in B)if(B.enumerable)y=B.value;else return v({type:"DiscriminatedUnion",reason:{kind:"PropertyAccess",key:r,reason:"NonEnumerable"}});else return v({type:"DiscriminatedUnion",reason:{kind:"PropertyAccess",key:r,reason:"Accessor"}});let x=s.get(y);return x===void 0?v({type:"DiscriminatedUnion",reason:{kind:"Discriminator",key:r,value:y,expected:n}}):I(x)},c=(E,b)=>({type:"DiscriminatedUnion",reason:{kind:"Member",discriminator:E.props[r].expected,error:b}}),l=(E,b)=>b.ok?b:v(c(E,b.error)),u=(E,b=Ae,B,y)=>{let x=i(E);if(!x.ok)return x;let _=x.value,A=B?_.parent:_;return l(_,y?A[rr](E,b):A.fromUnknown(E,b))},f=E=>{if(E===null||typeof E!="object")return;let b=globalThis.Object.getOwnPropertyDescriptor(E,r);return b!==void 0&&"value"in b?s.get(b.value):void 0},m=E=>s.get(Reflect.get(E,r)),d=ef,p=(E,b,B)=>{let y=E;if(y.reason.kind==="Member"){let x=y.reason,_=s.get(x.discriminator);return Te(_),_[wr](x.error,b,B)}return y.reason.kind==="PropertyAccess"||y.reason.kind==="Discriminator"?cn("DiscriminatedUnion",y,d,Di(B,y.reason.key)):cn("DiscriminatedUnion",E,d,B)},O=Po("DiscriminatedUnion",null,(E,b)=>u(E,b,!0,!1),E=>f(E)?.parent.is(E)??!1,(E,b)=>u(E,b,!0,!0),I,E=>m(E).parent[Kt](E),p,{additionalProperties:{key:r,members:o}}),C=hf(o)&&((E,b)=>{let B=i(E);if(!B.ok)return B.error;let y=B.value,x=y[Pr](E,b);return x===void 0?void 0:c(y,x)}),q=(E,b)=>u(E,b,!1,!1),g=(E,b)=>u(E,b,!1,!0),W=Ss((E,b=Ae)=>{let B=m(E),y=B[Br].parent(E,b);return l(B,y)});return Po("DiscriminatedUnion",O,q,E=>f(E)?.is(E)??!1,g,W,E=>m(E)[Kt](E),p,{additionalProperties:{key:r,members:o},check:C})}var Tb=globalThis.Object.freeze([]),tr=t=>{if(t===null)return Tb;let e=[],r=t;for(;r!==null;)e.push(r.key),r=r.parent;return e.reverse(),globalThis.Object.freeze(e)},gl=(t,e)=>({parent:t,key:e}),_b=(t,e=Ae)=>{let r=[{kind:"Value",value:t,path:null}],o=new WeakMap,n,s=i=>((n??=[]).push(i),e.errors==="first");for(;r.length>0;){let i=r.pop();if(i.kind==="Leave"){o.delete(i.value);continue}let{path:c,value:l}=i;if(l===null||typeof l=="string"||typeof l=="boolean")continue;if(typeof l=="number"){if(!globalThis.Number.isFinite(l)&&s({kind:"NonFiniteNumber",path:tr(c),value:l}))break;continue}if(typeof l!="object"){if(s({kind:"InvalidType",path:tr(c),value:l}))break;continue}let u=Array.isArray(l);if(!u&&!yr(l)){if(s({kind:"UnexpectedPrototype",path:tr(c),container:"Object",value:l}))break;continue}if(o.has(l)){if(s({kind:"CircularReference",path:tr(c),ancestorPath:tr(o.get(l))}))break;continue}let f=[];if(u){let m=Reflect.ownKeys(l);for(let d=0;d<m.length;d++){let p=m[d];if(p!=="length"){if(typeof p=="string"){if(p===globalThis.String(d)&&d<l.length)continue;let h=globalThis.Number(p)>>>0;if(h<l.length&&globalThis.String(h)===p)continue}if(s({kind:"ExcessProperty",path:tr(gl(c,p))}))break}}if(n!==void 0&&e.errors==="first")break;for(let d=0;d<l.length;d++){let p=gl(c,d),h=globalThis.Object.getOwnPropertyDescriptor(l,d);if(h===void 0){if(s({kind:"Hole",path:tr(p)}))break;continue}if(!("value"in h)){if(s({kind:"Accessor",path:tr(p)}))break;continue}f.push({kind:"Value",value:h.value,path:p})}}else for(let m of ks(l)){let d=gl(c,m);if(typeof m=="symbol"){if(s({kind:"SymbolProperty",path:tr(d)}))break;continue}let p=globalThis.Object.getOwnPropertyDescriptor(l,m);if(!("value"in p)){if(s({kind:"Accessor",path:tr(d)}))break;continue}if(!p.enumerable){if(s({kind:"NonEnumerable",path:tr(d)}))break;continue}f.push({kind:"Value",value:p.value,path:d})}if(n!==void 0&&e.errors==="first")break;o.set(l,c),r.push({kind:"Leave",value:l});for(let m=f.length-1;m>=0;m--)r.push(f[m])}return n===void 0?I(t):v({type:"JsonValue",reason:{kind:"Issues",issues:globalThis.Object.freeze(n)}})};var Df=t=>JSON.parse(t),kb=t=>{let e=ie(()=>Df(t));return e.ok&&_b(e.value).ok?I(e.value):v({type:"Json",value:t})};var Wf=le("Json",We,t=>{let e=kb(t);return e.ok?I():e},tf),Bf=t=>Df(t);var Ls=ed,Hi=td,Ib=rd,Ob=od;var $f=t=>{let e=0;for(let n of t)e+=n.length;let r=new Uint8Array(e),o=0;for(let n of t)r.set(n,o),o+=n.length;return r},ge=class extends Error{constructor(e){super(e),this.name="BufferError"}},xt=t=>{let e=t?.length??0;$o(e,"arrayLike.length");let r=t?new Uint8Array(t):new Uint8Array(512),o=e;return{getCapacity:()=>r.length,getLength:()=>o,extend:s=>{let i=s.length;$o(i,"arg.length");let c=o+i;if($o(c,"Buffer length"),r.length<c){let l=r,u=Math.max(r.length*2,c);r=new Uint8Array(u),r.set(l)}r.set(s,o),o=c},shift:()=>{Qf(o,1);let s=r[0];return r=r.subarray(1),o--,s},shiftN:s=>{Qf(o,s);let i=r.subarray(0,s);return r=r.subarray(s),o=o-s,i},truncate:s=>{if(s>o)throw new ge("Cannot truncate to a length greater than current");o=s},reset:()=>{o=0},unwrap:()=>r.length===o?r:r.subarray(0,o)}},ql=(t,e)=>{Ml(t,e)},Dl=t=>{let e=Ul(t);if(typeof e!="number")throw new ge("Expected an encoded number.");return e},jf=(t,e)=>{let r=0;for(let o=0;o<e.length&&o<8;o++)e[o]&&(r|=1<<o);t.extend([r])},zf=(t,e)=>{let r=t.shift(),o=Math.min(e,8),n=new Array(o);for(let s=0;s<o;s++)n[s]=(r&1<<s)!==0;return n},Ce=(t,e)=>{if(e===0){t.extend([0]);return}let r=BigInt(e),o=[];for(;r!==0n;){let n=Number(r&127n);o.push(n),r>>=7n}for(let n=0;n<o.length-1;n++)o[n]|=128;t.extend(o)},qt=t=>{let e=0n,r=0n,o=0;for(let s=0;s<8&&(o=t.shift(),e|=BigInt(o&127)<<r,(o&128)!==0);s++)r+=7n;if((o&128)!==0)throw new ge("Variable-length quantity must terminate within 8 bytes.");let n=Number(e);return $o(n,"Decoded integer"),n},lo=(t,e)=>{$o(e.length,"Array-like length"),Ce(t,e.length)},uo=qt,Gi=(t,e)=>{let r=Ib(e);lo(t,r),t.extend(r)},Ji=t=>{let e=uo(t),r=t.shiftN(e),o=Ob(r);return r[0]===239&&r[1]===187&&r[2]===191?`\uFEFF${o}`:o},Wl=t=>{let e=xt(),r=0,o=null,n=0;return{add:s=>{Object.is(s,o)?(n++,e.truncate(r)):(o=s,n=1),r=e.getLength(),t(e,s),Ce(e,n)},getLength:()=>e.getLength(),unwrap:()=>e.unwrap(),checkpoint:()=>{let s=r,i=o,c=n;return()=>{e.truncate(s),r=s,o=i,n=c,n>0&&(t(e,o),Ce(e,n))}}}},Bl=(t,e,r)=>{let o=new Array(e),n=0;for(;n<e;){let s=r(),i=qt(t);if(i===0)throw new ge("Invalid RLE encoding: runLength must be positive");let c=e-n;if(i>c)throw new ge(`Invalid RLE encoding: runLength ${i} exceeds remaining ${c}`);for(let l=0;l<i;l++)o[n]=s,n++}return o},Vf=4096,vb=32,mn=1e3,Ab=1024*1024,ne=new Uint8Array(8192),Rt=new DataView(ne.buffer),G=0,Is=0,vl=!1,Pl=new Uint8Array(0),Kf=new DataView(Pl.buffer),_e=Pl,Sr=Kf,K=0,Qo=0,Vi=0,pt=globalThis.String.fromCharCode,Pf=Array.from({length:Vf},()=>{}),Ml=(t,e)=>{if(vl)throw new ge("Reentrant JSON encoding is not supported.");vl=!0,G=0;try{Rl(e),t.extend(ne.subarray(0,G))}finally{G=0,Is=0,vl=!1,ne.length>Ab&&(ne=new Uint8Array(8192),Rt=new DataView(ne.buffer))}},Ul=t=>{let e=t.unwrap();_e=e,Sr=new DataView(e.buffer,e.byteOffset,e.byteLength),K=0,Vi=e.length;try{let r=Ki();return t.shiftN(K),r}catch(r){throw r instanceof ge?r:new ge("Invalid MessagePack data")}finally{_e=Pl,Sr=Kf,K=0,Qo=0,Vi=0}},Rl=t=>{if(t===null){Os(192);return}switch(typeof t){case"string":Mf(t);return;case"number":{if(Object.is(t,-0)){Gt(9),ne[G++]=203,Rt.setFloat64(G,t),G+=8;return}if(t>>>0===t){t<128?Os(t):t<256?(Gt(2),ne[G++]=204,ne[G++]=t):t<65536?(Gt(3),ne[G++]=205,Rt.setUint16(G,t),G+=2):(Gt(5),ne[G++]=206,Rt.setUint32(G,t),G+=4);return}if(Number.isInteger(t)&&t>=-2147483648&&t<0){t>=-32?Os(256+t):t>=-128?(Gt(2),ne[G++]=208,Rt.setInt8(G++,t)):t>=-32768?(Gt(3),ne[G++]=209,Rt.setInt16(G,t),G+=2):(Gt(5),ne[G++]=210,Rt.setInt32(G,t),G+=4);return}Gt(9),ne[G++]=203,Rt.setFloat64(G,t),G+=8;return}case"boolean":Os(t?195:194);return;case"object":{if(Is>=mn)throw new ge(`JSON nesting exceeds the maximum depth of ${mn}.`);if(Is++,Array.isArray(t)){let o=t,n=o.length;Uf(n,144,220,221);for(let s of o)Rl(s);Is--;return}let e=t,r=Object.keys(e);Uf(r.length,128,222,223);for(let o of r)Mf(o),Rl(e[o]);Is--}}},Mf=t=>{let e=t.length,r=e<32?1:e<256?2:e<65536?3:5;Gt(5+e*3);let o=G;G+=r;for(let s=0;s<e;s++){let i=t.charCodeAt(s);if(i<128)ne[G++]=i;else if(i<2048)ne[G++]=i>>6|192,ne[G++]=i&63|128;else if((i&64512)===55296&&(t.charCodeAt(s+1)&64512)===56320){let c=t.charCodeAt(++s);i=65536+((i&1023)<<10)+(c&1023),ne[G++]=i>>18|240,ne[G++]=i>>12&63|128,ne[G++]=i>>6&63|128,ne[G++]=i&63|128}else ne[G++]=i>>12|224,ne[G++]=i>>6&63|128,ne[G++]=i&63|128}let n=G-o-r;if(Hf(n,"String byte length"),n<32){ne[o]=160|n;return}if(n<256){r===1&&(ne.copyWithin(o+2,o+1,G),G++),ne[o]=217,ne[o+1]=n;return}if(n<65536){if(r<3){let s=3-r;ne.copyWithin(o+3,o+r,G),G+=s}ne[o]=218,Rt.setUint16(o+1,n);return}if(r<5){let s=5-r;ne.copyWithin(o+5,o+r,G),G+=s}ne[o]=219,Rt.setUint32(o+1,n)},Uf=(t,e,r,o)=>{Hf(t,"Collection length"),t<16?Os(e|t):t<65536?(Gt(3),ne[G++]=r,Rt.setUint16(G,t),G+=2):(Gt(5),ne[G++]=o,Rt.setUint32(G,t),G+=4)},Os=t=>{Gt(1),ne[G++]=t},Gt=t=>{let e=G+t;if($o(e,"Encoded JSON value length"),e<=ne.length)return;let r=Math.max(ne.length*2,e);$o(r,"JSON encoder capacity");let o=ne;ne=new Uint8Array(r),ne.set(o.subarray(0,G)),Rt=new DataView(ne.buffer)},Hf=(t,e)=>{if(t>4294967295)throw new ge(`${e} exceeds the MessagePack uint32 limit.`)},Ki=()=>{let t=Cs();if(t<=127)return t;if(t<=143)return Cl(t-128);if(t<=159)return Al(t-144);if(t<=191)return fn(t-160);if(t>=224)return t-256;switch(t){case 192:return null;case 194:return!1;case 195:return!0;case 202:return Ff(4);case 203:return Ff(8);case 204:return Cs();case 205:return vs();case 206:return As();case 208:return Fr(1),Sr.getInt8(K++);case 209:{Fr(2);let e=Sr.getInt16(K);return K+=2,e}case 210:{Fr(4);let e=Sr.getInt32(K);return K+=4,e}case 217:return fn(Cs());case 218:return fn(vs());case 219:return fn(As());case 220:return Al(vs());case 221:return Al(As());case 222:return Cl(vs());case 223:return Cl(As());default:throw new ge(`Unsupported MessagePack marker 0x${t.toString(16).padStart(2,"0")}.`)}},Ff=t=>{Fr(t);let e=t===4?Sr.getFloat32(K):Sr.getFloat64(K);if(K+=t,!Number.isFinite(e))throw new ge("A decoded JSON number must be finite.");return e},fn=t=>{Fr(t);e:if(t<16){if(t===0)return"";let n=K,s=_e[K++];if((s&128)!==0){K=n;break e}if(t===1)return pt(s);let i=_e[K++];if((i&128)!==0){K=n;break e}if(t===2)return pt(s,i);let c=_e[K++];if((c&128)!==0){K=n;break e}if(t===3)return pt(s,i,c);let l=_e[K++];if((l&128)!==0){K=n;break e}if(t===4)return pt(s,i,c,l);let u=_e[K++];if((u&128)!==0){K=n;break e}if(t===5)return pt(s,i,c,l,u);let f=_e[K++];if((f&128)!==0){K=n;break e}if(t===6)return pt(s,i,c,l,u,f);let m=_e[K++];if((m&128)!==0){K=n;break e}if(t===7)return pt(s,i,c,l,u,f,m);let d=_e[K++];if((d&128)!==0){K=n;break e}if(t===8)return pt(s,i,c,l,u,f,m,d);let p=_e[K++];if((p&128)!==0){K=n;break e}if(t===9)return pt(s,i,c,l,u,f,m,d,p);let h=_e[K++];if((h&128)!==0){K=n;break e}if(t===10)return pt(s,i,c,l,u,f,m,d,p,h);let w=_e[K++];if((w&128)!==0){K=n;break e}if(t===11)return pt(s,i,c,l,u,f,m,d,p,h,w);let N=_e[K++];if((N&128)!==0){K=n;break e}if(t===12)return pt(s,i,c,l,u,f,m,d,p,h,w,N);let O=_e[K++];if((O&128)!==0){K=n;break e}if(t===13)return pt(s,i,c,l,u,f,m,d,p,h,w,N,O);let C=_e[K++];if((C&128)!==0){K=n;break e}if(t===14)return pt(s,i,c,l,u,f,m,d,p,h,w,N,O,C);let q=_e[K++];if((q&128)!==0){K=n;break e}return pt(s,i,c,l,u,f,m,d,p,h,w,N,O,C,q)}let e=K+t,r=[],o="";for(;K<e;){let n=_e[K++];if(n<128)r.push(n);else if(n>=194&&n<=223){Ll(e,1);let s=dn();r.push((n&31)<<6|s)}else if(n>=224&&n<=239){Ll(e,2);let s=_e[K];if(n===224&&s<160)throw new ge("Invalid UTF-8 string encoding.");let i=dn(),c=dn();r.push((n&15)<<12|i<<6|c)}else if(n>=240&&n<=244){Ll(e,3);let s=_e[K];if(n===240&&s<144||n===244&&s>143)throw new ge("Invalid UTF-8 string encoding.");let i=dn(),c=dn(),l=dn(),f=((n&7)<<18|i<<12|c<<6|l)-65536;r.push(55296|f>>10,56320|f&1023)}else throw new ge("Invalid UTF-8 string encoding.");r.length>=4096&&(o+=pt(...r),r.length=0)}return r.length>0&&(o+=pt(...r)),o},Al=t=>{if(Qo>=mn)throw new ge(`JSON nesting exceeds the maximum depth of ${mn}.`);if(t>Vi)throw new ge("Buffer parse ended prematurely");Vi-=t;let e=new Array(t);Qo++;for(let r=0;r<t;r++)e[r]=Ki();return Qo--,e},Cl=t=>{if(Qo>=mn)throw new ge(`JSON nesting exceeds the maximum depth of ${mn}.`);if(t>(_e.length-K)/2)throw new ge("Buffer parse ended prematurely");let e={};Qo++;for(let r=0;r<t;r++){let o=Cs(),n;if(o>=160&&o<=191)n=zi(o-160);else if(o===217)n=zi(Cs());else if(o===218)n=zi(vs());else if(o===219)n=zi(As());else throw K--,Ki(),new ge("A decoded JSON object key must be a string.");let s=Ki();n==="__proto__"?Object.defineProperty(e,n,{value:s,configurable:!0,enumerable:!0,writable:!0}):e[n]=s}return Qo--,e},zi=t=>{if(t>vb)return fn(t);Fr(t);let e=K,r=e+t,o=t>1?Sr.getUint16(e):t===1?_e[e]:0,n=(t<<5^o)&Vf-1,s=Pf[n];if(s?.bytes.length===t){let c=0;for(;c<t&&s.bytes[c]===_e[e+c];)c++;if(c===t)return K=r,s.value}let i=fn(t);return Pf[n]={bytes:_e.slice(e,r),value:i},i},dn=()=>{let t=_e[K++];if((t&192)!==128)throw new ge("Invalid UTF-8 string encoding.");return t&63},Ll=(t,e)=>{if(t-K<e)throw new ge("Invalid UTF-8 string encoding.")},Cs=()=>(Fr(1),_e[K++]),vs=()=>{Fr(2);let t=Sr.getUint16(K);return K+=2,t},As=()=>{Fr(4);let t=Sr.getUint32(K);return K+=4,t},Fr=t=>{if(_e.length-K<t)throw new ge("Buffer parse ended prematurely")},$o=(t,e)=>{if(!Number.isSafeInteger(t)||t<0)throw new ge(`${e} must be a non-negative safe integer.`)},Qf=(t,e)=>{if(t<e)throw new ge("Buffer parse ended prematurely")};var JT={B:1,KiB:1024,MiB:1024**2,GiB:1024**3,TiB:1024**4};var Gf=t=>{let e=t;return{get:()=>e,set:r=>{e=r},getAndSet:r=>{let o=e;return e=r,o},setAndGet:r=>(e=r,e),update:r=>{e=r(e)},getAndUpdate:r=>{let o=e;return e=r(e),o},updateAndGet:r=>(e=r(e),e),modify:r=>{let[o,n]=r(e);return e=n,o}}};var Jf=(t,e)=>{let r=e??Vp,o=Gf(t),n=new Set,s=i=>{if(r(i,o.get()))return;let c=[];for(let l of n)try{l()}catch(u){c.push(u)}if(c.length===1)throw c[0];if(c.length>1)throw new AggregateError(c,"Store listeners threw.")};return{get:o.get,subscribe:i=>(n.add(i),()=>{n.delete(i)}),set:i=>{let c=o.get();o.set(i),s(c)},getAndSet:i=>{let c=o.getAndSet(i);return s(c),c},setAndGet:i=>{let c=o.get();return o.set(i),s(c),o.get()},update:i=>{let c=o.get();o.update(i),s(c)},getAndUpdate:i=>{let c=o.getAndUpdate(i);return s(c),c},updateAndGet:i=>{let c=o.get();return o.updateAndGet(i),s(c),o.get()},modify:i=>{let c=o.get(),l=o.modify(i);return s(c),l},[Symbol.dispose]:()=>{n.clear()}}};var Xf=()=>{let t=Symbol("Time");function e(r){let o=Ql();return r==="DateIso"?hn(o):o}return{now:e,performance:{timeOrigin:performance.timeOrigin,now:()=>performance.now()},setTimeout:(r,o)=>Cb(t,r,o),clearTimeout:r=>{Lb(t,r)}}},Cb=(t,e,r)=>{let o=$l(r),n=!1,s;if(o<=Fl)s=setTimeout(()=>{n||(n=!0,e())},o);else{let i=Ql()+o,c=()=>{if(n)return;let l=i-Ql();if(l>0){s=setTimeout(c,Math.min(l,Fl));return}n=!0,e()};s=setTimeout(c,Fl)}return{owner:t,clear:()=>{n=!0,clearTimeout(s)}}},Fl=2**31-1,Ql=()=>po.orThrow(Date.now()),Lb=(t,e)=>{let r=e;ee(r.owner===t,"TimeoutId was created by another Time instance"),r.clear()};var Zf=0xffffffffffff,po=le("Millis",kf(Zf)(we)),Rs=kl(po),em=0,Rb=Zf-1,tm=t=>po.orNull(Math.max(0,Math.round(t)))??Rb,hn=t=>new Date(t).toISOString(),qs=(t,e)=>(ee(e>=t,"Performance end time must not precede start time"),e-t);function $l(t){if(typeof t=="number")return t;let e=parseFloat(t),r=t.endsWith("ms")?"ms":t.at(-1);return ee(r in Yf,`Unknown duration unit: ${r}`),po.orThrow(Math.round(e*Yf[r]))}var Yf={ms:1,s:1e3,m:6e4,h:36e5,d:864e5,w:6048e5,y:31536e6};var rm={trace:0,debug:1,log:2,info:3,warn:4,error:5,silent:6},Yi=({level:t="log",output:e=qb(),path:r=[],formatter:o}={})=>om({getInheritedLevel:()=>t,output:e,path:r,formatter:o}),om=({getInheritedLevel:t,output:e,path:r,formatter:o})=>{let n=null,s=()=>n??t(),i=l=>rm[l]>=rm[s()],c=l=>(...u)=>{i(l)&&e.write({method:l,path:r,args:u},o)};return{getLevel:s,setLevel:l=>{n=l},hasOwnLevel:()=>n!==null,child:l=>om({getInheritedLevel:s,output:e,path:[...r,l],formatter:o}),trace:c("trace"),debug:c("debug"),log:c("log"),info:c("info"),warn:c("warn"),error:c("error"),write:l=>{i(l.method)&&e.write(l,o)}}},qb=()=>({write:(t,e)=>{let r=e?e(t):t.args;globalThis.console[t.method==="trace"?"debug":t.method](...r)}});var nm=()=>{let t=Jf(null);return{write:t.set,entry:t}};var im=t=>Uint8Array.from(t.split(""),e=>e.charCodeAt(0)),Db=Lt(xr(im("expand 16-byte k"))),Wb=Lt(xr(im("expand 32-byte k")));function me(t,e){return t<<e|t>>>32-e}var Ds=64,Bb=16,jl=2**32-1,sm=Uint32Array.of();function Pb(t,e,r,o,n,s,i,c){let l=n.length,u=new Uint8Array(Ds),f=xr(u),m=Vt&&ms(n)&&ms(s),d=m?xr(n):sm,p=m?xr(s):sm;if(!Vt){for(let h=0;h<l;i++){if(t(e,r,o,f,i,c),Lt(f),i>=jl)throw new Error("arx: counter overflow");let w=Math.min(Ds,l-h);for(let N=0,O;N<w;N++)O=h+N,s[O]=n[O]^u[N];h+=w}return}for(let h=0;h<l;i++){if(t(e,r,o,f,i,c),i>=jl)throw new Error("arx: counter overflow");let w=Math.min(Ds,l-h);if(m&&w===Ds){let N=h/4;if(h%4!==0)throw new Error("arx: invalid block position");for(let O=0,C;O<Bb;O++)C=N+O,p[C]=d[C]^f[O];h+=Ds;continue}for(let N=0,O;N<w;N++)O=h+N,s[O]=n[O]^u[N];h+=w}}function am(t,e){let{allowShortKeys:r,extendNonceFn:o,counterLength:n,counterRight:s,rounds:i}=sd({allowShortKeys:!1,counterLength:8,counterRight:!1,rounds:20},e);if(typeof t!="function")throw new Error("core must be a function");return Ro(n),Ro(i),_i(s),_i(r),(c,l,u,f,m=0)=>{je(c,void 0,"key"),je(l,void 0,"nonce"),je(u,void 0,"data");let d=u.length,p=f!==void 0;if(f=fs(d,f,!1),p&&nd(u,f),Ro(m),m<0||m>=jl)throw new Error("arx: counter overflow");let h=[],w=c.length,N,O;if(w===32)h.push(N=sn(c)),O=Wb;else if(w===16&&r)N=new Uint8Array(32),N.set(c),N.set(c,16),O=Db,h.push(N);else throw je(c,32,"arx key"),new Error("invalid key size");(!Vt||!ms(l))&&h.push(l=sn(l));let C=xr(N);if(o){if(l.length!==24)throw new Error("arx: extended nonce must be 24 bytes");let L=l.subarray(0,16);if(Vt)o(O,C,xr(L),C);else{let W=Lt(Uint32Array.from(O));o(W,C,xr(L),C),Ct(W),Lt(C)}l=l.subarray(16)}else Vt||Lt(C);let q=16-n;if(q!==l.length)throw new Error(`arx: nonce must be ${q} or 16 bytes`);if(q!==12){let L=new Uint8Array(12);L.set(l,s?0:12-l.length),l=L,h.push(l)}let g=Lt(xr(l));try{return Pb(t,O,C,g,u,f,m,i),f}finally{Ct(...h)}}}function dt(t,e){return t[e++]&255|(t[e++]&255)<<8}var zl=class{blockLen=16;outputLen=16;buffer=new Uint8Array(16);r=new Uint16Array(10);h=new Uint16Array(10);pad=new Uint16Array(8);pos=0;finished=!1;destroyed=!1;constructor(e){e=sn(je(e,32,"key"));let r=dt(e,0),o=dt(e,2),n=dt(e,4),s=dt(e,6),i=dt(e,8),c=dt(e,10),l=dt(e,12),u=dt(e,14);this.r[0]=r&8191,this.r[1]=(r>>>13|o<<3)&8191,this.r[2]=(o>>>10|n<<6)&7939,this.r[3]=(n>>>7|s<<9)&8191,this.r[4]=(s>>>4|i<<12)&255,this.r[5]=i>>>1&8190,this.r[6]=(i>>>14|c<<2)&8191,this.r[7]=(c>>>11|l<<5)&8065,this.r[8]=(l>>>8|u<<8)&8191,this.r[9]=u>>>5&127;for(let f=0;f<8;f++)this.pad[f]=dt(e,16+2*f)}process(e,r,o=!1){let n=o?0:2048,{h:s,r:i}=this,c=i[0],l=i[1],u=i[2],f=i[3],m=i[4],d=i[5],p=i[6],h=i[7],w=i[8],N=i[9],O=dt(e,r+0),C=dt(e,r+2),q=dt(e,r+4),g=dt(e,r+6),L=dt(e,r+8),W=dt(e,r+10),R=dt(e,r+12),E=dt(e,r+14),b=s[0]+(O&8191),B=s[1]+((O>>>13|C<<3)&8191),y=s[2]+((C>>>10|q<<6)&8191),x=s[3]+((q>>>7|g<<9)&8191),_=s[4]+((g>>>4|L<<12)&8191),A=s[5]+(L>>>1&8191),P=s[6]+((L>>>14|W<<2)&8191),M=s[7]+((W>>>11|R<<5)&8191),F=s[8]+((R>>>8|E<<8)&8191),V=s[9]+(E>>>5|n),T=0,D=T+b*c+B*(5*N)+y*(5*w)+x*(5*h)+_*(5*p);T=D>>>13,D&=8191,D+=A*(5*d)+P*(5*m)+M*(5*f)+F*(5*u)+V*(5*l),T+=D>>>13,D&=8191;let S=T+b*l+B*c+y*(5*N)+x*(5*w)+_*(5*h);T=S>>>13,S&=8191,S+=A*(5*p)+P*(5*d)+M*(5*m)+F*(5*f)+V*(5*u),T+=S>>>13,S&=8191;let k=T+b*u+B*l+y*c+x*(5*N)+_*(5*w);T=k>>>13,k&=8191,k+=A*(5*h)+P*(5*p)+M*(5*d)+F*(5*m)+V*(5*f),T+=k>>>13,k&=8191;let $=T+b*f+B*u+y*l+x*c+_*(5*N);T=$>>>13,$&=8191,$+=A*(5*w)+P*(5*h)+M*(5*p)+F*(5*d)+V*(5*m),T+=$>>>13,$&=8191;let j=T+b*m+B*f+y*u+x*l+_*c;T=j>>>13,j&=8191,j+=A*(5*N)+P*(5*w)+M*(5*h)+F*(5*p)+V*(5*d),T+=j>>>13,j&=8191;let H=T+b*d+B*m+y*f+x*u+_*l;T=H>>>13,H&=8191,H+=A*c+P*(5*N)+M*(5*w)+F*(5*h)+V*(5*p),T+=H>>>13,H&=8191;let Y=T+b*p+B*d+y*m+x*f+_*u;T=Y>>>13,Y&=8191,Y+=A*l+P*c+M*(5*N)+F*(5*w)+V*(5*h),T+=Y>>>13,Y&=8191;let Z=T+b*h+B*p+y*d+x*m+_*f;T=Z>>>13,Z&=8191,Z+=A*u+P*l+M*c+F*(5*N)+V*(5*w),T+=Z>>>13,Z&=8191;let de=T+b*w+B*h+y*p+x*d+_*m;T=de>>>13,de&=8191,de+=A*f+P*u+M*l+F*c+V*(5*N),T+=de>>>13,de&=8191;let De=T+b*N+B*w+y*h+x*p+_*d;T=De>>>13,De&=8191,De+=A*m+P*f+M*u+F*l+V*c,T+=De>>>13,De&=8191,T=(T<<2)+T|0,T=T+D|0,D=T&8191,T=T>>>13,S+=T,s[0]=D,s[1]=S,s[2]=k,s[3]=$,s[4]=j,s[5]=H,s[6]=Y,s[7]=Z,s[8]=de,s[9]=De}finalize(){let{h:e,pad:r}=this,o=new Uint16Array(10),n=e[1]>>>13;e[1]&=8191;for(let c=2;c<10;c++)e[c]+=n,n=e[c]>>>13,e[c]&=8191;e[0]+=n*5,n=e[0]>>>13,e[0]&=8191,e[1]+=n,n=e[1]>>>13,e[1]&=8191,e[2]+=n,o[0]=e[0]+5,n=o[0]>>>13,o[0]&=8191;for(let c=1;c<10;c++)o[c]=e[c]+n,n=o[c]>>>13,o[c]&=8191;o[9]-=8192;let s=(n^1)-1;for(let c=0;c<10;c++)o[c]&=s;s=~s;for(let c=0;c<10;c++)e[c]=e[c]&s|o[c];e[0]=(e[0]|e[1]<<13)&65535,e[1]=(e[1]>>>3|e[2]<<10)&65535,e[2]=(e[2]>>>6|e[3]<<7)&65535,e[3]=(e[3]>>>9|e[4]<<4)&65535,e[4]=(e[4]>>>12|e[5]<<1|e[6]<<14)&65535,e[5]=(e[6]>>>2|e[7]<<11)&65535,e[6]=(e[7]>>>5|e[8]<<8)&65535,e[7]=(e[8]>>>8|e[9]<<5)&65535;let i=e[0]+r[0];e[0]=i&65535;for(let c=1;c<8;c++)i=(e[c]+r[c]|0)+(i>>>16)|0,e[c]=i&65535;Ct(o)}update(e){Yc(this),je(e),e=sn(e);let{buffer:r,blockLen:o}=this,n=e.length;for(let s=0;s<n;){let i=Math.min(o-this.pos,n-s);if(i===o){for(;o<=n-s;s+=o)this.process(e,s);continue}r.set(e.subarray(s,s+i),this.pos),this.pos+=i,s+=i,this.pos===o&&(this.process(r,0,!1),this.pos=0)}return this}destroy(){this.destroyed=!0,Ct(this.h,this.r,this.buffer,this.pad)}digestInto(e){Yc(this),Xp(e,this),this.finished=!0;let{buffer:r,h:o}=this,{pos:n}=this;if(n){for(r[n++]=1;n<16;n++)r[n]=0;this.process(r,0,!0)}this.finalize();let s=0;for(let i=0;i<8;i++)e[s++]=o[i]>>>0,e[s++]=o[i]>>>8}digest(){let{buffer:e,outputLen:r}=this;this.digestInto(e);let o=e.slice(0,r);return this.destroy(),o}},cm=ad(32,t=>new zl(t));function pm(t,e,r,o,n,s=20){let i=t[0],c=t[1],l=t[2],u=t[3],f=e[0],m=e[1],d=e[2],p=e[3],h=e[4],w=e[5],N=e[6],O=e[7],C=n,q=r[0],g=r[1],L=r[2],W=i,R=c,E=l,b=u,B=f,y=m,x=d,_=p,A=h,P=w,M=N,F=O,V=C,T=q,D=g,S=L;for(let $=0;$<s;$+=2)W=W+B|0,V=me(V^W,16),A=A+V|0,B=me(B^A,12),W=W+B|0,V=me(V^W,8),A=A+V|0,B=me(B^A,7),R=R+y|0,T=me(T^R,16),P=P+T|0,y=me(y^P,12),R=R+y|0,T=me(T^R,8),P=P+T|0,y=me(y^P,7),E=E+x|0,D=me(D^E,16),M=M+D|0,x=me(x^M,12),E=E+x|0,D=me(D^E,8),M=M+D|0,x=me(x^M,7),b=b+_|0,S=me(S^b,16),F=F+S|0,_=me(_^F,12),b=b+_|0,S=me(S^b,8),F=F+S|0,_=me(_^F,7),W=W+y|0,S=me(S^W,16),M=M+S|0,y=me(y^M,12),W=W+y|0,S=me(S^W,8),M=M+S|0,y=me(y^M,7),R=R+x|0,V=me(V^R,16),F=F+V|0,x=me(x^F,12),R=R+x|0,V=me(V^R,8),F=F+V|0,x=me(x^F,7),E=E+_|0,T=me(T^E,16),A=A+T|0,_=me(_^A,12),E=E+_|0,T=me(T^E,8),A=A+T|0,_=me(_^A,7),b=b+B|0,D=me(D^b,16),P=P+D|0,B=me(B^P,12),b=b+B|0,D=me(D^b,8),P=P+D|0,B=me(B^P,7);let k=0;o[k++]=i+W|0,o[k++]=c+R|0,o[k++]=l+E|0,o[k++]=u+b|0,o[k++]=f+B|0,o[k++]=m+y|0,o[k++]=d+x|0,o[k++]=p+_|0,o[k++]=h+A|0,o[k++]=w+P|0,o[k++]=N+M|0,o[k++]=O+F|0,o[k++]=C+V|0,o[k++]=q+T|0,o[k++]=g+D|0,o[k++]=L+S|0}function Mb(t,e,r,o){let n=Vt?t:Lt(t.slice(0,4)),s=Vt?e:Lt(e.slice(0,8)),i=Vt?r:Lt(r.slice(0,4)),c=new Uint32Array(16);pm(n,s,i.subarray(1),c,i[0]);let l=0;o[l++]=c[0]-n[0]|0,o[l++]=c[1]-n[1]|0,o[l++]=c[2]-n[2]|0,o[l++]=c[3]-n[3]|0,o[l++]=c[12]-i[0]|0,o[l++]=c[13]-i[1]|0,o[l++]=c[14]-i[2]|0,o[l++]=c[15]-i[3]|0,Lt(o),Vt||Ct(n,s,i),Ct(c)}var Ub=am(pm,{counterRight:!1,counterLength:8,extendNonceFn:Mb,allowShortKeys:!1});var Fb=new Uint8Array(16),lm=(t,e)=>{t.update(e);let r=e.length%16;r&&t.update(Fb.subarray(r))},Qb=new Uint8Array(32);function um(t,e,r,o,n){n!==void 0&&je(n,void 0,"AAD");let s=t(e,r,Qb),i=ld(o.length,n?n.length:0,!0),c=cm.create(s);n&&lm(c,n),lm(c,o),c.update(i);let l=c.digest();return Ct(s,i),l}var $b=t=>(e,r,o)=>({encrypt(s,i){let c=s.length;i=fs(c+16,i,!1),i.set(s);let l=i.subarray(0,-16);t(e,r,l,l,1);let u=um(t,e,r,l,o);return i.set(u,c),Ct(u),i},decrypt(s,i){i=fs(s.length-16,i,!1);let c=s.subarray(0,-16),l=s.subarray(-16),u=um(t,e,r,c,o);if(!id(l,u))throw Ct(u),new Error("invalid tag");return i.set(s.subarray(0,-16)),t(e,r,i,i,1),Ct(u),i}});var Vl=cd({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},$b(Ub));var Ws=le("Entropy",Nr),dm=or(16)(Ws),fm=or(20)(Ws),mm=or(24)(Ws),hm=or(28)(Ws),ym=or(32)(Ws);var Xi=()=>({create:ol});var xm=(t,e)=>{let r=ll(Ai,tl("Symmetric key seed"),t);for(let o of e){let n=typeof o=="number"?o.toString():o;r=jb(n,r)}return r.slice(32,64)},jb=(t,e)=>{let r=tl(t),o=new globalThis.Uint8Array(r.byteLength+1);return o[0]=0,o.set(r,1),ll(Ai,e.slice(0,32),o)};var Bs=24;var zb=(t,e,r)=>ie(()=>Vl(r,e).decrypt(t),o=>({type:"DecryptWithXChaCha20Poly1305Error",error:o})),gm=()=>({encrypt:(t,e,r)=>Vl(r,e).encrypt(t),decrypt:zb}),Kl=t=>{if(ee(t<=2**53-2**46,"The length exceeds 2^53 - 2^46, whose padded length would exceed Number.MAX_SAFE_INTEGER."),t===0)return Ur;let e=Math.floor(t/2**32),r=e>0?63-Math.clz32(e):31-Math.clz32(t),o=32-Math.clz32(r),n=2**Math.max(0,r-o);return Math.ceil(t/n)*n},bm=t=>{let r=Kl(t)-t;return new globalThis.Uint8Array(r)};var wm=t=>{if(typeof globalThis.FinalizationRegistry!="function")return Hl;let e=Vb(t),r=new globalThis.FinalizationRegistry(o=>{e(o)});return{track:(o,n,s)=>{r.register(o,{...n,stack:new Error().stack},s)},untrack:o=>{r.unregister(o)}}},Hl={track:Et,untrack:Et},Vb=t=>e=>e.isLeaked()?(t.console.warn(`${e.name} was garbage-collected without cleanup. Tracked at:`,e.stack),!0):!1;var Ps=t=>t+1;var Nm=(t,e=16,r=2)=>{let o=e*r;if(ee(Number.isSafeInteger(o),"numberOfBuckets times minNumberOfItemsPerBucket exceeds Number.MAX_SAFE_INTEGER."),t<o)return v(o);let n=[],s=Math.floor(t/e),i=t%e,c=0;for(let l=0;l<e;l++){let u=l<i,f=s+(u?1:0);c+=f,n.push(c)}return I(n)};var Em=()=>({next:()=>Math.random()});var Sm=new Set;var Om=function(t,e,r){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var o,n;if(r){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");o=e[Symbol.asyncDispose]}if(o===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");o=e[Symbol.dispose],r&&(n=o)}if(typeof o!="function")throw new TypeError("Object not disposable.");n&&(o=function(){try{n.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:o,async:r})}else r&&t.stack.push({async:!0});return e},vm=(function(t){return function(e){function r(i){e.error=e.hasError?new t(i,e.error,"An error was suppressed during disposal."):i,e.hasError=!0}var o,n=0;function s(){for(;o=e.stack.pop();)try{if(!o.async&&n===1)return n=0,e.stack.push(o),Promise.resolve().then(s);if(o.dispose){var i=o.dispose.call(o.value);if(o.async)return n|=2,Promise.resolve(i).then(s,function(c){return r(c),s()})}else n|=1}catch(c){r(c)}if(n===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,r){var o=new Error(r);return o.name="SuppressedError",o.error=t,o.suppressed=e,o}),Hb=Ht({type:We},pn(We,ln)),fo=qf("AbortError",{reason:Hb}),Zi=t=>({type:"AbortError",reason:t}),Gb={type:"RunDisposedAbortReason"},Jb=Zi(Gb),Tm={type:"ExplicitAbortReason"};var Yb=t=>({type:"PanicAbortReason",defect:t}),ea=t=>{queueMicrotask(()=>{throw t})},Xb=({console:t=Yi()}={})=>({console:t,leakDetector:dl?wm({console:t}):Hl,nativeFetch:globalThis.fetch.bind(globalThis),randomBytes:Xi(),random:Em(),reportDefect:ea,time:Xf()}),Gl=t=>Am({...Xb(t),...t});var Zb=globalThis;var ew=Symbol("evolu.Task.meta"),_m=0,tw={type:"Running"},Am=(t,e,r,o)=>{let n=o?.abortBehavior;n!==void 0&&n!=="unabortable"&&ee(e?.restoreTokens.has(n.restoreToken)===!0,"restore is only valid inside the unabortableMask that created it");let s=e?.abortMask??_m,i=n===void 0?s:n==="unabortable"?Ps(s):n.abortMask,c=tw,l=c,u,f,m=new Map,d=new AbortController,p=new AbortController,h,w,N,O=y=>{try{t.reportDefect(y)}catch(x){ea(new AggregateError([y,x],"ReportDefect failed while reporting a defect"))}},C=y=>{try{if(!t.runConfig?.eventsEnabled.get())return;let x={id:b.id,timestamp:B.deps.time.now(),data:y};for(let _=b;_;_=_.parent)try{_.onEvent?.(x)}catch(A){O(A)}}catch(x){O(x)}},q=()=>{l!==c&&(l=c,C({type:"StateChanged",state:c}))},g=()=>({request:d.signal.reason.reason,observed:p.signal.aborted?p.signal.reason.reason:null}),L=(y=Tm)=>{d.signal.aborted||(R(Zi(y),i===_m),q())},W=y=>{if(u??=y,h)return h;let x=()=>(u??=I(I()),c={type:"Settled",abort:g(),exit:u},q(),u),_=w;_?h=Promise.all(m.values()).then(async()=>{try{await _.disposeAsync()}catch(M){N=km(M)??B.panic(M),u??=v(N)}return x()}):h=Promise.all(m.values()).then(x);let A=u?.ok===!1?u.error:Jb,{aborted:P}=p.signal;return R(A,!0),P||q(),h},R=(y,x)=>{d.signal.aborted||(c={type:"Aborted",abort:{request:y.reason,observed:null}},d.abort(y)),x&&!p.signal.aborted&&(c={type:"Aborted",abort:{request:d.signal.reason.reason,observed:y.reason}},p.abort(y))},E=y=>y===void 0?t:{console:t.console,leakDetector:t.leakDetector,nativeFetch:t.nativeFetch,randomBytes:t.randomBytes,random:t.random,reportDefect:t.reportDefect,time:t.time,...t.runConfig&&{runConfig:t.runConfig},...y},b=((y,x,{abortable:_=!1}={})=>{Co({disposed:!!h});let A=y[ew],P=Am(E(x),b,B,A),M=Promise.withResolvers();m.set(P,M.promise),C({type:"ChildAdded",childId:P.id});let F=()=>{P.requestAbort(b.requestAbortSignal.reason.reason)};b.requestAbortSignal.aborted?F():b.requestAbortSignal.addEventListener("abort",F,{once:!0,signal:P.requestAbortSignal});let T=(async()=>{let D;try{let k=A?.abortBehavior==="unabortable"?P.requestAbortSignal:P.signal,$=Zb.scheduler,j;A?.priority&&$?.postTask?j=await $.postTask(()=>(k.throwIfAborted(),y(P)),{priority:A.priority,signal:k}):(k.throwIfAborted(),j=await y(P)),ee(dl?Rf.is(j):typeof j?.ok=="boolean","Task must return Result."),D=I(j)}catch(k){D=v(km(k)??B.panic(k))}let S=await P.dispose(D);if(m.delete(P),C({type:"ChildRemoved",childId:P.id}),M.resolve(),S.ok)return S.value;if(_)return v(S.error);throw T.catch(Et),S.error})();if(T.run=P,_){let D=T;D.abort=P.requestAbort,D[Symbol.asyncDispose]=async()=>{D.abort(),await D}}return T}),B=r??b;return b.orThrow=(async(y,x)=>oo(await b(y,x))),b.ok=(async(y,x)=>ki(await b(y,x))),b.abortable=((y,x)=>b(y,x,{abortable:!0})),b.daemon=((y,x)=>(Co({disposed:!!h}),b.requestAbortSignal.throwIfAborted(),B.abortable(y,E(x)))),b.create=(y=>b.daemon(async x=>(await x.abortable(sw),I()),y).run),b.id=Sf(t),b.parent=e??null,b.deps=t,b.signal=p.signal,b.requestAbortSignal=d.signal,b.onAbort=y=>{let x=()=>{try{y(b.signal.reason)}catch(_){B.panic(_)}};return b.signal.aborted?(x(),null):(b.signal.addEventListener("abort",x,{once:!0}),{[Symbol.dispose]:()=>{b.signal.removeEventListener("abort",x)}})},b.getState=()=>c,b.snapshot=()=>{let y=Array.from(m.keys(),x=>x.snapshot());return(f?.state!==c||!Hp(f.children,y))&&(f={id:b.id,state:c,children:y,abortMask:i}),f},b.onEvent=void 0,b.defer=y=>{Co({disposed:!!h}),(w??=new AsyncDisposableStack).defer(y)},b.abort=(y=Tm)=>{h||W(v(Zi(y)))},b.panic=y=>{let x=Zi(Yb(y));return O(x),B.dispose(v(x)),x},b[Symbol.dispose]=()=>{W()},b[Symbol.asyncDispose]=async()=>{if(await W(),N)throw N},b.abortMask=i,b.restoreTokens=e?.restoreTokens??Sm,b.requestAbort=L,b.dispose=W,b},km=t=>{try{let e=[t];for(;e.length>0;){let o=e.pop();if(Im(o))e.push(o.error,o.suppressed);else if(!fo.is(o))return null}let r=t;for(;Im(r);)r=r.error;return r}catch{return null}},Im=t=>Object.prototype.toString.call(t)==="[object Error]"&&t.name==="SuppressedError";var yn=t=>e=>{let{promise:r,resolve:o,reject:n}=Promise.withResolvers(),s=t({run:e,resolve:o,reject:n});return e.onAbort(i=>{n(i),s?.()}),r};var Jl=t=>yn(({run:{deps:e},resolve:r})=>{let o=e.time.setTimeout(()=>r(I()),t);return()=>e.time.clearTimeout(o)}),Yl=(t,e)=>ow([t,async r=>(await r.ok(Jl(e)),v(rw))]);var rw={type:"TimeoutError"};var ow=t=>async e=>{let r;return await e(nw(t,o=>(r=o,"stop"),{concurrency:t.length})),Te(r),r};var nw=(t,e,r={})=>async o=>{let n={stack:[],error:void 0,hasError:!1};try{Ao(t);let s=new Promise(Et),i=Promise.withResolvers(),c=Om(n,o.onAbort(i.reject),!1),l=!1,u=0,f=Math.min(r.concurrency??_s,t.length),m=f,d=async()=>{try{for(;!l&&u<t.length;){let p=u;u+=1;let h=await o(t[p]);if(l)break;o.signal.throwIfAborted();let w=e(h,p);o.signal.throwIfAborted(),w==="stop"&&(l=!0,i.resolve())}}catch(p){throw l=!0,p}return m-=1,m===0&&i.resolve(),await s};return await Promise.race([...Array.from({length:f},d),i.promise]),I()}catch(s){n.error=s,n.hasError=!0}finally{vm(n)}};var sw=async t=>{let e={stack:[],error:void 0,hasError:!1};try{let r=Promise.withResolvers(),o=Om(e,t.onAbort(r.reject),!1);return await r.promise}catch(r){e.error=r,e.hasError=!0}finally{vm(e)}};var ze=t=>{let e=new Map,r=n=>{if(n instanceof Error)return o(n);if(Array.isArray(n)){let s=e.get(n);if(s!==void 0)return s;let i=[];e.set(n,i);for(let c of n)i.push(r(c));return i}try{return structuredClone(n),n}catch{return te(n)}},o=n=>{let s=e.get(n);if(s!==void 0)return s;let i={};e.set(n,i);for(let c of Object.getOwnPropertyNames(n)){let l=n[c];typeof l!="function"&&(i[c]=r(l))}for(let c of["name","message","stack"]){let l=n[c];l!==void 0&&!(c in i)&&(i[c]=l)}return i};if(t instanceof Error)return{type:"UnknownError",error:o(t)};try{return{type:"UnknownError",error:structuredClone(t)}}catch{try{return{type:"UnknownError",error:String(t)}}catch{return{type:"UnknownError",error:"[Unserializable Object]"}}}},Ms=t=>{let e=fo.is(t)&&t.reason.type==="PanicAbortReason"?t.reason.defect:t,r=Object.prototype.toString.call(e);if(r==="[object DOMException]"){let{name:o,message:n}=e;return new Error(`${o}: ${n}`,{cause:e})}return e instanceof Error||r==="[object Error]"?e:new Error(`Defect: ${te(e)}`,{cause:t})};var Cm=t=>async e=>{let r=Promise.withResolvers(),o=Promise.withResolvers(),n=e.deps.lockManager.request(Zl(t),{mode:"exclusive",signal:e.signal},async()=>{if(e.signal.aborted){r.reject(e.signal.reason);return}r.resolve(),await o.promise});return n.catch(r.reject),await r.promise,I({[Symbol.asyncDispose]:async()=>{o.resolve(),await n}})},Xl=t=>(e,r)=>{let o=new AbortController,n=null;return t.lockManager.request(Zl(e),{mode:"exclusive",signal:o.signal},async()=>{if(o.signal.aborted)return;let i=Promise.withResolvers();n=i.resolve,r(),await i.promise}).catch(Et),{[Symbol.dispose]:()=>{o.abort(),n?.()}}},ta=t=>async e=>{let{held:r=[]}=await t.lockManager.query(),o=Zl(e);return r.some(n=>n.name===o)},Zl=t=>`evolu-leaderlock-${t}`;var eu=function(t,e,r){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var o,n;if(r){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");o=e[Symbol.asyncDispose]}if(o===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");o=e[Symbol.dispose],r&&(n=o)}if(typeof o!="function")throw new TypeError("Object not disposable.");n&&(o=function(){try{n.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:o,async:r})}else r&&t.stack.push({async:!0});return e},tu=(function(t){return function(e){function r(i){e.error=e.hasError?new t(i,e.error,"An error was suppressed during disposal."):i,e.hasError=!0}var o,n=0;function s(){for(;o=e.stack.pop();)try{if(!o.async&&n===1)return n=0,e.stack.push(o),Promise.resolve().then(s);if(o.dispose){var i=o.dispose.call(o.value);if(o.async)return n|=2,Promise.resolve(i).then(s,function(c){return r(c),s()})}else n|=1}catch(c){r(c)}if(n===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,r){var o=new Error(r);return o.name="SuppressedError",o.error=t,o.suppressed=e,o}),xn="10s",gn=Mo(Ts,wl,We,Nr);var Lm=t=>{let[e,r,o]=JSON.parse(t),n=r.map(([i,c])=>i==="b"?Hi(c):c),s=o.length?Object.fromEntries(o):void 0;return{sql:e,parameters:n,...s!==void 0&&{options:s}}},ru=(t,e)=>async r=>{let o={stack:[],error:void 0,hasError:!1};try{let{createSqliteDriver:n,time:s}=r.deps,i=r.deps.console.child("sql"),c=eu(o,new AsyncDisposableStack,!0),l=c.use(await r.ok(n(t,e)));i.debug("SQLite driver created");let u=new Map,f=new Map;c.defer(()=>{let p={stack:[],error:void 0,hasError:!1};try{let h=eu(p,new DisposableStack,!1);h.defer(()=>{u.clear(),f.clear()});for(let w of u.values())h.use(w);for(let w of f.values())for(let{statement:N}of w.values())h.use(N)}catch(h){p.error=h,p.hasError=!0}finally{tu(p)}});let m=(p,h)=>{let w=u.get(p);return w===void 0&&(w=l.prepare(p),u.set(p,w)),w.exec(h)},d=(p,h)=>{i.trace({query:p});let w=p.options?.logQueryExecutionTime===!0?s.performance.now():null,N=h();if(w!==null){let O=qs(w,s.performance.now());i.log("[logQueryExecutionTime]",{query:p,duration:`${O.toFixed(3)}ms`})}if(p.options?.logExplainQueryPlan){let O=l.exec({...p,sql:`EXPLAIN QUERY PLAN ${p.sql}`});i.log("[logExplainQueryPlan]",p),i.log(iw(O.rows))}return N};return I(Nt({exec:p=>{let h=d(p,()=>p.options?.prepare===!0?m(p.sql,p.parameters):l.exec(p));return i.trace({result:h}),h},prepared:(p,...h)=>{let w=[],N="";for(let g=0;g<h.length;g++){let L=h[g];typeof L=="object"&&L!=null&&"type"in L?N+=`${g}:${L.sql.length}:${L.sql}`:w.push(typeof L=="number"?Ts.orThrow(L):L)}let O=f.get(p),C=O?.get(N);if(C===void 0){let g=U(p,...h).sql;C={sql:g,statement:l.prepare(g)},O===void 0&&(O=new Map,f.set(p,O)),O.set(N,C)}i.trace({query:{sql:C.sql,parameters:w}});let q=C.statement.exec(w);return i.trace({result:q}),q},iterate:(p,h)=>{d(p,()=>{l.iterate(p,h)})},transaction:(p=>{let h={stack:[],error:void 0,hasError:!1};try{i.trace("begin"),m("begin;",[]);let w=eu(h,new DisposableStack,!1),N=!0;w.defer(()=>{N&&(i.trace("rollback"),m("rollback;",[]))});let O=p();return O!=null&&!O.ok||(i.trace("commit"),m("commit;",[]),N=!1),O}catch(w){h.error=w,h.hasError=!0}finally{tu(h)}}),export:()=>l.export()},c))}catch(n){o.error=n,o.hasError=!0}finally{let n=tu(o);n&&await n}};var iw=t=>t.map(e=>{let r=e.parent,o=0;do{let n=t.find(s=>s.id===r);if(!n)break;r=n.parent,o++}while(!0);return`${"  ".repeat(o)}${e.detail}`}).join(`
`),U=(t,...e)=>{let r="",o=[];for(let n=0;n<t.length;n++)if(r+=t[n],n<e.length){let s=e[n];typeof s=="object"&&s!=null&&"type"in s?r+=s.sql:(r+="?",o.push(typeof s=="number"?Ts.orThrow(s):s))}return{sql:r.trim(),parameters:o}};U.identifier=t=>({type:"SqlIdentifier",sql:`"${t.replaceAll('"','""')}"`});U.raw=t=>({type:"RawSql",sql:t});var ou=Si({name:ds,sql:ds});var ra=t=>({excludeIndexNamePrefix:e}={})=>{let r=$e();t.sqlite.exec(U`
      select
        sqlite_master.name as tableName,
        table_info.name as columnName
      from sqlite_master
      join pragma_table_info(sqlite_master.name) as table_info;
    `).rows.forEach(({tableName:l,columnName:u})=>{(r[l]??=new Set).add(u)});let n=e?.replaceAll("'","''"),s=n!=null?` and substr(name, 1, length('${n}')) <> '${n}'`:"",c=t.sqlite.exec(U`
        select name, sql
        from sqlite_master
        where
          type = 'index'
          and substr(name, 1, 7) <> 'sqlite_'
          ${U.raw(s)};
      `).rows.map(l=>({name:l.name,sql:l.sql.replace("CREATE INDEX","create index").replace("CREATE UNIQUE INDEX","create unique index")}));return{tables:r,indexes:c}};var oa=Mo(0,1),Rm=1,aw=0,qm=t=>t?Rm:aw,Dm=t=>t===Rm;var Wm=t=>(e,r)=>e===r?0:t(e,r)?-1:1;var na=Wm((t,e)=>t<e),nu=Wm((t,e)=>t<e);var sa=(t,e)=>{if(t.byteLength>e.byteLength)return 1;if(t.byteLength<e.byteLength)return-1;for(let r=0;r<t.byteLength;r++){if(t[r]<e[r])return-1;if(t[r]>e[r])return 1}return 0};var jo=le("OwnerId",Er),Bm=le("OwnerIdBytes",$i),mo=t=>Uo(t),Us=t=>Fo(t),Pm=we.orThrow(16);var su=le("OwnerSecret",Mo(dm,fm,mm,hm,ym)),Mm=t=>t.randomBytes.create(32);var Um=t=>ul(t,Li),iu=t=>Us(xm(t,["Evolu","OwnerIdBytes"]).slice(0,16));var Fm=3e4;var cw=le("DeviceSecretKeyId",Nl(1)(El(1023)(Nr))),lw=le("WrappedDeviceSecret",or(72)(Nr));var uw="_evolu_wrappedDeviceSecret",P_={[uw]:{id:Er,keyId:cw,wrappedSecret:Mr(lw)}},ia="_evolu_appOwner",M_={[ia]:{id:jo,secret:su,name:Mr(Sl),lastOpenedAt:Mr(co)}};function Dt(t){return typeof t>"u"||t===void 0}function re(t){return typeof t=="string"}function ho(t){return typeof t=="number"}function zo(t){return typeof t=="boolean"}function bn(t){return t===null}function Qm(t){return t instanceof Date}function wn(t){return typeof t=="bigint"}function Re(t){return typeof t=="function"}function et(t){return typeof t=="object"&&t!==null}function a(t){return Object.freeze(t)}function Fs(t){return gt(t)?t:[t]}function gt(t){return Array.isArray(t)}function ot(t){return t}function $m(t){return t instanceof Error?t.message:String(t)}var pe=a({is(t){return t.kind==="AlterTableNode"},create(t){return a({kind:"AlterTableNode",table:t})},cloneWithTableProps(t,e){return a({...t,...e})},cloneWithColumnAlteration(t,e){return a({...t,columnAlterations:t.columnAlterations?[...t.columnAlterations,e]:[e]})}});var J=a({is(t){return t.kind==="IdentifierNode"},create(t){return a({kind:"IdentifierNode",name:t})}});var nr=a({is(t){return t.kind==="CreateIndexNode"},create(t){return a({kind:"CreateIndexNode",name:J.create(t)})},cloneWith(t,e){return a({...t,...e})},cloneWithColumns(t,e){return a({...t,columns:[...t.columns||[],...e]})}});var aa=a({is(t){return t.kind==="CreateSchemaNode"},create(t,e){return a({kind:"CreateSchemaNode",schema:J.create(t),...e})},cloneWith(t,e){return a({...t,...e})}});var jm=["preserve rows","delete rows","drop"],nt=a({is(t){return t.kind==="CreateTableNode"},create(t){return a({kind:"CreateTableNode",table:t,columns:a([])})},cloneWithColumn(t,e){return a({...t,columns:a([...t.columns,e])})},cloneWithConstraint(t,e){return a({...t,constraints:t.constraints?a([...t.constraints,e]):a([e])})},cloneWithIndex(t,e){return a({...t,indexes:t.indexes?a([...t.indexes,e]):a([e])})},cloneWithFrontModifier(t,e){return a({...t,frontModifiers:t.frontModifiers?a([...t.frontModifiers,e]):a([e])})},cloneWithEndModifier(t,e){return a({...t,endModifiers:t.endModifiers?a([...t.endModifiers,e]):a([e])})},cloneWith(t,e){return a({...t,...e})}});var bt=a({is(t){return t.kind==="SchemableIdentifierNode"},create(t){return a({kind:"SchemableIdentifierNode",identifier:J.create(t)})},createWithSchema(t,e){return a({kind:"SchemableIdentifierNode",schema:J.create(t),identifier:J.create(e)})}});var yo=a({is(t){return t.kind==="DropIndexNode"},create(t,e){return a({kind:"DropIndexNode",name:bt.create(t),...e})},cloneWith(t,e){return a({...t,...e})}});var Qs=a({is(t){return t.kind==="DropSchemaNode"},create(t,e){return a({kind:"DropSchemaNode",schema:J.create(t),...e})},cloneWith(t,e){return a({...t,...e})}});var Nn=a({is(t){return t.kind==="DropTableNode"},create(t,e){return a({kind:"DropTableNode",table:t,...e})},cloneWith(t,e){return a({...t,...e})}});var wt=a({is(t){return t.kind==="AliasNode"},create(t,e){return a({kind:"AliasNode",node:t,alias:e})}});var kt=a({is(t){return t.kind==="TableNode"},create(t){return a({kind:"TableNode",table:bt.create(t)})},createWithSchema(t,e){return a({kind:"TableNode",table:bt.createWithSchema(t,e)})}});function Le(t){return et(t)&&Re(t.toOperationNode)}function ca(t){return et(t)&&"expressionType"in t&&Le(t)}function zm(t){return et(t)&&"expression"in t&&re(t.alias)&&Le(t)}var Tr=a({is(t){return t.kind==="SelectModifierNode"},create(t,e){return a({kind:"SelectModifierNode",modifier:t,of:e})},createWithExpression(t){return a({kind:"SelectModifierNode",rawModifier:t})}});var It=a({is(t){return t.kind==="AndNode"},create(t,e){return a({kind:"AndNode",left:t,right:e})}});var sr=a({is(t){return t.kind==="OrNode"},create(t,e){return a({kind:"OrNode",left:t,right:e})}});var la=a({is(t){return t.kind==="OnNode"},create(t){return a({kind:"OnNode",on:t})},cloneWithOperation(t,e,r){return a({...t,on:e==="And"?It.create(t.on,r):sr.create(t.on,r)})}});var ir=a({is(t){return t.kind==="JoinNode"},create(t,e){return a({kind:"JoinNode",joinType:t,table:e,on:void 0})},createWithOn(t,e,r){return a({kind:"JoinNode",joinType:t,table:e,on:la.create(r)})},cloneWithOn(t,e){return a({...t,on:t.on?la.cloneWithOperation(t.on,"And",e):la.create(e)})}});var xo=a({is(t){return t.kind==="BinaryOperationNode"},create(t,e,r){return a({kind:"BinaryOperationNode",leftOperand:t,operator:e,rightOperand:r})}});var Vm=a({"=":!0,"==":!0,"!=":!0,"<>":!0,">":!0,">=":!0,"<":!0,"<=":!0,in:!0,"not in":!0,is:!0,"is not":!0,like:!0,"not like":!0,match:!0,ilike:!0,"not ilike":!0,"@>":!0,"<@":!0,"^@":!0,"&&":!0,"?":!0,"?&":!0,"?|":!0,"!<":!0,"!>":!0,"<=>":!0,"!~":!0,"~":!0,"~*":!0,"!~*":!0,"@@":!0,"@@@":!0,"!!":!0,"<->":!0,regexp:!0,"is distinct from":!0,"is not distinct from":!0}),Bk=Object.keys(Vm),Km=a({"+":!0,"-":!0,"*":!0,"/":!0,"%":!0,"^":!0,"&":!0,"|":!0,"#":!0,"<<":!0,">>":!0}),Pk=Object.keys(Km),Hm=a({"->":!0,"->>":!0}),pw=Object.keys(Hm),Gm=a({...Vm,...Km,"||":!0}),dw=Object.keys(Gm),Jm=a({exists:!0,"not exists":!0}),Mk=Object.keys(Jm),Ym=a({...Jm,"-":!0,not:!0}),fw=Object.keys(Ym),Uk=[...dw,...pw,...fw,"between","between symmetric"],Wt=a({is(t){return t.kind==="OperatorNode"},create(t){return a({kind:"OperatorNode",operator:t})}});function Xm(t){return re(t)&&Gm[t]}function Zm(t){return re(t)&&Hm[t]}function eh(t){return re(t)&&Ym[t]}var ae=a({is(t){return t.kind==="ColumnNode"},create(t){return a({kind:"ColumnNode",column:J.create(t)})}});var En=a({is(t){return t.kind==="SelectAllNode"},create(){return a({kind:"SelectAllNode"})}});var Sn=a({is(t){return t.kind==="ReferenceNode"},create(t,e){return a({kind:"ReferenceNode",table:e,column:t})},createSelectAll(t){return a({kind:"ReferenceNode",table:t,column:En.create()})}});var ua=class{#e;get dynamicReference(){return this.#e}get refType(){}constructor(e){this.#e=e}toOperationNode(){return au(this.#e)}};function pa(t){return et(t)&&Le(t)&&re(t.dynamicReference)}var ar=a({is(t){return t.kind==="OrderByItemNode"},create(t,e){return a({kind:"OrderByItemNode",orderBy:t,direction:e})},cloneWith(t,e){return a({...t,...e})}});var Ve=a({is(t){return t.kind==="RawNode"},create(t,e){return a({kind:"RawNode",sqlFragments:a(t),parameters:a(e)})},createWithSql(t){return Ve.create([t],[])},createWithChild(t){return Ve.create(["",""],[t])},createWithChildren(t){return Ve.create(new Array(t.length+1).fill(""),t)}});var th=a({is(t){return t.kind==="CollateNode"},create(t){return a({kind:"CollateNode",collation:J.create(t)})}});var da=class t{#e;constructor(e){this.#e=a(e)}desc(){return new t({node:ar.cloneWith(this.#e.node,{direction:Ve.createWithSql("desc")})})}asc(){return new t({node:ar.cloneWith(this.#e.node,{direction:Ve.createWithSql("asc")})})}nullsLast(){return new t({node:ar.cloneWith(this.#e.node,{nulls:"last"})})}nullsFirst(){return new t({node:ar.cloneWith(this.#e.node,{nulls:"first"})})}collate(e){return new t({node:ar.cloneWith(this.#e.node,{collation:th.create(e)})})}toOperationNode(){return this.#e.node}};var rh=new Set;function Tn(t){rh.has(t)||(rh.add(t),console.log(t))}function lu(t){return t==="asc"||t==="desc"}function Bt(t){if(t.length===2)return[cu(t[0],t[1])];if(t.length===1){let[e]=t;return Array.isArray(e)?(Tn("orderBy(array) is deprecated, use multiple orderBy calls instead."),e.map(r=>cu(r))):[cu(e)]}throw new Error(`Invalid number of arguments at order by! expected 1-2, received ${t.length}`)}function cu(t,e){let r=mw(t);if(ar.is(r)){if(e)throw new Error("Cannot specify direction twice!");return r}return oh(r,e)}function mw(t){if(Qr(t))return st(t);if(pa(t))return t.toOperationNode();let[e,r]=t.split(" ");return r?(Tn("`orderBy('column asc')` is deprecated. Use `orderBy('column', 'asc')` instead."),oh(Jt(e),r)):Jt(t)}function oh(t,e){if(typeof e=="string"){if(!lu(e))throw new Error(`Invalid order by direction: ${e}`);return ar.create(t,Ve.createWithSql(e))}if(ca(e))return Tn("`orderBy(..., expr)` is deprecated. Use `orderBy(..., 'asc')` or `orderBy(..., (ob) => ...)` instead."),ar.create(t,e.toOperationNode());let r=ar.create(t);return e?e(new da({node:r})).toOperationNode():r}var _n=a({is(t){return t.kind==="JSONReferenceNode"},create(t,e){return a({kind:"JSONReferenceNode",reference:t,traversal:e})},cloneWithTraversal(t,e){return a({...t,traversal:e})}});var fa=a({is(t){return t.kind==="JSONOperatorChainNode"},create(t){return a({kind:"JSONOperatorChainNode",operator:t,values:a([])})},cloneWithValue(t,e){return a({...t,values:a([...t.values,e])})}});var go=a({is(t){return t.kind==="JSONPathNode"},create(t){return a({kind:"JSONPathNode",inOperator:t,pathLegs:a([])})},cloneWithLeg(t,e){return a({...t,pathLegs:a([...t.pathLegs,e])})}});function au(t){return re(t)?Jt(t):t.toOperationNode()}function $r(t){return gt(t)?t.map(e=>Xe(e)):[Xe(t)]}function Xe(t){return Qr(t)?st(t):au(t)}function nh(t,e){if(Zm(e))return _n.create(Jt(t),fa.create(Wt.create(e)));if(e==="->$"||e==="->>$")return _n.create(Jt(t),go.create(Wt.create(e.slice(0,-1))));throw new Error(`Invalid JSON operator: ${e}`)}function Jt(t){if(!t.includes("."))return Sn.create(ae.create(t));let r=t.split(".").map(pu);if(r.length===3)return hw(r);if(r.length===2)return yw(r);throw new Error(`invalid column reference ${t}`)}function sh(t){let e=" as ";if(t.includes(e)){let[r,o]=t.split(e).map(pu);return wt.create(Jt(r),J.create(o))}else return Jt(t)}function uu(t){return ae.create(t)}function kn(t){if(t.includes(" ")){let[r,o]=t.split(" ").map(pu);if(!lu(o))throw new Error(`invalid order direction "${o}" next to "${r}"`);return Bt([r,o])[0]}else return uu(t)}function hw(t){let[e,r,o]=t;return Sn.create(ae.create(o),kt.createWithSchema(e,r))}function yw(t){let[e,r]=t;return Sn.create(ae.create(r),kt.create(e))}function pu(t){return t.trim()}var ma=a({is(t){return t.kind==="PrimitiveValueListNode"},create(t){return a({kind:"PrimitiveValueListNode",values:a([...t])})}});var bo=a({is(t){return t.kind==="ValueListNode"},create(t){return a({kind:"ValueListNode",values:a(t)})}});var qe=a({is(t){return t.kind==="ValueNode"},create(t){return a({kind:"ValueNode",value:t})},createImmediate(t){return a({kind:"ValueNode",value:t,immediate:!0})}});function ih(t){return gt(t)?xw(t):Ie(t)}function Ie(t){return Qr(t)?st(t):qe.create(t)}function ha(t){return ho(t)||zo(t)||bn(t)}function $s(t){if(!ha(t))throw new Error(`unsafe immediate value ${JSON.stringify(t)}`);return qe.createImmediate(t)}function xw(t){return t.some(Qr)?bo.create(t.map(e=>Ie(e))):ma.create(t)}var Pt=a({is(t){return t.kind==="ParensNode"},create(t){return a({kind:"ParensNode",node:t})}});function Ne(t){if(t.length===3)return ya(t[0],t[1],t[2]);if(t.length===1)return Ie(t[0]);throw new Error(`invalid arguments: ${JSON.stringify(t)}`)}function ya(t,e,r){return gw(e)&&ch(r)?xo.create(Xe(t),du(e),qe.createImmediate(r)):xo.create(Xe(t),du(e),ih(r))}function Ye(t,e,r){return xo.create(Xe(t),du(e),Xe(r))}function fu(t,e){return In(Object.entries(t).filter(([,r])=>!Dt(r)).map(([r,o])=>ya(r,ch(o)?"is":"=",o)),e)}function In(t,e,r=!0){let o=e==="and"?It.create:sr.create;if(t.length===0)return xo.create(qe.createImmediate(1),Wt.create("="),qe.createImmediate(e==="and"?1:0));let n=ah(t[0]);for(let s=1;s<t.length;++s)n=o(n,ah(t[s]));return t.length>1&&r?Pt.create(n):n}function gw(t){return t==="is"||t==="is not"}function ch(t){return bn(t)||zo(t)}function du(t){if(Xm(t))return Wt.create(t);if(Le(t))return t.toOperationNode();throw new Error(`invalid operator ${JSON.stringify(t)}`)}function ah(t){return Le(t)?t.toOperationNode():t}var jr=a({is(t){return t.kind==="OrderByNode"},create(t){return a({kind:"OrderByNode",items:a([...t])})},cloneWithItems(t,e){return a({...t,items:a([...t.items,...e])})}});var mu=a({is(t){return t.kind==="PartitionByNode"},create(t){return a({kind:"PartitionByNode",items:a(t)})},cloneWithItems(t,e){return a({...t,items:a([...t.items,...e])})}});var js=a({is(t){return t.kind==="OverNode"},create(){return a({kind:"OverNode"})},cloneWithOrderByItems(t,e){return a({...t,orderBy:t.orderBy?jr.cloneWithItems(t.orderBy,e):jr.create(e)})},cloneWithPartitionByItems(t,e){return a({...t,partitionBy:t.partitionBy?mu.cloneWithItems(t.partitionBy,e):mu.create(e)})}});var Vo=a({is(t){return t.kind==="FromNode"},create(t){return a({kind:"FromNode",froms:a(t)})},cloneWithFroms(t,e){return a({...t,froms:a([...t.froms,...e])})}});var hu=a({is(t){return t.kind==="GroupByNode"},create(t){return a({kind:"GroupByNode",items:a(t)})},cloneWithItems(t,e){return a({...t,items:a([...t.items,...e])})}});var yu=a({is(t){return t.kind==="HavingNode"},create(t){return a({kind:"HavingNode",having:t})},cloneWithOperation(t,e,r){return a({...t,having:e==="And"?It.create(t.having,r):sr.create(t.having,r)})}});var Be=a({is(t){return t.kind==="InsertQueryNode"},create(t,e,r){return a({kind:"InsertQueryNode",into:t,...e&&{with:e},replace:r})},createWithoutInto(){return a({kind:"InsertQueryNode"})},cloneWith(t,e){return a({...t,...e})}});var xa=a({is(t){return t.kind==="ListNode"},create(t){return a({kind:"ListNode",items:a(t)})}});var _r=a({is(t){return t.kind==="UpdateQueryNode"},create(t,e){return a({kind:"UpdateQueryNode",table:t.length===1?t[0]:xa.create(t),...e&&{with:e}})},createWithoutTable(){return a({kind:"UpdateQueryNode"})},cloneWithFromItems(t,e){return a({...t,from:t.from?Vo.cloneWithFroms(t.from,e):Vo.create(e)})},cloneWithUpdates(t,e){return a({...t,updates:t.updates?a([...t.updates,...e]):e})},cloneWithLimit(t,e){return a({...t,limit:e})}});var zs=a({is(t){return t.kind==="UsingNode"},create(t){return a({kind:"UsingNode",tables:a(t)})},cloneWithTables(t,e){return a({...t,tables:a([...t.tables,...e])})}});var wo=a({is(t){return t.kind==="DeleteQueryNode"},create(t,e){return a({kind:"DeleteQueryNode",from:Vo.create(t),...e&&{with:e}})},cloneWithOrderByItems:(t,e)=>Q.cloneWithOrderByItems(t,e),cloneWithoutOrderBy:t=>Q.cloneWithoutOrderBy(t),cloneWithLimit(t,e){return a({...t,limit:e})},cloneWithoutLimit(t){return a({...t,limit:void 0})},cloneWithUsing(t,e){return a({...t,using:t.using!==void 0?zs.cloneWithTables(t.using,e):zs.create(e)})}});var ft=a({is(t){return t.kind==="WhereNode"},create(t){return a({kind:"WhereNode",where:t})},cloneWithOperation(t,e,r){return a({...t,where:e==="And"?It.create(t.where,r):sr.create(t.where,r)})}});var xu=a({is(t){return t.kind==="ReturningNode"},create(t){return a({kind:"ReturningNode",selections:a(t)})},cloneWithSelections(t,e){return a({...t,selections:t.selections?a([...t.selections,...e]):a(e)})}});var lh=a({is(t){return t.kind==="ExplainNode"},create(t,e){return a({kind:"ExplainNode",format:t,options:e})}});var Ot=a({is(t){return t.kind==="WhenNode"},create(t){return a({kind:"WhenNode",condition:t})},cloneWithResult(t,e){return a({...t,result:e})}});var Mt=a({is(t){return t.kind==="MergeQueryNode"},create(t,e){return a({kind:"MergeQueryNode",into:t,...e&&{with:e}})},cloneWithUsing(t,e){return a({...t,using:e})},cloneWithWhen(t,e){return a({...t,whens:t.whens?a([...t.whens,e]):a([e])})},cloneWithThen(t,e){return a({...t,whens:t.whens?a([...t.whens.slice(0,-1),Ot.cloneWithResult(t.whens[t.whens.length-1],e)]):void 0})}});var gu=a({is(t){return t.kind==="OutputNode"},create(t){return a({kind:"OutputNode",selections:a(t)})},cloneWithSelections(t,e){return a({...t,selections:t.selections?a([...t.selections,...e]):a(e)})}});var Q=a({is(t){return xe.is(t)||Be.is(t)||_r.is(t)||wo.is(t)||Mt.is(t)},cloneWithEndModifier(t,e){return a({...t,endModifiers:t.endModifiers?a([...t.endModifiers,e]):a([e])})},cloneWithWhere(t,e){return a({...t,where:t.where?ft.cloneWithOperation(t.where,"And",e):ft.create(e)})},cloneWithJoin(t,e){return a({...t,joins:t.joins?a([...t.joins,e]):a([e])})},cloneWithReturning(t,e){return a({...t,returning:t.returning?xu.cloneWithSelections(t.returning,e):xu.create(e)})},cloneWithoutReturning(t){return a({...t,returning:void 0})},cloneWithoutWhere(t){return a({...t,where:void 0})},cloneWithExplain(t,e,r){return a({...t,explain:lh.create(e,r?.toOperationNode())})},cloneWithTop(t,e){return a({...t,top:e})},cloneWithOutput(t,e){return a({...t,output:t.output?gu.cloneWithSelections(t.output,e):gu.create(e)})},cloneWithOrderByItems(t,e){return a({...t,orderBy:t.orderBy?jr.cloneWithItems(t.orderBy,e):jr.create(e)})},cloneWithoutOrderBy(t){return a({...t,orderBy:void 0})}});var xe=a({is(t){return t.kind==="SelectQueryNode"},create(t){return a({kind:"SelectQueryNode",...t&&{with:t}})},createFrom(t,e){return a({kind:"SelectQueryNode",from:Vo.create(t),...e&&{with:e}})},cloneWithSelections(t,e){return a({...t,selections:t.selections?a([...t.selections,...e]):a(e)})},cloneWithDistinctOn(t,e){return a({...t,distinctOn:t.distinctOn?a([...t.distinctOn,...e]):a(e)})},cloneWithFrontModifier(t,e){return a({...t,frontModifiers:t.frontModifiers?a([...t.frontModifiers,e]):a([e])})},cloneWithOrderByItems:(t,e)=>Q.cloneWithOrderByItems(t,e),cloneWithGroupByItems(t,e){return a({...t,groupBy:t.groupBy?hu.cloneWithItems(t.groupBy,e):hu.create(e)})},cloneWithLimit(t,e){return a({...t,limit:e})},cloneWithOffset(t,e){return a({...t,offset:e})},cloneWithFetch(t,e){return a({...t,fetch:e})},cloneWithHaving(t,e){return a({...t,having:t.having?yu.cloneWithOperation(t.having,"And",e):yu.create(e)})},cloneWithSetOperations(t,e){return a({...t,setOperations:t.setOperations?a([...t.setOperations,...e]):a([...e])})},cloneWithoutSelections(t){return a({...t,selections:[]})},cloneWithoutLimit(t){return a({...t,limit:void 0})},cloneWithoutOffset(t){return a({...t,offset:void 0})},cloneWithoutOrderBy:t=>Q.cloneWithoutOrderBy(t),cloneWithoutGroupBy(t){return a({...t,groupBy:void 0})}});var ga=class t{#e;constructor(e){this.#e=a(e)}on(...e){return new t({...this.#e,joinNode:ir.cloneWithOn(this.#e.joinNode,Ne(e))})}onRef(e,r,o){return new t({...this.#e,joinNode:ir.cloneWithOn(this.#e.joinNode,Ye(e,r,o))})}onTrue(){return new t({...this.#e,joinNode:ir.cloneWithOn(this.#e.joinNode,Ve.createWithSql("true"))})}$call(e){return e(this)}toOperationNode(){return this.#e.joinNode}};var uh=a({is(t){return t.kind==="PartitionByItemNode"},create(t){return a({kind:"PartitionByItemNode",partitionBy:t})}});function ph(t){return $r(t).map(uh.create)}var ba=class t{#e;constructor(e){this.#e=a(e)}orderBy(...e){return new t({overNode:js.cloneWithOrderByItems(this.#e.overNode,Bt(e))})}clearOrderBy(){return new t({overNode:Q.cloneWithoutOrderBy(this.#e.overNode)})}partitionBy(e){return new t({overNode:js.cloneWithPartitionByItems(this.#e.overNode,ph(e))})}$call(e){return e(this)}toOperationNode(){return this.#e.overNode}};var On=a({is(t){return t.kind==="SelectionNode"},create(t){return a({kind:"SelectionNode",selection:t})},createSelectAll(){return a({kind:"SelectionNode",selection:En.create()})},createSelectAllFromTable(t){return a({kind:"SelectionNode",selection:Sn.createSelectAll(t)})}});function tt(t){return Re(t)?tt(t(cr())):gt(t)?t.map(e=>dh(e)):[dh(t)]}function dh(t){return re(t)?On.create(sh(t)):pa(t)?On.create(t.toOperationNode()):On.create(wa(t))}function it(t){return t?Array.isArray(t)?t.map(fh):[fh(t)]:[On.createSelectAll()]}function fh(t){if(re(t))return On.createSelectAllFromTable(he(t));throw new Error(`invalid value selectAll expression: ${JSON.stringify(t)}`)}var mh=a({is(t){return t.kind==="ValuesNode"},create(t){return a({kind:"ValuesNode",values:a(t)})}});var hh=a({is(t){return t.kind==="DefaultInsertValueNode"},create(){return a({kind:"DefaultInsertValueNode"})}});function Na(t){let e=Re(t)?t(cr()):t,r=gt(e)?e:a([e]);return bw(r)}function bw(t){let e=ww(t);return[a([...e.keys()].map(ae.create)),mh.create(t.map(r=>Nw(r,e)))]}function ww(t){let e=new Map;for(let r of t){let o=Object.keys(r);for(let n of o)!e.has(n)&&r[n]!==void 0&&e.set(n,e.size)}return e}function Nw(t,e){let r=Object.keys(t),o=Array.from({length:e.size}),n=!1,s=r.length;for(let c of r){let l=e.get(c);if(Dt(l)){s--;continue}let u=t[c];(Dt(u)||Qr(u))&&(n=!0),o[l]=u}if(s<e.size||n){let c=hh.create();return bo.create(o.map(l=>Dt(l)?c:Ie(l)))}return ma.create(o)}var bu=a({is(t){return t.kind==="ColumnUpdateNode"},create(t,e){return a({kind:"ColumnUpdateNode",column:t,value:e})}});function yh(...t){return t.length===2?[bu.create(Xe(t[0]),Ie(t[1]))]:Vs(t[0])}function Vs(t){let e=Re(t)?t(cr()):t;return Object.entries(e).filter(([r,o])=>o!==void 0).map(([r,o])=>bu.create(ae.create(r),Ie(o)))}var xh=a({is(t){return t.kind==="OnDuplicateKeyNode"},create(t){return a({kind:"OnDuplicateKeyNode",updates:t})}});var Ea=class{insertId;numInsertedOrUpdatedRows;constructor(e,r){this.insertId=e,this.numInsertedOrUpdatedRows=r}};var Yt=class extends Error{node;constructor(e){super("no result"),this.node=e}};function kr(t){return Object.prototype.hasOwnProperty.call(t,"prototype")}var St=a({is(t){return t.kind==="OnConflictNode"},create(){return a({kind:"OnConflictNode"})},cloneWith(t,e){return a({...t,...e})},cloneWithIndexWhere(t,e){return a({...t,indexWhere:t.indexWhere?ft.cloneWithOperation(t.indexWhere,"And",e):ft.create(e)})},cloneWithIndexOrWhere(t,e){return a({...t,indexWhere:t.indexWhere?ft.cloneWithOperation(t.indexWhere,"Or",e):ft.create(e)})},cloneWithUpdateWhere(t,e){return a({...t,updateWhere:t.updateWhere?ft.cloneWithOperation(t.updateWhere,"And",e):ft.create(e)})},cloneWithUpdateOrWhere(t,e){return a({...t,updateWhere:t.updateWhere?ft.cloneWithOperation(t.updateWhere,"Or",e):ft.create(e)})},cloneWithoutIndexWhere(t){return a({...t,indexWhere:void 0})},cloneWithoutUpdateWhere(t){return a({...t,updateWhere:void 0})}});var Sa=class t{#e;constructor(e){this.#e=a(e)}column(e){let r=ae.create(e);return new t({...this.#e,onConflictNode:St.cloneWith(this.#e.onConflictNode,{columns:this.#e.onConflictNode.columns?a([...this.#e.onConflictNode.columns,r]):a([r])})})}columns(e){let r=e.map(ae.create);return new t({...this.#e,onConflictNode:St.cloneWith(this.#e.onConflictNode,{columns:this.#e.onConflictNode.columns?a([...this.#e.onConflictNode.columns,...r]):a(r)})})}constraint(e){return new t({...this.#e,onConflictNode:St.cloneWith(this.#e.onConflictNode,{constraint:J.create(e)})})}expression(e){return new t({...this.#e,onConflictNode:St.cloneWith(this.#e.onConflictNode,{indexExpression:e.toOperationNode()})})}where(...e){return new t({...this.#e,onConflictNode:St.cloneWithIndexWhere(this.#e.onConflictNode,Ne(e))})}whereRef(e,r,o){return new t({...this.#e,onConflictNode:St.cloneWithIndexWhere(this.#e.onConflictNode,Ye(e,r,o))})}clearWhere(){return new t({...this.#e,onConflictNode:St.cloneWithoutIndexWhere(this.#e.onConflictNode)})}doNothing(){return new wu({...this.#e,onConflictNode:St.cloneWith(this.#e.onConflictNode,{doNothing:!0})})}doUpdateSet(e){return new Nu({...this.#e,onConflictNode:St.cloneWith(this.#e.onConflictNode,{updates:Vs(e)})})}$call(e){return e(this)}},wu=class{#e;constructor(e){this.#e=a(e)}toOperationNode(){return this.#e.onConflictNode}},Nu=class t{#e;constructor(e){this.#e=a(e)}where(...e){return new t({...this.#e,onConflictNode:St.cloneWithUpdateWhere(this.#e.onConflictNode,Ne(e))})}whereRef(e,r,o){return new t({...this.#e,onConflictNode:St.cloneWithUpdateWhere(this.#e.onConflictNode,Ye(e,r,o))})}clearWhere(){return new t({...this.#e,onConflictNode:St.cloneWithoutUpdateWhere(this.#e.onConflictNode)})}$call(e){return e(this)}toOperationNode(){return this.#e.onConflictNode}};var gh=a({is(t){return t.kind==="TopNode"},create(t,e){return a({kind:"TopNode",expression:t,modifiers:e})}});function lr(t,e){if(!ho(t)&&!wn(t))throw new Error(`Invalid top expression: ${t}`);if(!Dt(e)&&!Ew(e))throw new Error(`Invalid top modifiers: ${e}`);return gh.create(t,e)}function Ew(t){return t==="percent"||t==="with ties"||t==="percent with ties"}var Ko=a({is(t){return t.kind==="OrActionNode"},create(t){return a({kind:"OrActionNode",action:t})}});var Ks=class t{#e;constructor(e){this.#e=a(e)}values(e){let[r,o]=Na(e);return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{columns:r,values:o})})}columns(e){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{columns:a(e.map(ae.create))})})}expression(e){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{values:st(e)})})}defaultValues(){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{defaultValues:!0})})}modifyEnd(e){return new t({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,e.toOperationNode())})}ignore(){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{orAction:Ko.create("ignore")})})}orIgnore(){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{orAction:Ko.create("ignore")})})}orAbort(){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{orAction:Ko.create("abort")})})}orFail(){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{orAction:Ko.create("fail")})})}orReplace(){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{orAction:Ko.create("replace")})})}orRollback(){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{orAction:Ko.create("rollback")})})}top(e,r){return new t({...this.#e,queryNode:Q.cloneWithTop(this.#e.queryNode,lr(e,r))})}onConflict(e){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{onConflict:e(new Sa({onConflictNode:St.create()})).toOperationNode()})})}onDuplicateKeyUpdate(e){return new t({...this.#e,queryNode:Be.cloneWith(this.#e.queryNode,{onDuplicateKey:xh.create(Vs(e))})})}returning(e){return new t({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,tt(e))})}returningAll(){return new t({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,it())})}output(e){return new t({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,tt(e))})}outputAll(e){return new t({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,it(e))})}clearReturning(){return new t({...this.#e,queryNode:Q.cloneWithoutReturning(this.#e.queryNode)})}$call(e){return e(this)}$if(e,r){return e?r(this):new t({...this.#e})}$castTo(){return new t(this.#e)}$narrowType(){return new t(this.#e)}$assertType(){return new t(this.#e)}withPlugin(e){return new t({...this.#e,executor:this.#e.executor.withPlugin(e)})}toOperationNode(){return this.#e.executor.transformQuery(this.#e.queryNode,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){let r=this.compile(),o=await this.#e.executor.executeQuery(r,e),{adapter:n}=this.#e.executor,s=r.query;return s.returning&&n.supportsReturning||s.output&&n.supportsOutput?o.rows:[new Ea(o.insertId,o.numAffectedRows??BigInt(0))]}async executeTakeFirst(e){let[r]=await this.execute(e);return r}async executeTakeFirstOrThrow(e){typeof e=="function"&&(e={errorConstructor:e});let r=await this.executeTakeFirst(e);if(r===void 0){let o=e?.errorConstructor??Yt;throw kr(o)?new o(this.toOperationNode()):o(this.toOperationNode())}return r}async*stream(e){typeof e!="object"&&(e={chunkSize:e});let r=this.compile(),o=this.#e.executor.stream(r,e.chunkSize??100,e);for await(let n of o)yield*n.rows}async explain(e,r){return await new t({...this.#e,queryNode:Q.cloneWithExplain(this.#e.queryNode,e,r)}).execute()}};var Ta=class{numDeletedRows;constructor(e){this.numDeletedRows=e}};var vn=a({is(t){return t.kind==="LimitNode"},create(t){return a({kind:"LimitNode",limit:t})}});var Pe,Hs=class{#e;constructor(e){this.#e=a(e)}where(...e){return new Pe({...this.#e,queryNode:Q.cloneWithWhere(this.#e.queryNode,Ne(e))})}whereRef(e,r,o){return new Pe({...this.#e,queryNode:Q.cloneWithWhere(this.#e.queryNode,Ye(e,r,o))})}clearWhere(){return new Pe({...this.#e,queryNode:Q.cloneWithoutWhere(this.#e.queryNode)})}top(e,r){return new Pe({...this.#e,queryNode:Q.cloneWithTop(this.#e.queryNode,lr(e,r))})}using(e){return new Pe({...this.#e,queryNode:wo.cloneWithUsing(this.#e.queryNode,ur(e))})}innerJoin(...e){return this.#t("InnerJoin",e)}leftJoin(...e){return this.#t("LeftJoin",e)}rightJoin(...e){return this.#t("RightJoin",e)}fullJoin(...e){return this.#t("FullJoin",e)}#t(e,r){return new Pe({...this.#e,queryNode:Q.cloneWithJoin(this.#e.queryNode,No(e,r))})}returning(e){return new Pe({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,tt(e))})}returningAll(e){return new Pe({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,it(e))})}output(e){return new Pe({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,tt(e))})}outputAll(e){return new Pe({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,it(e))})}clearReturning(){return new Pe({...this.#e,queryNode:Q.cloneWithoutReturning(this.#e.queryNode)})}clearLimit(){return new Pe({...this.#e,queryNode:wo.cloneWithoutLimit(this.#e.queryNode)})}orderBy(...e){return new Pe({...this.#e,queryNode:Q.cloneWithOrderByItems(this.#e.queryNode,Bt(e))})}clearOrderBy(){return new Pe({...this.#e,queryNode:Q.cloneWithoutOrderBy(this.#e.queryNode)})}limit(e){return new Pe({...this.#e,queryNode:wo.cloneWithLimit(this.#e.queryNode,vn.create(Ie(e)))})}modifyEnd(e){return new Pe({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,e.toOperationNode())})}$call(e){return e(this)}$if(e,r){return e?r(this):new Pe({...this.#e})}$castTo(){return new Pe(this.#e)}$narrowType(){return new Pe(this.#e)}$assertType(){return new Pe(this.#e)}withPlugin(e){return new Pe({...this.#e,executor:this.#e.executor.withPlugin(e)})}toOperationNode(){return this.#e.executor.transformQuery(this.#e.queryNode,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){let r=this.compile(),o=await this.#e.executor.executeQuery(r,e),{adapter:n}=this.#e.executor,s=r.query;return s.returning&&n.supportsReturning||s.output&&n.supportsOutput?o.rows:[new Ta(o.numAffectedRows??BigInt(0))]}async executeTakeFirst(e){let[r]=await this.execute(e);return r}async executeTakeFirstOrThrow(e){typeof e=="function"&&(e={errorConstructor:e});let r=await this.executeTakeFirst(e);if(r===void 0){let o=e?.errorConstructor??Yt;throw kr(o)?new o(this.toOperationNode()):o(this.toOperationNode())}return r}async*stream(e){typeof e!="object"&&(e={chunkSize:e});let r=this.compile(),o=this.#e.executor.stream(r,e.chunkSize??100,e);for await(let n of o)yield*n.rows}async explain(e,r){return await new Pe({...this.#e,queryNode:Q.cloneWithExplain(this.#e.queryNode,e,r)}).execute()}};Pe=Hs;var _a=class{numUpdatedRows;numChangedRows;constructor(e,r){this.numUpdatedRows=e,this.numChangedRows=r}};var Me,Ho=class{#e;constructor(e){this.#e=a(e)}where(...e){return new Me({...this.#e,queryNode:Q.cloneWithWhere(this.#e.queryNode,Ne(e))})}whereRef(e,r,o){return new Me({...this.#e,queryNode:Q.cloneWithWhere(this.#e.queryNode,Ye(e,r,o))})}clearWhere(){return new Me({...this.#e,queryNode:Q.cloneWithoutWhere(this.#e.queryNode)})}top(e,r){return new Me({...this.#e,queryNode:Q.cloneWithTop(this.#e.queryNode,lr(e,r))})}from(e){return new Me({...this.#e,queryNode:_r.cloneWithFromItems(this.#e.queryNode,ur(e))})}innerJoin(...e){return this.#t("InnerJoin",e)}leftJoin(...e){return this.#t("LeftJoin",e)}rightJoin(...e){return this.#t("RightJoin",e)}fullJoin(...e){return this.#t("FullJoin",e)}#t(e,r){return new Me({...this.#e,queryNode:Q.cloneWithJoin(this.#e.queryNode,No(e,r))})}orderBy(...e){return new Me({...this.#e,queryNode:Q.cloneWithOrderByItems(this.#e.queryNode,Bt(e))})}clearOrderBy(){return new Me({...this.#e,queryNode:Q.cloneWithoutOrderBy(this.#e.queryNode)})}limit(e){return new Me({...this.#e,queryNode:_r.cloneWithLimit(this.#e.queryNode,vn.create(Ie(e)))})}set(...e){return new Me({...this.#e,queryNode:_r.cloneWithUpdates(this.#e.queryNode,yh(...e))})}returning(e){return new Me({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,tt(e))})}returningAll(e){return new Me({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,it(e))})}output(e){return new Me({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,tt(e))})}outputAll(e){return new Me({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,it(e))})}modifyEnd(e){return new Me({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,e.toOperationNode())})}clearReturning(){return new Me({...this.#e,queryNode:Q.cloneWithoutReturning(this.#e.queryNode)})}$call(e){return e(this)}$if(e,r){return e?r(this):new Me({...this.#e})}$castTo(){return new Me(this.#e)}$narrowType(){return new Me(this.#e)}$assertType(){return new Me(this.#e)}withPlugin(e){return new Me({...this.#e,executor:this.#e.executor.withPlugin(e)})}toOperationNode(){return this.#e.executor.transformQuery(this.#e.queryNode,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){let r=this.compile(),o=await this.#e.executor.executeQuery(r,e),{adapter:n}=this.#e.executor,s=r.query;return s.returning&&n.supportsReturning||s.output&&n.supportsOutput?o.rows:[new _a(o.numAffectedRows??BigInt(0),o.numChangedRows)]}async executeTakeFirst(e){let[r]=await this.execute(e);return r}async executeTakeFirstOrThrow(e){typeof e=="function"&&(e={errorConstructor:e});let r=await this.executeTakeFirst(e);if(r===void 0){let o=e?.errorConstructor??Yt;throw kr(o)?new o(this.toOperationNode()):o(this.toOperationNode())}return r}async*stream(e){typeof e!="object"&&(e={chunkSize:e});let r=this.compile(),o=this.#e.executor.stream(r,e.chunkSize??100,e);for await(let n of o)yield*n.rows}async explain(e,r){return await new Me({...this.#e,queryNode:Q.cloneWithExplain(this.#e.queryNode,e,r)}).execute()}};Me=Ho;var Eu=a({is(t){return t.kind==="CommonTableExpressionNameNode"},create(t,e){return a({kind:"CommonTableExpressionNameNode",table:kt.create(t),columns:e?a(e.map(ae.create)):void 0})}});var An=a({is(t){return t.kind==="CommonTableExpressionNode"},create(t,e){return a({kind:"CommonTableExpressionNode",name:t,expression:e})},cloneWith(t,e){return a({...t,...e})}});var ka=class t{#e;constructor(e){this.#e=a(e)}materialized(){return new t({...this.#e,node:An.cloneWith(this.#e.node,{materialized:!0})})}notMaterialized(){return new t({...this.#e,node:An.cloneWith(this.#e.node,{materialized:!1})})}toOperationNode(){return this.#e.node}};function Su(t,e){let r=Le(e)?e.toOperationNode():e(wh()).toOperationNode();return Re(t)?t(Sw(r)).toOperationNode():An.create(bh(t),r)}function Sw(t){return e=>new ka({node:An.create(bh(e),t)})}function bh(t){if(t.includes("(")){let e=t.split(/[\(\)]/),r=e[0],o=e[1].split(",").map(n=>n.trim());return Eu.create(r,o)}else return Eu.create(t)}var Gs=a({is(t){return t.kind==="WithNode"},create(t,e){return a({kind:"WithNode",expressions:a([t]),...e})},cloneWithExpression(t,e){return a({...t,expressions:a([...t.expressions,e])})}});var Nh=["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","0","1","2","3","4","5","6","7","8","9"];function Eh(t){let e="";for(let r=0;r<t;++r)e+=Tw();return e}function Tw(){return Nh[~~(Math.random()*Nh.length)]}function Oe(){return new Tu}var Tu=class{#e;get queryId(){return this.#e===void 0&&(this.#e=Eh(8)),this.#e}};var Cn=class{nodeStack=[];#e=a({AliasNode:this.transformAlias.bind(this),ColumnNode:this.transformColumn.bind(this),IdentifierNode:this.transformIdentifier.bind(this),SchemableIdentifierNode:this.transformSchemableIdentifier.bind(this),RawNode:this.transformRaw.bind(this),ReferenceNode:this.transformReference.bind(this),SelectQueryNode:this.transformSelectQuery.bind(this),SelectionNode:this.transformSelection.bind(this),TableNode:this.transformTable.bind(this),FromNode:this.transformFrom.bind(this),SelectAllNode:this.transformSelectAll.bind(this),AndNode:this.transformAnd.bind(this),OrNode:this.transformOr.bind(this),ValueNode:this.transformValue.bind(this),ValueListNode:this.transformValueList.bind(this),PrimitiveValueListNode:this.transformPrimitiveValueList.bind(this),ParensNode:this.transformParens.bind(this),JoinNode:this.transformJoin.bind(this),OperatorNode:this.transformOperator.bind(this),WhereNode:this.transformWhere.bind(this),InsertQueryNode:this.transformInsertQuery.bind(this),DeleteQueryNode:this.transformDeleteQuery.bind(this),ReturningNode:this.transformReturning.bind(this),CreateTableNode:this.transformCreateTable.bind(this),AddColumnNode:this.transformAddColumn.bind(this),ColumnDefinitionNode:this.transformColumnDefinition.bind(this),DropTableNode:this.transformDropTable.bind(this),DataTypeNode:this.transformDataType.bind(this),OrderByNode:this.transformOrderBy.bind(this),OrderByItemNode:this.transformOrderByItem.bind(this),GroupByNode:this.transformGroupBy.bind(this),GroupByItemNode:this.transformGroupByItem.bind(this),UpdateQueryNode:this.transformUpdateQuery.bind(this),ColumnUpdateNode:this.transformColumnUpdate.bind(this),LimitNode:this.transformLimit.bind(this),OffsetNode:this.transformOffset.bind(this),OnConflictNode:this.transformOnConflict.bind(this),OnDuplicateKeyNode:this.transformOnDuplicateKey.bind(this),CreateIndexNode:this.transformCreateIndex.bind(this),DropIndexNode:this.transformDropIndex.bind(this),ListNode:this.transformList.bind(this),PrimaryKeyConstraintNode:this.transformPrimaryKeyConstraint.bind(this),UniqueConstraintNode:this.transformUniqueConstraint.bind(this),ReferencesNode:this.transformReferences.bind(this),CheckConstraintNode:this.transformCheckConstraint.bind(this),WithNode:this.transformWith.bind(this),CommonTableExpressionNode:this.transformCommonTableExpression.bind(this),CommonTableExpressionNameNode:this.transformCommonTableExpressionName.bind(this),HavingNode:this.transformHaving.bind(this),CreateSchemaNode:this.transformCreateSchema.bind(this),DropSchemaNode:this.transformDropSchema.bind(this),AlterTableNode:this.transformAlterTable.bind(this),DropColumnNode:this.transformDropColumn.bind(this),RenameColumnNode:this.transformRenameColumn.bind(this),AlterColumnNode:this.transformAlterColumn.bind(this),ModifyColumnNode:this.transformModifyColumn.bind(this),AddConstraintNode:this.transformAddConstraint.bind(this),DropConstraintNode:this.transformDropConstraint.bind(this),RenameConstraintNode:this.transformRenameConstraint.bind(this),ForeignKeyConstraintNode:this.transformForeignKeyConstraint.bind(this),CreateViewNode:this.transformCreateView.bind(this),RefreshMaterializedViewNode:this.transformRefreshMaterializedView.bind(this),DropViewNode:this.transformDropView.bind(this),GeneratedNode:this.transformGenerated.bind(this),DefaultValueNode:this.transformDefaultValue.bind(this),OnNode:this.transformOn.bind(this),ValuesNode:this.transformValues.bind(this),SelectModifierNode:this.transformSelectModifier.bind(this),CreateTypeNode:this.transformCreateType.bind(this),DropTypeNode:this.transformDropType.bind(this),ExplainNode:this.transformExplain.bind(this),DefaultInsertValueNode:this.transformDefaultInsertValue.bind(this),AggregateFunctionNode:this.transformAggregateFunction.bind(this),OverNode:this.transformOver.bind(this),PartitionByNode:this.transformPartitionBy.bind(this),PartitionByItemNode:this.transformPartitionByItem.bind(this),SetOperationNode:this.transformSetOperation.bind(this),BinaryOperationNode:this.transformBinaryOperation.bind(this),UnaryOperationNode:this.transformUnaryOperation.bind(this),UsingNode:this.transformUsing.bind(this),FunctionNode:this.transformFunction.bind(this),CaseNode:this.transformCase.bind(this),WhenNode:this.transformWhen.bind(this),JSONReferenceNode:this.transformJSONReference.bind(this),JSONPathNode:this.transformJSONPath.bind(this),JSONPathLegNode:this.transformJSONPathLeg.bind(this),JSONOperatorChainNode:this.transformJSONOperatorChain.bind(this),TupleNode:this.transformTuple.bind(this),MergeQueryNode:this.transformMergeQuery.bind(this),MatchedNode:this.transformMatched.bind(this),AddIndexNode:this.transformAddIndex.bind(this),CastNode:this.transformCast.bind(this),FetchNode:this.transformFetch.bind(this),TopNode:this.transformTop.bind(this),OutputNode:this.transformOutput.bind(this),OrActionNode:this.transformOrAction.bind(this),CollateNode:this.transformCollate.bind(this),AlterTypeNode:this.transformAlterType.bind(this),AddValueNode:this.transformAddValue.bind(this),RenameValueNode:this.transformRenameValue.bind(this)});transformNode(e,r){if(!e)return e;this.nodeStack.push(e);let o=this.transformNodeImpl(e,r);return this.nodeStack.pop(),a(o)}transformNodeImpl(e,r){return this.#e[e.kind](e,r)}transformNodeList(e,r){return e&&a(e.map(o=>this.transformNode(o,r)))}transformSelectQuery(e,r){return{kind:"SelectQueryNode",from:this.transformNode(e.from,r),selections:this.transformNodeList(e.selections,r),distinctOn:this.transformNodeList(e.distinctOn,r),joins:this.transformNodeList(e.joins,r),groupBy:this.transformNode(e.groupBy,r),orderBy:this.transformNode(e.orderBy,r),where:this.transformNode(e.where,r),frontModifiers:this.transformNodeList(e.frontModifiers,r),endModifiers:this.transformNodeList(e.endModifiers,r),limit:this.transformNode(e.limit,r),offset:this.transformNode(e.offset,r),with:this.transformNode(e.with,r),having:this.transformNode(e.having,r),explain:this.transformNode(e.explain,r),setOperations:this.transformNodeList(e.setOperations,r),fetch:this.transformNode(e.fetch,r),top:this.transformNode(e.top,r)}}transformSelection(e,r){return{kind:"SelectionNode",selection:this.transformNode(e.selection,r)}}transformColumn(e,r){return{kind:"ColumnNode",column:this.transformNode(e.column,r)}}transformAlias(e,r){return{kind:"AliasNode",node:this.transformNode(e.node,r),alias:this.transformNode(e.alias,r)}}transformTable(e,r){return{kind:"TableNode",table:this.transformNode(e.table,r)}}transformFrom(e,r){return{kind:"FromNode",froms:this.transformNodeList(e.froms,r)}}transformReference(e,r){return{kind:"ReferenceNode",column:this.transformNode(e.column,r),table:this.transformNode(e.table,r)}}transformAnd(e,r){return{kind:"AndNode",left:this.transformNode(e.left,r),right:this.transformNode(e.right,r)}}transformOr(e,r){return{kind:"OrNode",left:this.transformNode(e.left,r),right:this.transformNode(e.right,r)}}transformValueList(e,r){return{kind:"ValueListNode",values:this.transformNodeList(e.values,r)}}transformParens(e,r){return{kind:"ParensNode",node:this.transformNode(e.node,r)}}transformJoin(e,r){return{kind:"JoinNode",joinType:e.joinType,table:this.transformNode(e.table,r),on:this.transformNode(e.on,r)}}transformRaw(e,r){return{kind:"RawNode",sqlFragments:a([...e.sqlFragments]),parameters:this.transformNodeList(e.parameters,r)}}transformWhere(e,r){return{kind:"WhereNode",where:this.transformNode(e.where,r)}}transformInsertQuery(e,r){return{kind:"InsertQueryNode",into:this.transformNode(e.into,r),columns:this.transformNodeList(e.columns,r),values:this.transformNode(e.values,r),returning:this.transformNode(e.returning,r),onConflict:this.transformNode(e.onConflict,r),onDuplicateKey:this.transformNode(e.onDuplicateKey,r),endModifiers:this.transformNodeList(e.endModifiers,r),with:this.transformNode(e.with,r),orAction:this.transformNode(e.orAction,r),replace:e.replace,explain:this.transformNode(e.explain,r),defaultValues:e.defaultValues,top:this.transformNode(e.top,r),output:this.transformNode(e.output,r)}}transformValues(e,r){return{kind:"ValuesNode",values:this.transformNodeList(e.values,r)}}transformDeleteQuery(e,r){return{kind:"DeleteQueryNode",from:this.transformNode(e.from,r),using:this.transformNode(e.using,r),joins:this.transformNodeList(e.joins,r),where:this.transformNode(e.where,r),returning:this.transformNode(e.returning,r),endModifiers:this.transformNodeList(e.endModifiers,r),with:this.transformNode(e.with,r),orderBy:this.transformNode(e.orderBy,r),limit:this.transformNode(e.limit,r),explain:this.transformNode(e.explain,r),top:this.transformNode(e.top,r),output:this.transformNode(e.output,r)}}transformReturning(e,r){return{kind:"ReturningNode",selections:this.transformNodeList(e.selections,r)}}transformCreateTable(e,r){return{kind:"CreateTableNode",table:this.transformNode(e.table,r),columns:this.transformNodeList(e.columns,r),constraints:this.transformNodeList(e.constraints,r),indexes:this.transformNodeList(e.indexes,r),temporary:e.temporary,ifNotExists:e.ifNotExists,onCommit:e.onCommit,frontModifiers:this.transformNodeList(e.frontModifiers,r),endModifiers:this.transformNodeList(e.endModifiers,r),selectQuery:this.transformNode(e.selectQuery,r)}}transformColumnDefinition(e,r){return{kind:"ColumnDefinitionNode",column:this.transformNode(e.column,r),dataType:this.transformNode(e.dataType,r),references:this.transformNode(e.references,r),primaryKey:e.primaryKey,autoIncrement:e.autoIncrement,unique:e.unique,notNull:e.notNull,unsigned:e.unsigned,defaultTo:this.transformNode(e.defaultTo,r),check:this.transformNode(e.check,r),generated:this.transformNode(e.generated,r),frontModifiers:this.transformNodeList(e.frontModifiers,r),endModifiers:this.transformNodeList(e.endModifiers,r),nullsNotDistinct:e.nullsNotDistinct,identity:e.identity,ifNotExists:e.ifNotExists}}transformAddColumn(e,r){return{kind:"AddColumnNode",column:this.transformNode(e.column,r)}}transformDropTable(e,r){return{kind:"DropTableNode",table:this.transformNode(e.table,r),ifExists:e.ifExists,cascade:e.cascade,temporary:e.temporary}}transformOrderBy(e,r){return{kind:"OrderByNode",items:this.transformNodeList(e.items,r)}}transformOrderByItem(e,r){return{kind:"OrderByItemNode",orderBy:this.transformNode(e.orderBy,r),direction:this.transformNode(e.direction,r),collation:this.transformNode(e.collation,r),nulls:e.nulls}}transformGroupBy(e,r){return{kind:"GroupByNode",items:this.transformNodeList(e.items,r)}}transformGroupByItem(e,r){return{kind:"GroupByItemNode",groupBy:this.transformNode(e.groupBy,r)}}transformUpdateQuery(e,r){return{kind:"UpdateQueryNode",table:this.transformNode(e.table,r),from:this.transformNode(e.from,r),joins:this.transformNodeList(e.joins,r),where:this.transformNode(e.where,r),updates:this.transformNodeList(e.updates,r),returning:this.transformNode(e.returning,r),endModifiers:this.transformNodeList(e.endModifiers,r),with:this.transformNode(e.with,r),explain:this.transformNode(e.explain,r),limit:this.transformNode(e.limit,r),top:this.transformNode(e.top,r),output:this.transformNode(e.output,r),orderBy:this.transformNode(e.orderBy,r)}}transformColumnUpdate(e,r){return{kind:"ColumnUpdateNode",column:this.transformNode(e.column,r),value:this.transformNode(e.value,r)}}transformLimit(e,r){return{kind:"LimitNode",limit:this.transformNode(e.limit,r)}}transformOffset(e,r){return{kind:"OffsetNode",offset:this.transformNode(e.offset,r)}}transformOnConflict(e,r){return{kind:"OnConflictNode",columns:this.transformNodeList(e.columns,r),constraint:this.transformNode(e.constraint,r),indexExpression:this.transformNode(e.indexExpression,r),indexWhere:this.transformNode(e.indexWhere,r),updates:this.transformNodeList(e.updates,r),updateWhere:this.transformNode(e.updateWhere,r),doNothing:e.doNothing}}transformOnDuplicateKey(e,r){return{kind:"OnDuplicateKeyNode",updates:this.transformNodeList(e.updates,r)}}transformCreateIndex(e,r){return{kind:"CreateIndexNode",name:this.transformNode(e.name,r),table:this.transformNode(e.table,r),columns:this.transformNodeList(e.columns,r),unique:e.unique,using:this.transformNode(e.using,r),ifNotExists:e.ifNotExists,where:this.transformNode(e.where,r),nullsNotDistinct:e.nullsNotDistinct}}transformList(e,r){return{kind:"ListNode",items:this.transformNodeList(e.items,r)}}transformDropIndex(e,r){return{kind:"DropIndexNode",name:this.transformNode(e.name,r),table:this.transformNode(e.table,r),ifExists:e.ifExists,cascade:e.cascade}}transformPrimaryKeyConstraint(e,r){return{kind:"PrimaryKeyConstraintNode",columns:this.transformNodeList(e.columns,r),name:this.transformNode(e.name,r),deferrable:e.deferrable,initiallyDeferred:e.initiallyDeferred}}transformUniqueConstraint(e,r){return{kind:"UniqueConstraintNode",columns:this.transformNodeList(e.columns,r),name:this.transformNode(e.name,r),nullsNotDistinct:e.nullsNotDistinct,deferrable:e.deferrable,initiallyDeferred:e.initiallyDeferred}}transformForeignKeyConstraint(e,r){return{kind:"ForeignKeyConstraintNode",columns:this.transformNodeList(e.columns,r),references:this.transformNode(e.references,r),name:this.transformNode(e.name,r),onDelete:e.onDelete,onUpdate:e.onUpdate,deferrable:e.deferrable,initiallyDeferred:e.initiallyDeferred}}transformSetOperation(e,r){return{kind:"SetOperationNode",operator:e.operator,expression:this.transformNode(e.expression,r),all:e.all}}transformReferences(e,r){return{kind:"ReferencesNode",table:this.transformNode(e.table,r),columns:this.transformNodeList(e.columns,r),onDelete:e.onDelete,onUpdate:e.onUpdate}}transformCheckConstraint(e,r){return{kind:"CheckConstraintNode",expression:this.transformNode(e.expression,r),name:this.transformNode(e.name,r)}}transformWith(e,r){return{kind:"WithNode",expressions:this.transformNodeList(e.expressions,r),recursive:e.recursive}}transformCommonTableExpression(e,r){return{kind:"CommonTableExpressionNode",name:this.transformNode(e.name,r),materialized:e.materialized,expression:this.transformNode(e.expression,r)}}transformCommonTableExpressionName(e,r){return{kind:"CommonTableExpressionNameNode",table:this.transformNode(e.table,r),columns:this.transformNodeList(e.columns,r)}}transformHaving(e,r){return{kind:"HavingNode",having:this.transformNode(e.having,r)}}transformCreateSchema(e,r){return{kind:"CreateSchemaNode",schema:this.transformNode(e.schema,r),ifNotExists:e.ifNotExists}}transformDropSchema(e,r){return{kind:"DropSchemaNode",schema:this.transformNode(e.schema,r),ifExists:e.ifExists,cascade:e.cascade}}transformAlterTable(e,r){return{kind:"AlterTableNode",table:this.transformNode(e.table,r),renameTo:this.transformNode(e.renameTo,r),setSchema:this.transformNode(e.setSchema,r),columnAlterations:this.transformNodeList(e.columnAlterations,r),addConstraint:this.transformNode(e.addConstraint,r),dropConstraint:this.transformNode(e.dropConstraint,r),renameConstraint:this.transformNode(e.renameConstraint,r),addIndex:this.transformNode(e.addIndex,r),dropIndex:this.transformNode(e.dropIndex,r)}}transformDropColumn(e,r){return{kind:"DropColumnNode",column:this.transformNode(e.column,r),ifExists:e.ifExists}}transformRenameColumn(e,r){return{kind:"RenameColumnNode",column:this.transformNode(e.column,r),renameTo:this.transformNode(e.renameTo,r)}}transformAlterColumn(e,r){return{kind:"AlterColumnNode",column:this.transformNode(e.column,r),dataType:this.transformNode(e.dataType,r),dataTypeExpression:this.transformNode(e.dataTypeExpression,r),setDefault:this.transformNode(e.setDefault,r),dropDefault:e.dropDefault,setNotNull:e.setNotNull,dropNotNull:e.dropNotNull}}transformModifyColumn(e,r){return{kind:"ModifyColumnNode",column:this.transformNode(e.column,r)}}transformAddConstraint(e,r){return{kind:"AddConstraintNode",constraint:this.transformNode(e.constraint,r)}}transformDropConstraint(e,r){return{kind:"DropConstraintNode",constraintName:this.transformNode(e.constraintName,r),ifExists:e.ifExists,modifier:e.modifier}}transformRenameConstraint(e,r){return{kind:"RenameConstraintNode",oldName:this.transformNode(e.oldName,r),newName:this.transformNode(e.newName,r)}}transformCreateView(e,r){return{kind:"CreateViewNode",name:this.transformNode(e.name,r),temporary:e.temporary,orReplace:e.orReplace,ifNotExists:e.ifNotExists,materialized:e.materialized,columns:this.transformNodeList(e.columns,r),as:this.transformNode(e.as,r)}}transformRefreshMaterializedView(e,r){return{kind:"RefreshMaterializedViewNode",name:this.transformNode(e.name,r),concurrently:e.concurrently,withNoData:e.withNoData}}transformDropView(e,r){return{kind:"DropViewNode",name:this.transformNode(e.name,r),ifExists:e.ifExists,materialized:e.materialized,cascade:e.cascade}}transformGenerated(e,r){return{kind:"GeneratedNode",byDefault:e.byDefault,always:e.always,identity:e.identity,stored:e.stored,expression:this.transformNode(e.expression,r)}}transformDefaultValue(e,r){return{kind:"DefaultValueNode",defaultValue:this.transformNode(e.defaultValue,r)}}transformOn(e,r){return{kind:"OnNode",on:this.transformNode(e.on,r)}}transformSelectModifier(e,r){return{kind:"SelectModifierNode",modifier:e.modifier,rawModifier:this.transformNode(e.rawModifier,r),of:this.transformNodeList(e.of,r)}}transformCreateType(e,r){return{kind:"CreateTypeNode",name:this.transformNode(e.name,r),enum:this.transformNode(e.enum,r)}}transformDropType(e,r){return{kind:"DropTypeNode",name:this.transformNode(e.name,r),additionalNames:this.transformNodeList(e.additionalNames,r),cascade:e.cascade,ifExists:e.ifExists}}transformExplain(e,r){return{kind:"ExplainNode",format:e.format,options:this.transformNode(e.options,r)}}transformSchemableIdentifier(e,r){return{kind:"SchemableIdentifierNode",schema:this.transformNode(e.schema,r),identifier:this.transformNode(e.identifier,r)}}transformAggregateFunction(e,r){return{kind:"AggregateFunctionNode",func:e.func,aggregated:this.transformNodeList(e.aggregated,r),distinct:e.distinct,orderBy:this.transformNode(e.orderBy,r),withinGroup:this.transformNode(e.withinGroup,r),filter:this.transformNode(e.filter,r),over:this.transformNode(e.over,r)}}transformOver(e,r){return{kind:"OverNode",orderBy:this.transformNode(e.orderBy,r),partitionBy:this.transformNode(e.partitionBy,r)}}transformPartitionBy(e,r){return{kind:"PartitionByNode",items:this.transformNodeList(e.items,r)}}transformPartitionByItem(e,r){return{kind:"PartitionByItemNode",partitionBy:this.transformNode(e.partitionBy,r)}}transformBinaryOperation(e,r){return{kind:"BinaryOperationNode",leftOperand:this.transformNode(e.leftOperand,r),operator:this.transformNode(e.operator,r),rightOperand:this.transformNode(e.rightOperand,r)}}transformUnaryOperation(e,r){return{kind:"UnaryOperationNode",operator:this.transformNode(e.operator,r),operand:this.transformNode(e.operand,r)}}transformUsing(e,r){return{kind:"UsingNode",tables:this.transformNodeList(e.tables,r)}}transformFunction(e,r){return{kind:"FunctionNode",func:e.func,arguments:this.transformNodeList(e.arguments,r)}}transformCase(e,r){return{kind:"CaseNode",value:this.transformNode(e.value,r),when:this.transformNodeList(e.when,r),else:this.transformNode(e.else,r),isStatement:e.isStatement}}transformWhen(e,r){return{kind:"WhenNode",condition:this.transformNode(e.condition,r),result:this.transformNode(e.result,r)}}transformJSONReference(e,r){return{kind:"JSONReferenceNode",reference:this.transformNode(e.reference,r),traversal:this.transformNode(e.traversal,r)}}transformJSONPath(e,r){return{kind:"JSONPathNode",inOperator:this.transformNode(e.inOperator,r),pathLegs:this.transformNodeList(e.pathLegs,r)}}transformJSONPathLeg(e,r){return{kind:"JSONPathLegNode",type:e.type,value:e.value}}transformJSONOperatorChain(e,r){return{kind:"JSONOperatorChainNode",operator:this.transformNode(e.operator,r),values:this.transformNodeList(e.values,r)}}transformTuple(e,r){return{kind:"TupleNode",values:this.transformNodeList(e.values,r)}}transformMergeQuery(e,r){return{kind:"MergeQueryNode",into:this.transformNode(e.into,r),using:this.transformNode(e.using,r),whens:this.transformNodeList(e.whens,r),with:this.transformNode(e.with,r),top:this.transformNode(e.top,r),endModifiers:this.transformNodeList(e.endModifiers,r),output:this.transformNode(e.output,r),returning:this.transformNode(e.returning,r)}}transformMatched(e,r){return{kind:"MatchedNode",not:e.not,bySource:e.bySource}}transformAddIndex(e,r){return{kind:"AddIndexNode",name:this.transformNode(e.name,r),columns:this.transformNodeList(e.columns,r),unique:e.unique,using:this.transformNode(e.using,r),ifNotExists:e.ifNotExists}}transformCast(e,r){return{kind:"CastNode",expression:this.transformNode(e.expression,r),dataType:this.transformNode(e.dataType,r)}}transformFetch(e,r){return{kind:"FetchNode",rowCount:this.transformNode(e.rowCount,r),modifier:e.modifier}}transformTop(e,r){return{kind:"TopNode",expression:e.expression,modifiers:e.modifiers}}transformOutput(e,r){return{kind:"OutputNode",selections:this.transformNodeList(e.selections,r)}}transformAlterType(e,r){return{kind:"AlterTypeNode",name:this.transformNode(e.name,r),addValue:this.transformNode(e.addValue,r),renameTo:this.transformNode(e.renameTo,r),renameValue:this.transformNode(e.renameValue,r),setSchema:this.transformNode(e.setSchema,r)}}transformAddValue(e,r){return{kind:"AddValueNode",value:this.transformNode(e.value,r),ifNotExists:e.ifNotExists,isBefore:e.isBefore,neighborValue:this.transformNode(e.neighborValue,r)}}transformRenameValue(e,r){return{kind:"RenameValueNode",oldValue:this.transformNode(e.oldValue,r),newValue:this.transformNode(e.newValue,r)}}transformDataType(e,r){return e}transformSelectAll(e,r){return e}transformIdentifier(e,r){return e}transformValue(e,r){return e}transformPrimitiveValueList(e,r){return e}transformOperator(e,r){return e}transformDefaultInsertValue(e,r){return e}transformOrAction(e,r){return e}transformCollate(e,r){return e}};function Sh(t){return et(t)&&re(t.kind)}var _w={AlterTableNode:!0,AlterTypeNode:!0,CreateIndexNode:!0,CreateSchemaNode:!0,CreateTableNode:!0,CreateTypeNode:!0,CreateViewNode:!0,DeleteQueryNode:!0,DropIndexNode:!0,DropSchemaNode:!0,DropTableNode:!0,DropTypeNode:!0,RefreshMaterializedViewNode:!0,DropViewNode:!0,InsertQueryNode:!0,RawNode:!0,SelectQueryNode:!0,UpdateQueryNode:!0,MergeQueryNode:!0};function Th(t){return Sh(t)&&_w[t.kind]===!0}var kw=a({json_agg:!0,to_json:!0}),Ia=class extends Cn{#e;#t=new Set;#r=new Set;constructor(e){super(),this.#e=e}transformNodeImpl(e,r){if(!Th(e))return super.transformNodeImpl(e,r);let o=this.#a(e);for(let i of o)this.#r.add(i);let n=this.#n(e);for(let i of n)this.#t.add(i);let s=super.transformNodeImpl(e,r);for(let i of n)this.#t.delete(i);for(let i of o)this.#r.delete(i);return s}transformSchemableIdentifier(e,r){let o=super.transformSchemableIdentifier(e,r);return o.schema||!this.#t.has(e.identifier.name)?o:{...o,schema:J.create(this.#e)}}transformReferences(e,r){let o=super.transformReferences(e,r);return o.table.table.schema?o:{...o,table:kt.createWithSchema(this.#e,o.table.table.identifier.name)}}transformAggregateFunction(e,r){return{...super.transformAggregateFunction({...e,aggregated:[]},r),aggregated:this.#s(e,r,"aggregated")}}transformFunction(e,r){return{...super.transformFunction({...e,arguments:[]},r),arguments:this.#s(e,r,"arguments")}}transformSelectModifier(e,r){return{...super.transformSelectModifier({...e,of:void 0},r),of:e.of?.map(o=>kt.is(o)&&!o.table.schema?{...o,table:this.transformIdentifier(o.table.identifier,r)}:this.transformNode(o,r))}}#s(e,r,o){return kw[e.func]?e[o].map(n=>!kt.is(n)||n.table.schema?this.transformNode(n,r):{...n,table:this.transformIdentifier(n.table.identifier,r)}):this.transformNodeList(e[o],r)}#n(e){let r=new Set;if("name"in e&&e.name&&bt.is(e.name)&&this.#i(e.name,r),"from"in e&&e.from)for(let o of e.from.froms)this.#o(o,r);if("into"in e&&e.into&&this.#o(e.into,r),"table"in e&&e.table&&this.#o(e.table,r),"joins"in e&&e.joins)for(let o of e.joins)this.#o(o.table,r);return"using"in e&&e.using&&(ir.is(e.using)?this.#o(e.using.table,r):this.#o(e.using,r)),r}#a(e){let r=new Set;return"with"in e&&e.with&&this.#c(e.with,r),r}#o(e,r){if(kt.is(e))return this.#i(e.table,r);if(wt.is(e)&&kt.is(e.node))return this.#i(e.node.table,r);if(xa.is(e)){for(let o of e.items)this.#o(o,r);return}if(zs.is(e)){for(let o of e.tables)this.#o(o,r);return}}#i(e,r){let o=e.identifier.name;!this.#t.has(o)&&!this.#r.has(o)&&r.add(o)}#c(e,r){for(let o of e.expressions){let n=o.name.table.table.identifier.name;this.#r.has(n)||r.add(n)}}};var Ir=class{#e;constructor(e){this.#e=new Ia(e)}transformQuery(e){return this.#e.transformNode(e.node,e.queryId)}async transformResult(e){return e.result}};var _h=a({is(t){return t.kind==="MatchedNode"},create(t,e=!1){return a({kind:"MatchedNode",not:t,bySource:e})}});function _u(t,e,r){return Ot.create(In([_h.create(!t.isMatched,t.bySource),...e&&e.length>0?[e.length===3&&r?Ye(e[0],e[1],e[2]):Ne(e)]:[]],"and",!1))}function Ln(t){return re(t)?Ve.create([t],[]):Le(t)?t.toOperationNode():t}var Or=class{#e;#t;#r;constructor(){this.#e=new Promise((e,r)=>{this.#r=r,this.#t=e})}get promise(){return this.#e}resolve=e=>{this.#t?.(e),this.#t=this.#r=void 0};reject=e=>{this.#r?.(e),this.#r=this.#t=void 0}};async function Rn(t,e){let r=new Or,o=new Or;return t.provideConnection(async n=>(r.resolve(n),await o.promise),e).catch(n=>r.reject(n)),a({connection:await r.promise,release:o.resolve})}function Ih(t="ignore query",e,r){if(t!=="ignore query"){if(t==="cancel query"){let o=e.cancelQuery;return o||(r(),kh(t,e.killSession?"kill session":void 0)),o.bind(e)}if(t==="kill session"){let o=e.killSession;return o||(r(),kh(t,e.cancelQuery?"cancel query":void 0)),o.bind(e)}throw r(),new Error(`Unexpected \`inflightQueryAbortStrategy\`: "${t}"`)}}function kh(t,e){throw new Error(`This dialect doesn't support \`inflightQueryAbortStrategy\` "${t}". Use "ignore query"${e?` or "${e}"`:""} instead.`)}function zr(t,e,r){t?.aborted&&(r?.(),Eo(t.reason,e))}function Eo(t,e){throw Iw(t,e),t}var Ut={};async function qn(t,e,r,o){if(!e)return t;zr(e,`before ${r}`,o);let{promise:n,resolve:s}=new Or,i=()=>s(Ut);e.addEventListener("abort",i);try{zr(e,`before ${r}`,o);let c=await Promise.race([t,n]);if(c!==Ut)return c;o?.(),Eo(e.reason,`during ${r}`)}finally{e.removeEventListener("abort",i),s(Ut)}}function vr(t){return e=>console.error(`\`${t}\` failed in the background after abortion: ${$m(e)}`)}function Iw(t,e){t!==null&&typeof t=="object"&&!Object.isFrozen(t)&&Object.defineProperty(t,"__kysely_timing__",{configurable:!0,enumerable:!1,value:e,writable:!1})}var Ow=a([]),Dn=class{#e;constructor(e=Ow){this.#e=e}get plugins(){return this.#e}transformQuery(e,r){for(let o of this.#e){let n=o.transformQuery({node:e,queryId:r});if(n.kind===e.kind)e=n;else throw new Error(["KyselyPlugin.transformQuery must return a node","of the same kind that was given to it.",`The plugin was given a ${e.kind}`,`but it returned a ${n.kind}`].join(" "))}return e}async executeQuery(e,r){let{inflightQueryAbortStrategy:o="ignore query",signal:n}=r||{};if(!n){let m=await this.provideConnection(async d=>await d.executeQuery(e),r);return await this.#t(m,e.queryId)}zr(n,"before query execution"),r=a({signal:n});let{connection:s,release:i}=await Rn(this,r),c=this.provideConnection.bind(this),{promise:l,resolve:u}=new Or,f=()=>u(Ut);n.addEventListener("abort",f,{once:!0});try{zr(n,"before query execution",i);let m=Ih(o,s,i);if(m&&s.collectSessionInfo){zr(n,"before query execution",i);let N=s.collectSessionInfo();await Promise.race([l,N]).catch(C=>{throw i(),C})===Ut&&(N.catch(vr("collectSessionInfo")).finally(i),Eo(n.reason,"before query execution"))}let d=s.executeQuery(e,r),p=await Promise.race([l,d]).catch(N=>{throw i(),N});p===Ut?(Promise.allSettled([d.catch(vr("query")),m?.(c).catch(vr("inflightQueryAbortHandler"))]).finally(i),Eo(n.reason,"during query execution")):i();let h=this.#t(p,e.queryId,r),w=await Promise.race([l,h]);return w===Ut&&(h.catch(vr("plugins.transformResult")),Eo(n.reason,"during result transformation")),w}finally{u(Ut),n.removeEventListener("abort",f)}}async*stream(e,r,o){let{signal:n}=o||{};if(!n){let{connection:p,release:h}=await Rn(this);try{for await(let w of p.streamQuery(e,r))yield await this.#t(w,e.queryId,o)}finally{h()}return}o=a({signal:n}),zr(n,"before connection acquisition");let{connection:s,release:i}=await Rn(this,o),{promise:c,resolve:l}=new Or,u=()=>l(Ut);n.addEventListener("abort",u,{once:!0});let f,m;zr(n,"before query streaming",i);let{queryId:d}=e;try{for(f=s.streamQuery(e,r,o);;){zr(n,"during query streaming");let p=f.next(),h=await Promise.race([c,p]);if(h===Ut&&(m=p.catch(vr("iterator.next")),Eo(n.reason,"during query streaming")),h.done)break;let w=this.#t(h.value,d,o),N=await Promise.race([c,w]);N===Ut&&(m=w.catch(vr("plugins.transformResult")),Eo(n.reason,"during result transformation")),yield N}}finally{l(Ut),n.removeEventListener("abort",u);let p=(f?.return?.()||Promise.resolve()).finally(()=>m).finally(i);m||await p}}async#t(e,r,o){let{signal:n}=o||{};for(let s of this.#e)e=await s.transformResult(a({queryId:r,result:e,signal:n}));return e}};var ku=class t extends Dn{get adapter(){throw new Error("this query cannot be compiled to SQL")}compileQuery(){throw new Error("this query cannot be compiled to SQL")}provideConnection(){throw new Error("this query cannot be executed")}withConnectionProvider(){throw new Error("this query cannot have a connection provider")}withPlugin(e){return new t([...this.plugins,e])}withPlugins(e){return new t([...this.plugins,...e])}withPluginAtFront(e){return new t([e,...this.plugins])}withoutPlugins(){return new t([])}},Wn=new ku;var Oa=class{numChangedRows;constructor(e){this.numChangedRows=e}};var va=class t{#e;constructor(e){this.#e=a(e)}modifyEnd(e){return new t({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,e.toOperationNode())})}top(e,r){return new t({...this.#e,queryNode:Q.cloneWithTop(this.#e.queryNode,lr(e,r))})}using(...e){return new So({...this.#e,queryNode:Mt.cloneWithUsing(this.#e.queryNode,No("Using",e))})}returning(e){return new t({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,tt(e))})}returningAll(e){return new t({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,it(e))})}output(e){return new t({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,tt(e))})}outputAll(e){return new t({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,it(e))})}},So=class t{#e;constructor(e){this.#e=a(e)}modifyEnd(e){return new t({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,e.toOperationNode())})}top(e,r){return new t({...this.#e,queryNode:Q.cloneWithTop(this.#e.queryNode,lr(e,r))})}whenMatched(){return this.#t([])}whenMatchedAnd(...e){return this.#t(e)}whenMatchedAndRef(e,r,o){return this.#t([e,r,o],!0)}#t(e,r){return new Aa({...this.#e,queryNode:Mt.cloneWithWhen(this.#e.queryNode,_u({isMatched:!0},e,r))})}whenNotMatched(){return this.#r([])}whenNotMatchedAnd(...e){return this.#r(e)}whenNotMatchedAndRef(e,r,o){return this.#r([e,r,o],!0)}whenNotMatchedBySource(){return this.#r([],!1,!0)}whenNotMatchedBySourceAnd(...e){return this.#r(e,!1,!0)}whenNotMatchedBySourceAndRef(e,r,o){return this.#r([e,r,o],!0,!0)}returning(e){return new t({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,tt(e))})}returningAll(e){return new t({...this.#e,queryNode:Q.cloneWithReturning(this.#e.queryNode,it(e))})}output(e){return new t({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,tt(e))})}outputAll(e){return new t({...this.#e,queryNode:Q.cloneWithOutput(this.#e.queryNode,it(e))})}#r(e,r=!1,o=!1){let n={...this.#e,queryNode:Mt.cloneWithWhen(this.#e.queryNode,_u({isMatched:!1,bySource:o},e,r))},s=o?Aa:Iu;return new s(n)}$call(e){return e(this)}$if(e,r){return e?r(this):new t({...this.#e})}toOperationNode(){return this.#e.executor.transformQuery(this.#e.queryNode,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){let r=this.compile(),o=await this.#e.executor.executeQuery(r,e),{adapter:n}=this.#e.executor,s=r.query;return s.returning&&n.supportsReturning||s.output&&n.supportsOutput?o.rows:[new Oa(o.numAffectedRows)]}async executeTakeFirst(e){let[r]=await this.execute(e);return r}async executeTakeFirstOrThrow(e){typeof e=="function"&&(e={errorConstructor:e});let r=await this.executeTakeFirst(e);if(r===void 0){let o=e?.errorConstructor??Yt;throw kr(o)?new o(this.toOperationNode()):o(this.toOperationNode())}return r}},Aa=class{#e;constructor(e){this.#e=a(e)}thenDelete(){return new So({...this.#e,queryNode:Mt.cloneWithThen(this.#e.queryNode,Ln("delete"))})}thenDoNothing(){return new So({...this.#e,queryNode:Mt.cloneWithThen(this.#e.queryNode,Ln("do nothing"))})}thenUpdate(e){return new So({...this.#e,queryNode:Mt.cloneWithThen(this.#e.queryNode,Ln(e(new Ho({queryId:this.#e.queryId,executor:Wn,queryNode:_r.createWithoutTable()}))))})}thenUpdateSet(...e){return this.thenUpdate(r=>r.set(...e))}},Iu=class{#e;constructor(e){this.#e=a(e)}thenDoNothing(){return new So({...this.#e,queryNode:Mt.cloneWithThen(this.#e.queryNode,Ln("do nothing"))})}thenInsertValues(e){let[r,o]=Na(e);return new So({...this.#e,queryNode:Mt.cloneWithThen(this.#e.queryNode,Ln(Be.cloneWith(Be.createWithoutInto(),{columns:r,values:o})))})}};var Bn=class t{#e;constructor(e){this.#e=a(e)}selectFrom(e){return Js({queryId:Oe(),executor:this.#e.executor,queryNode:xe.createFrom(ur(e),this.#e.withNode)})}selectNoFrom(e){return Js({queryId:Oe(),executor:this.#e.executor,queryNode:xe.cloneWithSelections(xe.create(this.#e.withNode),tt(e))})}insertInto(e){return new Ks({queryId:Oe(),executor:this.#e.executor,queryNode:Be.create(he(e),this.#e.withNode)})}replaceInto(e){return new Ks({queryId:Oe(),executor:this.#e.executor,queryNode:Be.create(he(e),this.#e.withNode,!0)})}deleteFrom(e){return new Hs({queryId:Oe(),executor:this.#e.executor,queryNode:wo.create(ur(e),this.#e.withNode)})}updateTable(e){return new Ho({queryId:Oe(),executor:this.#e.executor,queryNode:_r.create(ur(e),this.#e.withNode)})}mergeInto(e){return new va({queryId:Oe(),executor:this.#e.executor,queryNode:Mt.create(Ou(e),this.#e.withNode)})}with(e,r){let o=Su(e,r);return new t({...this.#e,withNode:this.#e.withNode?Gs.cloneWithExpression(this.#e.withNode,o):Gs.create(o)})}withRecursive(e,r){let o=Su(e,r);return new t({...this.#e,withNode:this.#e.withNode?Gs.cloneWithExpression(this.#e.withNode,o):Gs.create(o,{recursive:!0})})}withPlugin(e){return new t({...this.#e,executor:this.#e.executor.withPlugin(e)})}withoutPlugins(){return new t({...this.#e,executor:this.#e.executor.withoutPlugins()})}withSchema(e){return new t({...this.#e,executor:this.#e.executor.withPluginAtFront(new Ir(e))})}};function wh(){return new Bn({executor:Wn})}function Oh(t,e){return new ga({joinNode:ir.create(t,Go(e))})}function vh(){return new ba({overNode:js.create()})}function No(t,e){if(e.length===3)return Aw(t,e[0],e[1],e[2]);if(e.length===2)return vw(t,e[0],e[1]);if(e.length===1)return Cw(t,e[0]);throw new Error("not implemented")}function vw(t,e,r){return r(Oh(t,e)).toOperationNode()}function Aw(t,e,r,o){return ir.createWithOn(t,Go(e),Ye(r,"=",o))}function Cw(t,e){return ir.create(t,Go(e))}var Ah=a({is(t){return t.kind==="OffsetNode"},create(t){return a({kind:"OffsetNode",offset:t})}});var Ch=a({is(t){return t.kind==="GroupByItemNode"},create(t){return a({kind:"GroupByItemNode",groupBy:t})}});function Lh(t){return t=Re(t)?t(cr()):t,$r(t).map(Ch.create)}var Ca=a({is(t){return t.kind==="SetOperationNode"},create(t,e,r){return a({kind:"SetOperationNode",operator:t,expression:e,all:r})}});function Jo(t,e,r){return Re(e)&&(e=e(vu())),gt(e)||(e=[e]),e.map(o=>Ca.create(t,st(o),r))}var ye=class t{#e;constructor(e){this.#e=e}get expressionType(){}as(e){return new Ys(this,e)}or(...e){return new Au(sr.create(this.#e,Ne(e)))}and(...e){return new Cu(It.create(this.#e,Ne(e)))}$castTo(){return new t(this.#e)}$notNull(){return new t(this.#e)}toOperationNode(){return this.#e}},Ys=class{#e;#t;constructor(e,r){this.#e=e,this.#t=r}get expression(){return this.#e}get alias(){return this.#t}toOperationNode(){return wt.create(this.#e.toOperationNode(),Le(this.#t)?this.#t.toOperationNode():J.create(this.#t))}},Au=class t{#e;constructor(e){this.#e=e}get expressionType(){}as(e){return new Ys(this,e)}or(...e){return new t(sr.create(this.#e,Ne(e)))}$castTo(){return new t(this.#e)}toOperationNode(){return Pt.create(this.#e)}},Cu=class t{#e;constructor(e){this.#e=e}get expressionType(){}as(e){return new Ys(this,e)}and(...e){return new t(It.create(this.#e,Ne(e)))}$castTo(){return new t(this.#e)}toOperationNode(){return Pt.create(this.#e)}};var Rh=a({is(t){return t.kind==="FetchNode"},create(t,e){return{kind:"FetchNode",rowCount:qe.create(t),modifier:e}}});function qh(t,e){if(!ho(t)&&!wn(t))throw new Error(`Invalid fetch row count: ${t}`);if(!Lw(e))throw new Error(`Invalid fetch modifier: ${e}`);return Rh.create(t,e)}function Lw(t){return t==="only"||t==="with ties"}var oe,La=class{#e;constructor(e){this.#e=a(e)}get expressionType(){}get isSelectQueryBuilder(){return!0}where(...e){return new oe({...this.#e,queryNode:Q.cloneWithWhere(this.#e.queryNode,Ne(e))})}whereRef(e,r,o){return new oe({...this.#e,queryNode:Q.cloneWithWhere(this.#e.queryNode,Ye(e,r,o))})}having(...e){return new oe({...this.#e,queryNode:xe.cloneWithHaving(this.#e.queryNode,Ne(e))})}havingRef(e,r,o){return new oe({...this.#e,queryNode:xe.cloneWithHaving(this.#e.queryNode,Ye(e,r,o))})}select(e){return new oe({...this.#e,queryNode:xe.cloneWithSelections(this.#e.queryNode,tt(e))})}distinctOn(e){return new oe({...this.#e,queryNode:xe.cloneWithDistinctOn(this.#e.queryNode,$r(e))})}modifyFront(e){return new oe({...this.#e,queryNode:xe.cloneWithFrontModifier(this.#e.queryNode,Tr.createWithExpression(e.toOperationNode()))})}modifyEnd(e){return new oe({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,Tr.createWithExpression(e.toOperationNode()))})}distinct(){return new oe({...this.#e,queryNode:xe.cloneWithFrontModifier(this.#e.queryNode,Tr.create("Distinct"))})}forUpdate(e){return new oe({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,Tr.create("ForUpdate",e?Fs(e).map(he):void 0))})}forShare(e){return new oe({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,Tr.create("ForShare",e?Fs(e).map(he):void 0))})}forKeyShare(e){return new oe({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,Tr.create("ForKeyShare",e?Fs(e).map(he):void 0))})}forNoKeyUpdate(e){return new oe({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,Tr.create("ForNoKeyUpdate",e?Fs(e).map(he):void 0))})}skipLocked(){return new oe({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,Tr.create("SkipLocked"))})}noWait(){return new oe({...this.#e,queryNode:Q.cloneWithEndModifier(this.#e.queryNode,Tr.create("NoWait"))})}selectAll(e){return new oe({...this.#e,queryNode:xe.cloneWithSelections(this.#e.queryNode,it(e))})}innerJoin(...e){return this.#t("InnerJoin",e)}leftJoin(...e){return this.#t("LeftJoin",e)}rightJoin(...e){return this.#t("RightJoin",e)}fullJoin(...e){return this.#t("FullJoin",e)}crossJoin(...e){return this.#t("CrossJoin",e)}innerJoinLateral(...e){return this.#t("LateralInnerJoin",e)}leftJoinLateral(...e){return this.#t("LateralLeftJoin",e)}crossJoinLateral(...e){return this.#t("LateralCrossJoin",e)}crossApply(...e){return this.#t("CrossApply",e)}outerApply(...e){return this.#t("OuterApply",e)}#t(e,r){return new oe({...this.#e,queryNode:Q.cloneWithJoin(this.#e.queryNode,No(e,r))})}orderBy(...e){return new oe({...this.#e,queryNode:Q.cloneWithOrderByItems(this.#e.queryNode,Bt(e))})}groupBy(e){return new oe({...this.#e,queryNode:xe.cloneWithGroupByItems(this.#e.queryNode,Lh(e))})}limit(e){return new oe({...this.#e,queryNode:xe.cloneWithLimit(this.#e.queryNode,vn.create(Ie(e)))})}offset(e){return new oe({...this.#e,queryNode:xe.cloneWithOffset(this.#e.queryNode,Ah.create(Ie(e)))})}fetch(e,r="only"){return new oe({...this.#e,queryNode:xe.cloneWithFetch(this.#e.queryNode,qh(e,r))})}top(e,r){return new oe({...this.#e,queryNode:Q.cloneWithTop(this.#e.queryNode,lr(e,r))})}union(e){return new oe({...this.#e,queryNode:xe.cloneWithSetOperations(this.#e.queryNode,Jo("union",e,!1))})}unionAll(e){return new oe({...this.#e,queryNode:xe.cloneWithSetOperations(this.#e.queryNode,Jo("union",e,!0))})}intersect(e){return new oe({...this.#e,queryNode:xe.cloneWithSetOperations(this.#e.queryNode,Jo("intersect",e,!1))})}intersectAll(e){return new oe({...this.#e,queryNode:xe.cloneWithSetOperations(this.#e.queryNode,Jo("intersect",e,!0))})}except(e){return new oe({...this.#e,queryNode:xe.cloneWithSetOperations(this.#e.queryNode,Jo("except",e,!1))})}exceptAll(e){return new oe({...this.#e,queryNode:xe.cloneWithSetOperations(this.#e.queryNode,Jo("except",e,!0))})}as(e){return new Lu(this,e)}clearSelect(){return new oe({...this.#e,queryNode:xe.cloneWithoutSelections(this.#e.queryNode)})}clearWhere(){return new oe({...this.#e,queryNode:Q.cloneWithoutWhere(this.#e.queryNode)})}clearLimit(){return new oe({...this.#e,queryNode:xe.cloneWithoutLimit(this.#e.queryNode)})}clearOffset(){return new oe({...this.#e,queryNode:xe.cloneWithoutOffset(this.#e.queryNode)})}clearOrderBy(){return new oe({...this.#e,queryNode:Q.cloneWithoutOrderBy(this.#e.queryNode)})}clearGroupBy(){return new oe({...this.#e,queryNode:xe.cloneWithoutGroupBy(this.#e.queryNode)})}$call(e){return e(this)}$if(e,r){return e?r(this):new oe({...this.#e})}$castTo(){return new oe(this.#e)}$narrowType(){return new oe(this.#e)}$assertType(){return new oe(this.#e)}$asTuple(){return new ye(this.toOperationNode())}$asScalar(){return new ye(this.toOperationNode())}withPlugin(e){return new oe({...this.#e,executor:this.#e.executor.withPlugin(e)})}toOperationNode(){return this.#e.executor.transformQuery(this.#e.queryNode,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){let r=this.compile();return(await this.#e.executor.executeQuery(r,e)).rows}async executeTakeFirst(e){let[r]=await this.execute(e);return r}async executeTakeFirstOrThrow(e){typeof e=="function"&&(e={errorConstructor:e});let r=await this.executeTakeFirst(e);if(r===void 0){let o=e?.errorConstructor??Yt;throw kr(o)?new o(this.toOperationNode()):o(this.toOperationNode())}return r}async*stream(e){typeof e!="object"&&(e={chunkSize:e});let r=this.compile(),o=this.#e.executor.stream(r,e.chunkSize??100,e);for await(let n of o)yield*n.rows}async explain(e,r){return await new oe({...this.#e,queryNode:Q.cloneWithExplain(this.#e.queryNode,e,r)}).execute()}};oe=La;function Js(t){return new La(t)}var Lu=class{#e;#t;constructor(e,r){this.#e=e,this.#t=r}get expression(){return this.#e}get alias(){return this.#t}get isAliasedSelectQueryBuilder(){return!0}toOperationNode(){return wt.create(this.#e.toOperationNode(),J.create(this.#t))}};var Ar=a({is(t){return t.kind==="AggregateFunctionNode"},create(t,e=[]){return a({kind:"AggregateFunctionNode",func:t,aggregated:e})},cloneWithDistinct(t){return a({...t,distinct:!0})},cloneWithOrderBy(t,e,r=!1){let o=r?"withinGroup":"orderBy";return a({...t,[o]:t[o]?jr.cloneWithItems(t[o],e):jr.create(e)})},cloneWithFilter(t,e){return a({...t,filter:t.filter?ft.cloneWithOperation(t.filter,"And",e):ft.create(e)})},cloneWithOrFilter(t,e){return a({...t,filter:t.filter?ft.cloneWithOperation(t.filter,"Or",e):ft.create(e)})},cloneWithOver(t,e){return a({...t,over:e})}});var Ru=a({is(t){return t.kind==="FunctionNode"},create(t,e){return a({kind:"FunctionNode",func:t,arguments:e})}});var Pn=class t{#e;constructor(e){this.#e=a(e)}get expressionType(){}as(e){return new qu(this,e)}distinct(){return new t({...this.#e,aggregateFunctionNode:Ar.cloneWithDistinct(this.#e.aggregateFunctionNode)})}orderBy(...e){return new t({...this.#e,aggregateFunctionNode:Q.cloneWithOrderByItems(this.#e.aggregateFunctionNode,Bt(e))})}clearOrderBy(){return new t({...this.#e,aggregateFunctionNode:Q.cloneWithoutOrderBy(this.#e.aggregateFunctionNode)})}withinGroupOrderBy(...e){return new t({...this.#e,aggregateFunctionNode:Ar.cloneWithOrderBy(this.#e.aggregateFunctionNode,Bt(e),!0)})}filterWhere(...e){return new t({...this.#e,aggregateFunctionNode:Ar.cloneWithFilter(this.#e.aggregateFunctionNode,Ne(e))})}filterWhereRef(e,r,o){return new t({...this.#e,aggregateFunctionNode:Ar.cloneWithFilter(this.#e.aggregateFunctionNode,Ye(e,r,o))})}over(e){let r=vh();return new t({...this.#e,aggregateFunctionNode:Ar.cloneWithOver(this.#e.aggregateFunctionNode,(e?e(r):r).toOperationNode())})}$call(e){return e(this)}$castTo(){return new t(this.#e)}$notNull(){return new t(this.#e)}toOperationNode(){return this.#e.aggregateFunctionNode}},qu=class{#e;#t;constructor(e,r){this.#e=e,this.#t=r}get expression(){return this.#e}get alias(){return this.#t}toOperationNode(){return wt.create(this.#e.toOperationNode(),J.create(this.#t))}};function Ra(){let t=(r,o)=>new ye(Ru.create(r,$r(o??[]))),e=(r,o)=>new Pn({aggregateFunctionNode:Ar.create(r,o?$r(o):void 0)});return Object.assign(t,{agg:e,avg(r){return e("avg",[r])},coalesce(...r){return t("coalesce",r)},count(r){return e("count",[r])},countAll(r){return new Pn({aggregateFunctionNode:Ar.create("count",it(r))})},max(r){return e("max",[r])},min(r){return e("min",[r])},sum(r){return e("sum",[r])},any(r){return t("any",[r])},jsonAgg(r){return new Pn({aggregateFunctionNode:Ar.create("json_agg",[re(r)?he(r):r.toOperationNode()])})},toJson(r){return new ye(Ru.create("to_json",[re(r)?he(r):r.toOperationNode()]))}})}var Dh=a({is(t){return t.kind==="UnaryOperationNode"},create(t,e){return a({kind:"UnaryOperationNode",operator:t,operand:e})}});function Wh(t,e){if(eh(t))return Dh.create(Wt.create(t),Xe(e));throw new Error(`invalid unary operator ${JSON.stringify(t)}`)}var mt=a({is(t){return t.kind==="CaseNode"},create(t){return a({kind:"CaseNode",value:t})},cloneWithWhen(t,e){return a({...t,when:a(t.when?[...t.when,e]:[e])})},cloneWithThen(t,e){return a({...t,when:t.when?a([...t.when.slice(0,-1),Ot.cloneWithResult(t.when[t.when.length-1],e)]):void 0})},cloneWith(t,e){return a({...t,...e})}});var Mn=class{#e;constructor(e){this.#e=a(e)}when(...e){return new Un({...this.#e,node:mt.cloneWithWhen(this.#e.node,Ot.create(Ne(e)))})}whenRef(e,r,o){return new Un({...this.#e,node:mt.cloneWithWhen(this.#e.node,Ot.create(Ye(e,r,o)))})}},Un=class{#e;constructor(e){this.#e=a(e)}then(e){return new qa({...this.#e,node:mt.cloneWithThen(this.#e.node,ha(e)?$s(e):Ie(e))})}thenRef(e){return new qa({...this.#e,node:mt.cloneWithThen(this.#e.node,Xe(e))})}},qa=class{#e;constructor(e){this.#e=a(e)}when(...e){return new Un({...this.#e,node:mt.cloneWithWhen(this.#e.node,Ot.create(Ne(e)))})}whenRef(e,r,o){return new Un({...this.#e,node:mt.cloneWithWhen(this.#e.node,Ot.create(Ye(e,r,o)))})}else(e){return new Da({...this.#e,node:mt.cloneWith(this.#e.node,{else:ha(e)?$s(e):Ie(e)})})}elseRef(e){return new Da({...this.#e,node:mt.cloneWith(this.#e.node,{else:Xe(e)})})}end(){return new ye(mt.cloneWith(this.#e.node,{isStatement:!1}))}endCase(){return new ye(mt.cloneWith(this.#e.node,{isStatement:!0}))}},Da=class{#e;constructor(e){this.#e=a(e)}end(){return new ye(mt.cloneWith(this.#e.node,{isStatement:!1}))}endCase(){return new ye(mt.cloneWith(this.#e.node,{isStatement:!0}))}};var Du=a({is(t){return t.kind==="JSONPathLegNode"},create(t,e){return a({kind:"JSONPathLegNode",type:t,value:e})}});var Rw=/^#-\d+$/,Fn=class{#e;constructor(e){this.#e=e}at(e){if(typeof e!="number"&&typeof e!="string"||typeof e=="number"&&!Number.isInteger(e)||typeof e=="string"&&e!=="last"&&!Rw.test(e))throw new Error(`Unexpected index value in .at(...): ${e}`);return this.#t("ArrayLocation",e)}key(e){return this.#t("Member",e)}#t(e,r){return _n.is(this.#e)?new Wa(_n.cloneWithTraversal(this.#e,go.is(this.#e.traversal)?go.cloneWithLeg(this.#e.traversal,Du.create(e,r)):fa.cloneWithValue(this.#e.traversal,qe.createImmediate(r)))):new Wa(go.cloneWithLeg(this.#e,Du.create(e,r)))}},Wa=class t extends Fn{#e;constructor(e){super(e),this.#e=e}get expressionType(){}as(e){return new Wu(this,e)}$castTo(){return new t(this.#e)}$notNull(){return new t(this.#e)}toOperationNode(){return this.#e}},Wu=class{#e;#t;constructor(e,r){this.#e=e,this.#t=r}get expression(){return this.#e}get alias(){return this.#t}toOperationNode(){return wt.create(this.#e.toOperationNode(),Le(this.#t)?this.#t.toOperationNode():J.create(this.#t))}};var Bu=a({is(t){return t.kind==="TupleNode"},create(t){return a({kind:"TupleNode",values:a(t)})}});var qw=a({bigint:!0,bigserial:!0,binary:!0,blob:!0,boolean:!0,bytea:!0,char:!0,date:!0,datemultirange:!0,daterange:!0,datetime:!0,datetime2:!0,decimal:!0,"double precision":!0,float4:!0,float8:!0,int2:!0,int4:!0,int4multirange:!0,int4range:!0,int8:!0,int8multirange:!0,int8range:!0,integer:!0,json:!0,jsonb:!0,numeric:!0,nummultirange:!0,numrange:!0,real:!0,serial:!0,smallint:!0,text:!0,time:!0,timestamp:!0,timestamptz:!0,timetz:!0,tsmultirange:!0,tsrange:!0,tstzmultirange:!0,tstzrange:!0,uuid:!0,varbinary:!0,varchar:!0}),Dw=a([/^varchar\(\d+\)$/,/^char\(\d+\)$/,/^decimal\(\d+, \d+\)$/,/^numeric\(\d+, \d+\)$/,/^binary\(\d+\)$/,/^datetime\(\d+\)$/,/^time\(\d+\)$/,/^timetz\(\d+\)$/,/^timestamp\(\d+\)$/,/^timestamptz\(\d+\)$/,/^datetime2\(\d+\)$/,/^varbinary\(\d+\)$/]),Bh=a({is(t){return t.kind==="DataTypeNode"},create(t){return a({kind:"DataTypeNode",dataType:t})}});function Ph(t){return qw[t]||Dw.some(e=>e.test(t))}function pr(t){if(Le(t))return t.toOperationNode();if(Ph(t))return Bh.create(t);throw new Error(`invalid column data type ${JSON.stringify(t)}`)}var Mh=a({is(t){return t.kind==="CastNode"},create(t,e){return a({kind:"CastNode",expression:t,dataType:e})}});function vu(t=Wn){function e(n,s,i){return new ye(ya(n,s,i))}function r(n,s){return new ye(Wh(n,s))}let o=Object.assign(e,{fn:void 0,eb:void 0,selectFrom(n){return Js({queryId:Oe(),executor:t,queryNode:xe.createFrom(ur(n))})},case(n){return new Mn({node:mt.create(Dt(n)?void 0:Xe(n))})},ref(n,s){return Dt(s)?new ye(Jt(n)):new Fn(nh(n,s))},jsonPath(){return new Fn(go.create())},table(n){return new ye(he(n))},val(n){return new ye(Ie(n))},refTuple(...n){return new ye(Bu.create(n.map(Xe)))},tuple(...n){return new ye(Bu.create(n.map(Ie)))},lit(n){return new ye($s(n))},unary:r,not(n){return r("not",n)},exists(n){return r("exists",n)},neg(n){return r("-",n)},between(n,s,i){return new ye(xo.create(Xe(n),Wt.create("between"),It.create(Ie(s),Ie(i))))},betweenSymmetric(n,s,i){return new ye(xo.create(Xe(n),Wt.create("between symmetric"),It.create(Ie(s),Ie(i))))},and(n){return gt(n)?new ye(In(n,"and")):new ye(fu(n,"and"))},or(n){return gt(n)?new ye(In(n,"or")):new ye(fu(n,"or"))},parens(...n){let s=Ne(n);return Pt.is(s)?new ye(s):new ye(Pt.create(s))},cast(n,s){return new ye(Mh.create(Xe(n),pr(s)))}});return o.fn=Ra(),o.eb=o,o}function cr(t){return vu()}function st(t){if(Le(t))return t.toOperationNode();if(Re(t))return t(cr()).toOperationNode();throw new Error(`invalid expression: ${JSON.stringify(t)}`)}function wa(t){if(Le(t))return t.toOperationNode();if(Re(t))return t(cr()).toOperationNode();throw new Error(`invalid aliased expression: ${JSON.stringify(t)}`)}function Qr(t){return ca(t)||zm(t)||Re(t)}var Ba=class{#e;get table(){return this.#e}constructor(e){this.#e=e}as(e){return new Pu(this.#e,e)}},Pu=class{#e;#t;get table(){return this.#e}get alias(){return this.#t}constructor(e,r){this.#e=e,this.#t=r}toOperationNode(){return wt.create(he(this.#e),J.create(this.#t))}};function Uh(t){return et(t)&&Le(t)&&re(t.table)&&re(t.alias)}function ur(t){return gt(t)?t.map(e=>Go(e)):[Go(t)]}function Go(t){return re(t)?Ou(t):Uh(t)?t.toOperationNode():wa(t)}function Ou(t){let e=" as ";if(t.includes(e)){let[r,o]=t.split(e).map(Fh);return wt.create(he(r),J.create(o))}else return he(t)}function he(t){if(t.includes(".")){let[r,o]=t.split(".").map(Fh);return kt.createWithSchema(r,o)}else return kt.create(t)}function Fh(t){return t.trim()}var Mu=a({is(t){return t.kind==="AddColumnNode"},create(t){return a({kind:"AddColumnNode",column:t})}});var ke=a({is(t){return t.kind==="ColumnDefinitionNode"},create(t,e){return a({kind:"ColumnDefinitionNode",column:ae.create(t),dataType:e})},cloneWithFrontModifier(t,e){return a({...t,frontModifiers:t.frontModifiers?a([...t.frontModifiers,e]):[e]})},cloneWithEndModifier(t,e){return a({...t,endModifiers:t.endModifiers?a([...t.endModifiers,e]):[e]})},cloneWith(t,e){return a({...t,...e})}});var Xs=a({is(t){return t.kind==="DropColumnNode"},create(t){return a({kind:"DropColumnNode",column:ae.create(t)})},cloneWith(t,e){return a({...t,...e})}});var Uu=a({is(t){return t.kind==="RenameColumnNode"},create(t,e){return a({kind:"RenameColumnNode",column:ae.create(t),renameTo:ae.create(e)})}});var Qn=a({is(t){return t.kind==="CheckConstraintNode"},create(t,e){return a({kind:"CheckConstraintNode",expression:t,name:e?J.create(e):void 0})}});var Qh=a({cascade:!0,"no action":!0,restrict:!0,"set default":!0,"set null":!0}),z1=Object.keys(Qh),$n=a({is(t){return t.kind==="ReferencesNode"},create(t,e){return a({kind:"ReferencesNode",table:t,columns:a([...e])})},cloneWithOnDelete(t,e){return a({...t,onDelete:e})},cloneWithOnUpdate(t,e){return a({...t,onUpdate:e})}});function $h(t){return re(t)&&Qh[t]}function Pa(t){return Le(t)?t.toOperationNode():qe.createImmediate(t)}var Zs=a({is(t){return t.kind==="GeneratedNode"},create(t){return a({kind:"GeneratedNode",...t})},createWithExpression(t){return a({kind:"GeneratedNode",always:!0,expression:t})},cloneWith(t,e){return a({...t,...e})}});var jh=a({is(t){return t.kind==="DefaultValueNode"},create(t){return a({kind:"DefaultValueNode",defaultValue:t})}});function jn(t){if($h(t))return t;throw new Error(`invalid OnModifyForeignAction ${t}`)}var Vr=class t{#e;constructor(e){this.#e=e}autoIncrement(){return new t(ke.cloneWith(this.#e,{autoIncrement:!0}))}identity(){return new t(ke.cloneWith(this.#e,{identity:!0}))}primaryKey(){return new t(ke.cloneWith(this.#e,{primaryKey:!0}))}references(e){let r=Jt(e);if(!r.table||En.is(r.column))throw new Error(`invalid call references('${e}'). The reference must have format table.column or schema.table.column`);return new t(ke.cloneWith(this.#e,{references:$n.create(r.table,[r.column])}))}onDelete(e){if(!this.#e.references)throw new Error("on delete constraint can only be added for foreign keys");return new t(ke.cloneWith(this.#e,{references:$n.cloneWithOnDelete(this.#e.references,jn(e))}))}onUpdate(e){if(!this.#e.references)throw new Error("on update constraint can only be added for foreign keys");return new t(ke.cloneWith(this.#e,{references:$n.cloneWithOnUpdate(this.#e.references,jn(e))}))}unique(){return new t(ke.cloneWith(this.#e,{unique:!0}))}notNull(){return new t(ke.cloneWith(this.#e,{notNull:!0}))}unsigned(){return new t(ke.cloneWith(this.#e,{unsigned:!0}))}defaultTo(e){return new t(ke.cloneWith(this.#e,{defaultTo:jh.create(Pa(e))}))}check(e){return new t(ke.cloneWith(this.#e,{check:Qn.create(e.toOperationNode())}))}generatedAlwaysAs(e){return new t(ke.cloneWith(this.#e,{generated:Zs.createWithExpression(e.toOperationNode())}))}generatedAlwaysAsIdentity(){return new t(ke.cloneWith(this.#e,{generated:Zs.create({identity:!0,always:!0})}))}generatedByDefaultAsIdentity(){return new t(ke.cloneWith(this.#e,{generated:Zs.create({identity:!0,byDefault:!0})}))}stored(){if(!this.#e.generated)throw new Error("stored() can only be called after generatedAlwaysAs");return new t(ke.cloneWith(this.#e,{generated:Zs.cloneWith(this.#e.generated,{stored:!0})}))}modifyFront(e){return new t(ke.cloneWithFrontModifier(this.#e,e.toOperationNode()))}nullsNotDistinct(){return new t(ke.cloneWith(this.#e,{nullsNotDistinct:!0}))}ifNotExists(){return new t(ke.cloneWith(this.#e,{ifNotExists:!0}))}modifyEnd(e){return new t(ke.cloneWithEndModifier(this.#e,e.toOperationNode()))}$call(e){return e(this)}toOperationNode(){return this.#e}};var Fu=a({is(t){return t.kind==="ModifyColumnNode"},create(t){return a({kind:"ModifyColumnNode",column:t})}});var dr=a({is(t){return t.kind==="ForeignKeyConstraintNode"},create(t,e,r,o){return a({kind:"ForeignKeyConstraintNode",columns:t,references:$n.create(e,r),name:o?J.create(o):void 0})},cloneWith(t,e){return a({...t,...e})}});var zn=class t{#e;constructor(e){this.#e=e}onDelete(e){return new t(dr.cloneWith(this.#e,{onDelete:jn(e)}))}onUpdate(e){return new t(dr.cloneWith(this.#e,{onUpdate:jn(e)}))}deferrable(){return new t(dr.cloneWith(this.#e,{deferrable:!0}))}notDeferrable(){return new t(dr.cloneWith(this.#e,{deferrable:!1}))}initiallyDeferred(){return new t(dr.cloneWith(this.#e,{initiallyDeferred:!0}))}initiallyImmediate(){return new t(dr.cloneWith(this.#e,{initiallyDeferred:!1}))}$call(e){return e(this)}toOperationNode(){return this.#e}};var Vn=a({is(t){return t.kind==="AddConstraintNode"},create(t){return a({kind:"AddConstraintNode",constraint:t})}});var Cr=a({is(t){return t.kind==="UniqueConstraintNode"},create(t,e,r){return re(t.at(0))&&(Tn("`UniqueConstraintNode.create(columns: string[], ...)` is deprecated - pass `ColumnNode[]` instead."),t=t.map(ae.create)),a({kind:"UniqueConstraintNode",columns:a(t),name:e?J.create(e):void 0,nullsNotDistinct:r})},cloneWith(t,e){return a({...t,...e})}});var Kn=a({is(t){return t.kind==="DropConstraintNode"},create(t){return a({kind:"DropConstraintNode",constraintName:J.create(t)})},cloneWith(t,e){return a({...t,...e})}});var Hn=a({is(t){return t.kind==="AlterColumnNode"},create(t,e,r){return a({kind:"AlterColumnNode",column:ae.create(t),[e]:r})}});var ei=class{#e;constructor(e){this.#e=e}setDataType(e){return new Yo(Hn.create(this.#e,"dataType",pr(e)))}setDefault(e){return new Yo(Hn.create(this.#e,"setDefault",Pa(e)))}dropDefault(){return new Yo(Hn.create(this.#e,"dropDefault",!0))}setNotNull(){return new Yo(Hn.create(this.#e,"setNotNull",!0))}dropNotNull(){return new Yo(Hn.create(this.#e,"dropNotNull",!0))}$call(e){return e(this)}},Yo=class{#e;constructor(e){this.#e=e}toOperationNode(){return this.#e}};var Kr=class{#e;constructor(e){this.#e=a(e)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Ma=class t{#e;constructor(e){this.#e=a(e)}onDelete(e){return new t({...this.#e,constraintBuilder:this.#e.constraintBuilder.onDelete(e)})}onUpdate(e){return new t({...this.#e,constraintBuilder:this.#e.constraintBuilder.onUpdate(e)})}deferrable(){return new t({...this.#e,constraintBuilder:this.#e.constraintBuilder.deferrable()})}notDeferrable(){return new t({...this.#e,constraintBuilder:this.#e.constraintBuilder.notDeferrable()})}initiallyDeferred(){return new t({...this.#e,constraintBuilder:this.#e.constraintBuilder.initiallyDeferred()})}initiallyImmediate(){return new t({...this.#e,constraintBuilder:this.#e.constraintBuilder.initiallyImmediate()})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(pe.cloneWithTableProps(this.#e.node,{addConstraint:Vn.create(this.#e.constraintBuilder.toOperationNode())}),this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var ti=class t{#e;constructor(e){this.#e=a(e)}ifExists(){return new t({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{dropConstraint:Kn.cloneWith(this.#e.node.dropConstraint,{ifExists:!0})})})}cascade(){return new t({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{dropConstraint:Kn.cloneWith(this.#e.node.dropConstraint,{modifier:"cascade"})})})}restrict(){return new t({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{dropConstraint:Kn.cloneWith(this.#e.node.dropConstraint,{modifier:"restrict"})})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Hr=a({is(t){return t.kind==="PrimaryKeyConstraintNode"},create(t,e){return a({kind:"PrimaryKeyConstraintNode",columns:a(t.map(ae.create)),name:e?J.create(e):void 0})},cloneWith(t,e){return a({...t,...e})}});var Ft=a({is(t){return t.kind==="AddIndexNode"},create(t){return a({kind:"AddIndexNode",name:J.create(t)})},cloneWith(t,e){return a({...t,...e})},cloneWithColumns(t,e){return a({...t,columns:[...t.columns||[],...e]})}});var Ua=class t{#e;constructor(e){this.#e=a(e)}unique(){return new t({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{addIndex:Ft.cloneWith(this.#e.node.addIndex,{unique:!0})})})}column(e){return new t({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{addIndex:Ft.cloneWithColumns(this.#e.node.addIndex,[re(e)?kn(e):e.toOperationNode()])})})}columns(e){return new t({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{addIndex:Ft.cloneWithColumns(this.#e.node.addIndex,e.map(r=>re(r)?kn(r):r.toOperationNode()))})})}expression(e){return new t({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{addIndex:Ft.cloneWithColumns(this.#e.node.addIndex,[e.toOperationNode()])})})}using(e){return new t({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{addIndex:Ft.cloneWith(this.#e.node.addIndex,{using:Ve.createWithSql(e)})})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Gn=class t{#e;constructor(e){this.#e=e}nullsNotDistinct(){return new t(Cr.cloneWith(this.#e,{nullsNotDistinct:!0}))}deferrable(){return new t(Cr.cloneWith(this.#e,{deferrable:!0}))}notDeferrable(){return new t(Cr.cloneWith(this.#e,{deferrable:!1}))}initiallyDeferred(){return new t(Cr.cloneWith(this.#e,{initiallyDeferred:!0}))}initiallyImmediate(){return new t(Cr.cloneWith(this.#e,{initiallyDeferred:!1}))}$call(e){return e(this)}toOperationNode(){return this.#e}};var Jn=class t{#e;constructor(e){this.#e=e}deferrable(){return new t(Hr.cloneWith(this.#e,{deferrable:!0}))}notDeferrable(){return new t(Hr.cloneWith(this.#e,{deferrable:!1}))}initiallyDeferred(){return new t(Hr.cloneWith(this.#e,{initiallyDeferred:!0}))}initiallyImmediate(){return new t(Hr.cloneWith(this.#e,{initiallyDeferred:!1}))}$call(e){return e(this)}toOperationNode(){return this.#e}};var Yn=class{#e;constructor(e){this.#e=e}$call(e){return e(this)}toOperationNode(){return this.#e}};var zh=a({is(t){return t.kind==="RenameConstraintNode"},create(t,e){return a({kind:"RenameConstraintNode",oldName:J.create(t),newName:J.create(e)})}});var ri=class t{#e;constructor(e){this.#e=a({...e})}ifExists(){return new t({...this.#e,node:Xs.cloneWith(this.#e.node,{ifExists:!0})})}toOperationNode(){return this.#e.node}};var Fa=class{#e;constructor(e){this.#e=a(e)}renameTo(e){return new Kr({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{renameTo:he(e)})})}setSchema(e){return new Kr({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{setSchema:J.create(e)})})}alterColumn(e,r){let o=r(new ei(e));return new Xo({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,o.toOperationNode())})}dropColumn(e,r=ot){let o=r(new ri({node:Xs.create(e)}));return new Xo({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,o.toOperationNode())})}renameColumn(e,r){return new Xo({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,Uu.create(e,r))})}addColumn(e,r,o=ot){let n=o(new Vr(ke.create(e,pr(r))));return new Xo({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,Mu.create(n.toOperationNode()))})}modifyColumn(e,r,o=ot){let n=o(new Vr(ke.create(e,pr(r))));return new Xo({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,Fu.create(n.toOperationNode()))})}addUniqueConstraint(e,r,o=ot){let n=o(new Gn(Cr.create(r.map(s=>re(s)?ae.create(s):st(s)),e)));return new Kr({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{addConstraint:Vn.create(n.toOperationNode())})})}addCheckConstraint(e,r,o=ot){let n=o(new Yn(Qn.create(r.toOperationNode(),e)));return new Kr({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{addConstraint:Vn.create(n.toOperationNode())})})}addForeignKeyConstraint(e,r,o,n,s=ot){let i=s(new zn(dr.create(r.map(ae.create),he(o),n.map(ae.create),e)));return new Ma({...this.#e,constraintBuilder:i})}addPrimaryKeyConstraint(e,r,o=ot){let n=o(new Jn(Hr.create(r,e)));return new Kr({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{addConstraint:Vn.create(n.toOperationNode())})})}dropConstraint(e){return new ti({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{dropConstraint:Kn.create(e)})})}renameConstraint(e,r){return new ti({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{renameConstraint:zh.create(e,r)})})}addIndex(e){return new Ua({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{addIndex:Ft.create(e)})})}dropIndex(e){return new Kr({...this.#e,node:pe.cloneWithTableProps(this.#e.node,{dropIndex:yo.create(e)})})}$call(e){return e(this)}},Xo=class t{#e;constructor(e){this.#e=a(e)}alterColumn(e,r){let o=r(new ei(e));return new t({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,o.toOperationNode())})}dropColumn(e,r=ot){let o=r(new ri({node:Xs.create(e)}));return new t({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,o.toOperationNode())})}renameColumn(e,r){return new t({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,Uu.create(e,r))})}addColumn(e,r,o=ot){let n=o(new Vr(ke.create(e,pr(r))));return new t({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,Mu.create(n.toOperationNode()))})}modifyColumn(e,r,o=ot){let n=o(new Vr(ke.create(e,pr(r))));return new t({...this.#e,node:pe.cloneWithColumnAlteration(this.#e.node,Fu.create(n.toOperationNode()))})}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Xn=class extends Cn{transformPrimitiveValueList(e){return bo.create(e.values.map(qe.createImmediate))}transformValue(e){return qe.createImmediate(e.value)}};var Qa=class t{#e;constructor(e){this.#e=a(e)}ifNotExists(){return new t({...this.#e,node:nr.cloneWith(this.#e.node,{ifNotExists:!0})})}unique(){return new t({...this.#e,node:nr.cloneWith(this.#e.node,{unique:!0})})}nullsNotDistinct(){return new t({...this.#e,node:nr.cloneWith(this.#e.node,{nullsNotDistinct:!0})})}on(e){return new t({...this.#e,node:nr.cloneWith(this.#e.node,{table:he(e)})})}column(e){return new t({...this.#e,node:nr.cloneWithColumns(this.#e.node,[re(e)?kn(e):e.toOperationNode()])})}columns(e){return new t({...this.#e,node:nr.cloneWithColumns(this.#e.node,e.map(r=>re(r)?kn(r):r.toOperationNode()))})}expression(e){return new t({...this.#e,node:nr.cloneWithColumns(this.#e.node,[e.toOperationNode()])})}using(e){return new t({...this.#e,node:nr.cloneWith(this.#e.node,{using:Ve.createWithSql(e)})})}where(...e){let r=new Xn;return new t({...this.#e,node:Q.cloneWithWhere(this.#e.node,r.transformNode(Ne(e),this.#e.queryId))})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var $a=class t{#e;constructor(e){this.#e=a(e)}ifNotExists(){return new t({...this.#e,node:aa.cloneWith(this.#e.node,{ifNotExists:!0})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};function Vh(t){if(jm.includes(t))return t;throw new Error(`invalid OnCommitAction ${t}`)}var ja=class t{#e;constructor(e){this.#e=e}using(e){return new t(Ft.cloneWith(this.#e,{using:Ve.createWithSql(e)}))}$call(e){return e(this)}toOperationNode(){return this.#e}};var za=class t{#e;constructor(e){this.#e=a(e)}temporary(){return new t({...this.#e,node:nt.cloneWith(this.#e.node,{temporary:!0})})}onCommit(e){return new t({...this.#e,node:nt.cloneWith(this.#e.node,{onCommit:Vh(e)})})}ifNotExists(){return new t({...this.#e,node:nt.cloneWith(this.#e.node,{ifNotExists:!0})})}addColumn(e,r,o=ot){let n=o(new Vr(ke.create(e,pr(r))));return new t({...this.#e,node:nt.cloneWithColumn(this.#e.node,n.toOperationNode())})}addPrimaryKeyConstraint(e,r,o=ot){let n=o(new Jn(Hr.create(r,e)));return new t({...this.#e,node:nt.cloneWithConstraint(this.#e.node,n.toOperationNode())})}addUniqueConstraint(e,r,o=ot){let n=o(new Gn(Cr.create(r.map(s=>re(s)?ae.create(s):st(s)),e)));return new t({...this.#e,node:nt.cloneWithConstraint(this.#e.node,n.toOperationNode())})}addIndex(e,r,o=ot){let n=o(new ja(Ft.cloneWithColumns(Ft.create(e),r.map(s=>re(s)?ae.create(s):st(s)))));return new t({...this.#e,node:nt.cloneWithIndex(this.#e.node,n.toOperationNode())})}addCheckConstraint(e,r,o=ot){let n=o(new Yn(Qn.create(r.toOperationNode(),e)));return new t({...this.#e,node:nt.cloneWithConstraint(this.#e.node,n.toOperationNode())})}addForeignKeyConstraint(e,r,o,n,s=ot){let i=s(new zn(dr.create(r.map(ae.create),he(o),n.map(ae.create),e)));return new t({...this.#e,node:nt.cloneWithConstraint(this.#e.node,i.toOperationNode())})}modifyFront(e){return new t({...this.#e,node:nt.cloneWithFrontModifier(this.#e.node,e.toOperationNode())})}modifyEnd(e){return new t({...this.#e,node:nt.cloneWithEndModifier(this.#e.node,e.toOperationNode())})}as(e){return new t({...this.#e,node:nt.cloneWith(this.#e.node,{selectQuery:st(e)})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Va=class t{#e;constructor(e){this.#e=a(e)}on(e){return new t({...this.#e,node:yo.cloneWith(this.#e.node,{table:he(e)})})}ifExists(){return new t({...this.#e,node:yo.cloneWith(this.#e.node,{ifExists:!0})})}cascade(){return new t({...this.#e,node:yo.cloneWith(this.#e.node,{cascade:!0})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Ka=class t{#e;constructor(e){this.#e=a(e)}ifExists(){return new t({...this.#e,node:Qs.cloneWith(this.#e.node,{ifExists:!0})})}cascade(){return new t({...this.#e,node:Qs.cloneWith(this.#e.node,{cascade:!0})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Ha=class t{#e;constructor(e){this.#e=a(e)}temporary(){return new t({...this.#e,node:Nn.cloneWith(this.#e.node,{temporary:!0})})}ifExists(){return new t({...this.#e,node:Nn.cloneWith(this.#e.node,{ifExists:!0})})}cascade(){return new t({...this.#e,node:Nn.cloneWith(this.#e.node,{cascade:!0})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var fr=a({is(t){return t.kind==="CreateViewNode"},create(t){return a({kind:"CreateViewNode",name:bt.create(t)})},cloneWith(t,e){return a({...t,...e})}});var Ga=class{#e=new Xn;transformQuery(e){return this.#e.transformNode(e.node,e.queryId)}transformResult(e){return Promise.resolve(e.result)}};var Ja=class t{#e;constructor(e){this.#e=a(e)}temporary(){return new t({...this.#e,node:fr.cloneWith(this.#e.node,{temporary:!0})})}materialized(){return new t({...this.#e,node:fr.cloneWith(this.#e.node,{materialized:!0})})}ifNotExists(){return new t({...this.#e,node:fr.cloneWith(this.#e.node,{ifNotExists:!0})})}orReplace(){return new t({...this.#e,node:fr.cloneWith(this.#e.node,{orReplace:!0})})}columns(e){return new t({...this.#e,node:fr.cloneWith(this.#e.node,{columns:e.map(uu)})})}as(e){let r=e.withPlugin(new Ga).toOperationNode();return new t({...this.#e,node:fr.cloneWith(this.#e.node,{as:r})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Zn=a({is(t){return t.kind==="DropViewNode"},create(t){return a({kind:"DropViewNode",name:bt.create(t)})},cloneWith(t,e){return a({...t,...e})}});var Ya=class t{#e;constructor(e){this.#e=a(e)}materialized(){return new t({...this.#e,node:Zn.cloneWith(this.#e.node,{materialized:!0})})}ifExists(){return new t({...this.#e,node:Zn.cloneWith(this.#e.node,{ifExists:!0})})}cascade(){return new t({...this.#e,node:Zn.cloneWith(this.#e.node,{cascade:!0})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Xa=a({is(t){return t.kind==="CreateTypeNode"},create(t){return a({kind:"CreateTypeNode",name:t})},cloneWithEnum(t,e){return a({...t,enum:bo.create(e.map(qe.createImmediate))})}});var Za=class t{#e;constructor(e){this.#e=a(e)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}asEnum(e){return new t({...this.#e,node:Xa.cloneWithEnum(this.#e.node,e)})}$call(e){return e(this)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var oi=a({is(t){return t.kind==="DropTypeNode"},create(t){return Array.isArray(t)||(t=[t]),a({kind:"DropTypeNode",name:t[0],additionalNames:t.slice(1)})},cloneWith(t,e){return a({...t,...e})}});var ec=class t{#e;constructor(e){this.#e=a(e)}ifExists(){return new t({...this.#e,node:oi.cloneWith(this.#e.node,{ifExists:!0})})}cascade(){return new t({...this.#e,node:oi.cloneWith(this.#e.node,{cascade:!0})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};function tc(t){if(t.includes(".")){let r=t.split(".").map(Ww);if(r.length===2)return bt.createWithSchema(r[0],r[1]);throw new Error(`invalid schemable identifier ${t}`)}else return bt.create(t)}function Kh(t){return Array.isArray(t)||(t=[t]),t.map(tc)}function Ww(t){return t.trim()}var es=a({is(t){return t.kind==="RefreshMaterializedViewNode"},create(t){return a({kind:"RefreshMaterializedViewNode",name:bt.create(t)})},cloneWith(t,e){return a({...t,...e})}});var rc=class t{#e;constructor(e){this.#e=a(e)}concurrently(){return new t({...this.#e,node:es.cloneWith(this.#e.node,{concurrently:!0,withNoData:!1})})}withData(){return new t({...this.#e,node:es.cloneWith(this.#e.node,{withNoData:!1})})}withNoData(){return new t({...this.#e,node:es.cloneWith(this.#e.node,{withNoData:!0,concurrently:!1})})}$call(e){return e(this)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){await this.#e.executor.executeQuery(this.compile(),e)}};var Lr=a({is(t){return t.kind==="AlterTypeNode"},create(t){return a({kind:"AlterTypeNode",name:t})},cloneWith(t,e){return a({...t,...e})}});var ni=a({is(t){return t.kind==="AddValueNode"},create(t){return a({kind:"AddValueNode",value:t})},cloneWith(t,e){return a({...t,...e})}});var To=class{#e;constructor(e){this.#e=a(e)}toOperationNode(){return this.#e.executor.transformQuery(this.#e.node,this.#e.queryId)}compile(){return this.#e.executor.compileQuery(this.toOperationNode(),this.#e.queryId)}async execute(e){return await this.#e.executor.executeQuery(this.compile(),e)}};var Qu,si=class extends To{#e;constructor(e){super(e),this.#e=e}ifNotExists(){return new Qu({...this.#e,node:Lr.cloneWith(this.#e.node,{addValue:ni.cloneWith(this.#e.node.addValue,{ifNotExists:!0})})})}before(e){return this.#t(e,!0)}after(e){return this.#t(e,!1)}#t(e,r){return new Qu({...this.#e,node:Lr.cloneWith(this.#e.node,{addValue:ni.cloneWith(this.#e.node.addValue,{isBefore:r,neighborValue:qe.createImmediate(e)})})})}};Qu=si;var Hh=a({is(t){return t.kind==="RenameValueNode"},create(t,e){return a({kind:"RenameValueNode",oldValue:t,newValue:e})}});var oc=class{#e;constructor(e){this.#e=a(e)}addValue(e){return new si({...this.#e,node:Lr.cloneWith(this.#e.node,{addValue:ni.create(qe.createImmediate(e))})})}renameTo(e){return new To({...this.#e,node:Lr.cloneWith(this.#e.node,{renameTo:J.create(e)})})}renameValue(e,r){return new To({...this.#e,node:Lr.cloneWith(this.#e.node,{renameValue:Hh.create(qe.createImmediate(e),qe.createImmediate(r))})})}setSchema(e){return new To({...this.#e,node:Lr.cloneWith(this.#e.node,{setSchema:J.create(e)})})}};var nc=class t{#e;constructor(e){this.#e=e}createTable(e){return new za({queryId:Oe(),executor:this.#e,node:nt.create(he(e))})}dropTable(e){return new Ha({queryId:Oe(),executor:this.#e,node:Nn.create(he(e))})}createIndex(e){return new Qa({queryId:Oe(),executor:this.#e,node:nr.create(e)})}dropIndex(e){return new Va({queryId:Oe(),executor:this.#e,node:yo.create(e)})}createSchema(e){return new $a({queryId:Oe(),executor:this.#e,node:aa.create(e)})}dropSchema(e){return new Ka({queryId:Oe(),executor:this.#e,node:Qs.create(e)})}alterTable(e){return new Fa({queryId:Oe(),executor:this.#e,node:pe.create(he(e))})}createView(e){return new Ja({queryId:Oe(),executor:this.#e,node:fr.create(e)})}refreshMaterializedView(e){return new rc({queryId:Oe(),executor:this.#e,node:es.create(e)})}dropView(e){return new Ya({queryId:Oe(),executor:this.#e,node:Zn.create(e)})}createType(e){return new Za({queryId:Oe(),executor:this.#e,node:Xa.create(tc(e))})}alterType(e){return new oc({executor:this.#e,node:Lr.create(tc(e)),queryId:Oe()})}dropType(e){return new ec({queryId:Oe(),executor:this.#e,node:oi.create(Kh(e))})}withPlugin(e){return new t(this.#e.withPlugin(e))}withoutPlugins(){return new t(this.#e.withoutPlugins())}withSchema(e){return new t(this.#e.withPluginAtFront(new Ir(e)))}};var sc=class{ref(e){return new ua(e)}table(e){return new Ba(e)}};var ic=class{#e;constructor(e){this.#e=e}async provideConnection(e,r){let o=await this.#e.acquireConnection(r);try{return await e(o)}finally{await this.#e.releaseConnection(o,r)}}};var ac=class t extends Dn{#e;#t;#r;constructor(e,r,o,n=[]){super(n),this.#e=e,this.#t=r,this.#r=o}get adapter(){return this.#t}compileQuery(e,r){return this.#e.compileQuery(e,r)}provideConnection(e,r){return this.#r.provideConnection(e,r)}withPlugins(e){return new t(this.#e,this.#t,this.#r,[...this.plugins,...e])}withPlugin(e){return new t(this.#e,this.#t,this.#r,[...this.plugins,e])}withPluginAtFront(e){return new t(this.#e,this.#t,this.#r,[e,...this.plugins])}withConnectionProvider(e){return new t(this.#e,this.#t,e,[...this.plugins])}withoutPlugins(){return new t(this.#e,this.#t,this.#r,[])}};function cc(){return typeof performance<"u"&&Re(performance.now)?performance.now():Date.now()}var lc=class{#e;#t;async obtainLock(){for(;this.#e;)await this.#e;this.#e=new Promise(e=>{this.#t=e})}releaseLock(){let e=this.#t;this.#e=void 0,this.#t=void 0,e?.()}};var uc=class{#e;#t;#r;#s;#n;#a=new WeakSet;#o;constructor(e,r,o){this.#e=e,this.#s=!1,this.#t=o,r.supportsMultipleConnections===!1&&(this.#o=new lc)}async init(e){if(this.#n)throw new Error("driver has already been destroyed");this.#r??=this.#e.init(e).then(()=>{this.#s=!0}).catch(r=>{throw this.#r=void 0,r}),await qn(this.#r,e?.signal,"init")}async acquireConnection(e){if(this.#n)throw new Error("driver has already been destroyed");if(this.#s||await this.init(e),this.#o){let n=this.#o.obtainLock();await qn(n,e?.signal,"acquireConnection:mutex",()=>n.then(()=>this.#o?.releaseLock()))}let r=this.#e.acquireConnection(e),o=await qn(r,e?.signal,"acquireConnection:acquire",()=>r?.then(n=>this.releaseConnection(n).catch(vr("driver.releaseConnection"))).catch(vr("driver.acquireConnection")));return this.#a.has(o)||(this.#i()&&this.#c(o),this.#a.add(o)),o}async releaseConnection(e,r){await this.#e.releaseConnection(e,r),this.#o?.releaseLock()}async beginTransaction(e,r){return await this.#e.beginTransaction(e,r)}async commitTransaction(e){return await this.#e.commitTransaction(e)}async rollbackTransaction(e){return await this.#e.rollbackTransaction(e)}async savepoint(e,r,o){if(this.#e.savepoint)return await this.#e.savepoint(e,r,o);throw new Error("The `savepoint` method is not supported by this driver")}async rollbackToSavepoint(e,r,o){if(this.#e.rollbackToSavepoint)return await this.#e.rollbackToSavepoint(e,r,o);throw new Error("The `rollbackToSavepoint` method is not supported by this driver")}async releaseSavepoint(e,r,o){if(this.#e.releaseSavepoint)return await this.#e.releaseSavepoint(e,r,o);throw new Error("The `releaseSavepoint` method is not supported by this driver")}async destroy(e){this.#r&&(await qn(this.#r,e?.signal,"destroy:initPromise"),this.#n??=this.#e.destroy(e).catch(r=>{throw this.#n=void 0,r}),await qn(this.#n,e?.signal,"destroy"))}#i(){return this.#t.isLevelEnabled("query")||this.#t.isLevelEnabled("error")}#c(e){let r=e.executeQuery,o=e.streamQuery,n=this;e.executeQuery=async(s,i)=>{let c,l=cc();try{return await r.call(e,s,i)}catch(u){throw c=u,await n.#l(u,s,l),u}finally{c||await n.#u(s,l)}},e.streamQuery=async function*(s,i,c){let l,u=cc();try{for await(let f of o.call(e,s,i,c))yield f}catch(f){throw l=f,await n.#l(f,s,u),f}finally{l||await n.#u(s,u,!0)}}}async#l(e,r,o){await this.#t.error(()=>({level:"error",error:e,query:r,queryDurationMillis:this.#p(o)}))}async#u(e,r,o=!1){await this.#t.query(()=>({level:"query",isStream:o,query:e,queryDurationMillis:this.#p(r)}))}#p(e){return cc()-e}};var Bw=()=>{},ts=class{#e;#t;constructor(e){this.#e=e}async provideConnection(e){for(;this.#t;)await this.#t.catch(Bw);return this.#t=this.#r(e).finally(()=>{this.#t=void 0}),this.#t}async#r(e){return await e(this.#e)}};var Pw=["read only","read write"],Mw=["read uncommitted","read committed","repeatable read","serializable","snapshot"];function $u(t){if(t.accessMode&&!Pw.includes(t.accessMode))throw new Error(`invalid transaction access mode ${t.accessMode}`);if(t.isolationLevel&&!Mw.includes(t.isolationLevel))throw new Error(`invalid transaction isolation level ${t.isolationLevel}`)}var Uw=["query","error"],zM=a(Uw),pc=class{#e;#t;constructor(e){Re(e)?(this.#t=e,this.#e=a({query:!0,error:!0})):(this.#t=Fw,this.#e=a({query:e.includes("query"),error:e.includes("error")}))}isLevelEnabled(e){return this.#e[e]}async query(e){this.#e.query&&await this.#t(e())}async error(e){this.#e.error&&await this.#t(e())}};function Fw(t){if(t.level==="query"){let e=`kysely:query:${t.isStream?"stream:":""}`;console.log(`${e} ${t.query.sql}`),console.log(`${e} duration: ${t.queryDurationMillis.toFixed(1)}ms`)}else t.level==="error"&&(t.error instanceof Error?console.error(`kysely:error: ${t.error.stack??t.error.message}`):console.error(`kysely:error: ${JSON.stringify({error:t.error,query:t.query.sql,queryDurationMillis:t.queryDurationMillis})}`))}function Gh(t){return et(t)&&Re(t.compile)}Symbol.asyncDispose??=Symbol("Symbol.asyncDispose");var rs=class t extends Bn{#e;constructor(e){let r,o;if(Qw(e))r={executor:e.executor},o={...e};else{let n=e.dialect,s=n.createDriver(),i=n.createQueryCompiler(),c=n.createAdapter(),l=new pc(e.log??[]),u=new uc(s,c,l),f=new ic(u),m=new ac(i,c,f,e.plugins??[]);r={executor:m},o={config:e,executor:m,dialect:n,driver:u}}super(r),this.#e=a(o)}get schema(){return new nc(this.#e.executor)}get dynamic(){return new sc}get introspection(){return this.#e.dialect.createIntrospector(this.withoutPlugins())}case(e){return new Mn({node:mt.create(Dt(e)?void 0:st(e))})}get fn(){return Ra()}transaction(){return new zu({...this.#e})}startTransaction(){return new Vu({...this.#e})}connection(){return new ju({...this.#e})}withPlugin(e){return new t({...this.#e,executor:this.#e.executor.withPlugin(e)})}withoutPlugins(){return new t({...this.#e,executor:this.#e.executor.withoutPlugins()})}withSchema(e){return new t({...this.#e,executor:this.#e.executor.withPluginAtFront(new Ir(e))})}$extendTables(){return new t({...this.#e})}$omitTables(){return new t({...this.#e})}$pickTables(){return new t({...this.#e})}withTables(){return this.$extendTables()}async destroy(){await this.#e.driver.destroy()}get isTransaction(){return!1}getExecutor(){return this.#e.executor}async executeQuery(e,r){let o=Gh(e)?e.compile():e;return await this.#e.executor.executeQuery(o,r)}async[Symbol.asyncDispose](){await this.destroy()}},fc=class t extends rs{#e;constructor(e){super(e),this.#e=e}get isTransaction(){return!0}transaction(){throw new Error("calling the transaction method for a Transaction is not supported")}startTransaction(){throw new Error("calling the controlled transaction method for a Transaction is not supported")}connection(){throw new Error("calling the connection method for a Transaction is not supported")}destroy(){throw new Error("calling the destroy method for a Transaction is not supported")}withPlugin(e){return new t({...this.#e,executor:this.#e.executor.withPlugin(e)})}withoutPlugins(){return new t({...this.#e,executor:this.#e.executor.withoutPlugins()})}withSchema(e){return new t({...this.#e,executor:this.#e.executor.withPluginAtFront(new Ir(e))})}withTables(){return new t({...this.#e})}$extendTables(){return new t({...this.#e})}$omitTables(){return new t({...this.#e})}$pickTables(){return new t({...this.#e})}};function Qw(t){return et(t)&&et(t.config)&&et(t.driver)&&et(t.executor)&&et(t.dialect)}var ju=class{#e;constructor(e){this.#e=a(e)}async execute(e,r){return this.#e.executor.provideConnection(async o=>{let n=this.#e.executor.withConnectionProvider(new ts(o)),s=new rs({...this.#e,executor:n});return await e(s)},a({signal:r?.signal}))}},zu=class t{#e;constructor(e){this.#e=a(e)}setAccessMode(e){return new t({...this.#e,accessMode:e})}setIsolationLevel(e){return new t({...this.#e,isolationLevel:e})}async execute(e){let{isolationLevel:r,accessMode:o,...n}=this.#e,s={isolationLevel:r,accessMode:o};return $u(s),this.#e.executor.provideConnection(async i=>{let c={isCommitted:!1,isRolledBack:!1},l=new mc(this.#e.executor.withConnectionProvider(new ts(i)),c),u=new fc({...n,executor:l}),f=!1;try{await this.#e.driver.beginTransaction(i,s),f=!0;let m=await e(u);return await this.#e.driver.commitTransaction(i),c.isCommitted=!0,m}catch(m){throw f&&(await this.#e.driver.rollbackTransaction(i),c.isRolledBack=!0),m}})}},Vu=class t{#e;constructor(e){this.#e=a(e)}setAccessMode(e){return new t({...this.#e,accessMode:e})}setIsolationLevel(e){return new t({...this.#e,isolationLevel:e})}async execute(){let{isolationLevel:e,accessMode:r,...o}=this.#e,n={isolationLevel:e,accessMode:r};$u(n);let s=await Rn(this.#e.executor);try{await this.#e.driver.beginTransaction(s.connection,n)}catch(i){throw s.release(),i}return new Ku({...o,connection:s,state:{isCommitted:!1,isRolledBack:!1},executor:this.#e.executor.withConnectionProvider(new ts(s.connection))})}},Ku=class t extends fc{#e;#t;constructor(e){e={...e,executor:new mc(e.executor,e.state)};let{connection:r,state:o,...n}=e;super(n),this.#e=a(e);let s=Oe();this.#t=i=>e.executor.compileQuery(i,s)}get isCommitted(){return this.#e.state.isCommitted}get isRolledBack(){return this.#e.state.isRolledBack}commit(){return new Zo(async()=>{await this.#e.executor.provideConnection(async e=>{await this.#e.driver.commitTransaction(e),this.#e.state.isCommitted=!0,this.#e.connection.release()})})}rollback(){return new Zo(async()=>{await this.#e.executor.provideConnection(async e=>{try{await this.#e.driver.rollbackTransaction(e)}finally{this.#e.state.isRolledBack=!0,this.#e.connection.release()}})})}savepoint(e){return new Zo(async()=>(await this.#e.executor.provideConnection(async r=>{await this.#e.driver.savepoint?.(r,e,this.#t)}),new t({...this.#e})))}rollbackToSavepoint(e){return new Zo(async()=>(await this.#e.executor.provideConnection(async r=>{await this.#e.driver.rollbackToSavepoint?.(r,e,this.#t)}),new t({...this.#e})))}releaseSavepoint(e){return new Zo(async()=>(await this.#e.executor.provideConnection(async r=>{await this.#e.driver.releaseSavepoint?.(r,e,this.#t)}),new t({...this.#e})))}withPlugin(e){return new t({...this.#e,executor:this.#e.executor.withPlugin(e)})}withoutPlugins(){return new t({...this.#e,executor:this.#e.executor.withoutPlugins()})}withSchema(e){return new t({...this.#e,executor:this.#e.executor.withPluginAtFront(new Ir(e))})}withTables(){return new t({...this.#e})}$extendTables(){return new t({...this.#e})}$omitTables(){return new t({...this.#e})}$pickTables(){return new t({...this.#e})}},Zo=class{#e;constructor(e){this.#e=e}async execute(){return await this.#e()}};function dc(t){if(t.isCommitted)throw new Error("Transaction is already committed");if(t.isRolledBack)throw new Error("Transaction is already rolled back")}var mc=class t{#e;#t;constructor(e,r){this.#e=e instanceof t?e.#e:e,this.#t=r}get adapter(){return this.#e.adapter}get plugins(){return this.#e.plugins}transformQuery(e,r){return this.#e.transformQuery(e,r)}compileQuery(e,r){return this.#e.compileQuery(e,r)}provideConnection(e,r){return dc(this.#t),this.#e.provideConnection(async o=>(dc(this.#t),await e(o)),r)}executeQuery(e,r){return dc(this.#t),this.#e.withConnectionProvider(this).executeQuery(e,r)}stream(e,r,o){return dc(this.#t),this.#e.withConnectionProvider(this).stream(e,r,o)}withConnectionProvider(e){return new t(this.#e.withConnectionProvider(e),this.#t)}withPlugin(e){return new t(this.#e.withPlugin(e),this.#t)}withPlugins(e){return new t(this.#e.withPlugins(e),this.#t)}withPluginAtFront(e){return new t(this.#e.withPluginAtFront(e),this.#t)}withoutPlugins(){return new t(this.#e.withoutPlugins(),this.#t)}};var hc=class{nodeStack=[];get parentNode(){return this.nodeStack[this.nodeStack.length-2]}#e=a({AliasNode:this.visitAlias.bind(this),ColumnNode:this.visitColumn.bind(this),IdentifierNode:this.visitIdentifier.bind(this),SchemableIdentifierNode:this.visitSchemableIdentifier.bind(this),RawNode:this.visitRaw.bind(this),ReferenceNode:this.visitReference.bind(this),SelectQueryNode:this.visitSelectQuery.bind(this),SelectionNode:this.visitSelection.bind(this),TableNode:this.visitTable.bind(this),FromNode:this.visitFrom.bind(this),SelectAllNode:this.visitSelectAll.bind(this),AndNode:this.visitAnd.bind(this),OrNode:this.visitOr.bind(this),ValueNode:this.visitValue.bind(this),ValueListNode:this.visitValueList.bind(this),PrimitiveValueListNode:this.visitPrimitiveValueList.bind(this),ParensNode:this.visitParens.bind(this),JoinNode:this.visitJoin.bind(this),OperatorNode:this.visitOperator.bind(this),WhereNode:this.visitWhere.bind(this),InsertQueryNode:this.visitInsertQuery.bind(this),DeleteQueryNode:this.visitDeleteQuery.bind(this),ReturningNode:this.visitReturning.bind(this),CreateTableNode:this.visitCreateTable.bind(this),AddColumnNode:this.visitAddColumn.bind(this),ColumnDefinitionNode:this.visitColumnDefinition.bind(this),DropTableNode:this.visitDropTable.bind(this),DataTypeNode:this.visitDataType.bind(this),OrderByNode:this.visitOrderBy.bind(this),OrderByItemNode:this.visitOrderByItem.bind(this),GroupByNode:this.visitGroupBy.bind(this),GroupByItemNode:this.visitGroupByItem.bind(this),UpdateQueryNode:this.visitUpdateQuery.bind(this),ColumnUpdateNode:this.visitColumnUpdate.bind(this),LimitNode:this.visitLimit.bind(this),OffsetNode:this.visitOffset.bind(this),OnConflictNode:this.visitOnConflict.bind(this),OnDuplicateKeyNode:this.visitOnDuplicateKey.bind(this),CreateIndexNode:this.visitCreateIndex.bind(this),DropIndexNode:this.visitDropIndex.bind(this),ListNode:this.visitList.bind(this),PrimaryKeyConstraintNode:this.visitPrimaryKeyConstraint.bind(this),UniqueConstraintNode:this.visitUniqueConstraint.bind(this),ReferencesNode:this.visitReferences.bind(this),CheckConstraintNode:this.visitCheckConstraint.bind(this),WithNode:this.visitWith.bind(this),CommonTableExpressionNode:this.visitCommonTableExpression.bind(this),CommonTableExpressionNameNode:this.visitCommonTableExpressionName.bind(this),HavingNode:this.visitHaving.bind(this),CreateSchemaNode:this.visitCreateSchema.bind(this),DropSchemaNode:this.visitDropSchema.bind(this),AlterTableNode:this.visitAlterTable.bind(this),DropColumnNode:this.visitDropColumn.bind(this),RenameColumnNode:this.visitRenameColumn.bind(this),AlterColumnNode:this.visitAlterColumn.bind(this),ModifyColumnNode:this.visitModifyColumn.bind(this),AddConstraintNode:this.visitAddConstraint.bind(this),DropConstraintNode:this.visitDropConstraint.bind(this),RenameConstraintNode:this.visitRenameConstraint.bind(this),ForeignKeyConstraintNode:this.visitForeignKeyConstraint.bind(this),CreateViewNode:this.visitCreateView.bind(this),RefreshMaterializedViewNode:this.visitRefreshMaterializedView.bind(this),DropViewNode:this.visitDropView.bind(this),GeneratedNode:this.visitGenerated.bind(this),DefaultValueNode:this.visitDefaultValue.bind(this),OnNode:this.visitOn.bind(this),ValuesNode:this.visitValues.bind(this),SelectModifierNode:this.visitSelectModifier.bind(this),CreateTypeNode:this.visitCreateType.bind(this),DropTypeNode:this.visitDropType.bind(this),ExplainNode:this.visitExplain.bind(this),DefaultInsertValueNode:this.visitDefaultInsertValue.bind(this),AggregateFunctionNode:this.visitAggregateFunction.bind(this),OverNode:this.visitOver.bind(this),PartitionByNode:this.visitPartitionBy.bind(this),PartitionByItemNode:this.visitPartitionByItem.bind(this),SetOperationNode:this.visitSetOperation.bind(this),BinaryOperationNode:this.visitBinaryOperation.bind(this),UnaryOperationNode:this.visitUnaryOperation.bind(this),UsingNode:this.visitUsing.bind(this),FunctionNode:this.visitFunction.bind(this),CaseNode:this.visitCase.bind(this),WhenNode:this.visitWhen.bind(this),JSONReferenceNode:this.visitJSONReference.bind(this),JSONPathNode:this.visitJSONPath.bind(this),JSONPathLegNode:this.visitJSONPathLeg.bind(this),JSONOperatorChainNode:this.visitJSONOperatorChain.bind(this),TupleNode:this.visitTuple.bind(this),MergeQueryNode:this.visitMergeQuery.bind(this),MatchedNode:this.visitMatched.bind(this),AddIndexNode:this.visitAddIndex.bind(this),CastNode:this.visitCast.bind(this),FetchNode:this.visitFetch.bind(this),TopNode:this.visitTop.bind(this),OutputNode:this.visitOutput.bind(this),OrActionNode:this.visitOrAction.bind(this),CollateNode:this.visitCollate.bind(this),AlterTypeNode:this.visitAlterType.bind(this),AddValueNode:this.visitAddValue.bind(this),RenameValueNode:this.visitRenameValue.bind(this)});visitNode=e=>{this.nodeStack.push(e),this.#e[e.kind](e),this.nodeStack.pop()}};var $w=/'/g,jw=/['"]/g,yc=class extends hc{#e="";#t=[];get numParameters(){return this.#t.length}compileQuery(e,r){return this.#e="",this.#t=[],this.nodeStack.splice(0,this.nodeStack.length),this.visitNode(e),a({query:e,queryId:r,sql:this.getSql(),parameters:[...this.#t]})}getSql(){return this.#e}visitSelectQuery(e){let r=this.parentNode!==void 0&&!Pt.is(this.parentNode)&&!Be.is(this.parentNode)&&!nt.is(this.parentNode)&&!fr.is(this.parentNode)&&!Ca.is(this.parentNode);this.parentNode===void 0&&e.explain&&(this.visitNode(e.explain),this.append(" ")),r&&this.append("("),e.with&&(this.visitNode(e.with),this.append(" ")),this.append("select"),e.distinctOn&&(this.append(" "),this.compileDistinctOn(e.distinctOn)),e.frontModifiers?.length&&(this.append(" "),this.compileList(e.frontModifiers," ")),e.top&&(this.append(" "),this.visitNode(e.top)),e.selections&&(this.append(" "),this.compileList(e.selections)),e.from&&(this.append(" "),this.visitNode(e.from)),e.joins&&(this.append(" "),this.compileList(e.joins," ")),e.where&&(this.append(" "),this.visitNode(e.where)),e.groupBy&&(this.append(" "),this.visitNode(e.groupBy)),e.having&&(this.append(" "),this.visitNode(e.having)),e.setOperations&&(this.append(" "),this.compileList(e.setOperations," ")),e.orderBy&&(this.append(" "),this.visitNode(e.orderBy)),e.limit&&(this.append(" "),this.visitNode(e.limit)),e.offset&&(this.append(" "),this.visitNode(e.offset)),e.fetch&&(this.append(" "),this.visitNode(e.fetch)),e.endModifiers?.length&&(this.append(" "),this.compileList(this.sortSelectModifiers(e.endModifiers)," ")),r&&this.append(")")}visitFrom(e){this.append("from "),this.compileList(e.froms)}visitSelection(e){this.visitNode(e.selection)}visitColumn(e){this.visitNode(e.column)}compileDistinctOn(e){this.append("distinct on ("),this.compileList(e),this.append(")")}compileList(e,r=", "){let o=e.length-1;for(let n=0;n<=o;n++)this.visitNode(e[n]),n<o&&this.append(r)}visitWhere(e){this.append("where "),this.visitNode(e.where)}visitHaving(e){this.append("having "),this.visitNode(e.having)}visitInsertQuery(e){let r=this.parentNode!==void 0&&!Pt.is(this.parentNode)&&!Ve.is(this.parentNode)&&!Ot.is(this.parentNode);this.parentNode===void 0&&e.explain&&(this.visitNode(e.explain),this.append(" ")),r&&this.append("("),e.with&&(this.visitNode(e.with),this.append(" ")),this.append(e.replace?"replace":"insert"),e.orAction&&(this.append(" "),this.visitNode(e.orAction)),e.top&&(this.append(" "),this.visitNode(e.top)),e.into&&(this.append(" into "),this.visitNode(e.into)),e.columns&&(this.append(" ("),this.compileList(e.columns),this.append(")")),e.output&&(this.append(" "),this.visitNode(e.output)),e.values&&(this.append(" "),this.visitNode(e.values)),e.defaultValues&&(this.append(" "),this.append("default values")),e.onConflict&&(this.append(" "),this.visitNode(e.onConflict)),e.onDuplicateKey&&(this.append(" "),this.visitNode(e.onDuplicateKey)),e.returning&&(this.append(" "),this.visitNode(e.returning)),r&&this.append(")"),e.endModifiers?.length&&(this.append(" "),this.compileList(e.endModifiers," "))}visitValues(e){this.append("values "),this.compileList(e.values)}visitDeleteQuery(e){let r=this.parentNode!==void 0&&!Pt.is(this.parentNode)&&!Ve.is(this.parentNode);this.parentNode===void 0&&e.explain&&(this.visitNode(e.explain),this.append(" ")),r&&this.append("("),e.with&&(this.visitNode(e.with),this.append(" ")),this.append("delete "),e.top&&(this.visitNode(e.top),this.append(" ")),this.visitNode(e.from),e.output&&(this.append(" "),this.visitNode(e.output)),e.using&&(this.append(" "),this.visitNode(e.using)),e.joins&&(this.append(" "),this.compileList(e.joins," ")),e.where&&(this.append(" "),this.visitNode(e.where)),e.returning&&(this.append(" "),this.visitNode(e.returning)),e.orderBy&&(this.append(" "),this.visitNode(e.orderBy)),e.limit&&(this.append(" "),this.visitNode(e.limit)),r&&this.append(")"),e.endModifiers?.length&&(this.append(" "),this.compileList(e.endModifiers," "))}visitReturning(e){this.append("returning "),this.compileList(e.selections)}visitAlias(e){this.visitNode(e.node),this.append(" as "),this.visitNode(e.alias)}visitReference(e){e.table&&(this.visitNode(e.table),this.append(".")),this.visitNode(e.column)}visitSelectAll(e){this.append("*")}visitIdentifier(e){this.append(this.getLeftIdentifierWrapper()),this.compileUnwrappedIdentifier(e),this.append(this.getRightIdentifierWrapper())}compileUnwrappedIdentifier(e){if(!re(e.name))throw new Error("a non-string identifier was passed to compileUnwrappedIdentifier.");this.append(this.sanitizeIdentifier(e.name))}visitAnd(e){this.visitNode(e.left),this.append(" and "),this.visitNode(e.right)}visitOr(e){this.visitNode(e.left),this.append(" or "),this.visitNode(e.right)}visitValue(e){e.immediate?this.appendImmediateValue(e.value):this.appendValue(e.value)}visitValueList(e){this.append("("),this.compileList(e.values),this.append(")")}visitTuple(e){this.append("("),this.compileList(e.values),this.append(")")}visitPrimitiveValueList(e){this.append("(");let{values:r}=e;for(let o=0;o<r.length;++o)this.appendValue(r[o]),o!==r.length-1&&this.append(", ");this.append(")")}visitParens(e){this.append("("),this.visitNode(e.node),this.append(")")}visitJoin(e){this.append(Vw[e.joinType]),this.append(" "),this.visitNode(e.table),e.on&&(this.append(" "),this.visitNode(e.on))}visitOn(e){this.append("on "),this.visitNode(e.on)}visitRaw(e){let{sqlFragments:r,parameters:o}=e;for(let n=0;n<r.length;++n)this.append(r[n]),o.length>n&&this.visitNode(o[n])}visitOperator(e){this.append(e.operator)}visitTable(e){this.visitNode(e.table)}visitSchemableIdentifier(e){e.schema&&(this.visitNode(e.schema),this.append(".")),this.visitNode(e.identifier)}visitCreateTable(e){this.append("create "),e.frontModifiers?.length&&(this.compileList(e.frontModifiers," "),this.append(" ")),e.temporary&&this.append("temporary "),this.append("table "),e.ifNotExists&&this.append("if not exists "),this.visitNode(e.table),e.selectQuery||(this.append(" ("),this.compileList([...e.columns,...e.constraints??[],...e.indexes??[]]),this.append(")")),e.onCommit&&(this.append(" on commit "),this.append(e.onCommit)),e.endModifiers?.length&&(this.append(" "),this.compileList(e.endModifiers," ")),e.selectQuery&&(this.append(" as "),this.visitNode(e.selectQuery))}visitColumnDefinition(e){e.ifNotExists&&this.append("if not exists "),this.visitNode(e.column),this.append(" "),this.visitNode(e.dataType),e.unsigned&&this.append(" unsigned"),e.frontModifiers&&e.frontModifiers.length>0&&(this.append(" "),this.compileList(e.frontModifiers," ")),e.generated&&(this.append(" "),this.visitNode(e.generated)),e.identity&&this.append(" identity"),e.defaultTo&&(this.append(" "),this.visitNode(e.defaultTo)),e.notNull&&this.append(" not null"),e.unique&&this.append(" unique"),e.nullsNotDistinct&&this.append(" nulls not distinct"),e.primaryKey&&this.append(" primary key"),e.autoIncrement&&(this.append(" "),this.append(this.getAutoIncrement())),e.references&&(this.append(" "),this.visitNode(e.references)),e.check&&(this.append(" "),this.visitNode(e.check)),e.endModifiers&&e.endModifiers.length>0&&(this.append(" "),this.compileList(e.endModifiers," "))}getAutoIncrement(){return"auto_increment"}visitReferences(e){this.append("references "),this.visitNode(e.table),this.append(" ("),this.compileList(e.columns),this.append(")"),e.onDelete&&(this.append(" on delete "),this.append(e.onDelete)),e.onUpdate&&(this.append(" on update "),this.append(e.onUpdate))}visitDropTable(e){this.append("drop "),e.temporary&&this.append("temporary "),this.append("table "),e.ifExists&&this.append("if exists "),this.visitNode(e.table),e.cascade&&this.append(" cascade")}visitDataType(e){this.append(e.dataType)}visitOrderBy(e){this.append("order by "),this.compileList(e.items)}visitOrderByItem(e){this.visitNode(e.orderBy),e.collation&&(this.append(" "),this.visitNode(e.collation)),e.direction&&(this.append(" "),this.visitNode(e.direction)),e.nulls&&(this.append(" nulls "),this.append(e.nulls))}visitGroupBy(e){this.append("group by "),this.compileList(e.items)}visitGroupByItem(e){this.visitNode(e.groupBy)}visitUpdateQuery(e){let r=this.parentNode!==void 0&&!Pt.is(this.parentNode)&&!Ve.is(this.parentNode)&&!Ot.is(this.parentNode);if(this.parentNode===void 0&&e.explain&&(this.visitNode(e.explain),this.append(" ")),r&&this.append("("),e.with&&(this.visitNode(e.with),this.append(" ")),this.append("update "),e.top&&(this.visitNode(e.top),this.append(" ")),e.table&&(this.visitNode(e.table),this.append(" ")),this.append("set "),e.updates&&this.compileList(e.updates),e.output&&(this.append(" "),this.visitNode(e.output)),e.from&&(this.append(" "),this.visitNode(e.from)),e.joins){if(!e.from)throw new Error("Joins in an update query are only supported as a part of a PostgreSQL 'update set from join' query. If you want to create a MySQL 'update join set' query, see https://kysely.dev/docs/examples/update/my-sql-joins");this.append(" "),this.compileList(e.joins," ")}e.where&&(this.append(" "),this.visitNode(e.where)),e.returning&&(this.append(" "),this.visitNode(e.returning)),e.orderBy&&(this.append(" "),this.visitNode(e.orderBy)),e.limit&&(this.append(" "),this.visitNode(e.limit)),r&&this.append(")"),e.endModifiers?.length&&(this.append(" "),this.compileList(e.endModifiers," "))}visitColumnUpdate(e){this.visitNode(e.column),this.append(" = "),this.visitNode(e.value)}visitLimit(e){this.append("limit "),this.visitNode(e.limit)}visitOffset(e){this.append("offset "),this.visitNode(e.offset)}visitOnConflict(e){this.append("on conflict"),e.columns?(this.append(" ("),this.compileList(e.columns),this.append(")")):e.constraint?(this.append(" on constraint "),this.visitNode(e.constraint)):e.indexExpression&&(this.append(" ("),this.visitNode(e.indexExpression),this.append(")")),e.indexWhere&&(this.append(" "),this.visitNode(e.indexWhere)),e.doNothing===!0?this.append(" do nothing"):e.updates&&(this.append(" do update set "),this.compileList(e.updates),e.updateWhere&&(this.append(" "),this.visitNode(e.updateWhere)))}visitOnDuplicateKey(e){this.append("on duplicate key update "),this.compileList(e.updates)}visitCreateIndex(e){this.append("create "),e.unique&&this.append("unique "),this.append("index "),e.ifNotExists&&this.append("if not exists "),this.visitNode(e.name),e.table&&(this.append(" on "),this.visitNode(e.table)),e.using&&(this.append(" using "),this.visitNode(e.using)),e.columns&&(this.append(" ("),this.compileList(e.columns),this.append(")")),e.nullsNotDistinct&&this.append(" nulls not distinct"),e.where&&(this.append(" "),this.visitNode(e.where))}visitDropIndex(e){this.append("drop index "),e.ifExists&&this.append("if exists "),this.visitNode(e.name),e.table&&(this.append(" on "),this.visitNode(e.table)),e.cascade&&this.append(" cascade")}visitCreateSchema(e){this.append("create schema "),e.ifNotExists&&this.append("if not exists "),this.visitNode(e.schema)}visitDropSchema(e){this.append("drop schema "),e.ifExists&&this.append("if exists "),this.visitNode(e.schema),e.cascade&&this.append(" cascade")}visitPrimaryKeyConstraint(e){e.name&&(this.append("constraint "),this.visitNode(e.name),this.append(" ")),this.append("primary key ("),this.compileList(e.columns),this.append(")"),this.buildDeferrable(e)}buildDeferrable(e){e.deferrable!==void 0&&(e.deferrable?this.append(" deferrable"):this.append(" not deferrable")),e.initiallyDeferred!==void 0&&(e.initiallyDeferred?this.append(" initially deferred"):this.append(" initially immediate"))}visitUniqueConstraint(e){e.name&&(this.append("constraint "),this.visitNode(e.name),this.append(" ")),this.append("unique"),e.nullsNotDistinct&&this.append(" nulls not distinct"),this.append(" ("),this.compileList(e.columns),this.append(")"),this.buildDeferrable(e)}visitCheckConstraint(e){e.name&&(this.append("constraint "),this.visitNode(e.name),this.append(" ")),this.append("check ("),this.visitNode(e.expression),this.append(")")}visitForeignKeyConstraint(e){e.name&&(this.append("constraint "),this.visitNode(e.name),this.append(" ")),this.append("foreign key ("),this.compileList(e.columns),this.append(") "),this.visitNode(e.references),e.onDelete&&(this.append(" on delete "),this.append(e.onDelete)),e.onUpdate&&(this.append(" on update "),this.append(e.onUpdate)),this.buildDeferrable(e)}visitList(e){this.compileList(e.items)}visitWith(e){this.append("with "),e.recursive&&this.append("recursive "),this.compileList(e.expressions)}visitCommonTableExpression(e){this.visitNode(e.name),this.append(" as "),zo(e.materialized)&&(e.materialized||this.append("not "),this.append("materialized ")),this.visitNode(e.expression)}visitCommonTableExpressionName(e){this.visitNode(e.table),e.columns&&(this.append("("),this.compileList(e.columns),this.append(")"))}visitAlterTable(e){this.append("alter table "),this.visitNode(e.table),this.append(" "),e.renameTo&&(this.append("rename to "),this.visitNode(e.renameTo)),e.setSchema&&(this.append("set schema "),this.visitNode(e.setSchema)),e.addConstraint&&this.visitNode(e.addConstraint),e.dropConstraint&&this.visitNode(e.dropConstraint),e.renameConstraint&&this.visitNode(e.renameConstraint),e.columnAlterations&&this.compileColumnAlterations(e.columnAlterations),e.addIndex&&this.visitNode(e.addIndex),e.dropIndex&&this.visitNode(e.dropIndex)}visitAddColumn(e){this.append("add column "),this.visitNode(e.column)}visitRenameColumn(e){this.append("rename column "),this.visitNode(e.column),this.append(" to "),this.visitNode(e.renameTo)}visitDropColumn(e){this.append("drop column "),e.ifExists&&this.append("if exists "),this.visitNode(e.column)}visitAlterColumn(e){this.append("alter column "),this.visitNode(e.column),this.append(" "),e.dataType&&(this.announcesNewColumnDataType()&&this.append("type "),this.visitNode(e.dataType),e.dataTypeExpression&&(this.append("using "),this.visitNode(e.dataTypeExpression))),e.setDefault&&(this.append("set default "),this.visitNode(e.setDefault)),e.dropDefault&&this.append("drop default"),e.setNotNull&&this.append("set not null"),e.dropNotNull&&this.append("drop not null")}visitModifyColumn(e){this.append("modify column "),this.visitNode(e.column)}visitAddConstraint(e){this.append("add "),this.visitNode(e.constraint)}visitDropConstraint(e){this.append("drop constraint "),e.ifExists&&this.append("if exists "),this.visitNode(e.constraintName),e.modifier==="cascade"?this.append(" cascade"):e.modifier==="restrict"&&this.append(" restrict")}visitRenameConstraint(e){this.append("rename constraint "),this.visitNode(e.oldName),this.append(" to "),this.visitNode(e.newName)}visitSetOperation(e){this.append(e.operator),this.append(" "),e.all&&this.append("all "),this.visitNode(e.expression)}visitCreateView(e){this.append("create "),e.orReplace&&this.append("or replace "),e.materialized&&this.append("materialized "),e.temporary&&this.append("temporary "),this.append("view "),e.ifNotExists&&this.append("if not exists "),this.visitNode(e.name),this.append(" "),e.columns&&(this.append("("),this.compileList(e.columns),this.append(") ")),e.as&&(this.append("as "),this.visitNode(e.as))}visitRefreshMaterializedView(e){this.append("refresh materialized view "),e.concurrently&&this.append("concurrently "),this.visitNode(e.name),e.withNoData?this.append(" with no data"):this.append(" with data")}visitDropView(e){this.append("drop "),e.materialized&&this.append("materialized "),this.append("view "),e.ifExists&&this.append("if exists "),this.visitNode(e.name),e.cascade&&this.append(" cascade")}visitGenerated(e){this.append("generated "),e.always&&this.append("always "),e.byDefault&&this.append("by default "),this.append("as "),e.identity&&this.append("identity"),e.expression&&(this.append("("),this.visitNode(e.expression),this.append(")")),e.stored&&this.append(" stored")}visitDefaultValue(e){this.append("default "),this.visitNode(e.defaultValue)}visitSelectModifier(e){e.rawModifier?this.visitNode(e.rawModifier):this.append(zw[e.modifier]),e.of&&(this.append(" of "),this.compileList(e.of,", "))}visitCreateType(e){this.append("create type "),this.visitNode(e.name),e.enum&&(this.append(" as enum "),this.visitNode(e.enum))}visitDropType(e){this.append("drop type "),e.ifExists&&this.append("if exists "),this.visitNode(e.name),e.additionalNames?.length&&(this.append(", "),this.compileList(e.additionalNames)),e.cascade&&this.append(" cascade")}visitAlterType(e){this.append("alter type "),this.visitNode(e.name),this.append(" "),e.addValue?this.visitNode(e.addValue):e.renameTo?(this.append("rename to "),this.visitNode(e.renameTo)):e.renameValue?this.visitNode(e.renameValue):e.setSchema&&(this.append("set schema "),this.visitNode(e.setSchema))}visitAddValue(e){this.append("add value "),e.ifNotExists&&this.append("if not exists "),this.visitNode(e.value),e.neighborValue&&(this.append(e.isBefore?" before ":" after "),this.visitNode(e.neighborValue))}visitRenameValue(e){this.append("rename value "),this.visitNode(e.oldValue),this.append(" to "),this.visitNode(e.newValue)}visitExplain(e){this.append("explain"),(e.options||e.format)&&(this.append(" "),this.append(this.getLeftExplainOptionsWrapper()),e.options&&(this.visitNode(e.options),e.format&&this.append(this.getExplainOptionsDelimiter())),e.format&&(this.append("format"),this.append(this.getExplainOptionAssignment()),this.append(e.format)),this.append(this.getRightExplainOptionsWrapper()))}visitDefaultInsertValue(e){this.append("default")}visitAggregateFunction(e){this.append(e.func),this.append("("),e.distinct&&this.append("distinct "),this.compileList(e.aggregated),e.orderBy&&(this.append(" "),this.visitNode(e.orderBy)),this.append(")"),e.withinGroup&&(this.append(" within group ("),this.visitNode(e.withinGroup),this.append(")")),e.filter&&(this.append(" filter("),this.visitNode(e.filter),this.append(")")),e.over&&(this.append(" "),this.visitNode(e.over))}visitOver(e){this.append("over("),e.partitionBy&&(this.visitNode(e.partitionBy),e.orderBy&&this.append(" ")),e.orderBy&&this.visitNode(e.orderBy),this.append(")")}visitPartitionBy(e){this.append("partition by "),this.compileList(e.items)}visitPartitionByItem(e){this.visitNode(e.partitionBy)}visitBinaryOperation(e){this.visitNode(e.leftOperand),this.append(" "),this.visitNode(e.operator),this.append(" "),this.visitNode(e.rightOperand)}visitUnaryOperation(e){this.visitNode(e.operator),this.isMinusOperator(e.operator)||this.append(" "),this.visitNode(e.operand)}isMinusOperator(e){return Wt.is(e)&&e.operator==="-"}visitUsing(e){this.append("using "),this.compileList(e.tables)}visitFunction(e){this.append(e.func),this.append("("),this.compileList(e.arguments),this.append(")")}visitCase(e){this.append("case"),e.value&&(this.append(" "),this.visitNode(e.value)),e.when&&(this.append(" "),this.compileList(e.when," ")),e.else&&(this.append(" else "),this.visitNode(e.else)),this.append(" end"),e.isStatement&&this.append(" case")}visitWhen(e){this.append("when "),this.visitNode(e.condition),e.result&&(this.append(" then "),this.visitNode(e.result))}visitJSONReference(e){this.visitNode(e.reference),this.visitNode(e.traversal)}visitJSONPath(e){e.inOperator&&this.visitNode(e.inOperator),this.append("'$");for(let r of e.pathLegs)this.visitNode(r);this.append("'")}visitJSONPathLeg(e){let r=e.type==="ArrayLocation",o=String(e.value);r?(this.append("["),this.append(this.sanitizeStringLiteral(o)),this.append("]")):(this.append('."'),this.append(this.sanitizeJSONPathMemberValue(o)),this.append('"'))}visitJSONOperatorChain(e){for(let r=0,o=e.values.length;r<o;r++)r===o-1?this.visitNode(e.operator):this.append("->"),this.visitNode(e.values[r])}visitMergeQuery(e){e.with&&(this.visitNode(e.with),this.append(" ")),this.append("merge "),e.top&&(this.visitNode(e.top),this.append(" ")),this.append("into "),this.visitNode(e.into),e.using&&(this.append(" "),this.visitNode(e.using)),e.whens&&(this.append(" "),this.compileList(e.whens," ")),e.returning&&(this.append(" "),this.visitNode(e.returning)),e.output&&(this.append(" "),this.visitNode(e.output)),e.endModifiers?.length&&(this.append(" "),this.compileList(e.endModifiers," "))}visitMatched(e){e.not&&this.append("not "),this.append("matched"),e.bySource&&this.append(" by source")}visitAddIndex(e){(!this.parentNode||!nt.is(this.parentNode))&&this.append("add "),e.unique&&this.append("unique "),this.append("index "),this.visitNode(e.name),e.columns&&(this.append(" ("),this.compileList(e.columns),this.append(")")),e.using&&(this.append(" using "),this.visitNode(e.using))}visitCast(e){this.append("cast("),this.visitNode(e.expression),this.append(" as "),this.visitNode(e.dataType),this.append(")")}visitFetch(e){this.append("fetch next "),this.visitNode(e.rowCount),this.append(` rows ${e.modifier}`)}visitOutput(e){this.append("output "),this.compileList(e.selections)}visitTop(e){this.append(`top(${e.expression})`),e.modifiers&&this.append(` ${e.modifiers}`)}visitOrAction(e){this.append(e.action)}visitCollate(e){this.append("collate "),this.visitNode(e.collation)}append(e){this.#e+=e}appendValue(e){this.addParameter(e),this.append(this.getCurrentParameterPlaceholder())}getLeftIdentifierWrapper(){return'"'}getRightIdentifierWrapper(){return'"'}getCurrentParameterPlaceholder(){return"$"+this.numParameters}getLeftExplainOptionsWrapper(){return"("}getExplainOptionAssignment(){return" "}getExplainOptionsDelimiter(){return", "}getRightExplainOptionsWrapper(){return")"}sanitizeIdentifier(e){let r=this.getLeftIdentifierWrapper(),o=this.getRightIdentifierWrapper(),n="";for(let s of e)n+=s,s===r?n+=r:s===o&&(n+=o);return n}sanitizeStringLiteral(e){return e.replace($w,"''")}sanitizeJSONPathMemberValue(e){return e.replace(jw,r=>r==="'"?"''":'\\"')}addParameter(e){this.#t.push(e)}appendImmediateValue(e){if(re(e))this.appendStringLiteral(e);else if(ho(e)||zo(e)||wn(e))this.append(e.toString());else if(bn(e))this.append("null");else if(Qm(e))this.appendImmediateValue(e.toISOString());else throw new Error(`invalid immediate value ${e}`)}appendStringLiteral(e){this.append("'"),this.append(this.sanitizeStringLiteral(e)),this.append("'")}sortSelectModifiers(e){return a(e.toSorted((r,o)=>r.modifier&&o.modifier?Jh[r.modifier]-Jh[o.modifier]:1))}compileColumnAlterations(e){this.compileList(e)}announcesNewColumnDataType(){return!0}},zw=a({ForKeyShare:"for key share",ForNoKeyUpdate:"for no key update",ForUpdate:"for update",ForShare:"for share",NoWait:"nowait",SkipLocked:"skip locked",Distinct:"distinct"}),Jh=a({ForKeyShare:1,ForNoKeyUpdate:1,ForUpdate:1,ForShare:1,NoWait:2,SkipLocked:2,Distinct:0}),Vw=a({InnerJoin:"inner join",LeftJoin:"left join",RightJoin:"right join",FullJoin:"full join",CrossJoin:"cross join",LateralInnerJoin:"inner join lateral",LateralLeftJoin:"left join lateral",LateralCrossJoin:"cross join lateral",OuterApply:"outer apply",CrossApply:"cross apply",Using:"using"});var xc=class{async init(){}async acquireConnection(){return new Hu}async beginTransaction(){}async commitTransaction(){}async rollbackTransaction(){}async releaseConnection(){}async destroy(){}async releaseSavepoint(){}async rollbackToSavepoint(){}async savepoint(){}},Hu=class{async executeQuery(){return{rows:[]}}async*streamQuery(){}};var gc=class{get supportsCreateIfNotExists(){return!0}get supportsMultipleConnections(){return!0}get supportsTransactionalDdl(){return!1}get supportsReturning(){return!1}get supportsOutput(){return!1}};var Kw=/"/g,Hw=/[\\'"]/g,bc=class extends yc{visitOrAction(e){this.append("or "),this.append(e.action)}getCurrentParameterPlaceholder(){return"?"}getLeftExplainOptionsWrapper(){return""}getRightExplainOptionsWrapper(){return""}getLeftIdentifierWrapper(){return'"'}getRightIdentifierWrapper(){return'"'}getAutoIncrement(){return"autoincrement"}sanitizeIdentifier(e){return e.replace(Kw,'""')}sanitizeJSONPathMemberValue(e){return e.replace(Hw,r=>r==="\\"?"\\\\":r==="'"?"''":'\\"')}visitDefaultInsertValue(e){this.append("null")}};var wc=class extends gc{get supportsMultipleConnections(){return!1}get supportsTransactionalDdl(){return!1}get supportsReturning(){return!0}async acquireMigrationLock(e,r){}async releaseMigrationLock(e,r){}};var Yh=300*1e3,Xh=le("Counter",If(65535)(we)),Gu=0,Ju=65535;var Zh="0000000000000000",ey="ffffffffffffffff";var ai=we.orThrow(8),Yu=t=>Hi(t),Xu=t=>Ls(t);var ty=Si({millis:Ei,counter:Ei,nodeId:ds}),ci=(t,e)=>nu(t.millis,e.millis)||nu(t.counter,e.counter)||na(t.nodeId,e.nodeId),ry=({millis:t=em,counter:e=Gu,nodeId:r=Zh}={})=>({millis:t,counter:e,nodeId:r}),oy=t=>{let e=Ls(t.randomBytes.create(8));return ry({nodeId:e})},Zu=t=>(e,r)=>{let o=Math.max(r,e.millis),n=o===e.millis?Ps(e.counter):Gu;n>Ju&&(o=po.orThrow(Ps(o)),n=Gu);let s={millis:o,counter:n,nodeId:e.nodeId};return Ec(t)(o,r)?v({type:"TimestampDriftError",timestamp:s,cause:"local",now:r}):I(s)},ep=t=>(e,r,o)=>{if(Ec(t)(r.millis,o))return v({type:"TimestampDriftError",timestamp:r,cause:"remote",now:o});let n=ci(e,r)>=0?e:r;return Zu(t)({...n,nodeId:e.nodeId},o)},Ec=t=>(e,r)=>e-r>t.timestampConfig.maxDrift,li=le("TimestampBytes",or(16)(Nr),t=>t[0]===255&&t[1]===255&&t[2]===255&&t[3]===255&&t[4]===255&&t[5]===255?v({type:"TimestampBytes",value:t}):I(),t=>`The millis part of ${Ls(t.value)} is 2^48 - 1, which Millis reserves for infinity.`),ny=we.orThrow(16),Nc=Zh,ii=new globalThis.Uint8Array(ai),Rr=t=>{let{millis:e,counter:r,nodeId:o}=t,n=new globalThis.Uint8Array(16),s=Math.floor(e/2**32);return n[0]=s>>8&255,n[1]=s&255,n[2]=e>>>24&255,n[3]=e>>>16&255,n[4]=e>>>8&255,n[5]=e&255,n[6]=r>>8&255,n[7]=r&255,o!==Nc&&(ii=Yu(o),Nc=o),n.set(ii,8),n},vt=t=>{let e=(t[0]<<8|t[1])*4294967296+((t[2]<<24|t[3]<<16|t[4]<<8|t[5])>>>0),r=t[6]<<8|t[7],o=0;for(;o<ai&&t[8+o]===ii[o];)o++;return o<ai&&(ii=new globalThis.Uint8Array(t.subarray(8,16)),Nc=Xu(ii)),{millis:e,counter:r,nodeId:Nc}},tp=sa;var Sc=t=>t.startsWith("_");var Gr={Schema:0,TimestampDrift:1},os={LocalMutation:0,ReceivedMessage:1},Gw=Ht({createdAt:co,updatedAt:Mr(co),isDeleted:Mr(oa),ownerId:jo}),ui=new Set(Object.keys(Gw.props)),iy=[...ui,"id"];var rp=t=>(e,r)=>{let o=[];r??=op(t)();for(let[n,s]of Object.entries(e.tables)){Te(s);let i=Ni(r.tables,n);if(!i)o.push(Jw(n,s));else for(let c of s.difference(i))o.push(U`
            alter table ${U.identifier(n)}
            add column ${U.identifier(c)} any;
          `);o.push(U`
        create index if not exists ${U.identifier(`evolu_${n}_id`)}
        on ${U.identifier(n)} ("id");
      `)}r.indexes.filter(n=>!e.indexes.some(s=>ou(s,n))).forEach(n=>{o.push(U`drop index ${U.identifier(n.name)};`)}),e.indexes.filter(n=>!r.indexes.some(s=>ou(n,s))).forEach(n=>{o.push({sql:`${n.sql};`,parameters:[]})});for(let n of o)t.sqlite.exec(n)},op=t=>()=>ra(t)({excludeIndexNamePrefix:"evolu_"}),sy=new rs({dialect:{createAdapter:()=>new wc,createDriver:()=>new xc,createIntrospector(){throw new Error("Not implemeneted")},createQueryCompiler:()=>new bc}}),oU=sy.schema.createIndex.bind(sy.schema),Jw=(t,e)=>U`
  create table ${U.identifier(t)} (
    "id" text,
    ${U.raw([...ui,...e].map(r=>`${U.identifier(r).sql} any`).join(", "))},
    primary key ("ownerId", "id")
  )
  without rowid, strict;
`;var Tc=we.orThrow(12),Yw=new Uint8Array(Tc),mr=Symbol("evolu.local-first.Storage.InfiniteUpperBound"),Ke={Fingerprint:1,Skip:0,Timestamps:2};var Xw=pn(We,gn),Zw=le("ValidDbChangeValues",Xw,t=>{let e=iy.filter(r=>r in t);return e.length>0?v({type:"ValidDbChangeValues",value:t,invalidColumns:e}):I()},t=>`DbChange values contain reserved system columns: ${t.invalidColumns.join(", ")}.`),en=Ht({table:We,id:Er,values:Zw,isInsert:Fi,isDelete:Mr(Fi)}),ip=t=>({insertTimestamp:(e,r)=>{let o=eN(t),{rows:n}=t.sqlite.prepared`
      select evolu_skiplist_insert(
        ${e},
        ${r},
        ${o}
      ) as inserted;
    `;return n[0].inserted===1},getExistingTimestamps:(e,r)=>{let o=$f(r);return t.sqlite.prepared`
      with recursive
        split_timestamps(timestampBytes, pos) as (
          select
            substr(${o}, 1, 16),
            17 as pos
          union all
          select
            substr(${o}, pos, 16),
            pos + 16
          from split_timestamps
          where pos <= length(${o})
        )
      select s.timestampBytes
      from split_timestamps s
      cross join evolu_timestamp t
        on t.ownerId = ${e} and s.timestampBytes = t.t;
    `.rows.map(s=>s.timestampBytes)},getSize:e=>{let{rows:r}=t.sqlite.prepared`
      select evolu_skiplist_size(${e}) as size;
    `;return r[0].size},fingerprint:(e,r,o)=>(np(r,o),oN(t)(e,r,o)),fingerprintRanges:sp(t),findLowerBound:(e,r,o,n)=>{if(np(r,o),o===0||r===o||n===mr)return o;let{rows:s}=t.sqlite.prepared`
      select evolu_skiplist_lower_bound(
        ${e},
        ${n}
      ) as lowerBound;
    `;return s[0].lowerBound??o},iterate:(e,r,o,n)=>{np(r,o);let s=o-r;if(s===0)return;let i=nN(t)(e,r);if(!n(i,r)||s===1)return;let c=r;t.sqlite.iterate(U`
        select t
        from evolu_timestamp
        where ownerId = ${e} and t > ${i}
        order by t
        limit ${s-1};
      `,l=>(c++,n(l.t,c)))},deleteOwner:e=>{t.sqlite.exec(U`
      delete from evolu_timestamp where ownerId = ${e};
    `),t.sqlite.exec(U`
      delete from evolu_usage where ownerId = ${e};
    `)}}),np=(t,e)=>{ee(t<=e,"invalid begin or end")},ay=t=>{for(let e of[U`
      create table evolu_timestamp (
        "ownerId" blob not null,
        "t" blob not null,
        "h1" integer,
        "h2" integer,
        "c" integer,
        "l" integer not null,
        primary key ("ownerId", "t")
      )
      strict;
    `,U`
      create index evolu_timestamp_index
      on evolu_timestamp ("ownerId", "l", "t", "h1", "h2", "c");
    `,U`
      create table evolu_usage (
        "ownerId" blob primary key,
        "storedBytes" integer not null,
        "firstTimestamp" blob,
        "lastTimestamp" blob
      )
      strict;
    `])t.sqlite.exec(e)},cy=(t,e,r)=>tp(t,r)===1?[e,t]:tp(t,e)===-1?[t,r]:[e,r];var eN=t=>{let e=1;for(;t.random.next()<=tN&&e<rN;)e+=1;return e},tN=.25,rN=10,oN=t=>(e,r,o)=>o-r===0?Yw:r===0?sp(t)(e,[o])[0].fingerprint:sp(t)(e,[r,o])[1].fingerprint,sp=t=>(e,r,o=mr)=>{let n=new Uint8Array(r.length*8),s=new DataView(n.buffer);for(let[l,u]of r.entries())s.setBigUint64(l*8,BigInt(u));let{rows:i}=t.sqlite.prepared`
      select evolu_skiplist_fingerprints(
        ${e},
        ${n}
      ) as ranges;
    `,{ranges:c}=i[0];return r.map((l,u)=>({type:Ke.Fingerprint,upperBound:u===r.length-1?o:c.slice(u*28+12,u*28+28),fingerprint:c.slice(u*28,u*28+12)}))},nN=t=>(e,r)=>{let{rows:o}=t.sqlite.prepared`
      select evolu_skiplist_timestamp_at(${e}, ${r}) as t;
    `,{t:n}=o[0];return ee(n,"index out of range"),n},ly=t=>(e,r)=>{let o=t.sqlite.prepared`
      select storedBytes, firstTimestamp, lastTimestamp
      from evolu_usage
      where ownerId = ${e};
    `;if(!yt(o.rows))return{storedBytes:null,firstTimestamp:r,lastTimestamp:r};let n=ro(o.rows);return Te(n.firstTimestamp),Te(n.lastTimestamp),{storedBytes:n.storedBytes,firstTimestamp:n.firstTimestamp,lastTimestamp:n.lastTimestamp}},uy=t=>(e,r,o,n)=>{t.sqlite.prepared`
      insert into evolu_usage
        ("ownerId", "storedBytes", "firstTimestamp", "lastTimestamp")
      values
        (${e}, ${r}, ${o}, ${n})
      on conflict (ownerId) do update
        set
          storedBytes = ${r},
          firstTimestamp = ${o},
          lastTimestamp = ${n};
    `};var sN=1e6;var iN=1e5;var aN=sN;var cN=3e4,hy=_s,Qt={Request:0,Response:1,Broadcast:2};var tn={None:0,Subscribe:1,Unsubscribe:2},Tt={NoError:0,WriteKeyError:1,WriteError:2,QuotaError:3,SyncError:4};var yy=t=>(e,r)=>{let o=cp(e,{messageType:Qt.Request,subscriptionFlag:r??tn.None}),n=mo(e),s=t.storage.getSize(n),i=gy(t)(n,Ur,s,mr);for(let c of i)o.addRange(c);return o.unwrap()};var cp=(t,e)=>{let{totalMaxSize:r=aN,rangesMaxSize:o=cN,version:n=hy}=e,s={header:xt(),messages:{timestamps:pi(),dbChangeLengths:xt()},ranges:{timestamps:pi(),types:xt(),payloads:xt()}};if(Ce(s.header,n),s.header.extend(mo(t)),s.header.extend([e.messageType]),e.messageType===Qt.Request){e.writeKey?(s.header.extend([1]),s.header.extend(e.writeKey)):s.header.extend([0]);let p=e.subscriptionFlag??tn.None;s.header.extend([p])}else e.messageType===Qt.Response&&s.header.extend([e.errorCode]);let i=[],c=0,l=!1,u=!1,f=()=>m()<=r,m=()=>s.header.getLength()+s.messages.timestamps.getLength()+s.messages.dbChangeLengths.getLength()+c+d(),d=()=>s.ranges.timestamps.getCount()>0?s.ranges.timestamps.getLength()+s.ranges.types.getLength()+s.ranges.payloads.getLength():0;return{addMessage:p=>{s.messages.timestamps.add(p.timestamp),lo(s.messages.dbChangeLengths,p.change),i.push(p.change),c+=p.change.length,ee(u||f(),"the message is too big")},addRange:p=>{switch(ee(e.messageType!==Qt.Broadcast,"Cannot add a range into broadcast message"),ee(!l,"Cannot add a range after an InfiniteUpperBound range"),l=p.upperBound===mr,p.upperBound!==mr?s.ranges.timestamps.add(vt(p.upperBound)):s.ranges.timestamps.addInfinite(),Ce(s.ranges.types,p.type),p.type){case Ke.Skip:break;case Ke.Fingerprint:s.ranges.payloads.extend(p.fingerprint);break;case Ke.Timestamps:{p.timestamps.append(s.ranges.payloads);break}}ee(u||f(),`the range ${p.type} is too big`)},tryWrite:(p,h=Ur)=>{let w=s.messages.timestamps.checkpoint(),N=s.messages.dbChangeLengths.getLength(),O=i.length,C=c,q=s.ranges.timestamps.checkpoint(),g=s.ranges.types.getLength(),L=s.ranges.payloads.getLength(),W=l,R=u,E=!1;u=!0;try{p();let b=s.ranges.timestamps.getCount()+1;for(;b%128===0;)b/=128;let y=(e.messageType===Qt.Broadcast||l?0:1+Tc+(b===1?1:0))+h;E=m()+y<=r&&d()+y<=o}finally{u=R,E||(w(),s.messages.dbChangeLengths.truncate(N),i.length=O,c=C,q(),s.ranges.types.truncate(g),s.ranges.payloads.truncate(L),l=W)}return E},unwrap:()=>{s.ranges.timestamps.getCount()>0&&ee(l,"The last range's upperBound must be InfiniteUpperBound");let p=new Uint8Array(m());p.set(s.header.unwrap());let h=s.header.getLength(),w=xt();s.messages.timestamps.append(w),p.set(w.unwrap(),h),h+=w.getLength();let N=s.messages.dbChangeLengths.unwrap(),O=0;for(let C of i){do p[h++]=N[O];while(N[O++]>=128);p.set(C,h),h+=C.length}if(s.ranges.timestamps.getCount()>0){let C=xt();s.ranges.timestamps.append(C),C.extend(s.ranges.types.unwrap()),C.extend(s.ranges.payloads.unwrap()),p.set(C.unwrap(),h),h+=C.getLength()}return ee(h===p.length,"the frame size is exact"),p},getSize:m}},pi=()=>{let t=Ur,e=xt(),r=()=>{e.reset(),Ce(e,t)};r();let o=xt(),n=0,s=Wl((c,l)=>{Ce(c,l)}),i=Wl((c,l)=>{c.extend(Yu(l))});return{add:c=>{let l=c.millis-n;un(we,l),t++,r(),n=c.millis,Ce(o,l),s.add(c.counter),i.add(c.nodeId)},addInfinite:()=>{t++,r()},getCount:()=>t,getLength:()=>e.getLength()+o.getLength()+s.getLength()+i.getLength(),append:c=>{c.extend(e.unwrap()),c.extend(o.unwrap()),c.extend(s.unwrap()),c.extend(i.unwrap())},checkpoint:()=>{let c=t,l=o.getLength(),u=n,f=s.checkpoint(),m=i.checkpoint();return()=>{t=c,r(),o.truncate(l),n=u,f(),m()}}}},xy=(t,e={})=>async r=>{let{storage:o}=r.deps,n=e.version??hy,s=lN(t,n);if(!s.ok)return s;let i=s.value;if(i.type==="OtherVersion")return v({type:"ProtocolVersionError",version:i.version,isInitiator:n<i.version,ownerId:i.ownerId});if(i.type==="Request")return v({type:"ProtocolInvalidDataError",error:new Ze("Expected a Response or a Broadcast")});let{ownerId:c}=i;if(i.type==="ErrorResponse")switch(i.errorCode){case Tt.WriteKeyError:return v({type:"ProtocolWriteKeyError",ownerId:c});case Tt.WriteError:return v({type:"ProtocolWriteError",ownerId:c});case Tt.QuotaError:return v({type:"ProtocolQuotaError",ownerId:c});case Tt.SyncError:return v({type:"ProtocolSyncError",ownerId:c})}let{messages:l}=i,u=mo(c);if(yt(l))try{let N=await r(o.writeMessages(u,l));if(!N.ok)return N}catch(N){if(fo.is(N))throw N;return r.deps.console.error(N),I({type:"Failed",cause:"Write"})}if(i.type==="Broadcast")return I({type:"Broadcast"});let f=e.writeKey;if(f==null)return I({type:"Readonly"});let{ranges:m}=i;if(!yt(m))return I({type:"Converged"});let d=()=>cp(c,{messageType:Qt.Request,writeKey:f,rangesMaxSize:e.rangesMaxSize}),p=d(),h,w=mN(r.deps)(m,p,u,{createEmptyOutput:d,onChangeTooLarge:e.onChangeTooLarge??r.deps.console.warn,onMessage:N=>{h??=cp(c,{messageType:Qt.Broadcast}),h.addMessage(N)}});return w.ok?w.value?I({type:"Response",message:p.unwrap(),...h&&{broadcast:h.unwrap()}}):I({type:"Converged"}):I({type:"Failed",cause:"Sync"})};var lN=(t,e)=>{try{let r=xt(t),[o,n]=uN(r);if(o!==e)return I({type:"OtherVersion",version:o,ownerId:n});switch(pN(r)){case Qt.Request:{let s=r.shift();if(s>1)throw new Ze(`Invalid hasWriteKey: ${s}`);let i=s===1?r.shiftN(Pm):null,c=r.shift();switch(c){case tn.None:case tn.Subscribe:case tn.Unsubscribe:break;default:throw new Ze(`Invalid SubscriptionFlag: ${c}`)}let l=ap(r);for(let{change:f}of l)if(f.length<dN)throw new Ze("EncryptedDbChange is too short");let u=my(r);return I({type:"Request",ownerId:n,writeKey:i,subscriptionFlag:c,messages:l,ranges:u})}case Qt.Response:{let s=r.shift();switch(s){case Tt.NoError:{let i=ap(r),c=my(r);return I({type:"Response",ownerId:n,messages:i,ranges:c})}case Tt.WriteKeyError:case Tt.WriteError:case Tt.QuotaError:case Tt.SyncError:return I({type:"ErrorResponse",ownerId:n,errorCode:s});default:throw new Ze(`Invalid ProtocolErrorCode: ${s}`)}}case Qt.Broadcast:return I({type:"Broadcast",ownerId:n,messages:ap(r)})}}catch(r){return v({type:"ProtocolInvalidDataError",error:r})}},uN=t=>{let e=qt(t),r=up(t);return[e,r]};var pN=t=>{let e=t.shift();switch(e){case Qt.Request:case Qt.Response:case Qt.Broadcast:return e;default:throw new Ze("Invalid MessageType")}},Ze=class extends Error{constructor(e){super(e),this.name="ProtocolDecodeError"}},ap=t=>{let e=lp(t),r=zt(e.length);for(let o=0;o<e.length;o++){let n=e[o],s=uo(t),i=t.shiftN(s);r[o]={timestamp:n,change:i}}return r},dN=Bs+1+16,fN=8192,mN=t=>(e,r,o,{createEmptyOutput:n,onChangeTooLarge:s,onMessage:i})=>{let c=r.getSize(),l;try{l=t.storage.getSize(o)}catch(g){return t.console.error(g),v(Tt.SyncError)}let u=null,f=Ur,m=Ur,d=!1,p=!1,h=0,w=(g=1)=>h+g>fN?!1:(h+=g,!0),N=g=>{p&&g.upperBound===mr?r.addRange({type:Ke.Skip,upperBound:mr}):d=!0},O=(g,L)=>{let W=r.tryWrite(()=>{d&&(Te(u,"prevUpperBound is null"),r.addRange({type:Ke.Skip,upperBound:u})),L()});return W&&(d=!1,p=!0,m=g),W},C=()=>{let g;try{g=t.storage.fingerprint(o,m,l)}catch(L){return t.console.error(L),v(Tt.SyncError)}return r.addRange({type:Ke.Fingerprint,upperBound:mr,fingerprint:g}),I(!0)};for(let g of e){let L=g.upperBound;if(f<l&&L!==mr&&!w())return C();let W=f,R;try{R=t.storage.findLowerBound(o,f,l,L)}catch(E){return t.console.error(E),v(Tt.SyncError)}switch(g.type){case Ke.Skip:{N(g);break}case Ke.Fingerprint:{if(W<R&&!w())return C();let E;try{E=t.storage.fingerprint(o,W,R)}catch(y){return t.console.error(y),v(Tt.SyncError)}if(Hc(g.fingerprint,E)){N(g);break}if(R-W>=32&&!w(16))return C();let b;try{b=gy(t)(o,W,R,L)}catch(y){if(fo.is(y))throw y;return t.console.error(y),v(Tt.SyncError)}if(!O(R,()=>{for(let y of b)r.addRange(y)}))return C();break}case Ke.Timestamps:{if(W<R&&!w())return C();let E=L,b=new Map(g.timestamps.map(F=>[F.join(),!0])),B=pi(),y=!1,x=!1,_=d,A=null,P=[];try{t.storage.iterate(o,W,R,(F,V)=>{try{if(V>W&&(V-W)%32===0&&!w())return y=!0,E=F,R=V,!1;let T=F.join(),D=vt(F),S=null;if(b.has(T))b.delete(T);else try{S={timestamp:D,change:t.storage.readDbChange(o,F)}}catch($){return t.console.error($),x=!0,!1}let k=B.checkpoint();if(B.add(D),r.tryWrite(()=>{S&&r.addMessage(S)},dy(B,_)))return S&&i?.(S),!0;if(k(),S){let $=n(),j=pi();if(j.add(S.timestamp),!$.tryWrite(()=>{$.addMessage(S)},dy(j,!0))&&w(Math.ceil(S.change.length/131072)))return P.push({type:"ProtocolChangeTooLargeError",timestamp:D,size:S.change.length}),!0}return y=!0,E=F,R=V,!1}catch(T){return A={error:T},!1}})}catch(F){t.console.error(F),x=!0}if(A)throw A.error;for(let F of P)s(F);if(x)return v(Tt.SyncError);let M=()=>O(R,()=>{r.addRange({type:Ke.Timestamps,upperBound:E,timestamps:B})});if(y)return M(),C();if(b.size>0){if(!M())return C()}else N(g);break}}f=R,u=L}let q=r.getSize()>c;return I(q)},py=22,dy=(t,e)=>t.getLength()+py+(e?py:0),gy=t=>(e,r,o,n)=>{let s=we.orThrow(o-r),i=Nm(s);if(!i.ok){let u={type:Ke.Timestamps,upperBound:n,timestamps:pi()};return t.storage.iterate(e,r,o,f=>(u.timestamps.add(vt(f)),!0)),[u]}let c=r===0?i.value:[r,...i.value.map(u=>u+r)],l=t.storage.fingerprintRanges(e,c,n);return r>0?l.slice(1):l},fy=2*iN,my=t=>{if(t.getLength()>fy)throw new Ze(`Ranges section exceeds ${fy} bytes`);if(t.getLength()===0)return[];let e=qt(t);if(e===0)return[];let r=e-1,o=lp(t,r);for(let i=1;i<o.length;i++)if(ci(o[i-1],o[i])>0)throw new Ze("Range upper bounds must be non-decreasing");let n=zt(e);for(let i=0;i<e;i++){let c=qt(t);switch(c){case Ke.Fingerprint:case Ke.Skip:case Ke.Timestamps:n[i]=c;break;default:throw new Ze(`Invalid RangeType: ${c}`)}}let s=zt(e);for(let i=0;i<e;i++){let c=i<r?Rr(o[i]):mr;switch(n[i]){case Ke.Skip:s[i]={type:Ke.Skip,upperBound:c};break;case Ke.Fingerprint:{let u=t.shiftN(Tc);s[i]={type:Ke.Fingerprint,upperBound:c,fingerprint:u};break}case Ke.Timestamps:{let u=lp(t).map(Rr);s[i]={type:Ke.Timestamps,upperBound:c,timestamps:u};break}}}return s},lp=(t,e)=>{if(e??=qt(t),e>t.getLength())throw new Ze("Invalid timestamps count");let r=0,o=zt(e);for(let c=0;c<e;c++){let l=qt(t),u=po.fromUnknown(r+l);if(!u.ok)throw new Ze(u.error.type);o[c]=u.value,r=u.value}let n=Bl(t,e,()=>{let c=Xh.fromUnknown(qt(t));if(!c.ok)throw new Ze(c.error.type);return c.value}),s=Bl(t,e,()=>Xu(t.shiftN(ai))),i=zt(e);for(let c=0;c<e;c++)i[c]={millis:o[c],counter:n[c],nodeId:s[c]};return i},up=t=>{let e=t.shiftN(Tf);return Fo(e)},by=_s,wy=t=>(e,r)=>{let o=xt();Ny(o,e),o.extend(bm(o.getLength()));let n=t.randomBytes.create(Bs),s=t.xChaCha20Poly1305.encrypt(o.unwrap(),n,r);return o.reset(),o.extend(n),lo(o,s),o.extend(s),o.unwrap()},pp=t=>{let e=xt();Ny(e,t);let r=Kl(e.getLength())+16;return e.reset(),Ce(e,r),Bs+e.getLength()+r},Ny=(t,e)=>{Ce(t,by),t.extend(Rr(e.timestamp)),jf(t,[e.change.isInsert,e.change.isDelete!=null,e.change.isDelete??!1]),Gi(t,e.change.table),t.extend(Uo(e.change.id));let r=vo(e.change.values);lo(t,r);for(let[o,n]of r){Gi(t,o);let s=n;hN(t,Object.is(s,-0)?0:s)}},Ey=t=>(e,r)=>{try{let o=xt(e.change),n=o.shiftN(Bs),s=o.shiftN(uo(o)),i=t.xChaCha20Poly1305.decrypt(s,n,r);if(!i.ok)return i;if(o.reset(),o.extend(i.value),qt(o)>by)throw new Ze("Unsupported EncryptedDbChange version");let c=li.fromUnknown(o.shiftN(ny));if(!c.ok)throw new Ze(c.error.type);let l=vt(c.value);if(!ty(l,e.timestamp))return v({type:"ProtocolTimestampMismatchError",expected:e.timestamp,timestamp:l});let u=zf(o,3),f=Ji(o),m=up(o),d=uo(o),p=$e();for(let w=0;w<d;w++){let N=Ji(o),O=xN(o);p[N]=O}let h=en.fromUnknown({table:f,id:m,values:p,isInsert:u[0],isDelete:u[1]?u[2]:null});if(!h.ok)throw new Ze("Invalid DbChange");return I(h.value)}catch(o){return v({type:"ProtocolInvalidDataError",error:o})}},Ue={String:we.orThrow(20),Number:we.orThrow(21),Null:we.orThrow(22),Bytes:we.orThrow(23),NonNegativeInt:we.orThrow(30),EmptyString:we.orThrow(31),Base64Url:we.orThrow(32),Id:we.orThrow(33),Json:we.orThrow(34),DateIsoWithNonNegativeTime:we.orThrow(35),DateIsoWithNegativeTime:we.orThrow(36)},hN=(t,e)=>{if(e===null){Ce(t,Ue.Null);return}switch(typeof e){case"string":{if(e===""){Ce(t,Ue.EmptyString);return}let r=co.from.parent(e);if(r.ok){let f=new Date(r.value).getTime();we.is(f)?(Ce(t,Ue.DateIsoWithNonNegativeTime),Ce(t,f)):(Ce(t,Ue.DateIsoWithNegativeTime),ql(t,f));return}let o=Er.from.parent(e);if(o.ok){Ce(t,Ue.Id),t.extend(Uo(o.value));return}let n=e[0],s=e[e.length-1],i=n==='"'&&s==='"'||n==="["&&s==="]"||n==="{"&&s==="}",c=i?e.replaceAll(yN,"\uFFFD"):e,l=i||(n==="-"||n>="0"&&n<="9")&&s>="0"&&s<="9"||e==="true"||e==="false"||e==="null"?Wf.from.parent(c):null;if(l?.ok&&!c.includes("\\ud")){let f=Bf(l.value),m=xt();try{if(Ml(m,f),JSON.stringify(f)===c){let d=m.unwrap();Ce(t,Ue.Json),lo(t,d),t.extend(d);return}}catch(d){if(!(d instanceof ge))throw d}}let u=Tl.from.parent(e);if(u.ok){Ce(t,Ue.Base64Url);let f=_l(u.value);lo(t,f),t.extend(f);return}Ce(t,Ue.String),Gi(t,e);return}case"number":{if(!Object.is(e,-0)&&we.is(e)){if(Sy(e)){Ce(t,e);return}Ce(t,Ue.NonNegativeInt),Ce(t,e);return}Ce(t,Ue.Number),ql(t,e);return}}Ce(t,Ue.Bytes),lo(t,e),t.extend(e)},yN=/[\uD800-\uDFFF]/gu,xN=t=>{let e=qt(t);if(Sy(e))return e;switch(e){case Ue.String:return Ji(t);case Ue.Number:return Dl(t);case Ue.Null:return null;case Ue.Bytes:{let r=uo(t);return t.shiftN(r)}case Ue.Id:return up(t);case Ue.NonNegativeInt:return qt(t);case Ue.Json:{let r=uo(t),o=xt(t.shiftN(r)),n=Ul(o);if(o.getLength()!==0)throw new Ze("Invalid JSON MessagePack length");return JSON.stringify(n)}case Ue.DateIsoWithNonNegativeTime:case Ue.DateIsoWithNegativeTime:{let r=e===Ue.DateIsoWithNonNegativeTime?qt(t):Dl(t),o=co.from.parent(new Date(r).toISOString());if(!o.ok)throw new Ze(o.error.type);return o.value}case Ue.EmptyString:return"";case Ue.Base64Url:{let r=uo(t),o=t.shiftN(r);return Qi(o)}default:throw new Ze("invalid ProtocolValueType")}},Sy=t=>t>=0&&t<20;var Ty=(t,e)=>{ie(()=>t.postMessage({type:"ConsoleEntry",entry:e})).ok||t.postMessage({type:"ConsoleEntry",entry:{...e,args:e.args.map(o=>ie(()=>structuredClone(o)).ok?o:o instanceof Error?ze(o).error:te(o))}})};var _y=Rs.orThrow(9e4),KU=Rs.orThrow(16*_y),HU=Rs.orThrow(_y+Fm);var GU=Rs.orThrow(5e3);var ky=function(t,e,r){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var o,n;if(r){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");o=e[Symbol.asyncDispose]}if(o===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");o=e[Symbol.dispose],r&&(n=o)}if(typeof o!="function")throw new TypeError("Object not disposable.");n&&(o=function(){try{n.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:o,async:r})}else r&&t.stack.push({async:!0});return e},Iy=(function(t){return function(e){function r(i){e.error=e.hasError?new t(i,e.error,"An error was suppressed during disposal."):i,e.hasError=!0}var o,n=0;function s(){for(;o=e.stack.pop();)try{if(!o.async&&n===1)return n=0,e.stack.push(o),Promise.resolve().then(s);if(o.dispose){var i=o.dispose.call(o.value);if(o.async)return n|=2,Promise.resolve(i).then(s,function(c){return r(c),s()})}else n|=1}catch(c){r(c)}if(n===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,r){var o=new Error(r);return o.name="SuppressedError",o.error=t,o.suppressed=e,o}),di=ji.orThrow(2),gN=100*1024*1024,vy=t=>async e=>{let r={stack:[],error:void 0,hasError:!1};try{let o=ky(r,new AsyncDisposableStack,!0);o.use(t);let{deps:n}=e,s=await e.ok(yn(({resolve:c})=>{t.onMessage=l=>c(I(l))})),i=o.use(n.createMessagePort(s.port));try{n.console.setLevel(s.consoleLevel==="silent"?"error":s.consoleLevel);let c=o.use(n.createBroadcastChannel(s.consoleEntryOrErrorChannelName));if(o.defer(n.consoleStoreOutputEntry.subscribe(()=>{let R=n.consoleStoreOutputEntry.get();R&&Ty(c,R)})),s.mode==="Delete"){let R={stack:[],error:void 0,hasError:!1};try{if(!(await e(Yl(yn(({resolve:A})=>{o.use(Xl(n)(s.name,()=>{A(I())}))}),xn))).ok)return i.postMessage({type:"DeleteFailed",error:{type:"DatabaseHeldError",name:s.name}}),I();let{evolu7:b}=s,{evolu7DatabaseExists:B}=n,y=ky(R,new AsyncDisposableStack,!0),x=null;if(b&&B){let A=await e(Oy(b.name,y),{...n,evolu7DatabaseExists:B});if(!A.ok)return i.postMessage({type:"DeleteFailed",error:A.error}),I();A.value?.appOwnerId===b.appOwnerId?x=A.value:await y.disposeAsync()}if(!await ta(n)(s.attemptId))return I();let _=await e(n.deleteDatabaseFiles(s.name));if(!_.ok)return i.postMessage({type:"DeleteFailed",error:_.error}),I();if(b&&x){if(await x.sqlite[Symbol.asyncDispose](),!await ta(n)(s.attemptId))return I();let A=await e(n.deleteDatabaseFiles(b.name));if(!A.ok)return i.postMessage({type:"DeleteFailed",error:A.error}),I()}return i.postMessage({type:"DatabaseDeleted"}),I()}catch(E){R.error=E,R.hasError=!0}finally{let E=Iy(R);E&&await E}}if(o.use(await e.ok(Cm(s.name))),!await ta(n)(s.gateId))return I();if(!s.memoryOnly&&n.waitForDatabaseRelease){let R=await e(n.waitForDatabaseRelease(s.name));if(!R.ok)return i.postMessage({type:"LeaderRefused",error:R.error}),I()}let l=ru(s.name,s.memoryOnly?{mode:"memory"}:{mode:"encrypted",encryptionKey:s.encryptionKey}),u=o.use(await e.ok(l)),f=s.createFirstAppOwner?.evolu7Name??s.evolu7?.name,m=o.use(new AsyncDisposableStack),d=null,p=null;if(f!=null&&!s.memoryOnly&&n.evolu7DatabaseExists&&(s.evolu7!=null||u.exec(U`
            select 1 from pragma_table_info('evolu_version') limit 1;
          `).rows.length===0)){let R=await e(Oy(f,m),{...n,evolu7DatabaseExists:n.evolu7DatabaseExists});if(!R.ok)return i.postMessage({type:"LeaderRefused",error:R.error}),I();if(d=R.value,d&&s.createFirstAppOwner){let{rows:E}=d.sqlite.exec(U`select "appOwnerMnemonic" from evolu_config limit 1;`),b=E[0]?.appOwnerMnemonic;if(Ef.is(b)){let B=Um(b);iu(B)===d.appOwnerId&&(p=B)}}}let h=d&&d.appOwnerId===s.evolu7?.appOwnerId?d:null;h||await m.disposeAsync();let w=ip({sqlite:u,...n}),N={...n,sqlite:u,sqliteSchema:s.sqliteSchema,baseSqliteStorage:w,timestampConfig:{maxDrift:Yh}};!s.memoryOnly&&u.exec(U`select 1 from sqlite_schema limit 1;`).rows.length===0&&(u.exec(U`pragma auto_vacuum = full;`),u.exec(U`vacuum;`));let O=u.transaction(()=>{let{rows:R}=u.exec(U`
            select "name" from pragma_table_info('evolu_version');
          `),E=new Set(R.map(x=>x.name)),b=E.size===0,B;if(b)B=oy(N),NN(N)(B);else{let x=bN(N)(E);if(!x.ok)return x;let{rows:_}=u.exec(U`
              select "clock" from evolu_config limit 1;
            `);Ao(_),B=vt(ro(_).clock)}if(rp(N)(s.sqliteSchema),b&&s.createFirstAppOwner){let x=p??Mm(N);Ly(N)({ownerId:s.createFirstAppOwner.deviceOwnerId,...en.orThrow({table:ia,id:iu(x),values:{secret:x},isInsert:!0,isDelete:null})},n.time.now())}h&&(IN(N)(h.sqlite,Math.max(n.time.now(),h.clock.millis)),ci(h.clock,B)===1&&(B=h.clock,_c(N)(B)));let y=vN(N)(B);return y&&(B=y,_c(N)(y)),ON(N),I(B)});if(!O.ok)return i.postMessage({type:"LeaderRefused",error:O.error}),I();let C=O.value;if(h&&f!=null){await h.sqlite[Symbol.asyncDispose]();let R=await e(n.deleteDatabaseFiles(f));if(!R.ok)return i.postMessage({type:"LeaderRefused",error:R.error}),I()}if(await m.disposeAsync(),!s.memoryOnly){let{rows:R}=u.exec(U`
          select
            (select auto_vacuum from pragma_auto_vacuum) as "autoVacuum",
            (
              (select page_count from pragma_page_count) -
                (select freelist_count from pragma_freelist_count)
            ) * (select page_size from pragma_page_size) as "size";
        `);if(R[0].autoVacuum!==1&&R[0].size<=gN){try{u.exec(U`pragma auto_vacuum = full;`),u.exec(U`vacuum;`)}catch(E){n.console.warn("The database keeps the pages deletions free, because switching it to auto_vacuum failed.",E)}await u[Symbol.asyncDispose](),u=o.use(await e.ok(l)),w=ip({sqlite:u,...n}),N={...N,sqlite:u,baseSqliteStorage:w}}}let q=CN({...N,xChaCha20Poly1305:n.xChaCha20Poly1305??gm()}),g=o.use(e.create({storage:q})),L=R=>ie(()=>{let E=mo(R);u.transaction(()=>{let{rows:b}=u.exec(U`
              select m.name
              from sqlite_master as m
              join pragma_table_info(m.name) as c on c.name = 'ownerId'
              where
                m.type = 'table'
                and m.name not in
                  (
                    'evolu_history',
                    'evolu_message_quarantine',
                    'evolu_timestamp',
                    'evolu_usage'
                  );
            `);for(let{name:B}of b)u.exec(U`
                delete from ${U.identifier(B)}
                where "ownerId" = ${R};
              `);u.exec(U`
              delete from evolu_history
              where "ownerId" = ${E};
            `),u.exec(U`
              delete from evolu_message_quarantine
              where "ownerId" = ${E};
            `),w.deleteOwner(E)})},ze),W=R=>ie(()=>{let E=mo(R),{rows:b}=u.exec(U`
            select "storedBytes"
            from evolu_usage
            where "ownerId" = ${E};
          `);if(!yt(b))return null;let B=ro(b);if(B.storedBytes!==Ry)return{storedBytes:B.storedBytes};let y=RN({sqlite:u})(E);return ie(()=>u.exec(U`
              update evolu_usage
              set "storedBytes" = ${y}
              where "ownerId" = ${E};
            `)),{storedBytes:y}},ze);return i.postMessage({type:"LeaderAcquired",clock:C}),await e.ok(yn(({resolve:R,reject:E})=>{i.onMessage=B=>{try{if(B.type==="Dispose"){R(I());return}let{attemptId:y}=B,x=A=>{i.postMessage({type:"OnQueuedResponse",attemptId:y,response:A},A.type==="ForEvolu"&&A.message.type==="Export"?[A.message.file.buffer]:void 0)};if("clock"in B){let{clock:A,now:P}=B,M=A,F={now:P,clock:{get:()=>M,set:T=>{M=T}}},V=B.request;if(V.type==="ForSharedWorker"){let{owner:T,inputMessage:D,continues:S}=V.message;g(async k=>{q.setRequestContext(T.encryptionKey,F);let $=await k(xy(D,{...S&&{writeKey:T.writeKey},onChangeTooLarge:q.onChangeTooLarge}));return x({type:"ForSharedWorker",message:{type:"ApplySyncMessage",clock:F.clock.get(),ownerId:T.id,didWriteMessages:q.didWriteMessages(),skippedError:q.skippedError(),result:$}}),I()})}else{let T=ie(()=>LN({...N,clock:F.clock})(V.message,P),ze);x({type:"ForEvolu",id:V.id,message:T.ok?T.value:{type:"MutateFailed",error:T.error}})}return}let _=B.request;if(_.type==="ForSharedWorker"){if(_.message.type==="HasAppOwner"){let{ownerId:M}=_.message,F=ie(()=>u.exec(U`
                        select 1
                        from ${U.identifier(ia)}
                        where "id" = ${M};
                      `).rows.length>0,ze);F.ok||n.console.error(F.error),x({type:"ForSharedWorker",message:{type:"HasAppOwner",result:F}});return}if(_.message.type==="DeleteOwner"){x({type:"ForSharedWorker",message:{type:"DeleteOwner",result:L(_.message.ownerId)}});return}let A=new Map,P=new Set;for(let M of _.message.owners){q.setRequestContext(M.encryptionKey);try{A.set(M.id,yy({storage:q})(M.id,tn.Subscribe))}catch(F){n.console.error(F),P.add(M.id)}}x({type:"ForSharedWorker",message:{type:"CreateSyncMessages",protocolMessagesByOwnerId:A,failedOwnerIds:P}});return}if(_.message.type==="Query"){ie(()=>u.prepared`begin;`);let A=Dy(N)(_.message.queries);ie(()=>u.prepared`commit;`),x({type:"ForEvolu",id:_.id,message:{type:"Query",rowsByQuery:A}});return}if(_.message.type==="Export"){let A=ie(()=>u.export(),ze);x({type:"ForEvolu",id:_.id,message:A.ok?{type:"Export",file:A.value}:{type:"ExportFailed",error:A.error}});return}if(_.message.type==="DeleteOwner"){let A=L(_.message.ownerId);x({type:"ForEvolu",id:_.id,message:A.ok?{type:"OwnerDeleted"}:{type:"DeleteOwnerFailed",error:A.error}});return}if(_.message.type==="LoadOwnerUsage"){let A=W(_.message.ownerId);x({type:"ForEvolu",id:_.id,message:A.ok?{type:"OwnerUsage",usage:A.value}:{type:"LoadOwnerUsageFailed",error:A.error}});return}Lo(_.message)}catch(y){E(y)}};let b=Xl(n)(s.sharedWorkerId,()=>R(I()));return()=>{i.onMessage=null,b[Symbol.dispose]()}})),I()}catch(c){throw(!fo.is(c)||c.reason.type==="PanicAbortReason")&&i.postMessage({type:"LeaderRefused",error:ze(Ms(c))}),c}}catch(o){r.error=o,r.hasError=!0}finally{let o=Iy(r);o&&await o}},_c=t=>e=>{let r=Rr(e);t.sqlite.prepared`
      update evolu_config
      set "clock" = ${r}
      where "clock" < ${r};
    `},bN=({sqlite:t})=>e=>{e.has("dbVersion")||t.exec(U`
        alter table evolu_version
        rename column "protocolVersion" to "dbVersion";
      `);let{rows:r}=t.exec(U`
      select "dbVersion" from evolu_version;
    `),o=r[0].dbVersion;return o>di?v({type:"UnsupportedDbVersionError",storedVersion:o,supportedVersion:di}):(o<di&&(o<2&&wN({sqlite:t}),t.exec(U`update evolu_version set "dbVersion" = ${di};`)),I())},wN=({sqlite:t})=>{for(let e of[U`
      alter table evolu_message_quarantine
      add column "reason" integer not null default ${U.raw(globalThis.String(Gr.Schema))};
    `,U`
      alter table evolu_message_quarantine
      add column "origin" integer not null default ${U.raw(globalThis.String(os.ReceivedMessage))};
    `,U`
      alter table evolu_message_quarantine
      add column "quarantinedAt" integer;
    `,U`
      create index evolu_message_quarantine_reason_timestamp
      on evolu_message_quarantine ("reason", "timestamp");
    `])t.exec(e)},NN=({sqlite:t})=>e=>{for(let r of[U`
        create table evolu_version (
          "dbVersion" integer not null
        )
        strict;
      `,U`
        insert into evolu_version ("dbVersion")
        values (${di});
      `,U`
        create table evolu_config (
          "clock" blob not null
        )
        strict;
      `,U`
        insert into evolu_config ("clock")
        values (${Rr(e)});
      `,U`
        create table evolu_history (
          "ownerId" blob not null,
          "table" text not null,
          "id" blob not null,
          "column" text not null,
          "timestamp" blob not null,
          "value" any
        )
        strict;
      `,U`
        create index evolu_history_ownerId_timestamp
        on evolu_history ("ownerId", "timestamp");
      `,U`
        create unique index evolu_history_ownerId_table_id_column_timestampDesc
        on evolu_history ("ownerId", "table", "id", "column", "timestamp" desc);
      `,U`
        create table evolu_message_quarantine (
          "ownerId" blob not null,
          "timestamp" blob not null,
          "table" text not null,
          "id" blob not null,
          "column" text not null,
          "value" any,
          "reason" integer not null default ${U.raw(globalThis.String(Gr.Schema))},
          "origin" integer not null default ${U.raw(globalThis.String(os.ReceivedMessage))},
          "quarantinedAt" integer,
          primary key ("ownerId", "timestamp", "table", "id", "column")
        )
        strict;
      `])t.exec(r);ay({sqlite:t}),t.exec(U`
      create index evolu_message_quarantine_reason_timestamp
      on evolu_message_quarantine ("reason", "timestamp");
    `)},Oy=(t,e)=>async r=>{let{deps:o}=r;if(!(await r(Yl(yn(({resolve:c})=>{let l=new AbortController,u=Promise.withResolvers(),f=o.lockManager.request(`evolu-sharedwebworker-${t}`,{signal:l.signal},async()=>{c(I()),await u.promise}).catch(Et);e.defer(async()=>{l.abort(),u.resolve(),await f})}),xn))).ok)return v({type:"DatabaseHeldError",name:t});let s=await r(o.evolu7DatabaseExists(t));if(!s.ok)return s;if(!s.value)return I(null);if(o.waitForDatabaseRelease){let c=await r(o.waitForDatabaseRelease(t));if(!c.ok)return c}let i=e.use(await r.ok(ru(t)));return ie(()=>EN(i),ze)},EN=t=>{let{rows:e}=t.exec(U`
    select 1
    from pragma_table_info('evolu_config')
    where "name" = 'appOwnerId';
  `);if(e.length===0)return null;let{rows:r}=t.exec(U`
    select "clock", "appOwnerId" from evolu_config limit 1;
  `);Ao(r);let{clock:o,appOwnerId:n}=oo(SN.fromUnknown(ro(r)));return{sqlite:t,appOwnerId:n,clock:vt(o)}},SN=Ht({clock:li,appOwnerId:jo}),TN=Ht({ownerId:Bm,timestamp:li,table:We,id:$i,column:We,value:ln}),_N=Ht({ownerId:jo,id:Er}),kN=1e3,IN=t=>(e,r)=>{let o=e.exec(U`
        select 1
        from sqlite_master
        where "type" = 'table' and "name" = 'evolu_message_quarantine';
      `).rows.length>0,n=null,s=null,i=[],c=[],l=()=>{if(!s||!yt(i))return;let C=en.fromUnknown(dp(i));C.ok&&c.push({timestamp:vt(s),change:C.value}),i=[]},u=()=>{!n||!yt(c)||(fp(t)(Us(n),c,os.ReceivedMessage,r),c=[])};e.iterate(o?U`
            select "ownerId", "timestamp", "table", "id", "column", "value"
            from evolu_history
            union all
            select "ownerId", "timestamp", "table", "id", "column", "value"
            from evolu_message_quarantine
            order by "ownerId", "timestamp";
          `:U`
            select "ownerId", "timestamp", "table", "id", "column", "value"
            from evolu_history
            order by "ownerId", "timestamp";
          `,C=>{let{ownerId:q,timestamp:g,table:L,id:W,column:R,value:E}=oo(TN.fromUnknown(C));return!n||!Wr(q,n)?(l(),u(),n=q,s=g):(!s||!Wr(g,s))&&(l(),c.length>=kN&&u(),s=g),(R==="isDeleted"||gn.is(E))&&i.push({table:L,id:W,column:R,value:E}),!0}),l(),u();let f=[];for(let[C,q]of vo(ra({sqlite:e})().tables))Te(q),Sc(C)&&f.push([C,q]);if(!yt(f))return;let m=C=>C.replaceAll(/[A-Z]+/gu,q=>q.toLowerCase()),d=C=>new Set(Array.from(C,m)),p=d(["id",...ui]),h=op(t)(),w=new Map(vo(h.tables).map(([C,q])=>(Te(q),[m(C),{table:C,columns:d(q)}]))),N=new Map(f.map(([C,q])=>{let g=w.get(m(C)),L=new Set([...q].filter(W=>{let R=m(W);return!p.has(R)&&!g?.columns.has(R)}));return[C,{currentTable:g?.table??C,lacked:L}]}));rp(t)({tables:Object.fromEntries(Array.from(N.values(),({currentTable:C,lacked:q})=>[C,q])),indexes:h.indexes},h);let O=new Set(["ownerId","id"]);for(let[C,q]of f){let g=U.identifier(C),L=[...q.difference(O)],W=N.get(C);Te(W),e.iterate(U`select * from ${g};`,R=>{let{ownerId:E,id:b}=oo(_N.fromUnknown({ownerId:R.ownerId,id:R.id})),B=t.sqlite.prepared`
            insert into ${g} ("ownerId", "id")
            values (${E}, ${b})
            on conflict ("ownerId", "id") do nothing;
          `.changes>0;for(let y of L){if(!B&&!W.lacked.has(y))continue;let x=y==="createdAt"&&R.createdAt===null?R.updatedAt:R[y];x===null||!gn.is(x)||t.sqlite.prepared`
            update ${g}
            set ${U.identifier(y)} = ${x}
            where "ownerId" = ${E} and "id" = ${b};
          `}return!0})}},dp=t=>{let e=ro(t),r=$e(),o=!1,n=null;for(let s of t)switch(s.column){case"createdAt":o=!0;break;case"updatedAt":o=!1;break;case"isDeleted":n=oa.is(s.value)?Dm(s.value):s.value;break;default:r[s.column]=s.value}return{table:e.table,id:Fo(e.id),values:r,isInsert:o,isDelete:n}},ON=t=>{let{rows:e}=t.sqlite.exec(U`
    select "ownerId", "timestamp", "table", "id", "column", "value"
    from evolu_message_quarantine
    where "reason" = ${Gr.Schema};
  `);for(let r of e)Ay(t)(r.table,r.column,r.value)&&(Cy(t)(r.ownerId,Us(r.ownerId),r.table,r.id,Fo(r.id),r.column,r.value,r.timestamp),t.sqlite.prepared`
      delete from evolu_message_quarantine
      where
        "ownerId" = ${r.ownerId}
        and "timestamp" = ${r.timestamp}
        and "table" = ${r.table}
        and "id" = ${r.id}
        and "column" = ${r.column};
    `)},vN=t=>e=>{let r=t.time.now(),o=r+Math.floor(t.timestampConfig.maxDrift);un(Il,o);let n=Rr({millis:tm(o),counter:Ju,nodeId:ey}),{rows:s}=t.sqlite.exec(U`
      select distinct "timestamp"
      from evolu_message_quarantine
      where
        "reason" = ${Gr.TimestampDrift}
        and "timestamp" <= ${n}
      order by "timestamp";
    `);if(s.length===0)return null;let i=ep(t),c=e;for(let{timestamp:l}of s){let u=vt(l),f=i(c,u,r);f.ok?c=f.value:(ee(f.error.cause==="local","The query bound excludes remote drift at the captured time."),c=f.error.timestamp)}return t.sqlite.exec(U`
      update evolu_message_quarantine
      set "reason" = ${Gr.Schema}
      where
        "reason" = ${Gr.TimestampDrift}
        and "timestamp" <= ${n};
    `),c},Ay=t=>(e,r,o)=>{if(Sc(e))return!1;let n=Ni(t.sqliteSchema.tables,e);return n!=null&&(AN.has(r)||n.has(r))},AN=ui.difference(new Set(["ownerId"])),Cy=t=>(e,r,o,n,s,i,c,l)=>{let u=i==="createdAt"||i==="updatedAt";if(u||t.sqlite.prepared`
        with
          existingTimestamp as (
            select 1
            from evolu_history
            where
              "ownerId" = ${e}
              and "table" = ${o}
              and "id" = ${n}
              and "column" = ${i}
              and "timestamp" >= ${l}
            limit 1
          )
        insert into ${U.identifier(o)}
          ("ownerId", "id", ${U.identifier(i)})
        select ${r}, ${s}, ${c}
        where not exists (select 1 from existingTimestamp)
        on conflict ("ownerId", "id") do update
          set ${U.identifier(i)} = ${c}
          where not exists (select 1 from existingTimestamp);
      `,t.sqlite.prepared`
      insert into evolu_history
        ("ownerId", "table", "id", "column", "value", "timestamp")
      values
        (
          ${e},
          ${o},
          ${n},
          ${i},
          ${c},
          ${l}
        )
      on conflict do nothing;
    `,u){let{rows:f}=t.sqlite.prepared`
        with
          firstChange as (
            select *
            from (
              select *
              from (
                select "timestamp"
                from evolu_history
                where
                  "ownerId" = ${e}
                  and "table" = ${o}
                  and "id" = ${n}
                  and "column" = 'createdAt'
                order by "timestamp"
                limit 1
              )
              union all
              select *
              from (
                select "timestamp"
                from evolu_history
                where
                  "ownerId" = ${e}
                  and "table" = ${o}
                  and "id" = ${n}
                  and "column" = 'updatedAt'
                order by "timestamp"
                limit 1
              )
            )
            order by "timestamp"
            limit 1
          ),
          lastChange as (
            select *
            from (
              select *
              from (
                select "timestamp"
                from evolu_history
                where
                  "ownerId" = ${e}
                  and "table" = ${o}
                  and "id" = ${n}
                  and "column" = 'createdAt'
                order by "timestamp" desc
                limit 1
              )
              union all
              select *
              from (
                select "timestamp"
                from evolu_history
                where
                  "ownerId" = ${e}
                  and "table" = ${o}
                  and "id" = ${n}
                  and "column" = 'updatedAt'
                order by "timestamp" desc
                limit 1
              )
            )
            order by "timestamp" desc
            limit 1
          )
        select
          firstChange."timestamp" as firstTimestamp,
          lastChange."timestamp" as lastTimestamp
        from
          firstChange,
          lastChange;
      `,m=f[0];Te(m);let{firstTimestamp:d,lastTimestamp:p}=m,h=hn(vt(d).millis),w=Wr(d,p)?null:hn(vt(p).millis);t.sqlite.prepared`
        insert into ${U.identifier(o)}
          ("ownerId", "id", "createdAt", "updatedAt")
        values (${r}, ${s}, ${h}, ${w})
        on conflict ("ownerId", "id") do update
          set
            "createdAt" = excluded."createdAt",
            "updatedAt" = excluded."updatedAt";
      `}},CN=t=>{let e=null,r=!1,o=null,n,s=()=>(Te(e,"ClientStorage encryption key must be set"),e);return{...t.baseSqliteStorage,setRequestContext:(i,c)=>{e=i,n=c,r=!1,o=null},didWriteMessages:()=>r,skippedError:()=>o,onChangeTooLarge:i=>{o??=i},writeMessages:(i,c)=>()=>{let l=[],u=s();for(let N of c){let O=Ey(t)(N,u);if(!O.ok){o??=O.error;continue}l.push({timestamp:N.timestamp,change:O.value})}if(!yt(l))return I();Te(n);let{clock:f,now:m}=n,d=f.get(),p=ep(t);for(let N of l){let O=p(d,N.timestamp,m);if(O.ok)d=O.value;else{if(O.error.cause==="remote")continue;d=O.error.timestamp}}let h=!1,w=ie(()=>{t.sqlite.transaction(()=>{h=fp(t)(Us(i),l,os.ReceivedMessage,m),_c(t)(d)})},ze);return w.ok?(f.set(d),h&&(r=!0),I()):w},readDbChange:(i,c)=>{let l=t.sqlite.prepared`
        select "table", "id", "column", "value"
        from evolu_history
        where "ownerId" = ${i} and "timestamp" = ${c}
        union all
        select "table", "id", "column", "value"
        from evolu_message_quarantine
        where "ownerId" = ${i} and "timestamp" = ${c};
      `,{rows:u}=l;Ao(u,"Every timestamp must have rows");let f={timestamp:vt(c),change:oo(en.fromUnknown(dp(u)))};return wy(t)(f,s())}}},LN=t=>(e,r)=>ki(t.sqlite.transaction(()=>{let o=new Map,n=t.clock.get();for(let s of e.changes){if(Sc(s.table)){Ly(t)(s,r);continue}let i=Zu(t)(n,r);n=i.ok?i.value:i.error.timestamp;let{ownerId:c,...l}=s,u={timestamp:n,change:l},f=o.get(c);f?f.push(u):o.set(c,[u])}for(let[s,i]of o)fp(t)(s,i,os.LocalMutation,r);return o.size>0&&_c(t)(n),I({type:"Mutate",clock:n,messagesByOwnerId:o,rowsByQuery:Dy(t)(e.subscribedQueries)})})),Ly=t=>(e,r)=>{let o=U.identifier(e.table),{ownerId:n,id:s}=e;if(e.onlyIf){let c=t.sqlite.prepared`
          select 1 from ${o} where "ownerId" = ${n} and "id" = ${s};
        `.rows.length>0;switch(e.onlyIf.type){case"RowAbsent":if(c)return;break;case"RowMatches":if(!c)return;for(let[l,u]of Object.entries(e.onlyIf.values)){let{rows:f}=t.sqlite.prepared`
              select 1
              from ${o}
              where
                "ownerId" = ${n}
                and "id" = ${s}
                and ${U.identifier(l)} is ${u};
            `;if(f.length===0)return}break;default:Lo(e.onlyIf)}}if(e.isDelete){t.sqlite.prepared`
        delete from ${o}
        where "ownerId" = ${n} and "id" = ${s};
      `;return}let i=hn(r);e.isInsert?t.sqlite.prepared`
        insert into ${o} ("ownerId", "id", "createdAt")
        values (${n}, ${s}, ${i})
        on conflict ("ownerId", "id") do update
          set
            "createdAt" = coalesce("createdAt", "updatedAt", ${i}),
            "updatedAt" = case
              when "createdAt" = ${i} then "updatedAt"
              else ${i}
            end;
      `:t.sqlite.prepared`
        update ${o}
        set
          "createdAt" = coalesce("createdAt", "updatedAt", ${i}),
          "updatedAt" = case
            when "createdAt" = ${i} then "updatedAt"
            else ${i}
          end
        where "ownerId" = ${n} and "id" = ${s};
      `;for(let[c,l]of qy(e))t.sqlite.prepared`
        update ${o}
        set ${U.identifier(c)} = ${l}
        where "ownerId" = ${n} and "id" = ${s};
      `},fp=t=>(e,r,o,n)=>{let s=mo(e),i=[],c=!1,l=ly(t)(s,Rr(ro(r).timestamp)),{firstTimestamp:u,lastTimestamp:f}=l,m=l.storedBytes??0,d=m!==Ry;for(let{timestamp:p,change:h}of r){let w=Rr(p);if([u,f]=cy(w,u,f),!t.baseSqliteStorage.insertTimestamp(s,w))continue;c=!0,d&&(m+=pp({timestamp:p,change:h}));let O=Ec(t)(p.millis,n);i.push({change:h,timestamp:p,timestampBytes:w,idBytes:Uo(h.id),hasDrift:O})}i.sort((p,h)=>na(p.change.table,h.change.table)||sa(p.idBytes,h.idBytes));for(let{change:p,timestamp:h,timestampBytes:w,idBytes:N,hasDrift:O}of i){let C=Gc(qy(p),[p.isInsert?"createdAt":"updatedAt",hn(h.millis)]);for(let[q,g]of C)!O&&Ay(t)(p.table,q,g)?Cy(t)(s,e,p.table,N,p.id,q,g,w):t.sqlite.prepared`
            insert into evolu_message_quarantine
              (
                "ownerId",
                "timestamp",
                "table",
                "id",
                "column",
                "value",
                "reason",
                "origin",
                "quarantinedAt"
              )
            values
              (
                ${s},
                ${w},
                ${p.table},
                ${N},
                ${q},
                ${g},
                ${O?Gr.TimestampDrift:Gr.Schema},
                ${o},
                ${n}
              )
            on conflict do nothing;
          `}return c&&uy(t)(s,m,u,f),c},Ry=1,RN=t=>e=>{let r=0,o=null,n=[],s=()=>{if(!o||!yt(n))return;let i=en.fromUnknown(dp(n));i.ok&&(r+=pp({timestamp:vt(o),change:i.value})),n=[]};return t.sqlite.iterate(U`
        select "timestamp", "table", "id", "column", "value"
        from evolu_history
        where "ownerId" = ${e}
        union all
        select "timestamp", "table", "id", "column", "value"
        from evolu_message_quarantine
        where "ownerId" = ${e}
        order by "timestamp";
      `,i=>{let c=i.timestamp;return(!o||!Wr(c,o))&&(s(),o=c),(i.column==="isDeleted"||gn.is(i.value))&&n.push({table:i.table,id:i.id,column:i.column,value:i.value}),!0}),s(),r},qy=t=>{let e=vo(t.values);return t.isDelete==null?e:Gc(e,["isDeleted",qm(t.isDelete)])},Dy=t=>e=>{let r=new Map;for(let o of e)r.set(o,ie(()=>t.sqlite.exec(Lm(o)).rows,ze));return r};var _o={sizeof:88,members:{iVersion:{offset:0,signature:"i"},szOsFile:{offset:4,signature:"i"},mxPathname:{offset:8,signature:"i"},pNext:{offset:12,signature:"p"},zName:{offset:16,signature:"s"},pAppData:{offset:20,signature:"p"},xOpen:{offset:24,signature:"i(pppip)"},xDelete:{offset:28,signature:"i(ppi)"},xAccess:{offset:32,signature:"i(ppip)"},xFullPathname:{offset:36,signature:"i(ppip)"},xDlOpen:{offset:40,signature:"v(pp)"},xDlError:{offset:44,signature:"v(pip)"},xDlSym:{offset:48,signature:"p()"},xDlClose:{offset:52,signature:"v(pp)"},xRandomness:{offset:56,signature:"i(pip)"},xSleep:{offset:60,signature:"i(pi)"},xCurrentTime:{offset:64,signature:"i(pp)"},xGetLastError:{offset:68,signature:"i(pip)"},xCurrentTimeInt64:{offset:72,signature:"i(pp)"},xSetSystemCall:{offset:76,signature:"i(ppp)"},xGetSystemCall:{offset:80,signature:"p(pp)"},xNextSystemCall:{offset:84,signature:"p(pp)"}}},kc={sizeof:76,members:{iVersion:{offset:0,signature:"i"},xClose:{offset:4,signature:"i(p)"},xRead:{offset:8,signature:"i(ppij)"},xWrite:{offset:12,signature:"i(ppij)"},xTruncate:{offset:16,signature:"i(pj)"},xSync:{offset:20,signature:"i(pi)"},xFileSize:{offset:24,signature:"i(pp)"},xLock:{offset:28,signature:"i(pi)"},xUnlock:{offset:32,signature:"i(pi)"},xCheckReservedLock:{offset:36,signature:"i(pp)"},xFileControl:{offset:40,signature:"i(pip)"},xSectorSize:{offset:44,signature:"i(p)"},xDeviceCharacteristics:{offset:48,signature:"i(p)"},xShmMap:{offset:52,signature:"i(piiip)"},xShmLock:{offset:56,signature:"i(piii)"},xShmBarrier:{offset:60,signature:"v(p)"},xShmUnmap:{offset:64,signature:"i(pi)"},xFetch:{offset:68,signature:"i(pjip)"},xUnfetch:{offset:72,signature:"i(pjp)"}}},ns={sizeof:4,members:{pMethods:{offset:0,signature:"p"}}};var mp=942866108;var Wy=t=>t.sqliteWasm.exports.sqlite3_free;var By=t=>t.sqliteWasm.exports.sqlite3_open_v2,Py=t=>t.sqliteWasm.exports.sqlite3_close_v2;var My=t=>t.sqliteWasm.exports.sqlite3_get_autocommit;var Uy=t=>t.sqliteWasm.exports.sqlite3_changes64;var Fy=t=>t.sqliteWasm.exports.sqlite3_total_changes64;var Qy=t=>t.sqliteWasm.exports.sqlite3_serialize;var $y=t=>t.sqliteWasm.exports.sqlite3_errcode,jy=t=>t.sqliteWasm.exports.sqlite3_extended_errcode,zy=t=>t.sqliteWasm.exports.sqlite3_errmsg,Vy=t=>t.sqliteWasm.exports.sqlite3_errstr,Ky=t=>t.sqliteWasm.exports.sqlite3_error_offset,Hy=t=>t.sqliteWasm.exports.sqlite3_set_errmsg;var Gy=t=>t.sqliteWasm.exports.sqlite3_prepare_v3,Jy=t=>t.sqliteWasm.exports.sqlite3_step,Yy=t=>t.sqliteWasm.exports.sqlite3_reset,Xy=t=>t.sqliteWasm.exports.sqlite3_finalize;var Zy=t=>t.sqliteWasm.exports.sqlite3_stmt_readonly;var ex=t=>t.sqliteWasm.exports.sqlite3_stmt_status,tx=t=>t.sqliteWasm.exports.sqlite3_bind_parameter_count;var rx=t=>t.sqliteWasm.exports.sqlite3_bind_null,ox=t=>t.sqliteWasm.exports.sqlite3_bind_int,nx=t=>t.sqliteWasm.exports.sqlite3_bind_int64,sx=t=>t.sqliteWasm.exports.sqlite3_bind_double,ix=t=>t.sqliteWasm.exports.sqlite3_bind_text,ax=t=>t.sqliteWasm.exports.sqlite3_bind_blob;var cx=t=>t.sqliteWasm.exports.sqlite3_clear_bindings,lx=t=>t.sqliteWasm.exports.sqlite3_column_count;var ux=t=>t.sqliteWasm.exports.sqlite3_column_name;var px=t=>t.sqliteWasm.exports.sqlite3_column_type;var dx=t=>t.sqliteWasm.exports.sqlite3_column_double,fx=t=>t.sqliteWasm.exports.sqlite3_column_text,mx=t=>t.sqliteWasm.exports.sqlite3_column_blob,hx=t=>t.sqliteWasm.exports.sqlite3_column_bytes;var yx=t=>t.sqliteWasm.exports.evolu_codec_register,xx=t=>t.sqliteWasm.exports.evolu_codec_open,gx=t=>t.sqliteWasm.exports.evolu_codec_take_failure,bx=t=>t.sqliteWasm.exports.evolu_core_register,wx=t=>t.sqliteWasm.exports.evolu_skiplist_finalize;var qN=function(t,e,r){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var o,n;if(r){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");o=e[Symbol.asyncDispose]}if(o===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");o=e[Symbol.dispose],r&&(n=o)}if(typeof o!="function")throw new TypeError("Object not disposable.");n&&(o=function(){try{n.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:o,async:r})}else r&&t.stack.push({async:!0});return e},DN=(function(t){return function(e){function r(i){e.error=e.hasError?new t(i,e.error,"An error was suppressed during disposal."):i,e.hasError=!0}var o,n=0;function s(){for(;o=e.stack.pop();)try{if(!o.async&&n===1)return n=0,e.stack.push(o),Promise.resolve().then(s);if(o.dispose){var i=o.dispose.call(o.value);if(o.async)return n|=2,Promise.resolve(i).then(s,function(c){return r(c),s()})}else n|=1}catch(c){r(c)}if(n===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,r){var o=new Error(r);return o.name="SuppressedError",o.error=t,o.suppressed=e,o}),Nx=new TextEncoder,Ex=new TextDecoder("utf-8",{ignoreBOM:!0}),qr=t=>e=>{let r=e>hp?0:t.sqliteWasm.exports.sqlite3_malloc(Math.max(1,e));return r===0?v({type:"SqliteNoMem",byteLength:e}):I(r)},ss=t=>e=>{let r=Nx.encode(e),o=qr(t)(r.length+1);if(!o.ok)return o;let n=o.value,s=t.sqliteWasm.getHeapU8();return s.set(r,n),s[n+r.length]=0,I(n)},Sx=t=>(e,r,o)=>Nx.encodeInto(e,t.sqliteWasm.getHeapU8().subarray(r,r+o)).written,fi=t=>e=>{let r=t.sqliteWasm.getHeapU8();return Ex.decode(r.subarray(e,r.indexOf(0,e)))},Tx=t=>(e,r)=>Ex.decode(t.sqliteWasm.getHeapU8().subarray(e,e+r)),_x=t=>(e,r)=>t.sqliteWasm.getHeapU8().slice(e,e+r),kx=t=>(e,r)=>{t.sqliteWasm.getHeapU8().set(r,e)},Ix=t=>{let e={stack:[],error:void 0,hasError:!1};try{let r=qr(t)(16);if(!r.ok)return r;let o=null,n=0,s=qN(e,new DisposableStack,!1);return s.defer(()=>{t.sqliteWasm.isBroken()||t.sqliteWasm.call(()=>{t.sqliteWasm.exports.sqlite3_free(r.value)})}),s.defer(()=>{let i=o;i!=null&&!t.sqliteWasm.isBroken()&&t.sqliteWasm.call(()=>{t.sqliteWasm.exports.sqlite3_free(i)})}),I(Nt({out:r.value,reserve:i=>{if(o!=null){if(i<=n)return I(o);t.sqliteWasm.exports.sqlite3_free(o),o=null}let c=Math.max(i,n*2),l=qr(t)(c);return!l.ok&&c>i&&(c=i,l=qr(t)(c)),l.ok?(o=l.value,n=c,I(o)):(n=0,l)}},s))}catch(r){e.error=r,e.hasError=!0}finally{DN(e)}},hp=2147483647,Ox=t=>Number.isInteger(t)&&t>=-hp-1&&t<=hp,kF=2n**63n-1n,IF=-(2n**63n);var PN=function(t,e,r){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var o,n;if(r){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");o=e[Symbol.asyncDispose]}if(o===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");o=e[Symbol.dispose],r&&(n=o)}if(typeof o!="function")throw new TypeError("Object not disposable.");n&&(o=function(){try{n.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:o,async:r})}else r&&t.stack.push({async:!0});return e},MN=(function(t){return function(e){function r(i){e.error=e.hasError?new t(i,e.error,"An error was suppressed during disposal."):i,e.hasError=!0}var o,n=0;function s(){for(;o=e.stack.pop();)try{if(!o.async&&n===1)return n=0,e.stack.push(o),Promise.resolve().then(s);if(o.dispose){var i=o.dispose.call(o.value);if(o.async)return n|=2,Promise.resolve(i).then(s,function(c){return r(c),s()})}else n|=1}catch(c){r(c)}if(n===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,r){var o=new Error(r);return o.name="SuppressedError",o.error=t,o.suppressed=e,o}),qx=t=>async e=>{let r=S=>({type:"SqliteWasmCompileError",cause:S}),o=await Zt(async()=>{if(t instanceof WebAssembly.Module)return t;if(t instanceof ArrayBuffer||ArrayBuffer.isView(t))return WebAssembly.compile(t);let S=await t;if(!S.ok)throw new TypeError(`Fetching the SQLite wasm failed with HTTP status ${S.status}.`);return S.headers.get("Content-Type")==="application/wasm"?WebAssembly.compileStreaming(S):WebAssembly.compile(await S.arrayBuffer())},r);if(!o.ok)return o;let n=o.value,s=WebAssembly.Module.imports(n).filter(S=>!Object.hasOwn(yp,S.module)||!Object.hasOwn(yp[S.module],S.name)).map(S=>`${S.module}.${S.name}`);if(yt(s))return v({type:"SqliteWasmUnknownImport",imports:s});let i=ie(()=>new WebAssembly.Memory({initial:FN,maximum:QN}),r);if(!i.ok)return i;let c=i.value,l=new Uint8Array(c.buffer),u=new DataView(c.buffer),f=()=>(l.buffer!==c.buffer&&(l=new Uint8Array(c.buffer)),l),m=()=>(u.buffer!==c.buffer&&(u=new DataView(c.buffer)),u),d=null,p=()=>d!=null,h=()=>{if(d)throw new Error("The SQLite wasm instance is broken: an exception escaped a wasm call.",{cause:d.error})},w={...e.deps,memory:c,getHeapU8:f,getHeapDataView:m,isBroken:p,refuseIfBroken:h},N=wi(yp,S=>wi(S,k=>k(w))),O=await Zt(async()=>{let S=await WebAssembly.instantiate(n,N);return is(S,"emscripten_stack_init"),is(S,"__set_stack_limits",is(S,"emscripten_stack_get_base"),is(S,"emscripten_stack_get_end")),is(S,"__wasm_call_ctors"),S},r);if(!O.ok)return O;let C=O.value,q=is(C,"sqlite3__wasm_enum_json"),g=f(),L=pl(q===0?Uint8Array.of(0):g.subarray(q,g.indexOf(0,q)+1)),W=new TextEncoder;for(let S of WebAssembly.Module.exports(n).map(k=>k.name).toSorted())L=pl(W.encode(`${S}\0`),L);if(L!==mp)return v({type:"SqliteWasmBuildMismatch",expectedHash:mp,actualHash:L});let R=C.exports,E=R.sqlite3_initialize();if(E!==0)return v({type:"SqliteWasmInitializeError",code:E});let b={exports:R,functionTable:C.exports.__indirect_function_table,getHeapU8:f,getHeapDataView:m,call:S=>{h();try{return S()}catch(k){throw d??={error:k},k}},isBroken:p},B=W.encode(`${gp}\0`),y=qr({sqliteWasm:b})(_o.sizeof+B.length);if(!y.ok)return v({type:"SqliteWasmInitializeError",code:7});let x=y.value,_=x+_o.sizeof,{members:A}=_o,P=[["xAccess",(S,k,$,j)=>(m().setInt32(j,0,!0),0)],["xDelete",()=>5898],["xFullPathname",()=>14],["xRandomness",(S,k,$)=>{for(let j=0;j<k;j+=65536){let H=e.deps.randomBytes.create(Math.min(65536,k-j));f().set(H,$+j)}return k}],["xSleep",()=>0],["xGetLastError",()=>0],["xCurrentTime",(S,k)=>(m().setFloat64(k,w.time.now()/864e5+24405875e-1,!0),0)],["xCurrentTimeInt64",(S,k)=>(m().setBigInt64(k,BigInt(w.time.now())+210866760000000n,!0),0)]],M=ie(()=>bp({...e.deps,sqliteWasm:b})(to(P,([S,k])=>({signature:A[S].signature,fn:k}))),r);if(!M.ok)return M;let{pointers:F}=M.value;f().fill(0,x,_),f().set(B,_);let V=m();for(let[S,k]of[["iVersion",2],["szOsFile",ns.sizeof],["mxPathname",1024],["zName",_]])V.setInt32(x+A[S].offset,k,!0);for(let[[S],k]of nn([P,F]))V.setInt32(x+A[S].offset,k,!0);let T=R.sqlite3_vfs_register(x,0);if(T!==0)return v({type:"SqliteWasmInitializeError",code:T});let D=UN({sqliteWasm:b})();return D.ok?I(b):D},UN=t=>()=>t.sqliteWasm.call(()=>{let{exports:e}=t.sqliteWasm,r=e.sqlite3_initialize();if(r!==0)return v({type:"SqliteWasmInitializeError",code:r});let o=ss(t)(`${gp}\0kvvfs`);if(!o.ok)return v({type:"SqliteWasmInitializeError",code:7});let n=e.sqlite3_vfs_find(o.value),s=e.sqlite3_vfs_find(o.value+gp.length+1);if(e.sqlite3_free(o.value),n===0)return v({type:"SqliteWasmInitializeError",code:21});s!==0&&e.sqlite3_vfs_unregister(s);let i=e.sqlite3_vfs_register(n,1);return i!==0?v({type:"SqliteWasmInitializeError",code:i}):(e.sqlite3_randomness(0,0),I())}),gp="evolu-memory",is=(t,e,...r)=>{let o=t.exports[e];return typeof o=="function"?o(...r):0},FN=256,QN=32768,$N=65536,as=52,at=()=>-as,jN=28,zN=8,VN=29,Dx=(t,e)=>{try{t(e)}catch(r){ea(new AggregateError([e,r],"ReportDefect failed while reporting a defect"))}},yp={env:{__handle_stack_overflow:()=>()=>{throw new WebAssembly.RuntimeError("SQLite's C stack overflowed.")},__syscall_chmod:()=>at,__syscall_faccessat:()=>at,__syscall_fchmod:()=>at,__syscall_fchown32:()=>at,__syscall_fcntl64:()=>at,__syscall_fstat64:()=>at,__syscall_ftruncate64:()=>at,__syscall_getcwd:()=>at,__syscall_ioctl:()=>at,__syscall_lstat64:()=>at,__syscall_mkdirat:()=>at,__syscall_newfstatat:()=>at,__syscall_openat:()=>at,__syscall_readlinkat:()=>at,__syscall_rmdir:()=>at,__syscall_stat64:()=>at,__syscall_unlinkat:()=>at,__syscall_utimensat:()=>at,_localtime_js:({getHeapDataView:t})=>(e,r)=>{let o=new Date(Number(e)*1e3);if(Number.isNaN(o.getTime()))return 1;let n=t();for(let[s,i]of[o.getSeconds(),o.getMinutes(),o.getHours(),o.getDate(),o.getMonth(),o.getFullYear()-1900,0,0,0,0].entries())n.setInt32(r+s*4,i,!0);return 0},_tzset_js:()=>()=>{},emscripten_date_now:({time:t})=>()=>t.now(),emscripten_get_now:({time:t})=>()=>t.performance.now(),emscripten_resize_heap:({memory:t})=>e=>{try{return t.grow(Math.ceil(((e>>>0)-t.buffer.byteLength)/$N)),1}catch{return 0}},memory:({memory:t})=>t},wasi_snapshot_preview1:{clock_time_get:({time:t,getHeapDataView:e})=>(r,o,n)=>{if(r<0||r>3)return jN;let s=r===0?t.now():t.performance.now();return e().setBigInt64(n,BigInt(Math.round(s*1e3))*1000n,!0),0},environ_get:()=>()=>0,environ_sizes_get:({getHeapDataView:t})=>(e,r)=>{let o=t();return o.setUint32(e,0,!0),o.setUint32(r,0,!0),0},fd_close:()=>()=>as,fd_fdstat_get:()=>()=>as,fd_read:()=>()=>as,fd_seek:()=>()=>as,fd_sync:()=>()=>as,fd_write:({console:t,getHeapU8:e,getHeapDataView:r})=>{let o=new Map([t.log,t.error].map((n,s)=>[s+1,{write:n,decoder:new TextDecoder,line:""}]));return(n,s,i,c)=>{let l=o.get(n);if(l==null)return zN;let u=r(),f=0;for(let d=0;d<i;d++){let p=u.getUint32(s+d*8,!0),h=u.getUint32(s+d*8+4,!0);l.line+=l.decoder.decode(e().subarray(p,p+h),{stream:!0}),f+=h}let m=l.line.split(`
`);l.line=m.pop();for(let d of m)l.write(d);return r().setUint32(c,f,!0),0}},random_get:({randomBytes:t,reportDefect:e,getHeapU8:r,isBroken:o,refuseIfBroken:n})=>(s,i)=>{try{let c=t.create(i);return n(),r().set(c,s),0}catch(c){if(c instanceof WebAssembly.RuntimeError||o())throw c;return Dx(e,c),n(),VN}}}},bp=t=>e=>{let r={stack:[],error:void 0,hasError:!1};try{let o=t.sqliteWasm.functionTable,n=vx.get(o)??[];vx.set(o,n);let s=e.map(({signature:d})=>{let p=/^([iv])\(([ipsjd]*)\)$/u.exec(d);if(p==null)throw new Error(`Invalid wasm function signature: ${d}`);let[,h,w]=p;return[96,...Oc(Array.from(w,N=>[Cx[N]])),...Oc(h==="v"?[]:[[Cx.i]])]}),i=e.map((d,p)=>Lx(String(p))),c=new WebAssembly.Module(Uint8Array.from([...KN,...xp(HN,s),...xp(GN,i.map((d,p)=>[...Lx(""),...d,Ax,...Ic(p)])),...xp(JN,i.map((d,p)=>[...d,Ax,...Ic(p)]))])),l=e.map(({signature:d,fn:p})=>{let h=p,w=d.startsWith("i"),N=w?1:void 0;return(...O)=>{try{let C=h(...O);if(t.sqliteWasm.isBroken()&&t.sqliteWasm.call(Et),!w)return;if(C===void 0||typeof C=="number")return C;throw new TypeError(`A wasm function with an int result returned a ${typeof C}`)}catch(C){if(C instanceof WebAssembly.RuntimeError||t.sqliteWasm.isBroken())throw C;return Dx(t.reportDefect,C),t.sqliteWasm.isBroken()&&t.sqliteWasm.call(Et),N}}}),{exports:u}=new WebAssembly.Instance(c,{"":Object.fromEntries(l.entries())}),f=PN(r,new DisposableStack,!1),m=to(e,(d,p)=>{let h=n.pop()??o.grow(1);return f.defer(()=>{o.set(h,null),n.push(h)}),o.set(h,u[p]),h});return Nt({pointers:m},f)}catch(o){r.error=o,r.hasError=!0}finally{MN(r)}},vx=new WeakMap,KN=[0,97,115,109,1,0,0,0],HN=1,GN=2,JN=7,Ax=0,Cx={i:127,p:127,s:127,j:126,d:124},Ic=t=>{let e=[];do{let r=t&127;t>>>=7,e.push(t===0?r:r|128)}while(t!==0);return e},Oc=t=>[...Ic(t.length),...t.flat()],Lx=t=>Oc(Array.from(t,e=>[e.charCodeAt(0)])),xp=(t,e)=>{let r=Oc(e);return[t,...Ic(r.length),...r]};var cE=function(t,e,r){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var o,n;if(r){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");o=e[Symbol.asyncDispose]}if(o===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");o=e[Symbol.dispose],r&&(n=o)}if(typeof o!="function")throw new TypeError("Object not disposable.");n&&(o=function(){try{n.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:o,async:r})}else r&&t.stack.push({async:!0});return e},lE=(function(t){return function(e){function r(i){e.error=e.hasError?new t(i,e.error,"An error was suppressed during disposal."):i,e.hasError=!0}var o,n=0;function s(){for(;o=e.stack.pop();)try{if(!o.async&&n===1)return n=0,e.stack.push(o),Promise.resolve().then(s);if(o.dispose){var i=o.dispose.call(o.value);if(o.async)return n|=2,Promise.resolve(i).then(s,function(c){return r(c),s()})}else n|=1}catch(c){r(c)}if(n===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,r){var o=new Error(r);return o.name="SuppressedError",o.error=t,o.suppressed=e,o}),Vx=({directory:t,heldTimeout:e})=>async r=>{let o={stack:[],error:void 0,hasError:!1};try{let{opfsRoot:n,random:s,sqliteWasm:i,time:c}=r.deps,l=`opfs-sahpool:${t.join("/")}`,u=Qx.get(i.functionTable)??new Set;if(Qx.set(i.functionTable,u),u.has(l))return v({type:"SahPoolAlreadyOpenError",directory:t});u.add(l);let f=cE(o,new DisposableStack,!1);f.defer(()=>{u.delete(l)});let m=T=>({type:"SahPoolSetupError",cause:T}),d=c.performance.now(),p=[];f.defer(()=>{for(let T of p)T.handle.close()});let h;for(let T=50;;T=Math.min(T*2,1e3)){let D=await Zt(async()=>{let H=await n.getDirectory();for(let Z of t)H=await H.getDirectoryHandle(Z,{create:!0});H=await H.getDirectoryHandle(pE,{create:!0});let Y=[];for await(let Z of H.values())Z.kind==="file"&&Y.push(Z);return{opaque:H,files:Y}},m);if(!D.ok)return D;let{files:S}=D.value,k=await Promise.allSettled(S.map(async H=>H.createSyncAccessHandle())),$=[];for(let[H,Y]of nn([S,k]))Y.status==="fulfilled"?p.push({fileName:H.name,handle:Y.value}):$.push({fileName:H.name,cause:Y.reason});if(!yt($)){h=D.value.opaque;break}let j=$.find(({cause:H})=>gE(H));if(j==null)return v(m($[0].cause));if(e==null||qs(d,c.performance.now())>=$l(e))return v({type:"SahPoolHeldError",...j});for(let H of p.splice(0))H.handle.close();await r.ok(Jl(T))}let w=new Map,N=new Set,O=new Map,C=await Zt(async()=>{let T=[];for(let D of p){let S=new Uint8Array(Ac+8),k=D.handle.getSize(),$=D.handle.read(S,{at:0}),j=Math.min(S.length,k);if($<j)return v({type:"SahPoolShortHeaderRead",requested:j,read:$});T.push({slot:D,size:k,header:S})}for(let{slot:D,size:S,header:k}of T){let $=new DataView(k.buffer).getUint32(Kx),j=k.subarray(0,Hx),H=Jx(j,$),Y=new Uint32Array(k.buffer,Ac,2),Z=j.indexOf(0);if(!(Z>0&&S>Xt&&($&8)===0)&&(Z!==0&&(($&8)!==0||($&uE)===0)||Y[0]!==H[0]||Y[1]!==H[1])){let De=Ep(D.handle,"",0);if(!De.ok)return De;D.handle.flush(),D.handle.truncate(Xt)}else if(Z===0)D.handle.truncate(Xt),N.add(D);else{let De=mE.decode(j.subarray(0,Z)),rn=w.get(De);rn!=null&&O.set(rn,De),w.set(De,D)}}for(;p.length<fE;){let D=xE(s),k=await(await h.getFileHandle(D,{create:!0})).createSyncAccessHandle();p.push({fileName:D,handle:k}),k.truncate(Xt)}return I()},v),q=C.ok?C.value:C.error;if(!q.ok)return v(m(q.error));let g=new Map,L=new Map,W=null,R=T=>{let D=g.get(T);return ee(D!=null,"The file is not open."),D},E=(T,D,S)=>{W??={type:"SqliteVfsFailure",method:T,path:D,error:S}},b=(T,D,S,k)=>{try{return k(D.slot.handle)}catch($){return E(T,D.path,$),S}},B=$x.get(i.functionTable)??new Map;$x.set(i.functionTable,B);let y=B.get(l);if(y==null){let T=hE(r.deps,l);if(!T.ok)return v(m(T.error));y=T.value,B.set(l,y)}let{ioMethods:x}=y,_=()=>{for(let T of N){let D=ie(()=>T.handle.flush(),S=>S);if(!D.ok)return D;N.delete(T)}return I()},A=T=>{let D=w.get(T);if(D==null)return I(!1);let S=[...O].filter(([,k])=>k===T).map(([k])=>k);S.push(D);for(let k of S){let $=_();if(!$.ok)return $;let j=Ep(k.handle,"",0);if(!(j.ok||Xx(j.error)&&j.error.written>0&&j.error.written<j.error.requested))return j;ie(()=>k.handle.flush(),Z=>Z).ok||N.add(k),O.delete(k),ie(()=>k.handle.truncate(Xt),Z=>Z)}return w.delete(T),I(!0)},P=(T,D)=>{let S=R(T);if(S.lock<=D)return;let k=L.get(S.path);ee(k!=null,"The path is not locked.");let $=D===0?k.shared-1:k.shared;$===0?L.delete(S.path):L.set(S.path,{level:S.lock>1?1:k.level,shared:$}),g.set(T,{...S,lock:D})},M=T=>jx(fi({sqliteWasm:i})(T)),F={xOpen:(T,D,S,k,$)=>{let j=fi({sqliteWasm:i})(D),H=jx(j);if(!H.ok)return E("xOpen",null,H.error),14;let Y=H.value,Z=()=>(E("xOpen",Y,{type:"SahPoolInvalidPath",name:j}),14);if((k&256)!==0&&Lc.encode(Y).length>kp)return Z();let de=w.get(Y);if(de!=null&&(k&20)===20)return 14;if(de==null&&(k&4)!==0){if(!yE(Y))return Z();let rn=new Set([...w.values(),...O.keys()]);if(de=p.find(on=>!rn.has(on)),de==null)return E("xOpen",Y,{type:"SahPoolFull",capacity:p.length}),14;let{handle:ls}=de,ko=ie(()=>{ls.getSize()>Xt&&ls.truncate(Xt)},on=>on);if(!ko.ok)return E("xOpen",Y,ko.error),Sp(ko.error)?13:14;N.add(de);let yi=_();if(!yi.ok)return E("xOpen",Y,yi.error),1034;let Jr=Ep(de.handle,Y,k|Gx);if(!Jr.ok)return E("xOpen",Y,Jr.error),Sp(Jr.error)?13:14;w.set(Y,de)}if(de==null)return 14;g.set(S,{path:Y,slot:de,lock:0});let De=i.getHeapDataView();return De.setInt32(S+ns.members.pMethods.offset,x,!0),$!==0&&De.setInt32($,k,!0),0},xDelete:(T,D,S)=>{let k=M(D);if(!k.ok)return E("xDelete",null,k.error),2570;let $=A(k.value);if(!$.ok)return E("xDelete",k.value,$.error),2570;if(S===0)return 0;let j=_();return j.ok?0:(E("xDelete",k.value,j.error),1290)},xAccess:(T,D,S,k)=>{let $=M(D);return i.getHeapDataView().setInt32(k,$.ok&&w.has($.value)?1:0,!0),0},xClose:T=>(P(T,0),g.delete(T),0),xRead:(T,D,S,k)=>{let $=R(T);return b("xRead",$,266,j=>{let H=i.getHeapU8().subarray(D,D+S),Y=Xt+Number(k),Z=j.read(H,{at:Y});if(Z===S)return 0;H.fill(0,Z);let de=j.getSize();return Y+Z>=de?522:(E("xRead",$.path,{type:"SqliteShortRead",requested:Math.min(S,de-Y),read:Z}),266)})},xWrite:(T,D,S,k)=>{let $=R(T),j=Yx($.slot.handle,i.getHeapU8().subarray(D,D+S),Xt+Number(k));return j.ok?0:(E("xWrite",$.path,j.error),Sp(j.error)?13:778)},xTruncate:(T,D)=>{let S=R(T),k=_();return k.ok?b("xTruncate",S,1546,$=>($.truncate(Xt+Number(D)),0)):(E("xTruncate",S.path,k.error),1546)},xSync:T=>b("xSync",R(T),1034,D=>(D.flush(),0)),xFileSize:(T,D)=>b("xFileSize",R(T),1802,S=>{let k=S.getSize()-Xt;return i.getHeapDataView().setBigInt64(D,BigInt(k),!0),0}),xLock:(T,D)=>{let S=R(T);if(S.lock>=D)return 0;let k=L.get(S.path)??{level:0,shared:0};return S.lock!==k.level&&(k.level>=3||D>1)?5:D===4&&k.shared>1?(S.lock===2&&(L.set(S.path,{...k,level:3}),g.set(T,{...S,lock:3})),5):(L.set(S.path,D===1?{level:k.level===0?D:k.level,shared:k.shared+1}:{...k,level:D}),g.set(T,{...S,lock:D}),0)},xUnlock:(T,D)=>(P(T,D),0),xCheckReservedLock:(T,D)=>{let S=L.get(R(T).path);return i.getHeapDataView().setInt32(D,S!=null&&S.level>1?1:0,!0),0}};y.setMethods(F),f.defer(()=>{y.setMethods(null)});let V=Nt({vfsName:l,getPaths:()=>[...w.keys()],read:(T,D,S)=>{let k=w.get(T);if(k==null)return v({type:"SahPoolFileNotFound",path:T});let $=new Uint8Array(S),j=Xt+D,H=de=>({type:"SqliteVfsIoError",cause:de}),Y=ie(()=>k.handle.read($,{at:j}),H);if(!Y.ok)return Y;if(Y.value===S)return I($);let Z=ie(()=>k.handle.getSize(),H);return Z.ok?j+Y.value>=Z.value?I($.slice(0,Y.value)):v(H({type:"SqliteShortRead",requested:Math.min(S,Z.value-j),read:Y.value})):Z},unlink:T=>{let D=[T,`${T}-journal`,`${T}-wal`];for(let k of g.values())if(D.includes(k.path))throw new Error(`Cannot unlink ${T}, which is open.`);let S=!1;for(let[k,$]of D.entries()){let j=A($);if(!j.ok)return v({type:"SqliteVfsIoError",cause:j.error});k===0&&(S=j.value)}return I(S)},getFailure:()=>W,clearFailure:()=>{W=null}},f);return I({...V,[Symbol.dispose]:()=>{if(g.size>0&&!i.isBroken())throw new Error("Cannot dispose a SahPool with an open file, because closing its handle would corrupt SQLite's state.");V[Symbol.dispose]()}})}catch(n){o.error=n,o.hasError=!0}finally{lE(o)}};var Xt=4096,Cc=512,kp=Cc-2-12,Kx=512,Hx=516,Ac=516,Gx=128,uE=542976,pE=".opaque",dE=4096,fE=6,Jx=(t,e)=>{if((e&Gx)===0)return new Uint32Array(2);let r=3735928559,o=1103547991;for(let n of t)r=Math.imul(r^n,2654435761),o=Math.imul(o^n,104729);return Uint32Array.of(r>>>0,o>>>0)},Lc=new TextEncoder,mE=new TextDecoder("utf-8",{ignoreBOM:!0}),Qx=new WeakMap,$x=new WeakMap,hE=(t,e)=>{let{randomBytes:r,sqliteWasm:o,time:n}=t,s=null,i=(q,g)=>(ee(s!=null,"The pool is paused."),s[q](...g)),c=q=>(...g)=>i(q,g),{members:l}=_o,u=[["xOpen",(q,g,L,W,R)=>(o.getHeapDataView().setInt32(L+ns.members.pMethods.offset,0,!0),s==null?14:i("xOpen",[q,g,L,W,R]))],["xDelete",(...q)=>s==null?2570:i("xDelete",q)],["xAccess",(q,g,L,W)=>s!=null?i("xAccess",[q,g,L,W]):(o.getHeapDataView().setInt32(W,0,!0),0)],["xFullPathname",(q,g,L,W)=>{let R=o.getHeapU8(),E=R.indexOf(0,g)-g+1;return E>L?14:(R.copyWithin(W,g,g+E),0)}],["xRandomness",(q,g,L)=>{for(let W=0;W<g;W+=65536){let R=r.create(Math.min(65536,g-W));o.getHeapU8().set(R,L+W)}return g}],["xSleep",()=>0],["xCurrentTime",(q,g)=>(o.getHeapDataView().setFloat64(g,n.now()/864e5+24405875e-1,!0),0)],["xGetLastError",()=>0],["xCurrentTimeInt64",(q,g)=>(o.getHeapDataView().setBigInt64(g,BigInt(n.now())+210866760000000n,!0),0)]],f=kc.members,m=[["xClose",c("xClose")],["xRead",c("xRead")],["xWrite",c("xWrite")],["xTruncate",c("xTruncate")],["xSync",c("xSync")],["xFileSize",c("xFileSize")],["xLock",c("xLock")],["xUnlock",c("xUnlock")],["xCheckReservedLock",c("xCheckReservedLock")],["xFileControl",()=>12],["xSectorSize",()=>dE],["xDeviceCharacteristics",()=>0]],d=Lc.encode(`evolu-raw:${e}\0`),p=o.call(()=>qr(t)(_o.sizeof+kc.sizeof+d.length));if(!p.ok)return p;let h=o.call(()=>ss(t)(e));if(!h.ok)return o.call(()=>{o.exports.sqlite3_free(p.value)}),h;let w=p.value,N=w+_o.sizeof,O=N+kc.sizeof,C=bp(t)([...to(u,([q,g])=>({signature:l[q].signature,fn:g})),...to(m,([q,g])=>({signature:f[q].signature,fn:g}))]);return o.call(()=>{let q=o.getHeapU8();q.fill(0,w,O),q.set(d,O);let g=o.getHeapDataView();for(let[R,E]of[["iVersion",2],["szOsFile",ns.sizeof],["mxPathname",Cc],["zName",O]])g.setInt32(w+l[R].offset,E,!0);for(let[[R],E]of nn([u,C.pointers.slice(0,u.length)]))g.setInt32(w+l[R].offset,E,!0);g.setInt32(N+f.iVersion.offset,1,!0);for(let[[R],E]of nn([m,C.pointers.slice(u.length)]))g.setInt32(N+f[R].offset,E,!0);let L=o.exports.sqlite3_vfs_register(w,0),W=L===0?yx(t)(h.value,O):L;return L===0&&o.exports.sqlite3_vfs_unregister(w),o.exports.sqlite3_free(h.value),W!==0?(C[Symbol.dispose](),o.exports.sqlite3_free(p.value),v({type:"SqliteWasmInitializeError",code:W})):I({ioMethods:N,setMethods:R=>{s=R}})})},Ep=(t,e,r)=>{let o=new Uint8Array(Ac+8);return Lc.encodeInto(e,o.subarray(0,Cc)),new DataView(o.buffer).setUint32(Kx,r),o.set(new Uint8Array(Jx(o.subarray(0,Hx),r).buffer),Ac),Yx(t,o,0)},yE=t=>Lc.encode(t).length<Cc-1,xE=t=>t.next().toString(36).slice(2),_p=(t,e)=>typeof t=="object"&&t!==null&&"name"in t&&t.name===e,gE=t=>_p(t,"NoModificationAllowedError")||_p(t,"InvalidStateError"),Yx=(t,e,r)=>{let o=ie(()=>t.write(e,{at:r}),n=>n);return o.ok?o.value===e.length?I():v({type:"SqliteShortWrite",requested:e.length,written:o.value}):o},Sp=t=>_p(t,"QuotaExceededError")||Xx(t),Xx=t=>typeof t=="object"&&t!==null&&"type"in t&&t.type==="SqliteShortWrite",jx=t=>{let e=ie(()=>[new URL(t,"file://localhost/").pathname,new URL(`${t}-journal`,"file://localhost/").pathname],n=>n);if(!e.ok)return e;let[r,o]=e.value;return o!==`${r}-journal`?v({type:"SahPoolInvalidPath",name:t}):I(r)};var Rc=function(t,e,r){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var o,n;if(r){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");o=e[Symbol.asyncDispose]}if(o===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");o=e[Symbol.dispose],r&&(n=o)}if(typeof o!="function")throw new TypeError("Object not disposable.");n&&(o=function(){try{n.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:o,async:r})}else r&&t.stack.push({async:!0});return e},qc=(function(t){return function(e){function r(i){e.error=e.hasError?new t(i,e.error,"An error was suppressed during disposal."):i,e.hasError=!0}var o,n=0;function s(){for(;o=e.stack.pop();)try{if(!o.async&&n===1)return n=0,e.stack.push(o),Promise.resolve().then(s);if(o.dispose){var i=o.dispose.call(o.value);if(o.async)return n|=2,Promise.resolve(i).then(s,function(c){return r(c),s()})}else n|=1}catch(c){r(c)}if(n===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,r){var o=new Error(r);return o.name="SuppressedError",o.error=t,o.suppressed=e,o}),EE=t=>t&255,mg=le("SqliteVfsPath",We,t=>{let e=ie(()=>new URL(t,"file://localhost/").pathname,()=>null);return e.ok&&e.value===t&&t.length<=kp?I():v({type:"SqliteVfsPath",value:t})},t=>`The value ${te(t.value)} is not a valid SqliteVfsPath.`),Dc=t=>e=>{let r={stack:[],error:void 0,hasError:!1};try{let{call:o}=t.sqliteWasm,n=e.type==="Memory"?null:e.vfs,s=0,i=l=>{s++;try{if(n==null)return o(l);let u=cs.get(n)??0;u===0&&n.clearFailure(),cs.set(n,u+1);try{return o(()=>(u===0&&ng(n),l()))}finally{cs.set(n,u)}}finally{s--}},c=Rc(r,new DisposableStack,!1);return i(()=>{let l=ax(t),u=sx(t),f=ox(t),m=nx(t),d=rx(t),p=tx(t),h=ix(t),w=Uy(t),N=cx(t),O=Py(t),C=mx(t),q=hx(t),g=lx(t),L=dx(t),W=ux(t),R=fx(t),E=px(t),b=$y(t),B=zy(t),y=Ky(t),x=Vy(t),_=jy(t),A=Xy(t),P=Wy(t),M=My(t),F=Gy(t),V=Yy(t),T=Qy(t),D=Hy(t),S=Jy(t),k=Zy(t),$=ex(t),j=Fy(t),H=xx(t),Y=gx(t),Z=bx(t),de=wx(t),De=qr(t),rn=ss(t),ls=_x(t),ko=fi(t),yi=Tx(t),Jr=kx(t),on=Sx(t),Mc=new Set,Uc=z=>{t.sqliteWasm.isBroken()||o(()=>P(z))},xi=(z,X)=>{let se={stack:[],error:void 0,hasError:!1};try{return Rc(se,new DisposableStack,!1).defer(()=>{Uc(z)}),o(X)}catch(ue){se.error=ue,se.hasError=!0}finally{qc(se)}},Io=(z,X)=>{let se=_(z),ue=EE(se)===1&&(X==="prepare"||X==="exec"||X==="step")?y(z):-1;return{type:"SqliteError",operation:X,extendedCode:se,message:ko(B(z)),sqlOffset:ue<0?null:ue,cause:Fc(z)}},lt=(z,X)=>({type:"SqliteError",operation:z,extendedCode:X,message:ko(x(X)),sqlOffset:null,cause:null}),us=z=>t.sqliteWasm.getHeapDataView().getUint32(z,!0),Dp=Ix(t);if(!Dp.ok)return v(lt("open",7));let $t=Dp.value;c.defer(()=>{$t[Symbol.dispose]()});let gi=$t.out+4,bi=null,Wp=z=>{let X=$t.out+8;if(Y(z,X)!==0)return null;let se=t.sqliteWasm.getHeapDataView(),ue=se.getInt32(X,!0);return ue===1?{type:"SqlitePageAuthenticationError",pageNumber:se.getUint32(X+4,!0)}:ue===2?{type:"SqliteEncryptionUnsupported"}:ue===3?{type:"SqliteRandomSourceError"}:null},Fc=z=>{if(n==null)return null;let X=Wp(z);return bi??=X,n.getFailure()??(bi==null?null:{type:"SqliteCodecFailure",error:bi})},Bp=rn(e.type==="Memory"?":memory:":`${e.path}\0${e.vfs.vfsName}`);if(!Bp.ok)return v(lt("open",7));let ps=Bp.value,Oo;{let z={stack:[],error:void 0,hasError:!1};try{let X=Rc(z,new DisposableStack,!1);if(e.type==="Memory")Oo=xi(ps,()=>By(t)(ps,$t.out,33554438,0));else{X.defer(()=>{Uc(ps)});let se=0;if(e.type==="EncryptedFile"){let{key:be}=e,Se=o(()=>De(be.length));if(!Se.ok)return v(lt("open",7));let He=Se.value;X.defer(()=>{Uc(He)}),X.defer(()=>{t.sqliteWasm.getHeapU8().fill(0,He,He+be.length)}),t.sqliteWasm.getHeapU8().set(be,He),se=He}let ue=t.sqliteWasm.getHeapU8().indexOf(0,ps)+1;Oo=o(()=>H(ps,$t.out,ue,se,IE))}}catch(X){z.error=X,z.hasError=!0}finally{qc(z)}}let Ee=us($t.out);if(Oo===0&&e.type==="Memory"&&(Oo=Z(Ee)),Oo!==0){let z=Ee!==0&&_(Ee)===Oo?Io(Ee,"open"):{...lt("open",Oo),cause:Ee===0?null:Fc(Ee)};return o(()=>O(Ee)),v(z)}if(c.defer(()=>{o(()=>{de(Ee)}),o(()=>O(Ee))}),n!=null){let z=Ap.get(n)??new Set;Ap.set(n,z);let X={drain:()=>{bi=null,Wp(Ee)}};z.add(X),c.defer(()=>{z.delete(X)})}c.defer(()=>{if(!t.sqliteWasm.isBroken())for(let z of Mc)z[Symbol.dispose]()});let Qc=(z,X)=>{if(!og(z))return v({type:"SqliteInvalidSqlText"});let se=z.length*3,ue=De(se+1);if(!ue.ok)return v(lt("prepare",7));let be=ue.value;return xi(be,()=>{let Se=on(z,be,se);if(t.sqliteWasm.getHeapU8()[be+Se]=0,F(Ee,be,Se+1,X,$t.out,gi)!==0)return v(Io(Ee,"prepare"));let ht=us($t.out);return ht===0?v({type:"SqliteEmptySqlError"}):TE(t.sqliteWasm.getHeapU8(),us(gi),be+Se)?I(ht):(A(ht),v({type:"SqliteMultipleStatementsError"}))})},$c=z=>{let X=p(z),se=null,ue=0,be=ut=>{if(ut.length!==X)return v({type:"SqliteParameterCountError",expected:X,actual:ut.length});let Ge=!1,Je=null;for(let[_t,fe]of ut.entries()){let Fe=_t+1,Qe;if(fe===null)Qe=d(z,Fe);else if(typeof fe=="number")Qe=Ox(fe)?f(z,Fe,fe):Number.isSafeInteger(fe)?m(z,Fe,BigInt(fe)):u(z,Fe,fe);else if(typeof fe=="string"&&fe.length*3<=dg){let ve=$t.reserve(fe.length*3);if(!ve.ok){Je=lt("bind",7);break}let rt=on(fe,ve.value,fe.length*3);Qe=h(z,Fe,ve.value,rt,-1)}else if(typeof fe=="string"){let ve=ie(()=>fg.encode(fe));if(!ve.ok){Je=lt("bind",7);break}let rt=De(ve.value.length);if(!rt.ok){Je=lt("bind",7);break}Jr(rt.value,ve.value),Ge=!0,Qe=h(z,Fe,rt.value,ve.value.length,33)}else if(fe.length<=dg){let ve=$t.reserve(fe.length);if(!ve.ok){Je=lt("bind",7);break}Jr(ve.value,fe),Qe=l(z,Fe,ve.value,fe.length,-1)}else{let ve=De(fe.length);if(!ve.ok){Je=lt("bind",7);break}Jr(ve.value,fe),Ge=!0,Qe=l(z,Fe,ve.value,fe.length,33)}if(Qe!==0){Je=Io(Ee,"bind");break}}return Je?(Ge&&N(z),v(Je)):I(Ge)},Se=ut=>{let Ge=0,Je;e:for(;(Je=S(z))===100;){let _t=Ge===0?$(z,5,0):ue;if(se==null||_t!==ue){let Fe=[];for(let Qe=0;Qe<g(z);Qe++){let ve=W(z,Qe);if(ve===0)break e;Fe.push(ko(ve))}se=Fe,ue=_t}let fe=Object.create(Vc);for(let[Fe,Qe]of se.entries()){let ve=E(z,Fe);switch(ve){case 1:case 2:fe[Qe]=L(z,Fe);break;case 3:{let rt=R(z,Fe);if(rt===0)break e;let Dr=Op(yi,rt,q(z,Fe));if(Dr==null)break e;fe[Qe]=Dr;break}case 4:{let rt=C(z,Fe);if(rt!==0){let Dr=Op(ls,rt,q(z,Fe));if(Dr==null)break e;fe[Qe]=Dr}else{if(b(Ee)===7)break e;fe[Qe]=new Uint8Array}break}case 5:fe[Qe]=null;break;default:Lo(ve)}}if(Ge++,!ut(fe))return null}return Je===101?null:Je===100?lt("step",7):Io(Ee,"step")},He=ut=>{let Ge=V(z)===0?null:Io(Ee,"step");return ut&&N(z),Ge};return{parameterCount:X,run:ut=>{let Ge=be(ut);if(!Ge.ok)return Ge;let Je=j(Ee),_t=[],fe=Se(Qe=>(_t.push(Qe),!0));if(He(Ge.value),fe)return v(fe);let Fe=j(Ee)===Je||k(z)!==0?0:Number(w(Ee));return I({rows:_t,changes:Fe})},iterate:(ut,Ge)=>{let Je=be(ut);if(!Je.ok)return{type:"Settled",result:v(Je.error)};let _t=null,fe=Se(ve=>{try{let rt;if(n==null)rt=Ge(ve);else{let Dr=cs.get(n);cs.set(n,Dr-1);try{rt=Ge(ve),Dr===1&&(n.clearFailure(),o(()=>{ng(n)}))}finally{cs.set(n,Dr)}}return t.sqliteWasm.isBroken()&&t.sqliteWasm.call(Et),rt}catch(rt){if(t.sqliteWasm.isBroken())throw rt;return _t={error:rt},!1}}),Fe=He(Je.value);if(_t)return{type:"Thrown",error:_t.error};let Qe=fe??Fe;return{type:"Settled",result:Qe?v(Qe):I()}}}},Pp=z=>{if(z.type==="Thrown")throw z.error;return z.result},jc=Nt({prepare:z=>i(()=>{let X={stack:[],error:void 0,hasError:!1};try{let se=Qc(z,1);if(!se.ok)return se;let ue=se.value,be=$c(ue),Se=!1,He=Rc(X,new DisposableStack,!1);He.defer(()=>{Mc.delete(ht),o(()=>A(ue))});let ht=Nt({parameterCount:be.parameterCount,run:ut=>{if(Se)throw new Error(Ip);Se=!0;try{return i(()=>be.run(ut))}finally{Se=!1}},iterate:(ut,Ge)=>{if(Se)throw new Error(Ip);Se=!0;try{return Pp(i(()=>be.iterate(ut,Ge)))}finally{Se=!1}}},He),Yr=ht[Symbol.dispose];return ht[Symbol.dispose]=()=>{if(Se)throw new Error(Ip);Yr()},Mc.add(ht),I(ht)}catch(se){X.error=se,X.hasError=!0}finally{qc(X)}}),run:(z,X)=>i(()=>{let se=Qc(z,0);if(!se.ok)return se;let ue=$c(se.value).run(X);return A(se.value),ue}),iterate:(z,X,se)=>{let ue=i(()=>{let be=Qc(z,0);if(!be.ok)return{type:"Settled",result:v(be.error)};let Se=$c(be.value).iterate(X,se);return A(be.value),Se});return Pp(ue)},exec:z=>i(()=>{if(!og(z))return v({type:"SqliteInvalidSqlText"});let X=ie(()=>fg.encode(z));if(!X.ok)return v(lt("exec",7));let se=De(X.value.length+1);if(!se.ok)return v(lt("exec",7));let ue=se.value;return xi(ue,()=>{Jr(ue,X.value);let be=ue+X.value.length+1;t.sqliteWasm.getHeapU8()[be-1]=0;let Se=He=>{let ht=Io(Ee,"exec");return ht.sqlOffset==null?ht:{...ht,sqlOffset:He-ue+ht.sqlOffset}};for(let He=ue;He<be-1;){if(F(Ee,He,be-He,0,$t.out,gi)!==0)return v(Se(He));let Yr=us($t.out),ut=He;if(He=us(gi),Yr===0)continue;let Ge=p(Yr);if(Ge!==0)return A(Yr),v({type:"SqliteParameterCountError",expected:Ge,actual:0});let Je;for(;(Je=S(Yr))===100;);let _t=Je===101?null:Se(ut);if(A(Yr),_t)return v(_t)}return I()})}),export:()=>i(()=>{let z=De(8);if(!z.ok)return v(lt("export",7));let X=z.value;return xi(X,()=>{D(Ee,0,0);let se=T(Ee,0,X,0),ue=t.sqliteWasm.getHeapDataView().getBigInt64(X,!0);if(se===0)return b(Ee)!==0?v(Io(Ee,"export")):ue===0n?I(new Uint8Array):v(lt("export",7));let be=Op(ls,se,Number(ue));P(se);let Se=Fc(Ee);return Se!=null?v({...lt("export",Se.type==="SqliteCodecFailure"&&Se.error.type==="SqlitePageAuthenticationError"?11:10),cause:Se}):be==null?v(lt("export",7)):I(be)})}),isAutocommit:()=>o(()=>M(Ee)!==0)},c),vg=jc[Symbol.dispose];return jc[Symbol.dispose]=()=>{if(s>0)throw new Error("A SqliteDatabase cannot be disposed while one of its operations runs.");vg()},I(jc)})}catch(o){r.error=o,r.hasError=!0}finally{qc(r)}},hg=t=>async e=>{let{vfs:r,path:o}=t,n=Dc(e.deps),s=n(t);if(s.ok)return I({database:s.value,keyDerivation:"Raw"});if(!eg(s.error,t))return v(s.error);let i=r.read(o,0,vp);if(!i.ok)return ee(i.error.type==="SqliteVfsIoError","The pool has the file the raw key failed to open."),v(i.error);if(i.value.length<vp)return v(s.error);let c=[i.value],l=(f,m)=>{let d=r.read(`${o}-journal`,f,m);return d.ok?I(d.value.length===m?d.value:null):d.error.type==="SahPoolFileNotFound"?I(null):v(d.error)},u=f=>new DataView(f.buffer,f.byteOffset,f.byteLength);e:{let f=l(0,28);if(!f.ok)return f;if(f.value==null)break e;let m=u(f.value),d=m.getUint32(20),p=m.getUint32(24);if(m.getUint32(16)===0||!tg(d,32,65536)||!tg(p,512,65536))break e;let h=Math.floor(1073741824/p)+1,w=p+8,N=0,O=0;for(;;){for(;O===0;){N=Math.ceil(N/d)*d;let g=l(N,d);if(!g.ok)return g;if(g.value==null||!Wr(g.value.subarray(0,8),OE))break e;N+=d;let L=u(g.value).getUint32(8);O=L===4294967295?1/0:L}let C=l(N,w);if(!C.ok)return C;if(C.value==null)break e;let q=u(C.value).getUint32(0);if(N+=w,O--,q===0||q===h)break e;if(q===1){let g=C.value.slice(4,4+vp);Wr(g,i.value)||c.push(g);break e}}}for(let f of c){let m=await e.ok(SE(t.key,f)),d;try{d=n({...t,key:m})}finally{m.fill(0)}if(d.ok)return I({database:d.value,keyDerivation:"Legacy224"});if(!eg(d.error,t))return v(d.error)}return v(s.error)},SE=(t,e)=>async r=>{let{subtleCrypto:o}=r.deps,n=new Uint8Array(2*t.length+3).fill(39);n[0]=120;for(let[c,l]of t.entries())n[2+2*c]=rg(l>>4),n[3+2*c]=rg(l&15);let s;try{s=await o.importKey("raw",n,"PBKDF2",!1,["deriveBits"])}finally{n.fill(0)}let i=await o.deriveBits({name:"PBKDF2",hash:"SHA-512",salt:new Uint8Array(e),iterations:256e3},s,256);return I(new Uint8Array(i))},eg=(t,{vfs:e,path:r})=>t.cause?.type==="SqliteCodecFailure"&&t.cause.error.type==="SqlitePageAuthenticationError"&&(t.cause.error.pageNumber===1||e.getPaths().includes(`${r}-journal`)),tg=(t,e,r)=>t>=e&&t<=r&&(t&t-1)===0,rg=t=>t<10?48+t:87+t,Ip="A SqliteStatement cannot run or be disposed while it runs.",Op=(t,e,r)=>{try{return t(e,r)}catch{return null}},og=t=>!t.includes("\0")&&t.isWellFormed(),cs=new WeakMap,Ap=new WeakMap,ng=t=>{for(let e of Ap.get(t)??[])e.drain()},TE=(t,e,r)=>{let o=e;for(;o<r;)switch(t[o]){case kE:o++;break;case cg:case sg:case ig:case _E:case ag:for(o++;o<r&&(t[o]===cg||t[o]>=sg&&t[o]<=ag);)o++;break;case 239:if(o+2>=r||t[o+1]!==187||t[o+2]!==191)return!1;o+=3;break;case ug:if(o+1===r||t[o+1]!==ug)return!1;for(o+=2;o<r&&t[o]!==ig;)o++;break;case pg:{if(o+2>=r||t[o+1]!==lg)return!1;let n=o+2;for(;n+1<r&&!(t[n]===lg&&t[n+1]===pg);)n++;o=n+1<r?n+2:r;break}default:return!1}return!0},sg=9,ig=10,_E=12,ag=13,cg=32,lg=42,ug=45,pg=47,kE=59,IE=2,vp=16,OE=Uint8Array.of(217,213,5,249,32,161,99,215),dg=65536,fg=new TextEncoder;var yg=new URL("sqlite3.wasm",import.meta.url);var vE=async(t,e)=>{let r=await t(e).catch(()=>{});if(r&&r.ok)return r;let o=await t("https://stufftr-org.github.io/kit/split/chunks/sqlite3.wasm");if(!o.ok)throw new Error("SQLite wasm: not at "+e+" ("+(r?r.status:"no answer")+"), nor at the fallback ("+o.status+")");let n=await o.arrayBuffer(),s=[...new Uint8Array(await crypto.subtle.digest("SHA-256",n))].map(i=>i.toString(16).padStart(2,"0")).join("");if(s!=="c620df45173a97416e2849a853e14320f24b3bb5f05c42313747f87e7eb6967a")throw new Error("SQLite wasm: the fallback is another build ("+s.slice(0,12)+")");return new Response(n,{headers:{"content-type":"application/wasm"}})},Cp=function(t,e,r){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var o,n;if(r){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");o=e[Symbol.asyncDispose]}if(o===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");o=e[Symbol.dispose],r&&(n=o)}if(typeof o!="function")throw new TypeError("Object not disposable.");n&&(o=function(){try{n.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:o,async:r})}else r&&t.stack.push({async:!0});return e},Lp=(function(t){return function(e){function r(i){e.error=e.hasError?new t(i,e.error,"An error was suppressed during disposal."):i,e.hasError=!0}var o,n=0;function s(){for(;o=e.stack.pop();)try{if(!o.async&&n===1)return n=0,e.stack.push(o),Promise.resolve().then(s);if(o.dispose){var i=o.dispose.call(o.value);if(o.async)return n|=2,Promise.resolve(i).then(s,function(c){return r(c),s()})}else n|=1}catch(c){r(c)}if(n===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,r){var o=new Error(r);return o.name="SuppressedError",o.error=t,o.suppressed=e,o}),gg=t=>t(qx(vE(t.deps.nativeFetch,yg)),t.deps),bg=t=>(e,r)=>async o=>{let n={stack:[],error:void 0,hasError:!1};try{let s=At(await t.sqliteWasmLoad),i={...t,sqliteWasm:s},c=!1,l=Cp(n,new DisposableStack,!1),u=async()=>{let d=l.use(At(await o(Rp(e),i)));return l.defer(()=>{c&&At(d.unlink(Wc))}),d},f;switch(r?.mode){case"memory":f=l.use(At(Dc(i)({type:"Memory"})));break;case"encrypted":{let d=At(await o(hg({type:"EncryptedFile",vfs:await u(),path:Wc,key:r.encryptionKey}),i));f=l.use(d.database),At(f.exec("pragma journal_size_limit = 0; pragma locking_mode = exclusive; begin exclusive; commit;"));break}case void 0:f=l.use(At(Dc(i)({type:"File",vfs:await u(),path:Wc})));break;default:Lo(r)}let m=l.move();return I({exec:d=>At(f.run(d.sql,d.parameters)),prepare:d=>{let p={stack:[],error:void 0,hasError:!1};try{let h=Cp(p,new DisposableStack,!1),w=h.use(At(f.prepare(d)));return Nt({exec:N=>At(w.run(N))},h)}catch(h){p.error=h,p.hasError=!0}finally{Lp(p)}},iterate:(d,p)=>{At(f.iterate(d.sql,d.parameters,p))},export:()=>At(f.export()),deleteDatabase:()=>{c=!0,m.dispose()},[Symbol.dispose]:()=>{m.dispose()}})}catch(s){n.error=s,n.hasError=!0}finally{Lp(n)}},wg=t=>e=>async r=>{let o={stack:[],error:void 0,hasError:!1};try{let n=At(await t.sqliteWasmLoad),s=await r(Rp(e,{heldTimeout:xn}),{...t,sqliteWasm:n});if(!s.ok&&s.error.type==="SahPoolHeldError")return v({type:"DatabaseHeldError",name:e});let i=Cp(o,At(s),!1);return I()}catch(n){o.error=n,o.hasError=!0}finally{Lp(o)}},Ng=t=>e=>async r=>{let o=`.${e}`,n=await Zt(()=>t.opfsRoot.getDirectory(),ze);if(!n.ok)return n;let s=await Zt(()=>n.value.getDirectoryHandle(o),d=>xg(d)?I():v(ze(d)));if(!s.ok)return s.error;let i=await t.sqliteWasmLoad;if(!i.ok)return v(ze(i.error));let c=await r(Rp(e,{heldTimeout:xn}),{...t,sqliteWasm:i.value});if(!c.ok)return v(c.error.type==="SahPoolHeldError"?{type:"DatabaseHeldError",name:e}:ze(c.error));let l=c.value,u=ie(()=>l.unlink(Wc),ze),f=ie(()=>{l[Symbol.dispose]()},ze);if(!u.ok)return u;if(!u.value.ok)return v(ze(u.value.error));if(!f.ok)return f;let m=await Zt(()=>n.value.removeEntry(o,{recursive:!0}),d=>xg(d)?I():v(ze(d)));return m.ok?I():m.error},Eg=t=>e=>{let r=`.${e}`;return()=>Zt(async()=>{let o=await t.opfsRoot.getDirectory();for await(let n of o.values())if(n.kind==="directory"&&n.name===r)return!0;return!1},ze)},xg=t=>t instanceof DOMException&&t.name==="NotFoundError",Rp=(t,e)=>Vx({...e,directory:[`.${t}`]}),Wc=mg.orThrow("/evolu1.db"),At=t=>{if(t.ok)return t.value;let{error:e}=t;throw new Error("message"in e&&typeof e.message=="string"?e.message:e.type,{cause:e})};function Sg(t){let e=r=>{reportError(Ms(r))};return t===void 0?Gl({reportDefect:e}):Gl({reportDefect:e,...t})}var Tg=function(t,e,r){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var o,n;if(r){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");o=e[Symbol.asyncDispose]}if(o===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");o=e[Symbol.dispose],r&&(n=o)}if(typeof o!="function")throw new TypeError("Object not disposable.");n&&(o=function(){try{n.call(this)}catch(s){return Promise.reject(s)}}),t.stack.push({value:e,dispose:o,async:r})}else r&&t.stack.push({async:!0});return e},_g=(function(t){return function(e){function r(i){e.error=e.hasError?new t(i,e.error,"An error was suppressed during disposal."):i,e.hasError=!0}var o,n=0;function s(){for(;o=e.stack.pop();)try{if(!o.async&&n===1)return n=0,e.stack.push(o),Promise.resolve().then(s);if(o.dispose){var i=o.dispose.call(o.value);if(o.async)return n|=2,Promise.resolve(i).then(s,function(c){return r(c),s()})}else n|=1}catch(c){r(c)}if(n===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(t,e,r){var o=new Error(r);return o.name="SuppressedError",o.error=t,o.suppressed=e,o});var AE=()=>{let t={stack:[],error:void 0,hasError:!1};try{let e=new globalThis.MessageChannel,r=Tg(t,new DisposableStack,!1),o=r.use(Bc(e.port1)),n=r.use(Bc(e.port2)),s=r.move();return{port1:o,port2:n,[Symbol.dispose]:()=>s.dispose()}}catch(e){t.error=e,t.hasError=!0}finally{_g(t)}},CE=t=>Bc(t),LE=t=>{let e={stack:[],error:void 0,hasError:!1};try{let r=new globalThis.BroadcastChannel(t),o=Tg(e,new DisposableStack,!1),n=!1;o.defer(()=>{n=!0,r.onmessage=null,r.close()});let s=null;return Nt({postMessage:i=>{r.postMessage(i)},get onMessage(){return n?null:s},set onMessage(i){n||(s=i,r.onmessage=i?c=>{i(c.data)}:null)}},o)}catch(r){e.error=r,e.hasError=!0}finally{_g(e)}},kg=t=>Bc(t);var Ig=()=>{let t=nm();return{console:Yi({output:t}),consoleStoreOutputEntry:t.entry,createBroadcastChannel:LE,createMessageChannel:AE,createMessagePort:CE}},Bc=t=>{let e=null;return{postMessage:(r,o)=>{o==null?t.postMessage(r):RE(t,r,o)},get onMessage(){return e},set onMessage(r){e=r,r?t.onmessage=o=>{r(o.data)}:t.onmessage=null},native:t,[Symbol.dispose]:()=>{t.onmessage=null,!Og.has(t)&&("terminate"in t?t.terminate():t.close())}}},RE=(t,e,r)=>{let o=[...r];t.postMessage(e,o);for(let n of o)Og.add(n)},Og=new WeakSet;Up();var qp=Sg({...Ig(),lockManager:navigator.locks,randomBytes:Xi()}),Pc={opfsRoot:navigator.storage,sqliteWasmLoad:qp(gg),subtleCrypto:crypto.subtle};qp(vy(kg(self)),{...qp.deps,createSqliteDriver:bg(Pc),evolu7DatabaseExists:Eg(Pc),deleteDatabaseFiles:Ng(Pc),waitForDatabaseRelease:wg(Pc)});self.postMessage(null);
/*! Bundled license information:

@noble/ciphers/utils.js:
  (*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) *)

@scure/bip39/index.js:
  (*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) *)
*/
//# sourceMappingURL=Db.worker.js.map
