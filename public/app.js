var hn=null;function Pn(I){hn=typeof I==="function"?I:null}async function R0(I,n={}){let{method:u="GET",headers:i={},body:O,skipAuthRedirect:y=!1,fetcher:f=globalThis.fetch}=n,k=new Headers(i);if(!k.has("Accept"))k.set("Accept","application/json");let V=O;if(O!==void 0&&O!==null&&typeof O==="object"&&!(O instanceof FormData)&&!(O instanceof ArrayBuffer)&&!ArrayBuffer.isView(O)&&!(O instanceof Blob)){if(!k.has("Content-Type"))k.set("Content-Type","application/json");V=JSON.stringify(O)}let E=await f(I,{method:u,headers:k,body:V,credentials:"same-origin"}),A=await E.json().catch(()=>null);if(E.status===401&&!y&&hn)hn(A);if(!E.ok){let z=A&&typeof A.message==="string"&&A.message||`Request failed (${E.status})`,N=new Error(z);throw N.status=E.status,N.code=A&&A.code||"HTTP_ERROR",N.data=A,N}return A??{}}function C(I,n={}){return R0(I,{...n,method:"GET"})}function q(I,n,u={}){return R0(I,{...u,method:"POST",body:n})}function R(I,n,u={}){return R0(I,{...u,method:"PATCH",body:n})}function V0(I,n={}){return R0(I,{...n,method:"DELETE"})}function $(I){return String(I??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(I){let n=Math.round(Number(I)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function X(I){return Number(I||0).toLocaleString("id-ID")}function D(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function j0(I){if(!I)return"";let n=new Date(I);if(Number.isNaN(n.getTime()))return"";let u=(i)=>String(i).padStart(2,"0");return`${n.getFullYear()}-${u(n.getMonth()+1)}-${u(n.getDate())}T${u(n.getHours())}:${u(n.getMinutes())}`}function d0(I){if(!I)return"Never";let n=new Date(I).getTime();if(Number.isNaN(n))return String(I);let u=Math.max(0,Math.floor((Date.now()-n)/1000));if(u<60)return"just now";let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}var g={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>',menu:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>'};function r0(I=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${I}" height="${I}" style="width:${I}px;height:${I}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var r2={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function e(I){let n=String(I||"").toUpperCase(),u=r2[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${$(u.label)}</span>`}function Z(I,n,u,i,O=null){let y=typeof I==="object"&&I!==null?I:{id:I,options:n||[],value:u,action:i,openSelectId:O},{id:f,options:k=[],value:V,action:h="",placeholder:E="Select...",openSelectId:A=null}=y,z=k.find((H)=>String(H.value)===String(V))||k[0]||null,N=A===f;return`
      <div class="zw-select" data-zw-select="${$(f)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${$(f)}" aria-haspopup="listbox" aria-expanded="${N?"true":"false"}">
          <span class="truncate" data-zw-label>${$(z?z.label:E)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${N?"is-open":""} zwush-popover">
          ${k.map((H)=>{let x=String(H.value)===String(V);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${x?"true":"false"}"
                      class="zw-option ${x?"is-selected":""}"
                      data-zw-action="${$(h)}"
                      data-zw-val="${$(H.value)}"
                    >
                      <span class="truncate">${$(H.label)}</span>
                      ${x?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function p(I,n,u=""){let i=typeof I==="object"&&I!==null?I:{id:I,checked:n,label:u},{id:O="",checked:y=!1,label:f="",action:k="",disabled:V=!1,extraAttr:h=""}=i,E=Boolean(y);return`
      <button
        type="button"
        ${O?`id="${$(O)}"`:""}
        role="switch"
        aria-checked="${E?"true":"false"}"
        aria-label="${$(f)}"
        class="zw-switch"
        ${k?`data-zw-switch="${$(k)}"`:""}
        ${V?"disabled":""}
        ${h}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function P(I,n,u){let i=Array.isArray(I)?{options:I,value:n,action:u}:I||{},{options:O=[],value:y,action:f="pill",size:k="sm",className:V=""}=i,h=k==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${$(V)}" role="group">
        ${O.map((E)=>{let A=String(E.value)===String(y);return`
                  <button
                    type="button"
                    aria-pressed="${A?"true":"false"}"
                    class="btn ${h} btn-pill ${A?"btn-primary":"btn-secondary"}"
                    data-pill-action="${$(f)}"
                    data-pill-val="${$(E.value)}"
                  >
                    ${$(E.label)}
                  </button>
                `}).join("")}
      </div>
    `}function c(I,n,u){if(!I)return;let i=`[data-pill-action="${n}"]`;I.querySelectorAll(i).forEach((O)=>{O.addEventListener("click",()=>{let y=O.getAttribute("data-pill-val");if(I.querySelectorAll(i).forEach((f)=>{let k=f===O;f.classList.toggle("btn-primary",k),f.classList.toggle("btn-secondary",!k),f.setAttribute("aria-pressed",k?"true":"false")}),typeof u==="function")u(y,O)})})}function s(I,n){if(!I)return()=>{};let u=(O=null)=>{I.querySelectorAll("[data-zw-select]").forEach((y)=>{if(O&&y.getAttribute("data-zw-select")===O)return;y.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),y.querySelector(".zw-popover")?.classList.remove("is-open")})},i=(O)=>{let y=O.target.closest("[data-zw-trigger]");if(y&&I.contains(y)){O.stopPropagation();let k=y.getAttribute("data-zw-trigger"),h=y.closest("[data-zw-select]")?.querySelector(".zw-popover"),E=!h?.classList.contains("is-open");u(E?k:null),y.setAttribute("aria-expanded",E?"true":"false"),h?.classList.toggle("is-open",E);return}let f=O.target.closest("[data-zw-action]");if(f&&I.contains(f)){let k=f.getAttribute("data-zw-action"),V=f.getAttribute("data-zw-val"),h=f.closest("[data-zw-select]");if(h){let E=h.querySelector("[data-zw-label]"),A=f.querySelector("span")?.textContent||V;if(E)E.textContent=A;h.querySelectorAll(".zw-option").forEach((z)=>{let N=z===f;z.classList.toggle("is-selected",N),z.setAttribute("aria-selected",N?"true":"false")}),h.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),h.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n(k,V,f);return}if(!O.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",i),()=>document.removeEventListener("click",i)}var l0=null;function G(){if(typeof document==="undefined")return;if(l0)l0(),l0=null;let I=document.getElementById("modal-root");if(I)I.classList.remove("is-open"),I.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function w(I,n){if(typeof document==="undefined")return;G();let u=document.getElementById("modal-root");if(!u)return;u.innerHTML=`<div class="modal-panel">${I}</div>`,u.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let i=u.querySelector(".modal-panel"),O=(k)=>{if(k.target===u)G()},y=(k)=>{if(k.key==="Escape")G()};u.addEventListener("click",O),document.addEventListener("keydown",y),u.querySelectorAll("[data-modal-close]").forEach((k)=>{k.addEventListener("click",()=>G())});let f=typeof n==="function"?n(i,G):null;l0=()=>{if(u.removeEventListener("click",O),document.removeEventListener("keydown",y),typeof f==="function")f()}}function B({title:I,message:n,confirmLabel:u="Confirm",confirmTone:i="btn-primary",noteLabel:O="",notePlaceholder:y="",noteRequired:f=!1,defaultNote:k="",showSilentToggle:V=!1,defaultSilent:h=!1,onConfirm:E}){let A=Boolean(h),z=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${$(I)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${$(n)}</p>`:""}
        ${O?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${$(O)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${$(k)}" placeholder="${$(y)}" ${f?"required":""} />
                   </label>`:""}
        ${V?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${p({id:"zw-confirm-silent",checked:A,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${$(i)}">${$(u)}</button>
        </div>
      </form>
    `;w(z,(N)=>{let H=N.querySelector("#zw-confirm-silent");if(H)H.addEventListener("click",()=>{A=!A,H.setAttribute("aria-checked",A?"true":"false")});let x=N.querySelector("#zw-confirm-form"),W=N.querySelector("#zw-confirm-submit");x?.addEventListener("submit",async(Y)=>{Y.preventDefault();let d=N.querySelector("#zw-confirm-note"),_=d?d.value.trim():"";W.disabled=!0;try{await E({note:_,silent:A}),G()}catch(F){K(F?.message||"Action failed","error"),W.disabled=!1}})})}function K(I,n="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let i=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",O=document.createElement("div");O.className="surface",O.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",O.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${i};flex-shrink:0;"></span><span>${$(I)}</span>`,u.appendChild(O),setTimeout(()=>{O.style.opacity="0",setTimeout(()=>O.remove(),200)},3200)}var a2={dark:"#121315",light:"#F2F3F7"};function _0(){if(typeof window==="undefined")return"dark";try{let I=window.localStorage?.getItem("zwush_admin_theme");if(I==="light"||I==="dark")return I}catch{}return"dark"}function wn(I){let n=I==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",n),u.style.colorScheme=n;let i=document.querySelector('meta[name="theme-color"]');if(i)i.setAttribute("content",a2[n])}return n}function $n(I){let n=wn(I);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function Bn(){return wn(_0())}function Sn(){let I=_0()==="light"?"dark":"light";return $n(I)}var kn=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var r=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),t2=Date.parse("2026-11-13T00:00:00+07:00"),e2=Date.parse("2026-12-12T00:00:00+07:00"),m=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),A0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),a0=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),cn=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function n0(I){if(I===null||I===void 0||I==="")return Number.NaN;if(I instanceof Date)return I.getTime();if(typeof I==="number"){if(!Number.isFinite(I))return Number.NaN;return I<100000000000?I*1000:I}let n=String(I).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let u=Number(n);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(n)}function q0(I){let n=new Date(I+25200000),u=n.getUTCFullYear(),i=String(n.getUTCMonth()+1).padStart(2,"0"),O=String(n.getUTCDate()).padStart(2,"0"),y=String(n.getUTCHours()).padStart(2,"0");return{year:u,month:i,day:O,hour:y,ym:`${u}-${i}`,ymd:`${u}-${i}-${O}`}}function l(I,n){if(!n||n<=0)return 0;return Math.round(I/n*1000)/10}function f0(I){if(!I||typeof I!=="object")return!0;let n=Number(I.tokenRateIdr)||0,u=Number(I.brlRateIdr)||0;if(n<=0)return!0;let i=Math.abs(n-1773.05)<0.05,O=u<=0||Math.abs(u-3120)<0.05;return i&&O}function zn(I){if(!I||f0(I))return{...r,tryRateIdr:I?.tryRateIdr!==void 0&&I?.tryRateIdr!==null?Number(I.tryRateIdr):r.tryRateIdr};return{brlRateIdr:Number(I.brlRateIdr)||r.brlRateIdr,tryRateIdr:I.tryRateIdr!==void 0&&I.tryRateIdr!==null?Number(I.tryRateIdr):r.tryRateIdr,minecoinRateIdr:Number(I.minecoinRateIdr)||r.minecoinRateIdr,tokenRateIdr:Number(I.tokenRateIdr)||r.tokenRateIdr}}function L0(I=[],n=null){let u=zn(n),i=Array.isArray(I)?I:[];if(i.length===0)return{...u,basis:"latest_default"};let O=i.map((A)=>({...A,_ts:n0(A?.occurredAt)})).filter((A)=>Number.isFinite(A._ts)).sort((A,z)=>z._ts-A._ts),y=O.find((A)=>A.type==="FX_DEPOSIT"&&String(A.fxCurrency||"").toUpperCase()==="BRL"&&Number(A.fxIn)>0&&(Number(A.cashOut)>0||Number(A.capitalCostIdr)>0)),f=y?Math.round((Number(y.cashOut)||Number(y.capitalCostIdr))/Number(y.fxIn)*100)/100:u.brlRateIdr,k=O.find((A)=>A.type==="MINECOIN_BUY"&&Number(A.minecoinsIn)>0),V=u.minecoinRateIdr;if(k){let z=O.filter((x)=>x.type==="MINECOIN_BUY"&&Number(x.minecoinsIn)>0&&k._ts-x._ts<=86400000&&k._ts-x._ts>=0),N=0,H=0;for(let x of z){let Y=String(x.fxCurrency||"").toUpperCase()==="BRL"&&Number(x.fxOut)>0?Number(x.fxOut)*f:Number(x.cashOut)>0?Number(x.cashOut):Number(x.capitalCostIdr)||0;if(Y>0)N+=Y,H+=Number(x.minecoinsIn)}if(H>0&&N>0)V=Math.round(N/H*100)/100}let h=O.find((A)=>A.type==="TOKEN_CONVERT"&&Number(A.tokensIn)>0&&Number(A.minecoinsOut)>0),E=h?Math.round(Number(h.minecoinsOut)*V/Number(h.tokensIn)*100)/100:Math.round(5990*V/50*100)/100;return{brlRateIdr:f,tryRateIdr:u.tryRateIdr,minecoinRateIdr:V,tokenRateIdr:E,basis:y||k||h?"latest_restock":"latest_default"}}function Vn(I){if(!I)return m.ERA3;let n=String(I.id||"").trim();if(I.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(kn,n))return m.ERA1;let u=n0(I.createdAt);if(!Number.isFinite(u))return m.ERA3;if(u<t2)return m.ERA1;if(u<e2)return m.ERA2;return m.ERA3}function H0(I,n=null){let u=Vn(I),i=String(I?.id||"").trim(),O=Math.max(0,Number(I?.tokenCost)||0),y=Math.max(0,Math.round(Number(I?.totalNominal)||0)),f=0,k="era3_brazil",V="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(kn,i))f=kn[i],k="excel",V="Excel exact";else if(u.id==="ERA1")f=Math.round(O*1773.05),k="era1_turkey",V="Era 1 TRY rate";else if(u.id==="ERA2")f=Math.round(O*5950),k="era2_bundle",V="Rp 5.950/tok";else{let A=Number(n),z=Number.isFinite(A)&&A>0&&Math.abs(A-1773.05)>=0.05;f=Math.round(O*(z?A:4410.67)),k=z?"live_ledger":"era3_brazil",V=z?"Live ledger":"Rp 4.411/tok"}let h=y-f,E=l(h,y);return{era:u,tokens:O,revenueIdr:y,cogsIdr:f,profitIdr:h,marginPercent:E,source:k,sourceLabel:V}}function nI(I=[],n=null){let u={ERA1:{...m.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...m.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...m.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let V of Array.isArray(I)?I:[]){if(V?.status!=="SUCCESS")continue;let h=H0(V,n),E=u[h.era.id];if(!E)continue;E.salesCount+=1,E.tokensSold+=h.tokens,E.grossRevenue+=h.revenueIdr,E.capitalCost+=h.cogsIdr,E.grossProfit+=h.profitIdr}let i=[u.ERA1,u.ERA2,u.ERA3].map((V)=>({...V,marginPercent:l(V.grossProfit,V.grossRevenue)})),O=(V)=>{let h=V.reduce((E,A)=>({salesCount:E.salesCount+A.salesCount,tokensSold:E.tokensSold+A.tokensSold,grossRevenue:E.grossRevenue+A.grossRevenue,capitalCost:E.capitalCost+A.capitalCost,grossProfit:E.grossProfit+A.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...h,marginPercent:l(h.grossProfit,h.grossRevenue)}},y=O([i[2]]),f=O([i[0],i[1]]),k=O(i);return{eras:i,activeTotal:y,archiveTotal:f,allTime:k}}function II(I,n,u){let i=q0(u);if(n==="all")return I;if(n==="year")return I.filter((O)=>{let y=n0(O.createdAt);return Number.isFinite(y)&&q0(y).year===i.year});if(n==="month")return I.filter((O)=>{let y=n0(O.createdAt);return Number.isFinite(y)&&q0(y).ym===i.ym});if(n==="week"){let O=Date.parse(`${i.ymd}T00:00:00+07:00`)-518400000;return I.filter((y)=>{let f=n0(y.createdAt);return Number.isFinite(f)&&f>=O})}if(n==="day")return I.filter((O)=>{let y=n0(O.createdAt);return Number.isFinite(y)&&q0(y).ymd===i.ymd});return I}function uI(I,n,u=!1){let i=q0(n),O=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(I==="day")return`Today (${i.ymd})`;if(I==="week")return"Last 7 Days";if(I==="month")return`Month (${i.ym})`;if(I==="year")return`Year (${i.year}) · ${O}`;return O}function g0(I,n=[],u=[]){let i=Array.isArray(I?.accountWallets)?I.accountWallets:[],O=i.length>0?i.filter((H)=>H.status!=="RETIRED"&&H.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((H)=>H.status!=="RETIRED"&&H.status!=="BANNED"),y=Array.isArray(u)&&u.length>0?L0(u,I?.weightedRates):zn(I?.weightedRates),f=I?.assetValuation,k=f&&Number.isFinite(Number(f.brlCount))?Math.round(Number(f.brlCount)*100)/100:Math.round(O.reduce((H,x)=>H+(Number(x.brl)||0),0)*100)/100,V=f&&Number.isFinite(Number(f.minecoinsCount))?Math.round(Number(f.minecoinsCount)):Math.round(O.reduce((H,x)=>H+(Number(x.minecoins)||0),0)),h=f&&Number.isFinite(Number(f.tokensCount))?Math.round(Number(f.tokensCount)):Math.round(O.reduce((H,x)=>H+(Number(x.tokens??x.tokenBalance)||0),0)),E=Math.round(O.reduce((H,x)=>H+(Number(x.costumeTokens)||0),0)),A=Math.round(k*y.brlRateIdr),z=Math.round(V*y.minecoinRateIdr),N=Math.round(h*y.tokenRateIdr);return{activeAccountsCount:O.length,totalBrl:k,brlIdr:A,totalMinecoins:V,minecoinsIdr:z,totalTokens:h,tokensIdr:N,totalCostumeTokens:E,totalValueIdr:A+z+N,rates:y}}function sn(I=[]){let n=(Array.isArray(I)?I:[]).filter((y)=>y?.status==="SUCCESS"&&Vn(y).id==="ERA2").sort((y,f)=>(n0(f.createdAt)||0)-(n0(y.createdAt)||0)),u=n.reduce((y,f)=>y+Math.max(0,Number(f.tokenCost)||0),0),i=Math.ceil(u/20),O=n.map((y)=>{let f=Math.max(0,Number(y.tokenCost)||0),k=Math.round(f*5950);return{id:`win-${y.id}`,occurredAt:y.createdAt,type:"HIVE_SALE",description:`${y.itemName||"Hive Gift"} (${f} tok · COGS Rp ${k.toLocaleString("id-ID")})`,orderId:y.id,recipient:y.gamertag||null,accountName:y.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(y.totalNominal)||0)),cashOut:k,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:f}});if(i>0)O.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${i} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${i} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:i*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:i*2740,minecoinsOut:i*2635,tokensIn:i*20,tokensOut:0});return O}function mn(I,n=[],u="all",i={}){let O=typeof i==="number"?{nowMs:i,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:i?.nowMs??Date.now(),brazilEraOnly:Boolean(i?.brazilEraOnly),ledgerEntries:Array.isArray(i?.ledgerEntries)?i.ledgerEntries:[]},{nowMs:y,brazilEraOnly:f,ledgerEntries:k}=O,V=(Array.isArray(n)?n:[]).filter((Q)=>Q?.status==="SUCCESS");if(V.length===0)return I;let h=I&&typeof I==="object"?I:{},E=k.length>0?L0(k,h.weightedRates):zn(h.weightedRates),A=k.length>0||!f0(h.weightedRates)?E.tokenRateIdr:null,z=nI(V,A),N=Array.isArray(h.categories)?h.categories.find((Q)=>Q.code==="HIVE"):null,H=Number(N?.salesCount)||0;if(!f&&H>V.length&&Number(h.performance?.capitalCost)>0)return{...h,weightedRates:E,eraBreakdown:z,brazilEraOnly:f,eraReconciled:!0};let W=f?V.filter((Q)=>Vn(Q).id==="ERA3"):V,Y=II(W,u,y),d=0,_=0,F=0,v=new Map;for(let Q of Y){let S=H0(Q,A);d+=S.revenueIdr,_+=S.cogsIdr,F+=1;let J0=n0(Q.createdAt);if(!Number.isFinite(J0))continue;let X0=q0(J0),y0=u==="day"?`${X0.hour}:00`:u==="week"||u==="month"?X0.ymd.slice(5):X0.ym,b0=v.get(y0)||{label:y0,revenue:0,netProfit:0,sales:0};b0.revenue+=S.revenueIdr,b0.netProfit+=S.profitIdr,b0.sales+=1,v.set(y0,b0)}let a=(Array.isArray(h.categories)?h.categories:[]).find((Q)=>Q.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},W0=Number(a.grossRevenue)||0,M0=Number(a.capitalCost)||0,P0=Number(a.salesCount)||0,K0=Number(h.performance?.opCost??h.opExpenses?.totalIdr)||0,U0=u==="all",o=d+(U0?W0:0),O0=_+(U0?M0:0),b=F+(U0?P0:0),gn=o-O0,Zn=gn-K0,s2=b>0?Math.round(o/b):0,Cn=new Map;for(let Q of Array.isArray(h.monthlyMatrix)?h.monthlyMatrix:[])if(Q?.month)Cn.set(Q.month,Number(Q.opCost)||0);let yn=new Map;for(let Q of W){let S=n0(Q.createdAt);if(!Number.isFinite(S))continue;let J0=q0(S).ym,X0=H0(Q,A),y0=yn.get(J0)||{month:J0,grossRevenue:0,capitalCost:0,opCost:Cn.get(J0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};y0.grossRevenue+=X0.revenueIdr,y0.capitalCost+=X0.cogsIdr,y0.grossProfit+=X0.profitIdr,y0.sales+=1,yn.set(J0,y0)}let m2=Array.from(yn.values()).sort((Q,S)=>S.month.localeCompare(Q.month)).map((Q)=>{let S=Q.grossProfit-Q.opCost;return{...Q,netProfit:S,marginPercent:l(S,Q.grossRevenue)}}),Gn=Array.from(v.values()).sort((Q,S)=>Q.label.localeCompare(S.label)),w0=f?z.activeTotal:z.allTime,o0=w0.grossRevenue,Qn=w0.capitalCost,Tn=w0.grossProfit,F0=o0+W0,o2=Qn+M0,Un=w0.salesCount+P0,Fn=F0-o2,b2=Number(h.opExpenses?.totalIdr??K0)||0,R2=Fn-b2,l2=[{code:"HIVE",label:"Hive Gifting",salesCount:w0.salesCount,grossRevenue:o0,capitalCost:Qn,grossProfit:Tn,marginPercent:l(Tn,o0),revenueSharePercent:l(o0,F0)},{...a,revenueSharePercent:l(W0,F0)}],t=h.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},Ln=t.tokensIdr>0&&!f0(h.weightedRates)?t.tokensIdr:Math.round((Number(t.tokensCount)||0)*E.tokenRateIdr),Dn=t.minecoinsIdr>0&&!f0(h.weightedRates)?t.minecoinsIdr:Math.round((Number(t.minecoinsCount)||0)*E.minecoinRateIdr),pn=t.brlIdr>0&&!f0(h.weightedRates)?t.brlIdr:Math.round((Number(t.brlCount)||0)*E.brlRateIdr),vn={...t,tokensIdr:Ln,minecoinsIdr:Dn,brlIdr:pn,totalIdr:Ln+Dn+pn},Mn=Number(h.bankBalance)||0,fn=Mn+vn.totalIdr;return{...h,weightedRates:E,assetValuation:vn,netWorth:fn,performance:{range:u,label:uI(u,y,f),grossRevenue:o,capitalCost:O0,opCost:K0,grossProfit:gn,netProfit:Zn,marginPercent:l(Zn,o),salesCount:b,aov:s2},chartBuckets:Gn.length>0?Gn:h.chartBuckets||[],monthlyMatrix:m2,categories:l2,ratios:{...h.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:Un>0?Math.round(F0/Un):0,grossMargin:l(Fn,F0),netMargin:l(R2,F0),cashLiquidityRatio:fn>0?l(Mn,fn):h.ratios?.cashLiquidityRatio||0},eraBreakdown:z,brazilEraOnly:f,eraReconciled:!0}}var Hn=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var Yn=new Set(["HIVE_SALE","REFUND_REVERSAL"]),Rn=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],En=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],ln=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],iI={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},Z0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],Wn=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function OI(I={},n={},u=""){let i=[],O=String(u||"").trim();for(let y of Wn){let f=n[y.key];if(f===""||f===null||f===void 0)continue;let k=Math.round(Number(I?.[y.key])||0),V=Math.max(0,Math.round(Number(f)||0)),h=V-k;if(h===0)continue;i.push({type:"BANK_ADJUSTMENT",description:O?`${O} (${y.label})`:`Balance Sync: ${y.label} -> ${j(V)}`,accountName:null,paymentChannel:y.key,cashIn:h>0?h:0,cashOut:h<0?Math.abs(h):0})}return i}function yI(I,n="QRIS",u="BANK",i=""){let O=Math.round(Number(I)||0);if(O<=0)throw new Error("Transfer amount must be greater than Rp 0");let y=String(n||"QRIS").toUpperCase(),f=String(u||"BANK").toUpperCase();if(y===f)throw new Error("Source and destination channels must be different");let k=(h)=>Wn.find((E)=>E.key===h)?.label||h,V=String(i||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${V} Out (${k(y)} -> ${k(f)})`,accountName:null,paymentChannel:y,cashIn:0,cashOut:O},{type:"BANK_ADJUSTMENT",description:`${V} In (${k(y)} -> ${k(f)})`,accountName:null,paymentChannel:f,cashIn:O,cashOut:0}]}var fI=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],hI=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],$I={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function T(I){let n=Math.round(Number(I)||0);return n>0?n:0}function e0(I){let n=Number(I)||0;return n>0?Math.round(n*100)/100:0}function An(I,n){if(!I)return"-";return`${I>0?"+":"-"}${n(Math.abs(I))}`}function D0(I){if(!I)return"COIN_SALE";if(Rn.some((n)=>n.id===I))return I;return iI[String(I).toLowerCase()]||"COIN_SALE"}function xn(I){let n=D0(I);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function on(I,n){let u=D0(I);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function nn(I=[],n=[],u="filter"){let i=new Map;for(let f of[...I,...n]){let k=String(f?.gamertag||"").trim();if(!k||i.has(k.toLowerCase()))continue;i.set(k.toLowerCase(),{gamertag:k,status:String(f?.status||"ACTIVE").toUpperCase()})}let O=Array.from(i.values()).sort((f,k)=>{let V=f.status==="RETIRED"||f.status==="BANNED"?1:0,h=k.status==="RETIRED"||k.status==="BANNED"?1:0;if(V!==h)return V-h;return f.gamertag.localeCompare(k.gamertag)}),y=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let f of O){let k=f.status==="RETIRED"||f.status==="BANNED";y.push({value:f.gamertag,label:u==="filter"?`Account: ${f.gamertag}${k?` (${f.status})`:""}`:`${f.gamertag}${k?` (${f.status})`:""}`})}return y}function rn(I){let n=String(I||"").trim();if(!n)return;let u=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))u=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))u=n.replace(/\s+/,"T");let i=new Date(u);if(Number.isNaN(i.getTime()))throw new Error("Invalid date/time selected");return i.toISOString()}function Kn(I){let n=String(I||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function kI(I,n={}){let u=D0(I),i=rn(n.backdate),O=Kn(n.accountName),y=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,f=i?{occurredAt:i}:{};switch(u){case"COIN_SALE":{let k=String(n.itemName||"").trim()||"Minecoins",V=String(n.buyer||"").trim()||null,h=String(n.recipient||"").trim()||V,E=T(n.cashIn),A=T(n.cashOut),z=T(n.minecoinsIn),N=T(n.minecoinsOut),H=T(n.capitalCostIdr),x=String(n.description||"").trim()||`${k}${V?` -> ${V}`:""}`;return{...f,type:"COIN_SALE",description:x,buyer:V,recipient:h,itemName:k,accountName:O,paymentChannel:y||"QRIS",cashIn:E,cashOut:A,minecoinsIn:z,minecoinsOut:N,...A===0&&H>0?{capitalCostIdr:H}:{}}}case"FX_DEPOSIT":{let k=e0(n.fxIn),V=T(n.cashOut),h=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${k})`;return{...f,type:"FX_DEPOSIT",description:h,accountName:O,paymentChannel:y||"BANK",fxCurrency:"BRL",fxIn:k,cashOut:V}}case"MINECOIN_BUY":{let k=T(n.minecoinsIn),V=e0(n.fxOut),h=T(n.cashOut),E=String(n.description||"").trim()||`Buy ${X(k)} Minecoins`;return{...f,type:"MINECOIN_BUY",description:E,accountName:O,minecoinsIn:k,cashOut:h,fxCurrency:V>0?"BRL":null,fxOut:V}}case"TOKEN_CONVERT":{let k=T(n.tokensIn),V=T(n.minecoinsOut),h=String(n.description||"").trim()||`${k} gift tokens`;return{...f,type:"TOKEN_CONVERT",description:h,accountName:O,tokensIn:k,minecoinsOut:V}}case"GIVEAWAY":{let k=T(n.tokensOut),V=T(n.cashOut),h=T(n.capitalCostIdr),E=String(n.recipient||"").trim()||null,A=String(n.description||"").trim()||"Giveaway / Promo";return{...f,type:"GIVEAWAY",description:A,accountName:O,recipient:E,tokensOut:k,cashOut:V,...h>0?{capitalCostIdr:h}:{}}}case"OP_COST":{let k=T(n.cashOut),V=T(n.minecoinsOut),h=String(n.description||"").trim()||"OP Cost";return{...f,type:"OP_COST",description:h,accountName:O,paymentChannel:y,cashOut:k,minecoinsOut:V}}case"PRIVE":{let k=T(n.cashOut),V=String(n.description||"").trim()||"Prive Withdrawal";return{...f,type:"PRIVE",description:V,accountName:O,paymentChannel:y||"BANK",cashOut:k}}case"BANK_ADJUST":{let k=n.adjustKind||"CASHBACK_INTEREST",V=T(n.amount),h=k==="BANK_OUT",E=k==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":k==="BANK_IN"||k==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",A=E==="CAPITAL_INJECTION"?"Capital Injection":E==="BANK_ADJUSTMENT"?h?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...f,type:E,description:String(n.description||"").trim()||A,accountName:O,paymentChannel:y||"BANK",cashIn:h?0:V,cashOut:h?V:0}}case"TOKEN_WRITE_OFF":{let k=T(n.tokensOut),V=T(n.capitalCostIdr),h=String(n.description||"").trim()||"Token Write-Off";return{...f,type:"TOKEN_WRITE_OFF",description:h,accountName:O,tokensOut:k,...V>0?{capitalCostIdr:V}:{}}}}}function Nn(I,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${I.map((u)=>`<button type="button" data-${n}="${$(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${$(u.label)}</button>`).join("")}
      </div>
    `}function zI(I){let n=D0(I.mode),u=nn(I.accounts||[],I.wallets||[],"picker"),i=I.accountName||u.find((k)=>k.value!=="__NONE__")?.value||"__NONE__",O=I.paymentChannel||xn(n),y=Number(I.rates?.tokenRateIdr)||r.tokenRateIdr,f="";if(n==="COIN_SALE")f=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${Nn(En,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${$(I.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${$(I.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${$(I.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${$(I.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${$(I.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${$(I.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${$(I.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${Z({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${Z({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="FX_DEPOSIT")f=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${$(I.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${$(I.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${$(I.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${Z({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${Z({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(n==="MINECOIN_BUY")f=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${Nn(En,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${$(I.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${$(I.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${$(I.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${$(I.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${Z({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
        `;else if(n==="TOKEN_CONVERT")f=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${Nn(ln,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${$(I.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${$(I.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${$(I.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${Z({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
        `;else if(n==="GIVEAWAY")f=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${$(I.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${$(I.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${$(I.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${$(I.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${Z({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${$(X(Math.round(y)))} / tok).
          </div>
        `;else if(n==="OP_COST")f=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${$(I.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${$(I.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${$(I.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${Z({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${Z({id:"ql-account",options:u,value:I.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="PRIVE")f=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${$(I.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${$(I.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${Z({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let k=I.adjustKind||"CASHBACK_INTEREST";f=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${P({options:fI,value:k,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${$(I.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${$(I.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${Z({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
          </div>
        `}else if(n==="TOKEN_WRITE_OFF")f=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${$(I.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${$(I.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${Z({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${$(I.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
            </label>
          </div>
        `;return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Quick Log Ledger Entry</h3>
            <div style="font-size:11.5px;color:var(--text-muted);">Double-entry journal synced directly to Zwush Vault</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${Rn.map((k)=>`<button type="button" data-ql-mode="${$(k.id)}" class="btn btn-sm btn-pill ${n===k.id?"btn-primary":"btn-secondary"}">${$(k.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${f}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${$(I.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function VI(I,n,u){let i=(O,y)=>{let f=I.querySelector(O);if(f)f.value=String(y)};if(n==="COIN_SALE")if(i("#ql-item",u.itemName),i("#ql-cash-out",u.idrCost),u.fxOut>0)i("#ql-mc-in",0),i("#ql-mc-out",u.minecoins);else i("#ql-mc-in",u.minecoins),i("#ql-mc-out",u.minecoins),i("#ql-cap-cost","");else if(n==="MINECOIN_BUY")i("#ql-mc-in",u.minecoins),i("#ql-cash-out",u.idrCost),i("#ql-fx-out",u.fxOut),i("#ql-desc",u.fxOut>0?`Buy ${X(u.minecoins)} Minecoins (BRL)`:`Buy ${X(u.minecoins)} Minecoins`)}function HI(I,n){let u=(i,O)=>{let y=I.querySelector(i);if(y)y.value=String(O)};u("#ql-tok-in",n.tokens),u("#ql-mc-out",n.minecoinsOut),u("#ql-desc",n.description)}function N0(I,n="COIN_SALE"){let{state:u}=I,i=D0(n),y=nn(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((V)=>V.value!=="__NONE__")?.value||"__NONE__",f={mode:i,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:on(i,y),paymentChannel:xn(i),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},k=()=>{let V=zI(f);w(V,(h)=>{let E=s(h,(N,H)=>{if(N==="ql-set-account")f.accountName=H;if(N==="ql-set-channel")f.paymentChannel=H});c(h,"ql-adjust-kind",(N)=>{f.adjustKind=N;let H=h.querySelector("#ql-desc");if(H){let x={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};H.value=x[N]||H.value}}),h.querySelector("#ql-set-now")?.addEventListener("click",()=>{let N=j0(new Date().toISOString()),H=h.querySelector("#ql-backdate");if(H)H.value=N;f.backdate=N}),h.querySelectorAll("[data-ql-mode]").forEach((N)=>{N.addEventListener("click",()=>{f.mode=D0(N.getAttribute("data-ql-mode")),f.backdate=h.querySelector("#ql-backdate")?.value||"",f.paymentChannel=xn(f.mode),f.accountName=on(f.mode,y),k()})}),h.querySelectorAll("[data-mc-preset]").forEach((N)=>{N.addEventListener("click",()=>{let H=En.find((x)=>x.id===N.getAttribute("data-mc-preset"));if(!H)return;if(VI(h,f.mode,H),f.mode==="COIN_SALE"&&H.fxOut>0){let x=Number(f.rates?.minecoinRateIdr)||r.minecoinRateIdr,W=h.querySelector("#ql-cap-cost");if(W)W.value=String(Math.round(H.minecoins*x))}K(`Applied ${H.label}`,"info")})}),h.querySelectorAll("[data-tok-preset]").forEach((N)=>{N.addEventListener("click",()=>{let H=ln.find((x)=>x.id===N.getAttribute("data-tok-preset"));if(!H)return;HI(h,H),K(`Applied ${H.label}`,"info")})});let A=h.querySelector("#ql-form"),z=h.querySelector("#ql-submit");return A?.addEventListener("submit",async(N)=>{N.preventDefault();let H=(W)=>h.querySelector(W)?.value??"",x;try{x=kI(f.mode,{accountName:f.accountName,paymentChannel:f.paymentChannel,adjustKind:f.adjustKind,backdate:H("#ql-backdate"),buyer:H("#ql-buyer"),itemName:H("#ql-item"),description:H("#ql-desc"),recipient:H("#ql-recipient"),cashIn:H("#ql-cash-in"),cashOut:H("#ql-cash-out"),fxIn:H("#ql-fx-in"),fxOut:H("#ql-fx-out"),minecoinsIn:H("#ql-mc-in"),minecoinsOut:H("#ql-mc-out"),tokensIn:H("#ql-tok-in"),tokensOut:H("#ql-tok-out"),capitalCostIdr:H("#ql-cap-cost"),amount:H("#ql-amount")})}catch(W){K(W?.message||"Invalid input","error");return}if(x.type==="GIVEAWAY"&&x.tokensOut<=0&&x.cashOut<=0){K("Enter tokens out or cash out for giveaway","error");return}if(x.type==="OP_COST"&&x.cashOut<=0&&x.minecoinsOut<=0){K("Enter cash out or minecoins out for OP cost","error");return}z.disabled=!0;try{let W=await q("/api/admin/ledger",x);G();let Y=W?.entry?.orderId||W?.entry?.type||"Entry";if(K(`Saved ${Y}`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){K(W?.message||"Failed saving ledger entry","error"),z.disabled=!1}}),E})};k()}var AI=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],NI=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],EI=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function t0(I){let n=String(I??"").trim();if(!n||n==="__NONE__")return null;return n}function xI(I={}){let n=String(I.description??"").trim();if(!n)throw new Error("Description is required");let u=rn(I.occurredAt),i=String(I.type??"").trim().toUpperCase(),O=String(I.paymentChannel??"").trim().toUpperCase(),y=String(I.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...i?{type:i}:{},description:n,orderId:t0(I.orderId),accountName:Kn(I.accountName),paymentChannel:!O||O==="__NONE__"?null:O,cashIn:T(I.cashIn),cashOut:T(I.cashOut),fxCurrency:!y||y==="__NONE__"?null:y,fxIn:e0(I.fxIn),fxOut:e0(I.fxOut),minecoinsIn:T(I.minecoinsIn),minecoinsOut:T(I.minecoinsOut),tokensIn:T(I.tokensIn),tokensOut:T(I.tokensOut),capitalCostIdr:T(I.capitalCostIdr),buyer:t0(I.buyer),recipient:t0(I.recipient),itemName:t0(I.itemName)}}function YI(I={}){let n=nn(I.accounts||[],I.wallets||[],"picker"),u=Kn(I.accountName);if(u&&!n.some((V)=>V.value===u))n.push({value:u,label:u});let i=u||"__NONE__",O=I.paymentChannel?String(I.paymentChannel).toUpperCase():"__NONE__",y=I.fxCurrency?String(I.fxCurrency).toUpperCase():"__NONE__",f=I.occurredAtLocal!==void 0?I.occurredAtLocal:j0(I.occurredAt),k=Yn.has(I.type)&&Boolean(I.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${$(I.orderId||I.id||"")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${k?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`:""}

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${Z({id:"el-type",options:AI,value:I.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${$(f)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${$(I.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${$(I.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${$(I.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${Z({id:"el-fx-currency",options:EI,value:y,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${$(I.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${$(I.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${$(I.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${$(I.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${$(I.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${$(I.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${$(I.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${Z({id:"el-account",options:n,value:i,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${Z({id:"el-channel",options:NI,value:O,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${$(I.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${$(I.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${$(I.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${$(I.recipient??"")}" />
            </label>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:6px;">
            <button type="button" id="el-delete" class="btn btn-danger">Delete</button>
            <div style="display:flex;gap:8px;">
              <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
              <button type="submit" id="el-submit" class="btn btn-primary">Save Changes</button>
            </div>
          </div>
        </form>
      </div>
    `}function an(I,n,u){let i=Yn.has(n.type)&&Boolean(n.orderId);B({title:i?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:i?`Removes "${n.description}" (${D(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${D(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await V0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),K("Ledger entry deleted","info"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function WI(I,n,{onDeletedOrSaved:u}={}){if(!n)return;let{state:i}=I,O={...n,accounts:i.accounts||[],wallets:i.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:j0(n.occurredAt)},y=YI(O);w(y,(f)=>{let k=s(f,(E,A)=>{if(E==="el-set-type")O.type=A;if(E==="el-set-account")O.accountName=A;if(E==="el-set-channel")O.paymentChannel=A;if(E==="el-set-fx-currency")O.fxCurrency=A});f.querySelector("#el-set-now")?.addEventListener("click",()=>{let E=j0(new Date().toISOString()),A=f.querySelector("#el-occurred-at");if(A)A.value=E;O.occurredAtLocal=E}),f.querySelector("#el-delete")?.addEventListener("click",()=>{G(),an(I,n,u)});let V=f.querySelector("#el-form"),h=f.querySelector("#el-submit");return V?.addEventListener("submit",async(E)=>{E.preventDefault();let A=(N)=>f.querySelector(N)?.value??"",z;try{z=xI({occurredAt:A("#el-occurred-at"),type:O.type,description:A("#el-desc"),orderId:A("#el-order-id"),accountName:O.accountName,paymentChannel:O.paymentChannel,cashIn:A("#el-cash-in"),cashOut:A("#el-cash-out"),fxCurrency:O.fxCurrency,fxIn:A("#el-fx-in"),fxOut:A("#el-fx-out"),minecoinsIn:A("#el-mc-in"),minecoinsOut:A("#el-mc-out"),tokensIn:A("#el-tok-in"),tokensOut:A("#el-tok-out"),capitalCostIdr:A("#el-cap-cost"),buyer:A("#el-buyer"),recipient:A("#el-recipient"),itemName:A("#el-item")})}catch(N){K(N?.message||"Invalid input","error");return}if(h)h.disabled=!0;try{if(await R(`/api/admin/ledger/${encodeURIComponent(n.id)}`,z),G(),K("Ledger entry updated","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(N){if(K(N?.message||"Failed updating ledger entry","error"),h)h.disabled=!1}}),k})}function KI({tab:I="sync",channels:n={},fromChannel:u="QRIS",toChannel:i="BANK"}={}){let O={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},y=O.BANK+O.QRIS,f=I==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${Z({id:"bs-from",options:Z0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${Z({id:"bs-to",options:Z0,value:i,action:"bs-set-to"})}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${O[u]>0?O[u]:""}" placeholder="e.g. 250000" required />
                  </label>
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Note (optional)</span>
                    <input id="bs-transfer-note" type="text" class="field-input" value="GoPay Merchant Payout" />
                  </label>
                </div>
                <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
                  <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
                  <button type="submit" id="bs-transfer-submit" class="btn btn-primary">Record Payout Transfer</button>
                </div>
              </form>
            `:`
              <form id="bs-sync-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Enter the exact real balances currently shown in your <strong>m-Banking</strong> and <strong>GoPay Merchant</strong>. Zwush Vault automatically logs only the difference so future QRIS sales, BRL restocks, and Prive stay 100% in sync.
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${Wn.map((k)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${$(k.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${j(O[k.key])} &middot; ${$(k.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${$(k.key)}"
                            data-bs-channel="${$(k.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${O[k.key]}"
                            aria-label="${$(k.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${j(y)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${j(y)}</strong></span>
                </div>
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding-top:4px;">
                  <button type="button" id="bs-open-cashback" class="btn btn-sm btn-ghost">Cashback / Capital Injection &rarr;</button>
                  <div style="display:flex;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
                    <button type="submit" id="bs-sync-submit" class="btn btn-primary">Apply Balance Sync</button>
                  </div>
                </div>
              </form>
            `;return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Bank &amp; GoPay Merchant Sync</h3>
            <div style="font-size:11.5px;color:var(--text-muted);">Match dashboard cash to your real m-Banking &amp; GoPay Merchant</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" data-bs-tab="sync" class="btn btn-sm btn-pill ${I==="sync"?"btn-primary":"btn-secondary"}">Sync Real Balances</button>
          <button type="button" data-bs-tab="transfer" class="btn btn-sm btn-pill ${I==="transfer"?"btn-primary":"btn-secondary"}">Settle GoPay &rarr; m-Banking</button>
        </div>
        ${f}
      </div>
    `}function B0(I,n="sync"){let u=I.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},i={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},O=()=>{let y=KI({tab:i.tab,channels:u,fromChannel:i.fromChannel,toChannel:i.toChannel});w(y,(f)=>{let k=s(f,(A,z)=>{if(A==="bs-set-from")i.fromChannel=z;if(A==="bs-set-to")i.toChannel=z});f.querySelectorAll("[data-bs-tab]").forEach((A)=>{A.addEventListener("click",()=>{i.tab=A.getAttribute("data-bs-tab")||"sync",O()})}),f.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{G(),N0(I,"BANK_ADJUST")});let V=()=>{let A=0;f.querySelectorAll("[data-bs-channel]").forEach((N)=>{A+=Math.max(0,Math.round(Number(N.value)||0))});let z=f.querySelector("#bs-new-total");if(z)z.textContent=j(A)};return f.querySelectorAll("[data-bs-channel]").forEach((A)=>{A.addEventListener("input",V)}),f.querySelector("#bs-sync-form")?.addEventListener("submit",async(A)=>{A.preventDefault();let z={};f.querySelectorAll("[data-bs-channel]").forEach((W)=>{z[W.getAttribute("data-bs-channel")]=W.value});let N=f.querySelector("#bs-sync-note")?.value||"",H=OI(u,z,N);if(H.length===0){K("All balances already match","info"),G();return}let x=f.querySelector("#bs-sync-submit");if(x)x.disabled=!0;try{for(let W of H)await q("/api/admin/ledger",W);if(G(),K(`Synced ${H.length} channel balance(s)`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){if(K(W?.message||"Failed syncing balances","error"),x)x.disabled=!1}}),f.querySelector("#bs-transfer-form")?.addEventListener("submit",async(A)=>{A.preventDefault();let z=f.querySelector("#bs-transfer-amount")?.value,N=f.querySelector("#bs-transfer-note")?.value||"",H;try{H=yI(z,i.fromChannel,i.toChannel,N)}catch(W){K(W?.message||"Invalid transfer input","error");return}let x=f.querySelector("#bs-transfer-submit");if(x)x.disabled=!0;try{for(let W of H)await q("/api/admin/ledger",W);if(G(),K(`Recorded ${j(Number(z))} transfer`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){if(K(W?.message||"Failed recording transfer","error"),x)x.disabled=!1}}),k})};O()}async function C0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")i.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")i.set("type",u.ledgerTypeFilter);if(i.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())i.set("search",u.ledgerSearch.trim());i.set("page",String(u.ledgerPage||1)),i.set("limit","25");let O=await C(`/api/admin/ledger?${i.toString()}`,n);if(u.ledgerEntries=Array.isArray(O.entries)?O.entries:[],u.ledgerPagination=O.pagination||{page:1,limit:25,total:0,totalPages:1},O.rates)u.ledgerRates=O.rates;return O}function JI(I,{readOnly:n=!1}={}){if(!I||I.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return I.map((u)=>{let i=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),O=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,y=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),f=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),k=u.fxCurrency==="TRY"&&O!==0,V=u.fxCurrency==="BRL"&&O!==0,h=$I[u.type]||{label:u.type,cls:"badge-muted"},E=!n&&Yn.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${h.cls}">${$(h.label)}</span>
                    ${E?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${$(u.orderId)}</strong>`:""}
                    ${k?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${V?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${$(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${$(D(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${$(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${i>0?"var(--success)":i<0?"var(--danger)":"var(--text-muted)"};">
                  ${$(An(i,j))}
                </td>
                <td class="num-right mono" style="color:${V?"var(--success)":"var(--text-muted)"};">
                  ${O===0?"-":`${O>0?"+":"-"}${$(X(Math.abs(O)))} ${$(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${y>0?"var(--accent-text)":y<0?"var(--warning)":"var(--text-muted)"};">
                  ${$(An(y,X))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${f>0?"var(--success)":f<0?"var(--danger)":"var(--text-muted)"};">
                  ${$(An(f,X))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${$(u.accountName||"-")}</div>
                  ${u.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${$(u.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${n?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${$(u.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${$(u.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function bn(I,n){let u=(n.ledgerSearch||"").trim().toLowerCase(),i=n.ledgerTypeFilter||"ALL",O=i==="ALL"?null:new Set(i.split(",")),y=I.filter((A)=>{if(O&&!O.has(A.type))return!1;if(u){if(![A.description,A.orderId,A.accountName,A.recipient,A.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),f=25,k=y.length,V=Math.max(1,Math.ceil(k/25)),h=Math.min(V,Math.max(1,Number(n.ledgerPage)||1)),E=(h-1)*25;return{entries:y.slice(E,E+25),pagination:{page:h,limit:25,total:k,totalPages:V}}}function tn(I){let{state:n}=I,u=nn(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),i=n.ledgerRates||n.financeSummary?.weightedRates,O=n.ledgerEntries||[],y=L0(O,i),f=g0(n.financeSummary,n.accounts,O),k=n.ledgerMethodTab||"BRAZIL",V=sn(n.orders||[]),h=[{value:"BRAZIL",label:`Brazil Method (Live · ${X(n.ledgerPagination?.total??O.length)})`},{value:"WINDOWS",label:`Windows Bundle (${X(V.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${X(Hn.length)})`}],E=O,A=n.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},z=k==="WINDOWS"||k==="TURKEY";if(k==="WINDOWS"){let N=bn(V,n);E=N.entries,A=N.pagination}else if(k==="TURKEY"){let N=bn(Hn,n);E=N.entries,A=N.pagination}return`
      <div id="ledger-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Inventory &amp; Cash Ledger</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live Brazil Method ledger + Historic Windows Bundle &amp; Turkey Method Excel inventory</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-sync-bank-ledger" class="btn btn-sm btn-secondary btn-pill" style="border-color:var(--accent);color:var(--accent-text);">
              Sync Bank &amp; GoPay
            </button>
            <button type="button" id="btn-seed-dec12-brazil" class="btn btn-sm btn-secondary btn-pill">
              Log Dec 12 Brazil Batch
            </button>
            <button type="button" id="btn-refresh-ledger" class="btn btn-sm btn-secondary btn-pill">
              ${g.refresh}<span>${n.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${g.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${X(f.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${j(f.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${$(Number(f.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${j(f.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${X(f.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${j(f.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${X(f.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${j(f.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${X(f.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${y?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${j(y.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${$(Number(y.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${$(Number(y.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${P({options:h,value:k,action:"ledger-method-tab"})}
          </div>

          ${k==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:k==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${Z({id:"ledger-account",options:u,value:n.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${p({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${P({options:hI,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${$(n.ledgerSearch||"")}"
              placeholder="Search description, Order ID, buyer, account..."
              class="field-input"
              style="flex:1;min-width:200px;max-width:320px;"
            />
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date &amp; Activity</th>
                  <th class="num-right">Cash +/-</th>
                  <th class="num-right">FX (BRL/TRY)</th>
                  <th class="num-right">Minecoins</th>
                  <th class="num-right">Tokens</th>
                  <th>Acct</th>
                  <th class="num-right">Action</th>
                </tr>
              </thead>
              <tbody>
                ${JI(E,{readOnly:z})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${A.page} of ${A.totalPages} &middot; ${X(A.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${A.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${A.page>=A.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function en(I,n){let u=I.querySelector("#ledger-view-root");if(!u)return()=>{};let i=null,O=async()=>{let k=typeof document!=="undefined"?document.activeElement:null,V=k?.id==="ledger-search-input",h=V?k.selectionStart:null,E=V?k.selectionEnd:null;n.state.ledgerLoading=!0;try{await C0(n)}catch(A){K(A?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),V){let A=I.querySelector("#ledger-search-input");if(A){if(A.focus(),h!==null&&E!==null)A.setSelectionRange(h,E)}}}},y=s(u,(k,V)=>{if(k==="set-ledger-account")n.state.ledgerAccountFilter=V,n.state.ledgerPage=1,O()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{N0(n,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{B0(n,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{B({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let k of cn)await q("/api/admin/ledger",k);if(K("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await O()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{O()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,O()}),c(u,"ledger-method-tab",(k)=>{n.state.ledgerMethodTab=k||"BRAZIL",n.state.ledgerPage=1,n.render()}),c(u,"ledger-type",(k)=>{if(n.state.ledgerTypeFilter=k,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(k)=>{if(n.state.ledgerSearch=k.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let V=k.target.selectionStart,h=k.target.selectionEnd;n.render();let E=I.querySelector("#ledger-search-input");if(E){if(E.focus(),V!==null&&h!==null)E.setSelectionRange(V,h)}return}clearTimeout(i),i=setTimeout(()=>{O()},280)}),u.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((n.state.ledgerPage||1)>1)if(n.state.ledgerPage-=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let V=n.state.ledgerPagination?.totalPages||1;if((n.state.ledgerPage||1)<V)n.state.ledgerPage=(n.state.ledgerPage||1)+1,O()}else n.state.ledgerPage=(n.state.ledgerPage||1)+1,n.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((k)=>{k.addEventListener("click",()=>{let V=k.getAttribute("data-ledger-edit"),h=(n.state.ledgerEntries||[]).find((E)=>E.id===V);if(!h)return;WI(n,h,{onDeletedOrSaved:O})})}),u.querySelectorAll("[data-ledger-del]").forEach((k)=>{k.addEventListener("click",()=>{let V=k.getAttribute("data-ledger-del"),h=(n.state.ledgerEntries||[]).find((E)=>E.id===V);if(!h)return;an(n,h,O)})}),()=>{clearTimeout(i),y()}}var In=r;function h0(I){return Number(I||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Jn(I,n,u,i){let O=Math.max(1,Math.min(500,Math.round(Number(I)||5))),y=Math.max(1000,Math.round(Number(u)||a0.baseTokenPriceIdr)),f=i===""||i===null||i===void 0?a0.discountPercent:Number(i),k=Number.isFinite(f)?Math.max(0,Math.min(90,Math.round(f*10)/10)):a0.discountPercent,V=Math.round(y*(1-k/100)),h=Number(n)||In.tokenRateIdr,E=O*y,A=O*V,z=Math.round(A*0.9),N=Math.round(O*h),H=A-N,x=A>0?Math.round(H/A*100):0;return{cleanQty:O,cleanBasePrice:y,cleanDiscount:k,unitSellPrice:V,effectiveRate:h,baseTotal:E,finalPrice:A,specialPrice:z,capitalCost:N,estProfit:H,estMargin:x}}function I2(I){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${j(I.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${j(I.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${I.cleanDiscount}%)</span><strong>${j(I.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${j(I.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${$(h0(I.effectiveRate))}/tok)</span><span>${j(I.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${I.estProfit>=0?"var(--success)":"var(--danger)"};">${j(I.estProfit)} (${I.estMargin}%)</strong></div>
    `}function u2(I,n){let u=(I||[]).find((f)=>f.month===n)||(I||[])[0]||{month:"No Data",netProfit:0},i=Number(u.netProfit)||0,O=i>0?Math.round(i*0.7):0,y=i-O;return{month:u.month,net:i,prive70:O,retained30:y}}function i2(I){return`
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:3px;">${j(I.prive70)}</div>
      </div>
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--info);margin-top:3px;">${j(I.retained30)}</div>
      </div>
    `}function $0(I){return mn(I?.financeSummary||null,I?.orders||[],I?.financeRange||"all",{brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:I?.ledgerEntries||[]})}var O2=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],XI=[{key:"pnl",label:"P&L, Ratios & Matrix"},{key:"wallets",label:"Wallets & Stock"},{key:"ledger",label:"Cash Ledger"},{key:"calc",label:"Calculators"}],jI=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],dI=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function _I(I="all"){return{range:I,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function n2(I){if(I>=1e6)return`${(I/1e6).toFixed(1)}M`;if(I>=1000)return`${Math.round(I/1000)}k`;return String(Math.round(I))}function qI(I,n){if(!I||I.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&I[n])return{...I[n],idx:n};let u=0;for(let i=1;i<I.length;i++)if((I[i].revenue||0)>=(I[u].revenue||0))u=i;return{...I[u],idx:u}}function y2(I){let n=Number(I.revenue)||0,u=Number(I.netProfit)||0,i=n>0?Math.round(u/n*100):0;return`
      <span><strong>${$(I.label)}</strong> &middot; ${X(I.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${j(n)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${j(u)}</strong> (${i}%)</span>
      </span>
    `}function gI(I,n){let u=Array.isArray(I)&&I.length>0?I:[{label:"-",revenue:0,netProfit:0,sales:0}],i=Math.max(1e5,...u.map((H)=>Math.max(0,Number(H.revenue)||0))),O=u.length>14?30:48,y=Math.max(520,62+u.length*O),f=198,k=48,V=30,h=152,E=(y-48-12)/u.length,A=Math.max(6,Math.min(15,Math.floor(E*0.34))),z=Math.max(24,Math.floor(E*0.92)),N=qI(u,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${y} 198" style="width:100%;min-width:${Math.min(y,500)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${y-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${y-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${y-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${$(n2(i))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${$(n2(i/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((H,x)=>{let W=48+E*x+E/2,Y=Math.max(0,Number(H.revenue)||0),d=Number(H.netProfit)||0,_=Y>0?Math.max(6,Math.round(Y/i*152)):3,F=d>0?Math.max(6,Math.round(d/i*152)):3,v=N.idx===x&&n!==null&&n!==void 0,Y0=d<0?"var(--danger)":"var(--accent)";return`
                      <g data-chart-idx="${x}" style="cursor:pointer;">
                        <rect data-chart-bg="${x}" x="${W-z/2}" y="10" width="${z}" height="162" rx="8" fill="${v?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${W-A-1.5}" y="${166-_}" width="${A}" height="${_}" rx="4" fill="var(--border-strong)" opacity="${Y>0?0.95:0.25}"/>
                        <rect x="${W+1.5}" y="${166-F}" width="${A}" height="${F}" rx="4" fill="${Y0}" opacity="${d!==0?0.95:0.25}"/>
                        <text x="${W}" y="190" text-anchor="middle" fill="${v?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${$(H.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${y2(N)}
        </div>
      </div>
    `}async function p0(I,n={}){let{state:u}=I,i=u.financeRange||"all",O=await C(`/api/admin/finance/summary?range=${encodeURIComponent(i)}`,n);if(O.summary){u.financeSummary=O.summary,u.ledgerRates=O.summary.weightedRates||u.ledgerRates;let y=O.summary.monthlyMatrix||[];if(y.length>0&&(!u.priveMonth||!y.some((f)=>f.month===u.priveMonth)))u.priveMonth=y[0].month}return O}async function S0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(i.set("range",u.financeRange||"all"),i.set("category",u.txCategoryFilter||"ALL"),i.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())i.set("search",u.txSearch.trim());i.set("page",String(u.txPage||1)),i.set("limit","25");let O=await C(`/api/admin/finance/transactions?${i.toString()}`,n);return u.txItems=Array.isArray(O.items)?O.items:[],u.txPagination=O.pagination||{page:1,limit:25,total:0,totalPages:1},O}function f2(I){let{state:n}=I,u=n.financeRange||"all",i=Boolean(n.brazilEraOnly),O=$0(n),y=O?.performance||_I(u),f=O?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Revenue vs Net Profit</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${i?"btn-primary":"btn-secondary"}" style="min-height:26px;padding:2px 10px;font-size:11px;">
                ${i?"Brazil Era Only · Show All":"All Methods · Filter Brazil"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${$(y.label)} &middot; Grouped comparison</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${O2.map((k)=>{let V=u===k.key;return`<button type="button" data-set-range="${k.key}" aria-pressed="${V?"true":"false"}" class="btn btn-sm btn-pill ${V?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${k.label}</button>`}).join("")}
          </div>
        </div>

        ${gI(f,n.activeChartIdx)}
      </div>
    `}function Xn(I,n,u){I.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),I.querySelectorAll("[data-set-range]").forEach((O)=>{O.addEventListener("click",async()=>{let y=O.getAttribute("data-set-range");if(!y||y===n.state.financeRange)return;n.state.financeRange=y,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let f=[p0(n)];if(typeof u==="function")f.push(u());await Promise.all(f)}catch(f){K(f?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let i=(O)=>{let y=$0(n.state)?.chartBuckets||[];if(!y[O])return;n.state.activeChartIdx=O;let f=I.querySelector("#chart-readout-bar");if(f)f.innerHTML=y2({...y[O],idx:O});I.querySelectorAll("[data-chart-bg]").forEach((k)=>{let V=Number(k.getAttribute("data-chart-bg"));k.setAttribute("fill",V===O?"var(--accent-soft)":"transparent")})};I.querySelectorAll("[data-chart-idx]").forEach((O)=>{let y=Number(O.getAttribute("data-chart-idx"));O.addEventListener("click",()=>i(y)),O.addEventListener("mouseenter",()=>i(y))})}function ZI(I,n){let u=n?.channels||{QRIS:0,BANK:0},i=Number(u.BANK)||0,O=Number(u.QRIS)||0,y=Number(n?.bankBalance)||0,f=y>0?Math.round(i/y*100):0,k=y>0?Math.round(O/y*100):0,V=Number(n?.assetValuation?.totalIdr)||0,h=g0(n,I.accounts,I.ledgerEntries),E=Boolean(n)&&Math.round(y)===0;return`
      <div class="grid-3">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">m-Banking (Primary)</span>
            <span class="badge badge-muted mono">BANK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${j(i)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${f}% of liquid cash</span>
            <span class="mono" style="color:var(--success);">Cashback +${j(n?.cashbackInterest||0)}</span>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">GoPay Merchant</span>
            <span class="badge badge-accent mono">QRIS</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${j(O)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${k}% of liquid cash</span>
            <button type="button" data-open-balance-sync="transfer" style="color:var(--accent-text);font-weight:700;">Settle to Bank &rarr;</button>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Inventory Valuation</span>
            <span class="badge badge-muted mono">STOCK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;color:var(--warning);">${j(V)}</div>
          <div class="mono truncate" style="font-size:12px;color:var(--text-muted);">
            ${X(h.totalTokens)} tok &middot; ${X(h.totalMinecoins)} MC &middot; R$ ${$(h0(h.totalBrl))}
          </div>
        </div>
      </div>

      ${E?`<div class="surface" style="padding:12px 16px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                   <span style="color:var(--text-secondary);">
                     <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced yet.
                   </span>
                   <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                 </div>`:""}
    `}function CI(I){let n=I?.eraBreakdown?.eras||[{...m.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...m.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...m.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[n[2],n[1],n[0]].filter(Boolean),i=I?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL &middot; QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(i?.salesCount>0)&&i?`<span class="badge badge-success mono">All Time: ${X(i.salesCount)} orders &middot; ${j(i.grossRevenue)} &middot; ${i.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((y)=>`
                    <div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:6px;${y.archived?"opacity:0.84;":"border:1px solid var(--accent-border);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${y.badgeCls}">${$(y.shortLabel)}</span>
                        <span class="badge ${y.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${y.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${$(y.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${$(y.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${X(y.salesCount)} &middot; ${X(y.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${j(y.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${j(y.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${y.grossProfit>=0?"var(--success)":"var(--danger)"};">${j(y.grossProfit)} (${y.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${A0.rowsCount} rows &middot; ${A0.startDate} to ${A0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${j(A0.closingCashIdr)}</strong> &middot;
            Prive ${j(A0.priveIdr)} &middot;
            OP ${j(A0.opCostIdr)} &middot;
            Cashback ${j(A0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function GI(I){let n=I?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(I?.capitalInjected)||0;return`
      <div class="surface" style="padding:18px;">
        <h3 style="margin:0 0 12px;font-size:15px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${n.roi}%`:"INFINITE",sub:u>0?`On ${j(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${n.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--info)"},{label:"Avg Order Value",val:j(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((O)=>`
                    <div class="recessed" style="padding:12px 14px;">
                      <div style="font-size:12px;color:var(--text-muted);">${$(O.label)}</div>
                      <div class="mono" style="font-size:16px;font-weight:900;color:${O.color};margin-top:3px;">${$(O.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${$(O.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function QI(I){let n=(I?.categories||[]).filter((i)=>i.code==="HIVE"||i.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((i)=>`
                  <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${i.code==="HIVE"?"badge-accent":"badge-info"}">${$(i.code)}</span>
                        <strong style="font-size:14.5px;">${$(i.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${X(i.salesCount)} sales &middot; ${i.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:22px;font-weight:900;">${j(i.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:8px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${j(i.capitalCost)}</span>
                      <strong style="color:var(--success);">+${j(i.grossProfit)} (${i.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function TI(I){let n=I?.monthlyMatrix||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <h3 style="margin:0;font-size:15px;font-weight:800;">Monthly Performance Matrix</h3>
          <span style="font-size:12px;color:var(--text-muted);">Sales &middot; Revenue &middot; OP Cost &middot; Net Profit &middot; Margin</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th class="num-right">Revenue</th>
                <th class="num-right">OP Cost</th>
                <th class="num-right">Net Profit</th>
                <th class="num-right">Margin</th>
              </tr>
            </thead>
            <tbody class="mono">
              ${n.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>':n.map((u)=>`
                                  <tr>
                                    <td style="font-family:var(--font-sans);font-weight:700;">${$(u.month)} (${X(u.sales)})</td>
                                    <td class="num-right">${j(u.grossRevenue)}</td>
                                    <td class="num-right" style="color:var(--danger);">${j(u.opCost)}</td>
                                    <td class="num-right" style="color:${u.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${j(u.netProfit)}</td>
                                    <td class="num-right"><strong>${u.marginPercent}%</strong></td>
                                  </tr>
                                `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function UI(I){let n=I?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">OP Costs, Giveaways &amp; Write-Offs</h3>
            <div style="font-size:12px;color:var(--text-muted);">Operational expenses, promotional token burn, Prive &amp; banned account write-offs</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary btn-pill">+ Log OP</button>
            <button type="button" data-open-quicklog="GIVEAWAY" class="btn btn-sm btn-secondary btn-pill">+ Giveaway</button>
            <button type="button" data-open-quicklog="PRIVE" class="btn btn-sm btn-secondary btn-pill">+ Prive</button>
          </div>
        </div>

        <div class="grid-3">
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Costs (Range)</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--danger);margin-top:2px;">${j(n.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${X(n.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${j(n.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:15px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${X(n.tokenWriteOffTokens)} tok (${n.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${j(I?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!n.items||n.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${n.items.map((u)=>`
                              <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${u.type==="OP_COST"?"badge-danger":"badge-warning"}">${u.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${$(u.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${$(D(u.occurredAt))}
                                    ${u.accountName?` &middot; ${$(u.accountName)}`:""}
                                    ${u.recipient?` &middot; &rarr; ${$(u.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${j(u.costIdr)}</strong>
                                  ${u.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${X(u.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function FI(I,n){let u=I.txItems||[],i=I.txPagination||{page:1,limit:25,total:0,totalPages:1},O=n?.weightedRates,y=O&&!f0(O)?Number(O.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${P({options:jI,value:I.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${Z({id:"tx-method",options:dI,value:I.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${$(I.txSearch||"")}"
          placeholder="Search Order ID, buyer, recipient, item, account..."
          class="field-input"
          style="max-width:380px;"
        />

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID &amp; Date</th>
                <th>Buyer / Recipient</th>
                <th>Item &amp; Account</th>
                <th>Method</th>
                <th class="num-right">Revenue</th>
                <th class="num-right">Cost</th>
                <th class="num-right">Net Profit</th>
              </tr>
            </thead>
            <tbody>
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((f)=>{let V=f.category==="HIVE"?H0({id:f.orderId,createdAt:f.occurredAt,tokenCost:f.tokenCost,totalNominal:f.grossRevenue},y):null,h=V?V.cogsIdr:f.capitalCostIdr,E=V?V.profitIdr:f.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${$(f.orderId)}</strong>
                                        <span class="badge ${f.category==="HIVE"?"badge-accent":"badge-success"}">${$(f.category)}</span>
                                        ${V?`<span class="badge ${V.era.badgeCls}">${$(V.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${$(D(f.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${$(f.buyer)}</strong>
                                      ${f.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${$(f.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${$(f.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${f.accountName?$(f.accountName):"-"}
                                        ${f.tokenCost>0?` &middot; ${X(f.tokenCost)} tok`:""}
                                        ${f.minecoinsOut>0?` &middot; ${X(f.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${$(f.paymentChannel)}</td>
                                    <td class="num-right mono">${j(f.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${j(h)}</td>
                                    <td class="num-right mono" style="color:${E>=0?"var(--success)":"var(--danger)"};font-weight:800;">${j(E)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${i.page} of ${i.totalPages} &middot; ${X(i.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary btn-pill" ${i.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary btn-pill" ${i.page>=i.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function LI(I,n){let u=n?.accountWallets||(I.accounts||[]).filter((f)=>f.status!=="RETIRED"&&f.status!=="BANNED").map((f)=>({id:f.id,gamertag:f.gamertag,status:f.status,brl:0,tryHist:0,minecoins:0,tokens:f.tokenBalance||0,costumeTokens:f.costumeTokens||0})),i=n?.weightedRates||In,O=n?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:u.reduce((f,k)=>f+(Number(k.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},y=g0(n,I.accounts,I.ledgerEntries);return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <h3 style="margin:0;font-size:15.5px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
              <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${X(y.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
            </div>
            <span class="badge badge-accent mono">Total Stock: ${j(y.totalValueIdr)}</span>
          </div>
          <div class="grid-4">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${$(h0(y.totalBrl))}</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${j(y.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--warning);margin-top:2px;">${X(y.totalMinecoins)} MC</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${j(y.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${X(y.totalTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${j(y.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
              <div class="mono" style="font-size:17px;font-weight:900;margin-top:2px;">${X(y.totalCostumeTokens)} costume</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${X(y.activeAccountsCount)} active accounts</div>
            </div>
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
              <div style="display:flex;gap:6px;">
                <button type="button" data-open-quicklog="FX_DEPOSIT" class="btn btn-sm btn-secondary btn-pill">+ BRL</button>
                <button type="button" data-open-quicklog="TOKEN_CONVERT" class="btn btn-sm btn-secondary btn-pill">+ Tokens</button>
                <button type="button" data-nav-store-subtab="catalog" class="btn btn-sm btn-secondary btn-pill">Manage</button>
              </div>
            </div>
            ${u.length===0?'<div class="surface" style="padding:18px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':u.map((f)=>`
                                <div class="surface" style="padding:16px;">
                                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:8px;">
                                      <strong class="mono" style="font-size:15px;">${$(f.gamertag)}</strong>
                                      ${e(f.status)}
                                    </div>
                                    <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                      ${f.costumeTokens>0?`${X(f.costumeTokens)} costume &middot; `:""}TRY Hist: ${X(f.tryHist)}
                                    </span>
                                  </div>
                                  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${$(h0(f.brl))}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${X(f.minecoins)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${X(f.tokens)}</div>
                                    </div>
                                  </div>
                                </div>
                              `).join("")}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;">Asset Valuation &amp; Latest Restock Rates</h3>
              <div style="font-size:12px;color:var(--text-muted);">Live inventory value calculated from your latest restock batch</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${X(O.minecoinsCount)} &times; Rp ${$(h0(i.minecoinRateIdr))})</span></span>
                <strong class="mono">${j(O.minecoinsIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${X(O.tokensCount)} &times; Rp ${$(h0(i.tokenRateIdr))})</span></span>
                <strong class="mono" style="color:var(--accent-text);">${j(O.tokensIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${$(h0(O.brlCount))} &times; Rp ${$(h0(i.brlRateIdr))})</span></span>
                <strong class="mono" style="color:var(--success);">${j(O.brlIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;color:var(--text-muted);">
                <span>TRY Rate (Archived History)</span>
                <strong class="mono">${i.tryRateIdr!==null&&i.tryRateIdr!==void 0?`Rp ${$(h0(i.tryRateIdr))}`:"Archived"}</strong>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
              <span style="font-weight:700;">Total Live Asset Value</span>
              <strong class="mono" style="font-size:17px;color:var(--warning);">${j(O.totalIdr)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function DI(I,n){let u=n?.monthlyMatrix||[],i=n?.weightedRates?.tokenRateIdr||In.tokenRateIdr,O=Jn(I.calcTokenQty,i,I.calcBaseTokenPrice,I.calcDiscountPercent),y=u2(u,I.priveMonth),f=u.length>0?u.map((k)=>({value:k.month,label:`${k.month} · Net ${j(k.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
      <div class="grid-2">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Price Calculator</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${j(O.unitSellPrice)} / tok (-${O.cleanDiscount}%)</span>
          </div>
          <div class="grid-2" style="gap:10px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Hive Base (Rp / 160 MC)</span>
              <input id="calc-base-price" type="number" min="1000" step="500" value="${O.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Store Discount (%)</span>
              <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${O.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
            </label>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:44px;padding:0;" aria-label="Decrease token quantity">-</button>
            <input id="calc-token-qty" type="number" min="1" max="500" value="${O.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
            <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:44px;padding:0;" aria-label="Increase token quantity">+</button>
          </div>
          <div id="price-calc-results" class="recessed mono" style="padding:14px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            ${I2(O)}
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Safe owner draw vs retained operating capital by month</div>
          </div>
          ${Z({id:"prive-month",options:f,value:y.month,action:"set-prive-month"})}
          <div id="prive-calc-results" class="grid-2" style="gap:10px;">
            ${i2(y)}
          </div>
          <div class="recessed" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
            <span style="color:var(--text-muted);">Total Prive Drawn (All Time)</span>
            <strong class="mono" style="color:var(--warning);">${j(n?.totalWithdrawn||0)}</strong>
          </div>
        </div>
      </div>
    `}function h2(I){let{state:n}=I,u=$0(n),i=n.financeSubTab||"pnl",O=n.financeRange||"all";return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Treasury Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Finance &amp; Treasury</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">
              Bank / Cash Balance <strong class="mono" style="color:var(--text-primary);">${j(u?.bankBalance||0)}</strong> &middot;
              Business Net Worth <strong class="mono" style="color:var(--success);">${j(u?.netWorth||0)}</strong> &middot;
              Capital Injected <strong class="mono">${j(u?.capitalInjected||0)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Reconcile Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay</button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-secondary btn-pill">${g.plus}<span>Quick Log</span></button>
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${g.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <!-- Dedicated Wise Bank & Inventory Cards -->
        ${ZI(n,u)}

        <!-- Finance Sub-Tabs -->
        <div class="subtab-strip no-scrollbar" role="tablist" aria-label="Finance sections">
          ${XI.map((y)=>{let f=i===y.key;return`<button type="button" role="tab" aria-selected="${f?"true":"false"}" data-finance-subtab="${y.key}" class="subtab-pill ${f?"is-active":""}">${$(y.label)}</button>`}).join("")}
        </div>

        ${i==="pnl"?`
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                    <div style="font-size:12.5px;color:var(--text-muted);">
                      Accounting range: <strong style="color:var(--text-primary);">${$(u?.performance?.label||O)}</strong>
                    </div>
                    <div class="surface no-scrollbar" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
                      ${O2.map((y)=>{let f=O===y.key;return`<button type="button" data-set-range="${y.key}" aria-pressed="${f?"true":"false"}" class="btn btn-sm btn-pill ${f?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${y.label}</button>`}).join("")}
                    </div>
                  </div>
                  ${GI(u)}
                  ${QI(u)}
                  ${CI(u)}
                  ${TI(u)}
                  ${UI(u)}
                  ${FI(n,u)}
                `:i==="wallets"?LI(n,u):i==="ledger"?tn(I):DI(n,u)}
      </div>
    `}function $2(I,n){let u=I.querySelector("#finance-view-root");if(!u)return()=>{};let i=null,O=()=>{},y=async()=>{let h=typeof document!=="undefined"?document.activeElement:null,E=h?.id==="tx-search-input",A=E?h.selectionStart:null,z=E?h.selectionEnd:null;n.state.txLoading=!0;try{await S0(n)}catch(N){K(N?.message||"Failed loading transactions","error")}finally{if(n.state.txLoading=!1,n.render(),E){let N=I.querySelector("#tx-search-input");if(N){if(N.focus(),A!==null&&z!==null)N.setSelectionRange(A,z)}}}};u.querySelectorAll("[data-finance-subtab]").forEach((h)=>{h.addEventListener("click",async()=>{let E=h.getAttribute("data-finance-subtab")||"pnl";if(E===(n.state.financeSubTab||"pnl"))return;if(n.state.financeSubTab=E,n.render(),E==="ledger"&&(n.state.ledgerEntries||[]).length===0)try{await C0(n),n.render()}catch{}})}),Xn(u,n,()=>S0(n));let f=s(u,(h,E)=>{if(h==="set-tx-method")n.state.txMethodFilter=E,n.state.txPage=1,y();else if(h==="set-prive-month"){n.state.priveMonth=E;let A=u2($0(n.state)?.monthlyMatrix||[],E),z=u.querySelector("#prive-calc-results");if(z)z.innerHTML=i2(A)}});c(u,"tx-category",(h)=>{n.state.txCategoryFilter=h,n.state.txPage=1,y()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([p0(n),S0(n),C0(n)]),K("Finance & Treasury synced","success")}catch(h){K(h?.message||"Failed syncing finance","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((h)=>{h.addEventListener("click",()=>{N0(n,h.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((h)=>{h.addEventListener("click",()=>{B0(n,h.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#tx-search-input")?.addEventListener("input",(h)=>{n.state.txSearch=h.target.value,n.state.txPage=1,clearTimeout(i),i=setTimeout(()=>{y()},280)}),u.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((n.state.txPage||1)>1)n.state.txPage-=1,y()}),u.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let h=n.state.txPagination?.totalPages||1;if((n.state.txPage||1)<h)n.state.txPage=(n.state.txPage||1)+1,y()});let k=(h,E,A)=>{let z=$0(n.state)?.weightedRates?.tokenRateIdr||In.tokenRateIdr,N=Jn(h??n.state.calcTokenQty,z,E??n.state.calcBaseTokenPrice,A??n.state.calcDiscountPercent);n.state.calcTokenQty=N.cleanQty,n.state.calcBaseTokenPrice=N.cleanBasePrice,n.state.calcDiscountPercent=N.cleanDiscount;let H=u.querySelector("#calc-token-qty");if(H&&Number(H.value)!==N.cleanQty)H.value=String(N.cleanQty);let x=u.querySelector("#calc-rate-badge");if(x)x.textContent=`${j(N.unitSellPrice)} / tok (-${N.cleanDiscount}%)`;let W=u.querySelector("#price-calc-results");if(W)W.innerHTML=I2(N)};u.querySelectorAll("[data-qty-step]").forEach((h)=>{h.addEventListener("click",()=>{let E=Number(h.getAttribute("data-qty-step"))||0;k((Number(n.state.calcTokenQty)||5)+E)})});let V=u.querySelector("#calc-token-qty");if(V?.addEventListener("input",(h)=>{let E=Number(h.target.value);if(!Number.isFinite(E)||E<1)return;k(E)}),V?.addEventListener("blur",()=>{k(n.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",(h)=>{let E=Number(h.target.value);if(!Number.isFinite(E)||E<1000)return;k(n.state.calcTokenQty,E,n.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",(h)=>{let E=Number(h.target.value);if(!Number.isFinite(E)||E<0||E>90)return;k(n.state.calcTokenQty,n.state.calcBaseTokenPrice,E)}),(n.state.financeSubTab||"pnl")==="ledger")O=en(u,n)||(()=>{});return()=>{clearTimeout(i),f(),O()}}var E0=50;function pI(I,n=[]){if(!I||!Array.isArray(n))return!1;return n.some((u)=>u?.type==="PRIVE"&&(u.orderId===I||String(u.description||"").includes(I)))}function k2(I,n,u){let i=String(n||"").trim();if(!i)return u;if(!I||i.includes(I))return i;return`${i} (${I})`}var vI=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function v0(I){if(!I)return!1;return I.status==="REFUND_REQUESTED"||Boolean(I.refundRequestedAt)&&I.status!=="REFUNDED"&&I.status!=="SUCCESS"}function V2(I){if(!I)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(I.status)||v0(I)}function c0(I=[]){return I.filter(V2).length}var z2={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function H2(I){let n=[e(I.status)];if(v0(I)&&I.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function MI(I){let n=I.orderFilter||"ALL",u=(I.orderSearch||"").trim().toLowerCase(),i=I.orderSort||"NEEDS_FIRST";return[...I.orders.filter((y)=>{if(n==="NEEDS_ACTION"){if(!V2(y))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(y.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(y.status))return!1}else if(n==="REFUND_REQUESTED"){if(!v0(y))return!1}else if(n!=="ALL"&&y.status!==n)return!1;if(u){if(![y.id,y.gamertag,y.itemName,y.platformUserId,y.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((y,f)=>{let k=new Date(y.createdAt||0).getTime()||0,V=new Date(f.createdAt||0).getTime()||0;if(i==="HIGHEST")return(Number(f.totalNominal)||0)-(Number(y.totalNominal)||0)||V-k;if(i==="NEEDS_FIRST"){let h=v0(y)&&y.status!=="REFUND_REQUESTED"?2:z2[y.status]||9,E=v0(f)&&f.status!=="REFUND_REQUESTED"?2:z2[f.status]||9;return h-E||V-k}return V-k})}function PI(I,n={}){let u=[],i=I.status,O=pI(I.id,n.ledgerEntries);if(i==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${$(I.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${$(I.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${$(I.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="retry" data-order-id="${$(I.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${$(I.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${$(I.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((v0(I)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(i))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(i))u.push(`<button type="button" data-order-act="refund" data-order-id="${$(I.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="cancel" data-order-id="${$(I.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(i==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),O)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(I.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${$(I.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function A2(I){let n=I?.ledgerEntries||[],u=I?.ledgerRates||I?.financeSummary?.weightedRates;if(n.length>0)return L0(n,u).tokenRateIdr;if(!u||f0(u))return null;return Number(u.tokenRateIdr)||null}function N2(I,n){if(!I)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(n.orderActionSilent),i=H0(I,A2(n));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${$(I.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${$(I.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${i.era.badgeCls}">${$(i.era.shortLabel)}</span>
          ${H2(I)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${$(I.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${$(I.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${$(I.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${$(I.uniqueCode)})</span>
          <strong class="mono">${j(I.totalNominal)}</strong>
        </div>
        ${I.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${$(I.voucherCode)} (-${j(I.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(I.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${$(i.sourceLabel)})</span>
          <span class="mono">${j(i.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${i.profitIdr>=0?"var(--success)":"var(--danger)"};">${j(i.profitIdr)} (${i.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${$(D(I.createdAt))}</span>
        </div>
      </div>

      ${I.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${$(I.failureReason)}</div>`:""}
      ${I.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${$(D(I.refundRequestedAt))}): ${$(I.refundRequestedReason)}</div>`:""}
      ${I.refundNote||I.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${I.refundNote?`Refund Note: ${$(I.refundNote)}`:`Cancel Reason: ${$(I.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${p({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${PI(I,n)}
      </div>
    `}function E2(I){let n=MI(I),u=Math.max(E0,Number(I.orderVisibleCount)||E0),i=n.slice(0,u),O=n.find((k)=>k.id===I.selectedOrderId)||i[0]||null;if(O&&I.selectedOrderId!==O.id)I.selectedOrderId=O.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let y=A2(I),f=Math.max(0,n.length-i.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${X(i.length)} of ${X(n.length)} matching orders</span>
            <span class="mono">Total loaded: ${X((I.orders||[]).length)}</span>
          </div>
          ${i.map((k)=>{let V=O&&O.id===k.id,h=H0(k,y);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${V?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${$(k.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${$(k.id)}</strong>
                            ${H2(k)}
                            <span class="badge ${h.era.badgeCls}">${$(h.era.shortLabel)}</span>
                            <span class="badge badge-muted">${$(k.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${$(k.itemName)} &rarr; <span style="color:var(--accent-text);">${$(k.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${$(D(k.createdAt))} &middot; ${$(k.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${j(k.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(k.tokenCost||0)} tok &middot; COGS ${j(h.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${h.profitIdr>=0?"var(--success)":"var(--danger)"};">${h.profitIdr>=0?"+":""}${j(h.profitIdr)} (${h.marginPercent}%)</div>
                        </div>
                      </div>
                      ${k.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${$(k.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${$(k.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${f>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,f)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${X(n.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${N2(O,I)}
        </div>
      </div>
    `}function wI(I){let n=String(I?.orderId||I?.id||"").trim(),u=n.startsWith("HIVE-");return{id:n,platform:u?"manual_excel":"whatsapp",platformUserId:I.buyer||"-",gamertag:I.recipient||I.buyer||"-",itemName:I.itemName||"Hive Gift",tokenCost:Number(I.tokenCost)||0,uniqueCode:0,totalNominal:Number(I.grossRevenue)||0,capitalCostIdr:Number(I.capitalCostIdr)||0,fulfilledAccountGamertag:I.accountName||null,status:"SUCCESS",createdAt:I.occurredAt}}async function I0(I,n={}){let[u,i]=await Promise.all([C("/api/orders?limit=50",n),C("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),O=[],y=new Set;for(let f of Array.isArray(u?.orders)?u.orders:[]){if(!f?.id||y.has(f.id))continue;y.add(f.id),O.push(f)}if(i&&Array.isArray(i.items)){let f=[...i.items],k=Math.min(20,Math.max(1,Number(i.pagination?.totalPages)||1));if(k>1){let V=[];for(let E=2;E<=k;E+=1)V.push(C(`/api/admin/finance/transactions?range=all&category=HIVE&page=${E}&limit=200`,n).catch(()=>null));let h=await Promise.all(V);for(let E of h)if(Array.isArray(E?.items))f.push(...E.items)}for(let V of f){let h=String(V?.orderId||V?.id||"").trim();if(!h||y.has(h))continue;y.add(h),O.push(wI(V))}}return I.state.orders=O,I.state.orders}function x2(I){let{state:n}=I,u=Array.isArray(n.orders)?n.orders:[],i=c0(u),O=u.filter((A)=>String(A.status||"").toUpperCase()==="SUCCESS"),y=u.filter((A)=>["SUCCESS","FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(String(A.status||"").toUpperCase())).length,f=y>0?Math.round(O.length/y*1000)/10:0,k=O.length>0?Math.round(O.reduce((A,z)=>A+(Number(z.totalNominal)||0),0)/O.length):0,V=u.filter((A)=>A.buyerGamertag&&A.gamertag&&String(A.buyerGamertag).toLowerCase()!==String(A.gamertag).toLowerCase()&&!["CANCELLED","EXPIRED"].includes(String(A.status||"").toUpperCase())).length,h=[{value:"ALL",label:`All (${u.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${i})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],E=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Orders Queue</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Live fulfillment health, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${g.refresh}<span>${n.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div class="grid-4">
          <div class="surface" style="padding:14px 16px;">
            <div style="font-size:12px;color:var(--text-muted);">Success Rate</div>
            <div class="mono" style="font-size:19px;font-weight:900;color:var(--success);margin-top:3px;">${f}%</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${X(O.length)} fulfilled</div>
          </div>
          <div class="surface" style="padding:14px 16px;">
            <div style="font-size:12px;color:var(--text-muted);">Needs Action</div>
            <div class="mono" style="font-size:19px;font-weight:900;color:${i>0?"var(--warning)":"var(--success)"};margin-top:3px;">${X(i)}</div>
            <div style="font-size:11px;color:var(--text-muted);">${i>0?"Failed / Pending / Refund":"Queue healthy"}</div>
          </div>
          <div class="surface" style="padding:14px 16px;">
            <div style="font-size:12px;color:var(--text-muted);">Avg Order Value</div>
            <div class="mono" style="font-size:19px;font-weight:900;margin-top:3px;">${j(k)}</div>
            <div style="font-size:11px;color:var(--text-muted);">Across completed orders</div>
          </div>
          <div class="surface" style="padding:14px 16px;">
            <div style="font-size:12px;color:var(--text-muted);">Gifted Orders</div>
            <div class="mono" style="font-size:19px;font-weight:900;color:var(--purple);margin-top:3px;">${X(V)}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">Of ${X(u.length)} loaded</div>
          </div>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${P({options:h,value:n.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${$(n.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${Z({id:"order-sort",options:E,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${E2(n)}
        </div>
      </div>
    `}function BI(I,n){let u=Boolean(n.state.orderActionSilent),i=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${$(I.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${$(I.itemName)}</strong> &middot; Current: <strong class="mono">${$(I.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${$(I.gamertag)}"
            minlength="3"
            maxlength="16"
            required
            autocomplete="off"
          />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
            <div style="font-size:11.5px;color:var(--text-muted);">Skip WhatsApp notification on re-enqueue</div>
          </div>
          ${p({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;w(i,(O)=>{let y=O.querySelector("#edit-gamertag-input");y?.focus(),y?.select();let f=O.querySelector("#switch-fixtag-silent");f?.addEventListener("click",()=>{u=!u,f.setAttribute("aria-checked",u?"true":"false")});let k=O.querySelector("#edit-gamertag-form"),V=O.querySelector("#btn-save-gamertag");k?.addEventListener("submit",async(h)=>{h.preventDefault();let E=(y?.value||"").trim();if(!vI.test(E)){K("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}V.disabled=!0;try{await q(`/api/orders/${encodeURIComponent(I.id)}/update-gamertag`,{gamertag:E,silent:u}),G(),K(`Updated gamertag for ${I.id} to ${E}`,"success"),await I0(n),n.render()}catch(A){K(A?.message||"Failed updating gamertag","error"),V.disabled=!1}})})}function SI(I,n){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${N2(I,n.state)}
      </div>
    `;w(u,(i)=>{i.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(O)=>{n.state.orderActionSilent=!n.state.orderActionSilent,O.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),i.querySelectorAll("[data-order-act]").forEach((O)=>{O.addEventListener("click",()=>{let y=O.getAttribute("data-order-act"),f=O.getAttribute("data-order-id");G(),Y2(f,y,n)})})})}async function Y2(I,n,u){let i=u.state.orders.find((y)=>y.id===I);if(!i)return;let O=Boolean(u.state.orderActionSilent);if(n==="fixtag"){BI(i,u);return}if(n==="retry"){try{await q(`/api/orders/${encodeURIComponent(i.id)}/retry`,{silent:O}),K(`Order ${i.id} re-enqueued for gifting`,"success"),await I0(u),u.render()}catch(y){K(y?.message||"Retry failed","error")}return}if(n==="paid"){B({title:`Mark ${i.id} Paid?`,message:`This records manual payment for ${i.itemName} (${j(i.totalNominal)}) and queues gifting to ${i.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:y})=>{if(await q(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:y}),K(`Order ${i.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await I0(u),u.render()}});return}if(n==="paid_prive"){B({title:`Mark ${i.id} Paid as Prive?`,message:`Marks ${i.id} (${j(i.totalNominal)}) as paid & queues gifting to ${i.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${i.id})`,showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:y,silent:f})=>{await q(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:f});let k=Math.max(0,Math.round(Number(i.totalNominal)||0));if(k>0)await q("/api/admin/ledger",{type:"PRIVE",description:k2(i.id,y,`Prive (Skipped Payment · ${i.id})`),accountName:null,paymentChannel:"QRIS",cashOut:k});if(K(`Order ${i.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await I0(u),u.render()}});return}if(n==="mark_prive"){B({title:`Mark ${i.id} as Prive?`,message:`Logs a Prive offset of ${j(i.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${i.id} · skipped payment)`,onConfirm:async({note:y})=>{let f=Math.max(0,Math.round(Number(i.totalNominal)||0));if(f>0)await q("/api/admin/ledger",{type:"PRIVE",description:k2(i.id,y,`Prive (Order ${i.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:f});if(K(`Logged ${i.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(n==="complete"){B({title:`Complete ${i.id} Manually?`,message:`Marks ${i.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:y})=>{await q(`/api/orders/${encodeURIComponent(i.id)}/manual-complete`,{silent:y}),K(`Order ${i.id} marked SUCCESS`,"success"),await I0(u),u.render()}});return}if(n==="refund"){B({title:`Mark ${i.id} Refunded?`,message:`Marks ${i.id} (${j(i.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:y,silent:f})=>{await q(`/api/orders/${encodeURIComponent(i.id)}/refund`,{note:y||void 0,silent:f}),K(`Order ${i.id} marked REFUNDED`,"info"),await I0(u),u.render()}});return}if(n==="cancel")B({title:`Cancel ${i.id}?`,message:`Cancels order ${i.id} (${i.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:y,silent:f})=>{await q(`/api/orders/${encodeURIComponent(i.id)}/cancel`,{reason:y||"Cancelled by admin",force:!0,silent:f}),K(`Order ${i.id} cancelled`,"info"),await I0(u),u.render()}})}function W2(I,n){let u=I.querySelector("#orders-view-root");if(!u)return()=>{};let i=u.querySelector("#orders-results"),O=()=>{if(i)i.innerHTML=E2(n.state)},y=s(u,(h,E)=>{if(h==="set-order-sort")n.state.orderSort=E,n.state.orderVisibleCount=E0,O()});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await I0(n),K("Orders synced","success")}catch(h){K(h?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((h)=>{h.addEventListener("click",()=>{n.state.orderFilter=h.getAttribute("data-pill-val"),n.state.orderVisibleCount=E0,n.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(h)=>{n.state.orderSearch=h.target.value,n.state.orderVisibleCount=E0,O()});let V=(h)=>{let E=h.target.closest("[data-orders-more]");if(E){let x=E.getAttribute("data-orders-more");if(x==="ALL")n.state.orderVisibleCount=Math.max(E0,(n.state.orders||[]).length);else{let W=Math.max(E0,Number(n.state.orderVisibleCount)||E0);n.state.orderVisibleCount=W+(Number(x)||50)}O();return}let A=h.target.closest("[data-inspect-order]");if(A){let x=A.getAttribute("data-inspect-order");n.state.selectedOrderId=x;let W=n.state.orders.find((Y)=>Y.id===x);if(W)SI(W,n);return}let z=h.target.closest("[data-order-act]");if(z){let x=z.getAttribute("data-order-act"),W=z.getAttribute("data-order-id");Y2(W,x,n);return}let N=h.target.closest("[data-zw-switch='toggle-order-silent']");if(N){n.state.orderActionSilent=!n.state.orderActionSilent,N.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let H=h.target.closest("[data-select-order]");if(H&&!h.target.closest("button"))n.state.selectedOrderId=H.getAttribute("data-select-order"),O()};return i?.addEventListener("click",V),()=>{y(),i?.removeEventListener("click",V)}}var un=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function cI(I){let n=Math.max(0,Math.floor(Number(I||0)/1000));if(n<60)return`${n}s`;let u=Math.floor(n/60),i=n%60;if(u<60)return i>0?`${u}m ${i}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function On(I,n){let u=Math.max(0,Math.floor((n-Number(I||n))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}function jn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return I.slice(0,10)}}function sI(I){let n=String(I.action||"").toLowerCase(),u=String(I.section||"").toLowerCase(),i=String(I.stage||"browsing").toLowerCase();if(i==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Waiting QRIS payment: ${I.itemName}`:"Waiting for QRIS payment"};if(i==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:I.itemName?`Checkout form: ${I.itemName}`:"Filling checkout form"};if(i==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Order completed: ${I.itemName}`:"Viewing completed receipt"};if(i==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&I.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${I.detail}"`};if(n==="filtering_category"&&I.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${I.detail}`};if(u==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:I.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:I.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function k0(I){let{state:n}=I;n.presenceLoading=!0;try{let u=await C("/api/admin/presence");if(u&&u.success)n.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||120,serverTime:u.serverTime||new Date().toISOString()},n.presenceError=null}catch(u){n.presenceError=u?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function G0(I,n){let{state:u}=I,i=n||u.visitorStatsRange||"24h";u.visitorStatsRange=i,u.visitorStatsLoading=!0;try{let O=await C(`/api/admin/presence/stats?range=${encodeURIComponent(i)}`);if(O&&O.success)u.visitorStats={range:O.range||i,uniqueVisitors:Number(O.uniqueVisitors)||0,newVisitors:Number(O.newVisitors)||0,returningVisitors:Number(O.returningVisitors)||0,frequentVisitors:Number(O.frequentVisitors)||0,returnRatePercent:Number(O.returnRatePercent)||0,todayWibUnique:Number(O.todayWibUnique)||0,byDevice:O.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(O.topRegions)?O.topRegions:[],windows:O.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(O.trend)?O.trend:[],frequentList:Array.isArray(O.frequentList)?O.frequentList:[],serverTime:O.serverTime||new Date().toISOString()},u.visitorStatsError=null}catch(O){u.visitorStatsError=O?.message||"Failed loading visitor analytics"}finally{u.visitorStatsLoading=!1}}async function z0(I){let{state:n}=I,u=n.visitorProfileFilter||"all",i=n.visitorProfileSearch||"";n.visitorProfilesLoading=!0;try{let O=new URLSearchParams({filter:u,limit:"80"});if(i.trim())O.set("search",i.trim());let y=await C(`/api/admin/presence/profiles?${O.toString()}`);if(y&&y.success)n.visitorProfiles={knownCount:Number(y.knownCount)||0,guest24hCount:Number(y.guest24hCount)||0,profiles:Array.isArray(y.profiles)?y.profiles:[],serverTime:y.serverTime||new Date().toISOString()},n.visitorProfilesError=null}catch(O){n.visitorProfilesError=O?.message||"Failed loading Last Seen profiles"}finally{n.visitorProfilesLoading=!1}}function K2(I,n){if(!I||I.length===0)return'<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>';return`
      <div style="display:grid;gap:7px;">
        ${I.map((u)=>`
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${$(u.itemName)}</span>
                        ${e(u.status)}
                        ${n?`<span class="badge badge-warning mono">To: ${$(u.gamertag)}</span>`:""}
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${$(u.id)} &middot; ${$(D(u.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${j(u.totalNominal)}
                    </div>
                  </div>
                `).join("")}
      </div>
    `}async function mI(I){w(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);try{let n=await C(`/api/admin/presence/profiles/${encodeURIComponent(I)}`);if(!n||!n.success||!n.profile){G(),K("Visitor profile not found","error");return}let u=n.profile,i=Array.isArray(n.selfOrders)?n.selfOrders:[],O=Array.isArray(n.giftedOrders)?n.giftedOrders:[],y=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),f=String(u.visitorIds?.[0]||u.profileKey||"").slice(-6).toUpperCase(),k=u.gamertag?u.gamertag:`Guest #${f}`,V=On(new Date(u.lastSeenAt).getTime(),y);w(`
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${$(k)}</h2>
                      <span class="badge ${u.isPermanent?"badge-success":"badge-neutral"}">
                        ${u.isPermanent?"Permanent Gamertag":"24h Web Guest"}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${$(V)} (${$(D(u.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" id="btn-close-profile-modal" class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${X(u.visitCount)}x</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${$(jn(u.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR SELF</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${X(u.selfPaidCount)}/${X(u.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${j(u.selfSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${u.giftOrderCount>0?"var(--warning)":"var(--text-primary)"};">${X(u.giftPaidCount)}/${X(u.giftOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${j(u.giftSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">DEVICE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${u.device==="desktop"?"Desktop":"Mobile"} &middot; ${$(u.country||u.region||"ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${X(u.visitorIds?.length||1)} browser${(u.visitorIds?.length||1)>1?"s":""}</div>
                  </div>
                </div>

                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                    <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${X(O.length)})</span>
                    ${u.giftedRecipients?.length?`<span class="badge badge-warning mono">${$(u.giftedRecipients.join(", "))}</span>`:""}
                  </div>
                  ${K2(O,!0)}
                </div>

                <div>
                  <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                    Purchased for Self (${X(i.length)})
                  </div>
                  ${K2(i,!1)}
                </div>
              </div>
            `,(h)=>{let E=h.querySelector("#btn-close-profile-modal");if(E)E.addEventListener("click",G)})}catch(n){G(),K(n?.message||"Failed loading profile details","error")}}function oI(I,n){let u=I.liveFilter||"ALL",i=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),O=n.visitors.filter((k)=>{if(u==="CHECKOUT")return k.stage==="checkout"||k.stage==="qris"||k.stage==="done";if(u==="BROWSING")return k.stage==="browsing"||k.stage==="history";if(u==="MOBILE")return k.device==="mobile";if(u==="DESKTOP")return k.device==="desktop";return!0}),y=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],f=O.length===0?`
              <div class="surface" style="padding:36px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">
                  ${n.totalOnline===0?"No active visitors right now":"No visitors match this filter"}
                </div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:420px;margin:0 auto;line-height:1.5;">
                  ${n.totalOnline===0?"Visitors appear here automatically within seconds of opening zwush.store and disappear as soon as they close the tab.":"Switch back to All to see everyone currently active on zwush.store."}
                </div>
              </div>
            `:`
              <div style="display:grid;gap:10px;">
                ${O.map((k)=>{let V=sI(k),h=String(k.sessionId||"").slice(-6).toUpperCase(),E=k.gamertag?k.gamertag:`Visitor #${h}`,A=cI(i-(k.firstSeenAt||i)),z=On(k.lastSeenAt,i),N=k.device==="desktop"?"Desktop":"Mobile",H=k.storeMode==="minecoins"?"Minecoins":"The Hive",x=`${k.region||"ID"} • ${k.currency||"IDR"}`,W=k.country&&k.country!==k.region?`<span class="badge badge-neutral mono">${$(k.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${V.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${$(E)}</span>
                                  <span class="badge ${V.badgeCls}">${$(V.badge)}</span>
                                  ${k.orderId?`<span class="badge badge-neutral mono">#${$(k.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${$(V.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${$(z)}</div>
                                <div>On site ${$(A)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${$(H)}</span>
                              <span class="badge badge-neutral mono">${$(x)}</span>
                              ${W}
                              <span class="badge badge-neutral">${$(N)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${$(h)}</span>
                            </div>
                          </div>
                        `}).join("")}
              </div>
            `;return`
      ${I.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${$(I.presenceError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${n.totalOnline>0?"var(--success)":"var(--text-primary)"};">${X(n.totalOnline)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${X(n.byDevice?.mobile||0)} mobile &middot; ${X(n.byDevice?.desktop||0)} desktop</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${X((n.byStage?.browsing||0)+(n.byStage?.history||0))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${X(n.byStoreMode?.hive||0)} Hive &middot; ${X(n.byStoreMode?.minecoins||0)} Minecoins</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.checkout||0)>0?"var(--warning)":"var(--text-primary)"};">${X(n.byStage?.checkout||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.qris||0)>0?"var(--success)":"var(--text-primary)"};">${X(n.byStage?.qris||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${X(n.byStage?.done||0)} just completed</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${y.map((k)=>`
                  <button
                    type="button"
                    data-live-filter="${k.key}"
                    class="btn btn-sm btn-pill ${u===k.key?"btn-primary":"btn-secondary"}"
                  >${$(k.label)}</button>
                `).join("")}
      </div>

      ${f}
    `}function bI(I){let n=I.visitorStatsRange||"24h",u=un.find((x)=>x.key===n)||un[1],i=I.visitorStats;if(!i&&I.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let O=i||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},y=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),f=Array.isArray(O.trend)?O.trend:[],k=Math.max(1,...f.map((x)=>Number(x.uniqueVisitors)||0)),V=f.length>20?5:f.length>12?3:f.length>8?2:1,h=(O.byDevice?.mobile||0)+(O.byDevice?.desktop||0),E=h>0?Math.round((O.byDevice?.mobile||0)/h*100):0,A=h>0?100-E:0,z=Math.max(0,O.uniqueVisitors-O.returningVisitors),N=f.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${f.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${f.map((x,W)=>{let Y=Number(x.uniqueVisitors)||0,d=Y>0?Math.max(8,Math.round(Y/k*100)):3,_=W===0||W===f.length-1||W%V===0,F=Y>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${$(x.label)}: ${Y} unique visitor${Y===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${Y>0&&f.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${Y}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${d}%;border-radius:4px 4px 2px 2px;background:${F};opacity:${Y>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${_?$(x.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,H=O.frequentList.length===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div style="display:grid;gap:8px;">
                ${O.frequentList.map((x)=>{let W=String(x.visitorId||"").slice(-6).toUpperCase(),Y=x.gamertag?x.gamertag:`Guest #${W}`,d=Number(x.visitCount)>=3,_=On(new Date(x.lastSeenAt).getTime(),y),F=jn(x.firstSeenAt),v=x.country||x.region||"ID",Y0=x.device==="desktop"?"Desktop":"Mobile",a=x.profileKey||x.visitorId;return`
                          <button
                            type="button"
                            data-open-profile="${$(a)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${$(Y)}</span>
                                <span class="badge ${d?"badge-warning":"badge-accent"} mono">${d?"Frequent":"Returning"} &middot; ${X(x.visitCount)}x</span>
                                ${x.qrisCount>0?`<span class="badge badge-success mono">${X(x.qrisCount)} QRIS</span>`:""}
                                ${x.checkoutCount>0?`<span class="badge badge-neutral mono">${X(x.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${$(v)}</span>
                                <span class="badge badge-neutral">${$(Y0)}</span>
                                <span class="mono">First seen ${$(F)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${$(_)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `}).join("")}
              </div>
            `;return`
      ${I.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${$(I.visitorStatsError)}</div>`:""}

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${un.map((x)=>`
                <button
                  type="button"
                  data-stats-range="${x.key}"
                  class="btn btn-sm btn-pill ${n===x.key?"btn-primary":"btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${x.label}</button>
              `).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${X(O.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${un.map((x)=>{let W=Number(O.windows?.[x.key])||0,Y=n===x.key;return`
              <button
                type="button"
                data-stats-range="${x.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${Y?"var(--accent)":"var(--border-subtle)"};background:${Y?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${Y?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${x.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${X(W)}</div>
              </button>
            `}).join("")}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${$(u.label)})</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--accent-text);">${X(O.uniqueVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Today WIB: ${X(O.todayWibUnique)}</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">RETURNING (2+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.returningVisitors>0?"var(--success)":"var(--text-primary)"};">${X(O.returningVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${O.returnRatePercent}% return rate</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">FREQUENT (3+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.frequentVisitors>0?"var(--warning)":"var(--text-primary)"};">${X(O.frequentVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Regular visitors</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${n==="all"?"ONE-TIME (1x)":"NEW VISITORS"}</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${X(n==="all"?z:O.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${E}% mobile &middot; ${A}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${$(u.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${X(f.length?Math.max(...f.map((x)=>x.uniqueVisitors||0)):0)}</span>
        </div>
        ${N}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${$(u.label)})</div>
          ${O.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${O.topRegions.map((x)=>`<span class="badge badge-neutral mono">${$(x.region)} &middot; ${X(x.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${$(u.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${X(O.byDevice?.mobile||0)}</strong> (${E}%)</span>
            <span>Desktop <strong class="mono">${X(O.byDevice?.desktop||0)}</strong> (${A}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${E}%;background:var(--accent);"></div>
            <div style="width:${A}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs Gifted purchases (${$(u.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${X(O.frequentList.length)} shown</span>
        </div>
        ${H}
      </div>
    `}function RI(I){let n=I.visitorProfiles,u=I.visitorProfileFilter||"all",i=I.visitorProfileSearch||"";if(!n&&I.visitorProfilesLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;let O=n||{knownCount:0,guest24hCount:0,profiles:[],serverTime:new Date().toISOString()},y=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),f=[{key:"all",label:`All (${X(O.knownCount+O.guest24hCount)})`},{key:"known",label:`Gamertags Permanent (${X(O.knownCount)})`},{key:"guests",label:`Web Guests 24h (${X(O.guest24hCount)})`}],k=O.profiles.length===0?`
              <div class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Players who save their Gamertag are kept permanently with full Self vs Gifted-to-Others order history. Web guests without a Gamertag are kept for 24 hours.
                </div>
              </div>
            `:`
              <div style="display:grid;gap:10px;">
                ${O.profiles.map((V)=>{let h=String(V.visitorIds?.[0]||V.profileKey||"").slice(-6).toUpperCase(),E=V.gamertag?V.gamertag:`Guest #${h}`,A=On(new Date(V.lastSeenAt).getTime(),y),z=D(V.lastSeenAt),N=jn(V.firstSeenAt),H=V.country||V.region||"ID",x=V.device==="desktop"?"Desktop":"Mobile",W=V.visitCount>=3?"badge-warning":V.visitCount>=2?"badge-accent":"badge-neutral",Y=V.giftedRecipients&&V.giftedRecipients.length>0?V.giftedRecipients.slice(0,3).join(", ")+(V.giftedRecipients.length>3?` +${V.giftedRecipients.length-3}`:""):"";return`
                          <button
                            type="button"
                            data-open-profile="${$(V.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${V.isPermanent?"var(--success)":"var(--border-strong)"};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${$(E)}</span>
                                  <span class="badge ${V.isPermanent?"badge-success":"badge-neutral"}">
                                    ${V.isPermanent?"Permanent":"24h Guest"}
                                  </span>
                                  <span class="badge ${W} mono">${X(V.visitCount)}x visits</span>
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${V.selfOrderCount>0?`<span class="badge badge-success mono">Self: ${X(V.selfPaidCount)}/${X(V.selfOrderCount)} (${j(V.selfSpendIdr)})</span>`:""}
                                  ${V.giftOrderCount>0?`<span class="badge badge-warning mono">For Others: ${X(V.giftOrderCount)} &rarr; ${$(Y)}</span>`:""}
                                  ${V.totalOrderCount===0?'<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>':""}
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${$(A)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${$(z)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${$(H)}</span>
                              <span class="badge badge-neutral">${$(x)}</span>
                              <span class="mono">First seen ${$(N)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `}).join("")}
              </div>
            `;return`
      ${I.visitorProfilesError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${$(I.visitorProfilesError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAG PROFILES (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${X(O.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved forever with Self &amp; Gifted orders</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (LAST 24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${X(O.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Auto-cleared after 24h (stats preserved)</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${f.map((V)=>`
                    <button
                      type="button"
                      data-profile-filter="${V.key}"
                      class="btn btn-sm btn-pill ${u===V.key?"btn-primary":"btn-secondary"}"
                    >${$(V.label)}</button>
                  `).join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="input"
          value="${$(i)}"
          placeholder="Search gamertag or guest ID..."
          style="max-width:240px;height:34px;font-size:12.5px;"
        />
      </div>

      ${k}
    `}function J2(I){let{state:n}=I,u=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},i=n.liveSubTab==="stats"?"stats":n.liveSubTab==="profiles"?"profiles":"live",O=n.liveRefreshMs??5000,y=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],f=i==="stats"?n.visitorStatsLoading:i==="profiles"?n.visitorProfilesLoading:n.presenceLoading,k=i==="stats"?"First-party unique visitors, WIB daily totals, and returning repeat visitor analytics":i==="profiles"?"Permanent Last Seen for Gamertag players (Self vs Gifted purchases) & 24h recent web guests":`Real-time 60s heartbeats + instant action updates from zwush.store (auto-expires after ${u.ttlSeconds}s)`;return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
                <h1 style="margin:0;font-size:17px;font-weight:900;letter-spacing:-0.01em;">Live Storefront &amp; Traffic</h1>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">
                ${$(k)}
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${i==="live"?`
                        <div style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                          ${y.map((V)=>`
                                    <button
                                      type="button"
                                      data-live-refresh="${V.ms}"
                                      class="btn btn-sm btn-pill ${O===V.ms?"btn-primary":"btn-ghost"}"
                                      style="height:28px;padding:0 10px;font-size:11.5px;"
                                    >${V.label}</button>
                                  `).join("")}
                        </div>
                      `:""}
              <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary" ${f?"disabled":""}>
                ${g.refresh}<span>${f?"Syncing...":"Refresh"}</span>
              </button>
            </div>
          </div>

          <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);align-self:flex-start;flex-wrap:wrap;">
            <button
              type="button"
              data-live-subtab="live"
              class="btn btn-sm btn-pill ${i==="live"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 13px;font-size:12px;"
            >Live Now (${X(u.totalOnline)})</button>
            <button
              type="button"
              data-live-subtab="stats"
              class="btn btn-sm btn-pill ${i==="stats"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 13px;font-size:12px;"
            >Traffic &amp; Returning</button>
            <button
              type="button"
              data-live-subtab="profiles"
              class="btn btn-sm btn-pill ${i==="profiles"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 13px;font-size:12px;"
            >Last Seen</button>
          </div>
        </div>

        ${i==="stats"?bI(n):i==="profiles"?RI(n):oI(n,u)}
      </div>
    `}function X2(I,n){let{state:u,render:i}=n,O=null,y=async(h)=>{let E=h.target.closest("[data-open-profile]");if(E){let W=E.getAttribute("data-open-profile");if(W)mI(W);return}let A=h.target.closest("[data-live-subtab]");if(A){let W=A.getAttribute("data-live-subtab"),Y=W==="stats"?"stats":W==="profiles"?"profiles":"live";if(u.liveSubTab!==Y){if(u.liveSubTab=Y,i(),Y==="stats")await G0(n);else if(Y==="profiles")await z0(n);else await k0(n);if(u.authenticated&&u.activeTab==="live")i()}return}let z=h.target.closest("[data-stats-range]");if(z){let W=z.getAttribute("data-stats-range")||"24h";if(u.visitorStatsRange!==W||!u.visitorStats){if(u.visitorStatsRange=W,i(),await G0(n,W),u.authenticated&&u.activeTab==="live")i()}return}let N=h.target.closest("[data-profile-filter]");if(N){let W=N.getAttribute("data-profile-filter")||"all";if(u.visitorProfileFilter!==W){if(u.visitorProfileFilter=W,i(),await z0(n),u.authenticated&&u.activeTab==="live")i()}return}let H=h.target.closest("[data-live-filter]");if(H){u.liveFilter=H.getAttribute("data-live-filter")||"ALL",i();return}let x=h.target.closest("[data-live-refresh]");if(x){u.liveRefreshMs=Number(x.getAttribute("data-live-refresh"))||0,i();return}if(h.target.closest("#btn-live-refresh-now")){if(u.liveSubTab==="stats"){if(await Promise.all([G0(n),k0(n)]),i(),u.visitorStatsError)K(u.visitorStatsError,"error")}else if(u.liveSubTab==="profiles"){if(await Promise.all([z0(n),k0(n)]),i(),u.visitorProfilesError)K(u.visitorProfilesError,"error")}else if(await k0(n),i(),u.presenceError)K(u.presenceError,"error")}},f=(h)=>{if(h.target&&h.target.id==="last-seen-search"){if(u.visitorProfileSearch=h.target.value||"",O)clearTimeout(O);O=setTimeout(async()=>{if(await z0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="profiles"){i();let E=document.getElementById("last-seen-search");if(E)E.focus(),E.setSelectionRange(E.value.length,E.value.length)}},320)}};I.addEventListener("click",y),I.addEventListener("input",f);let k=null,V=u.liveRefreshMs??5000;if(V>0&&u.liveSubTab==="live")k=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live"||u.liveSubTab!=="live")return;if(await k0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="live")i()},V);return()=>{if(I.removeEventListener("click",y),I.removeEventListener("input",f),O)clearTimeout(O);if(k)clearInterval(k)}}function lI(I=[]){let n=Array.isArray(I)?I:[],u=n.length;if(u===0)return{total:0,successCount:0,failedOrRefunded:0,successRate:0,refundFailRate:0,giftedCount:0,giftedRate:0,repeatRate:0,topProducts:[],topBuyers:[],avgDailyTokens:0};let i=0,O=0,y=0,f=0,k=0,h=Date.now()-2592000000,E=new Map,A=new Map;for(let d of n){let _=String(d?.status||"").toUpperCase(),F=_==="SUCCESS",v=["FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(_),Y0=["CANCELLED","EXPIRED","REFUNDED"].includes(_);if(F)i+=1;if(v)y+=1;if(F||v)O+=1;let a=String(d?.gamertag||"").trim(),W0=String(d?.buyerGamertag||"").trim(),M0=Boolean(W0&&a&&W0.toLowerCase()!==a.toLowerCase());if(M0&&!Y0)f+=1;let P0=new Date(d?.createdAt||0).getTime()||0,K0=Number(d?.totalNominal)||0,U0=Number(d?.tokenCost)||0;if(F&&P0>=h&&U0>0)k+=U0;if(!Y0&&K0>0){let o=String(d?.itemName||"Unknown Item").trim(),O0=E.get(o)||{itemName:o,qty:0,revenue:0};O0.qty+=1,O0.revenue+=K0,E.set(o,O0)}if(F){let o=(W0||a||String(d?.platformUserId||"Guest")).trim(),O0=o.toLowerCase(),b=A.get(O0)||{gamertag:o,selfCount:0,giftCount:0,totalSpend:0,lastAt:d?.createdAt||null};if(M0)b.giftCount+=1;else b.selfCount+=1;if(b.totalSpend+=K0,P0>(new Date(b.lastAt||0).getTime()||0))b.lastAt=d?.createdAt||b.lastAt;A.set(O0,b)}}let z=Array.from(E.values()).reduce((d,_)=>d+_.revenue,0),N=Array.from(E.values()).sort((d,_)=>_.revenue-d.revenue||_.qty-d.qty).slice(0,5).map((d)=>({...d,share:z>0?Math.max(4,Math.round(d.revenue/z*100)):0})),H=Array.from(A.values()),x=H.filter((d)=>d.selfCount+d.giftCount>=2).length,W=H.sort((d,_)=>_.totalSpend-d.totalSpend||_.selfCount+_.giftCount-(d.selfCount+d.giftCount)).slice(0,5),Y=n.filter((d)=>!["CANCELLED","EXPIRED","REFUNDED"].includes(String(d?.status||"").toUpperCase())).length;return{total:u,successCount:i,failedOrRefunded:y,successRate:O>0?Math.round(i/O*1000)/10:0,refundFailRate:O>0?Math.round(y/O*1000)/10:0,giftedCount:f,giftedRate:Y>0?Math.round(f/Y*1000)/10:0,repeatRate:H.length>0?Math.round(x/H.length*1000)/10:0,topProducts:N,topBuyers:W,avgDailyTokens:k/30}}function rI(I,n,u){let i=I?.windows||{},O={day:{key:"24h",label:"24H Unique",val:Number(I?.todayWibUnique??i["24h"])||0},week:{key:"7d",label:"7D Unique",val:Number(i["7d"])||0},month:{key:"30d",label:"30D Unique",val:Number(i["30d"])||0},year:{key:"1y",label:"1Y Unique",val:Number(i["1y"])||0},all:{key:"all",label:"All-Time Unique",val:Number(i.all)||0}},y=O[n]||O.all,f=y.val,k=f>0&&u>0?Math.min(100,Math.round(u/f*1000)/10):0;return{label:y.label,unique:f,cvr:k,returnRate:Number(I?.returnRatePercent)||0}}function aI(I,n){let u=(I.visitorProfiles?.profiles||[]).filter((i)=>i?.isKnown&&i?.gamertag);if(u.length>0)return u.map((i)=>({gamertag:i.gamertag,online:Boolean(i.isOnline),selfCount:Number(i.selfOrderCount)||0,giftCount:Number(i.giftedOrderCount)||0,totalSpend:(Number(i.selfTotalNominal)||0)+(Number(i.giftedTotalNominal)||0),visits:Number(i.visitCount)||0,lastAt:i.lastSeenAt||null})).sort((i,O)=>O.totalSpend-i.totalSpend||O.visits-i.visits).slice(0,5);return n.map((i)=>({...i,online:!1,visits:0}))}function j2(I){let{state:n}=I,u=$0(n),i=u?.performance||{label:"All Time",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0},O=c0(n.orders||[]),y=Number(u?.channels?.QRIS)||0,f=g0(u,n.accounts,n.ledgerEntries),k=lI(n.orders||[]),V=Number(n.presence?.totalOnline)||0,h=(Number(n.presence?.byStage?.checkout)||0)+(Number(n.presence?.byStage?.qris)||0),E=rI(n.visitorStats,n.financeRange||"all",Number(i.salesCount)||0),A=k.avgDailyTokens>0&&f.totalTokens>0?Math.round(f.totalTokens/k.avgDailyTokens):null,z=f.totalTokens<=0?"0 tok":A!==null?`~${A}d runway (${X(f.totalTokens)} tok)`:`${X(f.totalTokens)} tok ready`,N=[...n.orders||[]].sort((Y,d)=>(new Date(d.createdAt||0).getTime()||0)-(new Date(Y.createdAt||0).getTime()||0)).slice(0,5),H=aI(n,k.topBuyers),x=(u?.categories||[]).filter((Y)=>Y.code==="HIVE"||Y.code==="COIN"),W=n.hiveEventSale||null;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Executive Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Business Overview</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${$(i.label)} &middot; ${n.maintenance?.active?"Maintenance Mode":"Storefront Live"} &middot;
              <span class="mono" style="color:var(--accent-text);font-weight:700;">${X(V)} online</span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
              ${g.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${g.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <!-- Operational Alerts Strip -->
        <div class="no-scrollbar" style="display:flex;align-items:center;gap:8px;overflow-x:auto;padding-bottom:2px;">
          ${O>0?`<button type="button" data-nav="orders" data-nav-order-filter="NEEDS_ACTION" class="badge badge-warning" style="padding:7px 13px;font-size:12px;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--warning);"></span>
                       <span>${X(O)} Order(s) Need Action</span>
                     </button>`:`<button type="button" data-nav="orders" class="badge badge-success" style="padding:7px 13px;font-size:12px;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--success);"></span>
                       <span>All Orders Clear</span>
                     </button>`}
          ${y>0?`<button type="button" data-open-balance-sync="transfer" class="badge badge-accent mono" style="padding:7px 13px;font-size:12px;">
                       GoPay QRIS ${j(y)} ready to settle
                     </button>`:`<button type="button" data-nav="finance" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;">
                       Treasury: ${j(u?.bankBalance||0)}
                     </button>`}
          <button type="button" data-nav-finance-subtab="wallets" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;">
            Stock: ${$(z)}
          </button>
          <button type="button" data-nav="live" class="badge badge-info" style="padding:7px 13px;font-size:12px;">
            <span class="${V>0?"live-pulse-dot":""}" style="width:7px;height:7px;border-radius:99px;background:var(--info);"></span>
            <span>${X(V)} Live${h>0?` · ${h} Checkout`:""}</span>
          </button>
          ${W?.enabled?`<button type="button" data-nav-store-subtab="promos" class="badge badge-purple" style="padding:7px 13px;font-size:12px;">
                       Event: ${$(W.eventName||"Hive Sale")} (-${Number(W.discountPercent)||0}%)
                     </button>`:""}
        </div>

        <!-- Core Business KPI Strip -->
        <div class="grid-4">
          <div class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Gross Revenue</span>
              <span class="badge badge-muted" style="font-size:10.5px;">${$(i.label)}</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;">${j(i.grossRevenue)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">AOV <strong style="color:var(--text-secondary);">${j(i.aov)}</strong></div>
          </div>

          <button type="button" data-nav="finance" class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;text-align:left;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Net Profit</span>
              <span class="badge ${i.netProfit>=0?"badge-success":"badge-danger"} mono" style="font-size:10.5px;">${i.marginPercent}%</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;color:${i.netProfit>=0?"var(--success)":"var(--danger)"};">${j(i.netProfit)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">COGS ${j(i.capitalCost)}</div>
          </button>

          <button type="button" data-nav="orders" class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;text-align:left;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Completed Sales</span>
              <span class="badge badge-info mono" style="font-size:10.5px;">${k.successRate}% ok</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;">${X(i.salesCount)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Repeat ${k.repeatRate}% &middot; Gifted ${k.giftedRate}%</div>
          </button>

          <button type="button" data-nav="live" class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;text-align:left;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${$(E.label)}</span>
              <span class="badge badge-purple mono" style="font-size:10.5px;">${E.cvr}% CVR</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;">${X(E.unique)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${E.returnRate}% returning &middot; ${X(V)} live</div>
          </button>
        </div>

        <!-- Business Intelligence Row: Sales Performance + Top Products & Mix -->
        <div class="grid-split">
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${f2(I)}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div>
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Selling Products</h2>
                <div style="font-size:12px;color:var(--text-muted);">Ranked by revenue from loaded orders</div>
              </div>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">P&amp;L &rarr;</button>
            </div>

            ${k.topProducts.length===0?'<div class="recessed" style="padding:16px;font-size:12.5px;color:var(--text-muted);text-align:center;">No completed orders yet to rank products.</div>':`<div style="display:flex;flex-direction:column;gap:11px;">
                         ${k.topProducts.map((Y)=>`
                                   <div style="display:flex;flex-direction:column;gap:5px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;">
                                       <div class="truncate">
                                         <strong>${$(Y.itemName)}</strong>
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;"> &middot; ${X(Y.qty)}x</span>
                                       </div>
                                       <span class="mono" style="font-weight:800;flex-shrink:0;">${j(Y.revenue)}</span>
                                     </div>
                                     <div style="width:100%;height:7px;border-radius:999px;background:var(--bg-recessed);overflow:hidden;">
                                       <div style="width:${Y.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </div>
                                 `).join("")}
                       </div>`}

            ${x.length>0?`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--border);">
                         ${x.map((Y)=>`
                                   <div class="recessed" style="padding:10px 12px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11.5px;color:var(--text-muted);">
                                       <span>${$(Y.label)}</span>
                                       <strong class="mono">${Y.revenueSharePercent}%</strong>
                                     </div>
                                     <div class="mono" style="font-size:14px;font-weight:800;margin-top:3px;">${j(Y.grossRevenue)}</div>
                                   </div>
                                 `).join("")}
                       </div>`:""}
          </div>
        </div>

        <!-- Operations & Customer Intelligence Row -->
        <div class="grid-split">
          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div>
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Recent Orders</h2>
                <div style="font-size:12px;color:var(--text-muted);">
                  Fulfillment <strong class="mono" style="color:var(--success);">${k.successRate}%</strong> &middot;
                  Refund/Fail <strong class="mono" style="color:var(--danger);">${k.refundFailRate}%</strong>
                </div>
              </div>
              <button type="button" data-nav="orders" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">Open Queue &rarr;</button>
            </div>

            ${N.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No orders loaded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${N.map((Y)=>{let d=Boolean(Y.buyerGamertag&&Y.gamertag&&String(Y.buyerGamertag).toLowerCase()!==String(Y.gamertag).toLowerCase());return`
                                   <button type="button" data-nav-order-id="${$(Y.id)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <strong class="truncate" style="font-size:13.5px;">${$(Y.itemName)}</strong>
                                         ${d?'<span class="badge badge-purple" style="font-size:10px;padding:1px 7px;">GIFT</span>':""}
                                       </div>
                                       <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         ${$(Y.gamertag)} &middot; ${$(Y.id)} &middot; ${$(d0(Y.createdAt))}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                                       <strong class="mono" style="font-size:13.5px;">${j(Y.totalNominal)}</strong>
                                       ${e(Y.status)}
                                     </div>
                                   </button>
                                 `}).join("")}
                       </div>`}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div>
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Repeat Buyers</h2>
                <div style="font-size:12px;color:var(--text-muted);">Self vs gifted purchases &amp; LTV</div>
              </div>
              <button type="button" data-nav-live-subtab="profiles" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">Last Seen &rarr;</button>
            </div>

            ${H.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No buyer profiles recorded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${H.map((Y)=>`
                                   <button type="button" data-nav-live-subtab="profiles" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;">
                                         ${Y.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${$(Y.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${X(Y.selfCount)}x &middot; Gifted ${X(Y.giftCount)}x${Y.visits>0?` &middot; ${X(Y.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13.5px;color:var(--accent-text);">${j(Y.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${$(d0(Y.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}
          </div>
        </div>
      </div>
    `}function d2(I,n){let u=I.querySelector("#home-view-root");if(!u)return()=>{};return Xn(u,n),u.querySelectorAll("[data-open-quicklog]").forEach((i)=>{i.addEventListener("click",()=>{N0(n,i.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((i)=>{i.addEventListener("click",()=>{B0(n,i.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.allSettled([p0(n),k0(n),G0(n),z0(n)]),K("Business overview synced","success")}catch(i){K(i?.message||"Failed syncing business overview","error")}finally{n.state.financeLoading=!1,n.render()}}),()=>{}}var _2=5242880,tI=new Set(["image/jpeg","image/png","image/webp"]),dn="https://zwush.store",q2=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],eI=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function T2(I){return String(I||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function s0(I={},n=dn){let u=String(n||dn).trim().replace(/\/+$/,"")||dn,i=String(I?.targetMode||"ITEM").toUpperCase(),O=new URLSearchParams;if(i==="ITEM"){let k=String(I?.itemName||"").trim();if(k)O.set("item",k)}else if(i==="BANNER"){let k=String(I?.bannerId||"1").trim()||"1";O.set("banner",k)}else if(i==="CATEGORY"){let k=String(I?.category||"").trim(),V=String(I?.searchQuery||"").trim(),h=String(I?.sort||"").trim();if(k&&k!=="all")O.set("category",k);if(V)O.set("q",V);if(h)O.set("sort",h)}let y=T2(I?.voucherCode);if(y)O.set("voucher",y);if(I?.openCheckout&&i==="ITEM")O.set("checkout","1");let f=O.toString();return f?`${u}/?${f}`:`${u}/`}function U2(I={}){let n=Array.isArray(I.catalogItems)?I.catalogItems:[],u=Array.isArray(I.banners)?I.banners:[],i=u.find((O)=>O?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:i?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function u0(I){let n=U2(I);if(!I.linkGen||typeof I.linkGen!=="object")I.linkGen=n;let u=I.linkGen;if(!u.itemName&&!u._itemEdited&&n.itemName)u.itemName=n.itemName;if(!u.bannerId&&n.bannerId)u.bannerId=n.bannerId;return u}async function g2(I,n="Copied to clipboard"){try{await navigator.clipboard.writeText(I),K(n,"success")}catch{K("Copy failed; select URL manually","warning")}}function nu(I){let n="=".repeat((4-I.length%4)%4),u=(I+n).replace(/-/g,"+").replace(/_/g,"/"),i=window.atob(u),O=new Uint8Array(i.length);for(let y=0;y<i.length;++y)O[y]=i.charCodeAt(y);return O}function Z2(I){if(!I)return"";let n=new Uint8Array(I),u="";for(let i=0;i<n.byteLength;i++)u+=String.fromCharCode(n[i]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Iu(I){return new Promise((n,u)=>{let i=new FileReader;i.onload=()=>{let O=String(i.result||""),y=O.indexOf(","),f=y>=0?O.slice(y+1):O;n({imageBase64:f,imageMimetype:I.type,previewUrl:O})},i.onerror=()=>u(new Error("Failed reading image file")),i.readAsDataURL(I)})}async function _n(I,n={}){if(!I)throw new Error("No file selected");if(!tI.has(I.type))throw new Error("Image must be JPEG, PNG, or WebP");if(I.size>_2)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(n.maxDimension)||1280),i=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let O="";try{O=URL.createObjectURL(I);let y=await new Promise((V,h)=>{let E=new Image;E.onload=()=>V(E),E.onerror=()=>h(new Error("Image decode failed")),E.src=O}),f=y.naturalWidth||y.width||0,k=y.naturalHeight||y.height||0;if(f>0&&k>0){let V=Math.min(1,u/Math.max(f,k)),h=Math.max(1,Math.round(f*V)),E=Math.max(1,Math.round(k*V)),A=V<1,z=document.createElement("canvas");z.width=h,z.height=E;let N=z.getContext("2d");if(N){N.imageSmoothingEnabled=!0,N.imageSmoothingQuality="high",N.drawImage(y,0,0,h,E);let H=z.toDataURL("image/webp",i);if(H.startsWith("data:image/webp;base64,")){let x=H.slice(23),W=Math.floor(x.length*3/4);if((A||W<I.size*0.95)&&W<=_2)return{imageBase64:x,imageMimetype:"image/webp",previewUrl:H}}}}}catch{}finally{if(O)URL.revokeObjectURL(O)}}return Iu(I)}function uu(){if(typeof navigator==="undefined")return"Admin Browser";let I=navigator.userAgent||"";if(/Android/i.test(I))return"Android PWA";if(/iPhone|iPad/i.test(I))return"iOS Device";if(/Linux/i.test(I))return"Linux Desktop";if(/Windows/i.test(I))return"Windows Desktop";if(/Mac/i.test(I))return"Mac Desktop";return"Admin Browser"}async function iu(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let I=await navigator.serviceWorker.getRegistration();if(!I)return null;let n=await I.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function U(I){let[n,u,i,O,y,f,k,V,h,E,A,z,N]=await Promise.allSettled([C("/api/accounts?includeArchived=true"),C("/api/admin/maintenance"),C("/api/vouchers/status"),C("/api/vouchers"),C("/api/banners/admin"),C("/api/catalog"),C("/api/admin/push/vapid-public-key"),C("/api/admin/push/subscriptions"),iu(),C("/api/admin/theme"),C("/api/admin/catalog/minecoins"),C("/api/admin/catalog/hive"),C("/api/admin/hive-sale")]),{state:H}=I;if(n.status==="fulfilled")H.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],H.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(u.status==="fulfilled")H.maintenance=u.value.maintenance||{active:!1,reason:null};if(i.status==="fulfilled")H.globalDiscount=Number(i.value.discountPercent)||0;if(O.status==="fulfilled")H.vouchers=Array.isArray(O.value.vouchers)?O.value.vouchers:[];if(y.status==="fulfilled")H.banners=Array.isArray(y.value.banners)?y.value.banners:[];if(f.status==="fulfilled")H.catalogItems=Array.isArray(f.value.items)?f.value.items:[];if(k.status==="fulfilled")H.vapid={publicKey:k.value.publicKey||"",configured:Boolean(k.value.configured)};if(V.status==="fulfilled")H.pushSubscriptions=Array.isArray(V.value.subscriptions)?V.value.subscriptions:[];if(h.status==="fulfilled")H.localPushEndpoint=h.value;if(E.status==="fulfilled")H.storefrontTheme=E.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(A.status==="fulfilled")H.minecoinProducts=Array.isArray(A.value.products)?A.value.products:[],H.minecoinsError=null;else H.minecoinsError=A.reason?.message||"Failed loading Minecoins catalog";if(z.status==="fulfilled")H.adminHiveItems=Array.isArray(z.value.items)?z.value.items:[],H.adminHiveSummary=z.value.summary||null,H.adminHiveError=null;else H.adminHiveError=z.reason?.message||"Failed loading Hive catalog";if(N.status==="fulfilled"&&N.value?.hiveSale)H.hiveEventSale=N.value.hiveSale}function Ou(I){let n=Boolean(I.showArchivedAccounts),u=I.accounts.filter((y)=>n?!0:y.status!=="RETIRED"&&y.status!=="BANNED"),i=I.accountsSummary?.totalTokens??0,O=I.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${X(i)} tok</strong>
              &middot; ${O} archived
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-accounts" class="btn btn-sm btn-secondary" ${I.accountsRefreshing?"disabled":""}>
              ${I.accountsRefreshing?"Syncing...":"Refresh All"}
            </button>
            <button type="button" id="btn-add-account" class="btn btn-sm btn-primary">+ Add MS Account</button>
          </div>
        </div>

        <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Show Archived (Retired / Banned)</span>
          ${p({id:"switch-show-archived",checked:n,label:"Show Archived Accounts"})}
        </div>

        ${u.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${u.map((y)=>{let f=y.status==="RETIRED"||y.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${f?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${$(y.gamertag)}</strong>
                                      ${e(y.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${$(d0(y.lastSyncedAt))}
                                      ${y.costumeTokens>0?` &middot; ${X(y.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${y.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${$(y.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${X(y.tokenBalance)} tok</strong>
                                </div>
                                ${!f?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${$(y.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${$(y.id)}" class="btn btn-sm btn-secondary">${y.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${$(y.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${$(y.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${$(D(y.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function yu(I){let n=I.maintenance||{active:!1,reason:null},i=[0,5,10,15,20,25,30].map((O)=>({value:String(O),label:`${O}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${n.active?`Active (${$(n.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${p({id:"switch-maintenance",checked:Boolean(n.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${$(n.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${n.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${$(D(n.nextScheduledSyncAt))} (${$(n.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(I.globalDiscount)||0}%</strong>
          </div>
          ${P({options:i,value:String(I.globalDiscount||0),action:"set-discount"})}
          <form id="form-custom-discount" style="display:flex;gap:8px;align-items:center;">
            <input id="input-custom-discount" type="number" min="0" max="90" value="${Number(I.globalDiscount)||0}" class="field-input mono" style="max-width:120px;" />
            <button type="submit" class="btn btn-sm btn-secondary">Apply % (0–90)</button>
          </form>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" id="btn-sync-catalog" class="btn btn-secondary" style="flex:1;">Sync Hive Catalog</button>
          <button type="button" id="btn-sync-marketplace" class="btn btn-secondary" style="flex:1;">Sync Marketplace Images</button>
        </div>
      </div>
    `}function fu(I){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${I.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${I.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${I.vouchers.map((n)=>{let u=n.discountType==="PERCENT"?`${n.discountValue}%`:j(n.discountValue),i=n.maxUses?`${n.usedCount}/${n.maxUses}`:`${n.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${$(n.code)}</strong>
                                      <span class="badge badge-accent mono">${$(u)}</span>
                                      <span class="badge ${n.active?"badge-success":"badge-muted"}">${n.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${$(i)}
                                      ${n.expiresAt?` &middot; Expires ${$(D(n.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${p({checked:Boolean(n.active),label:`Toggle voucher ${n.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${$(n.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${$(s0({targetMode:"VOUCHER_ONLY",voucherCode:n.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${$(n.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${$(n.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function hu(I){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Banners</h3>
            <div style="font-size:12px;color:var(--text-muted);">${I.banners.length} promo banner(s) on storefront carousel</div>
          </div>
          <button type="button" id="btn-new-banner" class="btn btn-sm btn-primary">+ New Banner</button>
        </div>

        <!-- Banners List -->
        ${I.banners.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No carousel banners configured yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${I.banners.map((n)=>`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${n.resolvedImageUrl?`<img src="${$(n.resolvedImageUrl)}" alt="${$(n.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${$(n.title)}</strong>
                                      ${n.badge?`<span class="badge badge-accent">${$(n.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${$(n.actionType)}${n.actionValue?`: ${$(n.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${p({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${$(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${$(s0({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${$(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${$(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function $u(I){let n=u0(I),u=q2.some((Y)=>Y.value===n.targetMode)?n.targetMode:"ITEM",i=Array.isArray(I.catalogItems)?I.catalogItems:[],O=Array.isArray(I.banners)?I.banners:[],y=Array.isArray(I.vouchers)?I.vouchers:[],f=String(n.itemSearch||"").trim().toLowerCase(),k=f?i.filter((Y)=>String(Y?.name||"").toLowerCase().includes(f)):i,V=k.length>0?k.slice(0,60).map((Y)=>({value:Y.name,label:`${Y.name} (${Y.tokenCost} tok)`})):[{value:"",label:i.length===0?"Catalog not loaded yet":"No matching catalog items"}],h=[{value:"1",label:"First Active Banner (1)"},...O.map((Y)=>({value:Y.id,label:`#${Y.sortOrder} · ${Y.title}${Y.enabled?"":" (DISABLED)"}`}))],E=new Set;for(let Y of i){let d=String(Y?.categoryId||Y?.category||"").trim().toLowerCase();if(d)E.add(d)}let A=[{value:"",label:"All Categories"},...Array.from(E).sort().map((Y)=>({value:Y,label:Y.charAt(0).toUpperCase()+Y.slice(1)}))],z=[...y].sort((Y,d)=>Number(Boolean(d?.active))-Number(Boolean(Y?.active))),N=[{value:"",label:"No voucher"},...z.map((Y)=>{let d=Y.discountType==="PERCENT"?`${Y.discountValue}%`:j(Y.discountValue);return{value:Y.code,label:`${Y.code} (${d})${Y.active?"":" · INACTIVE"}`}})],H=T2(n.voucherCode);if(H&&!N.some((Y)=>Y.value===H))N.push({value:H,label:`${H} (Custom)`});let x=s0(n),W="";if(u==="ITEM")W=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${$(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${Z({id:"lg-item-select",options:V,value:n.itemName||V[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${$(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")W=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${Z({id:"lg-banner-select",options:h,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")W=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${Z({id:"lg-category-select",options:A,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${$(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${Z({id:"lg-sort-select",options:eI,value:n.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else W=`
          <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
            Shows a floating voucher notice banner at the top of <strong>zwush.store</strong> and auto-applies the promo code as soon as the buyer picks any item.
          </div>
        `;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Link Generator</h3>
            <div style="font-size:12px;color:var(--text-muted);">Build shareable zwush.store deep-links with spotlight glow, promo banner &amp; voucher autofill</div>
          </div>
          <button type="button" id="btn-lg-reset" class="btn btn-sm btn-ghost">Reset</button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${P({options:q2,value:u,action:"lg-mode"})}
        </div>

        ${W}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${Z({id:"lg-voucher-select",options:N,value:H,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${$(n.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${u==="ITEM"?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${p({id:"lg-switch-checkout",checked:Boolean(n.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${$(x)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${$(x)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function ku(I){let n=_0(),u=I.vapid||{configured:!1,publicKey:""},i=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,O=Boolean(I.localPushEndpoint);return`
      <div class="grid-2">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;">Admin Security &amp; Theme</h3>
              <div style="font-size:12px;color:var(--text-muted);">4–8 digit PIN session (30-day sliding cookie)</div>
            </div>
            <button type="button" id="btn-logout-vault" class="btn btn-sm btn-danger">Lock Vault</button>
          </div>

          <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Light Theme</div>
              <div style="font-size:11.5px;color:var(--text-muted);">Matches zwush-web dark/light tokens</div>
            </div>
            ${p({id:"switch-store-theme",checked:n==="light",label:"Light Theme"})}
          </div>

          <form id="form-change-pin" style="display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12.5px;font-weight:700;">Change Admin PIN</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;">
              <input id="pin-current" type="password" inputmode="numeric" minlength="4" maxlength="8" placeholder="Current PIN" class="field-input mono" required />
              <input id="pin-next" type="password" inputmode="numeric" minlength="4" maxlength="8" placeholder="New PIN (4–8)" class="field-input mono" required />
              <input id="pin-confirm" type="password" inputmode="numeric" minlength="4" maxlength="8" placeholder="Confirm PIN" class="field-input mono" required />
            </div>
            <button type="submit" id="btn-change-pin" class="btn btn-primary">Update Admin PIN</button>
          </form>
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;">Native Web Push (VAPID)</h3>
              <div style="font-size:12px;color:var(--text-muted);">
                ${!u.configured?"Server VAPID keys not configured":!i?"Browser PushManager unavailable":O?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${p({id:"switch-push-device",checked:O,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!i||Boolean(I.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${I.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':I.pushSubscriptions.map((y)=>{let f=I.localPushEndpoint&&y.endpoint===I.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${$(y.deviceLabel)}</strong>
                                      ${f?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${$(y.lastUsedAt?d0(y.lastUsedAt):d0(y.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${$(y.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var zu=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function F2(I){let n=String(I||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function Vu(I){let n=I.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(n.event||"default").toLowerCase(),i=n.fxEnabled!==!1;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${$(u.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${zu.map((O)=>{let y=u===O.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${$(O.value)}"
                  class="theme-option-card ${y?"is-selected":""}"
                  aria-pressed="${y?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${O.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${O.icon} ${$(O.label)}</strong>
                    ${y?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${$(O.desc)}</div>
                </button>
              `}).join("")}
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:13px;font-weight:700;">Seasonal Particle FX (Adaptive 1GB RAM)</div>
            <div style="font-size:11.5px;color:var(--text-muted);">
              ${i?"Enabled — automatically scales down on low-RAM phones":"Disabled — static seasonal decor only"}
            </div>
          </div>
          ${p({id:"switch-sf-theme-fx",checked:i,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function Hu(I){let n=Array.isArray(I.minecoinProducts)?I.minecoinProducts:[],u=n.filter((i)=>i.active&&i.availabilityStatus==="AVAILABLE").length;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Custom Minecoins Catalog</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              ${n.length} product(s) configured &middot; ${u} live on <span class="mono">Top Up Minecoins</span>
            </div>
          </div>
          <button type="button" id="btn-new-minecoin" class="btn btn-sm btn-primary">+ New Minecoins</button>
        </div>

        ${I.minecoinsError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${$(I.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:n.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.map((i)=>{let O=i.originalPrice>i.rupiahPrice&&i.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${i.resolvedImageUrl?`<img src="${$(i.resolvedImageUrl)}" alt="${$(i.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${$(i.name)}</strong>
                                        ${i.badge?`<span class="badge badge-accent">${$(i.badge)}</span>`:""}
                                        ${F2(i.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${i.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${X(i.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${j(i.rupiahPrice)}</strong>
                                        ${O?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${j(i.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${p({checked:Boolean(i.active&&i.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${i.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${$(i.id)}"`})}
                                    <button type="button" data-mc-edit="${$(i.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${$(i.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function Au(I){let n=Array.isArray(I.adminHiveItems)?I.adminHiveItems:[],u=I.adminHiveSummary||{total:n.length,active:n.filter((h)=>h.active&&h.availabilityStatus==="AVAILABLE").length,expired:n.filter((h)=>h.availabilityStatus==="EXPIRED").length,soldOut:n.filter((h)=>h.availabilityStatus==="SOLD_OUT").length,hidden:n.filter((h)=>h.availabilityStatus==="HIDDEN").length,customized:n.filter((h)=>h.hasCustomImage||h.customName||h.customCategory||h.customNote).length},i=I.hiveCatalogFilter||"ALL",O=String(I.hiveCatalogSearch||"").trim().toLowerCase(),y=Number(I.hiveCatalogLimit)||24,f=n.filter((h)=>{if(i==="AVAILABLE"&&!(h.active&&h.availabilityStatus==="AVAILABLE"))return!1;if(i==="EXPIRED"&&h.availabilityStatus!=="EXPIRED")return!1;if(i==="SOLD_OUT"&&h.availabilityStatus!=="SOLD_OUT")return!1;if(i==="HIDDEN"&&h.availabilityStatus!=="HIDDEN")return!1;if(i==="CUSTOMIZED"&&!(h.hasCustomImage||h.customName||h.customCategory||h.customNote))return!1;if(O){if(!`${h.name} ${h.displayName||""} ${h.category} ${h.effectiveCategory||""} ${h.customNote||""}`.toLowerCase().includes(O))return!1}return!0}),k=f.slice(0,y),V=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${f.length} shown</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input
            id="input-hive-catalog-search"
            type="search"
            class="field-input"
            value="${$(I.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${P({options:V,value:i,action:"hive-cat-filter"})}
        </div>

        ${I.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${$(I.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:k.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${k.map((h)=>{let E=Boolean(h.hasCustomImage||h.customName||h.customCategory||h.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!h.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${h.resolvedImageUrl?`<img src="${$(h.resolvedImageUrl)}" alt="${$(h.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${$(h.displayName)}</strong>
                                      ${F2(h.availabilityStatus)}
                                      ${E?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${h.customName?`<span class="mono">Hive: ${$(h.name)}</span> &middot; `:""}
                                      <span>${$(h.effectiveCategory)}</span> &middot;
                                      <span class="mono">${X(h.tokenCost)} tok</span> &middot;
                                      <span class="mono">${j(h.rupiahPrice)}</span>
                                      ${h.soldCount>0?` &middot; ${X(h.soldCount)} sold`:""}
                                    </div>
                                    ${h.deactivatedAt&&h.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${$(D(h.deactivatedAt))}</div>`:""}
                                    ${h.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${$(h.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${$(h.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                   </div>`}

        ${f.length>k.length?`<button type="button" id="btn-hive-catalog-more" class="btn btn-sm btn-secondary">
                     Show more (${f.length-k.length} remaining)
                   </button>`:""}
      </div>
    `}function L2(I){let n=Math.max(0,Math.floor(Number(I)||0)),u=Math.floor(n/86400),i=Math.floor(n%86400/3600),O=Math.floor(n%3600/60);if(u>0)return`${u}d ${i}h`;if(i>0)return`${i}h ${O}m`;return`${O}m ${n%60}s`}function D2(I){let n=String(I.level||"info").toLowerCase(),u=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",i=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",O=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",y="";try{y=new Date(I.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{y=String(I.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${$(y)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${i};color:${O};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${$(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${$(I.message||"")}</span>
    </div>`}function Nu(I){let n=Array.isArray(I.serverLogs)?I.serverLogs:[],u=I.serverLogsLevel||"all",i=(I.serverLogsQuery||"").trim().toLowerCase(),O=Boolean(I.serverLogsLive),y=I.serverLogsMeta||null,f=n.filter((V)=>{if(u!=="all"&&String(V.level||"info").toLowerCase()!==u)return!1;if(i&&!String(V.message||"").toLowerCase().includes(i))return!1;return!0}),k=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${O?"badge-success":"badge-muted"}">${O?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${y?`Uptime ${$(L2(y.uptimeSec))} · RAM ${$(String(y.memoryMb??"-"))} MB · ${$(String(y.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" id="btn-logs-toggle-live" class="btn btn-sm ${O?"btn-danger":"btn-primary"}">${O?"Pause Live":"Start Live"}</button>
            <button type="button" id="btn-logs-refresh" class="btn btn-sm btn-secondary">Refresh</button>
            <button type="button" id="btn-logs-copy" class="btn btn-sm btn-secondary">Copy</button>
            <button type="button" id="btn-logs-clear" class="btn btn-sm btn-ghost">Clear</button>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${P({options:k,value:u,action:"logs-level"})}
          </div>
          <input
            id="input-logs-search"
            type="search"
            class="field-input mono"
            value="${$(I.serverLogsQuery||"")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${I.serverLogsError?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${$(I.serverLogsError)}</div>`:""}

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${f.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${I.serverLogsLoading?"Loading server logs...":n.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:f.map(D2).join("")}
        </div>
      </div>
    `}function Eu(I){let n=I.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},u=Array.isArray(n.itemNames)?n.itemNames:[],i=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},O=new Set(u.map((z)=>String(z).toLowerCase())),y=Array.isArray(I.adminHiveItems)&&I.adminHiveItems.length>0?I.adminHiveItems.filter((z)=>z.active):Array.isArray(I.catalogItems)?I.catalogItems:[],f=new Map(y.map((z)=>[String(z.name||"").toLowerCase(),z])),k=String(I.hiveSaleSearch||"").trim().toLowerCase(),V=k?y.filter((z)=>String(z.name||"").toLowerCase().includes(k)):y,h=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],E=[20,25,33,50],A=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0)));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Sale (Display Harga Normal &amp; Diskon Event)</h3>
              <span class="badge ${n.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${n.enabled&&u.length>0?`LIVE · -${A}% (${u.length} item)`:"OFF"}
              </span>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Khusus tampilan frontend saja (harga asli backend/QRIS tetap 100% dari token hasil sync gibot, mis. 7 tok / 15 tok).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${p({id:"switch-hive-sale-showcase",checked:n.showShowcase!==!1,label:"Etalase Promo"})}
            ${p({id:"switch-hive-sale-enabled",checked:Boolean(n.enabled),label:"Enable Hive Event Sale"})}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${$(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${h.map((z)=>`<button type="button" data-hive-sale-preset-name="${$(z)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${$(z)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${A}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${E.map((z)=>`<button type="button" data-hive-sale-preset-pct="${z}" class="btn btn-sm ${A===z?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${z}%</button>`).join("")}
            </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Teks Subjudul Etalase Promo (Opsional)</span>
            <input
              id="input-hive-sale-subtitle"
              type="text"
              class="field-input"
              maxlength="180"
              value="${$(n.showcaseSubtitle||"")}"
              placeholder="Kosongkan untuk teks default: Diskon dobel! The Hive turun {pct}%, di Zwush makin murah lagi."
            />
          </label>
          <div style="font-size:11px;color:var(--text-muted);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;">
            <span>Gunakan <code class="mono">{pct}</code> untuk otomatis isi angka diskon event. Kosongkan jika ingin pakai teks otomatis 5 bahasa.</span>
            ${n.showcaseSubtitle?'<button type="button" id="btn-hive-sale-reset-subtitle" class="btn btn-sm btn-ghost" style="font-size:11px;padding:2px 8px;">Reset ke Default</button>':""}
          </div>
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:12.5px;">Item Terpilih &amp; Custom Harga Normal Display (${u.length} item)</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" id="btn-hive-sale-select-ranks" class="btn btn-sm btn-secondary" style="font-size:11px;">+ Semua Rank</button>
              <button type="button" id="btn-hive-sale-clear-items" class="btn btn-sm btn-ghost" style="font-size:11px;">Hapus Pilihan</button>
            </div>
          </div>

          ${u.length>0?`<div style="display:flex;flex-direction:column;gap:8px;">
                       ${u.map((z)=>{let N=f.get(String(z).toLowerCase())||null,H=N?.tokenCost??null,x=Number(N?.originalPrice)||0,W=Number(N?.rupiahPrice)||0,Y=x>0&&A>0&&A<80?Math.round(x/(1-A/100)/1000)*1000:x,d=i[z]??i[Object.keys(i).find((_)=>_.toLowerCase()===z.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${$(z)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${H!==null?`Synced: ${H} tok · `:""}${W>0?`Real Zwush: ${j(W)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${$(z)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${d!==""&&Number(d)>0?Number(d):""}"
                                         placeholder="${Y>0?`Auto ${Y}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${$(z)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item dipilih. Klik "+ Semua Rank" atau pilih item dari daftar di bawah.</div>'}

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${$(I.hiveSaleSearch||"")}"
            placeholder="Cari item Hive untuk ditambahkan (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:160px;overflow-y:auto;padding-top:2px;">
            ${V.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':V.slice(0,60).map((z)=>{let N=O.has(String(z.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${$(z.name)}" class="btn btn-sm ${N?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${N?"✓ ":"+ "}${$(z.displayName||z.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Kosongkan Harga Normal untuk hitung otomatis dari % event. Harga jual asli QRIS tetap dari backend (tidak pernah diubah).
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Diskon Event</button>
        </div>
      </div>
    `}var xu=[{key:"catalog",label:"Catalog & Accounts"},{key:"promos",label:"Theme & Promos"},{key:"controls",label:"Store Controls"},{key:"system",label:"Logs & Security"}];function p2(I){let{state:n}=I,u=n.storeSubTab||"catalog",i=u==="promos"?`
              ${Vu(n)}
              ${Eu(n)}
              <div class="grid-2">
                ${fu(n)}
                ${hu(n)}
              </div>
              ${$u(n)}
            `:u==="controls"?yu(n):u==="system"?`
              ${Nu(n)}
              ${ku(n)}
            `:`
              ${Ou(n)}
              ${Hu(n)}
              ${Au(n)}
            `;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Store &amp; Settings</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Catalog, gift accounts, seasonal themes, promos, live Docker logs &amp; security</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${g.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="subtab-strip no-scrollbar" role="tablist" aria-label="Store sections">
          ${xu.map((O)=>{let y=u===O.key;return`<button type="button" role="tab" aria-selected="${y?"true":"false"}" data-store-subtab="${O.key}" class="subtab-pill ${y?"is-active":""}">${$(O.label)}</button>`}).join("")}
        </div>

        ${i}
      </div>
    `}function Yu(I){w(`
        <div id="ms-login-box" style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Add Microsoft Gift Account</h3>
            <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
          </div>
          <div id="ms-login-status" style="display:flex;flex-direction:column;gap:10px;">
            <div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>
            <div style="font-size:13px;color:var(--text-secondary);">Starting headless gibot device-code flow (up to 20s)...</div>
          </div>
        </div>
        `,async(n)=>{let u=n.querySelector("#ms-login-status");try{let i=await q("/api/accounts/login",{});if(!n.isConnected)return;let O=i.fullUrl||i.verificationUri||"https://www.microsoft.com/link",y=typeof i.loginBrowserUrl==="string"&&i.loginBrowserUrl?i.loginBrowserUrl:"";u.innerHTML=`
                  ${y?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${$(y)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${$(i.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${$(O)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${y?"btn-secondary":"btn-primary"}">${y?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(y),K("Proxied login link copied","success")}catch{K("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.userCode||""),K("Device code copied","success")}catch{K("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await U(I),I.render(),G(),K("Accounts refreshed","success")})}catch(i){if(!n.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${$(i?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function C2(I,n){let u=Boolean(I),i=I?.discountType||"PERCENT",O=I?Boolean(I.active):!0,y=j0(I?.expiresAt),f=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?`Edit Voucher ${$(I.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${$(I?.code||"")}" ${u?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${P({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:i,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${$(I?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${I?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${$(y)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${p({id:"v-active-switch",checked:O,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;w(f,(k)=>{let V=k.querySelector("#v-val-label");c(k,"v-type",(h)=>{if(i=h,V)V.textContent=i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),k.querySelector("#v-active-switch")?.addEventListener("click",(h)=>{O=!O,h.currentTarget.setAttribute("aria-checked",O?"true":"false")}),k.querySelector("#voucher-modal-form")?.addEventListener("submit",async(h)=>{h.preventDefault();let E=k.querySelector("#v-code").value.trim().toUpperCase(),A=Number(k.querySelector("#v-val").value),z=k.querySelector("#v-max").value.trim(),N=k.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(E)){K("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(i==="PERCENT"&&(A<1||A>90)){K("Percentage discount must be 1–90%","error");return}if(i==="FLAT"&&A<1000){K("Flat discount must be at least Rp 1.000","error");return}let H={discountType:i,discountValue:A,maxUses:z?Number(z):null,expiresAt:N?new Date(N).toISOString():null},x=k.querySelector("#v-submit");x.disabled=!0;try{if(u)await R(`/api/vouchers/${encodeURIComponent(E)}`,{...H,active:O}),K(`Updated voucher ${E}`,"success");else await q("/api/vouchers",{code:E,...H}),K(`Created voucher ${E}`,"success");G(),await U(n),n.render()}catch(W){K(W?.message||"Failed saving voucher","error"),x.disabled=!1}})})}function G2(I,n){let u=Boolean(I),i=I?.actionType||"NONE",O=I?Boolean(I.enabled):!0,y=I?.imageUrl?"url":"upload",f=null,k=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],V=(n.state.catalogItems||[]).map((E)=>({value:E.name,label:`${E.name} (${E.tokenCost} tok)`})),h=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${$(I?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${$(I?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${$(I?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${$(I?.ctaLabel||"")}" placeholder="Lihat Item Promo" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${I?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${Z({id:"b-action-type",options:k,value:i,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${$(I?.actionValue||"")}" placeholder="${i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${i==="EVENT_SALE"||i==="NONE"?"disabled":""} />
            ${V.length>0?`<div id="b-item-picker-wrap" style="display:${i==="ITEM"?"block":"none"};margin-top:4px;">
                         ${Z({id:"b-item-picker",options:V,value:I?.actionValue||V[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${P({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:y,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${y==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${y==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${$(I?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${p({id:"b-enabled-switch",checked:O,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;w(h,(E)=>{let A=E.querySelector("#b-item-picker-wrap"),z=E.querySelector("#b-action-val"),N=E.querySelector("#b-img-upload-box"),H=E.querySelector("#b-img-url-box"),x=s(E,(W,Y)=>{if(W==="set-banner-act"){if(i=Y,A)A.style.display=i==="ITEM"?"block":"none";if(z){let d=i==="NONE"||i==="EVENT_SALE";if(z.disabled=d,z.placeholder=i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",d)z.value=""}}else if(W==="pick-banner-item"&&z)z.value=Y});return c(E,"b-img-mode",(W)=>{if(y=W,N)N.style.display=y==="upload"?"block":"none";if(H)H.style.display=y==="url"?"block":"none"}),E.querySelector("#b-img-file")?.addEventListener("change",async(W)=>{let Y=W.target.files?.[0];if(!Y){f=null;return}try{f=await _n(Y),K(`Image ready (${Math.round(Y.size/1024)} KB)`,"info")}catch(d){f=null,W.target.value="",K(d?.message||"Invalid image","error")}}),E.querySelector("#b-enabled-switch")?.addEventListener("click",(W)=>{O=!O,W.currentTarget.setAttribute("aria-checked",O?"true":"false")}),E.querySelector("#banner-modal-form")?.addEventListener("submit",async(W)=>{W.preventDefault();let Y={title:E.querySelector("#b-title").value.trim(),subtitle:E.querySelector("#b-subtitle").value.trim()||null,badge:E.querySelector("#b-badge").value.trim()||null,ctaLabel:E.querySelector("#b-cta").value.trim()||null,actionType:i,actionValue:i==="NONE"||i==="EVENT_SALE"?null:z.value.trim()||null,sortOrder:Number(E.querySelector("#b-sort").value)||0,enabled:O};if(y==="upload"){if(f)Y.imageBase64=f.imageBase64,Y.imageMimetype=f.imageMimetype;else if(!u){K("Please upload a banner image or switch to HTTPS URL","error");return}}else{let _=E.querySelector("#b-img-url").value.trim();if(_)Y.imageUrl=_;else if(!u){K("Please enter an https:// image URL","error");return}}let d=E.querySelector("#b-submit");d.disabled=!0;try{if(u)await R(`/api/banners/${encodeURIComponent(I.id)}`,Y),K("Banner updated","success");else await q("/api/banners",Y),K("Banner created","success");G(),await U(n),n.render()}catch(_){K(_?.message||"Failed saving banner","error"),d.disabled=!1}}),x})}async function Wu(I){let{state:n}=I;if(!("serviceWorker"in navigator)||!("PushManager"in window)){K("Web Push is not supported in this browser","error");return}n.pushBusy=!0,I.render();try{let u=await navigator.serviceWorker.ready,i=await u.pushManager.getSubscription();if(i){let O=i.endpoint;await i.unsubscribe();let y=n.pushSubscriptions.find((f)=>f.endpoint===O);if(y)await V0(`/api/admin/push/subscriptions/${encodeURIComponent(y.id)}`);n.localPushEndpoint=null,K("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){K("Notification permission denied by browser","warning");return}let y=n.vapid?.publicKey;if(!y){K("VAPID public key is not configured on backend","error");return}let f=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:nu(y)}),k=Z2(f.getKey("p256dh")),V=Z2(f.getKey("auth"));await q("/api/admin/push/subscribe",{endpoint:f.endpoint,keys:{p256dh:k,auth:V},deviceLabel:uu(),userAgent:navigator.userAgent}),n.localPushEndpoint=f.endpoint,K("Web Push enabled on this device","success")}await U(I)}catch(u){K(u?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,I.render()}}async function Ku(I,n,u){let i=u.state.accounts.find((O)=>O.id===I);if(!i)return;if(n==="refresh"){try{await q(`/api/accounts/${encodeURIComponent(I)}/refresh`,{}),K(`Refreshed ${i.gamertag}`,"success"),await U(u),u.render()}catch(O){K(O?.message||`Failed refreshing ${i.gamertag}`,"error")}return}if(n==="toggle"){let O=i.status==="DISABLED"?"ACTIVE":"DISABLED";try{await R(`/api/accounts/${encodeURIComponent(I)}`,{status:O}),K(`${i.gamertag} set to ${O}`,"success"),await U(u),u.render()}catch(y){K(y?.message||"Failed updating account status","error")}return}if(n==="retire"){B({title:`Archive ${i.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:O})=>{await q(`/api/accounts/${encodeURIComponent(I)}/retire`,O?{note:O}:{}),K(`${i.gamertag} archived (RETIRED)`,"info"),await U(u),u.render()}});return}if(n==="ban")B({title:`Ban ${i.gamertag} (BANNED)?`,message:`Marks ${i.gamertag} BANNED, zeros its token balance (${i.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:O})=>{await q(`/api/accounts/${encodeURIComponent(I)}/ban`,O?{note:O}:{}),K(`${i.gamertag} marked BANNED`,"info"),await U(u),u.render()}})}function v2(I,n){let u=I.querySelector("#store-view-root");if(!u)return()=>{};u.querySelectorAll("[data-store-subtab]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-store-subtab")||"catalog";if(N===(n.state.storeSubTab||"catalog"))return;n.state.storeSubTab=N,n.render()})});let i=()=>{let z=u0(n.state),N=s0(z),H=u.querySelector("#lg-url-preview");if(H)H.textContent=N;let x=u.querySelector("#btn-lg-open");if(x)x.setAttribute("href",N)},O=s(u,(z,N)=>{let H=u0(n.state);if(z==="lg-set-item"){H.itemName=N||"",H._itemEdited=!0;let x=u.querySelector("#lg-item-input");if(x)x.value=H.itemName;i()}else if(z==="lg-set-banner")H.bannerId=N||"1",i();else if(z==="lg-set-category")H.category=N||"",i();else if(z==="lg-set-sort")H.sort=N||"",i();else if(z==="lg-set-voucher"){H.voucherCode=N||"";let x=u.querySelector("#lg-voucher-input");if(x)x.value=H.voucherCode;i()}});c(u,"lg-mode",(z)=>{let N=u0(n.state);N.targetMode=z||"ITEM",n.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(z)=>{let N=u0(n.state),H=z.target.selectionStart,x=z.target.selectionEnd;N.itemSearch=z.target.value,n.render();let W=I.querySelector("#lg-item-search");if(W){if(W.focus(),H!==null&&x!==null)W.setSelectionRange(H,x)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(z)=>{let N=u0(n.state);N.itemName=z.target.value,N._itemEdited=!0,i()}),u.querySelector("#lg-search-input")?.addEventListener("input",(z)=>{let N=u0(n.state);N.searchQuery=z.target.value,i()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(z)=>{let N=u0(n.state);N.voucherCode=z.target.value,i()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let z=u0(n.state);z.openCheckout=!z.openCheckout,n.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let z=s0(u0(n.state));g2(z,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=U2(n.state),n.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-copy-store-url");if(N)g2(N,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await U(n),n.render(),K("Store settings synced","success")}catch(z){K(z?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let z=await q("/api/accounts/refresh-all?includeArchived=true",{});K(`Refreshed ${z.refreshed??0} account(s)${z.failed?` (${z.failed} failed)`:""}`,"success"),await U(n)}catch(z){K(z?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{Yu(n)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),u.querySelectorAll("[data-acc-act]").forEach((z)=>{z.addEventListener("click",()=>{Ku(z.getAttribute("data-acc-id"),z.getAttribute("data-acc-act"),n)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let z=!n.state.maintenance?.active,N=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let H=await q("/api/admin/maintenance",{active:z,reason:N});n.state.maintenance=H.maintenance,n.render(),K(`Maintenance mode ${z?"ON":"OFF"}`,z?"warning":"success")}catch(H){K(H?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let z=Boolean(n.state.maintenance?.active),N=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let H=await q("/api/admin/maintenance",{active:z,reason:N});n.state.maintenance=H.maintenance,n.render(),K("Maintenance reason saved","success")}catch(H){K(H?.message||"Failed saving reason","error")}});let y=async(z)=>{let N=Math.trunc(Number(z));if(!Number.isFinite(N)||N<0||N>90){K("Discount must be 0% to 90%","error");return}try{let H=await q("/api/vouchers/discount",{percent:N});n.state.globalDiscount=Number(H.discountPercent??N),n.render(),K(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(H){K(H?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((z)=>{z.addEventListener("click",()=>{y(z.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(z)=>{z.preventDefault();let N=u.querySelector("#input-custom-discount")?.value;y(N)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(z)=>{let N=z.currentTarget;N.disabled=!0;try{let H=await C("/api/catalog/sync");K(H.message||"Catalog sync started","success")}catch(H){K(H?.message||"Catalog sync failed","error")}finally{N.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(z)=>{let N=z.currentTarget;N.disabled=!0;try{await q("/api/catalog/sync-marketplace",{}),K("Marketplace images enriched","success"),await U(n),n.render()}catch(H){K(H?.message||"Marketplace sync failed","error")}finally{N.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>C2(null,n)),u.querySelectorAll("[data-voucher-edit]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-voucher-edit"),H=n.state.vouchers.find((x)=>x.code===N);if(H)C2(H,n)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-voucher-code"),H=n.state.vouchers.find((x)=>x.code===N);if(!H)return;try{await R(`/api/vouchers/${encodeURIComponent(N)}`,{active:!H.active}),K(`Voucher ${N} ${!H.active?"activated":"deactivated"}`,"success"),await U(n),n.render()}catch(x){K(x?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-voucher-del");B({title:`Delete Voucher ${N}?`,message:`Permanently deletes voucher ${N} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await V0(`/api/vouchers/${encodeURIComponent(N)}`),K(`Voucher ${N} deleted`,"info"),await U(n),n.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>G2(null,n)),u.querySelectorAll("[data-banner-edit]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-banner-edit"),H=n.state.banners.find((x)=>x.id===N);if(H)G2(H,n)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-banner-id"),H=n.state.banners.find((x)=>x.id===N);if(!H)return;try{await R(`/api/banners/${encodeURIComponent(N)}`,{enabled:!H.enabled}),K(`Banner "${H.title}" ${!H.enabled?"enabled":"disabled"}`,"success"),await U(n),n.render()}catch(x){K(x?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-banner-del"),H=n.state.banners.find((x)=>x.id===N);B({title:`Delete Banner "${H?.title||N}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await V0(`/api/banners/${encodeURIComponent(N)}`),K("Banner deleted","info"),await U(n),n.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{$n(_0()==="light"?"dark":"light"),n.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(z)=>{z.preventDefault();let N=u.querySelector("#pin-current").value.trim(),H=u.querySelector("#pin-next").value.trim(),x=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(N)||!/^\d{4,8}$/.test(H)){K("PIN must be 4 to 8 digits","error");return}if(H!==x){K("New PIN and confirmation do not match","error");return}let W=u.querySelector("#btn-change-pin");W.disabled=!0;try{await q("/api/admin/auth/change-pin",{currentPin:N,newPin:H}),K("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(Y){K(Y?.message||"Failed changing PIN","error")}finally{W.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{Wu(n)}),u.querySelectorAll("[data-push-del]").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-push-del");try{await V0(`/api/admin/push/subscriptions/${encodeURIComponent(N)}`),K("Removed push subscription","info"),await U(n),n.render()}catch(H){K(H?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(z)=>{let N=z.currentTarget;N.disabled=!0;try{let H=await q("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});K(`Test push dispatched (${H.sent??0} sent, ${H.failed??0} failed)`,"success")}catch(H){K(H?.message||"Failed sending test push","error")}finally{N.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-sf-theme-event")||"default",H=n.state.storefrontTheme?.fxEnabled!==!1;try{let x=await q("/api/admin/theme",{event:N,fxEnabled:H});n.state.storefrontTheme=x.theme||{event:N,fxEnabled:H},n.render(),K(`Storefront theme set to ${N.toUpperCase()}`,"success")}catch(x){K(x?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let z=n.state.storefrontTheme?.event||"default",N=n.state.storefrontTheme?.fxEnabled===!1;try{let H=await q("/api/admin/theme",{event:z,fxEnabled:N});n.state.storefrontTheme=H.theme||{event:z,fxEnabled:N},n.render(),K(`Storefront particle FX ${N?"enabled":"disabled"}`,"success")}catch(H){K(H?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>Q2(null,n)),u.querySelectorAll("[data-mc-edit]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-mc-edit"),H=(n.state.minecoinProducts||[]).find((x)=>x.id===N);if(H)Q2(H,n)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-mc-id"),H=(n.state.minecoinProducts||[]).find((W)=>W.id===N);if(!H)return;let x=!(H.active&&H.availabilityStatus==="AVAILABLE");try{await R(`/api/admin/catalog/minecoins/${encodeURIComponent(N)}`,{active:x,availabilityStatus:x?"AVAILABLE":"HIDDEN"}),K(`Minecoins "${H.name}" ${x?"published":"hidden"}`,"success"),await U(n),n.render()}catch(W){K(W?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-mc-del"),H=(n.state.minecoinProducts||[]).find((x)=>x.id===N);B({title:`Delete Minecoins "${H?.name||N}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await V0(`/api/admin/catalog/minecoins/${encodeURIComponent(N)}`),K("Minecoins product deleted","info"),await U(n),n.render()}})})}),c(u,"hive-cat-filter",(z)=>{n.state.hiveCatalogFilter=z||"ALL",n.state.hiveCatalogLimit=24,n.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(z)=>{let N=z.target.selectionStart,H=z.target.selectionEnd;n.state.hiveCatalogSearch=z.target.value,n.state.hiveCatalogLimit=24,n.render();let x=I.querySelector("#input-hive-catalog-search");if(x){if(x.focus(),N!==null&&H!==null)x.setSelectionRange(N,H)}}),u.querySelector("#btn-hive-catalog-more")?.addEventListener("click",()=>{n.state.hiveCatalogLimit=(Number(n.state.hiveCatalogLimit)||24)+36,n.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-hive-item-edit"),H=(n.state.adminHiveItems||[]).find((x)=>x.id===N);if(H)Ju(H,n)})});let f=null,k=!1,V=!1,h=()=>{let z=u.querySelector("#server-logs-terminal"),N=u.querySelector("#logs-meta-line"),H=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],x=n.state.serverLogsLevel||"all",W=(n.state.serverLogsQuery||"").trim().toLowerCase(),Y=H.filter((d)=>{if(x!=="all"&&String(d.level||"info").toLowerCase()!==x)return!1;if(W&&!String(d.message||"").toLowerCase().includes(W))return!1;return!0});if(N&&n.state.serverLogsMeta){let d=n.state.serverLogsMeta;N.textContent=`Uptime ${L2(d.uptimeSec)} · RAM ${d.memoryMb??"-"} MB · ${d.totalBuffered??H.length} lines buffered (secrets redacted)`}if(z){let d=z.scrollHeight-z.scrollTop-z.clientHeight<48;if(z.innerHTML=Y.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${H.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:Y.map(D2).join(""),d)z.scrollTop=z.scrollHeight}},E=async({incremental:z=!1}={})=>{if(k||V)return;V=!0;try{let N=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],H=z&&N.length>0?N[N.length-1].id||0:0,x=new URLSearchParams({limit:"300"});if(H>0)x.set("after",String(H));let W=await C(`/api/admin/logs?${x.toString()}`);if(k)return;let Y=Array.isArray(W.logs)?W.logs:[];if(z&&H>0){if(Y.length>0){let d=[...N,...Y];n.state.serverLogs=d.length>600?d.slice(d.length-600):d}}else n.state.serverLogs=Y;n.state.serverLogsMeta={latestId:W.latestId||0,totalBuffered:W.totalBuffered??n.state.serverLogs.length,uptimeSec:W.uptimeSec??0,memoryMb:W.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,h()}catch(N){if(!k){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=N?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,f)clearInterval(f),f=null;n.render()}}finally{V=!1}};if(n.state.serverLogsLive)E({incremental:n.state.serverLogs.length>0}),f=setInterval(()=>{if(document.visibilityState==="visible")E({incremental:!0})},2500);c(u,"logs-level",(z)=>{n.state.serverLogsLevel=z||"all",n.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(z)=>{n.state.serverLogsQuery=z.target.value,h()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await E({incremental:!1}),!k)n.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let z=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(z.length===0){K("No logs to copy","info");return}let N=z.map((x)=>`[${x.timestamp}] [${String(x.level||"info").toUpperCase()}] ${x.message}`).join(`
`),H=await copyText(N);K(H?`Copied ${z.length} log line(s)`:"Clipboard blocked",H?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await q("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;K("Server log buffer cleared","info"),n.render()}catch(z){K(z?.message||"Failed clearing server logs","error")}});let A=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};return n.state.hiveEventSale};return u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let z=A();z.enabled=!z.enabled,n.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let z=A();z.showShowcase=z.showShowcase===!1,n.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(z)=>{A().eventName=z.target.value}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(z)=>{A().showcaseSubtitle=z.target.value}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{A().showcaseSubtitle="",n.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(z)=>{let N=Math.max(0,Math.min(80,Math.round(Number(z.target.value)||0)));A().discountPercent=N}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((z)=>{z.addEventListener("click",()=>{A().eventName=z.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",n.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((z)=>{z.addEventListener("click",()=>{A().discountPercent=Number(z.getAttribute("data-hive-sale-preset-pct"))||33,n.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(z)=>{let N=z.target.selectionStart,H=z.target.selectionEnd;n.state.hiveSaleSearch=z.target.value,n.render();let x=I.querySelector("#input-hive-sale-search");if(x){if(x.focus(),N!==null&&H!==null)x.setSelectionRange(N,H)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((z)=>{z.addEventListener("input",(N)=>{let H=z.getAttribute("data-hive-sale-item-price")||"";if(!H)return;let x=A(),W=Math.round(Number(N.target.value)||0);if(W>=1000)x.itemDisplayPrices[H]=W;else delete x.itemDisplayPrices[H]})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let z=A(),H=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((Y)=>Y.active):n.state.catalogItems||[]).filter((Y)=>/\b(rank|upgrade)\b/i.test(String(Y.name||""))||String(Y.categoryId||"").toLowerCase()==="rank").map((Y)=>Y.name),x=new Set((z.itemNames||[]).map((Y)=>Y.toLowerCase())),W=[...z.itemNames||[]];for(let Y of H)if(!x.has(Y.toLowerCase()))W.push(Y),x.add(Y.toLowerCase());z.itemNames=W,n.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let z=A();z.itemNames=[],z.itemDisplayPrices={},n.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-hive-sale-toggle-item")||"";if(!N)return;let H=A(),x=Array.isArray(H.itemNames)?[...H.itemNames]:[],W=x.findIndex((Y)=>Y.toLowerCase()===N.toLowerCase());if(W>=0)x.splice(W,1),delete H.itemDisplayPrices[N];else x.push(N);H.itemNames=x,n.render()})}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(z)=>{let N=z.currentTarget,H=A(),x=(u.querySelector("#input-hive-sale-name")?.value||H.eventName||"Hive Event Sale").trim(),W=String(u.querySelector("#input-hive-sale-subtitle")?.value??H.showcaseSubtitle??"").trim().slice(0,180),Y=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??H.discountPercent)||0))),d={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((_)=>{let F=_.getAttribute("data-hive-sale-item-price")||"",v=Math.round(Number(_.value)||0);if(F&&v>=1000)d[F]=v}),N.disabled=!0;try{let _=await q("/api/admin/hive-sale",{enabled:Boolean(H.enabled),showShowcase:H.showShowcase!==!1,eventName:x||"Hive Event Sale",showcaseSubtitle:W,discountPercent:Y,itemNames:Array.isArray(H.itemNames)?H.itemNames:[],itemDisplayPrices:d});n.state.hiveEventSale=_.hiveSale||{...H,showShowcase:H.showShowcase!==!1,eventName:x,showcaseSubtitle:W,discountPercent:Y,itemDisplayPrices:d},K(n.state.hiveEventSale.enabled?`Hive Event Sale aktif: ${x} (-${Y}%)`:"Hive Event Sale dinonaktifkan","success"),await U(n),n.render()}catch(_){K(_?.message||"Gagal menyimpan Hive Event Sale","error"),N.disabled=!1}}),()=>{if(k=!0,f)clearInterval(f),f=null;O()}}function Q2(I,n){let u=Boolean(I),i=I?.availabilityStatus||"AVAILABLE",O=I?.imageUrl?"url":"upload",y=null,f=!1,k=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],V=`
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Minecoins Product":"Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${$(I?.name||"")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Minecoins Amount</span>
            <input id="mc-amount" type="number" min="1" max="1000000" class="field-input mono" value="${I?.minecoinAmount??1720}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Zwush Price (Rp)</span>
            <input id="mc-price" type="number" min="1000" class="field-input mono" value="${I?.rupiahPrice??125000}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Official Retail (Rp)</span>
            <input id="mc-orig" type="number" min="0" class="field-input mono" value="${I?.originalPrice??0}" placeholder="Optional" />
          </label>
        </div>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge (optional)</span>
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${$(I?.badge||"")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${I?.sortOrder??0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${Z({id:"mc-status-select",options:k,value:i,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${$(I?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${P({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:O,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${O==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${O==="url"?"block":"none"};">
            <input id="mc-img-url" type="url" class="field-input" value="${$(I?.imageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${I?.resolvedImageUrl?`<img src="${$(I.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`:'<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>'}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${u?"Save Product":"Create Product"}</button>
        </div>
      </form>
    `;w(V,(h)=>{let E=s(h,(A,z)=>{if(A==="mc-set-status")i=z||"AVAILABLE"});c(h,"mc-img-mode",(A)=>{O=A,h.querySelector("#mc-img-upload-box").style.display=A==="upload"?"flex":"none",h.querySelector("#mc-img-url-box").style.display=A==="url"?"block":"none"}),h.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{f=!0,y=null;let A=h.querySelector("#mc-img-url");if(A)A.value="";h.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),h.querySelector("#mc-img-file")?.addEventListener("change",async(A)=>{let z=A.target.files?.[0];if(!z)return;try{y=await _n(z),f=!1,h.querySelector("#mc-img-preview").innerHTML=`<img src="${y.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(N){y=null,K(N?.message||"Invalid image file","error")}}),h.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(A)=>{A.preventDefault();let z=h.querySelector("#mc-name").value.trim(),N=Math.trunc(Number(h.querySelector("#mc-amount").value)),H=Math.trunc(Number(h.querySelector("#mc-price").value)),x=Math.max(0,Math.trunc(Number(h.querySelector("#mc-orig").value)||0)),W=h.querySelector("#mc-badge").value.trim()||null,Y=Math.max(0,Math.trunc(Number(h.querySelector("#mc-sort").value)||0)),d=h.querySelector("#mc-desc").value.trim()||null;if(!z||N<1||H<1000){K("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let _={name:z,minecoinAmount:N,originalPrice:x,rupiahPrice:H,badge:W,description:d,sortOrder:Y,availabilityStatus:i,active:i==="AVAILABLE"};if(f)_.clearImage=!0;else if(O==="upload"&&y)_.imageBase64=y.imageBase64,_.imageMimetype=y.imageMimetype;else if(O==="url"){let v=h.querySelector("#mc-img-url").value.trim();if(v)_.imageUrl=v}let F=h.querySelector("#mc-submit");F.disabled=!0;try{if(u)await R(`/api/admin/catalog/minecoins/${encodeURIComponent(I.id)}`,_),K(`Updated Minecoins "${z}"`,"success");else await q("/api/admin/catalog/minecoins",_),K(`Created Minecoins "${z}"`,"success");E(),G(),await U(n),n.render()}catch(v){K(v?.message||"Failed saving Minecoins product","error"),F.disabled=!1}})})}function Ju(I,n){let u=I.availabilityStatus||(I.active?"AVAILABLE":"EXPIRED"),i=I.customImageUrl?"url":"upload",O=null,y=!1,f=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],k=`
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${$(I.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${$(I.customName||"")}" placeholder="${$(I.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${$(I.customCategory||"")}" placeholder="${$(I.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${Z({id:"hi-status-select",options:f,value:u,action:"hi-set-status"})}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${$(I.customNote||"")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${P({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:i,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${i==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${i==="url"?"block":"none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${$(I.customImageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${I.resolvedImageUrl?`<img src="${$(I.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>'}
            ${I.hasCustomImage?'<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>':""}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;w(k,(V)=>{let h=s(V,(E,A)=>{if(E==="hi-set-status")u=A||"AVAILABLE"});c(V,"hi-img-mode",(E)=>{i=E,V.querySelector("#hi-img-upload-box").style.display=E==="upload"?"flex":"none",V.querySelector("#hi-img-url-box").style.display=E==="url"?"block":"none"}),V.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{y=!0,O=null;let E=V.querySelector("#hi-img-url");if(E)E.value="";V.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),V.querySelector("#hi-img-file")?.addEventListener("change",async(E)=>{let A=E.target.files?.[0];if(!A)return;try{O=await _n(A),y=!1,V.querySelector("#hi-img-preview").innerHTML=`<img src="${O.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(z){O=null,K(z?.message||"Invalid image file","error")}}),V.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(E)=>{E.preventDefault();let A={customName:V.querySelector("#hi-custom-name").value.trim()||null,customCategory:V.querySelector("#hi-custom-cat").value.trim()||null,customNote:V.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(y)A.clearCustomImage=!0;else if(i==="upload"&&O)A.imageBase64=O.imageBase64,A.imageMimetype=O.imageMimetype;else if(i==="url"){let N=V.querySelector("#hi-img-url").value.trim();if(N)A.customImageUrl=N;else if(I.customImageUrl)A.customImageUrl=null}let z=V.querySelector("#hi-submit");z.disabled=!0;try{await R(`/api/admin/catalog/hive/${encodeURIComponent(I.id)}`,A),K(`Saved customization for "${I.name}"`,"success"),h(),G(),await U(n),n.render()}catch(N){K(N?.message||"Failed saving Hive item customization","error"),z.disabled=!1}})})}var Xu=15000,ju=1e4,J={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",mobileMenuOpen:!1,financeSubTab:"pnl",storeSubTab:"catalog",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,visitorProfiles:null,visitorProfileFilter:"all",visitorProfileSearch:"",visitorProfilesLoading:!1,visitorProfilesError:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},hiveSaleSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},x0=null,P2=0,m0=null;function qn(I){try{let n=new URL(I,window.location.origin),u=n.pathname.replace(/\/+$/,"")||"/",i=n.searchParams.get("id"),O="home",y=null;if(u.startsWith("/orders"))O="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))O="live";else if(u.startsWith("/finance"))O="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))O="finance",y="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))O="store";return{tab:O,orderId:i,financeSubTab:y}}catch{return{tab:"home",orderId:null,financeSubTab:null}}}function du(I){if(typeof window==="undefined"||!window.history?.replaceState)return;let n=I==="home"?"/":`/${I}`;if(window.location.pathname!==n)window.history.replaceState(null,"",n)}async function T0({quiet:I=!1}={}){if(!J.authenticated)return;if(m0)return m0;return m0=(async()=>{try{let n=[I0(L)];if(J.activeTab==="live"||J.activeTab==="home")n.push(k0(L)),n.push(G0(L));if(J.activeTab==="home"&&!J.visitorProfiles)n.push(z0(L));if(J.activeTab==="live"&&J.liveSubTab==="profiles")n.push(z0(L));if(J.activeTab==="store"||J.activeTab==="home"||J.accounts.length===0)n.push(U(L));if(J.activeTab==="home"||J.activeTab==="finance")n.push(p0(L));if(J.activeTab==="finance")n.push(S0(L)),n.push(C0(L));else if(J.ledgerEntries.length===0)n.push(C0(L));await Promise.allSettled(n),P2=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,i=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),O=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(J.authenticated&&!(I&&(i||O)))M()}catch(n){if(!I)K(n?.message||"Failed syncing data","error")}finally{m0=null}})(),m0}async function w2(){G();try{await q("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}J.authenticated=!1,J.pinDigits="",J.pinError="",M(),K("Vault locked","info")}function B2(){if(!J.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${g.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${$(J.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${$(J.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var _u='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function S2(I){let n=Math.max(4,Math.min(8,Number(I)||0));return Array.from({length:n},(u,i)=>{let O=i<I;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${O?"var(--accent)":"var(--border-strong)"};background:${O?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function c2(I){if(!I)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${$(I)}</div>`}function qu(){let I=J.pinDigits.length,n=I>=4&&I<=8&&!J.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${B2()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${r0(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${S2(I)}
            </div>

            <div id="pin-error-slot" style="${J.pinError?"":"display:none;"}">${c2(J.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let i=J.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${i}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${i}>${_u}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${i}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${J.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function Q0(){if(typeof document==="undefined")return;let I=document.getElementById("pin-lock-view");if(!I){M();return}let n=J.pinDigits.length,u=n>=4&&n<=8&&!J.pinSubmitting,i=I.querySelector("#pin-dots");if(i)i.innerHTML=S2(n);let O=I.querySelector("#pin-error-slot");if(O)O.style.display=J.pinError?"":"none",O.innerHTML=c2(J.pinError);I.querySelectorAll("[data-pin-key]").forEach((f)=>{f.disabled=Boolean(J.pinSubmitting)});let y=I.querySelector("#btn-pin-submit");if(y)y.disabled=!u,y.textContent=J.pinSubmitting?"Verifying...":"Unlock Vault"}function gu(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${r0(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function M2(){if(J.pinSubmitting)return;if(!/^\d{4,8}$/.test(J.pinDigits)){J.pinError="PIN must be 4 to 8 digits",Q0();return}J.pinSubmitting=!0,J.pinError="",Q0();try{await q("/api/admin/auth/login",{pin:J.pinDigits},{skipAuthRedirect:!0}),J.authenticated=!0,J.pinDigits="",J.pinError="",J.pinSubmitting=!1,M(),await T0({quiet:!0}),M(),K("Zwush Vault unlocked","success")}catch(I){J.pinSubmitting=!1,J.pinDigits="",J.pinError=I?.message||"Invalid PIN",Q0()}}function Zu(I){let n=Number(I)||0;if(Math.abs(n)>=1e6)return`${n<0?"-":""}Rp ${(Math.abs(n)/1e6).toFixed(2)}M`;if(Math.abs(n)>=1000)return`${n<0?"-":""}Rp ${Math.round(Math.abs(n)/1000)}k`;return j(n)}function Cu(I){let n=c0(J.orders),u=J.presence?.totalOnline||0,i=J.accountsSummary?.totalTokens??0,O=_0()==="light",f=$0(J)?.bankBalance||0,k=[{key:"home",label:"Home",icon:g.home},{key:"orders",label:"Orders",icon:g.orders,badge:n,badgeTone:"warning"},{key:"finance",label:"Finance",icon:g.finance},{key:"live",label:"Live",icon:g.live,badge:u,badgeTone:"success",pulse:u>0},{key:"store",label:"Store",icon:g.store}],V=[{key:"home",label:"Home",icon:g.home},{key:"orders",label:"Orders",icon:g.orders,badge:n},{key:"finance",label:"Finance",icon:g.finance},{key:"live",label:"Live",icon:g.live,pulse:u>0},{key:"menu",label:"Menu",icon:J.mobileMenuOpen?g.close:g.menu}],h=J.activeTab==="home"?j2(L):J.activeTab==="orders"?x2(L):J.activeTab==="live"?J2(L):J.activeTab==="finance"?h2(L):p2(L),E=J.activeTab==="store";if(I.innerHTML=`
      <div class="vault-shell-bg">
        ${B2()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${r0(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.15;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11px;color:var(--text-muted);">
                  ${X(i)} tok &middot; <span style="color:${J.maintenance?.active?"var(--danger)":"var(--accent-text)"};font-weight:700;">${J.maintenance?.active?"MAINTENANCE":"LIVE"}</span>
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Desktop navigation">
              ${k.map((A)=>{let z=J.activeTab===A.key;return`
                        <button type="button" data-nav="${A.key}" class="btn btn-sm btn-pill ${z?"btn-primary":"btn-ghost"}" style="gap:6px;">
                          ${A.icon}<span>${A.label}</span>
                          ${A.badge?`<span class="mono" style="padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:800;${z?"background:rgba(0,0,0,0.18);color:inherit;":A.badgeTone==="success"?"background:var(--success-soft);color:var(--success);":"background:var(--warning-soft);color:var(--warning);"}">${A.badge}</span>`:A.pulse?`<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:999px;background:${z?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div class="desktop-only" style="align-items:center;gap:6px;">
              <button type="button" data-global-quicklog class="btn btn-sm btn-pill" style="background:var(--accent-soft);color:var(--accent-text);">
                ${g.plus}<span>Log</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${O?g.moon:g.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;color:var(--danger);" title="Lock Vault" aria-label="Lock Vault">
                ${g.lock}
              </button>
            </div>

            <div class="mobile-only" style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="finance" class="badge badge-accent mono" style="padding:5px 10px;font-size:11.5px;">
                ${$(Zu(f))}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${h}</main>

        <div id="mobile-nav-root" class="mobile-only">
          ${J.mobileMenuOpen?`<div class="vault-mobile-menu" role="menu" aria-label="More options">
                       <button type="button" data-nav="store" class="vault-mobile-menu-item ${E?"is-active":""}" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${g.store}<span>Store &amp; Settings</span></span>
                         <span class="mono" style="font-size:11px;color:var(--text-muted);">${X(i)} tok</span>
                       </button>
                       <button type="button" data-global-quicklog class="vault-mobile-menu-item" style="color:var(--accent-text);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${g.plus}<span>Quick Log Entry</span></span>
                         <span style="font-size:11px;color:var(--text-muted);">Cash / Stock</span>
                       </button>
                       <div style="height:1px;background:var(--border);margin:4px 6px;"></div>
                       <button type="button" id="btn-mobile-theme-toggle" class="vault-mobile-menu-item" style="color:var(--text-secondary);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${O?g.moon:g.sun}<span>${O?"Dark Mode":"Light Mode"}</span></span>
                       </button>
                       <button type="button" id="btn-mobile-lock-session" class="vault-mobile-menu-item" style="color:var(--danger);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${g.lock}<span>Lock Vault (PIN)</span></span>
                       </button>
                     </div>`:""}

          <nav class="vault-floating-dock" aria-label="Primary navigation">
            ${V.map((A)=>{let z=A.key==="menu",N=z?J.mobileMenuOpen||E:!J.mobileMenuOpen&&J.activeTab===A.key;return`
                      <button
                        type="button"
                        ${z?`data-dock-menu="1" aria-expanded="${J.mobileMenuOpen?"true":"false"}"`:`data-nav="${A.key}"`}
                        style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:7px 2px;border-radius:16px;font-size:10.5px;font-weight:700;position:relative;${N?"background:var(--accent);color:var(--accent-fg);":"color:var(--text-muted);"}"
                      >
                        <span style="position:relative;display:inline-flex;line-height:1;">
                          ${A.icon}
                          ${A.badge?`<span style="position:absolute;top:-5px;right:-10px;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:var(--warning);color:#111;font-size:9.5px;font-weight:900;display:flex;align-items:center;justify-content:center;">${A.badge}</span>`:""}
                          ${A.pulse?`<span class="live-pulse-dot" style="position:absolute;top:-2px;right:-6px;width:7px;height:7px;border-radius:999px;background:${N?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </span>
                        <span style="line-height:1;">${A.label}</span>
                      </button>
                    `}).join("")}
          </nav>
        </div>
      </div>
    `,J.activeTab==="home")x0=d2(I,L);else if(J.activeTab==="orders")x0=W2(I,L);else if(J.activeTab==="live")x0=X2(I,L);else if(J.activeTab==="finance")x0=$2(I,L);else if(J.activeTab==="store")x0=v2(I,L)}function M(){let I=document.getElementById("app-root");if(!I)return;if(x0)x0(),x0=null;if(J.checkingAuth){I.innerHTML=gu();return}if(!J.authenticated){I.innerHTML=qu();return}Cu(I)}function i0(I,n=null){let u=typeof n==="string"?{orderId:n}:n&&typeof n==="object"?n:{},i=I==="ledger"?"finance":I;if(J.activeTab=i,J.mobileMenuOpen=!1,I==="ledger")J.financeSubTab="ledger";if(u.financeSubTab)J.financeSubTab=u.financeSubTab;if(u.storeSubTab)J.storeSubTab=u.storeSubTab;if(u.liveSubTab)J.liveSubTab=u.liveSubTab;if(u.orderFilter)J.orderFilter=u.orderFilter;if(u.orderId)J.selectedOrderId=u.orderId;if(du(i),M(),window.scrollTo({top:0,behavior:"smooth"}),J.authenticated)T0({quiet:!0})}var L={state:J,render:M,lockVault:w2,navigateTo:i0,refreshDashboardData:T0};function Gu(){let I=typeof window!=="undefined"?window.scrollY||0:0;if(typeof window!=="undefined")window.addEventListener("scroll",()=>{let n=document.getElementById("vault-topbar-wrap");if(!n)return;let u=window.scrollY||0,i=u-I;if(J.mobileMenuOpen||u<=32||i<-4)n.classList.remove("is-hidden");else if(i>6&&u>64)n.classList.add("is-hidden");I=u},{passive:!0});document.addEventListener("click",(n)=>{let u=n.target,i=u.closest("[data-pin-key]");if(i&&!J.authenticated){if(J.pinSubmitting)return;let h=i.getAttribute("data-pin-key");if(J.pinError="",h==="Clear")J.pinDigits="";else if(h==="Back")J.pinDigits=J.pinDigits.slice(0,-1);else if(/^\d$/.test(h)&&J.pinDigits.length<8)J.pinDigits+=h;Q0();return}if(u.closest("#btn-pin-submit")&&!J.authenticated){M2();return}if(u.closest("#btn-push-banner-close")){J.pushBanner=null,M();return}if(u.closest("#btn-push-banner-open")){let h=J.pushBanner;if(J.pushBanner=null,h?.url){let{tab:E,orderId:A,financeSubTab:z}=qn(h.url);i0(E,{orderId:A||h.orderId||null,financeSubTab:z})}else if(h?.orderId)i0("orders",{orderId:h.orderId});else i0("orders");return}if(u.closest("[data-dock-menu]")&&J.authenticated){J.mobileMenuOpen=!J.mobileMenuOpen,M();return}if(u.closest("[data-global-quicklog]")&&J.authenticated){J.mobileMenuOpen=!1,M(),N0(L,"COIN_SALE");return}if(u.closest("#btn-theme-toggle")||u.closest("#btn-mobile-theme-toggle")){J.mobileMenuOpen=!1,Sn(),M();return}if(u.closest("#btn-lock-session")||u.closest("#btn-mobile-lock-session")){J.mobileMenuOpen=!1,w2();return}let O=u.closest("[data-nav-finance-subtab]");if(O&&J.authenticated){i0("finance",{financeSubTab:O.getAttribute("data-nav-finance-subtab")});return}let y=u.closest("[data-nav-store-subtab]");if(y&&J.authenticated){i0("store",{storeSubTab:y.getAttribute("data-nav-store-subtab")});return}let f=u.closest("[data-nav-live-subtab]");if(f&&J.authenticated){i0("live",{liveSubTab:f.getAttribute("data-nav-live-subtab")});return}let k=u.closest("[data-nav-order-id]");if(k&&J.authenticated){i0("orders",{orderId:k.getAttribute("data-nav-order-id")});return}let V=u.closest("[data-nav]");if(V&&J.authenticated){let h=V.getAttribute("data-nav"),E=V.getAttribute("data-nav-order-filter")||null;if(h)i0(h,{orderFilter:E});return}if(J.mobileMenuOpen&&!u.closest("#mobile-nav-root"))J.mobileMenuOpen=!1,M()}),document.addEventListener("keydown",(n)=>{if(!J.checkingAuth&&!J.authenticated){if(n.ctrlKey||n.metaKey||n.altKey||J.pinSubmitting)return;if(/^\d$/.test(n.key)&&J.pinDigits.length<8)J.pinDigits+=n.key,J.pinError="",Q0();else if(n.key==="Backspace")n.preventDefault(),J.pinDigits=J.pinDigits.slice(0,-1),Q0();else if(n.key==="Escape")J.pinDigits="",Q0();else if(n.key==="Enter"&&J.pinDigits.length>=4)n.preventDefault(),M2()}else if(n.key==="Escape"&&J.mobileMenuOpen)J.mobileMenuOpen=!1,M()}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&J.authenticated&&Date.now()-P2>ju)T0({quiet:!0})})}function Qu(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_NAVIGATE"&&I.data.url){let{tab:n,orderId:u,financeSubTab:i}=qn(I.data.url);i0(n,{orderId:u,financeSubTab:i})}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if(J.pushBanner={title:n.data.title||"Zwush Vault Notification",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},J.authenticated)T0({quiet:!0});else M()})}catch{}}async function Tu(){Bn();let I=qn(window.location.href);if(J.activeTab=I.tab,I.financeSubTab)J.financeSubTab=I.financeSubTab;if(I.orderId)J.selectedOrderId=I.orderId;Pn(()=>{if(G(),J.authenticated)J.authenticated=!1,J.mobileMenuOpen=!1,J.pinDigits="",J.pinError="Session expired or locked. Enter PIN to continue.",M()}),Gu(),Qu(),M();try{let n=await C("/api/admin/auth/session",{skipAuthRedirect:!0});J.authenticated=Boolean(n?.authenticated)}catch{J.authenticated=!1}finally{J.checkingAuth=!1}if(M(),J.authenticated)await T0({quiet:!0}),M();setInterval(()=>{if(document.visibilityState==="visible"&&J.authenticated)T0({quiet:!0})},Xu)}if(typeof window!=="undefined"&&typeof document!=="undefined")Tu();export{qu as renderPinLockView,S2 as renderPinDotsHtml};
