function a(e,n){if(!(n.length>0&&n.every(t=>t.kind===void 0))||e?.kind!==void 0)return[...n,...e?[e]:[]];let o=e??{content:""};return[{...o,content:[o.content,...n.map(t=>t.content)].filter(Boolean).join(`
`),tags:[...o.tags??[],...n.flatMap(t=>t.tags??[])]}]}export{a};
//# sourceMappingURL=chunk-LDWVVMVQ.js.map
