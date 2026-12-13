import{a as n,b as c,c as _}from"./chunk-VIQ7L2FZ.js";import{e as o,f as $,g as m}from"./chunk-RAW67ZOH.js";var{I:y}=m,d=e=>e;var T=e=>e.strings===void 0,u=()=>document.createComment(""),E=(e,i,t)=>{let s=e._$AA.parentNode,a=i===void 0?e._$AB:i._$AA;if(t===void 0){let l=s.insertBefore(u(),a),p=s.insertBefore(u(),a);t=new y(l,p,e,e.options)}else{let l=t._$AB.nextSibling,p=t._$AM,A=p!==e;if(A){let r;t._$AQ?.(e),t._$AM=e,t._$AP!==void 0&&(r=e._$AU)!==p._$AU&&t._$AP(r)}if(l!==a||A){let r=t._$AA;for(;r!==l;){let v=d(r).nextSibling;d(s).insertBefore(r,a),r=v}}}return t},P=(e,i,t=e)=>(e._$AI(i,t),e),R={},f=(e,i=R)=>e._$AH=i,B=e=>e._$AH,h=e=>{e._$AR(),e._$AA.remove()};var M=c(class extends _{constructor(e){if(super(e),e.type!==n.PROPERTY&&e.type!==n.ATTRIBUTE&&e.type!==n.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!T(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[i]){if(i===o||i===$)return i;let t=e.element,s=e.name;if(e.type===n.PROPERTY){if(i===t[s])return o}else if(e.type===n.BOOLEAN_ATTRIBUTE){if(!!i===t.hasAttribute(s))return o}else if(e.type===n.ATTRIBUTE&&t.getAttribute(s)===i+"")return o;return f(e),i}});export{T as a,E as b,P as c,f as d,B as e,h as f,M as g};
/*! Bundled license information:

lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=chunk-C4QAO7CR.js.map
