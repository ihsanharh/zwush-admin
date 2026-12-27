var r0=null;function BI(O){r0=typeof O==="function"?O:null}async function T0(O,I={}){let{method:u="GET",headers:n={},body:k,skipAuthRedirect:N=!1,fetcher:V=globalThis.fetch}=I,H=new Headers(n);if(!H.has("Accept"))H.set("Accept","application/json");let A=k;if(k!==void 0&&k!==null&&typeof k==="object"&&!(k instanceof FormData)&&!(k instanceof ArrayBuffer)&&!ArrayBuffer.isView(k)&&!(k instanceof Blob)){if(!H.has("Content-Type"))H.set("Content-Type","application/json");A=JSON.stringify(k)}let Y=await V(O,{method:u,headers:H,body:A,credentials:"same-origin"}),K=await Y.json().catch(()=>null);if(Y.status===401&&!N&&r0)r0(K);if(!Y.ok){let $=K&&typeof K.message==="string"&&K.message||`Request failed (${Y.status})`,X=new Error($);throw X.status=Y.status,X.code=K&&K.code||"HTTP_ERROR",X.data=K,X}return K??{}}function f(O,I={}){return T0(O,{...I,method:"GET"})}function T(O,I,u={}){return T0(O,{...u,method:"POST",body:I})}function PI(O,I,u={}){return T0(O,{...u,method:"PUT",body:I})}function b(O,I,u={}){return T0(O,{...u,method:"PATCH",body:I})}function O0(O,I={}){return T0(O,{...I,method:"DELETE"})}function E(O){return String(O??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Z(O){let I=Math.round(Number(O)||0);return(I<0?"-Rp ":"Rp ")+Math.abs(I).toLocaleString("id-ID")}function Q(O){return Number(O||0).toLocaleString("id-ID")}function x(O){if(!O)return"-";let I=new Date(O);if(Number.isNaN(I.getTime()))return String(O);return I.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function A0(O){if(!O)return"";let I=new Date(O);if(Number.isNaN(I.getTime()))return"";let u=(n)=>String(n).padStart(2,"0");return`${I.getFullYear()}-${u(I.getMonth()+1)}-${u(I.getDate())}T${u(I.getHours())}:${u(I.getMinutes())}`}function x0(O){if(!O)return"Never";let I=new Date(O).getTime();if(Number.isNaN(I))return String(O);let u=Math.max(0,Math.floor((Date.now()-I)/1000));if(u<60)return"just now";let n=Math.floor(u/60);if(n<60)return`${n}m ago`;let k=Math.floor(n/60);if(k<24)return`${k}h ago`;return`${Math.floor(k/24)}d ago`}var B={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function S0(O=32){return`<img src="/assets/icon.svg" alt="Zwush Vault" width="${O}" height="${O}" style="width:${O}px;height:${O}px;border-radius:10px;flex-shrink:0;display:block;" />`}var w2={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function h0(O){let I=String(O||"").toUpperCase(),u=w2[I]||{label:I||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${E(u.label)}</span>`}function C(O,I,u,n,k=null){let N=typeof O==="object"&&O!==null?O:{id:O,options:I||[],value:u,action:n,openSelectId:k},{id:V,options:H=[],value:A,action:z="",placeholder:Y="Select...",openSelectId:K=null}=N,$=H.find((_)=>String(_.value)===String(A))||H[0]||null,X=K===V;return`
      <div class="zw-select" data-zw-select="${E(V)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${E(V)}" aria-haspopup="listbox" aria-expanded="${X?"true":"false"}">
          <span class="truncate" data-zw-label>${E($?$.label:Y)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${X?"is-open":""} zwush-popover">
          ${H.map((_)=>{let W=String(_.value)===String(A);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${W?"true":"false"}"
                      class="zw-option ${W?"is-selected":""}"
                      data-zw-action="${E(z)}"
                      data-zw-val="${E(_.value)}"
                    >
                      <span class="truncate">${E(_.label)}</span>
                      ${W?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function P(O,I,u=""){let n=typeof O==="object"&&O!==null?O:{id:O,checked:I,label:u},{id:k="",checked:N=!1,label:V="",action:H="",disabled:A=!1,extraAttr:z=""}=n,Y=Boolean(N);return`
      <button
        type="button"
        ${k?`id="${E(k)}"`:""}
        role="switch"
        aria-checked="${Y?"true":"false"}"
        aria-label="${E(V)}"
        class="zw-switch"
        ${H?`data-zw-switch="${E(H)}"`:""}
        ${A?"disabled":""}
        ${z}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function S(O,I,u){let n=Array.isArray(O)?{options:O,value:I,action:u}:O||{},{options:k=[],value:N,action:V="pill",size:H="sm",className:A=""}=n,z=H==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${E(A)}" role="group">
        ${k.map((Y)=>{let K=String(Y.value)===String(N);return`
                  <button
                    type="button"
                    aria-pressed="${K?"true":"false"}"
                    class="btn ${z} btn-pill ${K?"btn-primary":"btn-secondary"}"
                    data-pill-action="${E(V)}"
                    data-pill-val="${E(Y.value)}"
                  >
                    ${E(Y.label)}
                  </button>
                `}).join("")}
      </div>
    `}function c(O,I,u){if(!O)return;let n=`[data-pill-action="${I}"]`;O.querySelectorAll(n).forEach((k)=>{k.addEventListener("click",()=>{let N=k.getAttribute("data-pill-val");if(O.querySelectorAll(n).forEach((V)=>{let H=V===k;V.classList.toggle("btn-primary",H),V.classList.toggle("btn-secondary",!H),V.setAttribute("aria-pressed",H?"true":"false")}),typeof u==="function")u(N,k)})})}function M(O,I){if(!O)return()=>{};let u=(k=null)=>{O.querySelectorAll("[data-zw-select]").forEach((N)=>{if(k&&N.getAttribute("data-zw-select")===k)return;N.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),N.querySelector(".zw-popover")?.classList.remove("is-open")})},n=(k)=>{let N=k.target.closest("[data-zw-trigger]");if(N&&O.contains(N)){k.stopPropagation();let H=N.getAttribute("data-zw-trigger"),z=N.closest("[data-zw-select]")?.querySelector(".zw-popover"),Y=!z?.classList.contains("is-open");u(Y?H:null),N.setAttribute("aria-expanded",Y?"true":"false"),z?.classList.toggle("is-open",Y);return}let V=k.target.closest("[data-zw-action]");if(V&&O.contains(V)){let H=V.getAttribute("data-zw-action"),A=V.getAttribute("data-zw-val"),z=V.closest("[data-zw-select]");if(z){let Y=z.querySelector("[data-zw-label]"),K=V.querySelector("span")?.textContent||A;if(Y)Y.textContent=K;z.querySelectorAll(".zw-option").forEach(($)=>{let X=$===V;$.classList.toggle("is-selected",X),$.setAttribute("aria-selected",X?"true":"false")}),z.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),z.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof I==="function")I(H,A,V);return}if(!k.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",n),()=>document.removeEventListener("click",n)}var M0=null;function U(){if(typeof document==="undefined")return;if(M0)M0(),M0=null;let O=document.getElementById("modal-root");if(O)O.classList.remove("is-open"),O.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function R(O,I){if(typeof document==="undefined")return;U();let u=document.getElementById("modal-root");if(!u)return;u.innerHTML=`<div class="modal-panel">${O}</div>`,u.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let n=u.querySelector(".modal-panel"),k=(H)=>{if(H.target===u)U()},N=(H)=>{if(H.key==="Escape")U()};u.addEventListener("click",k),document.addEventListener("keydown",N),u.querySelectorAll("[data-modal-close]").forEach((H)=>{H.addEventListener("click",()=>U())});let V=typeof I==="function"?I(n,U):null;M0=()=>{if(u.removeEventListener("click",k),document.removeEventListener("keydown",N),typeof V==="function")V()}}function w({title:O,message:I,confirmLabel:u="Confirm",confirmTone:n="btn-primary",noteLabel:k="",notePlaceholder:N="",noteRequired:V=!1,defaultNote:H="",showSilentToggle:A=!1,defaultSilent:z=!1,onConfirm:Y}){let K=Boolean(z),$=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${E(O)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${I?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${E(I)}</p>`:""}
        ${k?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${E(k)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${E(H)}" placeholder="${E(N)}" ${V?"required":""} />
                   </label>`:""}
        ${A?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${P({id:"zw-confirm-silent",checked:K,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${E(n)}">${E(u)}</button>
        </div>
      </form>
    `;R($,(X)=>{let _=X.querySelector("#zw-confirm-silent");if(_)_.addEventListener("click",()=>{K=!K,_.setAttribute("aria-checked",K?"true":"false")});let W=X.querySelector("#zw-confirm-form"),j=X.querySelector("#zw-confirm-submit");W?.addEventListener("submit",async(G)=>{G.preventDefault();let q=X.querySelector("#zw-confirm-note"),y=q?q.value.trim():"";j.disabled=!0;try{await Y({note:y,silent:K}),U()}catch(l){J(l?.message||"Action failed","error"),j.disabled=!1}})})}function J(O,I="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let n=I==="success"?"var(--success)":I==="error"?"var(--danger)":I==="warning"?"var(--warning)":"var(--accent)",k=document.createElement("div");k.className="surface",k.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",k.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${n};flex-shrink:0;"></span><span>${E(O)}</span>`,u.appendChild(k),setTimeout(()=>{k.style.opacity="0",setTimeout(()=>k.remove(),200)},3200)}var R2={dark:"#111318",light:"#F5F6F8"};function E0(){if(typeof window==="undefined")return"dark";try{let O=window.localStorage?.getItem("zwush_admin_theme");if(O==="light"||O==="dark")return O}catch{}return"dark"}function MI(O){let I=O==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",I),u.style.colorScheme=I;let n=document.querySelector('meta[name="theme-color"]');if(n)n.setAttribute("content",R2[I])}return I}function a0(O){let I=MI(O);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",I)}catch{}return I}function xI(){return MI(E0())}function SI(){let O=E0()==="light"?"dark":"light";return a0(O)}var t0=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var o=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),m2=Date.parse("2026-11-13T00:00:00+07:00"),g2=Date.parse("2026-12-12T00:00:00+07:00"),i=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),n0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),w0=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),wI=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function r(O){if(O===null||O===void 0||O==="")return Number.NaN;if(O instanceof Date)return O.getTime();if(typeof O==="number"){if(!Number.isFinite(O))return Number.NaN;return O<100000000000?O*1000:O}let I=String(O).trim();if(!I)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(I)){let u=Number(I);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(I)}function Y0(O){let I=new Date(O+25200000),u=I.getUTCFullYear(),n=String(I.getUTCMonth()+1).padStart(2,"0"),k=String(I.getUTCDate()).padStart(2,"0"),N=String(I.getUTCHours()).padStart(2,"0");return{year:u,month:n,day:k,hour:N,ym:`${u}-${n}`,ymd:`${u}-${n}-${k}`}}function d(O,I){if(!I||I<=0)return 0;return Math.round(O/I*1000)/10}function I0(O){if(!O||typeof O!=="object")return!0;let I=Number(O.tokenRateIdr)||0,u=Number(O.brlRateIdr)||0;if(I<=0)return!0;let n=Math.abs(I-1773.05)<0.05,k=u<=0||Math.abs(u-3120)<0.05;return n&&k}function e0(O){if(!O||I0(O))return{...o,tryRateIdr:O?.tryRateIdr!==void 0&&O?.tryRateIdr!==null?Number(O.tryRateIdr):o.tryRateIdr};return{brlRateIdr:Number(O.brlRateIdr)||o.brlRateIdr,tryRateIdr:O.tryRateIdr!==void 0&&O.tryRateIdr!==null?Number(O.tryRateIdr):o.tryRateIdr,minecoinRateIdr:Number(O.minecoinRateIdr)||o.minecoinRateIdr,tokenRateIdr:Number(O.tokenRateIdr)||o.tokenRateIdr}}function W0(O=[],I=null){let u=e0(I),n=Array.isArray(O)?O:[];if(n.length===0)return{...u,basis:"latest_default"};let k=n.map((K)=>({...K,_ts:r(K?.occurredAt)})).filter((K)=>Number.isFinite(K._ts)).sort((K,$)=>$._ts-K._ts),N=k.find((K)=>K.type==="FX_DEPOSIT"&&String(K.fxCurrency||"").toUpperCase()==="BRL"&&Number(K.fxIn)>0&&(Number(K.cashOut)>0||Number(K.capitalCostIdr)>0)),V=N?Math.round((Number(N.cashOut)||Number(N.capitalCostIdr))/Number(N.fxIn)*100)/100:u.brlRateIdr,H=k.find((K)=>K.type==="MINECOIN_BUY"&&Number(K.minecoinsIn)>0),A=u.minecoinRateIdr;if(H){let $=k.filter((W)=>W.type==="MINECOIN_BUY"&&Number(W.minecoinsIn)>0&&H._ts-W._ts<=86400000&&H._ts-W._ts>=0),X=0,_=0;for(let W of $){let G=String(W.fxCurrency||"").toUpperCase()==="BRL"&&Number(W.fxOut)>0?Number(W.fxOut)*V:Number(W.cashOut)>0?Number(W.cashOut):Number(W.capitalCostIdr)||0;if(G>0)X+=G,_+=Number(W.minecoinsIn)}if(_>0&&X>0)A=Math.round(X/_*100)/100}let z=k.find((K)=>K.type==="TOKEN_CONVERT"&&Number(K.tokensIn)>0&&Number(K.minecoinsOut)>0),Y=z?Math.round(Number(z.minecoinsOut)*A/Number(z.tokensIn)*100)/100:Math.round(5990*A/50*100)/100;return{brlRateIdr:V,tryRateIdr:u.tryRateIdr,minecoinRateIdr:A,tokenRateIdr:Y,basis:N||H||z?"latest_restock":"latest_default"}}function II(O){if(!O)return i.ERA3;let I=String(O.id||"").trim();if(O.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(t0,I))return i.ERA1;let u=r(O.createdAt);if(!Number.isFinite(u))return i.ERA3;if(u<m2)return i.ERA1;if(u<g2)return i.ERA2;return i.ERA3}function u0(O,I=null){let u=II(O),n=String(O?.id||"").trim(),k=Math.max(0,Number(O?.tokenCost)||0),N=Math.max(0,Math.round(Number(O?.totalNominal)||0)),V=0,H="era3_brazil",A="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(t0,n))V=t0[n],H="excel",A="Excel exact";else if(u.id==="ERA1")V=Math.round(k*1773.05),H="era1_turkey",A="Era 1 TRY rate";else if(u.id==="ERA2")V=Math.round(k*5950),H="era2_bundle",A="Rp 5.950/tok";else{let K=Number(I),$=Number.isFinite(K)&&K>0&&Math.abs(K-1773.05)>=0.05;V=Math.round(k*($?K:4410.67)),H=$?"live_ledger":"era3_brazil",A=$?"Live ledger":"Rp 4.411/tok"}let z=N-V,Y=d(z,N);return{era:u,tokens:k,revenueIdr:N,cogsIdr:V,profitIdr:z,marginPercent:Y,source:H,sourceLabel:A}}function v2(O=[],I=null){let u={ERA1:{...i.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...i.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...i.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let A of Array.isArray(O)?O:[]){if(A?.status!=="SUCCESS")continue;let z=u0(A,I),Y=u[z.era.id];if(!Y)continue;Y.salesCount+=1,Y.tokensSold+=z.tokens,Y.grossRevenue+=z.revenueIdr,Y.capitalCost+=z.cogsIdr,Y.grossProfit+=z.profitIdr}let n=[u.ERA1,u.ERA2,u.ERA3].map((A)=>({...A,marginPercent:d(A.grossProfit,A.grossRevenue)})),k=(A)=>{let z=A.reduce((Y,K)=>({salesCount:Y.salesCount+K.salesCount,tokensSold:Y.tokensSold+K.tokensSold,grossRevenue:Y.grossRevenue+K.grossRevenue,capitalCost:Y.capitalCost+K.capitalCost,grossProfit:Y.grossProfit+K.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...z,marginPercent:d(z.grossProfit,z.grossRevenue)}},N=k([n[2]]),V=k([n[0],n[1]]),H=k(n);return{eras:n,activeTotal:N,archiveTotal:V,allTime:H}}function c2(O,I,u){let n=Y0(u);if(I==="all")return O;if(I==="year")return O.filter((k)=>{let N=r(k.createdAt);return Number.isFinite(N)&&Y0(N).year===n.year});if(I==="month")return O.filter((k)=>{let N=r(k.createdAt);return Number.isFinite(N)&&Y0(N).ym===n.ym});if(I==="week"){let k=Date.parse(`${n.ymd}T00:00:00+07:00`)-518400000;return O.filter((N)=>{let V=r(N.createdAt);return Number.isFinite(V)&&V>=k})}if(I==="day")return O.filter((k)=>{let N=r(k.createdAt);return Number.isFinite(N)&&Y0(N).ymd===n.ymd});return O}function i2(O,I,u=!1){let n=Y0(I),k=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(O==="day")return`Today (${n.ymd})`;if(O==="week")return"Last 7 Days";if(O==="month")return`Month (${n.ym})`;if(O==="year")return`Year (${n.year}) · ${k}`;return k}function R0(O,I=[],u=[]){let n=Array.isArray(O?.accountWallets)?O.accountWallets:[],k=n.length>0?n.filter((_)=>_.status!=="RETIRED"&&_.status!=="BANNED"):(Array.isArray(I)?I:[]).filter((_)=>_.status!=="RETIRED"&&_.status!=="BANNED"),N=Array.isArray(u)&&u.length>0?W0(u,O?.weightedRates):e0(O?.weightedRates),V=O?.assetValuation,H=V&&Number.isFinite(Number(V.brlCount))?Math.round(Number(V.brlCount)*100)/100:Math.round(k.reduce((_,W)=>_+(Number(W.brl)||0),0)*100)/100,A=V&&Number.isFinite(Number(V.minecoinsCount))?Math.round(Number(V.minecoinsCount)):Math.round(k.reduce((_,W)=>_+(Number(W.minecoins)||0),0)),z=V&&Number.isFinite(Number(V.tokensCount))?Math.round(Number(V.tokensCount)):Math.round(k.reduce((_,W)=>_+(Number(W.tokens??W.tokenBalance)||0),0)),Y=Math.round(k.reduce((_,W)=>_+(Number(W.costumeTokens)||0),0)),K=Math.round(H*N.brlRateIdr),$=Math.round(A*N.minecoinRateIdr),X=Math.round(z*N.tokenRateIdr);return{activeAccountsCount:k.length,totalBrl:H,brlIdr:K,totalMinecoins:A,minecoinsIdr:$,totalTokens:z,tokensIdr:X,totalCostumeTokens:Y,totalValueIdr:K+$+X,rates:N}}function RI(O=[]){let I=(Array.isArray(O)?O:[]).filter((N)=>N?.status==="SUCCESS"&&II(N).id==="ERA2").sort((N,V)=>(r(V.createdAt)||0)-(r(N.createdAt)||0)),u=I.reduce((N,V)=>N+Math.max(0,Number(V.tokenCost)||0),0),n=Math.ceil(u/20),k=I.map((N)=>{let V=Math.max(0,Number(N.tokenCost)||0),H=Math.round(V*5950);return{id:`win-${N.id}`,occurredAt:N.createdAt,type:"HIVE_SALE",description:`${N.itemName||"Hive Gift"} (${V} tok · COGS Rp ${H.toLocaleString("id-ID")})`,orderId:N.id,recipient:N.gamertag||null,accountName:N.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(N.totalNominal)||0)),cashOut:H,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:V}});if(n>0)k.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${n} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${n} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:n*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:n*2740,minecoinsOut:n*2635,tokensIn:n*20,tokensOut:0});return k}function mI(O,I=[],u="all",n={}){let k=typeof n==="number"?{nowMs:n,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:n?.nowMs??Date.now(),brazilEraOnly:Boolean(n?.brazilEraOnly),ledgerEntries:Array.isArray(n?.ledgerEntries)?n.ledgerEntries:[]},{nowMs:N,brazilEraOnly:V,ledgerEntries:H}=k,A=(Array.isArray(I)?I:[]).filter((F)=>F?.status==="SUCCESS");if(A.length===0)return O;let z=O&&typeof O==="object"?O:{},Y=H.length>0?W0(H,z.weightedRates):e0(z.weightedRates),K=H.length>0||!I0(z.weightedRates)?Y.tokenRateIdr:null,$=v2(A,K),X=Array.isArray(z.categories)?z.categories.find((F)=>F.code==="HIVE"):null,_=Number(X?.salesCount)||0;if(!V&&_>A.length&&Number(z.performance?.capitalCost)>0)return{...z,weightedRates:Y,eraBreakdown:$,brazilEraOnly:V,eraReconciled:!0};let j=V?A.filter((F)=>II(F).id==="ERA3"):A,G=c2(j,u,N),q=0,y=0,l=0,p=new Map;for(let F of G){let g=u0(F,K);q+=g.revenueIdr,y+=g.cogsIdr,l+=1;let N0=r(F.createdAt);if(!Number.isFinite(N0))continue;let z0=Y0(N0),e=u==="day"?`${z0.hour}:00`:u==="week"||u==="month"?z0.ymd.slice(5):z0.ym,P0=p.get(e)||{label:e,revenue:0,netProfit:0,sales:0};P0.revenue+=g.revenueIdr,P0.netProfit+=g.profitIdr,P0.sales+=1,p.set(e,P0)}let f0=(Array.isArray(z.categories)?z.categories:[]).find((F)=>F.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},b0=Number(f0.grossRevenue)||0,$I=Number(f0.capitalCost)||0,hI=Number(f0.salesCount)||0,p0=Number(z.performance?.opCost??z.opExpenses?.totalIdr)||0,d0=u==="all",D0=q+(d0?b0:0),WI=y+(d0?$I:0),o0=l+(d0?hI:0),ZI=D0-WI,jI=ZI-p0,D2=o0>0?Math.round(D0/o0):0,QI=new Map;for(let F of Array.isArray(z.monthlyMatrix)?z.monthlyMatrix:[])if(F?.month)QI.set(F.month,Number(F.opCost)||0);let l0=new Map;for(let F of j){let g=r(F.createdAt);if(!Number.isFinite(g))continue;let N0=Y0(g).ym,z0=u0(F,K),e=l0.get(N0)||{month:N0,grossRevenue:0,capitalCost:0,opCost:QI.get(N0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};e.grossRevenue+=z0.revenueIdr,e.capitalCost+=z0.cogsIdr,e.grossProfit+=z0.profitIdr,e.sales+=1,l0.set(N0,e)}let B2=Array.from(l0.values()).sort((F,g)=>g.month.localeCompare(F.month)).map((F)=>{let g=F.grossProfit-F.opCost;return{...F,netProfit:g,marginPercent:d(g,F.grossRevenue)}}),qI=Array.from(p.values()).sort((F,g)=>F.label.localeCompare(g.label)),G0=V?$.activeTotal:$.allTime,B0=G0.grossRevenue,CI=G0.capitalCost,GI=G0.grossProfit,$0=B0+b0,P2=CI+$I,TI=G0.salesCount+hI,UI=$0-P2,M2=Number(z.opExpenses?.totalIdr??p0)||0,x2=UI-M2,S2=[{code:"HIVE",label:"Hive Gifting",salesCount:G0.salesCount,grossRevenue:B0,capitalCost:CI,grossProfit:GI,marginPercent:d(GI,B0),revenueSharePercent:d(B0,$0)},{...f0,revenueSharePercent:d(b0,$0)}],s=z.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},yI=s.tokensIdr>0&&!I0(z.weightedRates)?s.tokensIdr:Math.round((Number(s.tokensCount)||0)*Y.tokenRateIdr),FI=s.minecoinsIdr>0&&!I0(z.weightedRates)?s.minecoinsIdr:Math.round((Number(s.minecoinsCount)||0)*Y.minecoinRateIdr),LI=s.brlIdr>0&&!I0(z.weightedRates)?s.brlIdr:Math.round((Number(s.brlCount)||0)*Y.brlRateIdr),fI={...s,tokensIdr:yI,minecoinsIdr:FI,brlIdr:LI,totalIdr:yI+FI+LI},DI=Number(z.bankBalance)||0,s0=DI+fI.totalIdr;return{...z,weightedRates:Y,assetValuation:fI,netWorth:s0,performance:{range:u,label:i2(u,N,V),grossRevenue:D0,capitalCost:WI,opCost:p0,grossProfit:ZI,netProfit:jI,marginPercent:d(jI,D0),salesCount:o0,aov:D2},chartBuckets:qI.length>0?qI:z.chartBuckets||[],monthlyMatrix:B2,categories:S2,ratios:{...z.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:TI>0?Math.round($0/TI):0,grossMargin:d(UI,$0),netMargin:d(x2,$0),cashLiquidityRatio:s0>0?d(DI,s0):z.ratios?.cashLiquidityRatio||0},eraBreakdown:$,brazilEraOnly:V,eraReconciled:!0}}var OI=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var HI=new Set(["HIVE_SALE","REFUND_REVERSAL"]),cI=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],VI=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],iI=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],b2={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},K0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],NI=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function p2(O={},I={},u=""){let n=[],k=String(u||"").trim();for(let N of NI){let V=I[N.key];if(V===""||V===null||V===void 0)continue;let H=Math.round(Number(O?.[N.key])||0),A=Math.max(0,Math.round(Number(V)||0)),z=A-H;if(z===0)continue;n.push({type:"BANK_ADJUSTMENT",description:k?`${k} (${N.label})`:`Balance Sync: ${N.label} -> ${Z(A)}`,accountName:null,paymentChannel:N.key,cashIn:z>0?z:0,cashOut:z<0?Math.abs(z):0})}return n}function d2(O,I="QRIS",u="BANK",n=""){let k=Math.round(Number(O)||0);if(k<=0)throw new Error("Transfer amount must be greater than Rp 0");let N=String(I||"QRIS").toUpperCase(),V=String(u||"BANK").toUpperCase();if(N===V)throw new Error("Source and destination channels must be different");let H=(z)=>NI.find((Y)=>Y.key===z)?.label||z,A=String(n||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${A} Out (${H(N)} -> ${H(V)})`,accountName:null,paymentChannel:N,cashIn:0,cashOut:k},{type:"BANK_ADJUSTMENT",description:`${A} In (${H(N)} -> ${H(V)})`,accountName:null,paymentChannel:V,cashIn:k,cashOut:0}]}var o2=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],l2=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],s2={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function L(O){let I=Math.round(Number(O)||0);return I>0?I:0}function g0(O){let I=Number(O)||0;return I>0?Math.round(I*100)/100:0}function uI(O,I){if(!O)return"-";return`${O>0?"+":"-"}${I(Math.abs(O))}`}function Z0(O){if(!O)return"COIN_SALE";if(cI.some((I)=>I.id===O))return O;return b2[String(O).toLowerCase()]||"COIN_SALE"}function kI(O){let I=Z0(O);return I==="FX_DEPOSIT"||I==="PRIVE"||I==="BANK_ADJUST"?"BANK":"QRIS"}function gI(O,I){let u=Z0(O);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return I||"__NONE__"}function v0(O=[],I=[],u="filter"){let n=new Map;for(let V of[...O,...I]){let H=String(V?.gamertag||"").trim();if(!H||n.has(H.toLowerCase()))continue;n.set(H.toLowerCase(),{gamertag:H,status:String(V?.status||"ACTIVE").toUpperCase()})}let k=Array.from(n.values()).sort((V,H)=>{let A=V.status==="RETIRED"||V.status==="BANNED"?1:0,z=H.status==="RETIRED"||H.status==="BANNED"?1:0;if(A!==z)return A-z;return V.gamertag.localeCompare(H.gamertag)}),N=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let V of k){let H=V.status==="RETIRED"||V.status==="BANNED";N.push({value:V.gamertag,label:u==="filter"?`Account: ${V.gamertag}${H?` (${V.status})`:""}`:`${V.gamertag}${H?` (${V.status})`:""}`})}return N}function bI(O){let I=String(O||"").trim();if(!I)return;let u=I;if(/^\d{4}-\d{2}-\d{2}$/.test(I))u=`${I}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(I))u=I.replace(/\s+/,"T");let n=new Date(u);if(Number.isNaN(n.getTime()))throw new Error("Invalid date/time selected");return n.toISOString()}function zI(O){let I=String(O||"").trim();if(!I||I==="__NONE__"||I==="ALL"||I==="-")return null;return I}function r2(O,I={}){let u=Z0(O),n=bI(I.backdate),k=zI(I.accountName),N=I.paymentChannel?String(I.paymentChannel).toUpperCase():null,V=n?{occurredAt:n}:{};switch(u){case"COIN_SALE":{let H=String(I.itemName||"").trim()||"Minecoins",A=String(I.buyer||"").trim()||null,z=String(I.recipient||"").trim()||A,Y=L(I.cashIn),K=L(I.cashOut),$=L(I.minecoinsIn),X=L(I.minecoinsOut),_=L(I.capitalCostIdr),W=String(I.description||"").trim()||`${H}${A?` -> ${A}`:""}`;return{...V,type:"COIN_SALE",description:W,buyer:A,recipient:z,itemName:H,accountName:k,paymentChannel:N||"QRIS",cashIn:Y,cashOut:K,minecoinsIn:$,minecoinsOut:X,...K===0&&_>0?{capitalCostIdr:_}:{}}}case"FX_DEPOSIT":{let H=g0(I.fxIn),A=L(I.cashOut),z=String(I.description||"").trim()||`DEPOSIT BRL (R$ ${H})`;return{...V,type:"FX_DEPOSIT",description:z,accountName:k,paymentChannel:N||"BANK",fxCurrency:"BRL",fxIn:H,cashOut:A}}case"MINECOIN_BUY":{let H=L(I.minecoinsIn),A=g0(I.fxOut),z=L(I.cashOut),Y=String(I.description||"").trim()||`Buy ${Q(H)} Minecoins`;return{...V,type:"MINECOIN_BUY",description:Y,accountName:k,minecoinsIn:H,cashOut:z,fxCurrency:A>0?"BRL":null,fxOut:A}}case"TOKEN_CONVERT":{let H=L(I.tokensIn),A=L(I.minecoinsOut),z=String(I.description||"").trim()||`${H} gift tokens`;return{...V,type:"TOKEN_CONVERT",description:z,accountName:k,tokensIn:H,minecoinsOut:A}}case"GIVEAWAY":{let H=L(I.tokensOut),A=L(I.cashOut),z=L(I.capitalCostIdr),Y=String(I.recipient||"").trim()||null,K=String(I.description||"").trim()||"Giveaway / Promo";return{...V,type:"GIVEAWAY",description:K,accountName:k,recipient:Y,tokensOut:H,cashOut:A,...z>0?{capitalCostIdr:z}:{}}}case"OP_COST":{let H=L(I.cashOut),A=L(I.minecoinsOut),z=String(I.description||"").trim()||"OP Cost";return{...V,type:"OP_COST",description:z,accountName:k,paymentChannel:N,cashOut:H,minecoinsOut:A}}case"PRIVE":{let H=L(I.cashOut),A=String(I.description||"").trim()||"Prive Withdrawal";return{...V,type:"PRIVE",description:A,accountName:k,paymentChannel:N||"BANK",cashOut:H}}case"BANK_ADJUST":{let H=I.adjustKind||"CASHBACK_INTEREST",A=L(I.amount),z=H==="BANK_OUT",Y=H==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":H==="BANK_IN"||H==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",K=Y==="CAPITAL_INJECTION"?"Capital Injection":Y==="BANK_ADJUSTMENT"?z?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...V,type:Y,description:String(I.description||"").trim()||K,accountName:k,paymentChannel:N||"BANK",cashIn:z?0:A,cashOut:z?A:0}}case"TOKEN_WRITE_OFF":{let H=L(I.tokensOut),A=L(I.capitalCostIdr),z=String(I.description||"").trim()||"Token Write-Off";return{...V,type:"TOKEN_WRITE_OFF",description:z,accountName:k,tokensOut:H,...A>0?{capitalCostIdr:A}:{}}}}}function nI(O,I){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${O.map((u)=>`<button type="button" data-${I}="${E(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${E(u.label)}</button>`).join("")}
      </div>
    `}function a2(O){let I=Z0(O.mode),u=v0(O.accounts||[],O.wallets||[],"picker"),n=O.accountName||u.find((H)=>H.value!=="__NONE__")?.value||"__NONE__",k=O.paymentChannel||kI(I),N=Number(O.rates?.tokenRateIdr)||o.tokenRateIdr,V="";if(I==="COIN_SALE")V=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${nI(VI,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${E(O.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${E(O.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${E(O.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${E(O.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${E(O.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${E(O.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${E(O.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${C({id:"ql-channel",options:K0,value:k,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${C({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(I==="FX_DEPOSIT")V=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${E(O.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${E(O.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${E(O.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${C({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${C({id:"ql-channel",options:K0,value:k,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(I==="MINECOIN_BUY")V=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${nI(VI,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${E(O.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${E(O.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${E(O.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${E(O.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${C({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
          </div>
        `;else if(I==="TOKEN_CONVERT")V=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${nI(iI,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${E(O.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${E(O.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${E(O.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${C({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
          </div>
        `;else if(I==="GIVEAWAY")V=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${E(O.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${E(O.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${E(O.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${E(O.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${C({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${E(Q(Math.round(N)))} / tok).
          </div>
        `;else if(I==="OP_COST")V=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${E(O.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${E(O.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${E(O.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${C({id:"ql-channel",options:K0,value:k,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${C({id:"ql-account",options:u,value:O.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(I==="PRIVE")V=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${E(O.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${E(O.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${C({id:"ql-channel",options:K0,value:k,action:"ql-set-channel"})}
          </div>
        `;else if(I==="BANK_ADJUST"){let H=O.adjustKind||"CASHBACK_INTEREST";V=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${S({options:o2,value:H,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${E(O.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${E(O.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${C({id:"ql-channel",options:K0,value:k,action:"ql-set-channel"})}
          </div>
        `}else if(I==="TOKEN_WRITE_OFF")V=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${E(O.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${E(O.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${C({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${E(O.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${cI.map((H)=>`<button type="button" data-ql-mode="${E(H.id)}" class="btn btn-sm btn-pill ${I===H.id?"btn-primary":"btn-secondary"}">${E(H.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${V}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${E(O.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function t2(O,I,u){let n=(k,N)=>{let V=O.querySelector(k);if(V)V.value=String(N)};if(I==="COIN_SALE")if(n("#ql-item",u.itemName),n("#ql-cash-out",u.idrCost),u.fxOut>0)n("#ql-mc-in",0),n("#ql-mc-out",u.minecoins);else n("#ql-mc-in",u.minecoins),n("#ql-mc-out",u.minecoins),n("#ql-cap-cost","");else if(I==="MINECOIN_BUY")n("#ql-mc-in",u.minecoins),n("#ql-cash-out",u.idrCost),n("#ql-fx-out",u.fxOut),n("#ql-desc",u.fxOut>0?`Buy ${Q(u.minecoins)} Minecoins (BRL)`:`Buy ${Q(u.minecoins)} Minecoins`)}function e2(O,I){let u=(n,k)=>{let N=O.querySelector(n);if(N)N.value=String(k)};u("#ql-tok-in",I.tokens),u("#ql-mc-out",I.minecoinsOut),u("#ql-desc",I.description)}function j0(O,I="COIN_SALE"){let{state:u}=O,n=Z0(I),N=v0(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((A)=>A.value!=="__NONE__")?.value||"__NONE__",V={mode:n,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:gI(n,N),paymentChannel:kI(n),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},H=()=>{let A=a2(V);R(A,(z)=>{let Y=M(z,(X,_)=>{if(X==="ql-set-account")V.accountName=_;if(X==="ql-set-channel")V.paymentChannel=_});c(z,"ql-adjust-kind",(X)=>{V.adjustKind=X;let _=z.querySelector("#ql-desc");if(_){let W={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};_.value=W[X]||_.value}}),z.querySelector("#ql-set-now")?.addEventListener("click",()=>{let X=A0(new Date().toISOString()),_=z.querySelector("#ql-backdate");if(_)_.value=X;V.backdate=X}),z.querySelectorAll("[data-ql-mode]").forEach((X)=>{X.addEventListener("click",()=>{V.mode=Z0(X.getAttribute("data-ql-mode")),V.backdate=z.querySelector("#ql-backdate")?.value||"",V.paymentChannel=kI(V.mode),V.accountName=gI(V.mode,N),H()})}),z.querySelectorAll("[data-mc-preset]").forEach((X)=>{X.addEventListener("click",()=>{let _=VI.find((W)=>W.id===X.getAttribute("data-mc-preset"));if(!_)return;if(t2(z,V.mode,_),V.mode==="COIN_SALE"&&_.fxOut>0){let W=Number(V.rates?.minecoinRateIdr)||o.minecoinRateIdr,j=z.querySelector("#ql-cap-cost");if(j)j.value=String(Math.round(_.minecoins*W))}J(`Applied ${_.label}`,"info")})}),z.querySelectorAll("[data-tok-preset]").forEach((X)=>{X.addEventListener("click",()=>{let _=iI.find((W)=>W.id===X.getAttribute("data-tok-preset"));if(!_)return;e2(z,_),J(`Applied ${_.label}`,"info")})});let K=z.querySelector("#ql-form"),$=z.querySelector("#ql-submit");return K?.addEventListener("submit",async(X)=>{X.preventDefault();let _=(j)=>z.querySelector(j)?.value??"",W;try{W=r2(V.mode,{accountName:V.accountName,paymentChannel:V.paymentChannel,adjustKind:V.adjustKind,backdate:_("#ql-backdate"),buyer:_("#ql-buyer"),itemName:_("#ql-item"),description:_("#ql-desc"),recipient:_("#ql-recipient"),cashIn:_("#ql-cash-in"),cashOut:_("#ql-cash-out"),fxIn:_("#ql-fx-in"),fxOut:_("#ql-fx-out"),minecoinsIn:_("#ql-mc-in"),minecoinsOut:_("#ql-mc-out"),tokensIn:_("#ql-tok-in"),tokensOut:_("#ql-tok-out"),capitalCostIdr:_("#ql-cap-cost"),amount:_("#ql-amount")})}catch(j){J(j?.message||"Invalid input","error");return}if(W.type==="GIVEAWAY"&&W.tokensOut<=0&&W.cashOut<=0){J("Enter tokens out or cash out for giveaway","error");return}if(W.type==="OP_COST"&&W.cashOut<=0&&W.minecoinsOut<=0){J("Enter cash out or minecoins out for OP cost","error");return}$.disabled=!0;try{let j=await T("/api/admin/ledger",W);U();let G=j?.entry?.orderId||j?.entry?.type||"Entry";if(J(`Saved ${G}`,"success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0})}catch(j){J(j?.message||"Failed saving ledger entry","error"),$.disabled=!1}}),Y})};H()}var I1=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],O1=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],u1=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function m0(O){let I=String(O??"").trim();if(!I||I==="__NONE__")return null;return I}function n1(O={}){let I=String(O.description??"").trim();if(!I)throw new Error("Description is required");let u=bI(O.occurredAt),n=String(O.type??"").trim().toUpperCase(),k=String(O.paymentChannel??"").trim().toUpperCase(),N=String(O.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...n?{type:n}:{},description:I,orderId:m0(O.orderId),accountName:zI(O.accountName),paymentChannel:!k||k==="__NONE__"?null:k,cashIn:L(O.cashIn),cashOut:L(O.cashOut),fxCurrency:!N||N==="__NONE__"?null:N,fxIn:g0(O.fxIn),fxOut:g0(O.fxOut),minecoinsIn:L(O.minecoinsIn),minecoinsOut:L(O.minecoinsOut),tokensIn:L(O.tokensIn),tokensOut:L(O.tokensOut),capitalCostIdr:L(O.capitalCostIdr),buyer:m0(O.buyer),recipient:m0(O.recipient),itemName:m0(O.itemName)}}function V1(O={}){let I=v0(O.accounts||[],O.wallets||[],"picker"),u=zI(O.accountName);if(u&&!I.some((A)=>A.value===u))I.push({value:u,label:u});let n=u||"__NONE__",k=O.paymentChannel?String(O.paymentChannel).toUpperCase():"__NONE__",N=O.fxCurrency?String(O.fxCurrency).toUpperCase():"__NONE__",V=O.occurredAtLocal!==void 0?O.occurredAtLocal:A0(O.occurredAt),H=HI.has(O.type)&&Boolean(O.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${E(O.orderId||O.id||"")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${H?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`:""}

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${C({id:"el-type",options:I1,value:O.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${E(V)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${E(O.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${E(O.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${E(O.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${C({id:"el-fx-currency",options:u1,value:N,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${E(O.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${E(O.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${E(O.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${E(O.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${E(O.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${E(O.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${E(O.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${C({id:"el-account",options:I,value:n,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${C({id:"el-channel",options:O1,value:k,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${E(O.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${E(O.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${E(O.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${E(O.recipient??"")}" />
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
    `}function pI(O,I,u){let n=HI.has(I.type)&&Boolean(I.orderId);w({title:n?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:n?`Removes "${I.description}" (${x(I.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${I.description}" (${x(I.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await O0(`/api/admin/ledger/${encodeURIComponent(I.id)}`),J("Ledger entry deleted","info"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function k1(O,I,{onDeletedOrSaved:u}={}){if(!I)return;let{state:n}=O,k={...I,accounts:n.accounts||[],wallets:n.financeSummary?.accountWallets||[],type:I.type||"OP_COST",accountName:I.accountName||"__NONE__",paymentChannel:I.paymentChannel||"__NONE__",fxCurrency:I.fxCurrency||"__NONE__",occurredAtLocal:A0(I.occurredAt)},N=V1(k);R(N,(V)=>{let H=M(V,(Y,K)=>{if(Y==="el-set-type")k.type=K;if(Y==="el-set-account")k.accountName=K;if(Y==="el-set-channel")k.paymentChannel=K;if(Y==="el-set-fx-currency")k.fxCurrency=K});V.querySelector("#el-set-now")?.addEventListener("click",()=>{let Y=A0(new Date().toISOString()),K=V.querySelector("#el-occurred-at");if(K)K.value=Y;k.occurredAtLocal=Y}),V.querySelector("#el-delete")?.addEventListener("click",()=>{U(),pI(O,I,u)});let A=V.querySelector("#el-form"),z=V.querySelector("#el-submit");return A?.addEventListener("submit",async(Y)=>{Y.preventDefault();let K=(X)=>V.querySelector(X)?.value??"",$;try{$=n1({occurredAt:K("#el-occurred-at"),type:k.type,description:K("#el-desc"),orderId:K("#el-order-id"),accountName:k.accountName,paymentChannel:k.paymentChannel,cashIn:K("#el-cash-in"),cashOut:K("#el-cash-out"),fxCurrency:k.fxCurrency,fxIn:K("#el-fx-in"),fxOut:K("#el-fx-out"),minecoinsIn:K("#el-mc-in"),minecoinsOut:K("#el-mc-out"),tokensIn:K("#el-tok-in"),tokensOut:K("#el-tok-out"),capitalCostIdr:K("#el-cap-cost"),buyer:K("#el-buyer"),recipient:K("#el-recipient"),itemName:K("#el-item")})}catch(X){J(X?.message||"Invalid input","error");return}if(z)z.disabled=!0;try{if(await b(`/api/admin/ledger/${encodeURIComponent(I.id)}`,$),U(),J("Ledger entry updated","success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(X){if(J(X?.message||"Failed updating ledger entry","error"),z)z.disabled=!1}}),H})}function H1({tab:O="sync",channels:I={},fromChannel:u="QRIS",toChannel:n="BANK"}={}){let k={BANK:Math.round(Number(I?.BANK)||0),QRIS:Math.round(Number(I?.QRIS)||0)},N=k.BANK+k.QRIS,V=O==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${C({id:"bs-from",options:K0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${C({id:"bs-to",options:K0,value:n,action:"bs-set-to"})}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${k[u]>0?k[u]:""}" placeholder="e.g. 250000" required />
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
                  ${NI.map((H)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${E(H.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${Z(k[H.key])} &middot; ${E(H.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${E(H.key)}"
                            data-bs-channel="${E(H.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${k[H.key]}"
                            aria-label="${E(H.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${Z(N)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${Z(N)}</strong></span>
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
          <button type="button" data-bs-tab="sync" class="btn btn-sm btn-pill ${O==="sync"?"btn-primary":"btn-secondary"}">Sync Real Balances</button>
          <button type="button" data-bs-tab="transfer" class="btn btn-sm btn-pill ${O==="transfer"?"btn-primary":"btn-secondary"}">Settle GoPay &rarr; m-Banking</button>
        </div>
        ${V}
      </div>
    `}function AI(O,I="sync"){let u=O.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},n={tab:I==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},k=()=>{let N=H1({tab:n.tab,channels:u,fromChannel:n.fromChannel,toChannel:n.toChannel});R(N,(V)=>{let H=M(V,(K,$)=>{if(K==="bs-set-from")n.fromChannel=$;if(K==="bs-set-to")n.toChannel=$});V.querySelectorAll("[data-bs-tab]").forEach((K)=>{K.addEventListener("click",()=>{n.tab=K.getAttribute("data-bs-tab")||"sync",k()})}),V.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{U(),j0(O,"BANK_ADJUST")});let A=()=>{let K=0;V.querySelectorAll("[data-bs-channel]").forEach((X)=>{K+=Math.max(0,Math.round(Number(X.value)||0))});let $=V.querySelector("#bs-new-total");if($)$.textContent=Z(K)};return V.querySelectorAll("[data-bs-channel]").forEach((K)=>{K.addEventListener("input",A)}),V.querySelector("#bs-sync-form")?.addEventListener("submit",async(K)=>{K.preventDefault();let $={};V.querySelectorAll("[data-bs-channel]").forEach((j)=>{$[j.getAttribute("data-bs-channel")]=j.value});let X=V.querySelector("#bs-sync-note")?.value||"",_=p2(u,$,X);if(_.length===0){J("All balances already match","info"),U();return}let W=V.querySelector("#bs-sync-submit");if(W)W.disabled=!0;try{for(let j of _)await T("/api/admin/ledger",j);if(U(),J(`Synced ${_.length} channel balance(s)`,"success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0})}catch(j){if(J(j?.message||"Failed syncing balances","error"),W)W.disabled=!1}}),V.querySelector("#bs-transfer-form")?.addEventListener("submit",async(K)=>{K.preventDefault();let $=V.querySelector("#bs-transfer-amount")?.value,X=V.querySelector("#bs-transfer-note")?.value||"",_;try{_=d2($,n.fromChannel,n.toChannel,X)}catch(j){J(j?.message||"Invalid transfer input","error");return}let W=V.querySelector("#bs-transfer-submit");if(W)W.disabled=!0;try{for(let j of _)await T("/api/admin/ledger",j);if(U(),J(`Recorded ${Z(Number($))} transfer`,"success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0})}catch(j){if(J(j?.message||"Failed recording transfer","error"),W)W.disabled=!1}}),H})};k()}async function EI(O,I={}){let{state:u}=O,n=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")n.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")n.set("type",u.ledgerTypeFilter);if(n.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())n.set("search",u.ledgerSearch.trim());n.set("page",String(u.ledgerPage||1)),n.set("limit","25");let k=await f(`/api/admin/ledger?${n.toString()}`,I);if(u.ledgerEntries=Array.isArray(k.entries)?k.entries:[],u.ledgerPagination=k.pagination||{page:1,limit:25,total:0,totalPages:1},k.rates)u.ledgerRates=k.rates;return k}function N1(O,{readOnly:I=!1}={}){if(!O||O.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return O.map((u)=>{let n=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),k=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,N=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),V=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),H=u.fxCurrency==="TRY"&&k!==0,A=u.fxCurrency==="BRL"&&k!==0,z=s2[u.type]||{label:u.type,cls:"badge-muted"},Y=!I&&HI.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${z.cls}">${E(z.label)}</span>
                    ${Y?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${E(u.orderId)}</strong>`:""}
                    ${H?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${A?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${E(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${E(x(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${E(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${n>0?"var(--success)":n<0?"var(--danger)":"var(--text-muted)"};">
                  ${E(uI(n,Z))}
                </td>
                <td class="num-right mono" style="color:${A?"var(--success)":"var(--text-muted)"};">
                  ${k===0?"-":`${k>0?"+":"-"}${E(Q(Math.abs(k)))} ${E(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${N>0?"var(--accent-text)":N<0?"var(--warning)":"var(--text-muted)"};">
                  ${E(uI(N,Q))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${V>0?"var(--success)":V<0?"var(--danger)":"var(--text-muted)"};">
                  ${E(uI(V,Q))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${E(u.accountName||"-")}</div>
                  ${u.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${E(u.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${I?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${E(u.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${E(u.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function vI(O,I){let u=(I.ledgerSearch||"").trim().toLowerCase(),n=I.ledgerTypeFilter||"ALL",k=n==="ALL"?null:new Set(n.split(",")),N=O.filter((K)=>{if(k&&!k.has(K.type))return!1;if(u){if(![K.description,K.orderId,K.accountName,K.recipient,K.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),V=25,H=N.length,A=Math.max(1,Math.ceil(H/25)),z=Math.min(A,Math.max(1,Number(I.ledgerPage)||1)),Y=(z-1)*25;return{entries:N.slice(Y,Y+25),pagination:{page:z,limit:25,total:H,totalPages:A}}}function dI(O){let{state:I}=O,u=v0(I.accounts||[],I.financeSummary?.accountWallets||[],"filter"),n=I.ledgerRates||I.financeSummary?.weightedRates,k=I.ledgerEntries||[],N=W0(k,n),V=R0(I.financeSummary,I.accounts,k),H=I.ledgerMethodTab||"BRAZIL",A=RI(I.orders||[]),z=[{value:"BRAZIL",label:`Brazil Method (Live · ${Q(I.ledgerPagination?.total??k.length)})`},{value:"WINDOWS",label:`Windows Bundle (${Q(A.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${Q(OI.length)})`}],Y=k,K=I.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},$=H==="WINDOWS"||H==="TURKEY";if(H==="WINDOWS"){let X=vI(A,I);Y=X.entries,K=X.pagination}else if(H==="TURKEY"){let X=vI(OI,I);Y=X.entries,K=X.pagination}return`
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
              ${B.refresh}<span>${I.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${B.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${Q(V.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${Z(V.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${E(Number(V.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(V.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${Q(V.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(V.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${Q(V.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(V.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${Q(V.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${N?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${Z(N.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${E(Number(N.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${E(Number(N.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${S({options:z,value:H,action:"ledger-method-tab"})}
          </div>

          ${H==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:H==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${C({id:"ledger-account",options:u,value:I.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${P({id:"switch-try-history",checked:Boolean(I.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${S({options:l2,value:I.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${E(I.ledgerSearch||"")}"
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
                ${N1(Y,{readOnly:$})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${K.page} of ${K.totalPages} &middot; ${Q(K.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${K.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${K.page>=K.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function oI(O,I){let u=O.querySelector("#ledger-view-root");if(!u)return()=>{};let n=null,k=async()=>{let H=typeof document!=="undefined"?document.activeElement:null,A=H?.id==="ledger-search-input",z=A?H.selectionStart:null,Y=A?H.selectionEnd:null;I.state.ledgerLoading=!0;try{await EI(I)}catch(K){J(K?.message||"Failed loading ledger","error")}finally{if(I.state.ledgerLoading=!1,I.render(),A){let K=O.querySelector("#ledger-search-input");if(K){if(K.focus(),z!==null&&Y!==null)K.setSelectionRange(z,Y)}}}},N=M(u,(H,A)=>{if(H==="set-ledger-account")I.state.ledgerAccountFilter=A,I.state.ledgerPage=1,k()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{j0(I,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{AI(I,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{w({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let H of wI)await T("/api/admin/ledger",H);if(J("Logged Dec 12 Brazil batch (5 entries)","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else await k()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{k()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{I.state.ledgerShowTryHistory=!I.state.ledgerShowTryHistory,I.state.ledgerPage=1,k()}),c(u,"ledger-method-tab",(H)=>{I.state.ledgerMethodTab=H||"BRAZIL",I.state.ledgerPage=1,I.render()}),c(u,"ledger-type",(H)=>{if(I.state.ledgerTypeFilter=H,I.state.ledgerPage=1,(I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")k();else I.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(H)=>{if(I.state.ledgerSearch=H.target.value,I.state.ledgerPage=1,(I.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let A=H.target.selectionStart,z=H.target.selectionEnd;I.render();let Y=O.querySelector("#ledger-search-input");if(Y){if(Y.focus(),A!==null&&z!==null)Y.setSelectionRange(A,z)}return}clearTimeout(n),n=setTimeout(()=>{k()},280)}),u.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((I.state.ledgerPage||1)>1)if(I.state.ledgerPage-=1,(I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")k();else I.render()}),u.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let A=I.state.ledgerPagination?.totalPages||1;if((I.state.ledgerPage||1)<A)I.state.ledgerPage=(I.state.ledgerPage||1)+1,k()}else I.state.ledgerPage=(I.state.ledgerPage||1)+1,I.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((H)=>{H.addEventListener("click",()=>{let A=H.getAttribute("data-ledger-edit"),z=(I.state.ledgerEntries||[]).find((Y)=>Y.id===A);if(!z)return;k1(I,z,{onDeletedOrSaved:k})})}),u.querySelectorAll("[data-ledger-del]").forEach((H)=>{H.addEventListener("click",()=>{let A=H.getAttribute("data-ledger-del"),z=(I.state.ledgerEntries||[]).find((Y)=>Y.id===A);if(!z)return;pI(I,z,k)})}),()=>{clearTimeout(n),N()}}function J0(O){return mI(O?.financeSummary||null,O?.orders||[],O?.financeRange||"all",{brazilEraOnly:Boolean(O?.brazilEraOnly),ledgerEntries:O?.ledgerEntries||[]})}var z1=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],A1=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],E1=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function Y1(O="all"){return{range:O,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function lI(O){if(O>=1e6)return`${(O/1e6).toFixed(1)}M`;if(O>=1000)return`${Math.round(O/1000)}k`;return String(Math.round(O))}function K1(O,I){if(!O||O.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(I!==null&&I!==void 0&&O[I])return{...O[I],idx:I};let u=0;for(let n=1;n<O.length;n++)if((O[n].revenue||0)>=(O[u].revenue||0))u=n;return{...O[u],idx:u}}function sI(O){let I=Number(O.revenue)||0,u=Number(O.netProfit)||0,n=I>0?Math.round(u/I*100):0;return`
      <span><strong>${E(O.label)}</strong> &middot; ${Q(O.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${Z(I)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${Z(u)}</strong> (${n}%)</span>
      </span>
    `}function J1(O,I){let u=Array.isArray(O)&&O.length>0?O:[{label:"-",revenue:0,netProfit:0,sales:0}],n=Math.max(1e5,...u.map((_)=>Math.max(0,Number(_.revenue)||0))),k=u.length>14?30:48,N=Math.max(520,62+u.length*k),V=198,H=48,A=30,z=152,Y=(N-48-12)/u.length,K=Math.max(6,Math.min(15,Math.floor(Y*0.34))),$=Math.max(24,Math.floor(Y*0.92)),X=K1(u,I);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${N} 198" style="width:100%;min-width:${Math.min(N,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${N-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${N-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${N-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${E(lI(n))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${E(lI(n/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((_,W)=>{let j=48+Y*W+Y/2,G=Math.max(0,Number(_.revenue)||0),q=Number(_.netProfit)||0,y=G>0?Math.max(6,Math.round(G/n*152)):3,l=q>0?Math.max(6,Math.round(q/n*152)):3,p=X.idx===W&&I!==null&&I!==void 0,XI=q<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${W}" style="cursor:pointer;">
                        <rect data-chart-bg="${W}" x="${j-$/2}" y="10" width="${$}" height="162" rx="8" fill="${p?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${j-K-1.5}" y="${166-y}" width="${K}" height="${y}" rx="3" fill="var(--accent)" opacity="${G>0?0.92:0.24}"/>
                        <rect x="${j+1.5}" y="${166-l}" width="${K}" height="${l}" rx="3" fill="${XI}" opacity="${q!==0?0.92:0.24}"/>
                        <text x="${j}" y="190" text-anchor="middle" fill="${p?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${E(_.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${sI(X)}
        </div>
      </div>
    `}async function Q0(O,I={}){let{state:u}=O,n=u.financeRange||"all",k=await f(`/api/admin/finance/summary?range=${encodeURIComponent(n)}`,I);if(k.summary){u.financeSummary=k.summary,u.ledgerRates=k.summary.weightedRates||u.ledgerRates;let N=k.summary.monthlyMatrix||[];if(N.length>0&&(!u.priveMonth||!N.some((V)=>V.month===u.priveMonth)))u.priveMonth=N[0].month}return k}async function U0(O,I={}){let{state:u}=O,n=new URLSearchParams;if(n.set("range",u.financeRange||"all"),n.set("category",u.txCategoryFilter||"ALL"),n.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())n.set("search",u.txSearch.trim());n.set("page",String(u.txPage||1)),n.set("limit","25");let k=await f(`/api/admin/finance/transactions?${n.toString()}`,I);return u.txItems=Array.isArray(k.items)?k.items:[],u.txPagination=k.pagination||{page:1,limit:25,total:0,totalPages:1},k}function YI(O){let{state:I}=O,u=I.financeRange||"all",n=Boolean(I.brazilEraOnly),k=J0(I),N=k?.performance||Y1(u),V=k?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${n?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${n?"Brazil Method Only (Dec 12+) · Show All":"All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${E(N.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${z1.map((H)=>{let A=u===H.key;return`<button type="button" data-set-range="${H.key}" aria-pressed="${A?"true":"false"}" class="btn btn-sm btn-pill ${A?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${H.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${Z(N.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${Z(N.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${Z(N.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${N.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${Z(N.netProfit)} <span style="font-size:12px;">(${N.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${Q(N.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${Z(N.aov)})</span>
            </div>
          </div>
        </div>

        ${J1(V,I.activeChartIdx)}
      </div>
    `}function KI(O,I,u){O.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{I.state.brazilEraOnly=!I.state.brazilEraOnly,I.state.activeChartIdx=null,I.render()}),O.querySelectorAll("[data-set-range]").forEach((k)=>{k.addEventListener("click",async()=>{let N=k.getAttribute("data-set-range");if(!N||N===I.state.financeRange)return;I.state.financeRange=N,I.state.activeChartIdx=null,I.state.txPage=1,I.state.financeLoading=!0;try{let V=[Q0(I)];if(typeof u==="function")V.push(u());await Promise.all(V)}catch(V){J(V?.message||"Failed loading range data","error")}finally{I.state.financeLoading=!1,I.render()}})});let n=(k)=>{let N=J0(I.state)?.chartBuckets||[];if(!N[k])return;I.state.activeChartIdx=k;let V=O.querySelector("#chart-readout-bar");if(V)V.innerHTML=sI({...N[k],idx:k});O.querySelectorAll("[data-chart-bg]").forEach((H)=>{let A=Number(H.getAttribute("data-chart-bg"));H.setAttribute("fill",A===k?"var(--accent-soft)":"transparent")})};O.querySelectorAll("[data-chart-idx]").forEach((k)=>{let N=Number(k.getAttribute("data-chart-idx"));k.addEventListener("click",()=>n(N)),k.addEventListener("mouseenter",()=>n(N))})}function _1(O){let I=O?.eraBreakdown?.eras||[{...i.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...i.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...i.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[I[2],I[1],I[0]].filter(Boolean),n=O?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(n?.salesCount>0)&&n?`<span class="badge badge-success mono">All Time: ${Q(n.salesCount)} orders &middot; ${Z(n.grossRevenue)} &middot; ${n.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((N)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${N.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${N.badgeCls}">${E(N.shortLabel)}</span>
                        <span class="badge ${N.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${N.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${E(N.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${E(N.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${Q(N.salesCount)} &middot; ${Q(N.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${Z(N.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${Z(N.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${N.grossProfit>=0?"var(--success)":"var(--danger)"};">${Z(N.grossProfit)} (${N.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${n0.rowsCount} rows &middot; ${n0.startDate} to ${n0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${Z(n0.closingCashIdr)}</strong> &middot;
            Prive ${Z(n0.priveIdr)} &middot;
            OP ${Z(n0.opCostIdr)} &middot;
            Cashback ${Z(n0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function X1(O){let I=O?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(O?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${I.roi}%`:"INFINITE",sub:u>0?`On ${Z(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${I.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${I.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:Z(I.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${I.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${I.netMargin}%`,sub:"After OP & promo",color:I.netMargin>=0?"var(--success)":"var(--danger)"}].map((k)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${E(k.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${k.color};margin-top:3px;">${E(k.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${E(k.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function $1(O){let I=(O?.categories||[]).filter((n)=>n.code==="HIVE"||n.code==="COIN");return`
      <div class="grid-2">
        ${(I.length>0?I:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((n)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${n.code==="HIVE"?"badge-accent":"badge-success"}">${E(n.code)}</span>
                        <strong style="font-size:14px;">${E(n.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${Q(n.salesCount)} sales &middot; ${n.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${Z(n.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${Z(n.capitalCost)}</span>
                      <strong style="color:var(--success);">+${Z(n.grossProfit)} (${n.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function h1(O){let I=O?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">OP Costs, Giveaways &amp; Write-Offs</h3>
            <div style="font-size:12px;color:var(--text-muted);">Operational expenses, promotional token burn, Prive &amp; banned account write-offs</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary">+ Log OP</button>
            <button type="button" data-open-quicklog="GIVEAWAY" class="btn btn-sm btn-secondary">+ Giveaway</button>
            <button type="button" data-open-quicklog="PRIVE" class="btn btn-sm btn-secondary">+ Prive</button>
          </div>
        </div>

        <div class="grid-3">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Costs (Range)</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${Z(I.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${Q(I.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${Z(I.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${Q(I.tokenWriteOffTokens)} tok (${I.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${Z(O?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!I.items||I.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${I.items.map((u)=>`
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${u.type==="OP_COST"?"badge-danger":"badge-warning"}">${u.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${E(u.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${E(x(u.occurredAt))}
                                    ${u.accountName?` &middot; ${E(u.accountName)}`:""}
                                    ${u.recipient?` &middot; &rarr; ${E(u.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${Z(u.costIdr)}</strong>
                                  ${u.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${Q(u.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function W1(O,I){let u=O.txItems||[],n=O.txPagination||{page:1,limit:25,total:0,totalPages:1},k=I?.weightedRates,N=k&&!I0(k)?Number(k.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${S({options:A1,value:O.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${C({id:"tx-method",options:E1,value:O.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${E(O.txSearch||"")}"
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((V)=>{let A=V.category==="HIVE"?u0({id:V.orderId,createdAt:V.occurredAt,tokenCost:V.tokenCost,totalNominal:V.grossRevenue},N):null,z=A?A.cogsIdr:V.capitalCostIdr,Y=A?A.profitIdr:V.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${E(V.orderId)}</strong>
                                        <span class="badge ${V.category==="HIVE"?"badge-accent":"badge-success"}">${E(V.category)}</span>
                                        ${A?`<span class="badge ${A.era.badgeCls}">${E(A.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${E(x(V.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${E(V.buyer)}</strong>
                                      ${V.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${E(V.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${E(V.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${V.accountName?E(V.accountName):"-"}
                                        ${V.tokenCost>0?` &middot; ${Q(V.tokenCost)} tok`:""}
                                        ${V.minecoinsOut>0?` &middot; ${Q(V.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${E(V.paymentChannel)}</td>
                                    <td class="num-right mono">${Z(V.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${Z(z)}</td>
                                    <td class="num-right mono" style="color:${Y>=0?"var(--success)":"var(--danger)"};font-weight:800;">${Z(Y)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${n.page} of ${n.totalPages} &middot; ${Q(n.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${n.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${n.page>=n.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function rI(O){let{state:I}=O,u=J0(I);return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Finance &amp; Analytics</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">HIVE orders auto-sync by procurement method &middot; manual sales are COIN only</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${B.refresh}<span>${I.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${B.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${YI(O)}
        ${_1(u)}
        ${X1(u)}
        ${$1(u)}
        ${h1(u)}
        ${W1(I,u)}
      </div>
    `}function aI(O,I){let u=O.querySelector("#finance-view-root");if(!u)return()=>{};let n=null,k=async()=>{let V=typeof document!=="undefined"?document.activeElement:null,H=V?.id==="tx-search-input",A=H?V.selectionStart:null,z=H?V.selectionEnd:null;I.state.txLoading=!0;try{await U0(I)}catch(Y){J(Y?.message||"Failed loading transactions","error")}finally{if(I.state.txLoading=!1,I.render(),H){let Y=O.querySelector("#tx-search-input");if(Y){if(Y.focus(),A!==null&&z!==null)Y.setSelectionRange(A,z)}}}};KI(u,I,()=>U0(I));let N=M(u,(V,H)=>{if(V==="set-tx-method")I.state.txMethodFilter=H,I.state.txPage=1,k()});return c(u,"tx-category",(V)=>{I.state.txCategoryFilter=V,I.state.txPage=1,k()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{I.state.financeLoading=!0;try{await Promise.all([Q0(I),U0(I)]),J("Finance synced","success")}catch(V){J(V?.message||"Failed syncing finance","error")}finally{I.state.financeLoading=!1,I.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((V)=>{V.addEventListener("click",()=>{j0(I,V.getAttribute("data-open-quicklog"))})}),u.querySelector("#tx-search-input")?.addEventListener("input",(V)=>{I.state.txSearch=V.target.value,I.state.txPage=1,clearTimeout(n),n=setTimeout(()=>{k()},280)}),u.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((I.state.txPage||1)>1)I.state.txPage-=1,k()}),u.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let V=I.state.txPagination?.totalPages||1;if((I.state.txPage||1)<V)I.state.txPage=(I.state.txPage||1)+1,k()}),()=>{clearTimeout(n),N()}}var V0=50;function Z1(O,I=[]){if(!O||!Array.isArray(I))return!1;return I.some((u)=>u?.type==="PRIVE"&&(u.orderId===O||String(u.description||"").includes(O)))}function tI(O,I,u){let n=String(I||"").trim();if(!n)return u;if(!O||n.includes(O))return n;return`${n} (${O})`}var j1=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function q0(O){if(!O)return!1;return O.status==="REFUND_REQUESTED"||Boolean(O.refundRequestedAt)&&O.status!=="REFUNDED"&&O.status!=="SUCCESS"}function I2(O){if(!O)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(O.status)||q0(O)}function y0(O=[]){return O.filter(I2).length}var eI={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function O2(O){let I=[h0(O.status)];if(q0(O)&&O.status!=="REFUND_REQUESTED")I.push('<span class="badge badge-danger">REFUND REQ</span>');return I.join("")}function Q1(O){let I=O.orderFilter||"ALL",u=(O.orderSearch||"").trim().toLowerCase(),n=O.orderSort||"NEEDS_FIRST";return[...O.orders.filter((N)=>{if(I==="NEEDS_ACTION"){if(!I2(N))return!1}else if(I==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(N.status))return!1}else if(I==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(N.status))return!1}else if(I==="REFUND_REQUESTED"){if(!q0(N))return!1}else if(I!=="ALL"&&N.status!==I)return!1;if(u){if(![N.id,N.gamertag,N.itemName,N.platformUserId,N.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((N,V)=>{let H=new Date(N.createdAt||0).getTime()||0,A=new Date(V.createdAt||0).getTime()||0;if(n==="HIGHEST")return(Number(V.totalNominal)||0)-(Number(N.totalNominal)||0)||A-H;if(n==="NEEDS_FIRST"){let z=q0(N)&&N.status!=="REFUND_REQUESTED"?2:eI[N.status]||9,Y=q0(V)&&V.status!=="REFUND_REQUESTED"?2:eI[V.status]||9;return z-Y||A-H}return A-H})}function q1(O,I={}){let u=[],n=O.status,k=Z1(O.id,I.ledgerEntries);if(n==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${E(O.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${E(O.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${E(O.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))u.push(`<button type="button" data-order-act="retry" data-order-id="${E(O.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${E(O.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${E(O.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((q0(O)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(n))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(n))u.push(`<button type="button" data-order-act="refund" data-order-id="${E(O.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))u.push(`<button type="button" data-order-act="cancel" data-order-id="${E(O.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(n==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),k)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(O.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${E(O.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function u2(O){let I=O?.ledgerEntries||[],u=O?.ledgerRates||O?.financeSummary?.weightedRates;if(I.length>0)return W0(I,u).tokenRateIdr;if(!u||I0(u))return null;return Number(u.tokenRateIdr)||null}function n2(O,I){if(!O)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(I.orderActionSilent),n=u0(O,u2(I));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${E(O.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${E(O.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${n.era.badgeCls}">${E(n.era.shortLabel)}</span>
          ${O2(O)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${E(O.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${E(O.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${E(O.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${E(O.uniqueCode)})</span>
          <strong class="mono">${Z(O.totalNominal)}</strong>
        </div>
        ${O.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${E(O.voucherCode)} (-${Z(O.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(O.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${E(n.sourceLabel)})</span>
          <span class="mono">${Z(n.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${n.profitIdr>=0?"var(--success)":"var(--danger)"};">${Z(n.profitIdr)} (${n.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${E(x(O.createdAt))}</span>
        </div>
      </div>

      ${O.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${E(O.failureReason)}</div>`:""}
      ${O.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${E(x(O.refundRequestedAt))}): ${E(O.refundRequestedReason)}</div>`:""}
      ${O.refundNote||O.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${O.refundNote?`Refund Note: ${E(O.refundNote)}`:`Cancel Reason: ${E(O.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${P({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${q1(O,I)}
      </div>
    `}function V2(O){let I=Q1(O),u=Math.max(V0,Number(O.orderVisibleCount)||V0),n=I.slice(0,u),k=I.find((H)=>H.id===O.selectedOrderId)||n[0]||null;if(k&&O.selectedOrderId!==k.id)O.selectedOrderId=k.id;if(I.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let N=u2(O),V=Math.max(0,I.length-n.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${Q(n.length)} of ${Q(I.length)} matching orders</span>
            <span class="mono">Total loaded: ${Q((O.orders||[]).length)}</span>
          </div>
          ${n.map((H)=>{let A=k&&k.id===H.id,z=u0(H,N);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${A?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${E(H.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${E(H.id)}</strong>
                            ${O2(H)}
                            <span class="badge ${z.era.badgeCls}">${E(z.era.shortLabel)}</span>
                            <span class="badge badge-muted">${E(H.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${E(H.itemName)} &rarr; <span style="color:var(--accent-text);">${E(H.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${E(x(H.createdAt))} &middot; ${E(H.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${Z(H.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(H.tokenCost||0)} tok &middot; COGS ${Z(z.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${z.profitIdr>=0?"var(--success)":"var(--danger)"};">${z.profitIdr>=0?"+":""}${Z(z.profitIdr)} (${z.marginPercent}%)</div>
                        </div>
                      </div>
                      ${H.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${E(H.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${E(H.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${V>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,V)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${Q(I.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${n2(k,O)}
        </div>
      </div>
    `}function C1(O){let I=String(O?.orderId||O?.id||"").trim(),u=I.startsWith("HIVE-");return{id:I,platform:u?"manual_excel":"whatsapp",platformUserId:O.buyer||"-",gamertag:O.recipient||O.buyer||"-",itemName:O.itemName||"Hive Gift",tokenCost:Number(O.tokenCost)||0,uniqueCode:0,totalNominal:Number(O.grossRevenue)||0,capitalCostIdr:Number(O.capitalCostIdr)||0,fulfilledAccountGamertag:O.accountName||null,status:"SUCCESS",createdAt:O.occurredAt}}async function a(O,I={}){let[u,n]=await Promise.all([f("/api/orders?limit=50",I),f("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",I).catch(()=>null)]),k=[],N=new Set;for(let V of Array.isArray(u?.orders)?u.orders:[]){if(!V?.id||N.has(V.id))continue;N.add(V.id),k.push(V)}if(n&&Array.isArray(n.items)){let V=[...n.items],H=Math.min(20,Math.max(1,Number(n.pagination?.totalPages)||1));if(H>1){let A=[];for(let Y=2;Y<=H;Y+=1)A.push(f(`/api/admin/finance/transactions?range=all&category=HIVE&page=${Y}&limit=200`,I).catch(()=>null));let z=await Promise.all(A);for(let Y of z)if(Array.isArray(Y?.items))V.push(...Y.items)}for(let A of V){let z=String(A?.orderId||A?.id||"").trim();if(!z||N.has(z))continue;N.add(z),k.push(C1(A))}}return O.state.orders=k,O.state.orders}function k2(O){let{state:I}=O,u=y0(I.orders),n=[{value:"ALL",label:`All (${I.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${u})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],k=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${B.refresh}<span>${I.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${S({options:n,value:I.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${E(I.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${C({id:"order-sort",options:k,value:I.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${V2(I)}
        </div>
      </div>
    `}function G1(O,I){let u=Boolean(I.state.orderActionSilent),n=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${E(O.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${E(O.itemName)}</strong> &middot; Current: <strong class="mono">${E(O.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${E(O.gamertag)}"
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
          ${P({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;R(n,(k)=>{let N=k.querySelector("#edit-gamertag-input");N?.focus(),N?.select();let V=k.querySelector("#switch-fixtag-silent");V?.addEventListener("click",()=>{u=!u,V.setAttribute("aria-checked",u?"true":"false")});let H=k.querySelector("#edit-gamertag-form"),A=k.querySelector("#btn-save-gamertag");H?.addEventListener("submit",async(z)=>{z.preventDefault();let Y=(N?.value||"").trim();if(!j1.test(Y)){J("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}A.disabled=!0;try{await T(`/api/orders/${encodeURIComponent(O.id)}/update-gamertag`,{gamertag:Y,silent:u}),U(),J(`Updated gamertag for ${O.id} to ${Y}`,"success"),await a(I),I.render()}catch(K){J(K?.message||"Failed updating gamertag","error"),A.disabled=!1}})})}function T1(O,I){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${n2(O,I.state)}
      </div>
    `;R(u,(n)=>{n.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(k)=>{I.state.orderActionSilent=!I.state.orderActionSilent,k.currentTarget.setAttribute("aria-checked",I.state.orderActionSilent?"true":"false")}),n.querySelectorAll("[data-order-act]").forEach((k)=>{k.addEventListener("click",()=>{let N=k.getAttribute("data-order-act"),V=k.getAttribute("data-order-id");U(),H2(V,N,I)})})})}async function H2(O,I,u){let n=u.state.orders.find((N)=>N.id===O);if(!n)return;let k=Boolean(u.state.orderActionSilent);if(I==="fixtag"){G1(n,u);return}if(I==="retry"){try{await T(`/api/orders/${encodeURIComponent(n.id)}/retry`,{silent:k}),J(`Order ${n.id} re-enqueued for gifting`,"success"),await a(u),u.render()}catch(N){J(N?.message||"Retry failed","error")}return}if(I==="paid"){w({title:`Mark ${n.id} Paid?`,message:`This records manual payment for ${n.itemName} (${Z(n.totalNominal)}) and queues gifting to ${n.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:k,onConfirm:async({silent:N})=>{if(await T(`/api/orders/${encodeURIComponent(n.id)}/paid`,{silent:N}),J(`Order ${n.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(I==="paid_prive"){w({title:`Mark ${n.id} Paid as Prive?`,message:`Marks ${n.id} (${Z(n.totalNominal)}) as paid & queues gifting to ${n.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${n.id})`,showSilentToggle:!0,defaultSilent:k,onConfirm:async({note:N,silent:V})=>{await T(`/api/orders/${encodeURIComponent(n.id)}/paid`,{silent:V});let H=Math.max(0,Math.round(Number(n.totalNominal)||0));if(H>0)await T("/api/admin/ledger",{type:"PRIVE",description:tI(n.id,N,`Prive (Skipped Payment · ${n.id})`),accountName:null,paymentChannel:"QRIS",cashOut:H});if(J(`Order ${n.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(I==="mark_prive"){w({title:`Mark ${n.id} as Prive?`,message:`Logs a Prive offset of ${Z(n.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${n.id} · skipped payment)`,onConfirm:async({note:N})=>{let V=Math.max(0,Math.round(Number(n.totalNominal)||0));if(V>0)await T("/api/admin/ledger",{type:"PRIVE",description:tI(n.id,N,`Prive (Order ${n.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:V});if(J(`Logged ${n.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(I==="complete"){w({title:`Complete ${n.id} Manually?`,message:`Marks ${n.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:k,onConfirm:async({silent:N})=>{await T(`/api/orders/${encodeURIComponent(n.id)}/manual-complete`,{silent:N}),J(`Order ${n.id} marked SUCCESS`,"success"),await a(u),u.render()}});return}if(I==="refund"){w({title:`Mark ${n.id} Refunded?`,message:`Marks ${n.id} (${Z(n.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:k,onConfirm:async({note:N,silent:V})=>{await T(`/api/orders/${encodeURIComponent(n.id)}/refund`,{note:N||void 0,silent:V}),J(`Order ${n.id} marked REFUNDED`,"info"),await a(u),u.render()}});return}if(I==="cancel")w({title:`Cancel ${n.id}?`,message:`Cancels order ${n.id} (${n.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:k,onConfirm:async({note:N,silent:V})=>{await T(`/api/orders/${encodeURIComponent(n.id)}/cancel`,{reason:N||"Cancelled by admin",force:!0,silent:V}),J(`Order ${n.id} cancelled`,"info"),await a(u),u.render()}})}function N2(O,I){let u=O.querySelector("#orders-view-root");if(!u)return()=>{};let n=u.querySelector("#orders-results"),k=()=>{if(n)n.innerHTML=V2(I.state)},N=M(u,(z,Y)=>{if(z==="set-order-sort")I.state.orderSort=Y,I.state.orderVisibleCount=V0,k()});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{I.state.ordersLoading=!0,I.render();try{await a(I),J("Orders synced","success")}catch(z){J(z?.message||"Failed loading orders","error")}finally{I.state.ordersLoading=!1,I.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((z)=>{z.addEventListener("click",()=>{I.state.orderFilter=z.getAttribute("data-pill-val"),I.state.orderVisibleCount=V0,I.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(z)=>{I.state.orderSearch=z.target.value,I.state.orderVisibleCount=V0,k()});let A=(z)=>{let Y=z.target.closest("[data-orders-more]");if(Y){let W=Y.getAttribute("data-orders-more");if(W==="ALL")I.state.orderVisibleCount=Math.max(V0,(I.state.orders||[]).length);else{let j=Math.max(V0,Number(I.state.orderVisibleCount)||V0);I.state.orderVisibleCount=j+(Number(W)||50)}k();return}let K=z.target.closest("[data-inspect-order]");if(K){let W=K.getAttribute("data-inspect-order");I.state.selectedOrderId=W;let j=I.state.orders.find((G)=>G.id===W);if(j)T1(j,I);return}let $=z.target.closest("[data-order-act]");if($){let W=$.getAttribute("data-order-act"),j=$.getAttribute("data-order-id");H2(j,W,I);return}let X=z.target.closest("[data-zw-switch='toggle-order-silent']");if(X){I.state.orderActionSilent=!I.state.orderActionSilent,X.setAttribute("aria-checked",I.state.orderActionSilent?"true":"false");return}let _=z.target.closest("[data-select-order]");if(_&&!z.target.closest("button"))I.state.selectedOrderId=_.getAttribute("data-select-order"),k()};return n?.addEventListener("click",A),()=>{N(),n?.removeEventListener("click",A)}}var c0=o;function k0(O){return Number(O||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function U1(O=[]){let I=(Array.isArray(O)?O:[]).slice(-12).map((H)=>Math.max(0,Number(H.revenue)||0));if(I.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let u=Math.max(1,...I),n=I.map((H,A)=>{let z=8+A/(I.length-1)*244,Y=52-H/u*40;return{x:Math.round(z*10)/10,y:Math.round(Y*10)/10}}),k=n.map((H,A)=>`${A===0?"M":"L"}${H.x},${H.y}`).join(" "),N=`${k} L252,58 L8,58 Z`,V=n[n.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${N}" fill="url(#zwSparkArea)"/>
        <path d="${k}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${V.x}" cy="${V.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function z2(O,I,u,n){let k=Math.max(1,Math.min(500,Math.round(Number(O)||5))),N=Math.max(1000,Math.round(Number(u)||w0.baseTokenPriceIdr)),V=n===""||n===null||n===void 0?w0.discountPercent:Number(n),H=Number.isFinite(V)?Math.max(0,Math.min(90,Math.round(V*10)/10)):w0.discountPercent,A=Math.round(N*(1-H/100)),z=Number(I)||c0.tokenRateIdr,Y=k*N,K=k*A,$=Math.round(K*0.9),X=Math.round(k*z),_=K-X,W=K>0?Math.round(_/K*100):0;return{cleanQty:k,cleanBasePrice:N,cleanDiscount:H,unitSellPrice:A,effectiveRate:z,baseTotal:Y,finalPrice:K,specialPrice:$,capitalCost:X,estProfit:_,estMargin:W}}function A2(O){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${Z(O.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${Z(O.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${O.cleanDiscount}%)</span><strong>${Z(O.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${Z(O.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${E(k0(O.effectiveRate))}/tok)</span><span>${Z(O.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${O.estProfit>=0?"var(--success)":"var(--danger)"};">${Z(O.estProfit)} (${O.estMargin}%)</strong></div>
    `}function E2(O,I){let u=(O||[]).find((V)=>V.month===I)||(O||[])[0]||{month:"No Data",netProfit:0},n=Number(u.netProfit)||0,k=n>0?Math.round(n*0.7):0,N=n-k;return{month:u.month,net:n,prive70:k,retained30:N}}function Y2(O){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${Z(O.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${Z(O.retained30)}</div>
      </div>
    `}function y1(O,I){let u=I?.accountWallets||(O.accounts||[]).filter((V)=>V.status!=="RETIRED"&&V.status!=="BANNED").map((V)=>({id:V.id,gamertag:V.gamertag,status:V.status,brl:0,tryHist:0,minecoins:0,tokens:V.tokenBalance||0,costumeTokens:V.costumeTokens||0})),n=I?.weightedRates||c0,k=I?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:u.reduce((V,H)=>V+(Number(H.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},N=R0(I,O.accounts,O.ledgerEntries);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
            <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${Q(N.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
          </div>
          <span class="badge badge-accent mono">Total Stock: ${Z(N.totalValueIdr)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${E(k0(N.totalBrl))}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(N.brlIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">${Q(N.totalMinecoins)} MC</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(N.minecoinsIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--accent-text);margin-top:2px;">${Q(N.totalTokens)} tok</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(N.tokensIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${Q(N.totalCostumeTokens)} costume</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${Q(N.activeAccountsCount)} active accounts</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${u.length===0?'<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':u.map((V)=>`
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${E(V.gamertag)}</strong>
                                    ${h0(V.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${V.costumeTokens>0?`${Q(V.costumeTokens)} costume &middot; `:""}TRY Hist: ${Q(V.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${E(k0(V.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${Q(V.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${Q(V.tokens)}</div>
                                  </div>
                                </div>
                              </div>
                            `).join("")}
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Asset Valuation &amp; Latest Restock Rates</h3>
            <div style="font-size:12px;color:var(--text-muted);">Live inventory value calculated from your latest restock batch</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${Q(k.minecoinsCount)} &times; Rp ${E(k0(n.minecoinRateIdr))})</span></span>
              <strong class="mono">${Z(k.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${Q(k.tokensCount)} &times; Rp ${E(k0(n.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${Z(k.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${E(k0(k.brlCount))} &times; Rp ${E(k0(n.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${Z(k.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${n.tryRateIdr!==null&&n.tryRateIdr!==void 0?`Rp ${E(k0(n.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${Z(k.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function F1(O,I){let u=I?.monthlyMatrix||[],n=I?.weightedRates?.tokenRateIdr||c0.tokenRateIdr,k=z2(O.calcTokenQty,n,O.calcBaseTokenPrice,O.calcDiscountPercent),N=E2(u,O.priveMonth),V=u.length>0?u.map((H)=>({value:H.month,label:`${H.month} · Net ${Z(H.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
      <div class="grid-2">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
          <h3 style="margin:0;font-size:15px;font-weight:800;">Monthly Performance Matrix</h3>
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
                ${u.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>':u.map((H)=>`
                                    <tr>
                                      <td style="font-family:var(--font-sans);font-weight:700;">${E(H.month)} (${Q(H.sales)})</td>
                                      <td class="num-right">${Z(H.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${Z(H.opCost)}</td>
                                      <td class="num-right" style="color:${H.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${Z(H.netProfit)}</td>
                                      <td class="num-right"><strong>${H.marginPercent}%</strong></td>
                                    </tr>
                                  `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="surface" style="padding:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:14.5px;font-weight:800;">Price Calculator</h3>
              <span id="calc-rate-badge" class="badge badge-accent mono">${Z(k.unitSellPrice)} / tok (-${k.cleanDiscount}%)</span>
            </div>
            <div class="grid-2" style="gap:8px;margin-bottom:10px;">
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Hive Base (Rp / 160 MC)</span>
                <input id="calc-base-price" type="number" min="1000" step="500" value="${k.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Store Discount (%)</span>
                <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${k.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
              </label>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Decrease token quantity">-</button>
              <input id="calc-token-qty" type="number" min="1" max="500" value="${k.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
              <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Increase token quantity">+</button>
            </div>
            <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
              ${A2(k)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${C({id:"prive-month",options:V,value:N.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${Y2(N)}
            </div>
          </div>
        </div>
      </div>
    `}function K2(O){let{state:I}=O,u=J0(I),n=y0(I.orders||[]),k=u?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},N=[{name:"BANK",tag:"m-Banking",amount:k.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:k.QRIS||0,color:"var(--success)"},{name:"Capital Injected",tag:"Equity",amount:u?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:u?.totalWithdrawn||0,color:"var(--warning)"}],V=Boolean(u)&&Math.round(Number(u.bankBalance)||0)===0;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${n>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${B.bell}
                       <span>${n} order(s) need attention (Failed, Refund Req, or Pending)</span>
                     </div>
                     <button type="button" data-nav="orders" class="btn btn-sm btn-primary btn-pill">Open Orders</button>
                   </div>`:""}

        <!-- HERO VAULT CARD -->
        <div class="surface hero-vault-glow" style="padding:20px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
            <div style="display:flex;flex-wrap:wrap;gap:22px;align-items:flex-end;">
              <div>
                <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Bank / Cash Balance</div>
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${Z(u?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${Z(u?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${Z(u?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${U1(u?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${Z(u?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${N.map((H)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${E(H.name)}</span>
                          <span>${E(H.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${H.color};margin-top:3px;">${Z(H.amount)}</div>
                      </div>
                    `).join("")}
          </div>

          ${V?`<div class="recessed" style="padding:10px 12px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
                       <span style="color:var(--text-secondary);">
                         <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced in the ledger yet. Set them once to auto-track future sales &amp; restocks.
                       </span>
                       <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                     </div>`:""}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;border-top:1px solid var(--border);">
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">+ Coin Sale</button>
              <button type="button" data-open-quicklog="FX_DEPOSIT" class="btn btn-sm btn-secondary btn-pill">+ Deposit BRL</button>
              <button type="button" data-open-quicklog="TOKEN_CONVERT" class="btn btn-sm btn-secondary btn-pill">+ Buy Tokens</button>
              <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary btn-pill">+ OP / Prive</button>
              <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-secondary btn-pill" style="border-color:var(--accent);color:var(--accent-text);">+ Reconcile Bank</button>
              <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay &rarr; Bank</button>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
                ${B.refresh}<span>${I.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${YI(O)}
        ${y1(I,u)}
        ${F1(I,u)}
      </div>
    `}function J2(O,I){let u=O.querySelector("#home-view-root");if(!u)return()=>{};KI(u,I);let n=M(u,(A,z)=>{if(A==="set-prive-month"){I.state.priveMonth=z;let Y=E2(J0(I.state)?.monthlyMatrix||[],z),K=u.querySelector("#prive-calc-results");if(K)K.innerHTML=Y2(Y)}});u.querySelectorAll("[data-open-quicklog]").forEach((A)=>{A.addEventListener("click",()=>{j0(I,A.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((A)=>{A.addEventListener("click",()=>{AI(I,A.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{I.state.financeLoading=!0;try{await Q0(I),J("Vault summary synced","success")}catch(A){J(A?.message||"Failed syncing vault summary","error")}finally{I.state.financeLoading=!1,I.render()}});let k=(A,z,Y)=>{let K=J0(I.state)?.weightedRates?.tokenRateIdr||c0.tokenRateIdr,$=z2(A??I.state.calcTokenQty,K,z??I.state.calcBaseTokenPrice,Y??I.state.calcDiscountPercent);I.state.calcTokenQty=$.cleanQty,I.state.calcBaseTokenPrice=$.cleanBasePrice,I.state.calcDiscountPercent=$.cleanDiscount;let X=u.querySelector("#calc-token-qty");if(X&&Number(X.value)!==$.cleanQty)X.value=String($.cleanQty);let _=u.querySelector("#calc-rate-badge");if(_)_.textContent=`${Z($.unitSellPrice)} / tok (-${$.cleanDiscount}%)`;let W=u.querySelector("#price-calc-results");if(W)W.innerHTML=A2($)};u.querySelectorAll("[data-qty-step]").forEach((A)=>{A.addEventListener("click",()=>{let z=Number(A.getAttribute("data-qty-step"))||0;k((Number(I.state.calcTokenQty)||5)+z)})});let N=u.querySelector("#calc-token-qty");return N?.addEventListener("input",(A)=>{let z=Number(A.target.value);if(!Number.isFinite(z)||z<1)return;k(z)}),N?.addEventListener("blur",()=>{k(I.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",(A)=>{let z=Number(A.target.value);if(!Number.isFinite(z)||z<1000)return;k(I.state.calcTokenQty,z,I.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",(A)=>{let z=Number(A.target.value);if(!Number.isFinite(z)||z<0||z>90)return;k(I.state.calcTokenQty,I.state.calcBaseTokenPrice,z)}),()=>{n()}}var L1=5242880,f1=new Set(["image/jpeg","image/png","image/webp"]),JI="https://zwush.store",_2=[{value:"ITEM",label:"Item Glow"},{value:"FEATURED",label:"Featured"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],D1=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function j2(O){return String(O||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function C0(O={},I=JI){let u=String(I||JI).trim().replace(/\/+$/,"")||JI,n=String(O?.targetMode||"ITEM").toUpperCase(),k=new URLSearchParams;if(n==="ITEM"){let H=String(O?.itemName||"").trim();if(H)k.set("item",H)}else if(n==="FEATURED")k.set("featured","1");else if(n==="BANNER"){let H=String(O?.bannerId||"1").trim()||"1";k.set("banner",H)}else if(n==="CATEGORY"){let H=String(O?.category||"").trim(),A=String(O?.searchQuery||"").trim(),z=String(O?.sort||"").trim();if(H&&H!=="all")k.set("category",H);if(A)k.set("q",A);if(z)k.set("sort",z)}let N=j2(O?.voucherCode);if(N)k.set("voucher",N);if(O?.openCheckout&&(n==="ITEM"||n==="FEATURED"))k.set("checkout","1");let V=k.toString();return V?`${u}/?${V}`:`${u}/`}function Q2(O={}){let I=Array.isArray(O.catalogItems)?O.catalogItems:[],u=Array.isArray(O.banners)?O.banners:[],n=u.find((k)=>k?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:I[0]?.name||"",itemSearch:"",bannerId:n?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function t(O){let I=Q2(O);if(!O.linkGen||typeof O.linkGen!=="object")O.linkGen=I;let u=O.linkGen;if(!u.itemName&&!u._itemEdited&&I.itemName)u.itemName=I.itemName;if(!u.bannerId&&I.bannerId)u.bannerId=I.bannerId;return u}async function X2(O,I="Copied to clipboard"){try{await navigator.clipboard.writeText(O),J(I,"success")}catch{J("Copy failed; select URL manually","warning")}}function B1(O){let I="=".repeat((4-O.length%4)%4),u=(O+I).replace(/-/g,"+").replace(/_/g,"/"),n=window.atob(u),k=new Uint8Array(n.length);for(let N=0;N<n.length;++N)k[N]=n.charCodeAt(N);return k}function $2(O){if(!O)return"";let I=new Uint8Array(O),u="";for(let n=0;n<I.byteLength;n++)u+=String.fromCharCode(I[n]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function i0(O){return new Promise((I,u)=>{if(!O){u(new Error("No file selected"));return}if(!f1.has(O.type)){u(new Error("Image must be JPEG, PNG, or WebP"));return}if(O.size>L1){u(new Error("Image exceeds 5 MB limit"));return}let n=new FileReader;n.onload=()=>{let k=String(n.result||""),N=k.indexOf(","),V=N>=0?k.slice(N+1):k;I({imageBase64:V,imageMimetype:O.type,previewUrl:k})},n.onerror=()=>u(new Error("Failed reading image file")),n.readAsDataURL(O)})}function P1(){if(typeof navigator==="undefined")return"Admin Browser";let O=navigator.userAgent||"";if(/Android/i.test(O))return"Android PWA";if(/iPhone|iPad/i.test(O))return"iOS Device";if(/Linux/i.test(O))return"Linux Desktop";if(/Windows/i.test(O))return"Windows Desktop";if(/Mac/i.test(O))return"Mac Desktop";return"Admin Browser"}async function M1(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let O=await navigator.serviceWorker.getRegistration();if(!O)return null;let I=await O.pushManager.getSubscription();return I?I.endpoint:null}catch{return null}}async function D(O){let[I,u,n,k,N,V,H,A,z,Y,K,$,X]=await Promise.allSettled([f("/api/accounts?includeArchived=true"),f("/api/admin/maintenance"),f("/api/vouchers/status"),f("/api/vouchers"),f("/api/banners/admin"),f("/api/featured"),f("/api/catalog"),f("/api/admin/push/vapid-public-key"),f("/api/admin/push/subscriptions"),M1(),f("/api/admin/theme"),f("/api/admin/catalog/minecoins"),f("/api/admin/catalog/hive")]),{state:_}=O;if(I.status==="fulfilled")_.accounts=Array.isArray(I.value.accounts)?I.value.accounts:[],_.accountsSummary={totalTokens:Number(I.value.totalTokens)||0,totalCostumeTokens:Number(I.value.totalCostumeTokens)||0,archivedCount:Number(I.value.archivedCount)||0};if(u.status==="fulfilled")_.maintenance=u.value.maintenance||{active:!1,reason:null};if(n.status==="fulfilled")_.globalDiscount=Number(n.value.discountPercent)||0;if(k.status==="fulfilled")_.vouchers=Array.isArray(k.value.vouchers)?k.value.vouchers:[];if(N.status==="fulfilled")_.banners=Array.isArray(N.value.banners)?N.value.banners:[];if(V.status==="fulfilled")_.featured=V.value.featured||null;if(H.status==="fulfilled")_.catalogItems=Array.isArray(H.value.items)?H.value.items:[];if(A.status==="fulfilled")_.vapid={publicKey:A.value.publicKey||"",configured:Boolean(A.value.configured)};if(z.status==="fulfilled")_.pushSubscriptions=Array.isArray(z.value.subscriptions)?z.value.subscriptions:[];if(Y.status==="fulfilled")_.localPushEndpoint=Y.value;if(K.status==="fulfilled")_.storefrontTheme=K.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if($.status==="fulfilled")_.minecoinProducts=Array.isArray($.value.products)?$.value.products:[],_.minecoinsError=null;else _.minecoinsError=$.reason?.message||"Failed loading Minecoins catalog";if(X.status==="fulfilled")_.adminHiveItems=Array.isArray(X.value.items)?X.value.items:[],_.adminHiveSummary=X.value.summary||null,_.adminHiveError=null;else _.adminHiveError=X.reason?.message||"Failed loading Hive catalog"}function x1(O){let I=Boolean(O.showArchivedAccounts),u=O.accounts.filter((N)=>I?!0:N.status!=="RETIRED"&&N.status!=="BANNED"),n=O.accountsSummary?.totalTokens??0,k=O.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${Q(n)} tok</strong>
              &middot; ${k} archived
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-accounts" class="btn btn-sm btn-secondary" ${O.accountsRefreshing?"disabled":""}>
              ${O.accountsRefreshing?"Syncing...":"Refresh All"}
            </button>
            <button type="button" id="btn-add-account" class="btn btn-sm btn-primary">+ Add MS Account</button>
          </div>
        </div>

        <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Show Archived (Retired / Banned)</span>
          ${P({id:"switch-show-archived",checked:I,label:"Show Archived Accounts"})}
        </div>

        ${u.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${u.map((N)=>{let V=N.status==="RETIRED"||N.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${V?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${E(N.gamertag)}</strong>
                                      ${h0(N.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${E(x0(N.lastSyncedAt))}
                                      ${N.costumeTokens>0?` &middot; ${Q(N.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${N.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${E(N.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${Q(N.tokenBalance)} tok</strong>
                                </div>
                                ${!V?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${E(N.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${E(N.id)}" class="btn btn-sm btn-secondary">${N.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${E(N.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${E(N.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${E(x(N.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function S1(O){let I=O.maintenance||{active:!1,reason:null},n=[0,5,10,15,20,25,30].map((k)=>({value:String(k),label:`${k}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${I.active?`Active (${E(I.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${P({id:"switch-maintenance",checked:Boolean(I.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${E(I.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${I.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${E(x(I.nextScheduledSyncAt))} (${E(I.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(O.globalDiscount)||0}%</strong>
          </div>
          ${S({options:n,value:String(O.globalDiscount||0),action:"set-discount"})}
          <form id="form-custom-discount" style="display:flex;gap:8px;align-items:center;">
            <input id="input-custom-discount" type="number" min="0" max="90" value="${Number(O.globalDiscount)||0}" class="field-input mono" style="max-width:120px;" />
            <button type="submit" class="btn btn-sm btn-secondary">Apply % (0–90)</button>
          </form>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" id="btn-sync-catalog" class="btn btn-secondary" style="flex:1;">Sync Hive Catalog</button>
          <button type="button" id="btn-sync-marketplace" class="btn btn-secondary" style="flex:1;">Sync Marketplace Images</button>
        </div>
      </div>
    `}function w1(O){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${O.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${O.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${O.vouchers.map((I)=>{let u=I.discountType==="PERCENT"?`${I.discountValue}%`:Z(I.discountValue),n=I.maxUses?`${I.usedCount}/${I.maxUses}`:`${I.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${E(I.code)}</strong>
                                      <span class="badge badge-accent mono">${E(u)}</span>
                                      <span class="badge ${I.active?"badge-success":"badge-muted"}">${I.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${E(n)}
                                      ${I.expiresAt?` &middot; Expires ${E(x(I.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${P({checked:Boolean(I.active),label:`Toggle voucher ${I.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${E(I.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${E(C0({targetMode:"VOUCHER_ONLY",voucherCode:I.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${E(I.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${E(I.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function R1(O){let I=O.featured||{};return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Banners &amp; Featured Bundle</h3>
            <div style="font-size:12px;color:var(--text-muted);">${O.banners.length} promo banner(s)</div>
          </div>
          <button type="button" id="btn-new-banner" class="btn btn-sm btn-primary">+ New Banner</button>
        </div>

        <!-- Featured Bundle Box -->
        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong style="font-size:13px;">Featured Promo Bundle</strong>
                ${I.configured?`<span class="badge ${I.available&&I.enabled?"badge-success":"badge-warning"}">${I.enabled?I.available?"LIVE":E(I.unavailableReason||"UNAVAILABLE"):"DISABLED"}</span>`:'<span class="badge badge-muted">NOT SET</span>'}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                ${I.itemName?`${E(I.itemName)} — ${E(I.customMessage||"")}`:"Configure a featured item & promo banner for storefront/bot."}
              </div>
            </div>
            ${I.configured?P({id:"switch-featured-enabled",checked:Boolean(I.enabled),label:"Toggle Featured Bundle"}):""}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            ${I.hasImage?`<img src="/api/featured/image?v=${encodeURIComponent(I.updatedAt||"")}" alt="Featured bundle" style="width:96px;height:52px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image uploaded</span>'}
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" data-copy-store-url="${E(C0({targetMode:"FEATURED"}))}" class="btn btn-sm btn-secondary">Copy Link</button>
              <button type="button" id="btn-edit-featured" class="btn btn-sm btn-secondary">Configure Featured</button>
            </div>
          </div>
        </div>

        <!-- Banners List -->
        ${O.banners.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No carousel banners configured yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${O.banners.map((u)=>`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${u.resolvedImageUrl?`<img src="${E(u.resolvedImageUrl)}" alt="${E(u.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${E(u.title)}</strong>
                                      ${u.badge?`<span class="badge badge-accent">${E(u.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${u.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${E(u.actionType)}${u.actionValue?`: ${E(u.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${P({checked:Boolean(u.enabled),label:`Toggle banner ${u.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${E(u.id)}"`})}
                                  <button type="button" data-copy-store-url="${E(C0({targetMode:"BANNER",bannerId:u.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${E(u.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${E(u.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function m1(O){let I=t(O),u=_2.some((q)=>q.value===I.targetMode)?I.targetMode:"ITEM",n=Array.isArray(O.catalogItems)?O.catalogItems:[],k=Array.isArray(O.banners)?O.banners:[],N=Array.isArray(O.vouchers)?O.vouchers:[],V=O.featured||{},H=String(I.itemSearch||"").trim().toLowerCase(),A=H?n.filter((q)=>String(q?.name||"").toLowerCase().includes(H)):n,z=A.length>0?A.slice(0,60).map((q)=>({value:q.name,label:`${q.name} (${q.tokenCost} tok)`})):[{value:"",label:n.length===0?"Catalog not loaded yet":"No matching catalog items"}],Y=[{value:"1",label:"First Active Banner (1)"},...k.map((q)=>({value:q.id,label:`#${q.sortOrder} · ${q.title}${q.enabled?"":" (DISABLED)"}`}))],K=new Set;for(let q of n){let y=String(q?.categoryId||q?.category||"").trim().toLowerCase();if(y)K.add(y)}let $=[{value:"",label:"All Categories"},...Array.from(K).sort().map((q)=>({value:q,label:q.charAt(0).toUpperCase()+q.slice(1)}))],X=[...N].sort((q,y)=>Number(Boolean(y?.active))-Number(Boolean(q?.active))),_=[{value:"",label:"No voucher"},...X.map((q)=>{let y=q.discountType==="PERCENT"?`${q.discountValue}%`:Z(q.discountValue);return{value:q.code,label:`${q.code} (${y})${q.active?"":" · INACTIVE"}`}})],W=j2(I.voucherCode);if(W&&!_.some((q)=>q.value===W))_.push({value:W,label:`${W} (Custom)`});let j=C0(I),G="";if(u==="ITEM")G=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${E(I.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${C({id:"lg-item-select",options:z,value:I.itemName||z[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${E(I.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="FEATURED")G=`
          <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
            Redirects visitors to your active <strong>Featured Bundle</strong>
            ${V.configured&&V.itemName?` (<span class="mono">${E(V.itemName)}</span>)`:""}
            and glows it in the catalog (falls back to promo banner / top popular item if Featured is disabled).
          </div>
        `;else if(u==="BANNER")G=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${C({id:"lg-banner-select",options:Y,value:I.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")G=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${C({id:"lg-category-select",options:$,value:I.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${E(I.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${C({id:"lg-sort-select",options:D1,value:I.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else G=`
          <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
            Shows a floating voucher notice banner at the top of <strong>zwush.store</strong> and auto-applies the promo code as soon as the buyer picks any item.
          </div>
        `;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Link Generator</h3>
            <div style="font-size:12px;color:var(--text-muted);">Build shareable zwush.store deep-links with spotlight glow, featured redirect &amp; voucher autofill</div>
          </div>
          <button type="button" id="btn-lg-reset" class="btn btn-sm btn-ghost">Reset</button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${S({options:_2,value:u,action:"lg-mode"})}
        </div>

        ${G}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${C({id:"lg-voucher-select",options:_,value:W,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${E(I.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${u==="ITEM"||u==="FEATURED"?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${P({id:"lg-switch-checkout",checked:Boolean(I.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${E(j)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${E(j)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function g1(O){let I=E0(),u=O.vapid||{configured:!1,publicKey:""},n=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,k=Boolean(O.localPushEndpoint);return`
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
            ${P({id:"switch-store-theme",checked:I==="light",label:"Light Theme"})}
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
                ${!u.configured?"Server VAPID keys not configured":!n?"Browser PushManager unavailable":k?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${P({id:"switch-push-device",checked:k,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!n||Boolean(O.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${O.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':O.pushSubscriptions.map((N)=>{let V=O.localPushEndpoint&&N.endpoint===O.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${E(N.deviceLabel)}</strong>
                                      ${V?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${E(N.lastUsedAt?x0(N.lastUsedAt):x0(N.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${E(N.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var v1=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function q2(O){let I=String(O||"AVAILABLE").toUpperCase();if(I==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(I==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(I==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function c1(O){let I=O.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(I.event||"default").toLowerCase(),n=I.fxEnabled!==!1;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${E(u.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${v1.map((k)=>{let N=u===k.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${E(k.value)}"
                  class="theme-option-card ${N?"is-selected":""}"
                  aria-pressed="${N?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${k.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${k.icon} ${E(k.label)}</strong>
                    ${N?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${E(k.desc)}</div>
                </button>
              `}).join("")}
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:13px;font-weight:700;">Seasonal Particle FX (Adaptive 1GB RAM)</div>
            <div style="font-size:11.5px;color:var(--text-muted);">
              ${n?"Enabled — automatically scales down on low-RAM phones":"Disabled — static seasonal decor only"}
            </div>
          </div>
          ${P({id:"switch-sf-theme-fx",checked:n,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function i1(O){let I=Array.isArray(O.minecoinProducts)?O.minecoinProducts:[],u=I.filter((n)=>n.active&&n.availabilityStatus==="AVAILABLE").length;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Custom Minecoins Catalog</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              ${I.length} product(s) configured &middot; ${u} live on <span class="mono">Top Up Minecoins</span>
            </div>
          </div>
          <button type="button" id="btn-new-minecoin" class="btn btn-sm btn-primary">+ New Minecoins</button>
        </div>

        ${O.minecoinsError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${E(O.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:I.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${I.map((n)=>{let k=n.originalPrice>n.rupiahPrice&&n.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${n.resolvedImageUrl?`<img src="${E(n.resolvedImageUrl)}" alt="${E(n.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${E(n.name)}</strong>
                                        ${n.badge?`<span class="badge badge-accent">${E(n.badge)}</span>`:""}
                                        ${q2(n.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${Q(n.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${Z(n.rupiahPrice)}</strong>
                                        ${k?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${Z(n.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${P({checked:Boolean(n.active&&n.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${n.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${E(n.id)}"`})}
                                    <button type="button" data-mc-edit="${E(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${E(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function b1(O){let I=Array.isArray(O.adminHiveItems)?O.adminHiveItems:[],u=O.adminHiveSummary||{total:I.length,active:I.filter((z)=>z.active&&z.availabilityStatus==="AVAILABLE").length,expired:I.filter((z)=>z.availabilityStatus==="EXPIRED").length,soldOut:I.filter((z)=>z.availabilityStatus==="SOLD_OUT").length,hidden:I.filter((z)=>z.availabilityStatus==="HIDDEN").length,customized:I.filter((z)=>z.hasCustomImage||z.customName||z.customCategory||z.customNote).length},n=O.hiveCatalogFilter||"ALL",k=String(O.hiveCatalogSearch||"").trim().toLowerCase(),N=Number(O.hiveCatalogLimit)||24,V=I.filter((z)=>{if(n==="AVAILABLE"&&!(z.active&&z.availabilityStatus==="AVAILABLE"))return!1;if(n==="EXPIRED"&&z.availabilityStatus!=="EXPIRED")return!1;if(n==="SOLD_OUT"&&z.availabilityStatus!=="SOLD_OUT")return!1;if(n==="HIDDEN"&&z.availabilityStatus!=="HIDDEN")return!1;if(n==="CUSTOMIZED"&&!(z.hasCustomImage||z.customName||z.customCategory||z.customNote))return!1;if(k){if(!`${z.name} ${z.displayName||""} ${z.category} ${z.effectiveCategory||""} ${z.customNote||""}`.toLowerCase().includes(k))return!1}return!0}),H=V.slice(0,N),A=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${V.length} shown</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input
            id="input-hive-catalog-search"
            type="search"
            class="field-input"
            value="${E(O.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${S({options:A,value:n,action:"hive-cat-filter"})}
        </div>

        ${O.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${E(O.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:H.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${H.map((z)=>{let Y=Boolean(z.hasCustomImage||z.customName||z.customCategory||z.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!z.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${z.resolvedImageUrl?`<img src="${E(z.resolvedImageUrl)}" alt="${E(z.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${E(z.displayName)}</strong>
                                      ${q2(z.availabilityStatus)}
                                      ${Y?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${z.customName?`<span class="mono">Hive: ${E(z.name)}</span> &middot; `:""}
                                      <span>${E(z.effectiveCategory)}</span> &middot;
                                      <span class="mono">${Q(z.tokenCost)} tok</span> &middot;
                                      <span class="mono">${Z(z.rupiahPrice)}</span>
                                      ${z.soldCount>0?` &middot; ${Q(z.soldCount)} sold`:""}
                                    </div>
                                    ${z.deactivatedAt&&z.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${E(x(z.deactivatedAt))}</div>`:""}
                                    ${z.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${E(z.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${E(z.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                   </div>`}

        ${V.length>H.length?`<button type="button" id="btn-hive-catalog-more" class="btn btn-sm btn-secondary">
                     Show more (${V.length-H.length} remaining)
                   </button>`:""}
      </div>
    `}function C2(O){let{state:I}=O;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Seasonal theme, Minecoins catalog, Hive item customizer, GiftAccounts, maintenance, vouchers &amp; banners</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${B.refresh}<span>Refresh All</span>
          </button>
        </div>

        ${c1(I)}

        <div class="grid-2">
          ${x1(I)}
          ${S1(I)}
        </div>

        ${i1(I)}

        ${b1(I)}

        <div class="grid-2">
          ${w1(I)}
          ${R1(I)}
        </div>

        ${m1(I)}

        ${g1(I)}
      </div>
    `}function p1(O){R(`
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
        `,async(I)=>{let u=I.querySelector("#ms-login-status");try{let n=await T("/api/accounts/login",{});if(!I.isConnected)return;let k=n.fullUrl||n.verificationUri||"https://www.microsoft.com/link",N=typeof n.loginBrowserUrl==="string"&&n.loginBrowserUrl?n.loginBrowserUrl:"";u.innerHTML=`
                  ${N?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${E(N)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${E(n.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${E(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${N?"btn-secondary":"btn-primary"}">${N?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,I.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(N),J("Proxied login link copied","success")}catch{J("Copy failed; open link directly","warning")}}),I.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n.userCode||""),J("Device code copied","success")}catch{J("Copy failed; select code manually","warning")}}),I.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await D(O),O.render(),U(),J("Accounts refreshed","success")})}catch(n){if(!I.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${E(n?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function h2(O,I){let u=Boolean(O),n=O?.discountType||"PERCENT",k=O?Boolean(O.active):!0,N=A0(O?.expiresAt),V=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?`Edit Voucher ${E(O.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${E(O?.code||"")}" ${u?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${S({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:n,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${n==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${E(O?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${O?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${E(N)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${P({id:"v-active-switch",checked:k,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;R(V,(H)=>{let A=H.querySelector("#v-val-label");c(H,"v-type",(z)=>{if(n=z,A)A.textContent=n==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),H.querySelector("#v-active-switch")?.addEventListener("click",(z)=>{k=!k,z.currentTarget.setAttribute("aria-checked",k?"true":"false")}),H.querySelector("#voucher-modal-form")?.addEventListener("submit",async(z)=>{z.preventDefault();let Y=H.querySelector("#v-code").value.trim().toUpperCase(),K=Number(H.querySelector("#v-val").value),$=H.querySelector("#v-max").value.trim(),X=H.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(Y)){J("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(n==="PERCENT"&&(K<1||K>90)){J("Percentage discount must be 1–90%","error");return}if(n==="FLAT"&&K<1000){J("Flat discount must be at least Rp 1.000","error");return}let _={discountType:n,discountValue:K,maxUses:$?Number($):null,expiresAt:X?new Date(X).toISOString():null},W=H.querySelector("#v-submit");W.disabled=!0;try{if(u)await b(`/api/vouchers/${encodeURIComponent(Y)}`,{..._,active:k}),J(`Updated voucher ${Y}`,"success");else await T("/api/vouchers",{code:Y,..._}),J(`Created voucher ${Y}`,"success");U(),await D(I),I.render()}catch(j){J(j?.message||"Failed saving voucher","error"),W.disabled=!1}})})}function W2(O,I){let u=Boolean(O),n=O?.actionType||"NONE",k=O?Boolean(O.enabled):!0,N=O?.imageUrl?"url":"upload",V=null,H=[{value:"NONE",label:"None (Display only)"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],A=(I.state.catalogItems||[]).map((Y)=>({value:Y.name,label:`${Y.name} (${Y.tokenCost} tok)`})),z=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${E(O?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${E(O?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${E(O?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${E(O?.ctaLabel||"")}" placeholder="Shop Now" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${O?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${C({id:"b-action-type",options:H,value:n,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${E(O?.actionValue||"")}" placeholder="Item name / URL / voucher" />
            ${A.length>0?`<div id="b-item-picker-wrap" style="display:${n==="ITEM"?"block":"none"};margin-top:4px;">
                         ${C({id:"b-item-picker",options:A,value:O?.actionValue||A[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${S({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:N,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${N==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${N==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${E(O?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${P({id:"b-enabled-switch",checked:k,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;R(z,(Y)=>{let K=Y.querySelector("#b-item-picker-wrap"),$=Y.querySelector("#b-action-val"),X=Y.querySelector("#b-img-upload-box"),_=Y.querySelector("#b-img-url-box"),W=M(Y,(j,G)=>{if(j==="set-banner-act"){if(n=G,K)K.style.display=n==="ITEM"?"block":"none"}else if(j==="pick-banner-item"&&$)$.value=G});return c(Y,"b-img-mode",(j)=>{if(N=j,X)X.style.display=N==="upload"?"block":"none";if(_)_.style.display=N==="url"?"block":"none"}),Y.querySelector("#b-img-file")?.addEventListener("change",async(j)=>{let G=j.target.files?.[0];if(!G){V=null;return}try{V=await i0(G),J(`Image ready (${Math.round(G.size/1024)} KB)`,"info")}catch(q){V=null,j.target.value="",J(q?.message||"Invalid image","error")}}),Y.querySelector("#b-enabled-switch")?.addEventListener("click",(j)=>{k=!k,j.currentTarget.setAttribute("aria-checked",k?"true":"false")}),Y.querySelector("#banner-modal-form")?.addEventListener("submit",async(j)=>{j.preventDefault();let G={title:Y.querySelector("#b-title").value.trim(),subtitle:Y.querySelector("#b-subtitle").value.trim()||null,badge:Y.querySelector("#b-badge").value.trim()||null,ctaLabel:Y.querySelector("#b-cta").value.trim()||null,actionType:n,actionValue:n==="NONE"?null:$.value.trim()||null,sortOrder:Number(Y.querySelector("#b-sort").value)||0,enabled:k};if(N==="upload"){if(V)G.imageBase64=V.imageBase64,G.imageMimetype=V.imageMimetype;else if(!u){J("Please upload a banner image or switch to HTTPS URL","error");return}}else{let y=Y.querySelector("#b-img-url").value.trim();if(y)G.imageUrl=y;else if(!u){J("Please enter an https:// image URL","error");return}}let q=Y.querySelector("#b-submit");q.disabled=!0;try{if(u)await b(`/api/banners/${encodeURIComponent(O.id)}`,G),J("Banner updated","success");else await T("/api/banners",G),J("Banner created","success");U(),await D(I),I.render()}catch(y){J(y?.message||"Failed saving banner","error"),q.disabled=!1}}),W})}function d1(O){let I=O.state.featured||{},u=(O.state.catalogItems||[]).map((H)=>({value:H.name,label:`${H.name} (${H.tokenCost} tok)`})),n=I.itemName||u[0]?.value||"",k=I.configured?Boolean(I.enabled):!0,N=null,V=`
      <form id="featured-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">Configure Featured Bundle</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Featured Item Name</span>
          ${u.length>0?C({id:"f-item-select",options:u,value:n,action:"pick-featured-item",placeholder:"Choose catalog item..."}):""}
          <input id="f-item-input" type="text" class="field-input" value="${E(n)}" maxlength="200" required placeholder="Exact active catalog item name" />
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Message</span>
          <textarea id="f-message" class="field-input" maxlength="1000" required placeholder="Featured bundle description...">${E(I.customMessage||"")}</textarea>
        </label>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Image ${I.hasImage?"(optional to replace current)":"(required on first setup)"}</span>
          <input id="f-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Featured Bundle Enabled</span>
          ${P({id:"f-enabled-switch",checked:k,label:"Featured Bundle Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="f-submit" class="btn btn-primary">Save Featured</button>
        </div>
      </form>
    `;R(V,(H)=>{let A=H.querySelector("#f-item-input"),z=M(H,(Y,K)=>{if(Y==="pick-featured-item"){if(n=K,A)A.value=K}});return H.querySelector("#f-img-file")?.addEventListener("change",async(Y)=>{let K=Y.target.files?.[0];if(!K){N=null;return}try{N=await i0(K),J("Featured image ready","info")}catch($){N=null,Y.target.value="",J($?.message||"Invalid image","error")}}),H.querySelector("#f-enabled-switch")?.addEventListener("click",(Y)=>{k=!k,Y.currentTarget.setAttribute("aria-checked",k?"true":"false")}),H.querySelector("#featured-modal-form")?.addEventListener("submit",async(Y)=>{Y.preventDefault();let K=A.value.trim(),$=H.querySelector("#f-message").value.trim();if(!K||!$){J("Item name and promo message are required","error");return}let X={itemName:K,customMessage:$,enabled:k};if(N)X.imageBase64=N.imageBase64,X.imageMimetype=N.imageMimetype;let _=H.querySelector("#f-submit");_.disabled=!0;try{await PI("/api/featured",X),U(),J("Featured bundle updated","success"),await D(O),O.render()}catch(W){J(W?.message||"Failed saving featured bundle","error"),_.disabled=!1}}),z})}async function o1(O){let{state:I}=O;if(!("serviceWorker"in navigator)||!("PushManager"in window)){J("Web Push is not supported in this browser","error");return}I.pushBusy=!0,O.render();try{let u=await navigator.serviceWorker.ready,n=await u.pushManager.getSubscription();if(n){let k=n.endpoint;await n.unsubscribe();let N=I.pushSubscriptions.find((V)=>V.endpoint===k);if(N)await O0(`/api/admin/push/subscriptions/${encodeURIComponent(N.id)}`);I.localPushEndpoint=null,J("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){J("Notification permission denied by browser","warning");return}let N=I.vapid?.publicKey;if(!N){J("VAPID public key is not configured on backend","error");return}let V=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:B1(N)}),H=$2(V.getKey("p256dh")),A=$2(V.getKey("auth"));await T("/api/admin/push/subscribe",{endpoint:V.endpoint,keys:{p256dh:H,auth:A},deviceLabel:P1(),userAgent:navigator.userAgent}),I.localPushEndpoint=V.endpoint,J("Web Push enabled on this device","success")}await D(O)}catch(u){J(u?.message||"Push subscription update failed","error")}finally{I.pushBusy=!1,O.render()}}async function l1(O,I,u){let n=u.state.accounts.find((k)=>k.id===O);if(!n)return;if(I==="refresh"){try{await T(`/api/accounts/${encodeURIComponent(O)}/refresh`,{}),J(`Refreshed ${n.gamertag}`,"success"),await D(u),u.render()}catch(k){J(k?.message||`Failed refreshing ${n.gamertag}`,"error")}return}if(I==="toggle"){let k=n.status==="DISABLED"?"ACTIVE":"DISABLED";try{await b(`/api/accounts/${encodeURIComponent(O)}`,{status:k}),J(`${n.gamertag} set to ${k}`,"success"),await D(u),u.render()}catch(N){J(N?.message||"Failed updating account status","error")}return}if(I==="retire"){w({title:`Archive ${n.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:k})=>{await T(`/api/accounts/${encodeURIComponent(O)}/retire`,k?{note:k}:{}),J(`${n.gamertag} archived (RETIRED)`,"info"),await D(u),u.render()}});return}if(I==="ban")w({title:`Ban ${n.gamertag} (BANNED)?`,message:`Marks ${n.gamertag} BANNED, zeros its token balance (${n.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:k})=>{await T(`/api/accounts/${encodeURIComponent(O)}/ban`,k?{note:k}:{}),J(`${n.gamertag} marked BANNED`,"info"),await D(u),u.render()}})}function G2(O,I){let u=O.querySelector("#store-view-root");if(!u)return()=>{};let n=()=>{let V=t(I.state),H=C0(V),A=u.querySelector("#lg-url-preview");if(A)A.textContent=H;let z=u.querySelector("#btn-lg-open");if(z)z.setAttribute("href",H)},k=M(u,(V,H)=>{let A=t(I.state);if(V==="lg-set-item"){A.itemName=H||"",A._itemEdited=!0;let z=u.querySelector("#lg-item-input");if(z)z.value=A.itemName;n()}else if(V==="lg-set-banner")A.bannerId=H||"1",n();else if(V==="lg-set-category")A.category=H||"",n();else if(V==="lg-set-sort")A.sort=H||"",n();else if(V==="lg-set-voucher"){A.voucherCode=H||"";let z=u.querySelector("#lg-voucher-input");if(z)z.value=A.voucherCode;n()}});c(u,"lg-mode",(V)=>{let H=t(I.state);H.targetMode=V||"ITEM",I.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(V)=>{let H=t(I.state),A=V.target.selectionStart,z=V.target.selectionEnd;H.itemSearch=V.target.value,I.render();let Y=O.querySelector("#lg-item-search");if(Y){if(Y.focus(),A!==null&&z!==null)Y.setSelectionRange(A,z)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(V)=>{let H=t(I.state);H.itemName=V.target.value,H._itemEdited=!0,n()}),u.querySelector("#lg-search-input")?.addEventListener("input",(V)=>{let H=t(I.state);H.searchQuery=V.target.value,n()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(V)=>{let H=t(I.state);H.voucherCode=V.target.value,n()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let V=t(I.state);V.openCheckout=!V.openCheckout,I.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let V=C0(t(I.state));X2(V,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{I.state.linkGen=Q2(I.state),I.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-copy-store-url");if(H)X2(H,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await D(I),I.render(),J("Store settings synced","success")}catch(V){J(V?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{I.state.accountsRefreshing=!0,I.render();try{let V=await T("/api/accounts/refresh-all?includeArchived=true",{});J(`Refreshed ${V.refreshed??0} account(s)${V.failed?` (${V.failed} failed)`:""}`,"success"),await D(I)}catch(V){J(V?.message||"Account refresh failed","error")}finally{I.state.accountsRefreshing=!1,I.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{p1(I)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{I.state.showArchivedAccounts=!I.state.showArchivedAccounts,I.render()}),u.querySelectorAll("[data-acc-act]").forEach((V)=>{V.addEventListener("click",()=>{l1(V.getAttribute("data-acc-id"),V.getAttribute("data-acc-act"),I)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let V=!I.state.maintenance?.active,H=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let A=await T("/api/admin/maintenance",{active:V,reason:H});I.state.maintenance=A.maintenance,I.render(),J(`Maintenance mode ${V?"ON":"OFF"}`,V?"warning":"success")}catch(A){J(A?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let V=Boolean(I.state.maintenance?.active),H=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let A=await T("/api/admin/maintenance",{active:V,reason:H});I.state.maintenance=A.maintenance,I.render(),J("Maintenance reason saved","success")}catch(A){J(A?.message||"Failed saving reason","error")}});let N=async(V)=>{let H=Math.trunc(Number(V));if(!Number.isFinite(H)||H<0||H>90){J("Discount must be 0% to 90%","error");return}try{let A=await T("/api/vouchers/discount",{percent:H});I.state.globalDiscount=Number(A.discountPercent??H),I.render(),J(`Global discount set to ${I.state.globalDiscount}%`,"success")}catch(A){J(A?.message||"Failed setting discount","error")}};return u.querySelectorAll("[data-pill-action='set-discount']").forEach((V)=>{V.addEventListener("click",()=>{N(V.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(V)=>{V.preventDefault();let H=u.querySelector("#input-custom-discount")?.value;N(H)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(V)=>{let H=V.currentTarget;H.disabled=!0;try{let A=await f("/api/catalog/sync");J(A.message||"Catalog sync started","success")}catch(A){J(A?.message||"Catalog sync failed","error")}finally{H.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(V)=>{let H=V.currentTarget;H.disabled=!0;try{await T("/api/catalog/sync-marketplace",{}),J("Marketplace images enriched","success"),await D(I),I.render()}catch(A){J(A?.message||"Marketplace sync failed","error")}finally{H.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>h2(null,I)),u.querySelectorAll("[data-voucher-edit]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-voucher-edit"),A=I.state.vouchers.find((z)=>z.code===H);if(A)h2(A,I)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((V)=>{V.addEventListener("click",async()=>{let H=V.getAttribute("data-voucher-code"),A=I.state.vouchers.find((z)=>z.code===H);if(!A)return;try{await b(`/api/vouchers/${encodeURIComponent(H)}`,{active:!A.active}),J(`Voucher ${H} ${!A.active?"activated":"deactivated"}`,"success"),await D(I),I.render()}catch(z){J(z?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-voucher-del");w({title:`Delete Voucher ${H}?`,message:`Permanently deletes voucher ${H} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await O0(`/api/vouchers/${encodeURIComponent(H)}`),J(`Voucher ${H} deleted`,"info"),await D(I),I.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>W2(null,I)),u.querySelectorAll("[data-banner-edit]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-banner-edit"),A=I.state.banners.find((z)=>z.id===H);if(A)W2(A,I)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((V)=>{V.addEventListener("click",async()=>{let H=V.getAttribute("data-banner-id"),A=I.state.banners.find((z)=>z.id===H);if(!A)return;try{await b(`/api/banners/${encodeURIComponent(H)}`,{enabled:!A.enabled}),J(`Banner "${A.title}" ${!A.enabled?"enabled":"disabled"}`,"success"),await D(I),I.render()}catch(z){J(z?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-banner-del"),A=I.state.banners.find((z)=>z.id===H);w({title:`Delete Banner "${A?.title||H}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await O0(`/api/banners/${encodeURIComponent(H)}`),J("Banner deleted","info"),await D(I),I.render()}})})}),u.querySelector("#btn-edit-featured")?.addEventListener("click",()=>d1(I)),u.querySelector("#switch-featured-enabled")?.addEventListener("click",async()=>{let V=!I.state.featured?.enabled;try{await b("/api/featured/toggle",{enabled:V}),J(`Featured bundle ${V?"enabled":"disabled"}`,"success"),await D(I),I.render()}catch(H){J(H?.message||"Failed toggling featured bundle","error")}}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{a0(E0()==="light"?"dark":"light"),I.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{I.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(V)=>{V.preventDefault();let H=u.querySelector("#pin-current").value.trim(),A=u.querySelector("#pin-next").value.trim(),z=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(H)||!/^\d{4,8}$/.test(A)){J("PIN must be 4 to 8 digits","error");return}if(A!==z){J("New PIN and confirmation do not match","error");return}let Y=u.querySelector("#btn-change-pin");Y.disabled=!0;try{await T("/api/admin/auth/change-pin",{currentPin:H,newPin:A}),J("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(K){J(K?.message||"Failed changing PIN","error")}finally{Y.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{o1(I)}),u.querySelectorAll("[data-push-del]").forEach((V)=>{V.addEventListener("click",async()=>{let H=V.getAttribute("data-push-del");try{await O0(`/api/admin/push/subscriptions/${encodeURIComponent(H)}`),J("Removed push subscription","info"),await D(I),I.render()}catch(A){J(A?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(V)=>{let H=V.currentTarget;H.disabled=!0;try{let A=await T("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});J(`Test push dispatched (${A.sent??0} sent, ${A.failed??0} failed)`,"success")}catch(A){J(A?.message||"Failed sending test push","error")}finally{H.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((V)=>{V.addEventListener("click",async()=>{let H=V.getAttribute("data-sf-theme-event")||"default",A=I.state.storefrontTheme?.fxEnabled!==!1;try{let z=await T("/api/admin/theme",{event:H,fxEnabled:A});I.state.storefrontTheme=z.theme||{event:H,fxEnabled:A},I.render(),J(`Storefront theme set to ${H.toUpperCase()}`,"success")}catch(z){J(z?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let V=I.state.storefrontTheme?.event||"default",H=I.state.storefrontTheme?.fxEnabled===!1;try{let A=await T("/api/admin/theme",{event:V,fxEnabled:H});I.state.storefrontTheme=A.theme||{event:V,fxEnabled:H},I.render(),J(`Storefront particle FX ${H?"enabled":"disabled"}`,"success")}catch(A){J(A?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>Z2(null,I)),u.querySelectorAll("[data-mc-edit]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-mc-edit"),A=(I.state.minecoinProducts||[]).find((z)=>z.id===H);if(A)Z2(A,I)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((V)=>{V.addEventListener("click",async()=>{let H=V.getAttribute("data-mc-id"),A=(I.state.minecoinProducts||[]).find((Y)=>Y.id===H);if(!A)return;let z=!(A.active&&A.availabilityStatus==="AVAILABLE");try{await b(`/api/admin/catalog/minecoins/${encodeURIComponent(H)}`,{active:z,availabilityStatus:z?"AVAILABLE":"HIDDEN"}),J(`Minecoins "${A.name}" ${z?"published":"hidden"}`,"success"),await D(I),I.render()}catch(Y){J(Y?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-mc-del"),A=(I.state.minecoinProducts||[]).find((z)=>z.id===H);w({title:`Delete Minecoins "${A?.name||H}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await O0(`/api/admin/catalog/minecoins/${encodeURIComponent(H)}`),J("Minecoins product deleted","info"),await D(I),I.render()}})})}),c(u,"hive-cat-filter",(V)=>{I.state.hiveCatalogFilter=V||"ALL",I.state.hiveCatalogLimit=24,I.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(V)=>{let H=V.target.selectionStart,A=V.target.selectionEnd;I.state.hiveCatalogSearch=V.target.value,I.state.hiveCatalogLimit=24,I.render();let z=O.querySelector("#input-hive-catalog-search");if(z){if(z.focus(),H!==null&&A!==null)z.setSelectionRange(H,A)}}),u.querySelector("#btn-hive-catalog-more")?.addEventListener("click",()=>{I.state.hiveCatalogLimit=(Number(I.state.hiveCatalogLimit)||24)+36,I.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-hive-item-edit"),A=(I.state.adminHiveItems||[]).find((z)=>z.id===H);if(A)s1(A,I)})}),()=>{k()}}function Z2(O,I){let u=Boolean(O),n=O?.availabilityStatus||"AVAILABLE",k=O?.imageUrl?"url":"upload",N=null,V=!1,H=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],A=`
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Minecoins Product":"Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${E(O?.name||"")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Minecoins Amount</span>
            <input id="mc-amount" type="number" min="1" max="1000000" class="field-input mono" value="${O?.minecoinAmount??1720}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Zwush Price (Rp)</span>
            <input id="mc-price" type="number" min="1000" class="field-input mono" value="${O?.rupiahPrice??125000}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Official Retail (Rp)</span>
            <input id="mc-orig" type="number" min="0" class="field-input mono" value="${O?.originalPrice??0}" placeholder="Optional" />
          </label>
        </div>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge (optional)</span>
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${E(O?.badge||"")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${O?.sortOrder??0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${C({id:"mc-status-select",options:H,value:n,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${E(O?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${S({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:k,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${k==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${k==="url"?"block":"none"};">
            <input id="mc-img-url" type="url" class="field-input" value="${E(O?.imageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${O?.resolvedImageUrl?`<img src="${E(O.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`:'<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>'}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${u?"Save Product":"Create Product"}</button>
        </div>
      </form>
    `;R(A,(z)=>{let Y=M(z,(K,$)=>{if(K==="mc-set-status")n=$||"AVAILABLE"});c(z,"mc-img-mode",(K)=>{k=K,z.querySelector("#mc-img-upload-box").style.display=K==="upload"?"flex":"none",z.querySelector("#mc-img-url-box").style.display=K==="url"?"block":"none"}),z.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{V=!0,N=null;let K=z.querySelector("#mc-img-url");if(K)K.value="";z.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),z.querySelector("#mc-img-file")?.addEventListener("change",async(K)=>{let $=K.target.files?.[0];if(!$)return;try{N=await i0($),V=!1,z.querySelector("#mc-img-preview").innerHTML=`<img src="${N.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(X){N=null,J(X?.message||"Invalid image file","error")}}),z.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(K)=>{K.preventDefault();let $=z.querySelector("#mc-name").value.trim(),X=Math.trunc(Number(z.querySelector("#mc-amount").value)),_=Math.trunc(Number(z.querySelector("#mc-price").value)),W=Math.max(0,Math.trunc(Number(z.querySelector("#mc-orig").value)||0)),j=z.querySelector("#mc-badge").value.trim()||null,G=Math.max(0,Math.trunc(Number(z.querySelector("#mc-sort").value)||0)),q=z.querySelector("#mc-desc").value.trim()||null;if(!$||X<1||_<1000){J("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let y={name:$,minecoinAmount:X,originalPrice:W,rupiahPrice:_,badge:j,description:q,sortOrder:G,availabilityStatus:n,active:n==="AVAILABLE"};if(V)y.clearImage=!0;else if(k==="upload"&&N)y.imageBase64=N.imageBase64,y.imageMimetype=N.imageMimetype;else if(k==="url"){let p=z.querySelector("#mc-img-url").value.trim();if(p)y.imageUrl=p}let l=z.querySelector("#mc-submit");l.disabled=!0;try{if(u)await b(`/api/admin/catalog/minecoins/${encodeURIComponent(O.id)}`,y),J(`Updated Minecoins "${$}"`,"success");else await T("/api/admin/catalog/minecoins",y),J(`Created Minecoins "${$}"`,"success");Y(),U(),await D(I),I.render()}catch(p){J(p?.message||"Failed saving Minecoins product","error"),l.disabled=!1}})})}function s1(O,I){let u=O.availabilityStatus||(O.active?"AVAILABLE":"EXPIRED"),n=O.customImageUrl?"url":"upload",k=null,N=!1,V=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],H=`
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${E(O.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${E(O.customName||"")}" placeholder="${E(O.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${E(O.customCategory||"")}" placeholder="${E(O.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${C({id:"hi-status-select",options:V,value:u,action:"hi-set-status"})}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${E(O.customNote||"")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${S({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:n,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${n==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${n==="url"?"block":"none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${E(O.customImageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${O.resolvedImageUrl?`<img src="${E(O.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>'}
            ${O.hasCustomImage?'<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>':""}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;R(H,(A)=>{let z=M(A,(Y,K)=>{if(Y==="hi-set-status")u=K||"AVAILABLE"});c(A,"hi-img-mode",(Y)=>{n=Y,A.querySelector("#hi-img-upload-box").style.display=Y==="upload"?"flex":"none",A.querySelector("#hi-img-url-box").style.display=Y==="url"?"block":"none"}),A.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{N=!0,k=null;let Y=A.querySelector("#hi-img-url");if(Y)Y.value="";A.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),A.querySelector("#hi-img-file")?.addEventListener("change",async(Y)=>{let K=Y.target.files?.[0];if(!K)return;try{k=await i0(K),N=!1,A.querySelector("#hi-img-preview").innerHTML=`<img src="${k.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch($){k=null,J($?.message||"Invalid image file","error")}}),A.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(Y)=>{Y.preventDefault();let K={customName:A.querySelector("#hi-custom-name").value.trim()||null,customCategory:A.querySelector("#hi-custom-cat").value.trim()||null,customNote:A.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(N)K.clearCustomImage=!0;else if(n==="upload"&&k)K.imageBase64=k.imageBase64,K.imageMimetype=k.imageMimetype;else if(n==="url"){let X=A.querySelector("#hi-img-url").value.trim();if(X)K.customImageUrl=X;else if(O.customImageUrl)K.customImageUrl=null}let $=A.querySelector("#hi-submit");$.disabled=!0;try{await b(`/api/admin/catalog/hive/${encodeURIComponent(O.id)}`,K),J(`Saved customization for "${O.name}"`,"success"),z(),U(),await D(I),I.render()}catch(X){J(X?.message||"Failed saving Hive item customization","error"),$.disabled=!1}})})}var r1=15000,a1=1e4,h={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],featured:null,catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},H0=null,U2=0,F0=null;function _I(O){try{let I=new URL(O,window.location.origin),u=I.pathname.replace(/\/+$/,"")||"/",n=I.searchParams.get("id"),k="home";if(u.startsWith("/orders"))k="orders";else if(u.startsWith("/finance"))k="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))k="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))k="store";return{tab:k,orderId:n}}catch{return{tab:"home",orderId:null}}}function t1(O){if(typeof window==="undefined"||!window.history?.replaceState)return;let I=O==="home"?"/":`/${O}`;if(window.location.pathname!==I)window.history.replaceState(null,"",I)}async function X0({quiet:O=!1}={}){if(!h.authenticated)return;if(F0)return F0;return F0=(async()=>{try{let I=[a(m)];if(h.activeTab==="store"||h.activeTab==="home"||h.accounts.length===0)I.push(D(m));if(h.activeTab==="home"||h.activeTab==="finance")I.push(Q0(m));if(h.activeTab==="finance")I.push(U0(m));if(h.activeTab==="ledger"||h.ledgerEntries.length===0)I.push(EI(m));await Promise.allSettled(I),U2=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,n=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),k=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(h.authenticated&&!(O&&(n||k)))v()}catch(I){if(!O)J(I?.message||"Failed syncing data","error")}finally{F0=null}})(),F0}async function y2(){U();try{await T("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}h.authenticated=!1,h.pinDigits="",h.pinError="",v(),J("Vault locked","info")}function F2(){if(!h.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${B.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${E(h.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${E(h.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var e1='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function L2(O){let I=Math.max(4,Math.min(8,Number(O)||0));return Array.from({length:I},(u,n)=>{let k=n<O;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${k?"var(--accent)":"var(--border-strong)"};background:${k?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function f2(O){if(!O)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${E(O)}</div>`}function IO(){let O=h.pinDigits.length,I=O>=4&&O<=8&&!h.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${F2()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${S0(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${L2(O)}
            </div>

            <div id="pin-error-slot" style="${h.pinError?"":"display:none;"}">${f2(h.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let n=h.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${n}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${n}>${e1}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${n}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${I?"":"disabled"}>
              ${h.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function _0(){if(typeof document==="undefined")return;let O=document.getElementById("pin-lock-view");if(!O){v();return}let I=h.pinDigits.length,u=I>=4&&I<=8&&!h.pinSubmitting,n=O.querySelector("#pin-dots");if(n)n.innerHTML=L2(I);let k=O.querySelector("#pin-error-slot");if(k)k.style.display=h.pinError?"":"none",k.innerHTML=f2(h.pinError);O.querySelectorAll("[data-pin-key]").forEach((V)=>{V.disabled=Boolean(h.pinSubmitting)});let N=O.querySelector("#btn-pin-submit");if(N)N.disabled=!u,N.textContent=h.pinSubmitting?"Verifying...":"Unlock Vault"}function OO(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${S0(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function T2(){if(h.pinSubmitting)return;if(!/^\d{4,8}$/.test(h.pinDigits)){h.pinError="PIN must be 4 to 8 digits",_0();return}h.pinSubmitting=!0,h.pinError="",_0();try{await T("/api/admin/auth/login",{pin:h.pinDigits},{skipAuthRedirect:!0}),h.authenticated=!0,h.pinDigits="",h.pinError="",h.pinSubmitting=!1,v(),await X0({quiet:!0}),v(),J("Zwush Vault unlocked","success")}catch(O){h.pinSubmitting=!1,h.pinDigits="",h.pinError=O?.message||"Invalid PIN",_0()}}function uO(O){let I=y0(h.orders),u=h.accountsSummary?.totalTokens??0,n=E0()==="light",k=[{key:"home",label:"Home",icon:B.home},{key:"orders",label:"Orders",icon:B.orders,badge:I},{key:"finance",label:"Finance",icon:B.finance},{key:"ledger",label:"Ledger",icon:B.ledger},{key:"store",label:"Store",icon:B.store}],N=h.activeTab==="home"?K2(m):h.activeTab==="orders"?k2(m):h.activeTab==="finance"?rI(m):h.activeTab==="ledger"?dI(m):C2(m);if(O.innerHTML=`
      <div class="vault-shell-bg">
        ${F2()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${S0(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${Q(u)} tok &middot; ${h.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${k.map((V)=>{let H=h.activeTab===V.key;return`
                        <button type="button" data-nav="${V.key}" class="btn btn-sm btn-pill ${H?"btn-primary":"btn-ghost"}">
                          ${V.icon}<span>${V.label}</span>
                          ${V.badge?`<span class="badge badge-danger" style="padding:1px 6px;">${V.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${n?B.moon:B.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${B.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${N}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${k.map((V)=>{let H=h.activeTab===V.key;return`
                    <button
                      type="button"
                      data-nav="${V.key}"
                      style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border-radius:9999px;font-size:11.5px;font-weight:700;position:relative;${H?"background:var(--accent-soft);color:var(--accent-text);":"color:var(--text-muted);"}"
                    >
                      ${V.icon}<span>${V.label}</span>
                      ${V.badge?`<span style="position:absolute;top:2px;right:10px;background:var(--danger);color:#FFF;border-radius:99px;padding:0 5px;font-size:11px;font-weight:800;">${V.badge}</span>`:""}
                    </button>
                  `}).join("")}
        </nav>
      </div>
    `,h.activeTab==="home")H0=J2(O,m);else if(h.activeTab==="orders")H0=N2(O,m);else if(h.activeTab==="finance")H0=aI(O,m);else if(h.activeTab==="ledger")H0=oI(O,m);else if(h.activeTab==="store")H0=G2(O,m)}function v(){let O=document.getElementById("app-root");if(!O)return;if(H0)H0(),H0=null;if(h.checkingAuth){O.innerHTML=OO();return}if(!h.authenticated){O.innerHTML=IO();return}uO(O)}var m={state:h,render:v,lockVault:y2,refreshDashboardData:X0};function L0(O,I=null){if(h.activeTab=O,I)h.selectedOrderId=I;if(t1(O),v(),window.scrollTo({top:0,behavior:"smooth"}),h.authenticated)X0({quiet:!0})}function nO(){document.addEventListener("click",(O)=>{let I=O.target,u=I.closest("[data-pin-key]");if(u&&!h.authenticated){if(h.pinSubmitting)return;let k=u.getAttribute("data-pin-key");if(h.pinError="",k==="Clear")h.pinDigits="";else if(k==="Back")h.pinDigits=h.pinDigits.slice(0,-1);else if(/^\d$/.test(k)&&h.pinDigits.length<8)h.pinDigits+=k;_0();return}if(I.closest("#btn-pin-submit")&&!h.authenticated){T2();return}if(I.closest("#btn-push-banner-close")){h.pushBanner=null,v();return}if(I.closest("#btn-push-banner-open")){let k=h.pushBanner;if(h.pushBanner=null,k?.url){let{tab:N,orderId:V}=_I(k.url);L0(N,V||k.orderId||null)}else if(k?.orderId)L0("orders",k.orderId);else L0("orders");return}if(I.closest("#btn-theme-toggle")){SI(),v();return}if(I.closest("#btn-lock-session")){y2();return}let n=I.closest("[data-nav]");if(n&&h.authenticated){let k=n.getAttribute("data-nav");if(k)L0(k)}}),document.addEventListener("keydown",(O)=>{if(!h.checkingAuth&&!h.authenticated){if(O.ctrlKey||O.metaKey||O.altKey||h.pinSubmitting)return;if(/^\d$/.test(O.key)&&h.pinDigits.length<8)h.pinDigits+=O.key,h.pinError="",_0();else if(O.key==="Backspace")O.preventDefault(),h.pinDigits=h.pinDigits.slice(0,-1),_0();else if(O.key==="Escape")h.pinDigits="",_0();else if(O.key==="Enter"&&h.pinDigits.length>=4)O.preventDefault(),T2()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&h.authenticated&&Date.now()-U2>a1)X0({quiet:!0})})}function VO(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(O)=>{if(O.data?.type==="ZWUSH_NAVIGATE"&&O.data.url){let{tab:I,orderId:u}=_I(O.data.url);L0(I,u)}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_PUSH_EVENT")if(h.pushBanner={title:I.data.title||"Zwush Vault Notification",body:I.data.body||"",url:I.data.url||"/orders",orderId:I.data.orderId||null},h.authenticated)X0({quiet:!0});else v()})}catch{}}async function kO(){xI();let O=_I(window.location.href);if(h.activeTab=O.tab,O.orderId)h.selectedOrderId=O.orderId;BI(()=>{if(U(),h.authenticated)h.authenticated=!1,h.pinDigits="",h.pinError="Session expired or locked. Enter PIN to continue.",v()}),nO(),VO(),v();try{let I=await f("/api/admin/auth/session",{skipAuthRedirect:!0});h.authenticated=Boolean(I?.authenticated)}catch{h.authenticated=!1}finally{h.checkingAuth=!1}if(v(),h.authenticated)await X0({quiet:!0}),v();setInterval(()=>{if(document.visibilityState==="visible"&&h.authenticated)X0({quiet:!0})},r1)}if(typeof window!=="undefined"&&typeof document!=="undefined")kO();export{IO as renderPinLockView,L2 as renderPinDotsHtml};
