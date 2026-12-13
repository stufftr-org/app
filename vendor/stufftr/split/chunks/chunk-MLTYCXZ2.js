import{b as H,c as N,d as bt,e as O,g as w,h as $,n as Pt,o as x,p as b}from"./chunk-5Q7EXSUJ.js";import{k as at,l as Zt}from"./chunk-XQGNC7HO.js";import{a as st}from"./chunk-OHDC7BJB.js";import{b as vt}from"./chunk-FRCOT7PS.js";import{b as jt,e as zt,p as Bt,r as Gt}from"./chunk-HB6Q4VBJ.js";import{a as ot,e as Ft,i as Vt}from"./chunk-36RCAI7N.js";import{a as Wt}from"./chunk-EMQHM433.js";import{L as j,N as D,a as V,b as c,f as u,h as E,i as p,j as _,x as Y}from"./chunk-RAW67ZOH.js";import{B as C,D as yt,F as Mt,I as Ct,Ta as Ot,Za as Ut,a as Lt,x as R}from"./chunk-UM4QNRHE.js";var _t=31925,X=["accepted","tentative","declined"],Kt=/^(\d+):([0-9a-f]{64}):(.*)$/,A=e=>{let t=Number(Kt.exec(e)?.[1]);return t===x||t===b},Yt=(e,t,r,s={})=>{let a=Kt.exec(e)?.[2],o=[["d",e],["a",e],["status",t]];return t!=="declined"&&o.push(["fb","busy"]),a&&o.push(["p",a]),{kind:_t,pubkey:r,created_at:s.createdAt??Math.floor(Date.now()/1e3),tags:o,content:s.note??""}},Ht=e=>({kinds:[_t],"#a":e}),Xt=e=>X.includes(e),Qt=e=>({kinds:[_t],authors:[e]}),fr=e=>{let t=new Map;for(let r of e){let s=r.tags.find(n=>n[0]==="a"&&n[1])?.[1],a=r.tags.find(n=>n[0]==="status")?.[1];if(!s||!A(s)||!Xt(a))continue;let o=t.get(s);(!o||r.created_at>o.createdAt)&&t.set(s,{status:a,createdAt:r.created_at})}return new Map([...t].map(([r,{status:s}])=>[r,s]))},Jt=(e,t)=>{let r=new Map;for(let o of e){if(!o.tags.some(l=>l[0]==="a"&&l[1]===t))continue;let n=o.tags.find(l=>l[0]==="status")?.[1];if(!Xt(n))continue;let i=r.get(o.pubkey);(!i||o.created_at>i.createdAt)&&r.set(o.pubkey,{status:n,createdAt:o.created_at})}let s={accepted:0,tentative:0,declined:0},a=new Map;for(let[o,{status:n}]of r)s[n]+=1,a.set(o,n);return{counts:s,byPubkey:a}},qt=(e,t,r)=>{let s=new Map(e?.byPubkey);s.set(t,r);let a={accepted:0,tentative:0,declined:0};for(let o of s.values())a[o]+=1;return{counts:a,byPubkey:s}},te=e=>{let t={accepted:[],tentative:[],declined:[]};for(let[r,s]of e?.byPubkey??[])t[s].push(r);return t};var nt=e=>e.fields.some(t=>Lt(t).some(r=>r.kind===x||r.kind===b)),re=/^(\d+):([0-9a-f]{64}):(.*)$/,it=e=>{let t=new Map;for(let r of e){let s=re.exec(r);if(!s)continue;let[,a="",o="",n=""]=s,i=`${a}:${o}`,l=t.get(i)??{kind:Number(a),pubkey:o,dTags:[]};l.dTags.includes(n)||l.dTags.push(n),t.set(i,l)}return[...t.values()].map(({kind:r,pubkey:s,dTags:a})=>({kinds:[r],authors:[s],"#d":a}))};async function se(e,t={}){let r=re.exec(e);if(!r||Number(r[1])!==31924)return[];let[,,s="",a=""]=r,o=await C([{kinds:[31924],authors:[s],"#d":[a]},{kinds:[5],authors:[s],"#a":[e]}],t.relays??R,{waitForAll:!0,complete:!0});return(zt(o).find(i=>i.address===e)?.items??[]).filter(i=>i.tag==="a"&&A(i.value)).map(i=>i.value)}var z=86400,oe=/^\d+$/,Et=/^\d{4}-\d{2}-\d{2}$/,Ue=30,lt=(e,t)=>e.find(r=>r[0]===t)?.[1]?.trim(),B=(e=N(),t=Date.now())=>(O(Math.floor(t/1e3),e)??new Date(t).toISOString()).slice(0,10),wt=(e,t)=>{let r=t.tzid??N();if(!t.eventZones)return r;let s=lt(e.tags,"start_tzid");return s&&H(s)?s:e.kind===b&&Pt(e.tags)||r},dt=e=>{let t=e.tzid??N(),r=e.from&&Et.test(e.from)?e.from:B(t),s=Math.min(Math.max(Math.floor(e.days??Ue),1),366),a=w(r)??w(B(t))??0;return{tzid:t,first:a,last:a+s-1}},Pe=e=>{let{first:t,last:r}=dt(e),s=[];for(let a=t;a<=r;a++)s.push($(a));return s},xt=e=>{let{tzid:t,first:r,last:s}=dt(e),a=bt($(r),t),o=bt($(s+1),t),n=a===void 0?r:Math.floor(a/z),i=o===void 0?s:Math.floor((o-1)/z),l=e.eventZones?1:0,d=[];for(let f=Math.min(r,n)-l;f<=Math.max(s,i)+l;f++)d.push(String(f));return d},xr=(e,t=[x,b])=>({kinds:t,"#D":xt(e)}),Q=e=>{let t=lt(e.tags,"start");if(!t)return;let r=lt(e.tags,"end");if(e.kind!==b&&Et.test(t)){let o=w(t);if(o===void 0)return;let n=r&&Et.test(r)?w(r):void 0,i=n!==void 0&&n>o?n-1:o;return{allDay:!0,start:t,startUnix:o*z,endUnix:(i+1)*z,lastDate:$(i)}}if(!oe.test(t))return;let s=Number(t),a=r&&oe.test(r)?Math.max(Number(r),s):s;return{allDay:!1,start:t,startUnix:s,endUnix:a}},Fe=(e,t=N())=>{let r=e.allDay?e.start:O(e.startUnix,t),s=Math.max(e.startUnix,e.endUnix-1),a=e.allDay?e.lastDate:O(s,t),o=r?w(r.slice(0,10)):void 0,n=a?w(a.slice(0,10)):void 0;if(o===void 0)return[];let i=[];for(let l=o;l<=Math.max(o,n??o)&&(i.push($(l)),!(i.length>=366));l++);return i},ct=e=>{let t=new Map,r=[];return e.forEach((s,a)=>{let o=s.kind>=3e4&&s.kind<4e4?lt(s.tags,"d"):void 0,n=o===void 0?`#${a}`:`${s.kind}:${s.pubkey}:${o}`,i=t.get(n);i||r.push(n),(!i||s.created_at>i.created_at)&&t.set(n,s)}),r.flatMap(s=>t.get(s)??[])},pt=(e,t)=>{let r=Pe(t),s=new Map(r.map(a=>[a,[]]));for(let a of ct(e)){let o=Q(a);if(o)for(let n of Fe(o,wt(a,t)))s.get(n)?.push({event:a,timing:o})}return r.flatMap(a=>{let o=s.get(a)??[];return o.length===0?[]:(o.sort((n,i)=>Number(i.timing.allDay)-Number(n.timing.allDay)||n.timing.startUnix-i.timing.startUnix),[{date:a,events:o.map(n=>n.event)}])})},ne=(e,t)=>{let r=w(e);return r===void 0?e:new Intl.DateTimeFormat(t,{dateStyle:"full",timeZone:"UTC"}).format(new Date(r*z*1e3))},ie=(e,t)=>{let{first:r,last:s}=dt(e);return $(r+t*(s-r+1))},le=(e,t)=>{let{first:r,last:s}=dt(e),a=new Intl.DateTimeFormat(t,{dateStyle:"medium",timeZone:"UTC"}),o=n=>new Date(n*z*1e3);return r===s?a.format(o(r)):a.formatRange(o(r),o(s))};var Ve=500,de=e=>{if(e.calendarItems)return it(e.calendarItems);let t={kinds:e.kinds?.length?e.kinds:[x,b],limit:e.limit??Ve,...e.authors?.length?{authors:e.authors}:{}};for(let[r,s]of Object.entries(e.tagFilters??{}))r.startsWith("#")&&s.length>0&&(t[r]=s);return t["#D"]=xt(e.window),[t]};var T=e=>[{kind:x,...e},{kind:b,...e}],mt={id:"calendar-event-v1",version:"1.0.0",publishFormats:[{id:"all-day",label:"All-day",description:"Takes whole days, e.g. a festival or a holiday (kind 31922)",kinds:[x],default:!0,userSelectable:!0},{id:"timed",label:"Timed",description:"Starts at a time of day, in a time zone (kind 31923)",kinds:[b],userSelectable:!0}],fields:[{id:"title",type:"string",uiPlugin:"text",mapTo:T({target:"tag",tagName:"title"}),required:!0,metadata:{label:"Title",description:"Name of the event"}},{id:"when",type:"date",uiPlugin:"date",mapTo:T({target:"tag",tagName:"start"}),required:!0,metadata:{label:"When",description:"Start, and optionally end; all-day events take the last day as the end"}},{id:"location",type:"geo",uiPlugin:"venue",mapTo:T({target:"tag",tagName:"g"}),metadata:{label:"Location",description:"Where it takes place: search OpenStreetMap",providers:["osm"]}},{id:"place",type:"string",uiPlugin:"text",mapTo:T({target:"tag",tagName:"location"}),metadata:{label:"Place details",description:'A room or address, or "Online"; with or without a location above'}},{id:"link",type:"string",uiPlugin:"text",mapTo:T({target:"tag",tagName:"r"}),metadata:{label:"Link",description:"A video call for online events, tickets or the event page",placeholder:"https://"}},{id:"source",type:"string",uiPlugin:"text",mapTo:[...T({target:"tag",tagName:"proxy",tagExtra:["web"]}),...T({target:"tag",tagName:"r"})],metadata:{label:"Source",description:"The page the event was published on first, e.g. the venue's page or a Facebook event: marks it as imported from there",placeholder:"https://",expandable:!0}},{id:"participants",type:"profile",uiPlugin:"profile",mapTo:T({target:"tag",tagName:"p"}),metadata:{label:"Participants",description:"People taking part, e.g. hosts and speakers: search by name or paste an npub",roles:["host","speaker","organizer","performer","participant"],expandable:!0}},{id:"description",type:"string",uiPlugin:"textarea",mapTo:T({target:"content"}),metadata:{label:"Description",description:"What the event is about"}},{id:"summary",type:"string",uiPlugin:"text",mapTo:T({target:"tag",tagName:"summary"}),metadata:{label:"Summary",description:"One line about the event, shown in lists",expandable:!0}},{id:"image",type:"string",uiPlugin:"media",mapTo:T({target:"tag",tagName:"image"}),metadata:{label:"Image",description:"A picture for the event",accept:["image/*"],maxFiles:1,expandable:!0}},{id:"tags",type:"string",uiPlugin:"hashtag",attachTo:"description",mapTo:T({target:"tag",tagName:"t"}),metadata:{label:"Tags",description:"Topics, so people find the event"}}],viewOrder:["image"],metadata:{name:"Calendar event",description:"A NIP-52 calendar event: all-day (kind 31922) or at a time (kind 31923), with location, description, image and tags"}};var ut=e=>{try{let r=new Intl.Locale(e??Intl.DateTimeFormat().resolvedOptions().locale),s=(r.getWeekInfo?.()??r.weekInfo)?.firstDay;return typeof s=="number"?s%7:1}catch{return 1}},G=(e,t=N())=>(e&&/^\d{4}-\d{2}/.test(e)?e:B(t)).slice(0,7),ce=e=>{let[t=1970,r=1]=e.split("-").map(Number);return new Date(Date.UTC(t,r,0)).getUTCDate()},je=(e,t)=>({from:`${e}-01`,days:ce(e),...t?{tzid:t}:{}}),pe=(e,t)=>{let[r=1970,s=1]=e.split("-").map(Number);return new Date(Date.UTC(r,s-1+t,1)).toISOString().slice(0,7)},me=(e,t=ut())=>{let r=w(`${e}-01`)??0,s=r+ce(e)-1,o=r-((i=>((i+4)%7+7)%7)(r)-t+7)%7,n=[];for(let i=o;i<=s;i+=7)n.push(Array.from({length:7},(l,d)=>$(i+d)));return n},ue=(e,t)=>{let[r=1970,s=1]=e.split("-").map(Number);return new Intl.DateTimeFormat(t,{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(r,s-1,1)))},fe=(e=ut(),t)=>{let r=new Intl.DateTimeFormat(t,{weekday:"short",timeZone:"UTC"});return Array.from({length:7},(s,a)=>r.format(new Date(Date.UTC(2026,5,1+(e+6+a)%7))))},he=(e,t,r,s)=>s==="month"?je(G(e,r),r):{from:e,days:t,tzid:r};var J=(e,t)=>e.flatMap(r=>r[0]===t&&r[1]?[r[1]]:[]),ge=(e,t,r=N())=>{let s=J(e.tags,"d")[0]??"",a=Q(e),o=a&&!a.allDay?O(a.startUnix,r):void 0,n=a?.allDay?a.start:o?.slice(0,10),i=n!==void 0&&n<t,l=J(e.tags,"location");return{address:`${e.kind}:${e.pubkey}:${s}`,title:J(e.tags,"title")[0]??J(e.tags,"name")[0]??s,allDay:a?.allDay??!1,...o&&!i?{time:o.slice(11,16)}:{},continued:i,...l.length>0?{place:l.join(", ")}:{},topics:J(e.tags,"t")}};var q={loading:"Loading...",empty:"No events in this period",previous:"Previous",next:"Next",today:"Today",navigation:"Agenda period",moreEvents:e=>`+${e} more`,allDay:"All day",continued:"continues",details:"Details",close:"Close"};var ye=(e,t)=>{let{messages:r}=t,s=e.allDay?r.allDay:e.continued?r.continued:e.time??"",a=t.eventHref?c`<a class="agenda-title" href=${t.eventHref(e.address)}>${e.title}</a>`:c`<button
        type="button"
        class="agenda-title"
        aria-expanded=${t.open?"true":"false"}
        @click=${t.onToggle}
      >
        ${e.title}
      </button>`;return c`
    <div class="agenda-row ${t.open?"open":""}">
      <span class="agenda-time">${s}</span>
      <span class="agenda-main">
        ${a}
        ${e.place?c`<span class="agenda-place">${e.place}</span>`:u}
      </span>
      ${e.topics.length>0?c`<span class="agenda-topics">${e.topics.map(o=>c`<span>#${o}</span>`)}</span>`:u}
      ${t.eventHref?c`<button type="button" class="agenda-more" aria-expanded=${t.open?"true":"false"} @click=${t.onToggle}>
              ${t.open?r.close:r.details}
            </button>`:u}
    </div>
  `};var ft=V`
  :host {
    display: block;
  }

  .agenda-nav {
    margin-bottom: var(--str-space-3);
  }


  .agenda-range {
    margin-left: 0.25rem;
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface-variant);
  }

  .agenda-loading {
    font-size: var(--str-text-md);
    color: var(--str-color-on-surface-variant);
  }

  /* The previous window's days, while the next window loads */
  .agenda-days.stale {
    opacity: 0.5;
    transition: opacity 0.15s;
  }

  .month-grid {
    width: 100%;
    table-layout: fixed;
    border-collapse: collapse;
    margin-bottom: 1rem;
    font-size: var(--str-text-sm);
  }

  .month-grid th {
    padding: 0.25rem;
    font-weight: 600;
    color: var(--str-color-on-surface-variant);
  }

  .month-grid td {
    height: 4.5rem;
    vertical-align: top;
    border: 1px solid var(--str-color-outline-variant);
    padding: 0.125rem;
  }

  .month-grid td.outside {
    color: var(--str-color-on-surface-variant);
    background: var(--str-color-surface-container-low);
  }

  .month-grid .day-number {
    align-self: flex-start;
  }

  .month-grid td.today .day-number {
    color: var(--str-color-on-primary);
    background: var(--str-color-primary);
    border-radius: var(--str-radius-full);
    padding: 0 0.375rem;
  }

  .month-grid .day {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 0.125rem;
    width: 100%;
    height: 100%;
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    text-align: left;
    color: inherit;
    cursor: pointer;
  }

  .month-grid .day-event {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    background: var(--str-color-primary-container);
    color: var(--str-color-on-primary-container);
    border-radius: var(--str-radius-xs);
    padding: 0 0.25rem;
  }

  .month-grid .day-more {
    color: var(--str-color-on-surface-variant);
  }

  .agenda-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.25rem 0.75rem;
    padding: 0.375rem 0.25rem;
    border-bottom: 1px solid var(--str-color-outline-variant);
  }

  .agenda-row.open {
    background: var(--str-color-primary-container);
  }

  .agenda-time {
    flex: none;
    width: 4.5rem;
    font-variant-numeric: tabular-nums;
    color: var(--str-color-on-surface-variant);
    font-size: var(--str-text-md);
  }

  .agenda-main {
    flex: 1;
    min-width: 12rem;
    display: flex;
    flex-direction: column;
  }

  .agenda-title {
    font: inherit;
    font-weight: 600;
    color: var(--str-color-on-surface);
    text-align: left;
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    text-decoration: none;
    /* Some titles are whole paragraphs: two lines here, all of it under Details */
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  a.agenda-title:hover,
  button.agenda-title:hover {
    text-decoration: underline;
  }

  .agenda-place,
  .agenda-topics {
    font-size: var(--str-text-sm);
    color: var(--str-color-on-surface-variant);
  }

  .agenda-topics {
    display: flex;
    gap: 0.375rem;
  }

  .agenda-more {
    font: inherit;
    font-size: var(--str-text-sm);
    background: none;
    border: none;
    color: var(--str-color-primary);
    cursor: pointer;
  }

  .agenda-open {
    padding: 0.5rem 0 1rem;
  }

  .agenda-date {
    font-size: var(--str-text-md);
    font-weight: 600;
    margin: 1.25rem 0 0.5rem;
    padding-bottom: 0.25rem;
    border-bottom: 1px solid var(--str-color-outline-variant);
    color: var(--str-color-on-surface);
  }

`;var Dt=3,ze=e=>e.tags.find(t=>t[0]==="title")?.[1]??"\u2026",Be=(e,t)=>{e.currentTarget.getRootNode().querySelector(`[data-date="${t}"]`)?.scrollIntoView({behavior:"smooth"})},ve=(e,t,r)=>{let s=G(t.from,t.tzid),a=new Map(pt(e,t).map(i=>[i.date,i.events])),o=B(t.tzid),n=ut();return c`
    <table class="month-grid">
      <thead>
        <tr>
          ${fe(n).map(i=>c`<th scope="col">${i}</th>`)}
        </tr>
      </thead>
      <tbody>
        ${me(s,n).map(i=>c`<tr>
            ${i.map(l=>{let d=a.get(l)??[],y=[!l.startsWith(s)?"outside":"",l===o?"today":""].filter(Boolean).join(" ");return c`<td class=${y}>
                ${d.length>0?c`<button type="button" class="day" @click=${m=>Be(m,l)}>
                        <span class="day-number">${Number(l.slice(8))}</span>
                        ${d.slice(0,Dt).map(m=>c`<span class="day-event">${ze(m)}</span>`)}
                        ${d.length>Dt?c`<span class="day-more"
                                >${r.moreEvents(d.length-Dt)}</span
                              >`:u}
                      </button>`:c`<span class="day-number">${Number(l.slice(8))}</span>`}
              </td>`})}
          </tr>`)}
      </tbody>
    </table>
  `};var L=function(e,t,r,s){var a=arguments.length,o=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(n=e[i])&&(o=(a<3?n(o):a>3?n(t,r,o):n(t,r))||o);return a>3&&o&&Object.defineProperty(t,r,o),o},I=class extends D{constructor(){super(...arguments),this.threads=[],this.month=!1,this.loading=!1,this.messages=q}static{this.styles=[st,at,ft]}render(){let{ctx:t,window:r,messages:s}=this;if(!t||!r)return u;let a=new Map(this.threads.map(d=>[d.root,d])),o=this.threads.map(d=>d.root),n=pt(o,r),i=this._open,l=(d,f)=>{let y=ge(d,f,wt(d,r)),m=i?.address===y.address&&i.date===f,v=a.get(d);return c`${ye(y,{open:m,eventHref:this.eventHref,messages:s,onToggle:()=>{this._open=m?void 0:{address:y.address,date:f}}})}${m&&v?c`<div class="agenda-open">${Zt(v,t)}</div>`:u}`};return c`
      <div class="agenda-loading" role="status">${this.loading?s.loading:""}</div>
      ${this.month?ve(o,r,s):u}
      <div
        class="agenda-days ${this.loading?"stale":""}"
        aria-busy=${this.loading?"true":"false"}
      >
        ${n.length===0?this.loading?u:c`<div class="empty str-empty">${s.empty}</div>`:n.map(({date:d,events:f})=>c`
                  <section class="agenda-day" data-date=${d}>
                    <h3 class="agenda-date">${ne(d)}</h3>
                    ${f.map(y=>l(y,d))}
                  </section>
                `)}
      </div>
    `}};L([p({attribute:!1})],I.prototype,"threads",void 0);L([p({attribute:!1})],I.prototype,"ctx",void 0);L([p({attribute:!1})],I.prototype,"window",void 0);L([p({type:Boolean})],I.prototype,"month",void 0);L([p({type:Boolean})],I.prototype,"loading",void 0);L([p({attribute:!1})],I.prototype,"messages",void 0);L([p({attribute:!1})],I.prototype,"eventHref",void 0);L([_()],I.prototype,"_open",void 0);I=L([E("str-calendar-days")],I);var g=function(e,t,r,s){var a=arguments.length,o=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(n=e[i])&&(o=(a<3?n(o):a>3?n(t,r,o):n(t,r))||o);return a>3&&o&&Object.defineProperty(t,r,o),o},Ge=["from","days","view","timeZone","eventZones","kinds","authors","addresses","tagFilters"],h=class extends D{constructor(){super(...arguments),this.view="list",this.eventZones=!1,this.manifest=mt,this.editable=!1,this.commentsEnabled=!0,this.reactionsEnabled=!0,this.messages={},this._calendarLoads=0,this._layout=(t,r,{loading:s})=>(s||(this._shownWindow=this._window),c`<str-calendar-days
  exportparts=${Y}
      .threads=${t}
      .ctx=${r}
      .window=${this._shownWindow??this._window}
      .month=${this.view==="month"}
      .loading=${s}
      .messages=${this._m}
      .eventHref=${this.eventHref}
    ></str-calendar-days>`)}static{this.styles=[st,at,ft]}get _m(){return{...q,...this.messages}}get _window(){let t=he(this.from,this.days,this.timeZone,this.view);return this.eventZones?{...t,eventZones:!0}:t}willUpdate(t){t.has("calendar")&&(this._calendarItems=void 0,this.calendar&&this._loadCalendar(this.calendar)),(Ge.some(s=>t.has(s))||t.has("_calendarItems")||t.has("calendar"))&&(this._filters=this.calendar&&!this._calendarItems?void 0:de({window:this._window,kinds:this.kinds,authors:this.authors,tagFilters:this.tagFilters,calendarItems:this.calendar?this._calendarItems:this.addresses}))}async _loadCalendar(t){let r=++this._calendarLoads,s=await se(t,{relays:this.relays}).catch(()=>[]);r===this._calendarLoads&&(this._calendarItems=s)}_move(t){this.from=t,this.dispatchEvent(new CustomEvent("str-calendar-agenda-change",{detail:{from:t,days:this.days,view:this.view},bubbles:!0,composed:!0}))}_shifted(t){let r=this._window;return this.view==="month"?`${pe(G(r.from,r.tzid),t)}-01`:ie(r,t)}render(){let t=this._m,r=this._window,s=this._filters;return c`
      <nav class="agenda-nav str-toolbar" part="actions" aria-label=${t.navigation}>
        <button type="button" class="str-button str-small" part="button" @click=${()=>this._move(this._shifted(-1))}>‹ ${t.previous}</button>
        <button type="button" class="str-button str-small" part="button" @click=${()=>this._move(void 0)}>${t.today}</button>
        <button type="button" class="str-button str-small" part="button" @click=${()=>this._move(this._shifted(1))}>${t.next} ›</button>
        <span class="agenda-range"
          >${this.view==="month"?ue(G(r.from,r.tzid)):le(r)}</span
        >
        <span class="agenda-loading" role="status">${s?"":t.loading}</span>
      </nav>
      ${s?s.length===0?c`<div class="empty str-empty">${t.empty}</div>`:c`<str-post-feed
  exportparts=${Y}
                .filters=${s}
                .relays=${this.relays}
                .manifest=${this.manifest}
                .layout=${this._layout}
                .trustedEditors=${this.calendar?[this.calendar.split(":")[1]??""]:void 0}
                .editable=${this.editable}
                .commentsEnabled=${this.commentsEnabled}
                .reactionsEnabled=${this.reactionsEnabled}
              ></str-post-feed>`:u}
    `}};g([p()],h.prototype,"from",void 0);g([p({type:Number})],h.prototype,"days",void 0);g([p()],h.prototype,"view",void 0);g([p({attribute:"time-zone"})],h.prototype,"timeZone",void 0);g([p({type:Boolean,attribute:"event-zones"})],h.prototype,"eventZones",void 0);g([p()],h.prototype,"calendar",void 0);g([p({type:Array})],h.prototype,"addresses",void 0);g([p({type:Array})],h.prototype,"kinds",void 0);g([p({type:Array})],h.prototype,"authors",void 0);g([p({type:Object})],h.prototype,"tagFilters",void 0);g([p({type:Array})],h.prototype,"relays",void 0);g([p({attribute:!1})],h.prototype,"manifest",void 0);g([p({type:Boolean})],h.prototype,"editable",void 0);g([p({type:Boolean,attribute:"comments-enabled"})],h.prototype,"commentsEnabled",void 0);g([p({type:Boolean,attribute:"reactions-enabled"})],h.prototype,"reactionsEnabled",void 0);g([p({attribute:!1})],h.prototype,"messages",void 0);g([p({attribute:!1})],h.prototype,"eventHref",void 0);g([_()],h.prototype,"_calendarItems",void 0);g([_()],h.prototype,"_filters",void 0);h=g([E("str-calendar-agenda")],h);var F=function(e,t,r,s){var a=arguments.length,o=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(n=e[i])&&(o=(a<3?n(o):a>3?n(t,r,o):n(t,r))||o);return a>3&&o&&Object.defineProperty(t,r,o),o},M=class extends D{constructor(){super(...arguments),this.address="",this.manifest=mt,this.thread=!1,this.editable=!1,this.hideSections=!1}static{this.styles=[...j,V`
      :host {
        display: block;
      }
    `]}render(){return A(this.address)?c`<str-post-address
      exportparts=${Y}
      .address=${this.address}
      .relays=${this.relays}
      .manifest=${this.manifest}
      .thread=${this.thread}
      .editable=${this.editable}
      .hideSections=${this.hideSections}
    ></str-post-address>`:u}};F([p()],M.prototype,"address",void 0);F([p({type:Array})],M.prototype,"relays",void 0);F([p({attribute:!1})],M.prototype,"manifest",void 0);F([p({type:Boolean})],M.prototype,"thread",void 0);F([p({type:Boolean})],M.prototype,"editable",void 0);F([p({type:Boolean,attribute:"hide-sections"})],M.prototype,"hideSections",void 0);M=F([E("str-calendar-event")],M);var be=(e,t={})=>C(Ht(e),t.relays??R,{waitForAll:!0}),Rs=(e,t={})=>C(Qt(e),t.relays??R,{waitForAll:!0});async function _e(e,t,r={}){try{let s=await Ot(),a=await Ct(s,r.relays??R),o=Yt(e,t,s,{note:r.note}),{signedEvent:n,publishResults:i}=await Ut(o,a);return i.success===0?{success:!1,error:new Error("No relay accepted the RSVP")}:{success:!0,data:n}}catch(s){return{success:!1,error:s instanceof Error?s:new Error(String(s))}}}var $t={accepted:"Going",tentative:"Maybe",declined:"Can't go",label:"Will you attend?",loading:"Loading answers\u2026",saving:"Saving\u2026",failed:e=>`Couldn't save your answer: ${e}`,who:e=>`Who (${e})`,noAnswers:"No answers yet"};var ht=V`
  :host {
    display: inline-block;
    position: relative;
  }

  .who-button {
    border-style: dashed;
  }

  /* Opens leftwards: <str-rsvp> sits at the right of a view's header */
  .who {
    position: absolute;
    z-index: 10;
    right: 0;
    top: calc(100% + 0.25rem);
    min-width: 14rem;
    max-height: 20rem;
    overflow-y: auto;
    padding: 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    background: var(--str-color-surface-container);
    border-radius: var(--str-radius-xs);
    box-shadow: var(--str-elevation-2);
  }

  .who-title {
    font-size: var(--str-text-sm);
    font-weight: 600;
    color: var(--str-color-on-surface-variant);
    margin-bottom: 0.25rem;
  }

  .rsvp {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.375rem;
  }

  .count {
    margin-left: 0.125rem;
    opacity: 0.8;
  }

  .error {
    margin: var(--str-space-1) 0 0;
  }
`;var Ee=(e,t)=>{let r=te(e),s=X.filter(a=>r[a].length>0);return c`
    <div class="who" part="menu" role="dialog" aria-label=${t.label}>
      ${s.length===0?c`<div class="str-hint">${t.noAnswers}</div>`:u}
      ${s.map(a=>c`
          <div class="who-group">
            <div class="who-title">${t[a]} · ${r[a].length}</div>
            <str-profile-view .value=${r[a].map(o=>({pubkey:o}))}></str-profile-view>
          </div>
        `)}
    </div>
  `};var k=function(e,t,r,s){var a=arguments.length,o=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(n=e[i])&&(o=(a<3?n(o):a>3?n(t,r,o):n(t,r))||o);return a>3&&o&&Object.defineProperty(t,r,o),o},S=class extends D{constructor(){super(...arguments),this.target="",this.messages={},this._me=yt(),this._busy=!1,this._error="",this._whoOpen=!1,this._loads=0}static{this.styles=[...j,ht]}connectedCallback(){super.connectedCallback(),this._me=yt(),this._unsubscribe=Mt(t=>{this._me=t,this._answered=void 0})}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe?.()}get _mine(){return this._answered??(this._me?this._summary?.byPubkey.get(this._me):void 0)}get _m(){return{...$t,...this.messages}}updated(t){t.has("target")&&this._load()}async _load(){let t=++this._loads;if(this._summary=void 0,this._answered=void 0,!A(this.target))return;let r=this.target,s=await be([r],{relays:this.relays}).catch(()=>[]);t===this._loads&&(this._summary=Jt(s,r))}async _answer(t){this._busy=!0,this._error="";let r=await _e(this.target,t,{relays:this.relays});if(this._busy=!1,!r.success){this._error=this._m.failed(r.error.message);return}this._answered=t,this._summary=qt(this._summary,r.data.pubkey,t)}render(){if(!A(this.target))return u;let t=this._m,r=this._mine,s=this._summary?.counts,a=s?s.accepted+s.tentative+s.declined:0;return c`
      <div class="rsvp" part="actions" role="group" aria-label=${t.label}>
        ${X.map(o=>c`
            <button
              type="button"
              class="str-chip ${o===r?"str-selected":""}"
              part="chip"
              aria-pressed=${o===r?"true":"false"}
              ?disabled=${this._busy||!this._summary}
              @click=${()=>this._answer(o)}
            >
              ${t[o]}${s?c` <span class="count">${s[o]}</span>`:""}
            </button>
          `)}
        ${a>0?c`<button
                type="button"
                class="who-button str-chip"
                part="chip"
                aria-expanded=${this._whoOpen?"true":"false"}
                @click=${()=>{this._whoOpen=!this._whoOpen}}
              >
                ${t.who(a)}
              </button>`:""}
        ${this._busy?c`<span class="str-hint">${t.saving}</span>`:""}
        ${!this._busy&&!this._summary?c`<span class="str-hint" role="status">${t.loading}</span>`:""}
      </div>
      ${this._whoOpen?Ee(this._summary,t):""}
      ${this._error?c`<p class="error str-field-error" part="error" role="alert">${this._error}</p>`:""}
    `}};k([p()],S.prototype,"target",void 0);k([p({type:Array})],S.prototype,"relays",void 0);k([p({type:Object})],S.prototype,"messages",void 0);k([_()],S.prototype,"_summary",void 0);k([_()],S.prototype,"_answered",void 0);k([_()],S.prototype,"_me",void 0);k([_()],S.prototype,"_busy",void 0);k([_()],S.prototype,"_error",void 0);k([_()],S.prototype,"_whoOpen",void 0);S=k([E("str-rsvp")],S);var At={save:"Add to calendar",saved:"In calendar",untitled:"Untitled calendar",loading:"Loading your calendars\u2026",noSigner:"Sign in with a Nostr signer to use calendars.",itemCount:e=>e===1?"1 event":`${e} events`,newListPlaceholder:"New calendar",noLists:"No calendars yet"};var We=function(e,t,r,s){var a=arguments.length,o=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(n=e[i])&&(o=(a<3?n(o):a>3?n(t,r,o):n(t,r))||o);return a>3&&o&&Object.defineProperty(t,r,o),o},Tt=class extends Gt{constructor(){super(),this.listKind=jt}get _m(){return{...Bt,...At,...this.messages}}};Tt=We([E("str-calendar-save")],Tt);var we=e=>[...new Set(e.split(`
`).flatMap(t=>vt(t)?.address??[]))],xe=e=>e.replace(/\s*\([^)]*\)\s*$/,"").trim(),Ze=/^([^:\n]{1,40}):\s*(\S.*)$/;function De(e,t){let r=new Set,s=e.split(`
`).flatMap(n=>{let i=vt(n);if(!i)return[n];r.add(i.label);let l=t.get(i.address);if(!l)return[];let d=l.links?.find(f=>/^https?:\/\//.test(f));return[`${i.label}: ${l.name}${d?` (${d})`:""}`]}),a=[],o;for(let n of s){let[,i="",l=""]=n.trim().match(Ze)??[],d=a.length-1;if(i&&r.has(i)&&i===o&&d>=0){a[d]=`${a[d]}, ${l}`;continue}o=i&&r.has(i)?i:void 0,a.push(n)}return a.join(`
`).trim()}var Ke=e=>`ics:${e.trim()}`,tt=e=>e.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n"),Ye=e=>{if(new TextEncoder().encode(e).length<=75)return e;let r=[],s="",a=0;for(let o of e){let n=new TextEncoder().encode(o).length,i=r.length===0?75:74;a+n>i&&(r.push(s),s="",a=0),s+=o,a+=n}return r.push(s),r.join(`\r
 `)},$e=e=>e.replace(/-/g,""),St=e=>`${new Date(e*1e3).toISOString().replace(/[-:]/g,"").slice(0,15)}Z`,et=(e,t)=>e.find(r=>r[0]===t)?.[1],He=e=>`${e.kind}:${e.pubkey}:${et(e.tags,"d")??""}`,Xe=(e,t)=>{let r=Q(e);if(!r)return[];let s=["BEGIN:VEVENT",`UID:${tt(He(e))}`];if(s.push(`DTSTAMP:${St(e.created_at)}`),r.allDay){let d=w(r.lastDate??r.start)??0;s.push(`DTSTART;VALUE=DATE:${$e(r.start)}`),s.push(`DTEND;VALUE=DATE:${$e($(d+1))}`)}else s.push(`DTSTART:${St(r.startUnix)}`),r.endUnix>r.startUnix&&s.push(`DTEND:${St(r.endUnix)}`);let a=et(e.tags,"title")??et(e.tags,"name");a&&s.push(`SUMMARY:${tt(a)}`);let n=De(e.content??"",t)||et(e.tags,"summary");n&&s.push(`DESCRIPTION:${tt(n)}`);let i=e.tags.filter(d=>d[0]==="location"&&d[1]).map(d=>d[1]??"");i.length>0&&s.push(`LOCATION:${tt(i.join(", "))}`);let l=et(e.tags,"r");return l&&/^https?:\/\//.test(l)&&s.push(`URL:${l}`),s.push("END:VEVENT"),s},Te=(e,t,r=new Map)=>{let s=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//stufftr//plugin-date//EN"];t&&s.push(`X-WR-CALNAME:${tt(t)}`);for(let a of e)s.push(...Xe(a,r));return s.push("END:VCALENDAR"),`${s.map(Ye).join(`\r
`)}\r
`},Qe=e=>e.replace(/\\([\\;,nN])/g,(t,r)=>r==="n"||r==="N"?`
`:r),Se=e=>e.replace(/\r\n/g,`
`).replace(/\n[ \t]/g,"").split(`
`).filter(t=>t.trim()!==""),Ne=e=>{let t=!1,r=-1;for(let n=0;n<e.length;n++)if(e[n]==='"')t=!t;else if(e[n]===":"&&!t){r=n;break}if(r<0)return;let[s="",...a]=e.slice(0,r).split(";"),o={};for(let n of a){let[i="",l=""]=n.split("=");o[i.toUpperCase()]=l.replace(/^"|"$/g,"")}return{name:s.toUpperCase(),params:o,value:e.slice(r+1)}},Je=/^(\d{4})(\d{2})(\d{2})$/,qe=/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/,Ae=(e,t)=>{let r=e.value.trim(),s=Je.exec(r);if(s)return{date:`${s[1]}-${s[2]}-${s[3]}`};let a=qe.exec(r);if(!a)return;let[,o,n,i,l,d,,f]=a,y=`${o}-${n}-${i}T${l}:${d}`;if(f){let v=Date.UTC(Number(o),Number(n)-1,Number(i),Number(l),Number(d))/1e3;return{wall:O(v,t)??y,tzid:t}}let m=e.params.TZID;return{wall:y,tzid:m&&H(m)?m:t}},tr=(e,t)=>{if("date"in e){let s=w(e.date)??0,a=t&&"date"in t?w(t.date):void 0;return a!==void 0&&a-1>s?{start:e.date,end:$(a-1)}:{start:e.date}}let r={start:e.wall,tzid:e.tzid};return t&&"wall"in t&&t.wall>e.wall&&(r.end=t.wall),r},er=e=>{let t={},r=(a,o)=>{let n=e(o)?.value,i=n?Qe(n).trim():"";i&&(t[a]=i)};r("title","SUMMARY"),r("description","DESCRIPTION"),r("place","LOCATION");let s=e("URL")?.value.trim();return s&&/^https?:\/\//.test(s)&&Object.assign(t,{link:s,source:s}),t},rr=(e,t)=>{let r=d=>e.find(f=>f.name===d),s=r("UID")?.value.trim(),a=r("DTSTART"),o=a?Ae(a,t):void 0;if(!s||!o)return;let n=r("DTEND"),i=n?Ae(n,t):void 0,l=r("CLASS")?.value.trim().toUpperCase();return{uid:s,dTag:Ke(s),allDay:"date"in o,formData:{...er(r),when:tr(o,i)},private:l==="PRIVATE"||l==="CONFIDENTIAL"}},sr=e=>{let t=[],r;for(let s of Se(e)){let a=Ne(s);if(!a)continue;let o=a.value.trim().toUpperCase()==="VEVENT";a.name==="BEGIN"&&o?r=[]:a.name==="END"&&o?(r&&t.push(r),r=void 0):r?.push(a)}return t},po=(e,t=N())=>{let r=or(e)??t;return sr(e).flatMap(s=>rr(s,r)??[])},or=e=>{let t=Se(e).map(Ne).find(r=>r?.name==="X-WR-TIMEZONE")?.value.trim();return t&&H(t)?t:void 0};var ar=e=>e.flatMap(t=>{let[r="",s="",...a]=t.split(":");return Number(r)?[{kinds:[Number(r)],authors:[s],"#d":[a.join(":")]}]:[]});async function nr(e,t=R){if(e.length===0)return new Map;let r=await C(ar(e),t,{waitForAll:!0}).catch(()=>[]);return new Map(ct(r).flatMap(s=>{let a=i=>s.tags.filter(l=>l[0]===i).map(l=>l[1]??""),o=xe(a("title")[0]??""),n=`${s.kind}:${s.pubkey}:${a("d")[0]??""}`;return o?[[n,{name:o,links:a("r")}]]:[]}))}async function Ie(e,t={}){let r=t.relays??R,s=ct(await C(it(e),r,{waitForAll:!0})),a=await nr(s.flatMap(o=>we(o.content??"")),r);return Te(s,t.name,a)}var Nt={download:".ics",title:"Add to your calendar app (.ics file)",preparing:"\u2026",notFound:"Event not found on the relays",failed:e=>`Couldn't make the file: ${e}`};var W=function(e,t,r,s){var a=arguments.length,o=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(n=e[i])&&(o=(a<3?n(o):a>3?n(t,r,o):n(t,r))||o);return a>3&&o&&Object.defineProperty(t,r,o),o},U=class extends D{constructor(){super(...arguments),this.target="",this.messages={},this._busy=!1,this._error=""}static{this.styles=[...j,ht]}get _m(){return{...Nt,...this.messages}}async _download(){this._busy=!0,this._error="";try{let t=await Ie([this.target],{relays:this.relays});if(!t.includes("BEGIN:VEVENT"))throw new Error(this._m.notFound);let r=URL.createObjectURL(new Blob([t],{type:"text/calendar"})),s=document.createElement("a");s.href=r,s.download=`${this.target.split(":").slice(2).join(":")||"event"}.ics`,s.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}catch(t){this._error=this._m.failed(t instanceof Error?t.message:String(t))}finally{this._busy=!1}}render(){if(!A(this.target))return u;let t=this._m;return c`
      <button type="button" class="str-chip" part="chip" title=${t.title} ?disabled=${this._busy} @click=${this._download}>
        ${this._busy?t.preparing:t.download}
      </button>
      ${this._error?c`<p class="error str-field-error" part="error" role="alert">${this._error}</p>`:u}
    `}};W([p()],U.prototype,"target",void 0);W([p({type:Array})],U.prototype,"relays",void 0);W([p({type:Object})],U.prototype,"messages",void 0);W([_()],U.prototype,"_busy",void 0);W([_()],U.prototype,"_error",void 0);U=W([E("str-ics-download")],U);var gt=function(e,t,r,s){var a=arguments.length,o=a<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,r):s,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(n=e[i])&&(o=(a<3?n(o):a>3?n(t,r,o):n(t,r))||o);return a>3&&o&&Object.defineProperty(t,r,o),o},ir=e=>`${e.kind}:${e.pubkey}:${e.tags.find(t=>t[0]==="d")?.[1]??""}`,Z=class extends D{constructor(){super(...arguments),this.items=[],this._addresses=[]}willUpdate(t){t.has("items")&&(this._addresses=[...new Set(this.items.map(ir))].filter(A))}render(){return this._addresses.length===0?u:c`<str-calendar-agenda
      .addresses=${this._addresses}
      .relays=${this.relays}
      event-zones
    ></str-calendar-agenda>`}};gt([p({attribute:!1})],Z.prototype,"items",void 0);gt([p({attribute:!1})],Z.prototype,"section",void 0);gt([p({type:Array})],Z.prototype,"relays",void 0);Z=gt([E("str-calendar-section-agenda")],Z);var lr='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',dr=(e,t,r)=>{if(e.measureText(t).width<=r)return t;let s=t;for(;s.length>1&&e.measureText(`${s}\u2026`).width>r;)s=s.slice(0,-1);return`${s.trimEnd()}\u2026`},P=(e,t,r,s,a,o)=>{e.ctx.fillStyle=o,e.ctx.font=`${a} ${lr}`,e.ctx.fillText(dr(e.ctx,t,e.width-(r-e.left)),r,s)},ke=(e,t)=>"day"in e?64*t:(e.item.place?92:84)*t,cr=(e,t,r)=>{let{theme:s,left:a,unit:o}=e;if("day"in t){P(e,t.day,a,r+34*o,`700 ${34*o}px`,e.accent);return}let{time:n,title:i,place:l}=t.item,d=a+120*o;n&&P(e,n,a,r+32*o,`500 ${32*o}px`,s["on-surface-variant"]),P(e,i,d,r+34*o,`600 ${38*o}px`,s["on-surface"]),l&&P(e,l,d,r+70*o,`400 ${28*o}px`,s["on-surface-variant"])},pr=(e,t,r,s)=>{let a=r;for(let[o,n]of t.entries()){if(a+ke(n,e.unit)>s)return{y:a,hidden:t.slice(o).filter(i=>"item"in i).length};cr(e,n,a),a+=ke(n,e.unit)}return{y:a,hidden:0}},Re=(e,t)=>{let{title:r,footer:s,dark:a=!1,width:o=1080,height:n=1350}=t,{moreText:i=rt=>`+${rt} more`,emptyText:l="Nothing yet"}=t,d=document.createElement("canvas");d.width=o,d.height=n;let f=d.getContext("2d");if(!f)return d;let y=Wt(a?"dark":"light").color,m=o/1080,v=Math.round(o*.07),Le=y.primary,K={ctx:f,theme:y,accent:Le,left:v,width:o-2*v,unit:m};f.fillStyle=y.surface,f.fillRect(0,0,o,n),f.fillStyle=y.primary,f.fillRect(0,0,o,16*m),P(K,r,v,v+40*m,`700 ${64*m}px`,y["on-surface"]),P(K,e.range,v,v+96*m,`500 ${36*m}px`,y["on-surface-variant"]);let Me=e.days.flatMap(rt=>[{day:rt.label},...rt.items.map(Oe=>({item:Oe}))]),Ce=n-v-(s?60:0)*m-50*m,It=pr(K,Me,v+168*m,Ce),kt=e.more+It.hidden,Rt=e.days.length?kt?i(kt):"":l;return Rt&&P(K,Rt,v,It.y+32*m,`500 ${32*m}px`,y["on-surface-variant"]),s&&P(K,s,v,n-v,`500 ${30*m}px`,y["on-surface-variant"]),d},mr=(e,t)=>new Promise((r,s)=>{Re(e,t).toBlob(a=>a?r(a):s(new Error("The image could not be made")),"image/png")});Ft({kinds:[x,b],tagName:"str-calendar-event"});Vt({view:"agenda",tagName:"str-calendar-section-agenda"});ot({tagName:"str-rsvp",matches:nt});ot({tagName:"str-calendar-save",matches:nt});ot({tagName:"str-ics-download",matches:nt});export{Yt as a,Qt as b,fr as c,Jt as d,it as e,se as f,wt as g,Pe as h,xr as i,Q as j,Fe as k,ct as l,pt as m,ie as n,le as o,de as p,mt as q,je as r,pe as s,me as t,ue as u,he as v,ge as w,q as x,I as y,h as z,M as A,be as B,Rs as C,_e as D,$t as E,S as F,At as G,Tt as H,Ke as I,Te as J,po as K,nr as L,Ie as M,Nt as N,U as O,Z as P,Re as Q,mr as R};
//# sourceMappingURL=chunk-MLTYCXZ2.js.map
