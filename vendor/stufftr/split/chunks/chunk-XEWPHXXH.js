import{b as e}from"./chunk-RAW67ZOH.js";var c=(t,a)=>a?e`<img
        class="str-avatar"
        part="avatar"
        src=${a}
        alt=""
        loading="lazy"
        referrerpolicy="no-referrer"
      />`:e`<span class="str-avatar" part="avatar" aria-hidden="true"
        >${[...t.replace(/^npub1/,"")][0]?.toUpperCase()??""}</span
      >`,l=t=>new Date(t*1e3).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),n=t=>new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime(),s=1440*60*1e3,p=(t,a)=>{let r=new Date(t*1e3),o=Math.round((n(new Date)-n(r))/s);return o===0?a.today:o===1?a.yesterday:r.toLocaleDateString([],{dateStyle:"medium"})};export{c as a,l as b,p as c};
//# sourceMappingURL=chunk-XEWPHXXH.js.map
