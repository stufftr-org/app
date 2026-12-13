import{c as o,d as a,j as i,l}from"./chunk-4Z2NAEWO.js";async function n(s,e={},m=0){let d=Math.max(0,(e.maxFiles??10)-m),u=e.maxSize??i,f=l(e),r={urls:[],tooLarge:[]};for(let t of s.slice(0,d)){let p=await o(t,f);p.size>u?r.tooLarge.push(t.name):r.urls.push(a(p))}return r}export{n as a};
//# sourceMappingURL=chunk-IAMEMHRM.js.map
