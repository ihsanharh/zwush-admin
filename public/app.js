var s0=null;function MI(O){s0=typeof O==="function"?O:null}async function B0(O,I={}){let{method:u="GET",headers:n={},body:V,skipAuthRedirect:H=!1,fetcher:k=globalThis.fetch}=I,A=new Headers(n);if(!A.has("Accept"))A.set("Accept","application/json");let J=V;if(V!==void 0&&V!==null&&typeof V==="object"&&!(V instanceof FormData)&&!(V instanceof ArrayBuffer)&&!ArrayBuffer.isView(V)&&!(V instanceof Blob)){if(!A.has("Content-Type"))A.set("Content-Type","application/json");J=JSON.stringify(V)}let _=await k(O,{method:u,headers:A,body:J,credentials:"same-origin"}),X=await _.json().catch(()=>null);if(_.status===401&&!H&&s0)s0(X);if(!_.ok){let z=X&&typeof X.message==="string"&&X.message||`Request failed (${_.status})`,K=new Error(z);throw K.status=_.status,K.code=X&&X.code||"HTTP_ERROR",K.data=X,K}return X??{}}function y(O,I={}){return B0(O,{...I,method:"GET"})}function G(O,I,u={}){return B0(O,{...u,method:"POST",body:I})}function d(O,I,u={}){return B0(O,{...u,method:"PATCH",body:I})}function O0(O,I={}){return B0(O,{...I,method:"DELETE"})}function Y(O){return String(O??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function h(O){let I=Math.round(Number(O)||0);return(I<0?"-Rp ":"Rp ")+Math.abs(I).toLocaleString("id-ID")}function C(O){return Number(O||0).toLocaleString("id-ID")}function S(O){if(!O)return"-";let I=new Date(O);if(Number.isNaN(I.getTime()))return String(O);return I.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function A0(O){if(!O)return"";let I=new Date(O);if(Number.isNaN(I.getTime()))return"";let u=(n)=>String(n).padStart(2,"0");return`${I.getFullYear()}-${u(I.getMonth()+1)}-${u(I.getDate())}T${u(I.getHours())}:${u(I.getMinutes())}`}function S0(O){if(!O)return"Never";let I=new Date(O).getTime();if(Number.isNaN(I))return String(O);let u=Math.max(0,Math.floor((Date.now()-I)/1000));if(u<60)return"just now";let n=Math.floor(u/60);if(n<60)return`${n}m ago`;let V=Math.floor(n/60);if(V<24)return`${V}h ago`;return`${Math.floor(V/24)}d ago`}var f={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function x0(O=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${O}" height="${O}" style="width:${O}px;height:${O}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var m2={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function Z0(O){let I=String(O||"").toUpperCase(),u=m2[I]||{label:I||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${Y(u.label)}</span>`}function U(O,I,u,n,V=null){let H=typeof O==="object"&&O!==null?O:{id:O,options:I||[],value:u,action:n,openSelectId:V},{id:k,options:A=[],value:J,action:N="",placeholder:_="Select...",openSelectId:X=null}=H,z=A.find((E)=>String(E.value)===String(J))||A[0]||null,K=X===k;return`
      <div class="zw-select" data-zw-select="${Y(k)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${Y(k)}" aria-haspopup="listbox" aria-expanded="${K?"true":"false"}">
          <span class="truncate" data-zw-label>${Y(z?z.label:_)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${K?"is-open":""} zwush-popover">
          ${A.map((E)=>{let $=String(E.value)===String(J);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${$?"true":"false"}"
                      class="zw-option ${$?"is-selected":""}"
                      data-zw-action="${Y(N)}"
                      data-zw-val="${Y(E.value)}"
                    >
                      <span class="truncate">${Y(E.label)}</span>
                      ${$?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function B(O,I,u=""){let n=typeof O==="object"&&O!==null?O:{id:O,checked:I,label:u},{id:V="",checked:H=!1,label:k="",action:A="",disabled:J=!1,extraAttr:N=""}=n,_=Boolean(H);return`
      <button
        type="button"
        ${V?`id="${Y(V)}"`:""}
        role="switch"
        aria-checked="${_?"true":"false"}"
        aria-label="${Y(k)}"
        class="zw-switch"
        ${A?`data-zw-switch="${Y(A)}"`:""}
        ${J?"disabled":""}
        ${N}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function P(O,I,u){let n=Array.isArray(O)?{options:O,value:I,action:u}:O||{},{options:V=[],value:H,action:k="pill",size:A="sm",className:J=""}=n,N=A==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${Y(J)}" role="group">
        ${V.map((_)=>{let X=String(_.value)===String(H);return`
                  <button
                    type="button"
                    aria-pressed="${X?"true":"false"}"
                    class="btn ${N} btn-pill ${X?"btn-primary":"btn-secondary"}"
                    data-pill-action="${Y(k)}"
                    data-pill-val="${Y(_.value)}"
                  >
                    ${Y(_.label)}
                  </button>
                `}).join("")}
      </div>
    `}function v(O,I,u){if(!O)return;let n=`[data-pill-action="${I}"]`;O.querySelectorAll(n).forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-pill-val");if(O.querySelectorAll(n).forEach((k)=>{let A=k===V;k.classList.toggle("btn-primary",A),k.classList.toggle("btn-secondary",!A),k.setAttribute("aria-pressed",A?"true":"false")}),typeof u==="function")u(H,V)})})}function x(O,I){if(!O)return()=>{};let u=(V=null)=>{O.querySelectorAll("[data-zw-select]").forEach((H)=>{if(V&&H.getAttribute("data-zw-select")===V)return;H.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),H.querySelector(".zw-popover")?.classList.remove("is-open")})},n=(V)=>{let H=V.target.closest("[data-zw-trigger]");if(H&&O.contains(H)){V.stopPropagation();let A=H.getAttribute("data-zw-trigger"),N=H.closest("[data-zw-select]")?.querySelector(".zw-popover"),_=!N?.classList.contains("is-open");u(_?A:null),H.setAttribute("aria-expanded",_?"true":"false"),N?.classList.toggle("is-open",_);return}let k=V.target.closest("[data-zw-action]");if(k&&O.contains(k)){let A=k.getAttribute("data-zw-action"),J=k.getAttribute("data-zw-val"),N=k.closest("[data-zw-select]");if(N){let _=N.querySelector("[data-zw-label]"),X=k.querySelector("span")?.textContent||J;if(_)_.textContent=X;N.querySelectorAll(".zw-option").forEach((z)=>{let K=z===k;z.classList.toggle("is-selected",K),z.setAttribute("aria-selected",K?"true":"false")}),N.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),N.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof I==="function")I(A,J,k);return}if(!V.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",n),()=>document.removeEventListener("click",n)}var P0=null;function L(){if(typeof document==="undefined")return;if(P0)P0(),P0=null;let O=document.getElementById("modal-root");if(O)O.classList.remove("is-open"),O.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function b(O,I){if(typeof document==="undefined")return;L();let u=document.getElementById("modal-root");if(!u)return;u.innerHTML=`<div class="modal-panel">${O}</div>`,u.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let n=u.querySelector(".modal-panel"),V=(A)=>{if(A.target===u)L()},H=(A)=>{if(A.key==="Escape")L()};u.addEventListener("click",V),document.addEventListener("keydown",H),u.querySelectorAll("[data-modal-close]").forEach((A)=>{A.addEventListener("click",()=>L())});let k=typeof I==="function"?I(n,L):null;P0=()=>{if(u.removeEventListener("click",V),document.removeEventListener("keydown",H),typeof k==="function")k()}}function w({title:O,message:I,confirmLabel:u="Confirm",confirmTone:n="btn-primary",noteLabel:V="",notePlaceholder:H="",noteRequired:k=!1,defaultNote:A="",showSilentToggle:J=!1,defaultSilent:N=!1,onConfirm:_}){let X=Boolean(N),z=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${Y(O)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${I?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${Y(I)}</p>`:""}
        ${V?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${Y(V)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${Y(A)}" placeholder="${Y(H)}" ${k?"required":""} />
                   </label>`:""}
        ${J?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${B({id:"zw-confirm-silent",checked:X,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${Y(n)}">${Y(u)}</button>
        </div>
      </form>
    `;b(z,(K)=>{let E=K.querySelector("#zw-confirm-silent");if(E)E.addEventListener("click",()=>{X=!X,E.setAttribute("aria-checked",X?"true":"false")});let $=K.querySelector("#zw-confirm-form"),W=K.querySelector("#zw-confirm-submit");$?.addEventListener("submit",async(Q)=>{Q.preventDefault();let q=K.querySelector("#zw-confirm-note"),T=q?q.value.trim():"";W.disabled=!0;try{await _({note:T,silent:X}),L()}catch(i){Z(i?.message||"Action failed","error"),W.disabled=!1}})})}function Z(O,I="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let n=I==="success"?"var(--success)":I==="error"?"var(--danger)":I==="warning"?"var(--warning)":"var(--accent)",V=document.createElement("div");V.className="surface",V.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",V.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${n};flex-shrink:0;"></span><span>${Y(O)}</span>`,u.appendChild(V),setTimeout(()=>{V.style.opacity="0",setTimeout(()=>V.remove(),200)},3200)}var g2={dark:"#111318",light:"#F5F6F8"};function Y0(){if(typeof window==="undefined")return"dark";try{let O=window.localStorage?.getItem("zwush_admin_theme");if(O==="light"||O==="dark")return O}catch{}return"dark"}function BI(O){let I=O==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",I),u.style.colorScheme=I;let n=document.querySelector('meta[name="theme-color"]');if(n)n.setAttribute("content",g2[I])}return I}function r0(O){let I=BI(O);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",I)}catch{}return I}function PI(){return BI(Y0())}function SI(){let O=Y0()==="light"?"dark":"light";return r0(O)}var a0=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var l=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),v2=Date.parse("2026-11-13T00:00:00+07:00"),b2=Date.parse("2026-12-12T00:00:00+07:00"),c=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),n0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),w0=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),xI=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function r(O){if(O===null||O===void 0||O==="")return Number.NaN;if(O instanceof Date)return O.getTime();if(typeof O==="number"){if(!Number.isFinite(O))return Number.NaN;return O<100000000000?O*1000:O}let I=String(O).trim();if(!I)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(I)){let u=Number(I);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(I)}function E0(O){let I=new Date(O+25200000),u=I.getUTCFullYear(),n=String(I.getUTCMonth()+1).padStart(2,"0"),V=String(I.getUTCDate()).padStart(2,"0"),H=String(I.getUTCHours()).padStart(2,"0");return{year:u,month:n,day:V,hour:H,ym:`${u}-${n}`,ymd:`${u}-${n}-${V}`}}function o(O,I){if(!I||I<=0)return 0;return Math.round(O/I*1000)/10}function I0(O){if(!O||typeof O!=="object")return!0;let I=Number(O.tokenRateIdr)||0,u=Number(O.brlRateIdr)||0;if(I<=0)return!0;let n=Math.abs(I-1773.05)<0.05,V=u<=0||Math.abs(u-3120)<0.05;return n&&V}function t0(O){if(!O||I0(O))return{...l,tryRateIdr:O?.tryRateIdr!==void 0&&O?.tryRateIdr!==null?Number(O.tryRateIdr):l.tryRateIdr};return{brlRateIdr:Number(O.brlRateIdr)||l.brlRateIdr,tryRateIdr:O.tryRateIdr!==void 0&&O.tryRateIdr!==null?Number(O.tryRateIdr):l.tryRateIdr,minecoinRateIdr:Number(O.minecoinRateIdr)||l.minecoinRateIdr,tokenRateIdr:Number(O.tokenRateIdr)||l.tokenRateIdr}}function W0(O=[],I=null){let u=t0(I),n=Array.isArray(O)?O:[];if(n.length===0)return{...u,basis:"latest_default"};let V=n.map((X)=>({...X,_ts:r(X?.occurredAt)})).filter((X)=>Number.isFinite(X._ts)).sort((X,z)=>z._ts-X._ts),H=V.find((X)=>X.type==="FX_DEPOSIT"&&String(X.fxCurrency||"").toUpperCase()==="BRL"&&Number(X.fxIn)>0&&(Number(X.cashOut)>0||Number(X.capitalCostIdr)>0)),k=H?Math.round((Number(H.cashOut)||Number(H.capitalCostIdr))/Number(H.fxIn)*100)/100:u.brlRateIdr,A=V.find((X)=>X.type==="MINECOIN_BUY"&&Number(X.minecoinsIn)>0),J=u.minecoinRateIdr;if(A){let z=V.filter(($)=>$.type==="MINECOIN_BUY"&&Number($.minecoinsIn)>0&&A._ts-$._ts<=86400000&&A._ts-$._ts>=0),K=0,E=0;for(let $ of z){let Q=String($.fxCurrency||"").toUpperCase()==="BRL"&&Number($.fxOut)>0?Number($.fxOut)*k:Number($.cashOut)>0?Number($.cashOut):Number($.capitalCostIdr)||0;if(Q>0)K+=Q,E+=Number($.minecoinsIn)}if(E>0&&K>0)J=Math.round(K/E*100)/100}let N=V.find((X)=>X.type==="TOKEN_CONVERT"&&Number(X.tokensIn)>0&&Number(X.minecoinsOut)>0),_=N?Math.round(Number(N.minecoinsOut)*J/Number(N.tokensIn)*100)/100:Math.round(5990*J/50*100)/100;return{brlRateIdr:k,tryRateIdr:u.tryRateIdr,minecoinRateIdr:J,tokenRateIdr:_,basis:H||A||N?"latest_restock":"latest_default"}}function e0(O){if(!O)return c.ERA3;let I=String(O.id||"").trim();if(O.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(a0,I))return c.ERA1;let u=r(O.createdAt);if(!Number.isFinite(u))return c.ERA3;if(u<v2)return c.ERA1;if(u<b2)return c.ERA2;return c.ERA3}function u0(O,I=null){let u=e0(O),n=String(O?.id||"").trim(),V=Math.max(0,Number(O?.tokenCost)||0),H=Math.max(0,Math.round(Number(O?.totalNominal)||0)),k=0,A="era3_brazil",J="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(a0,n))k=a0[n],A="excel",J="Excel exact";else if(u.id==="ERA1")k=Math.round(V*1773.05),A="era1_turkey",J="Era 1 TRY rate";else if(u.id==="ERA2")k=Math.round(V*5950),A="era2_bundle",J="Rp 5.950/tok";else{let X=Number(I),z=Number.isFinite(X)&&X>0&&Math.abs(X-1773.05)>=0.05;k=Math.round(V*(z?X:4410.67)),A=z?"live_ledger":"era3_brazil",J=z?"Live ledger":"Rp 4.411/tok"}let N=H-k,_=o(N,H);return{era:u,tokens:V,revenueIdr:H,cogsIdr:k,profitIdr:N,marginPercent:_,source:A,sourceLabel:J}}function p2(O=[],I=null){let u={ERA1:{...c.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...c.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...c.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let J of Array.isArray(O)?O:[]){if(J?.status!=="SUCCESS")continue;let N=u0(J,I),_=u[N.era.id];if(!_)continue;_.salesCount+=1,_.tokensSold+=N.tokens,_.grossRevenue+=N.revenueIdr,_.capitalCost+=N.cogsIdr,_.grossProfit+=N.profitIdr}let n=[u.ERA1,u.ERA2,u.ERA3].map((J)=>({...J,marginPercent:o(J.grossProfit,J.grossRevenue)})),V=(J)=>{let N=J.reduce((_,X)=>({salesCount:_.salesCount+X.salesCount,tokensSold:_.tokensSold+X.tokensSold,grossRevenue:_.grossRevenue+X.grossRevenue,capitalCost:_.capitalCost+X.capitalCost,grossProfit:_.grossProfit+X.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...N,marginPercent:o(N.grossProfit,N.grossRevenue)}},H=V([n[2]]),k=V([n[0],n[1]]),A=V(n);return{eras:n,activeTotal:H,archiveTotal:k,allTime:A}}function i2(O,I,u){let n=E0(u);if(I==="all")return O;if(I==="year")return O.filter((V)=>{let H=r(V.createdAt);return Number.isFinite(H)&&E0(H).year===n.year});if(I==="month")return O.filter((V)=>{let H=r(V.createdAt);return Number.isFinite(H)&&E0(H).ym===n.ym});if(I==="week"){let V=Date.parse(`${n.ymd}T00:00:00+07:00`)-518400000;return O.filter((H)=>{let k=r(H.createdAt);return Number.isFinite(k)&&k>=V})}if(I==="day")return O.filter((V)=>{let H=r(V.createdAt);return Number.isFinite(H)&&E0(H).ymd===n.ymd});return O}function c2(O,I,u=!1){let n=E0(I),V=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(O==="day")return`Today (${n.ymd})`;if(O==="week")return"Last 7 Days";if(O==="month")return`Month (${n.ym})`;if(O==="year")return`Year (${n.year}) · ${V}`;return V}function R0(O,I=[],u=[]){let n=Array.isArray(O?.accountWallets)?O.accountWallets:[],V=n.length>0?n.filter((E)=>E.status!=="RETIRED"&&E.status!=="BANNED"):(Array.isArray(I)?I:[]).filter((E)=>E.status!=="RETIRED"&&E.status!=="BANNED"),H=Array.isArray(u)&&u.length>0?W0(u,O?.weightedRates):t0(O?.weightedRates),k=O?.assetValuation,A=k&&Number.isFinite(Number(k.brlCount))?Math.round(Number(k.brlCount)*100)/100:Math.round(V.reduce((E,$)=>E+(Number($.brl)||0),0)*100)/100,J=k&&Number.isFinite(Number(k.minecoinsCount))?Math.round(Number(k.minecoinsCount)):Math.round(V.reduce((E,$)=>E+(Number($.minecoins)||0),0)),N=k&&Number.isFinite(Number(k.tokensCount))?Math.round(Number(k.tokensCount)):Math.round(V.reduce((E,$)=>E+(Number($.tokens??$.tokenBalance)||0),0)),_=Math.round(V.reduce((E,$)=>E+(Number($.costumeTokens)||0),0)),X=Math.round(A*H.brlRateIdr),z=Math.round(J*H.minecoinRateIdr),K=Math.round(N*H.tokenRateIdr);return{activeAccountsCount:V.length,totalBrl:A,brlIdr:X,totalMinecoins:J,minecoinsIdr:z,totalTokens:N,tokensIdr:K,totalCostumeTokens:_,totalValueIdr:X+z+K,rates:H}}function wI(O=[]){let I=(Array.isArray(O)?O:[]).filter((H)=>H?.status==="SUCCESS"&&e0(H).id==="ERA2").sort((H,k)=>(r(k.createdAt)||0)-(r(H.createdAt)||0)),u=I.reduce((H,k)=>H+Math.max(0,Number(k.tokenCost)||0),0),n=Math.ceil(u/20),V=I.map((H)=>{let k=Math.max(0,Number(H.tokenCost)||0),A=Math.round(k*5950);return{id:`win-${H.id}`,occurredAt:H.createdAt,type:"HIVE_SALE",description:`${H.itemName||"Hive Gift"} (${k} tok · COGS Rp ${A.toLocaleString("id-ID")})`,orderId:H.id,recipient:H.gamertag||null,accountName:H.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(H.totalNominal)||0)),cashOut:A,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:k}});if(n>0)V.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${n} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${n} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:n*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:n*2740,minecoinsOut:n*2635,tokensIn:n*20,tokensOut:0});return V}function RI(O,I=[],u="all",n={}){let V=typeof n==="number"?{nowMs:n,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:n?.nowMs??Date.now(),brazilEraOnly:Boolean(n?.brazilEraOnly),ledgerEntries:Array.isArray(n?.ledgerEntries)?n.ledgerEntries:[]},{nowMs:H,brazilEraOnly:k,ledgerEntries:A}=V,J=(Array.isArray(I)?I:[]).filter((F)=>F?.status==="SUCCESS");if(J.length===0)return O;let N=O&&typeof O==="object"?O:{},_=A.length>0?W0(A,N.weightedRates):t0(N.weightedRates),X=A.length>0||!I0(N.weightedRates)?_.tokenRateIdr:null,z=p2(J,X),K=Array.isArray(N.categories)?N.categories.find((F)=>F.code==="HIVE"):null,E=Number(K?.salesCount)||0;if(!k&&E>J.length&&Number(N.performance?.capitalCost)>0)return{...N,weightedRates:_,eraBreakdown:z,brazilEraOnly:k,eraReconciled:!0};let W=k?J.filter((F)=>e0(F).id==="ERA3"):J,Q=i2(W,u,H),q=0,T=0,i=0,m=new Map;for(let F of Q){let g=u0(F,X);q+=g.revenueIdr,T+=g.cogsIdr,i+=1;let N0=r(F.createdAt);if(!Number.isFinite(N0))continue;let z0=E0(N0),e=u==="day"?`${z0.hour}:00`:u==="week"||u==="month"?z0.ymd.slice(5):z0.ym,M0=m.get(e)||{label:e,revenue:0,netProfit:0,sales:0};M0.revenue+=g.revenueIdr,M0.netProfit+=g.profitIdr,M0.sales+=1,m.set(e,M0)}let L0=(Array.isArray(N.categories)?N.categories:[]).find((F)=>F.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},p0=Number(L0.grossRevenue)||0,$I=Number(L0.capitalCost)||0,ZI=Number(L0.salesCount)||0,i0=Number(N.performance?.opCost??N.opExpenses?.totalIdr)||0,c0=u==="all",D0=q+(c0?p0:0),WI=T+(c0?$I:0),d0=i+(c0?ZI:0),jI=D0-WI,QI=jI-i0,B2=d0>0?Math.round(D0/d0):0,hI=new Map;for(let F of Array.isArray(N.monthlyMatrix)?N.monthlyMatrix:[])if(F?.month)hI.set(F.month,Number(F.opCost)||0);let o0=new Map;for(let F of W){let g=r(F.createdAt);if(!Number.isFinite(g))continue;let N0=E0(g).ym,z0=u0(F,X),e=o0.get(N0)||{month:N0,grossRevenue:0,capitalCost:0,opCost:hI.get(N0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};e.grossRevenue+=z0.revenueIdr,e.capitalCost+=z0.cogsIdr,e.grossProfit+=z0.profitIdr,e.sales+=1,o0.set(N0,e)}let P2=Array.from(o0.values()).sort((F,g)=>g.month.localeCompare(F.month)).map((F)=>{let g=F.grossProfit-F.opCost;return{...F,netProfit:g,marginPercent:o(g,F.grossRevenue)}}),CI=Array.from(m.values()).sort((F,g)=>F.label.localeCompare(g.label)),q0=k?z.activeTotal:z.allTime,f0=q0.grossRevenue,qI=q0.capitalCost,GI=q0.grossProfit,$0=f0+p0,S2=qI+$I,UI=q0.salesCount+ZI,TI=$0-S2,x2=Number(N.opExpenses?.totalIdr??i0)||0,w2=TI-x2,R2=[{code:"HIVE",label:"Hive Gifting",salesCount:q0.salesCount,grossRevenue:f0,capitalCost:qI,grossProfit:GI,marginPercent:o(GI,f0),revenueSharePercent:o(f0,$0)},{...L0,revenueSharePercent:o(p0,$0)}],s=N.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},FI=s.tokensIdr>0&&!I0(N.weightedRates)?s.tokensIdr:Math.round((Number(s.tokensCount)||0)*_.tokenRateIdr),yI=s.minecoinsIdr>0&&!I0(N.weightedRates)?s.minecoinsIdr:Math.round((Number(s.minecoinsCount)||0)*_.minecoinRateIdr),LI=s.brlIdr>0&&!I0(N.weightedRates)?s.brlIdr:Math.round((Number(s.brlCount)||0)*_.brlRateIdr),DI={...s,tokensIdr:FI,minecoinsIdr:yI,brlIdr:LI,totalIdr:FI+yI+LI},fI=Number(N.bankBalance)||0,l0=fI+DI.totalIdr;return{...N,weightedRates:_,assetValuation:DI,netWorth:l0,performance:{range:u,label:c2(u,H,k),grossRevenue:D0,capitalCost:WI,opCost:i0,grossProfit:jI,netProfit:QI,marginPercent:o(QI,D0),salesCount:d0,aov:B2},chartBuckets:CI.length>0?CI:N.chartBuckets||[],monthlyMatrix:P2,categories:R2,ratios:{...N.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:UI>0?Math.round($0/UI):0,grossMargin:o(TI,$0),netMargin:o(w2,$0),cashLiquidityRatio:l0>0?o(fI,l0):N.ratios?.cashLiquidityRatio||0},eraBreakdown:z,brazilEraOnly:k,eraReconciled:!0}}var II=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var kI=new Set(["HIVE_SALE","REFUND_REVERSAL"]),vI=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],nI=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],bI=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],d2={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},K0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],HI=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function o2(O={},I={},u=""){let n=[],V=String(u||"").trim();for(let H of HI){let k=I[H.key];if(k===""||k===null||k===void 0)continue;let A=Math.round(Number(O?.[H.key])||0),J=Math.max(0,Math.round(Number(k)||0)),N=J-A;if(N===0)continue;n.push({type:"BANK_ADJUSTMENT",description:V?`${V} (${H.label})`:`Balance Sync: ${H.label} -> ${h(J)}`,accountName:null,paymentChannel:H.key,cashIn:N>0?N:0,cashOut:N<0?Math.abs(N):0})}return n}function l2(O,I="QRIS",u="BANK",n=""){let V=Math.round(Number(O)||0);if(V<=0)throw new Error("Transfer amount must be greater than Rp 0");let H=String(I||"QRIS").toUpperCase(),k=String(u||"BANK").toUpperCase();if(H===k)throw new Error("Source and destination channels must be different");let A=(N)=>HI.find((_)=>_.key===N)?.label||N,J=String(n||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${J} Out (${A(H)} -> ${A(k)})`,accountName:null,paymentChannel:H,cashIn:0,cashOut:V},{type:"BANK_ADJUSTMENT",description:`${J} In (${A(H)} -> ${A(k)})`,accountName:null,paymentChannel:k,cashIn:V,cashOut:0}]}var s2=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],r2=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],a2={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function D(O){let I=Math.round(Number(O)||0);return I>0?I:0}function g0(O){let I=Number(O)||0;return I>0?Math.round(I*100)/100:0}function OI(O,I){if(!O)return"-";return`${O>0?"+":"-"}${I(Math.abs(O))}`}function j0(O){if(!O)return"COIN_SALE";if(vI.some((I)=>I.id===O))return O;return d2[String(O).toLowerCase()]||"COIN_SALE"}function VI(O){let I=j0(O);return I==="FX_DEPOSIT"||I==="PRIVE"||I==="BANK_ADJUST"?"BANK":"QRIS"}function mI(O,I){let u=j0(O);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return I||"__NONE__"}function v0(O=[],I=[],u="filter"){let n=new Map;for(let k of[...O,...I]){let A=String(k?.gamertag||"").trim();if(!A||n.has(A.toLowerCase()))continue;n.set(A.toLowerCase(),{gamertag:A,status:String(k?.status||"ACTIVE").toUpperCase()})}let V=Array.from(n.values()).sort((k,A)=>{let J=k.status==="RETIRED"||k.status==="BANNED"?1:0,N=A.status==="RETIRED"||A.status==="BANNED"?1:0;if(J!==N)return J-N;return k.gamertag.localeCompare(A.gamertag)}),H=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let k of V){let A=k.status==="RETIRED"||k.status==="BANNED";H.push({value:k.gamertag,label:u==="filter"?`Account: ${k.gamertag}${A?` (${k.status})`:""}`:`${k.gamertag}${A?` (${k.status})`:""}`})}return H}function pI(O){let I=String(O||"").trim();if(!I)return;let u=I;if(/^\d{4}-\d{2}-\d{2}$/.test(I))u=`${I}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(I))u=I.replace(/\s+/,"T");let n=new Date(u);if(Number.isNaN(n.getTime()))throw new Error("Invalid date/time selected");return n.toISOString()}function NI(O){let I=String(O||"").trim();if(!I||I==="__NONE__"||I==="ALL"||I==="-")return null;return I}function t2(O,I={}){let u=j0(O),n=pI(I.backdate),V=NI(I.accountName),H=I.paymentChannel?String(I.paymentChannel).toUpperCase():null,k=n?{occurredAt:n}:{};switch(u){case"COIN_SALE":{let A=String(I.itemName||"").trim()||"Minecoins",J=String(I.buyer||"").trim()||null,N=String(I.recipient||"").trim()||J,_=D(I.cashIn),X=D(I.cashOut),z=D(I.minecoinsIn),K=D(I.minecoinsOut),E=D(I.capitalCostIdr),$=String(I.description||"").trim()||`${A}${J?` -> ${J}`:""}`;return{...k,type:"COIN_SALE",description:$,buyer:J,recipient:N,itemName:A,accountName:V,paymentChannel:H||"QRIS",cashIn:_,cashOut:X,minecoinsIn:z,minecoinsOut:K,...X===0&&E>0?{capitalCostIdr:E}:{}}}case"FX_DEPOSIT":{let A=g0(I.fxIn),J=D(I.cashOut),N=String(I.description||"").trim()||`DEPOSIT BRL (R$ ${A})`;return{...k,type:"FX_DEPOSIT",description:N,accountName:V,paymentChannel:H||"BANK",fxCurrency:"BRL",fxIn:A,cashOut:J}}case"MINECOIN_BUY":{let A=D(I.minecoinsIn),J=g0(I.fxOut),N=D(I.cashOut),_=String(I.description||"").trim()||`Buy ${C(A)} Minecoins`;return{...k,type:"MINECOIN_BUY",description:_,accountName:V,minecoinsIn:A,cashOut:N,fxCurrency:J>0?"BRL":null,fxOut:J}}case"TOKEN_CONVERT":{let A=D(I.tokensIn),J=D(I.minecoinsOut),N=String(I.description||"").trim()||`${A} gift tokens`;return{...k,type:"TOKEN_CONVERT",description:N,accountName:V,tokensIn:A,minecoinsOut:J}}case"GIVEAWAY":{let A=D(I.tokensOut),J=D(I.cashOut),N=D(I.capitalCostIdr),_=String(I.recipient||"").trim()||null,X=String(I.description||"").trim()||"Giveaway / Promo";return{...k,type:"GIVEAWAY",description:X,accountName:V,recipient:_,tokensOut:A,cashOut:J,...N>0?{capitalCostIdr:N}:{}}}case"OP_COST":{let A=D(I.cashOut),J=D(I.minecoinsOut),N=String(I.description||"").trim()||"OP Cost";return{...k,type:"OP_COST",description:N,accountName:V,paymentChannel:H,cashOut:A,minecoinsOut:J}}case"PRIVE":{let A=D(I.cashOut),J=String(I.description||"").trim()||"Prive Withdrawal";return{...k,type:"PRIVE",description:J,accountName:V,paymentChannel:H||"BANK",cashOut:A}}case"BANK_ADJUST":{let A=I.adjustKind||"CASHBACK_INTEREST",J=D(I.amount),N=A==="BANK_OUT",_=A==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":A==="BANK_IN"||A==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",X=_==="CAPITAL_INJECTION"?"Capital Injection":_==="BANK_ADJUSTMENT"?N?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...k,type:_,description:String(I.description||"").trim()||X,accountName:V,paymentChannel:H||"BANK",cashIn:N?0:J,cashOut:N?J:0}}case"TOKEN_WRITE_OFF":{let A=D(I.tokensOut),J=D(I.capitalCostIdr),N=String(I.description||"").trim()||"Token Write-Off";return{...k,type:"TOKEN_WRITE_OFF",description:N,accountName:V,tokensOut:A,...J>0?{capitalCostIdr:J}:{}}}}}function uI(O,I){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${O.map((u)=>`<button type="button" data-${I}="${Y(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${Y(u.label)}</button>`).join("")}
      </div>
    `}function e2(O){let I=j0(O.mode),u=v0(O.accounts||[],O.wallets||[],"picker"),n=O.accountName||u.find((A)=>A.value!=="__NONE__")?.value||"__NONE__",V=O.paymentChannel||VI(I),H=Number(O.rates?.tokenRateIdr)||l.tokenRateIdr,k="";if(I==="COIN_SALE")k=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${uI(nI,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${Y(O.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${Y(O.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${Y(O.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${Y(O.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${Y(O.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${Y(O.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${Y(O.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${U({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${U({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(I==="FX_DEPOSIT")k=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${Y(O.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${Y(O.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${Y(O.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${U({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${U({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(I==="MINECOIN_BUY")k=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${uI(nI,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${Y(O.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${Y(O.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${Y(O.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${Y(O.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${U({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
          </div>
        `;else if(I==="TOKEN_CONVERT")k=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${uI(bI,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${Y(O.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${Y(O.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${Y(O.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${U({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
          </div>
        `;else if(I==="GIVEAWAY")k=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${Y(O.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${Y(O.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${Y(O.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${Y(O.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${U({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${Y(C(Math.round(H)))} / tok).
          </div>
        `;else if(I==="OP_COST")k=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${Y(O.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${Y(O.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${Y(O.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${U({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${U({id:"ql-account",options:u,value:O.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(I==="PRIVE")k=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${Y(O.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${Y(O.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${U({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
          </div>
        `;else if(I==="BANK_ADJUST"){let A=O.adjustKind||"CASHBACK_INTEREST";k=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${P({options:s2,value:A,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${Y(O.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${Y(O.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${U({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
          </div>
        `}else if(I==="TOKEN_WRITE_OFF")k=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${Y(O.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${Y(O.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${U({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${Y(O.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${vI.map((A)=>`<button type="button" data-ql-mode="${Y(A.id)}" class="btn btn-sm btn-pill ${I===A.id?"btn-primary":"btn-secondary"}">${Y(A.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${k}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${Y(O.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function I1(O,I,u){let n=(V,H)=>{let k=O.querySelector(V);if(k)k.value=String(H)};if(I==="COIN_SALE")if(n("#ql-item",u.itemName),n("#ql-cash-out",u.idrCost),u.fxOut>0)n("#ql-mc-in",0),n("#ql-mc-out",u.minecoins);else n("#ql-mc-in",u.minecoins),n("#ql-mc-out",u.minecoins),n("#ql-cap-cost","");else if(I==="MINECOIN_BUY")n("#ql-mc-in",u.minecoins),n("#ql-cash-out",u.idrCost),n("#ql-fx-out",u.fxOut),n("#ql-desc",u.fxOut>0?`Buy ${C(u.minecoins)} Minecoins (BRL)`:`Buy ${C(u.minecoins)} Minecoins`)}function O1(O,I){let u=(n,V)=>{let H=O.querySelector(n);if(H)H.value=String(V)};u("#ql-tok-in",I.tokens),u("#ql-mc-out",I.minecoinsOut),u("#ql-desc",I.description)}function Q0(O,I="COIN_SALE"){let{state:u}=O,n=j0(I),H=v0(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((J)=>J.value!=="__NONE__")?.value||"__NONE__",k={mode:n,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:mI(n,H),paymentChannel:VI(n),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},A=()=>{let J=e2(k);b(J,(N)=>{let _=x(N,(K,E)=>{if(K==="ql-set-account")k.accountName=E;if(K==="ql-set-channel")k.paymentChannel=E});v(N,"ql-adjust-kind",(K)=>{k.adjustKind=K;let E=N.querySelector("#ql-desc");if(E){let $={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};E.value=$[K]||E.value}}),N.querySelector("#ql-set-now")?.addEventListener("click",()=>{let K=A0(new Date().toISOString()),E=N.querySelector("#ql-backdate");if(E)E.value=K;k.backdate=K}),N.querySelectorAll("[data-ql-mode]").forEach((K)=>{K.addEventListener("click",()=>{k.mode=j0(K.getAttribute("data-ql-mode")),k.backdate=N.querySelector("#ql-backdate")?.value||"",k.paymentChannel=VI(k.mode),k.accountName=mI(k.mode,H),A()})}),N.querySelectorAll("[data-mc-preset]").forEach((K)=>{K.addEventListener("click",()=>{let E=nI.find(($)=>$.id===K.getAttribute("data-mc-preset"));if(!E)return;if(I1(N,k.mode,E),k.mode==="COIN_SALE"&&E.fxOut>0){let $=Number(k.rates?.minecoinRateIdr)||l.minecoinRateIdr,W=N.querySelector("#ql-cap-cost");if(W)W.value=String(Math.round(E.minecoins*$))}Z(`Applied ${E.label}`,"info")})}),N.querySelectorAll("[data-tok-preset]").forEach((K)=>{K.addEventListener("click",()=>{let E=bI.find(($)=>$.id===K.getAttribute("data-tok-preset"));if(!E)return;O1(N,E),Z(`Applied ${E.label}`,"info")})});let X=N.querySelector("#ql-form"),z=N.querySelector("#ql-submit");return X?.addEventListener("submit",async(K)=>{K.preventDefault();let E=(W)=>N.querySelector(W)?.value??"",$;try{$=t2(k.mode,{accountName:k.accountName,paymentChannel:k.paymentChannel,adjustKind:k.adjustKind,backdate:E("#ql-backdate"),buyer:E("#ql-buyer"),itemName:E("#ql-item"),description:E("#ql-desc"),recipient:E("#ql-recipient"),cashIn:E("#ql-cash-in"),cashOut:E("#ql-cash-out"),fxIn:E("#ql-fx-in"),fxOut:E("#ql-fx-out"),minecoinsIn:E("#ql-mc-in"),minecoinsOut:E("#ql-mc-out"),tokensIn:E("#ql-tok-in"),tokensOut:E("#ql-tok-out"),capitalCostIdr:E("#ql-cap-cost"),amount:E("#ql-amount")})}catch(W){Z(W?.message||"Invalid input","error");return}if($.type==="GIVEAWAY"&&$.tokensOut<=0&&$.cashOut<=0){Z("Enter tokens out or cash out for giveaway","error");return}if($.type==="OP_COST"&&$.cashOut<=0&&$.minecoinsOut<=0){Z("Enter cash out or minecoins out for OP cost","error");return}z.disabled=!0;try{let W=await G("/api/admin/ledger",$);L();let Q=W?.entry?.orderId||W?.entry?.type||"Entry";if(Z(`Saved ${Q}`,"success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0})}catch(W){Z(W?.message||"Failed saving ledger entry","error"),z.disabled=!1}}),_})};A()}var u1=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],n1=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],V1=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function m0(O){let I=String(O??"").trim();if(!I||I==="__NONE__")return null;return I}function k1(O={}){let I=String(O.description??"").trim();if(!I)throw new Error("Description is required");let u=pI(O.occurredAt),n=String(O.type??"").trim().toUpperCase(),V=String(O.paymentChannel??"").trim().toUpperCase(),H=String(O.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...n?{type:n}:{},description:I,orderId:m0(O.orderId),accountName:NI(O.accountName),paymentChannel:!V||V==="__NONE__"?null:V,cashIn:D(O.cashIn),cashOut:D(O.cashOut),fxCurrency:!H||H==="__NONE__"?null:H,fxIn:g0(O.fxIn),fxOut:g0(O.fxOut),minecoinsIn:D(O.minecoinsIn),minecoinsOut:D(O.minecoinsOut),tokensIn:D(O.tokensIn),tokensOut:D(O.tokensOut),capitalCostIdr:D(O.capitalCostIdr),buyer:m0(O.buyer),recipient:m0(O.recipient),itemName:m0(O.itemName)}}function H1(O={}){let I=v0(O.accounts||[],O.wallets||[],"picker"),u=NI(O.accountName);if(u&&!I.some((J)=>J.value===u))I.push({value:u,label:u});let n=u||"__NONE__",V=O.paymentChannel?String(O.paymentChannel).toUpperCase():"__NONE__",H=O.fxCurrency?String(O.fxCurrency).toUpperCase():"__NONE__",k=O.occurredAtLocal!==void 0?O.occurredAtLocal:A0(O.occurredAt),A=kI.has(O.type)&&Boolean(O.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Y(O.orderId||O.id||"")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${A?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`:""}

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${U({id:"el-type",options:u1,value:O.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${Y(k)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${Y(O.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${Y(O.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${Y(O.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${U({id:"el-fx-currency",options:V1,value:H,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${Y(O.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${Y(O.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${Y(O.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${Y(O.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${Y(O.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${Y(O.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${Y(O.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${U({id:"el-account",options:I,value:n,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${U({id:"el-channel",options:n1,value:V,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${Y(O.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${Y(O.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${Y(O.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${Y(O.recipient??"")}" />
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
    `}function iI(O,I,u){let n=kI.has(I.type)&&Boolean(I.orderId);w({title:n?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:n?`Removes "${I.description}" (${S(I.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${I.description}" (${S(I.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await O0(`/api/admin/ledger/${encodeURIComponent(I.id)}`),Z("Ledger entry deleted","info"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function N1(O,I,{onDeletedOrSaved:u}={}){if(!I)return;let{state:n}=O,V={...I,accounts:n.accounts||[],wallets:n.financeSummary?.accountWallets||[],type:I.type||"OP_COST",accountName:I.accountName||"__NONE__",paymentChannel:I.paymentChannel||"__NONE__",fxCurrency:I.fxCurrency||"__NONE__",occurredAtLocal:A0(I.occurredAt)},H=H1(V);b(H,(k)=>{let A=x(k,(_,X)=>{if(_==="el-set-type")V.type=X;if(_==="el-set-account")V.accountName=X;if(_==="el-set-channel")V.paymentChannel=X;if(_==="el-set-fx-currency")V.fxCurrency=X});k.querySelector("#el-set-now")?.addEventListener("click",()=>{let _=A0(new Date().toISOString()),X=k.querySelector("#el-occurred-at");if(X)X.value=_;V.occurredAtLocal=_}),k.querySelector("#el-delete")?.addEventListener("click",()=>{L(),iI(O,I,u)});let J=k.querySelector("#el-form"),N=k.querySelector("#el-submit");return J?.addEventListener("submit",async(_)=>{_.preventDefault();let X=(K)=>k.querySelector(K)?.value??"",z;try{z=k1({occurredAt:X("#el-occurred-at"),type:V.type,description:X("#el-desc"),orderId:X("#el-order-id"),accountName:V.accountName,paymentChannel:V.paymentChannel,cashIn:X("#el-cash-in"),cashOut:X("#el-cash-out"),fxCurrency:V.fxCurrency,fxIn:X("#el-fx-in"),fxOut:X("#el-fx-out"),minecoinsIn:X("#el-mc-in"),minecoinsOut:X("#el-mc-out"),tokensIn:X("#el-tok-in"),tokensOut:X("#el-tok-out"),capitalCostIdr:X("#el-cap-cost"),buyer:X("#el-buyer"),recipient:X("#el-recipient"),itemName:X("#el-item")})}catch(K){Z(K?.message||"Invalid input","error");return}if(N)N.disabled=!0;try{if(await d(`/api/admin/ledger/${encodeURIComponent(I.id)}`,z),L(),Z("Ledger entry updated","success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(K){if(Z(K?.message||"Failed updating ledger entry","error"),N)N.disabled=!1}}),A})}function z1({tab:O="sync",channels:I={},fromChannel:u="QRIS",toChannel:n="BANK"}={}){let V={BANK:Math.round(Number(I?.BANK)||0),QRIS:Math.round(Number(I?.QRIS)||0)},H=V.BANK+V.QRIS,k=O==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${U({id:"bs-from",options:K0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${U({id:"bs-to",options:K0,value:n,action:"bs-set-to"})}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${V[u]>0?V[u]:""}" placeholder="e.g. 250000" required />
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
                  ${HI.map((A)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${Y(A.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${h(V[A.key])} &middot; ${Y(A.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${Y(A.key)}"
                            data-bs-channel="${Y(A.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${V[A.key]}"
                            aria-label="${Y(A.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${h(H)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${h(H)}</strong></span>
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
        ${k}
      </div>
    `}function zI(O,I="sync"){let u=O.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},n={tab:I==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},V=()=>{let H=z1({tab:n.tab,channels:u,fromChannel:n.fromChannel,toChannel:n.toChannel});b(H,(k)=>{let A=x(k,(X,z)=>{if(X==="bs-set-from")n.fromChannel=z;if(X==="bs-set-to")n.toChannel=z});k.querySelectorAll("[data-bs-tab]").forEach((X)=>{X.addEventListener("click",()=>{n.tab=X.getAttribute("data-bs-tab")||"sync",V()})}),k.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{L(),Q0(O,"BANK_ADJUST")});let J=()=>{let X=0;k.querySelectorAll("[data-bs-channel]").forEach((K)=>{X+=Math.max(0,Math.round(Number(K.value)||0))});let z=k.querySelector("#bs-new-total");if(z)z.textContent=h(X)};return k.querySelectorAll("[data-bs-channel]").forEach((X)=>{X.addEventListener("input",J)}),k.querySelector("#bs-sync-form")?.addEventListener("submit",async(X)=>{X.preventDefault();let z={};k.querySelectorAll("[data-bs-channel]").forEach((W)=>{z[W.getAttribute("data-bs-channel")]=W.value});let K=k.querySelector("#bs-sync-note")?.value||"",E=o2(u,z,K);if(E.length===0){Z("All balances already match","info"),L();return}let $=k.querySelector("#bs-sync-submit");if($)$.disabled=!0;try{for(let W of E)await G("/api/admin/ledger",W);if(L(),Z(`Synced ${E.length} channel balance(s)`,"success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0})}catch(W){if(Z(W?.message||"Failed syncing balances","error"),$)$.disabled=!1}}),k.querySelector("#bs-transfer-form")?.addEventListener("submit",async(X)=>{X.preventDefault();let z=k.querySelector("#bs-transfer-amount")?.value,K=k.querySelector("#bs-transfer-note")?.value||"",E;try{E=l2(z,n.fromChannel,n.toChannel,K)}catch(W){Z(W?.message||"Invalid transfer input","error");return}let $=k.querySelector("#bs-transfer-submit");if($)$.disabled=!0;try{for(let W of E)await G("/api/admin/ledger",W);if(L(),Z(`Recorded ${h(Number(z))} transfer`,"success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0})}catch(W){if(Z(W?.message||"Failed recording transfer","error"),$)$.disabled=!1}}),A})};V()}async function AI(O,I={}){let{state:u}=O,n=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")n.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")n.set("type",u.ledgerTypeFilter);if(n.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())n.set("search",u.ledgerSearch.trim());n.set("page",String(u.ledgerPage||1)),n.set("limit","25");let V=await y(`/api/admin/ledger?${n.toString()}`,I);if(u.ledgerEntries=Array.isArray(V.entries)?V.entries:[],u.ledgerPagination=V.pagination||{page:1,limit:25,total:0,totalPages:1},V.rates)u.ledgerRates=V.rates;return V}function A1(O,{readOnly:I=!1}={}){if(!O||O.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return O.map((u)=>{let n=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),V=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,H=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),k=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),A=u.fxCurrency==="TRY"&&V!==0,J=u.fxCurrency==="BRL"&&V!==0,N=a2[u.type]||{label:u.type,cls:"badge-muted"},_=!I&&kI.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${N.cls}">${Y(N.label)}</span>
                    ${_?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${Y(u.orderId)}</strong>`:""}
                    ${A?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${J?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${Y(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${Y(S(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${Y(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${n>0?"var(--success)":n<0?"var(--danger)":"var(--text-muted)"};">
                  ${Y(OI(n,h))}
                </td>
                <td class="num-right mono" style="color:${J?"var(--success)":"var(--text-muted)"};">
                  ${V===0?"-":`${V>0?"+":"-"}${Y(C(Math.abs(V)))} ${Y(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${H>0?"var(--accent-text)":H<0?"var(--warning)":"var(--text-muted)"};">
                  ${Y(OI(H,C))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${k>0?"var(--success)":k<0?"var(--danger)":"var(--text-muted)"};">
                  ${Y(OI(k,C))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${Y(u.accountName||"-")}</div>
                  ${u.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${Y(u.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${I?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${Y(u.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${Y(u.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function gI(O,I){let u=(I.ledgerSearch||"").trim().toLowerCase(),n=I.ledgerTypeFilter||"ALL",V=n==="ALL"?null:new Set(n.split(",")),H=O.filter((X)=>{if(V&&!V.has(X.type))return!1;if(u){if(![X.description,X.orderId,X.accountName,X.recipient,X.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),k=25,A=H.length,J=Math.max(1,Math.ceil(A/25)),N=Math.min(J,Math.max(1,Number(I.ledgerPage)||1)),_=(N-1)*25;return{entries:H.slice(_,_+25),pagination:{page:N,limit:25,total:A,totalPages:J}}}function cI(O){let{state:I}=O,u=v0(I.accounts||[],I.financeSummary?.accountWallets||[],"filter"),n=I.ledgerRates||I.financeSummary?.weightedRates,V=I.ledgerEntries||[],H=W0(V,n),k=R0(I.financeSummary,I.accounts,V),A=I.ledgerMethodTab||"BRAZIL",J=wI(I.orders||[]),N=[{value:"BRAZIL",label:`Brazil Method (Live · ${C(I.ledgerPagination?.total??V.length)})`},{value:"WINDOWS",label:`Windows Bundle (${C(J.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${C(II.length)})`}],_=V,X=I.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},z=A==="WINDOWS"||A==="TURKEY";if(A==="WINDOWS"){let K=gI(J,I);_=K.entries,X=K.pagination}else if(A==="TURKEY"){let K=gI(II,I);_=K.entries,X=K.pagination}return`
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
              ${f.refresh}<span>${I.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${f.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${C(k.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${h(k.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${Y(Number(k.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${h(k.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${C(k.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${h(k.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${C(k.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${h(k.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${C(k.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${H?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${h(H.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${Y(Number(H.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${Y(Number(H.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${P({options:N,value:A,action:"ledger-method-tab"})}
          </div>

          ${A==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:A==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${U({id:"ledger-account",options:u,value:I.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${B({id:"switch-try-history",checked:Boolean(I.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${P({options:r2,value:I.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${Y(I.ledgerSearch||"")}"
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
                ${A1(_,{readOnly:z})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${X.page} of ${X.totalPages} &middot; ${C(X.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${X.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${X.page>=X.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function dI(O,I){let u=O.querySelector("#ledger-view-root");if(!u)return()=>{};let n=null,V=async()=>{let A=typeof document!=="undefined"?document.activeElement:null,J=A?.id==="ledger-search-input",N=J?A.selectionStart:null,_=J?A.selectionEnd:null;I.state.ledgerLoading=!0;try{await AI(I)}catch(X){Z(X?.message||"Failed loading ledger","error")}finally{if(I.state.ledgerLoading=!1,I.render(),J){let X=O.querySelector("#ledger-search-input");if(X){if(X.focus(),N!==null&&_!==null)X.setSelectionRange(N,_)}}}},H=x(u,(A,J)=>{if(A==="set-ledger-account")I.state.ledgerAccountFilter=J,I.state.ledgerPage=1,V()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{Q0(I,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{zI(I,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{w({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let A of xI)await G("/api/admin/ledger",A);if(Z("Logged Dec 12 Brazil batch (5 entries)","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else await V()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{V()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{I.state.ledgerShowTryHistory=!I.state.ledgerShowTryHistory,I.state.ledgerPage=1,V()}),v(u,"ledger-method-tab",(A)=>{I.state.ledgerMethodTab=A||"BRAZIL",I.state.ledgerPage=1,I.render()}),v(u,"ledger-type",(A)=>{if(I.state.ledgerTypeFilter=A,I.state.ledgerPage=1,(I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")V();else I.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(A)=>{if(I.state.ledgerSearch=A.target.value,I.state.ledgerPage=1,(I.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let J=A.target.selectionStart,N=A.target.selectionEnd;I.render();let _=O.querySelector("#ledger-search-input");if(_){if(_.focus(),J!==null&&N!==null)_.setSelectionRange(J,N)}return}clearTimeout(n),n=setTimeout(()=>{V()},280)}),u.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((I.state.ledgerPage||1)>1)if(I.state.ledgerPage-=1,(I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")V();else I.render()}),u.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let J=I.state.ledgerPagination?.totalPages||1;if((I.state.ledgerPage||1)<J)I.state.ledgerPage=(I.state.ledgerPage||1)+1,V()}else I.state.ledgerPage=(I.state.ledgerPage||1)+1,I.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((A)=>{A.addEventListener("click",()=>{let J=A.getAttribute("data-ledger-edit"),N=(I.state.ledgerEntries||[]).find((_)=>_.id===J);if(!N)return;N1(I,N,{onDeletedOrSaved:V})})}),u.querySelectorAll("[data-ledger-del]").forEach((A)=>{A.addEventListener("click",()=>{let J=A.getAttribute("data-ledger-del"),N=(I.state.ledgerEntries||[]).find((_)=>_.id===J);if(!N)return;iI(I,N,V)})}),()=>{clearTimeout(n),H()}}function J0(O){return RI(O?.financeSummary||null,O?.orders||[],O?.financeRange||"all",{brazilEraOnly:Boolean(O?.brazilEraOnly),ledgerEntries:O?.ledgerEntries||[]})}var Y1=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],E1=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],K1=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function J1(O="all"){return{range:O,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function oI(O){if(O>=1e6)return`${(O/1e6).toFixed(1)}M`;if(O>=1000)return`${Math.round(O/1000)}k`;return String(Math.round(O))}function X1(O,I){if(!O||O.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(I!==null&&I!==void 0&&O[I])return{...O[I],idx:I};let u=0;for(let n=1;n<O.length;n++)if((O[n].revenue||0)>=(O[u].revenue||0))u=n;return{...O[u],idx:u}}function lI(O){let I=Number(O.revenue)||0,u=Number(O.netProfit)||0,n=I>0?Math.round(u/I*100):0;return`
      <span><strong>${Y(O.label)}</strong> &middot; ${C(O.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${h(I)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${h(u)}</strong> (${n}%)</span>
      </span>
    `}function _1(O,I){let u=Array.isArray(O)&&O.length>0?O:[{label:"-",revenue:0,netProfit:0,sales:0}],n=Math.max(1e5,...u.map((E)=>Math.max(0,Number(E.revenue)||0))),V=u.length>14?30:48,H=Math.max(520,62+u.length*V),k=198,A=48,J=30,N=152,_=(H-48-12)/u.length,X=Math.max(6,Math.min(15,Math.floor(_*0.34))),z=Math.max(24,Math.floor(_*0.92)),K=X1(u,I);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${H} 198" style="width:100%;min-width:${Math.min(H,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${H-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${H-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${H-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${Y(oI(n))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${Y(oI(n/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((E,$)=>{let W=48+_*$+_/2,Q=Math.max(0,Number(E.revenue)||0),q=Number(E.netProfit)||0,T=Q>0?Math.max(6,Math.round(Q/n*152)):3,i=q>0?Math.max(6,Math.round(q/n*152)):3,m=K.idx===$&&I!==null&&I!==void 0,_I=q<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${$}" style="cursor:pointer;">
                        <rect data-chart-bg="${$}" x="${W-z/2}" y="10" width="${z}" height="162" rx="8" fill="${m?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${W-X-1.5}" y="${166-T}" width="${X}" height="${T}" rx="3" fill="var(--accent)" opacity="${Q>0?0.92:0.24}"/>
                        <rect x="${W+1.5}" y="${166-i}" width="${X}" height="${i}" rx="3" fill="${_I}" opacity="${q!==0?0.92:0.24}"/>
                        <text x="${W}" y="190" text-anchor="middle" fill="${m?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${Y(E.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${lI(K)}
        </div>
      </div>
    `}async function h0(O,I={}){let{state:u}=O,n=u.financeRange||"all",V=await y(`/api/admin/finance/summary?range=${encodeURIComponent(n)}`,I);if(V.summary){u.financeSummary=V.summary,u.ledgerRates=V.summary.weightedRates||u.ledgerRates;let H=V.summary.monthlyMatrix||[];if(H.length>0&&(!u.priveMonth||!H.some((k)=>k.month===u.priveMonth)))u.priveMonth=H[0].month}return V}async function G0(O,I={}){let{state:u}=O,n=new URLSearchParams;if(n.set("range",u.financeRange||"all"),n.set("category",u.txCategoryFilter||"ALL"),n.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())n.set("search",u.txSearch.trim());n.set("page",String(u.txPage||1)),n.set("limit","25");let V=await y(`/api/admin/finance/transactions?${n.toString()}`,I);return u.txItems=Array.isArray(V.items)?V.items:[],u.txPagination=V.pagination||{page:1,limit:25,total:0,totalPages:1},V}function YI(O){let{state:I}=O,u=I.financeRange||"all",n=Boolean(I.brazilEraOnly),V=J0(I),H=V?.performance||J1(u),k=V?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${n?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${n?"Brazil Method Only (Dec 12+) · Show All":"All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${Y(H.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${Y1.map((A)=>{let J=u===A.key;return`<button type="button" data-set-range="${A.key}" aria-pressed="${J?"true":"false"}" class="btn btn-sm btn-pill ${J?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${A.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${h(H.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${h(H.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${h(H.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${H.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${h(H.netProfit)} <span style="font-size:12px;">(${H.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${C(H.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${h(H.aov)})</span>
            </div>
          </div>
        </div>

        ${_1(k,I.activeChartIdx)}
      </div>
    `}function EI(O,I,u){O.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{I.state.brazilEraOnly=!I.state.brazilEraOnly,I.state.activeChartIdx=null,I.render()}),O.querySelectorAll("[data-set-range]").forEach((V)=>{V.addEventListener("click",async()=>{let H=V.getAttribute("data-set-range");if(!H||H===I.state.financeRange)return;I.state.financeRange=H,I.state.activeChartIdx=null,I.state.txPage=1,I.state.financeLoading=!0;try{let k=[h0(I)];if(typeof u==="function")k.push(u());await Promise.all(k)}catch(k){Z(k?.message||"Failed loading range data","error")}finally{I.state.financeLoading=!1,I.render()}})});let n=(V)=>{let H=J0(I.state)?.chartBuckets||[];if(!H[V])return;I.state.activeChartIdx=V;let k=O.querySelector("#chart-readout-bar");if(k)k.innerHTML=lI({...H[V],idx:V});O.querySelectorAll("[data-chart-bg]").forEach((A)=>{let J=Number(A.getAttribute("data-chart-bg"));A.setAttribute("fill",J===V?"var(--accent-soft)":"transparent")})};O.querySelectorAll("[data-chart-idx]").forEach((V)=>{let H=Number(V.getAttribute("data-chart-idx"));V.addEventListener("click",()=>n(H)),V.addEventListener("mouseenter",()=>n(H))})}function $1(O){let I=O?.eraBreakdown?.eras||[{...c.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...c.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...c.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[I[2],I[1],I[0]].filter(Boolean),n=O?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(n?.salesCount>0)&&n?`<span class="badge badge-success mono">All Time: ${C(n.salesCount)} orders &middot; ${h(n.grossRevenue)} &middot; ${n.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((H)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${H.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${H.badgeCls}">${Y(H.shortLabel)}</span>
                        <span class="badge ${H.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${H.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Y(H.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${Y(H.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${C(H.salesCount)} &middot; ${C(H.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${h(H.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${h(H.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${H.grossProfit>=0?"var(--success)":"var(--danger)"};">${h(H.grossProfit)} (${H.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${n0.rowsCount} rows &middot; ${n0.startDate} to ${n0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${h(n0.closingCashIdr)}</strong> &middot;
            Prive ${h(n0.priveIdr)} &middot;
            OP ${h(n0.opCostIdr)} &middot;
            Cashback ${h(n0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function Z1(O){let I=O?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(O?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${I.roi}%`:"INFINITE",sub:u>0?`On ${h(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${I.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${I.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:h(I.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${I.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${I.netMargin}%`,sub:"After OP & promo",color:I.netMargin>=0?"var(--success)":"var(--danger)"}].map((V)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${Y(V.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${V.color};margin-top:3px;">${Y(V.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${Y(V.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function W1(O){let I=(O?.categories||[]).filter((n)=>n.code==="HIVE"||n.code==="COIN");return`
      <div class="grid-2">
        ${(I.length>0?I:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((n)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${n.code==="HIVE"?"badge-accent":"badge-success"}">${Y(n.code)}</span>
                        <strong style="font-size:14px;">${Y(n.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${C(n.salesCount)} sales &middot; ${n.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${h(n.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${h(n.capitalCost)}</span>
                      <strong style="color:var(--success);">+${h(n.grossProfit)} (${n.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function j1(O){let I=O?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${h(I.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${C(I.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${h(I.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${C(I.tokenWriteOffTokens)} tok (${I.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${h(O?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!I.items||I.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${I.items.map((u)=>`
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${u.type==="OP_COST"?"badge-danger":"badge-warning"}">${u.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${Y(u.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${Y(S(u.occurredAt))}
                                    ${u.accountName?` &middot; ${Y(u.accountName)}`:""}
                                    ${u.recipient?` &middot; &rarr; ${Y(u.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${h(u.costIdr)}</strong>
                                  ${u.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${C(u.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Q1(O,I){let u=O.txItems||[],n=O.txPagination||{page:1,limit:25,total:0,totalPages:1},V=I?.weightedRates,H=V&&!I0(V)?Number(V.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${P({options:E1,value:O.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${U({id:"tx-method",options:K1,value:O.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${Y(O.txSearch||"")}"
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((k)=>{let J=k.category==="HIVE"?u0({id:k.orderId,createdAt:k.occurredAt,tokenCost:k.tokenCost,totalNominal:k.grossRevenue},H):null,N=J?J.cogsIdr:k.capitalCostIdr,_=J?J.profitIdr:k.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${Y(k.orderId)}</strong>
                                        <span class="badge ${k.category==="HIVE"?"badge-accent":"badge-success"}">${Y(k.category)}</span>
                                        ${J?`<span class="badge ${J.era.badgeCls}">${Y(J.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${Y(S(k.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${Y(k.buyer)}</strong>
                                      ${k.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${Y(k.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${Y(k.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${k.accountName?Y(k.accountName):"-"}
                                        ${k.tokenCost>0?` &middot; ${C(k.tokenCost)} tok`:""}
                                        ${k.minecoinsOut>0?` &middot; ${C(k.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${Y(k.paymentChannel)}</td>
                                    <td class="num-right mono">${h(k.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${h(N)}</td>
                                    <td class="num-right mono" style="color:${_>=0?"var(--success)":"var(--danger)"};font-weight:800;">${h(_)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${n.page} of ${n.totalPages} &middot; ${C(n.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${n.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${n.page>=n.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function sI(O){let{state:I}=O,u=J0(I);return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Finance &amp; Analytics</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">HIVE orders auto-sync by procurement method &middot; manual sales are COIN only</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${f.refresh}<span>${I.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${f.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${YI(O)}
        ${$1(u)}
        ${Z1(u)}
        ${W1(u)}
        ${j1(u)}
        ${Q1(I,u)}
      </div>
    `}function rI(O,I){let u=O.querySelector("#finance-view-root");if(!u)return()=>{};let n=null,V=async()=>{let k=typeof document!=="undefined"?document.activeElement:null,A=k?.id==="tx-search-input",J=A?k.selectionStart:null,N=A?k.selectionEnd:null;I.state.txLoading=!0;try{await G0(I)}catch(_){Z(_?.message||"Failed loading transactions","error")}finally{if(I.state.txLoading=!1,I.render(),A){let _=O.querySelector("#tx-search-input");if(_){if(_.focus(),J!==null&&N!==null)_.setSelectionRange(J,N)}}}};EI(u,I,()=>G0(I));let H=x(u,(k,A)=>{if(k==="set-tx-method")I.state.txMethodFilter=A,I.state.txPage=1,V()});return v(u,"tx-category",(k)=>{I.state.txCategoryFilter=k,I.state.txPage=1,V()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{I.state.financeLoading=!0;try{await Promise.all([h0(I),G0(I)]),Z("Finance synced","success")}catch(k){Z(k?.message||"Failed syncing finance","error")}finally{I.state.financeLoading=!1,I.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((k)=>{k.addEventListener("click",()=>{Q0(I,k.getAttribute("data-open-quicklog"))})}),u.querySelector("#tx-search-input")?.addEventListener("input",(k)=>{I.state.txSearch=k.target.value,I.state.txPage=1,clearTimeout(n),n=setTimeout(()=>{V()},280)}),u.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((I.state.txPage||1)>1)I.state.txPage-=1,V()}),u.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let k=I.state.txPagination?.totalPages||1;if((I.state.txPage||1)<k)I.state.txPage=(I.state.txPage||1)+1,V()}),()=>{clearTimeout(n),H()}}var V0=50;function h1(O,I=[]){if(!O||!Array.isArray(I))return!1;return I.some((u)=>u?.type==="PRIVE"&&(u.orderId===O||String(u.description||"").includes(O)))}function aI(O,I,u){let n=String(I||"").trim();if(!n)return u;if(!O||n.includes(O))return n;return`${n} (${O})`}var C1=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function C0(O){if(!O)return!1;return O.status==="REFUND_REQUESTED"||Boolean(O.refundRequestedAt)&&O.status!=="REFUNDED"&&O.status!=="SUCCESS"}function eI(O){if(!O)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(O.status)||C0(O)}function U0(O=[]){return O.filter(eI).length}var tI={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function I2(O){let I=[Z0(O.status)];if(C0(O)&&O.status!=="REFUND_REQUESTED")I.push('<span class="badge badge-danger">REFUND REQ</span>');return I.join("")}function q1(O){let I=O.orderFilter||"ALL",u=(O.orderSearch||"").trim().toLowerCase(),n=O.orderSort||"NEEDS_FIRST";return[...O.orders.filter((H)=>{if(I==="NEEDS_ACTION"){if(!eI(H))return!1}else if(I==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(H.status))return!1}else if(I==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(H.status))return!1}else if(I==="REFUND_REQUESTED"){if(!C0(H))return!1}else if(I!=="ALL"&&H.status!==I)return!1;if(u){if(![H.id,H.gamertag,H.itemName,H.platformUserId,H.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((H,k)=>{let A=new Date(H.createdAt||0).getTime()||0,J=new Date(k.createdAt||0).getTime()||0;if(n==="HIGHEST")return(Number(k.totalNominal)||0)-(Number(H.totalNominal)||0)||J-A;if(n==="NEEDS_FIRST"){let N=C0(H)&&H.status!=="REFUND_REQUESTED"?2:tI[H.status]||9,_=C0(k)&&k.status!=="REFUND_REQUESTED"?2:tI[k.status]||9;return N-_||J-A}return J-A})}function G1(O,I={}){let u=[],n=O.status,V=h1(O.id,I.ledgerEntries);if(n==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${Y(O.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${Y(O.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${Y(O.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))u.push(`<button type="button" data-order-act="retry" data-order-id="${Y(O.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${Y(O.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${Y(O.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((C0(O)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(n))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(n))u.push(`<button type="button" data-order-act="refund" data-order-id="${Y(O.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))u.push(`<button type="button" data-order-act="cancel" data-order-id="${Y(O.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(n==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),V)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(O.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${Y(O.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function O2(O){let I=O?.ledgerEntries||[],u=O?.ledgerRates||O?.financeSummary?.weightedRates;if(I.length>0)return W0(I,u).tokenRateIdr;if(!u||I0(u))return null;return Number(u.tokenRateIdr)||null}function u2(O,I){if(!O)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(I.orderActionSilent),n=u0(O,O2(I));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${Y(O.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${Y(O.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${n.era.badgeCls}">${Y(n.era.shortLabel)}</span>
          ${I2(O)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${Y(O.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${Y(O.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${Y(O.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${Y(O.uniqueCode)})</span>
          <strong class="mono">${h(O.totalNominal)}</strong>
        </div>
        ${O.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${Y(O.voucherCode)} (-${h(O.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(O.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${Y(n.sourceLabel)})</span>
          <span class="mono">${h(n.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${n.profitIdr>=0?"var(--success)":"var(--danger)"};">${h(n.profitIdr)} (${n.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${Y(S(O.createdAt))}</span>
        </div>
      </div>

      ${O.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${Y(O.failureReason)}</div>`:""}
      ${O.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${Y(S(O.refundRequestedAt))}): ${Y(O.refundRequestedReason)}</div>`:""}
      ${O.refundNote||O.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${O.refundNote?`Refund Note: ${Y(O.refundNote)}`:`Cancel Reason: ${Y(O.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${B({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${G1(O,I)}
      </div>
    `}function n2(O){let I=q1(O),u=Math.max(V0,Number(O.orderVisibleCount)||V0),n=I.slice(0,u),V=I.find((A)=>A.id===O.selectedOrderId)||n[0]||null;if(V&&O.selectedOrderId!==V.id)O.selectedOrderId=V.id;if(I.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let H=O2(O),k=Math.max(0,I.length-n.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${C(n.length)} of ${C(I.length)} matching orders</span>
            <span class="mono">Total loaded: ${C((O.orders||[]).length)}</span>
          </div>
          ${n.map((A)=>{let J=V&&V.id===A.id,N=u0(A,H);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${J?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${Y(A.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${Y(A.id)}</strong>
                            ${I2(A)}
                            <span class="badge ${N.era.badgeCls}">${Y(N.era.shortLabel)}</span>
                            <span class="badge badge-muted">${Y(A.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${Y(A.itemName)} &rarr; <span style="color:var(--accent-text);">${Y(A.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${Y(S(A.createdAt))} &middot; ${Y(A.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${h(A.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(A.tokenCost||0)} tok &middot; COGS ${h(N.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${N.profitIdr>=0?"var(--success)":"var(--danger)"};">${N.profitIdr>=0?"+":""}${h(N.profitIdr)} (${N.marginPercent}%)</div>
                        </div>
                      </div>
                      ${A.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${Y(A.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${Y(A.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${k>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,k)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${C(I.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${u2(V,O)}
        </div>
      </div>
    `}function U1(O){let I=String(O?.orderId||O?.id||"").trim(),u=I.startsWith("HIVE-");return{id:I,platform:u?"manual_excel":"whatsapp",platformUserId:O.buyer||"-",gamertag:O.recipient||O.buyer||"-",itemName:O.itemName||"Hive Gift",tokenCost:Number(O.tokenCost)||0,uniqueCode:0,totalNominal:Number(O.grossRevenue)||0,capitalCostIdr:Number(O.capitalCostIdr)||0,fulfilledAccountGamertag:O.accountName||null,status:"SUCCESS",createdAt:O.occurredAt}}async function a(O,I={}){let[u,n]=await Promise.all([y("/api/orders?limit=50",I),y("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",I).catch(()=>null)]),V=[],H=new Set;for(let k of Array.isArray(u?.orders)?u.orders:[]){if(!k?.id||H.has(k.id))continue;H.add(k.id),V.push(k)}if(n&&Array.isArray(n.items)){let k=[...n.items],A=Math.min(20,Math.max(1,Number(n.pagination?.totalPages)||1));if(A>1){let J=[];for(let _=2;_<=A;_+=1)J.push(y(`/api/admin/finance/transactions?range=all&category=HIVE&page=${_}&limit=200`,I).catch(()=>null));let N=await Promise.all(J);for(let _ of N)if(Array.isArray(_?.items))k.push(..._.items)}for(let J of k){let N=String(J?.orderId||J?.id||"").trim();if(!N||H.has(N))continue;H.add(N),V.push(U1(J))}}return O.state.orders=V,O.state.orders}function V2(O){let{state:I}=O,u=U0(I.orders),n=[{value:"ALL",label:`All (${I.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${u})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],V=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${f.refresh}<span>${I.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${P({options:n,value:I.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${Y(I.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${U({id:"order-sort",options:V,value:I.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${n2(I)}
        </div>
      </div>
    `}function T1(O,I){let u=Boolean(I.state.orderActionSilent),n=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${Y(O.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${Y(O.itemName)}</strong> &middot; Current: <strong class="mono">${Y(O.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${Y(O.gamertag)}"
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
          ${B({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;b(n,(V)=>{let H=V.querySelector("#edit-gamertag-input");H?.focus(),H?.select();let k=V.querySelector("#switch-fixtag-silent");k?.addEventListener("click",()=>{u=!u,k.setAttribute("aria-checked",u?"true":"false")});let A=V.querySelector("#edit-gamertag-form"),J=V.querySelector("#btn-save-gamertag");A?.addEventListener("submit",async(N)=>{N.preventDefault();let _=(H?.value||"").trim();if(!C1.test(_)){Z("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}J.disabled=!0;try{await G(`/api/orders/${encodeURIComponent(O.id)}/update-gamertag`,{gamertag:_,silent:u}),L(),Z(`Updated gamertag for ${O.id} to ${_}`,"success"),await a(I),I.render()}catch(X){Z(X?.message||"Failed updating gamertag","error"),J.disabled=!1}})})}function F1(O,I){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${u2(O,I.state)}
      </div>
    `;b(u,(n)=>{n.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(V)=>{I.state.orderActionSilent=!I.state.orderActionSilent,V.currentTarget.setAttribute("aria-checked",I.state.orderActionSilent?"true":"false")}),n.querySelectorAll("[data-order-act]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-order-act"),k=V.getAttribute("data-order-id");L(),k2(k,H,I)})})})}async function k2(O,I,u){let n=u.state.orders.find((H)=>H.id===O);if(!n)return;let V=Boolean(u.state.orderActionSilent);if(I==="fixtag"){T1(n,u);return}if(I==="retry"){try{await G(`/api/orders/${encodeURIComponent(n.id)}/retry`,{silent:V}),Z(`Order ${n.id} re-enqueued for gifting`,"success"),await a(u),u.render()}catch(H){Z(H?.message||"Retry failed","error")}return}if(I==="paid"){w({title:`Mark ${n.id} Paid?`,message:`This records manual payment for ${n.itemName} (${h(n.totalNominal)}) and queues gifting to ${n.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:V,onConfirm:async({silent:H})=>{if(await G(`/api/orders/${encodeURIComponent(n.id)}/paid`,{silent:H}),Z(`Order ${n.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(I==="paid_prive"){w({title:`Mark ${n.id} Paid as Prive?`,message:`Marks ${n.id} (${h(n.totalNominal)}) as paid & queues gifting to ${n.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${n.id})`,showSilentToggle:!0,defaultSilent:V,onConfirm:async({note:H,silent:k})=>{await G(`/api/orders/${encodeURIComponent(n.id)}/paid`,{silent:k});let A=Math.max(0,Math.round(Number(n.totalNominal)||0));if(A>0)await G("/api/admin/ledger",{type:"PRIVE",description:aI(n.id,H,`Prive (Skipped Payment · ${n.id})`),accountName:null,paymentChannel:"QRIS",cashOut:A});if(Z(`Order ${n.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(I==="mark_prive"){w({title:`Mark ${n.id} as Prive?`,message:`Logs a Prive offset of ${h(n.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${n.id} · skipped payment)`,onConfirm:async({note:H})=>{let k=Math.max(0,Math.round(Number(n.totalNominal)||0));if(k>0)await G("/api/admin/ledger",{type:"PRIVE",description:aI(n.id,H,`Prive (Order ${n.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:k});if(Z(`Logged ${n.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(I==="complete"){w({title:`Complete ${n.id} Manually?`,message:`Marks ${n.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:V,onConfirm:async({silent:H})=>{await G(`/api/orders/${encodeURIComponent(n.id)}/manual-complete`,{silent:H}),Z(`Order ${n.id} marked SUCCESS`,"success"),await a(u),u.render()}});return}if(I==="refund"){w({title:`Mark ${n.id} Refunded?`,message:`Marks ${n.id} (${h(n.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:V,onConfirm:async({note:H,silent:k})=>{await G(`/api/orders/${encodeURIComponent(n.id)}/refund`,{note:H||void 0,silent:k}),Z(`Order ${n.id} marked REFUNDED`,"info"),await a(u),u.render()}});return}if(I==="cancel")w({title:`Cancel ${n.id}?`,message:`Cancels order ${n.id} (${n.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:V,onConfirm:async({note:H,silent:k})=>{await G(`/api/orders/${encodeURIComponent(n.id)}/cancel`,{reason:H||"Cancelled by admin",force:!0,silent:k}),Z(`Order ${n.id} cancelled`,"info"),await a(u),u.render()}})}function H2(O,I){let u=O.querySelector("#orders-view-root");if(!u)return()=>{};let n=u.querySelector("#orders-results"),V=()=>{if(n)n.innerHTML=n2(I.state)},H=x(u,(N,_)=>{if(N==="set-order-sort")I.state.orderSort=_,I.state.orderVisibleCount=V0,V()});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{I.state.ordersLoading=!0,I.render();try{await a(I),Z("Orders synced","success")}catch(N){Z(N?.message||"Failed loading orders","error")}finally{I.state.ordersLoading=!1,I.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((N)=>{N.addEventListener("click",()=>{I.state.orderFilter=N.getAttribute("data-pill-val"),I.state.orderVisibleCount=V0,I.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(N)=>{I.state.orderSearch=N.target.value,I.state.orderVisibleCount=V0,V()});let J=(N)=>{let _=N.target.closest("[data-orders-more]");if(_){let $=_.getAttribute("data-orders-more");if($==="ALL")I.state.orderVisibleCount=Math.max(V0,(I.state.orders||[]).length);else{let W=Math.max(V0,Number(I.state.orderVisibleCount)||V0);I.state.orderVisibleCount=W+(Number($)||50)}V();return}let X=N.target.closest("[data-inspect-order]");if(X){let $=X.getAttribute("data-inspect-order");I.state.selectedOrderId=$;let W=I.state.orders.find((Q)=>Q.id===$);if(W)F1(W,I);return}let z=N.target.closest("[data-order-act]");if(z){let $=z.getAttribute("data-order-act"),W=z.getAttribute("data-order-id");k2(W,$,I);return}let K=N.target.closest("[data-zw-switch='toggle-order-silent']");if(K){I.state.orderActionSilent=!I.state.orderActionSilent,K.setAttribute("aria-checked",I.state.orderActionSilent?"true":"false");return}let E=N.target.closest("[data-select-order]");if(E&&!N.target.closest("button"))I.state.selectedOrderId=E.getAttribute("data-select-order"),V()};return n?.addEventListener("click",J),()=>{H(),n?.removeEventListener("click",J)}}var b0=l;function k0(O){return Number(O||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function y1(O=[]){let I=(Array.isArray(O)?O:[]).slice(-12).map((A)=>Math.max(0,Number(A.revenue)||0));if(I.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let u=Math.max(1,...I),n=I.map((A,J)=>{let N=8+J/(I.length-1)*244,_=52-A/u*40;return{x:Math.round(N*10)/10,y:Math.round(_*10)/10}}),V=n.map((A,J)=>`${J===0?"M":"L"}${A.x},${A.y}`).join(" "),H=`${V} L252,58 L8,58 Z`,k=n[n.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${H}" fill="url(#zwSparkArea)"/>
        <path d="${V}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${k.x}" cy="${k.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function N2(O,I,u,n){let V=Math.max(1,Math.min(500,Math.round(Number(O)||5))),H=Math.max(1000,Math.round(Number(u)||w0.baseTokenPriceIdr)),k=n===""||n===null||n===void 0?w0.discountPercent:Number(n),A=Number.isFinite(k)?Math.max(0,Math.min(90,Math.round(k*10)/10)):w0.discountPercent,J=Math.round(H*(1-A/100)),N=Number(I)||b0.tokenRateIdr,_=V*H,X=V*J,z=Math.round(X*0.9),K=Math.round(V*N),E=X-K,$=X>0?Math.round(E/X*100):0;return{cleanQty:V,cleanBasePrice:H,cleanDiscount:A,unitSellPrice:J,effectiveRate:N,baseTotal:_,finalPrice:X,specialPrice:z,capitalCost:K,estProfit:E,estMargin:$}}function z2(O){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${h(O.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${h(O.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${O.cleanDiscount}%)</span><strong>${h(O.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${h(O.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${Y(k0(O.effectiveRate))}/tok)</span><span>${h(O.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${O.estProfit>=0?"var(--success)":"var(--danger)"};">${h(O.estProfit)} (${O.estMargin}%)</strong></div>
    `}function A2(O,I){let u=(O||[]).find((k)=>k.month===I)||(O||[])[0]||{month:"No Data",netProfit:0},n=Number(u.netProfit)||0,V=n>0?Math.round(n*0.7):0,H=n-V;return{month:u.month,net:n,prive70:V,retained30:H}}function Y2(O){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${h(O.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${h(O.retained30)}</div>
      </div>
    `}function L1(O,I){let u=I?.accountWallets||(O.accounts||[]).filter((k)=>k.status!=="RETIRED"&&k.status!=="BANNED").map((k)=>({id:k.id,gamertag:k.gamertag,status:k.status,brl:0,tryHist:0,minecoins:0,tokens:k.tokenBalance||0,costumeTokens:k.costumeTokens||0})),n=I?.weightedRates||b0,V=I?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:u.reduce((k,A)=>k+(Number(A.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},H=R0(I,O.accounts,O.ledgerEntries);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
            <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${C(H.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
          </div>
          <span class="badge badge-accent mono">Total Stock: ${h(H.totalValueIdr)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${Y(k0(H.totalBrl))}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${h(H.brlIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">${C(H.totalMinecoins)} MC</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${h(H.minecoinsIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--accent-text);margin-top:2px;">${C(H.totalTokens)} tok</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${h(H.tokensIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${C(H.totalCostumeTokens)} costume</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${C(H.activeAccountsCount)} active accounts</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${u.length===0?'<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':u.map((k)=>`
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${Y(k.gamertag)}</strong>
                                    ${Z0(k.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${k.costumeTokens>0?`${C(k.costumeTokens)} costume &middot; `:""}TRY Hist: ${C(k.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${Y(k0(k.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${C(k.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${C(k.tokens)}</div>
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
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${C(V.minecoinsCount)} &times; Rp ${Y(k0(n.minecoinRateIdr))})</span></span>
              <strong class="mono">${h(V.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${C(V.tokensCount)} &times; Rp ${Y(k0(n.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${h(V.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${Y(k0(V.brlCount))} &times; Rp ${Y(k0(n.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${h(V.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${n.tryRateIdr!==null&&n.tryRateIdr!==void 0?`Rp ${Y(k0(n.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${h(V.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function D1(O,I){let u=I?.monthlyMatrix||[],n=I?.weightedRates?.tokenRateIdr||b0.tokenRateIdr,V=N2(O.calcTokenQty,n,O.calcBaseTokenPrice,O.calcDiscountPercent),H=A2(u,O.priveMonth),k=u.length>0?u.map((A)=>({value:A.month,label:`${A.month} · Net ${h(A.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                ${u.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>':u.map((A)=>`
                                    <tr>
                                      <td style="font-family:var(--font-sans);font-weight:700;">${Y(A.month)} (${C(A.sales)})</td>
                                      <td class="num-right">${h(A.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${h(A.opCost)}</td>
                                      <td class="num-right" style="color:${A.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${h(A.netProfit)}</td>
                                      <td class="num-right"><strong>${A.marginPercent}%</strong></td>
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
              <span id="calc-rate-badge" class="badge badge-accent mono">${h(V.unitSellPrice)} / tok (-${V.cleanDiscount}%)</span>
            </div>
            <div class="grid-2" style="gap:8px;margin-bottom:10px;">
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Hive Base (Rp / 160 MC)</span>
                <input id="calc-base-price" type="number" min="1000" step="500" value="${V.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Store Discount (%)</span>
                <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${V.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
              </label>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Decrease token quantity">-</button>
              <input id="calc-token-qty" type="number" min="1" max="500" value="${V.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
              <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Increase token quantity">+</button>
            </div>
            <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
              ${z2(V)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${U({id:"prive-month",options:k,value:H.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${Y2(H)}
            </div>
          </div>
        </div>
      </div>
    `}function E2(O){let{state:I}=O,u=J0(I),n=U0(I.orders||[]),V=u?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},H=[{name:"BANK",tag:"m-Banking",amount:V.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:V.QRIS||0,color:"var(--success)"},{name:"Capital Injected",tag:"Equity",amount:u?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:u?.totalWithdrawn||0,color:"var(--warning)"}],k=Boolean(u)&&Math.round(Number(u.bankBalance)||0)===0;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${n>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${f.bell}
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
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${h(u?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${h(u?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${h(u?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${y1(u?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${h(u?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${H.map((A)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${Y(A.name)}</span>
                          <span>${Y(A.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${A.color};margin-top:3px;">${h(A.amount)}</div>
                      </div>
                    `).join("")}
          </div>

          ${k?`<div class="recessed" style="padding:10px 12px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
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
                ${f.refresh}<span>${I.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${YI(O)}
        ${L1(I,u)}
        ${D1(I,u)}
      </div>
    `}function K2(O,I){let u=O.querySelector("#home-view-root");if(!u)return()=>{};EI(u,I);let n=x(u,(J,N)=>{if(J==="set-prive-month"){I.state.priveMonth=N;let _=A2(J0(I.state)?.monthlyMatrix||[],N),X=u.querySelector("#prive-calc-results");if(X)X.innerHTML=Y2(_)}});u.querySelectorAll("[data-open-quicklog]").forEach((J)=>{J.addEventListener("click",()=>{Q0(I,J.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((J)=>{J.addEventListener("click",()=>{zI(I,J.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{I.state.financeLoading=!0;try{await h0(I),Z("Vault summary synced","success")}catch(J){Z(J?.message||"Failed syncing vault summary","error")}finally{I.state.financeLoading=!1,I.render()}});let V=(J,N,_)=>{let X=J0(I.state)?.weightedRates?.tokenRateIdr||b0.tokenRateIdr,z=N2(J??I.state.calcTokenQty,X,N??I.state.calcBaseTokenPrice,_??I.state.calcDiscountPercent);I.state.calcTokenQty=z.cleanQty,I.state.calcBaseTokenPrice=z.cleanBasePrice,I.state.calcDiscountPercent=z.cleanDiscount;let K=u.querySelector("#calc-token-qty");if(K&&Number(K.value)!==z.cleanQty)K.value=String(z.cleanQty);let E=u.querySelector("#calc-rate-badge");if(E)E.textContent=`${h(z.unitSellPrice)} / tok (-${z.cleanDiscount}%)`;let $=u.querySelector("#price-calc-results");if($)$.innerHTML=z2(z)};u.querySelectorAll("[data-qty-step]").forEach((J)=>{J.addEventListener("click",()=>{let N=Number(J.getAttribute("data-qty-step"))||0;V((Number(I.state.calcTokenQty)||5)+N)})});let H=u.querySelector("#calc-token-qty");return H?.addEventListener("input",(J)=>{let N=Number(J.target.value);if(!Number.isFinite(N)||N<1)return;V(N)}),H?.addEventListener("blur",()=>{V(I.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",(J)=>{let N=Number(J.target.value);if(!Number.isFinite(N)||N<1000)return;V(I.state.calcTokenQty,N,I.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",(J)=>{let N=Number(J.target.value);if(!Number.isFinite(N)||N<0||N>90)return;V(I.state.calcTokenQty,I.state.calcBaseTokenPrice,N)}),()=>{n()}}var J2=5242880,f1=new Set(["image/jpeg","image/png","image/webp"]),KI="https://zwush.store",X2=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],M1=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function Q2(O){return String(O||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function T0(O={},I=KI){let u=String(I||KI).trim().replace(/\/+$/,"")||KI,n=String(O?.targetMode||"ITEM").toUpperCase(),V=new URLSearchParams;if(n==="ITEM"){let A=String(O?.itemName||"").trim();if(A)V.set("item",A)}else if(n==="BANNER"){let A=String(O?.bannerId||"1").trim()||"1";V.set("banner",A)}else if(n==="CATEGORY"){let A=String(O?.category||"").trim(),J=String(O?.searchQuery||"").trim(),N=String(O?.sort||"").trim();if(A&&A!=="all")V.set("category",A);if(J)V.set("q",J);if(N)V.set("sort",N)}let H=Q2(O?.voucherCode);if(H)V.set("voucher",H);if(O?.openCheckout&&n==="ITEM")V.set("checkout","1");let k=V.toString();return k?`${u}/?${k}`:`${u}/`}function h2(O={}){let I=Array.isArray(O.catalogItems)?O.catalogItems:[],u=Array.isArray(O.banners)?O.banners:[],n=u.find((V)=>V?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:I[0]?.name||"",itemSearch:"",bannerId:n?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function t(O){let I=h2(O);if(!O.linkGen||typeof O.linkGen!=="object")O.linkGen=I;let u=O.linkGen;if(!u.itemName&&!u._itemEdited&&I.itemName)u.itemName=I.itemName;if(!u.bannerId&&I.bannerId)u.bannerId=I.bannerId;return u}async function _2(O,I="Copied to clipboard"){try{await navigator.clipboard.writeText(O),Z(I,"success")}catch{Z("Copy failed; select URL manually","warning")}}function B1(O){let I="=".repeat((4-O.length%4)%4),u=(O+I).replace(/-/g,"+").replace(/_/g,"/"),n=window.atob(u),V=new Uint8Array(n.length);for(let H=0;H<n.length;++H)V[H]=n.charCodeAt(H);return V}function $2(O){if(!O)return"";let I=new Uint8Array(O),u="";for(let n=0;n<I.byteLength;n++)u+=String.fromCharCode(I[n]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function P1(O){return new Promise((I,u)=>{let n=new FileReader;n.onload=()=>{let V=String(n.result||""),H=V.indexOf(","),k=H>=0?V.slice(H+1):V;I({imageBase64:k,imageMimetype:O.type,previewUrl:V})},n.onerror=()=>u(new Error("Failed reading image file")),n.readAsDataURL(O)})}async function JI(O,I={}){if(!O)throw new Error("No file selected");if(!f1.has(O.type))throw new Error("Image must be JPEG, PNG, or WebP");if(O.size>J2)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(I.maxDimension)||1280),n=Number(I.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let V="";try{V=URL.createObjectURL(O);let H=await new Promise((J,N)=>{let _=new Image;_.onload=()=>J(_),_.onerror=()=>N(new Error("Image decode failed")),_.src=V}),k=H.naturalWidth||H.width||0,A=H.naturalHeight||H.height||0;if(k>0&&A>0){let J=Math.min(1,u/Math.max(k,A)),N=Math.max(1,Math.round(k*J)),_=Math.max(1,Math.round(A*J)),X=J<1,z=document.createElement("canvas");z.width=N,z.height=_;let K=z.getContext("2d");if(K){K.imageSmoothingEnabled=!0,K.imageSmoothingQuality="high",K.drawImage(H,0,0,N,_);let E=z.toDataURL("image/webp",n);if(E.startsWith("data:image/webp;base64,")){let $=E.slice(23),W=Math.floor($.length*3/4);if((X||W<O.size*0.95)&&W<=J2)return{imageBase64:$,imageMimetype:"image/webp",previewUrl:E}}}}}catch{}finally{if(V)URL.revokeObjectURL(V)}}return P1(O)}function S1(){if(typeof navigator==="undefined")return"Admin Browser";let O=navigator.userAgent||"";if(/Android/i.test(O))return"Android PWA";if(/iPhone|iPad/i.test(O))return"iOS Device";if(/Linux/i.test(O))return"Linux Desktop";if(/Windows/i.test(O))return"Windows Desktop";if(/Mac/i.test(O))return"Mac Desktop";return"Admin Browser"}async function x1(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let O=await navigator.serviceWorker.getRegistration();if(!O)return null;let I=await O.pushManager.getSubscription();return I?I.endpoint:null}catch{return null}}async function M(O){let[I,u,n,V,H,k,A,J,N,_,X,z,K]=await Promise.allSettled([y("/api/accounts?includeArchived=true"),y("/api/admin/maintenance"),y("/api/vouchers/status"),y("/api/vouchers"),y("/api/banners/admin"),y("/api/catalog"),y("/api/admin/push/vapid-public-key"),y("/api/admin/push/subscriptions"),x1(),y("/api/admin/theme"),y("/api/admin/catalog/minecoins"),y("/api/admin/catalog/hive"),y("/api/admin/hive-sale")]),{state:E}=O;if(I.status==="fulfilled")E.accounts=Array.isArray(I.value.accounts)?I.value.accounts:[],E.accountsSummary={totalTokens:Number(I.value.totalTokens)||0,totalCostumeTokens:Number(I.value.totalCostumeTokens)||0,archivedCount:Number(I.value.archivedCount)||0};if(u.status==="fulfilled")E.maintenance=u.value.maintenance||{active:!1,reason:null};if(n.status==="fulfilled")E.globalDiscount=Number(n.value.discountPercent)||0;if(V.status==="fulfilled")E.vouchers=Array.isArray(V.value.vouchers)?V.value.vouchers:[];if(H.status==="fulfilled")E.banners=Array.isArray(H.value.banners)?H.value.banners:[];if(k.status==="fulfilled")E.catalogItems=Array.isArray(k.value.items)?k.value.items:[];if(A.status==="fulfilled")E.vapid={publicKey:A.value.publicKey||"",configured:Boolean(A.value.configured)};if(J.status==="fulfilled")E.pushSubscriptions=Array.isArray(J.value.subscriptions)?J.value.subscriptions:[];if(N.status==="fulfilled")E.localPushEndpoint=N.value;if(_.status==="fulfilled")E.storefrontTheme=_.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(X.status==="fulfilled")E.minecoinProducts=Array.isArray(X.value.products)?X.value.products:[],E.minecoinsError=null;else E.minecoinsError=X.reason?.message||"Failed loading Minecoins catalog";if(z.status==="fulfilled")E.adminHiveItems=Array.isArray(z.value.items)?z.value.items:[],E.adminHiveSummary=z.value.summary||null,E.adminHiveError=null;else E.adminHiveError=z.reason?.message||"Failed loading Hive catalog";if(K.status==="fulfilled"&&K.value?.hiveSale)E.hiveEventSale=K.value.hiveSale}function w1(O){let I=Boolean(O.showArchivedAccounts),u=O.accounts.filter((H)=>I?!0:H.status!=="RETIRED"&&H.status!=="BANNED"),n=O.accountsSummary?.totalTokens??0,V=O.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${C(n)} tok</strong>
              &middot; ${V} archived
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
          ${B({id:"switch-show-archived",checked:I,label:"Show Archived Accounts"})}
        </div>

        ${u.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${u.map((H)=>{let k=H.status==="RETIRED"||H.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${k?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${Y(H.gamertag)}</strong>
                                      ${Z0(H.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${Y(S0(H.lastSyncedAt))}
                                      ${H.costumeTokens>0?` &middot; ${C(H.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${H.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${Y(H.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${C(H.tokenBalance)} tok</strong>
                                </div>
                                ${!k?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${Y(H.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${Y(H.id)}" class="btn btn-sm btn-secondary">${H.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${Y(H.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${Y(H.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${Y(S(H.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function R1(O){let I=O.maintenance||{active:!1,reason:null},n=[0,5,10,15,20,25,30].map((V)=>({value:String(V),label:`${V}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${I.active?`Active (${Y(I.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${B({id:"switch-maintenance",checked:Boolean(I.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${Y(I.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${I.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${Y(S(I.nextScheduledSyncAt))} (${Y(I.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(O.globalDiscount)||0}%</strong>
          </div>
          ${P({options:n,value:String(O.globalDiscount||0),action:"set-discount"})}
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
    `}function m1(O){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${O.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${O.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${O.vouchers.map((I)=>{let u=I.discountType==="PERCENT"?`${I.discountValue}%`:h(I.discountValue),n=I.maxUses?`${I.usedCount}/${I.maxUses}`:`${I.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${Y(I.code)}</strong>
                                      <span class="badge badge-accent mono">${Y(u)}</span>
                                      <span class="badge ${I.active?"badge-success":"badge-muted"}">${I.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${Y(n)}
                                      ${I.expiresAt?` &middot; Expires ${Y(S(I.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${B({checked:Boolean(I.active),label:`Toggle voucher ${I.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${Y(I.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${Y(T0({targetMode:"VOUCHER_ONLY",voucherCode:I.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${Y(I.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${Y(I.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function g1(O){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Banners</h3>
            <div style="font-size:12px;color:var(--text-muted);">${O.banners.length} promo banner(s) on storefront carousel</div>
          </div>
          <button type="button" id="btn-new-banner" class="btn btn-sm btn-primary">+ New Banner</button>
        </div>

        <!-- Banners List -->
        ${O.banners.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No carousel banners configured yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${O.banners.map((I)=>`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${I.resolvedImageUrl?`<img src="${Y(I.resolvedImageUrl)}" alt="${Y(I.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${Y(I.title)}</strong>
                                      ${I.badge?`<span class="badge badge-accent">${Y(I.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${I.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${Y(I.actionType)}${I.actionValue?`: ${Y(I.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${B({checked:Boolean(I.enabled),label:`Toggle banner ${I.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${Y(I.id)}"`})}
                                  <button type="button" data-copy-store-url="${Y(T0({targetMode:"BANNER",bannerId:I.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${Y(I.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${Y(I.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function v1(O){let I=t(O),u=X2.some((Q)=>Q.value===I.targetMode)?I.targetMode:"ITEM",n=Array.isArray(O.catalogItems)?O.catalogItems:[],V=Array.isArray(O.banners)?O.banners:[],H=Array.isArray(O.vouchers)?O.vouchers:[],k=String(I.itemSearch||"").trim().toLowerCase(),A=k?n.filter((Q)=>String(Q?.name||"").toLowerCase().includes(k)):n,J=A.length>0?A.slice(0,60).map((Q)=>({value:Q.name,label:`${Q.name} (${Q.tokenCost} tok)`})):[{value:"",label:n.length===0?"Catalog not loaded yet":"No matching catalog items"}],N=[{value:"1",label:"First Active Banner (1)"},...V.map((Q)=>({value:Q.id,label:`#${Q.sortOrder} · ${Q.title}${Q.enabled?"":" (DISABLED)"}`}))],_=new Set;for(let Q of n){let q=String(Q?.categoryId||Q?.category||"").trim().toLowerCase();if(q)_.add(q)}let X=[{value:"",label:"All Categories"},...Array.from(_).sort().map((Q)=>({value:Q,label:Q.charAt(0).toUpperCase()+Q.slice(1)}))],z=[...H].sort((Q,q)=>Number(Boolean(q?.active))-Number(Boolean(Q?.active))),K=[{value:"",label:"No voucher"},...z.map((Q)=>{let q=Q.discountType==="PERCENT"?`${Q.discountValue}%`:h(Q.discountValue);return{value:Q.code,label:`${Q.code} (${q})${Q.active?"":" · INACTIVE"}`}})],E=Q2(I.voucherCode);if(E&&!K.some((Q)=>Q.value===E))K.push({value:E,label:`${E} (Custom)`});let $=T0(I),W="";if(u==="ITEM")W=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${Y(I.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${U({id:"lg-item-select",options:J,value:I.itemName||J[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${Y(I.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")W=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${U({id:"lg-banner-select",options:N,value:I.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")W=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${U({id:"lg-category-select",options:X,value:I.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${Y(I.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${U({id:"lg-sort-select",options:M1,value:I.sort||"",action:"lg-set-sort"})}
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
          ${P({options:X2,value:u,action:"lg-mode"})}
        </div>

        ${W}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${U({id:"lg-voucher-select",options:K,value:E,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${Y(I.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${u==="ITEM"?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${B({id:"lg-switch-checkout",checked:Boolean(I.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${Y($)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${Y($)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function b1(O){let I=Y0(),u=O.vapid||{configured:!1,publicKey:""},n=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,V=Boolean(O.localPushEndpoint);return`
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
            ${B({id:"switch-store-theme",checked:I==="light",label:"Light Theme"})}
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
                ${!u.configured?"Server VAPID keys not configured":!n?"Browser PushManager unavailable":V?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${B({id:"switch-push-device",checked:V,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!n||Boolean(O.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${O.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':O.pushSubscriptions.map((H)=>{let k=O.localPushEndpoint&&H.endpoint===O.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${Y(H.deviceLabel)}</strong>
                                      ${k?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${Y(H.lastUsedAt?S0(H.lastUsedAt):S0(H.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${Y(H.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var p1=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function C2(O){let I=String(O||"AVAILABLE").toUpperCase();if(I==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(I==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(I==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function i1(O){let I=O.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(I.event||"default").toLowerCase(),n=I.fxEnabled!==!1;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${Y(u.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${p1.map((V)=>{let H=u===V.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${Y(V.value)}"
                  class="theme-option-card ${H?"is-selected":""}"
                  aria-pressed="${H?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${V.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${V.icon} ${Y(V.label)}</strong>
                    ${H?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${Y(V.desc)}</div>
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
          ${B({id:"switch-sf-theme-fx",checked:n,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function c1(O){let I=Array.isArray(O.minecoinProducts)?O.minecoinProducts:[],u=I.filter((n)=>n.active&&n.availabilityStatus==="AVAILABLE").length;return`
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
                     ${Y(O.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:I.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${I.map((n)=>{let V=n.originalPrice>n.rupiahPrice&&n.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${n.resolvedImageUrl?`<img src="${Y(n.resolvedImageUrl)}" alt="${Y(n.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${Y(n.name)}</strong>
                                        ${n.badge?`<span class="badge badge-accent">${Y(n.badge)}</span>`:""}
                                        ${C2(n.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${C(n.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${h(n.rupiahPrice)}</strong>
                                        ${V?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${h(n.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${B({checked:Boolean(n.active&&n.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${n.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${Y(n.id)}"`})}
                                    <button type="button" data-mc-edit="${Y(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${Y(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function d1(O){let I=Array.isArray(O.adminHiveItems)?O.adminHiveItems:[],u=O.adminHiveSummary||{total:I.length,active:I.filter((N)=>N.active&&N.availabilityStatus==="AVAILABLE").length,expired:I.filter((N)=>N.availabilityStatus==="EXPIRED").length,soldOut:I.filter((N)=>N.availabilityStatus==="SOLD_OUT").length,hidden:I.filter((N)=>N.availabilityStatus==="HIDDEN").length,customized:I.filter((N)=>N.hasCustomImage||N.customName||N.customCategory||N.customNote).length},n=O.hiveCatalogFilter||"ALL",V=String(O.hiveCatalogSearch||"").trim().toLowerCase(),H=Number(O.hiveCatalogLimit)||24,k=I.filter((N)=>{if(n==="AVAILABLE"&&!(N.active&&N.availabilityStatus==="AVAILABLE"))return!1;if(n==="EXPIRED"&&N.availabilityStatus!=="EXPIRED")return!1;if(n==="SOLD_OUT"&&N.availabilityStatus!=="SOLD_OUT")return!1;if(n==="HIDDEN"&&N.availabilityStatus!=="HIDDEN")return!1;if(n==="CUSTOMIZED"&&!(N.hasCustomImage||N.customName||N.customCategory||N.customNote))return!1;if(V){if(!`${N.name} ${N.displayName||""} ${N.category} ${N.effectiveCategory||""} ${N.customNote||""}`.toLowerCase().includes(V))return!1}return!0}),A=k.slice(0,H),J=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${k.length} shown</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input
            id="input-hive-catalog-search"
            type="search"
            class="field-input"
            value="${Y(O.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${P({options:J,value:n,action:"hive-cat-filter"})}
        </div>

        ${O.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${Y(O.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:A.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${A.map((N)=>{let _=Boolean(N.hasCustomImage||N.customName||N.customCategory||N.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!N.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${N.resolvedImageUrl?`<img src="${Y(N.resolvedImageUrl)}" alt="${Y(N.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${Y(N.displayName)}</strong>
                                      ${C2(N.availabilityStatus)}
                                      ${_?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${N.customName?`<span class="mono">Hive: ${Y(N.name)}</span> &middot; `:""}
                                      <span>${Y(N.effectiveCategory)}</span> &middot;
                                      <span class="mono">${C(N.tokenCost)} tok</span> &middot;
                                      <span class="mono">${h(N.rupiahPrice)}</span>
                                      ${N.soldCount>0?` &middot; ${C(N.soldCount)} sold`:""}
                                    </div>
                                    ${N.deactivatedAt&&N.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${Y(S(N.deactivatedAt))}</div>`:""}
                                    ${N.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${Y(N.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${Y(N.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                   </div>`}

        ${k.length>A.length?`<button type="button" id="btn-hive-catalog-more" class="btn btn-sm btn-secondary">
                     Show more (${k.length-A.length} remaining)
                   </button>`:""}
      </div>
    `}function q2(O){let I=Math.max(0,Math.floor(Number(O)||0)),u=Math.floor(I/86400),n=Math.floor(I%86400/3600),V=Math.floor(I%3600/60);if(u>0)return`${u}d ${n}h`;if(n>0)return`${n}h ${V}m`;return`${V}m ${I%60}s`}function G2(O){let I=String(O.level||"info").toLowerCase(),u=I==="error"?"#f87171":I==="warn"?"#fbbf24":"#94a3b8",n=I==="error"?"rgba(239,68,68,0.16)":I==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",V=I==="error"?"#fca5a5":I==="warn"?"#fcd34d":"#7dd3fc",H="";try{H=new Date(O.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{H=String(O.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${Y(H)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${n};color:${V};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${Y(I)}</span>
      <span style="color:${I==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${Y(O.message||"")}</span>
    </div>`}function o1(O){let I=Array.isArray(O.serverLogs)?O.serverLogs:[],u=O.serverLogsLevel||"all",n=(O.serverLogsQuery||"").trim().toLowerCase(),V=Boolean(O.serverLogsLive),H=O.serverLogsMeta||null,k=I.filter((J)=>{if(u!=="all"&&String(J.level||"info").toLowerCase()!==u)return!1;if(n&&!String(J.message||"").toLowerCase().includes(n))return!1;return!0}),A=[{value:"all",label:`All (${I.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${V?"badge-success":"badge-muted"}">${V?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${H?`Uptime ${Y(q2(H.uptimeSec))} · RAM ${Y(String(H.memoryMb??"-"))} MB · ${Y(String(H.totalBuffered??I.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" id="btn-logs-toggle-live" class="btn btn-sm ${V?"btn-danger":"btn-primary"}">${V?"Pause Live":"Start Live"}</button>
            <button type="button" id="btn-logs-refresh" class="btn btn-sm btn-secondary">Refresh</button>
            <button type="button" id="btn-logs-copy" class="btn btn-sm btn-secondary">Copy</button>
            <button type="button" id="btn-logs-clear" class="btn btn-sm btn-ghost">Clear</button>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${P({options:A,value:u,action:"logs-level"})}
          </div>
          <input
            id="input-logs-search"
            type="search"
            class="field-input mono"
            value="${Y(O.serverLogsQuery||"")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${O.serverLogsError?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${Y(O.serverLogsError)}</div>`:""}

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${k.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${O.serverLogsLoading?"Loading server logs...":I.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:k.map(G2).join("")}
        </div>
      </div>
    `}function l1(O){let I=O.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},u=Array.isArray(I.itemNames)?I.itemNames:[],n=I.itemDisplayPrices&&typeof I.itemDisplayPrices==="object"?I.itemDisplayPrices:{},V=new Set(u.map((z)=>String(z).toLowerCase())),H=Array.isArray(O.adminHiveItems)&&O.adminHiveItems.length>0?O.adminHiveItems.filter((z)=>z.active):Array.isArray(O.catalogItems)?O.catalogItems:[],k=new Map(H.map((z)=>[String(z.name||"").toLowerCase(),z])),A=String(O.hiveSaleSearch||"").trim().toLowerCase(),J=A?H.filter((z)=>String(z.name||"").toLowerCase().includes(A)):H,N=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],_=[20,25,33,50],X=Math.max(0,Math.min(80,Math.round(Number(I.discountPercent)||0)));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Sale (Display Harga Normal &amp; Diskon Event)</h3>
              <span class="badge ${I.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${I.enabled&&u.length>0?`LIVE · -${X}% (${u.length} item)`:"OFF"}
              </span>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Khusus tampilan frontend saja (harga asli backend/QRIS tetap 100% dari token hasil sync gibot, mis. 7 tok / 15 tok).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${B({id:"switch-hive-sale-showcase",checked:I.showShowcase!==!1,label:"Etalase Promo"})}
            ${B({id:"switch-hive-sale-enabled",checked:Boolean(I.enabled),label:"Enable Hive Event Sale"})}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${Y(I.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${N.map((z)=>`<button type="button" data-hive-sale-preset-name="${Y(z)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${Y(z)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${X}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${_.map((z)=>`<button type="button" data-hive-sale-preset-pct="${z}" class="btn btn-sm ${X===z?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${z}%</button>`).join("")}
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
              value="${Y(I.showcaseSubtitle||"")}"
              placeholder="Kosongkan untuk teks default: Diskon dobel! The Hive turun {pct}%, di Zwush makin murah lagi."
            />
          </label>
          <div style="font-size:11px;color:var(--text-muted);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;">
            <span>Gunakan <code class="mono">{pct}</code> untuk otomatis isi angka diskon event. Kosongkan jika ingin pakai teks otomatis 5 bahasa.</span>
            ${I.showcaseSubtitle?'<button type="button" id="btn-hive-sale-reset-subtitle" class="btn btn-sm btn-ghost" style="font-size:11px;padding:2px 8px;">Reset ke Default</button>':""}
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
                       ${u.map((z)=>{let K=k.get(String(z).toLowerCase())||null,E=K?.tokenCost??null,$=Number(K?.originalPrice)||0,W=Number(K?.rupiahPrice)||0,Q=$>0&&X>0&&X<80?Math.round($/(1-X/100)/1000)*1000:$,q=n[z]??n[Object.keys(n).find((T)=>T.toLowerCase()===z.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${Y(z)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${E!==null?`Synced: ${E} tok · `:""}${W>0?`Real Zwush: ${h(W)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${Y(z)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${q!==""&&Number(q)>0?Number(q):""}"
                                         placeholder="${Q>0?`Auto ${Q}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${Y(z)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item dipilih. Klik "+ Semua Rank" atau pilih item dari daftar di bawah.</div>'}

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${Y(O.hiveSaleSearch||"")}"
            placeholder="Cari item Hive untuk ditambahkan (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:160px;overflow-y:auto;padding-top:2px;">
            ${J.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':J.slice(0,60).map((z)=>{let K=V.has(String(z.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${Y(z.name)}" class="btn btn-sm ${K?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${K?"✓ ":"+ "}${Y(z.displayName||z.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Kosongkan Harga Normal untuk hitung otomatis dari % event. Harga jual asli QRIS tetap dari backend (tidak pernah diubah).
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Diskon Event</button>
        </div>
      </div>
    `}function U2(O){let{state:I}=O;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Seasonal theme, Hive event sales, Minecoins catalog, Hive item customizer, GiftAccounts, vouchers, banners &amp; live logs</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${f.refresh}<span>Refresh All</span>
          </button>
        </div>

        ${i1(I)}

        ${l1(I)}

        <div class="grid-2">
          ${w1(I)}
          ${R1(I)}
        </div>

        ${c1(I)}

        ${d1(I)}

        <div class="grid-2">
          ${m1(I)}
          ${g1(I)}
        </div>

        ${v1(I)}

        ${o1(I)}

        ${b1(I)}
      </div>
    `}function s1(O){b(`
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
        `,async(I)=>{let u=I.querySelector("#ms-login-status");try{let n=await G("/api/accounts/login",{});if(!I.isConnected)return;let V=n.fullUrl||n.verificationUri||"https://www.microsoft.com/link",H=typeof n.loginBrowserUrl==="string"&&n.loginBrowserUrl?n.loginBrowserUrl:"";u.innerHTML=`
                  ${H?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${Y(H)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${Y(n.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${Y(V)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${H?"btn-secondary":"btn-primary"}">${H?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,I.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(H),Z("Proxied login link copied","success")}catch{Z("Copy failed; open link directly","warning")}}),I.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n.userCode||""),Z("Device code copied","success")}catch{Z("Copy failed; select code manually","warning")}}),I.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await M(O),O.render(),L(),Z("Accounts refreshed","success")})}catch(n){if(!I.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${Y(n?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function Z2(O,I){let u=Boolean(O),n=O?.discountType||"PERCENT",V=O?Boolean(O.active):!0,H=A0(O?.expiresAt),k=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?`Edit Voucher ${Y(O.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${Y(O?.code||"")}" ${u?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${P({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:n,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${n==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${Y(O?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${O?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${Y(H)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${B({id:"v-active-switch",checked:V,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;b(k,(A)=>{let J=A.querySelector("#v-val-label");v(A,"v-type",(N)=>{if(n=N,J)J.textContent=n==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),A.querySelector("#v-active-switch")?.addEventListener("click",(N)=>{V=!V,N.currentTarget.setAttribute("aria-checked",V?"true":"false")}),A.querySelector("#voucher-modal-form")?.addEventListener("submit",async(N)=>{N.preventDefault();let _=A.querySelector("#v-code").value.trim().toUpperCase(),X=Number(A.querySelector("#v-val").value),z=A.querySelector("#v-max").value.trim(),K=A.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(_)){Z("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(n==="PERCENT"&&(X<1||X>90)){Z("Percentage discount must be 1–90%","error");return}if(n==="FLAT"&&X<1000){Z("Flat discount must be at least Rp 1.000","error");return}let E={discountType:n,discountValue:X,maxUses:z?Number(z):null,expiresAt:K?new Date(K).toISOString():null},$=A.querySelector("#v-submit");$.disabled=!0;try{if(u)await d(`/api/vouchers/${encodeURIComponent(_)}`,{...E,active:V}),Z(`Updated voucher ${_}`,"success");else await G("/api/vouchers",{code:_,...E}),Z(`Created voucher ${_}`,"success");L(),await M(I),I.render()}catch(W){Z(W?.message||"Failed saving voucher","error"),$.disabled=!1}})})}function W2(O,I){let u=Boolean(O),n=O?.actionType||"NONE",V=O?Boolean(O.enabled):!0,H=O?.imageUrl?"url":"upload",k=null,A=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],J=(I.state.catalogItems||[]).map((_)=>({value:_.name,label:`${_.name} (${_.tokenCost} tok)`})),N=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${Y(O?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${Y(O?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${Y(O?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${Y(O?.ctaLabel||"")}" placeholder="Lihat Item Promo" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${O?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${U({id:"b-action-type",options:A,value:n,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${Y(O?.actionValue||"")}" placeholder="${n==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${n==="EVENT_SALE"||n==="NONE"?"disabled":""} />
            ${J.length>0?`<div id="b-item-picker-wrap" style="display:${n==="ITEM"?"block":"none"};margin-top:4px;">
                         ${U({id:"b-item-picker",options:J,value:O?.actionValue||J[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${P({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:H,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${H==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${H==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${Y(O?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${B({id:"b-enabled-switch",checked:V,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;b(N,(_)=>{let X=_.querySelector("#b-item-picker-wrap"),z=_.querySelector("#b-action-val"),K=_.querySelector("#b-img-upload-box"),E=_.querySelector("#b-img-url-box"),$=x(_,(W,Q)=>{if(W==="set-banner-act"){if(n=Q,X)X.style.display=n==="ITEM"?"block":"none";if(z){let q=n==="NONE"||n==="EVENT_SALE";if(z.disabled=q,z.placeholder=n==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",q)z.value=""}}else if(W==="pick-banner-item"&&z)z.value=Q});return v(_,"b-img-mode",(W)=>{if(H=W,K)K.style.display=H==="upload"?"block":"none";if(E)E.style.display=H==="url"?"block":"none"}),_.querySelector("#b-img-file")?.addEventListener("change",async(W)=>{let Q=W.target.files?.[0];if(!Q){k=null;return}try{k=await JI(Q),Z(`Image ready (${Math.round(Q.size/1024)} KB)`,"info")}catch(q){k=null,W.target.value="",Z(q?.message||"Invalid image","error")}}),_.querySelector("#b-enabled-switch")?.addEventListener("click",(W)=>{V=!V,W.currentTarget.setAttribute("aria-checked",V?"true":"false")}),_.querySelector("#banner-modal-form")?.addEventListener("submit",async(W)=>{W.preventDefault();let Q={title:_.querySelector("#b-title").value.trim(),subtitle:_.querySelector("#b-subtitle").value.trim()||null,badge:_.querySelector("#b-badge").value.trim()||null,ctaLabel:_.querySelector("#b-cta").value.trim()||null,actionType:n,actionValue:n==="NONE"||n==="EVENT_SALE"?null:z.value.trim()||null,sortOrder:Number(_.querySelector("#b-sort").value)||0,enabled:V};if(H==="upload"){if(k)Q.imageBase64=k.imageBase64,Q.imageMimetype=k.imageMimetype;else if(!u){Z("Please upload a banner image or switch to HTTPS URL","error");return}}else{let T=_.querySelector("#b-img-url").value.trim();if(T)Q.imageUrl=T;else if(!u){Z("Please enter an https:// image URL","error");return}}let q=_.querySelector("#b-submit");q.disabled=!0;try{if(u)await d(`/api/banners/${encodeURIComponent(O.id)}`,Q),Z("Banner updated","success");else await G("/api/banners",Q),Z("Banner created","success");L(),await M(I),I.render()}catch(T){Z(T?.message||"Failed saving banner","error"),q.disabled=!1}}),$})}async function r1(O){let{state:I}=O;if(!("serviceWorker"in navigator)||!("PushManager"in window)){Z("Web Push is not supported in this browser","error");return}I.pushBusy=!0,O.render();try{let u=await navigator.serviceWorker.ready,n=await u.pushManager.getSubscription();if(n){let V=n.endpoint;await n.unsubscribe();let H=I.pushSubscriptions.find((k)=>k.endpoint===V);if(H)await O0(`/api/admin/push/subscriptions/${encodeURIComponent(H.id)}`);I.localPushEndpoint=null,Z("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){Z("Notification permission denied by browser","warning");return}let H=I.vapid?.publicKey;if(!H){Z("VAPID public key is not configured on backend","error");return}let k=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:B1(H)}),A=$2(k.getKey("p256dh")),J=$2(k.getKey("auth"));await G("/api/admin/push/subscribe",{endpoint:k.endpoint,keys:{p256dh:A,auth:J},deviceLabel:S1(),userAgent:navigator.userAgent}),I.localPushEndpoint=k.endpoint,Z("Web Push enabled on this device","success")}await M(O)}catch(u){Z(u?.message||"Push subscription update failed","error")}finally{I.pushBusy=!1,O.render()}}async function a1(O,I,u){let n=u.state.accounts.find((V)=>V.id===O);if(!n)return;if(I==="refresh"){try{await G(`/api/accounts/${encodeURIComponent(O)}/refresh`,{}),Z(`Refreshed ${n.gamertag}`,"success"),await M(u),u.render()}catch(V){Z(V?.message||`Failed refreshing ${n.gamertag}`,"error")}return}if(I==="toggle"){let V=n.status==="DISABLED"?"ACTIVE":"DISABLED";try{await d(`/api/accounts/${encodeURIComponent(O)}`,{status:V}),Z(`${n.gamertag} set to ${V}`,"success"),await M(u),u.render()}catch(H){Z(H?.message||"Failed updating account status","error")}return}if(I==="retire"){w({title:`Archive ${n.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:V})=>{await G(`/api/accounts/${encodeURIComponent(O)}/retire`,V?{note:V}:{}),Z(`${n.gamertag} archived (RETIRED)`,"info"),await M(u),u.render()}});return}if(I==="ban")w({title:`Ban ${n.gamertag} (BANNED)?`,message:`Marks ${n.gamertag} BANNED, zeros its token balance (${n.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:V})=>{await G(`/api/accounts/${encodeURIComponent(O)}/ban`,V?{note:V}:{}),Z(`${n.gamertag} marked BANNED`,"info"),await M(u),u.render()}})}function T2(O,I){let u=O.querySelector("#store-view-root");if(!u)return()=>{};let n=()=>{let z=t(I.state),K=T0(z),E=u.querySelector("#lg-url-preview");if(E)E.textContent=K;let $=u.querySelector("#btn-lg-open");if($)$.setAttribute("href",K)},V=x(u,(z,K)=>{let E=t(I.state);if(z==="lg-set-item"){E.itemName=K||"",E._itemEdited=!0;let $=u.querySelector("#lg-item-input");if($)$.value=E.itemName;n()}else if(z==="lg-set-banner")E.bannerId=K||"1",n();else if(z==="lg-set-category")E.category=K||"",n();else if(z==="lg-set-sort")E.sort=K||"",n();else if(z==="lg-set-voucher"){E.voucherCode=K||"";let $=u.querySelector("#lg-voucher-input");if($)$.value=E.voucherCode;n()}});v(u,"lg-mode",(z)=>{let K=t(I.state);K.targetMode=z||"ITEM",I.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(z)=>{let K=t(I.state),E=z.target.selectionStart,$=z.target.selectionEnd;K.itemSearch=z.target.value,I.render();let W=O.querySelector("#lg-item-search");if(W){if(W.focus(),E!==null&&$!==null)W.setSelectionRange(E,$)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(z)=>{let K=t(I.state);K.itemName=z.target.value,K._itemEdited=!0,n()}),u.querySelector("#lg-search-input")?.addEventListener("input",(z)=>{let K=t(I.state);K.searchQuery=z.target.value,n()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(z)=>{let K=t(I.state);K.voucherCode=z.target.value,n()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let z=t(I.state);z.openCheckout=!z.openCheckout,I.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let z=T0(t(I.state));_2(z,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{I.state.linkGen=h2(I.state),I.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((z)=>{z.addEventListener("click",()=>{let K=z.getAttribute("data-copy-store-url");if(K)_2(K,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await M(I),I.render(),Z("Store settings synced","success")}catch(z){Z(z?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{I.state.accountsRefreshing=!0,I.render();try{let z=await G("/api/accounts/refresh-all?includeArchived=true",{});Z(`Refreshed ${z.refreshed??0} account(s)${z.failed?` (${z.failed} failed)`:""}`,"success"),await M(I)}catch(z){Z(z?.message||"Account refresh failed","error")}finally{I.state.accountsRefreshing=!1,I.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{s1(I)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{I.state.showArchivedAccounts=!I.state.showArchivedAccounts,I.render()}),u.querySelectorAll("[data-acc-act]").forEach((z)=>{z.addEventListener("click",()=>{a1(z.getAttribute("data-acc-id"),z.getAttribute("data-acc-act"),I)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let z=!I.state.maintenance?.active,K=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let E=await G("/api/admin/maintenance",{active:z,reason:K});I.state.maintenance=E.maintenance,I.render(),Z(`Maintenance mode ${z?"ON":"OFF"}`,z?"warning":"success")}catch(E){Z(E?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let z=Boolean(I.state.maintenance?.active),K=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let E=await G("/api/admin/maintenance",{active:z,reason:K});I.state.maintenance=E.maintenance,I.render(),Z("Maintenance reason saved","success")}catch(E){Z(E?.message||"Failed saving reason","error")}});let H=async(z)=>{let K=Math.trunc(Number(z));if(!Number.isFinite(K)||K<0||K>90){Z("Discount must be 0% to 90%","error");return}try{let E=await G("/api/vouchers/discount",{percent:K});I.state.globalDiscount=Number(E.discountPercent??K),I.render(),Z(`Global discount set to ${I.state.globalDiscount}%`,"success")}catch(E){Z(E?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((z)=>{z.addEventListener("click",()=>{H(z.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(z)=>{z.preventDefault();let K=u.querySelector("#input-custom-discount")?.value;H(K)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(z)=>{let K=z.currentTarget;K.disabled=!0;try{let E=await y("/api/catalog/sync");Z(E.message||"Catalog sync started","success")}catch(E){Z(E?.message||"Catalog sync failed","error")}finally{K.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(z)=>{let K=z.currentTarget;K.disabled=!0;try{await G("/api/catalog/sync-marketplace",{}),Z("Marketplace images enriched","success"),await M(I),I.render()}catch(E){Z(E?.message||"Marketplace sync failed","error")}finally{K.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>Z2(null,I)),u.querySelectorAll("[data-voucher-edit]").forEach((z)=>{z.addEventListener("click",()=>{let K=z.getAttribute("data-voucher-edit"),E=I.state.vouchers.find(($)=>$.code===K);if(E)Z2(E,I)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((z)=>{z.addEventListener("click",async()=>{let K=z.getAttribute("data-voucher-code"),E=I.state.vouchers.find(($)=>$.code===K);if(!E)return;try{await d(`/api/vouchers/${encodeURIComponent(K)}`,{active:!E.active}),Z(`Voucher ${K} ${!E.active?"activated":"deactivated"}`,"success"),await M(I),I.render()}catch($){Z($?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((z)=>{z.addEventListener("click",()=>{let K=z.getAttribute("data-voucher-del");w({title:`Delete Voucher ${K}?`,message:`Permanently deletes voucher ${K} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await O0(`/api/vouchers/${encodeURIComponent(K)}`),Z(`Voucher ${K} deleted`,"info"),await M(I),I.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>W2(null,I)),u.querySelectorAll("[data-banner-edit]").forEach((z)=>{z.addEventListener("click",()=>{let K=z.getAttribute("data-banner-edit"),E=I.state.banners.find(($)=>$.id===K);if(E)W2(E,I)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((z)=>{z.addEventListener("click",async()=>{let K=z.getAttribute("data-banner-id"),E=I.state.banners.find(($)=>$.id===K);if(!E)return;try{await d(`/api/banners/${encodeURIComponent(K)}`,{enabled:!E.enabled}),Z(`Banner "${E.title}" ${!E.enabled?"enabled":"disabled"}`,"success"),await M(I),I.render()}catch($){Z($?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((z)=>{z.addEventListener("click",()=>{let K=z.getAttribute("data-banner-del"),E=I.state.banners.find(($)=>$.id===K);w({title:`Delete Banner "${E?.title||K}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await O0(`/api/banners/${encodeURIComponent(K)}`),Z("Banner deleted","info"),await M(I),I.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{r0(Y0()==="light"?"dark":"light"),I.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{I.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(z)=>{z.preventDefault();let K=u.querySelector("#pin-current").value.trim(),E=u.querySelector("#pin-next").value.trim(),$=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(K)||!/^\d{4,8}$/.test(E)){Z("PIN must be 4 to 8 digits","error");return}if(E!==$){Z("New PIN and confirmation do not match","error");return}let W=u.querySelector("#btn-change-pin");W.disabled=!0;try{await G("/api/admin/auth/change-pin",{currentPin:K,newPin:E}),Z("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(Q){Z(Q?.message||"Failed changing PIN","error")}finally{W.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{r1(I)}),u.querySelectorAll("[data-push-del]").forEach((z)=>{z.addEventListener("click",async()=>{let K=z.getAttribute("data-push-del");try{await O0(`/api/admin/push/subscriptions/${encodeURIComponent(K)}`),Z("Removed push subscription","info"),await M(I),I.render()}catch(E){Z(E?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(z)=>{let K=z.currentTarget;K.disabled=!0;try{let E=await G("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});Z(`Test push dispatched (${E.sent??0} sent, ${E.failed??0} failed)`,"success")}catch(E){Z(E?.message||"Failed sending test push","error")}finally{K.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((z)=>{z.addEventListener("click",async()=>{let K=z.getAttribute("data-sf-theme-event")||"default",E=I.state.storefrontTheme?.fxEnabled!==!1;try{let $=await G("/api/admin/theme",{event:K,fxEnabled:E});I.state.storefrontTheme=$.theme||{event:K,fxEnabled:E},I.render(),Z(`Storefront theme set to ${K.toUpperCase()}`,"success")}catch($){Z($?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let z=I.state.storefrontTheme?.event||"default",K=I.state.storefrontTheme?.fxEnabled===!1;try{let E=await G("/api/admin/theme",{event:z,fxEnabled:K});I.state.storefrontTheme=E.theme||{event:z,fxEnabled:K},I.render(),Z(`Storefront particle FX ${K?"enabled":"disabled"}`,"success")}catch(E){Z(E?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>j2(null,I)),u.querySelectorAll("[data-mc-edit]").forEach((z)=>{z.addEventListener("click",()=>{let K=z.getAttribute("data-mc-edit"),E=(I.state.minecoinProducts||[]).find(($)=>$.id===K);if(E)j2(E,I)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((z)=>{z.addEventListener("click",async()=>{let K=z.getAttribute("data-mc-id"),E=(I.state.minecoinProducts||[]).find((W)=>W.id===K);if(!E)return;let $=!(E.active&&E.availabilityStatus==="AVAILABLE");try{await d(`/api/admin/catalog/minecoins/${encodeURIComponent(K)}`,{active:$,availabilityStatus:$?"AVAILABLE":"HIDDEN"}),Z(`Minecoins "${E.name}" ${$?"published":"hidden"}`,"success"),await M(I),I.render()}catch(W){Z(W?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((z)=>{z.addEventListener("click",()=>{let K=z.getAttribute("data-mc-del"),E=(I.state.minecoinProducts||[]).find(($)=>$.id===K);w({title:`Delete Minecoins "${E?.name||K}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await O0(`/api/admin/catalog/minecoins/${encodeURIComponent(K)}`),Z("Minecoins product deleted","info"),await M(I),I.render()}})})}),v(u,"hive-cat-filter",(z)=>{I.state.hiveCatalogFilter=z||"ALL",I.state.hiveCatalogLimit=24,I.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(z)=>{let K=z.target.selectionStart,E=z.target.selectionEnd;I.state.hiveCatalogSearch=z.target.value,I.state.hiveCatalogLimit=24,I.render();let $=O.querySelector("#input-hive-catalog-search");if($){if($.focus(),K!==null&&E!==null)$.setSelectionRange(K,E)}}),u.querySelector("#btn-hive-catalog-more")?.addEventListener("click",()=>{I.state.hiveCatalogLimit=(Number(I.state.hiveCatalogLimit)||24)+36,I.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((z)=>{z.addEventListener("click",()=>{let K=z.getAttribute("data-hive-item-edit"),E=(I.state.adminHiveItems||[]).find(($)=>$.id===K);if(E)t1(E,I)})});let k=null,A=!1,J=!1,N=()=>{let z=u.querySelector("#server-logs-terminal"),K=u.querySelector("#logs-meta-line"),E=Array.isArray(I.state.serverLogs)?I.state.serverLogs:[],$=I.state.serverLogsLevel||"all",W=(I.state.serverLogsQuery||"").trim().toLowerCase(),Q=E.filter((q)=>{if($!=="all"&&String(q.level||"info").toLowerCase()!==$)return!1;if(W&&!String(q.message||"").toLowerCase().includes(W))return!1;return!0});if(K&&I.state.serverLogsMeta){let q=I.state.serverLogsMeta;K.textContent=`Uptime ${q2(q.uptimeSec)} · RAM ${q.memoryMb??"-"} MB · ${q.totalBuffered??E.length} lines buffered (secrets redacted)`}if(z){let q=z.scrollHeight-z.scrollTop-z.clientHeight<48;if(z.innerHTML=Q.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${E.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:Q.map(G2).join(""),q)z.scrollTop=z.scrollHeight}},_=async({incremental:z=!1}={})=>{if(A||J)return;J=!0;try{let K=Array.isArray(I.state.serverLogs)?I.state.serverLogs:[],E=z&&K.length>0?K[K.length-1].id||0:0,$=new URLSearchParams({limit:"300"});if(E>0)$.set("after",String(E));let W=await y(`/api/admin/logs?${$.toString()}`);if(A)return;let Q=Array.isArray(W.logs)?W.logs:[];if(z&&E>0){if(Q.length>0){let q=[...K,...Q];I.state.serverLogs=q.length>600?q.slice(q.length-600):q}}else I.state.serverLogs=Q;I.state.serverLogsMeta={latestId:W.latestId||0,totalBuffered:W.totalBuffered??I.state.serverLogs.length,uptimeSec:W.uptimeSec??0,memoryMb:W.memoryMb??0},I.state.serverLogsError=null,I.state.serverLogsLoading=!1,N()}catch(K){if(!A){if(I.state.serverLogsLoading=!1,I.state.serverLogsError=K?.message||"Failed loading live server logs",I.state.serverLogsLive=!1,k)clearInterval(k),k=null;I.render()}}finally{J=!1}};if(I.state.serverLogsLive)_({incremental:I.state.serverLogs.length>0}),k=setInterval(()=>{if(document.visibilityState==="visible")_({incremental:!0})},2500);v(u,"logs-level",(z)=>{I.state.serverLogsLevel=z||"all",I.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(z)=>{I.state.serverLogsQuery=z.target.value,N()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(I.state.serverLogsLive=!I.state.serverLogsLive,I.state.serverLogsError=null,I.state.serverLogsLive&&I.state.serverLogs.length===0)I.state.serverLogsLoading=!0;I.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(I.state.serverLogsLoading=!0,I.state.serverLogsError=null,await _({incremental:!1}),!A)I.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let z=Array.isArray(I.state.serverLogs)?I.state.serverLogs:[];if(z.length===0){Z("No logs to copy","info");return}let K=z.map(($)=>`[${$.timestamp}] [${String($.level||"info").toUpperCase()}] ${$.message}`).join(`
`),E=await copyText(K);Z(E?`Copied ${z.length} log line(s)`:"Clipboard blocked",E?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await G("/api/admin/logs/clear",{}),I.state.serverLogs=[],I.state.serverLogsMeta)I.state.serverLogsMeta.totalBuffered=0;Z("Server log buffer cleared","info"),I.render()}catch(z){Z(z?.message||"Failed clearing server logs","error")}});let X=()=>{if(!I.state.hiveEventSale)I.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null};if(I.state.hiveEventSale.showShowcase===void 0)I.state.hiveEventSale.showShowcase=!0;if(!I.state.hiveEventSale.itemDisplayPrices||typeof I.state.hiveEventSale.itemDisplayPrices!=="object")I.state.hiveEventSale.itemDisplayPrices={};return I.state.hiveEventSale};return u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let z=X();z.enabled=!z.enabled,I.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let z=X();z.showShowcase=z.showShowcase===!1,I.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(z)=>{X().eventName=z.target.value}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(z)=>{X().showcaseSubtitle=z.target.value}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{X().showcaseSubtitle="",I.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(z)=>{let K=Math.max(0,Math.min(80,Math.round(Number(z.target.value)||0)));X().discountPercent=K}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((z)=>{z.addEventListener("click",()=>{X().eventName=z.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",I.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((z)=>{z.addEventListener("click",()=>{X().discountPercent=Number(z.getAttribute("data-hive-sale-preset-pct"))||33,I.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(z)=>{let K=z.target.selectionStart,E=z.target.selectionEnd;I.state.hiveSaleSearch=z.target.value,I.render();let $=O.querySelector("#input-hive-sale-search");if($){if($.focus(),K!==null&&E!==null)$.setSelectionRange(K,E)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((z)=>{z.addEventListener("input",(K)=>{let E=z.getAttribute("data-hive-sale-item-price")||"";if(!E)return;let $=X(),W=Math.round(Number(K.target.value)||0);if(W>=1000)$.itemDisplayPrices[E]=W;else delete $.itemDisplayPrices[E]})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let z=X(),E=(Array.isArray(I.state.adminHiveItems)&&I.state.adminHiveItems.length>0?I.state.adminHiveItems.filter((Q)=>Q.active):I.state.catalogItems||[]).filter((Q)=>/\b(rank|upgrade)\b/i.test(String(Q.name||""))||String(Q.categoryId||"").toLowerCase()==="rank").map((Q)=>Q.name),$=new Set((z.itemNames||[]).map((Q)=>Q.toLowerCase())),W=[...z.itemNames||[]];for(let Q of E)if(!$.has(Q.toLowerCase()))W.push(Q),$.add(Q.toLowerCase());z.itemNames=W,I.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let z=X();z.itemNames=[],z.itemDisplayPrices={},I.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((z)=>{z.addEventListener("click",()=>{let K=z.getAttribute("data-hive-sale-toggle-item")||"";if(!K)return;let E=X(),$=Array.isArray(E.itemNames)?[...E.itemNames]:[],W=$.findIndex((Q)=>Q.toLowerCase()===K.toLowerCase());if(W>=0)$.splice(W,1),delete E.itemDisplayPrices[K];else $.push(K);E.itemNames=$,I.render()})}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(z)=>{let K=z.currentTarget,E=X(),$=(u.querySelector("#input-hive-sale-name")?.value||E.eventName||"Hive Event Sale").trim(),W=String(u.querySelector("#input-hive-sale-subtitle")?.value??E.showcaseSubtitle??"").trim().slice(0,180),Q=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??E.discountPercent)||0))),q={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((T)=>{let i=T.getAttribute("data-hive-sale-item-price")||"",m=Math.round(Number(T.value)||0);if(i&&m>=1000)q[i]=m}),K.disabled=!0;try{let T=await G("/api/admin/hive-sale",{enabled:Boolean(E.enabled),showShowcase:E.showShowcase!==!1,eventName:$||"Hive Event Sale",showcaseSubtitle:W,discountPercent:Q,itemNames:Array.isArray(E.itemNames)?E.itemNames:[],itemDisplayPrices:q});I.state.hiveEventSale=T.hiveSale||{...E,showShowcase:E.showShowcase!==!1,eventName:$,showcaseSubtitle:W,discountPercent:Q,itemDisplayPrices:q},Z(I.state.hiveEventSale.enabled?`Hive Event Sale aktif: ${$} (-${Q}%)`:"Hive Event Sale dinonaktifkan","success"),await M(I),I.render()}catch(T){Z(T?.message||"Gagal menyimpan Hive Event Sale","error"),K.disabled=!1}}),()=>{if(A=!0,k)clearInterval(k),k=null;V()}}function j2(O,I){let u=Boolean(O),n=O?.availabilityStatus||"AVAILABLE",V=O?.imageUrl?"url":"upload",H=null,k=!1,A=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],J=`
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Minecoins Product":"Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${Y(O?.name||"")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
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
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${Y(O?.badge||"")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${O?.sortOrder??0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${U({id:"mc-status-select",options:A,value:n,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${Y(O?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${P({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:V,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${V==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${V==="url"?"block":"none"};">
            <input id="mc-img-url" type="url" class="field-input" value="${Y(O?.imageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${O?.resolvedImageUrl?`<img src="${Y(O.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`:'<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>'}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${u?"Save Product":"Create Product"}</button>
        </div>
      </form>
    `;b(J,(N)=>{let _=x(N,(X,z)=>{if(X==="mc-set-status")n=z||"AVAILABLE"});v(N,"mc-img-mode",(X)=>{V=X,N.querySelector("#mc-img-upload-box").style.display=X==="upload"?"flex":"none",N.querySelector("#mc-img-url-box").style.display=X==="url"?"block":"none"}),N.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{k=!0,H=null;let X=N.querySelector("#mc-img-url");if(X)X.value="";N.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),N.querySelector("#mc-img-file")?.addEventListener("change",async(X)=>{let z=X.target.files?.[0];if(!z)return;try{H=await JI(z),k=!1,N.querySelector("#mc-img-preview").innerHTML=`<img src="${H.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(K){H=null,Z(K?.message||"Invalid image file","error")}}),N.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(X)=>{X.preventDefault();let z=N.querySelector("#mc-name").value.trim(),K=Math.trunc(Number(N.querySelector("#mc-amount").value)),E=Math.trunc(Number(N.querySelector("#mc-price").value)),$=Math.max(0,Math.trunc(Number(N.querySelector("#mc-orig").value)||0)),W=N.querySelector("#mc-badge").value.trim()||null,Q=Math.max(0,Math.trunc(Number(N.querySelector("#mc-sort").value)||0)),q=N.querySelector("#mc-desc").value.trim()||null;if(!z||K<1||E<1000){Z("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let T={name:z,minecoinAmount:K,originalPrice:$,rupiahPrice:E,badge:W,description:q,sortOrder:Q,availabilityStatus:n,active:n==="AVAILABLE"};if(k)T.clearImage=!0;else if(V==="upload"&&H)T.imageBase64=H.imageBase64,T.imageMimetype=H.imageMimetype;else if(V==="url"){let m=N.querySelector("#mc-img-url").value.trim();if(m)T.imageUrl=m}let i=N.querySelector("#mc-submit");i.disabled=!0;try{if(u)await d(`/api/admin/catalog/minecoins/${encodeURIComponent(O.id)}`,T),Z(`Updated Minecoins "${z}"`,"success");else await G("/api/admin/catalog/minecoins",T),Z(`Created Minecoins "${z}"`,"success");_(),L(),await M(I),I.render()}catch(m){Z(m?.message||"Failed saving Minecoins product","error"),i.disabled=!1}})})}function t1(O,I){let u=O.availabilityStatus||(O.active?"AVAILABLE":"EXPIRED"),n=O.customImageUrl?"url":"upload",V=null,H=!1,k=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],A=`
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${Y(O.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${Y(O.customName||"")}" placeholder="${Y(O.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${Y(O.customCategory||"")}" placeholder="${Y(O.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${U({id:"hi-status-select",options:k,value:u,action:"hi-set-status"})}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${Y(O.customNote||"")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${P({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:n,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${n==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${n==="url"?"block":"none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${Y(O.customImageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${O.resolvedImageUrl?`<img src="${Y(O.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>'}
            ${O.hasCustomImage?'<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>':""}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;b(A,(J)=>{let N=x(J,(_,X)=>{if(_==="hi-set-status")u=X||"AVAILABLE"});v(J,"hi-img-mode",(_)=>{n=_,J.querySelector("#hi-img-upload-box").style.display=_==="upload"?"flex":"none",J.querySelector("#hi-img-url-box").style.display=_==="url"?"block":"none"}),J.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{H=!0,V=null;let _=J.querySelector("#hi-img-url");if(_)_.value="";J.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),J.querySelector("#hi-img-file")?.addEventListener("change",async(_)=>{let X=_.target.files?.[0];if(!X)return;try{V=await JI(X),H=!1,J.querySelector("#hi-img-preview").innerHTML=`<img src="${V.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(z){V=null,Z(z?.message||"Invalid image file","error")}}),J.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(_)=>{_.preventDefault();let X={customName:J.querySelector("#hi-custom-name").value.trim()||null,customCategory:J.querySelector("#hi-custom-cat").value.trim()||null,customNote:J.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(H)X.clearCustomImage=!0;else if(n==="upload"&&V)X.imageBase64=V.imageBase64,X.imageMimetype=V.imageMimetype;else if(n==="url"){let K=J.querySelector("#hi-img-url").value.trim();if(K)X.customImageUrl=K;else if(O.customImageUrl)X.customImageUrl=null}let z=J.querySelector("#hi-submit");z.disabled=!0;try{await d(`/api/admin/catalog/hive/${encodeURIComponent(O.id)}`,X),Z(`Saved customization for "${O.name}"`,"success"),N(),L(),await M(I),I.render()}catch(K){Z(K?.message||"Failed saving Hive item customization","error"),z.disabled=!1}})})}var e1=15000,IO=1e4,j={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},hiveSaleSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},H0=null,y2=0,F0=null;function XI(O){try{let I=new URL(O,window.location.origin),u=I.pathname.replace(/\/+$/,"")||"/",n=I.searchParams.get("id"),V="home";if(u.startsWith("/orders"))V="orders";else if(u.startsWith("/finance"))V="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))V="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))V="store";return{tab:V,orderId:n}}catch{return{tab:"home",orderId:null}}}function OO(O){if(typeof window==="undefined"||!window.history?.replaceState)return;let I=O==="home"?"/":`/${O}`;if(window.location.pathname!==I)window.history.replaceState(null,"",I)}async function _0({quiet:O=!1}={}){if(!j.authenticated)return;if(F0)return F0;return F0=(async()=>{try{let I=[a(R)];if(j.activeTab==="store"||j.activeTab==="home"||j.accounts.length===0)I.push(M(R));if(j.activeTab==="home"||j.activeTab==="finance")I.push(h0(R));if(j.activeTab==="finance")I.push(G0(R));if(j.activeTab==="ledger"||j.ledgerEntries.length===0)I.push(AI(R));await Promise.allSettled(I),y2=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,n=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),V=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(j.authenticated&&!(O&&(n||V)))p()}catch(I){if(!O)Z(I?.message||"Failed syncing data","error")}finally{F0=null}})(),F0}async function L2(){L();try{await G("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}j.authenticated=!1,j.pinDigits="",j.pinError="",p(),Z("Vault locked","info")}function D2(){if(!j.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${f.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${Y(j.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${Y(j.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var uO='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function f2(O){let I=Math.max(4,Math.min(8,Number(O)||0));return Array.from({length:I},(u,n)=>{let V=n<O;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${V?"var(--accent)":"var(--border-strong)"};background:${V?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function M2(O){if(!O)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${Y(O)}</div>`}function nO(){let O=j.pinDigits.length,I=O>=4&&O<=8&&!j.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${D2()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${x0(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${f2(O)}
            </div>

            <div id="pin-error-slot" style="${j.pinError?"":"display:none;"}">${M2(j.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let n=j.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${n}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${n}>${uO}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${n}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${I?"":"disabled"}>
              ${j.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function X0(){if(typeof document==="undefined")return;let O=document.getElementById("pin-lock-view");if(!O){p();return}let I=j.pinDigits.length,u=I>=4&&I<=8&&!j.pinSubmitting,n=O.querySelector("#pin-dots");if(n)n.innerHTML=f2(I);let V=O.querySelector("#pin-error-slot");if(V)V.style.display=j.pinError?"":"none",V.innerHTML=M2(j.pinError);O.querySelectorAll("[data-pin-key]").forEach((k)=>{k.disabled=Boolean(j.pinSubmitting)});let H=O.querySelector("#btn-pin-submit");if(H)H.disabled=!u,H.textContent=j.pinSubmitting?"Verifying...":"Unlock Vault"}function VO(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${x0(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function F2(){if(j.pinSubmitting)return;if(!/^\d{4,8}$/.test(j.pinDigits)){j.pinError="PIN must be 4 to 8 digits",X0();return}j.pinSubmitting=!0,j.pinError="",X0();try{await G("/api/admin/auth/login",{pin:j.pinDigits},{skipAuthRedirect:!0}),j.authenticated=!0,j.pinDigits="",j.pinError="",j.pinSubmitting=!1,p(),await _0({quiet:!0}),p(),Z("Zwush Vault unlocked","success")}catch(O){j.pinSubmitting=!1,j.pinDigits="",j.pinError=O?.message||"Invalid PIN",X0()}}function kO(O){let I=U0(j.orders),u=j.accountsSummary?.totalTokens??0,n=Y0()==="light",V=[{key:"home",label:"Home",icon:f.home},{key:"orders",label:"Orders",icon:f.orders,badge:I},{key:"finance",label:"Finance",icon:f.finance},{key:"ledger",label:"Ledger",icon:f.ledger},{key:"store",label:"Store",icon:f.store}],H=j.activeTab==="home"?E2(R):j.activeTab==="orders"?V2(R):j.activeTab==="finance"?sI(R):j.activeTab==="ledger"?cI(R):U2(R);if(O.innerHTML=`
      <div class="vault-shell-bg">
        ${D2()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${x0(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${C(u)} tok &middot; ${j.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${V.map((k)=>{let A=j.activeTab===k.key;return`
                        <button type="button" data-nav="${k.key}" class="btn btn-sm btn-pill ${A?"btn-primary":"btn-ghost"}">
                          ${k.icon}<span>${k.label}</span>
                          ${k.badge?`<span class="badge badge-danger" style="padding:1px 6px;">${k.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${n?f.moon:f.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${f.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${H}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${V.map((k)=>{let A=j.activeTab===k.key;return`
                    <button
                      type="button"
                      data-nav="${k.key}"
                      style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border-radius:9999px;font-size:11.5px;font-weight:700;position:relative;${A?"background:var(--accent-soft);color:var(--accent-text);":"color:var(--text-muted);"}"
                    >
                      ${k.icon}<span>${k.label}</span>
                      ${k.badge?`<span style="position:absolute;top:2px;right:10px;background:var(--danger);color:#FFF;border-radius:99px;padding:0 5px;font-size:11px;font-weight:800;">${k.badge}</span>`:""}
                    </button>
                  `}).join("")}
        </nav>
      </div>
    `,j.activeTab==="home")H0=K2(O,R);else if(j.activeTab==="orders")H0=H2(O,R);else if(j.activeTab==="finance")H0=rI(O,R);else if(j.activeTab==="ledger")H0=dI(O,R);else if(j.activeTab==="store")H0=T2(O,R)}function p(){let O=document.getElementById("app-root");if(!O)return;if(H0)H0(),H0=null;if(j.checkingAuth){O.innerHTML=VO();return}if(!j.authenticated){O.innerHTML=nO();return}kO(O)}var R={state:j,render:p,lockVault:L2,refreshDashboardData:_0};function y0(O,I=null){if(j.activeTab=O,I)j.selectedOrderId=I;if(OO(O),p(),window.scrollTo({top:0,behavior:"smooth"}),j.authenticated)_0({quiet:!0})}function HO(){document.addEventListener("click",(O)=>{let I=O.target,u=I.closest("[data-pin-key]");if(u&&!j.authenticated){if(j.pinSubmitting)return;let V=u.getAttribute("data-pin-key");if(j.pinError="",V==="Clear")j.pinDigits="";else if(V==="Back")j.pinDigits=j.pinDigits.slice(0,-1);else if(/^\d$/.test(V)&&j.pinDigits.length<8)j.pinDigits+=V;X0();return}if(I.closest("#btn-pin-submit")&&!j.authenticated){F2();return}if(I.closest("#btn-push-banner-close")){j.pushBanner=null,p();return}if(I.closest("#btn-push-banner-open")){let V=j.pushBanner;if(j.pushBanner=null,V?.url){let{tab:H,orderId:k}=XI(V.url);y0(H,k||V.orderId||null)}else if(V?.orderId)y0("orders",V.orderId);else y0("orders");return}if(I.closest("#btn-theme-toggle")){SI(),p();return}if(I.closest("#btn-lock-session")){L2();return}let n=I.closest("[data-nav]");if(n&&j.authenticated){let V=n.getAttribute("data-nav");if(V)y0(V)}}),document.addEventListener("keydown",(O)=>{if(!j.checkingAuth&&!j.authenticated){if(O.ctrlKey||O.metaKey||O.altKey||j.pinSubmitting)return;if(/^\d$/.test(O.key)&&j.pinDigits.length<8)j.pinDigits+=O.key,j.pinError="",X0();else if(O.key==="Backspace")O.preventDefault(),j.pinDigits=j.pinDigits.slice(0,-1),X0();else if(O.key==="Escape")j.pinDigits="",X0();else if(O.key==="Enter"&&j.pinDigits.length>=4)O.preventDefault(),F2()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&j.authenticated&&Date.now()-y2>IO)_0({quiet:!0})})}function NO(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(O)=>{if(O.data?.type==="ZWUSH_NAVIGATE"&&O.data.url){let{tab:I,orderId:u}=XI(O.data.url);y0(I,u)}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_PUSH_EVENT")if(j.pushBanner={title:I.data.title||"Zwush Vault Notification",body:I.data.body||"",url:I.data.url||"/orders",orderId:I.data.orderId||null},j.authenticated)_0({quiet:!0});else p()})}catch{}}async function zO(){PI();let O=XI(window.location.href);if(j.activeTab=O.tab,O.orderId)j.selectedOrderId=O.orderId;MI(()=>{if(L(),j.authenticated)j.authenticated=!1,j.pinDigits="",j.pinError="Session expired or locked. Enter PIN to continue.",p()}),HO(),NO(),p();try{let I=await y("/api/admin/auth/session",{skipAuthRedirect:!0});j.authenticated=Boolean(I?.authenticated)}catch{j.authenticated=!1}finally{j.checkingAuth=!1}if(p(),j.authenticated)await _0({quiet:!0}),p();setInterval(()=>{if(document.visibilityState==="visible"&&j.authenticated)_0({quiet:!0})},e1)}if(typeof window!=="undefined"&&typeof document!=="undefined")zO();export{nO as renderPinLockView,f2 as renderPinDotsHtml};
