import{a as y}from"./chunk-XEWPHXXH.js";import{a as h,e as g,f}from"./chunk-OAIK2JFI.js";import{b as r,f as l}from"./chunk-RAW67ZOH.js";var T=(s,t)=>`${t.transports[s]??s}${s==="marmot"?` (${t.experimental})`:""}`,E={high:"str-success",basic:"str-info",public:""},H=s=>{let{conversation:t,level:i,settings:o,pubkey:u,messages:e,on:n}=s,p=s.heading||g(t,u,e.you),a=(c,k,w=!1)=>r`<button
      type="button"
      class="str-menu-item ${w?"str-danger":""}"
      role="menuitem"
      @click=${k}
    >
      ${c}
    </button>`,{muted:m,pinned:d,archived:$}=o,b=t.disappearAfter??o.disappearAfter,v=[b?`\u23F1 ${e.duration(b)}`:"",t.about??(t.members.length>2?e.members(t.members.length):"")].filter(Boolean).join(" \xB7 ");return r`<div class="header" part="header">
    <slot name="back"></slot>
    ${y(p,f(t,u))}
    <div class="names">
      <div class="name" part="title">${p}</div>
      ${v?r`<div class="about">${v}</div>`:l}
    </div>
    <span class="str-badge ${E[i]}" part="badge" title=${e.levelHints[i]}
      >${i==="public"?l:r`<span aria-hidden="true">🔒 </span>`}<span class="level-text"
        >${e.levels[i]}</span
      ></span
    >
    <str-menu-button label=${e.chatMenu}>
      ${a(e.markUnread,()=>n.configure({unread:!0}))}
      ${a(m?e.unmute:e.mute,()=>n.configure({muted:!m}))}
      ${a(d?e.unpin:e.pin,()=>n.configure({pinned:!d}))}
      ${a($?e.unarchive:e.archive,()=>n.configure({archived:!$}))}
      ${s.canInvite?a(e.addPerson,n.invite):l}
      ${s.lower.length>0?a(e.switchDown,()=>n.switchTo(s.lower[0]??"")):l}
      ${s.items.map(c=>a(c.label,()=>n.show(c)))}
      ${a(e.leave,n.leave,!0)}
    </str-menu-button>
  </div>`},L=({choice:s},t,i)=>r`<div class="choice" part="content">
  <h3 class="str-title">${t.missingTitle}</h3>
  <p>${t.missingText(s.missing.map(h).join(", "))}</p>
  <button type="button" class="str-button str-filled" part="button primary" @click=${i.invite}>
    ${t.invite}
  </button>
  ${s.alternatives.map(({id:o})=>r`<button
          type="button"
          class="str-button str-outlined"
          part="button"
          @click=${()=>i.use(o)}
        >
          ${t.continueWith(T(o,t))}
        </button>
        <p class="str-hint">${t.lessWarning}</p>`)}
</div>`;export{T as a,H as b,L as c};
//# sourceMappingURL=chunk-KSQ75ODT.js.map
