var s0=null;function BI(O){s0=typeof O==="function"?O:null}async function M0(O,I={}){let{method:u="GET",headers:n={},body:V,skipAuthRedirect:H=!1,fetcher:k=globalThis.fetch}=I,A=new Headers(n);if(!A.has("Accept"))A.set("Accept","application/json");let Y=V;if(V!==void 0&&V!==null&&typeof V==="object"&&!(V instanceof FormData)&&!(V instanceof ArrayBuffer)&&!ArrayBuffer.isView(V)&&!(V instanceof Blob)){if(!A.has("Content-Type"))A.set("Content-Type","application/json");Y=JSON.stringify(V)}let _=await k(O,{method:u,headers:A,body:Y,credentials:"same-origin"}),N=await _.json().catch(()=>null);if(_.status===401&&!H&&s0)s0(N);if(!_.ok){let J=N&&typeof N.message==="string"&&N.message||`Request failed (${_.status})`,K=new Error(J);throw K.status=_.status,K.code=N&&N.code||"HTTP_ERROR",K.data=N,K}return N??{}}function F(O,I={}){return M0(O,{...I,method:"GET"})}function q(O,I,u={}){return M0(O,{...u,method:"POST",body:I})}function p(O,I,u={}){return M0(O,{...u,method:"PATCH",body:I})}function O0(O,I={}){return M0(O,{...I,method:"DELETE"})}function E(O){return String(O??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Z(O){let I=Math.round(Number(O)||0);return(I<0?"-Rp ":"Rp ")+Math.abs(I).toLocaleString("id-ID")}function C(O){return Number(O||0).toLocaleString("id-ID")}function S(O){if(!O)return"-";let I=new Date(O);if(Number.isNaN(I.getTime()))return String(O);return I.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function A0(O){if(!O)return"";let I=new Date(O);if(Number.isNaN(I.getTime()))return"";let u=(n)=>String(n).padStart(2,"0");return`${I.getFullYear()}-${u(I.getMonth()+1)}-${u(I.getDate())}T${u(I.getHours())}:${u(I.getMinutes())}`}function S0(O){if(!O)return"Never";let I=new Date(O).getTime();if(Number.isNaN(I))return String(O);let u=Math.max(0,Math.floor((Date.now()-I)/1000));if(u<60)return"just now";let n=Math.floor(u/60);if(n<60)return`${n}m ago`;let V=Math.floor(n/60);if(V<24)return`${V}h ago`;return`${Math.floor(V/24)}d ago`}var L={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function x0(O=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${O}" height="${O}" style="width:${O}px;height:${O}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var R2={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function h0(O){let I=String(O||"").toUpperCase(),u=R2[I]||{label:I||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${E(u.label)}</span>`}function G(O,I,u,n,V=null){let H=typeof O==="object"&&O!==null?O:{id:O,options:I||[],value:u,action:n,openSelectId:V},{id:k,options:A=[],value:Y,action:z="",placeholder:_="Select...",openSelectId:N=null}=H,J=A.find((X)=>String(X.value)===String(Y))||A[0]||null,K=N===k;return`
      <div class="zw-select" data-zw-select="${E(k)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${E(k)}" aria-haspopup="listbox" aria-expanded="${K?"true":"false"}">
          <span class="truncate" data-zw-label>${E(J?J.label:_)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${K?"is-open":""} zwush-popover">
          ${A.map((X)=>{let h=String(X.value)===String(Y);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${h?"true":"false"}"
                      class="zw-option ${h?"is-selected":""}"
                      data-zw-action="${E(z)}"
                      data-zw-val="${E(X.value)}"
                    >
                      <span class="truncate">${E(X.label)}</span>
                      ${h?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function M(O,I,u=""){let n=typeof O==="object"&&O!==null?O:{id:O,checked:I,label:u},{id:V="",checked:H=!1,label:k="",action:A="",disabled:Y=!1,extraAttr:z=""}=n,_=Boolean(H);return`
      <button
        type="button"
        ${V?`id="${E(V)}"`:""}
        role="switch"
        aria-checked="${_?"true":"false"}"
        aria-label="${E(k)}"
        class="zw-switch"
        ${A?`data-zw-switch="${E(A)}"`:""}
        ${Y?"disabled":""}
        ${z}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function P(O,I,u){let n=Array.isArray(O)?{options:O,value:I,action:u}:O||{},{options:V=[],value:H,action:k="pill",size:A="sm",className:Y=""}=n,z=A==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${E(Y)}" role="group">
        ${V.map((_)=>{let N=String(_.value)===String(H);return`
                  <button
                    type="button"
                    aria-pressed="${N?"true":"false"}"
                    class="btn ${z} btn-pill ${N?"btn-primary":"btn-secondary"}"
                    data-pill-action="${E(k)}"
                    data-pill-val="${E(_.value)}"
                  >
                    ${E(_.label)}
                  </button>
                `}).join("")}
      </div>
    `}function g(O,I,u){if(!O)return;let n=`[data-pill-action="${I}"]`;O.querySelectorAll(n).forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-pill-val");if(O.querySelectorAll(n).forEach((k)=>{let A=k===V;k.classList.toggle("btn-primary",A),k.classList.toggle("btn-secondary",!A),k.setAttribute("aria-pressed",A?"true":"false")}),typeof u==="function")u(H,V)})})}function x(O,I){if(!O)return()=>{};let u=(V=null)=>{O.querySelectorAll("[data-zw-select]").forEach((H)=>{if(V&&H.getAttribute("data-zw-select")===V)return;H.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),H.querySelector(".zw-popover")?.classList.remove("is-open")})},n=(V)=>{let H=V.target.closest("[data-zw-trigger]");if(H&&O.contains(H)){V.stopPropagation();let A=H.getAttribute("data-zw-trigger"),z=H.closest("[data-zw-select]")?.querySelector(".zw-popover"),_=!z?.classList.contains("is-open");u(_?A:null),H.setAttribute("aria-expanded",_?"true":"false"),z?.classList.toggle("is-open",_);return}let k=V.target.closest("[data-zw-action]");if(k&&O.contains(k)){let A=k.getAttribute("data-zw-action"),Y=k.getAttribute("data-zw-val"),z=k.closest("[data-zw-select]");if(z){let _=z.querySelector("[data-zw-label]"),N=k.querySelector("span")?.textContent||Y;if(_)_.textContent=N;z.querySelectorAll(".zw-option").forEach((J)=>{let K=J===k;J.classList.toggle("is-selected",K),J.setAttribute("aria-selected",K?"true":"false")}),z.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),z.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof I==="function")I(A,Y,k);return}if(!V.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",n),()=>document.removeEventListener("click",n)}var P0=null;function T(){if(typeof document==="undefined")return;if(P0)P0(),P0=null;let O=document.getElementById("modal-root");if(O)O.classList.remove("is-open"),O.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function v(O,I){if(typeof document==="undefined")return;T();let u=document.getElementById("modal-root");if(!u)return;u.innerHTML=`<div class="modal-panel">${O}</div>`,u.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let n=u.querySelector(".modal-panel"),V=(A)=>{if(A.target===u)T()},H=(A)=>{if(A.key==="Escape")T()};u.addEventListener("click",V),document.addEventListener("keydown",H),u.querySelectorAll("[data-modal-close]").forEach((A)=>{A.addEventListener("click",()=>T())});let k=typeof I==="function"?I(n,T):null;P0=()=>{if(u.removeEventListener("click",V),document.removeEventListener("keydown",H),typeof k==="function")k()}}function w({title:O,message:I,confirmLabel:u="Confirm",confirmTone:n="btn-primary",noteLabel:V="",notePlaceholder:H="",noteRequired:k=!1,defaultNote:A="",showSilentToggle:Y=!1,defaultSilent:z=!1,onConfirm:_}){let N=Boolean(z),J=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${E(O)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${I?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${E(I)}</p>`:""}
        ${V?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${E(V)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${E(A)}" placeholder="${E(H)}" ${k?"required":""} />
                   </label>`:""}
        ${Y?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${M({id:"zw-confirm-silent",checked:N,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${E(n)}">${E(u)}</button>
        </div>
      </form>
    `;v(J,(K)=>{let X=K.querySelector("#zw-confirm-silent");if(X)X.addEventListener("click",()=>{N=!N,X.setAttribute("aria-checked",N?"true":"false")});let h=K.querySelector("#zw-confirm-form"),j=K.querySelector("#zw-confirm-submit");h?.addEventListener("submit",async(Q)=>{Q.preventDefault();let f=K.querySelector("#zw-confirm-note"),B=f?f.value.trim():"";j.disabled=!0;try{await _({note:B,silent:N}),T()}catch(l){$(l?.message||"Action failed","error"),j.disabled=!1}})})}function $(O,I="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let n=I==="success"?"var(--success)":I==="error"?"var(--danger)":I==="warning"?"var(--warning)":"var(--accent)",V=document.createElement("div");V.className="surface",V.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",V.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${n};flex-shrink:0;"></span><span>${E(O)}</span>`,u.appendChild(V),setTimeout(()=>{V.style.opacity="0",setTimeout(()=>V.remove(),200)},3200)}var m2={dark:"#111318",light:"#F5F6F8"};function E0(){if(typeof window==="undefined")return"dark";try{let O=window.localStorage?.getItem("zwush_admin_theme");if(O==="light"||O==="dark")return O}catch{}return"dark"}function MI(O){let I=O==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",I),u.style.colorScheme=I;let n=document.querySelector('meta[name="theme-color"]');if(n)n.setAttribute("content",m2[I])}return I}function r0(O){let I=MI(O);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",I)}catch{}return I}function PI(){return MI(E0())}function SI(){let O=E0()==="light"?"dark":"light";return r0(O)}var a0=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var o=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),g2=Date.parse("2026-11-13T00:00:00+07:00"),v2=Date.parse("2026-12-12T00:00:00+07:00"),c=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),n0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),w0=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),xI=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function r(O){if(O===null||O===void 0||O==="")return Number.NaN;if(O instanceof Date)return O.getTime();if(typeof O==="number"){if(!Number.isFinite(O))return Number.NaN;return O<100000000000?O*1000:O}let I=String(O).trim();if(!I)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(I)){let u=Number(I);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(I)}function Y0(O){let I=new Date(O+25200000),u=I.getUTCFullYear(),n=String(I.getUTCMonth()+1).padStart(2,"0"),V=String(I.getUTCDate()).padStart(2,"0"),H=String(I.getUTCHours()).padStart(2,"0");return{year:u,month:n,day:V,hour:H,ym:`${u}-${n}`,ymd:`${u}-${n}-${V}`}}function d(O,I){if(!I||I<=0)return 0;return Math.round(O/I*1000)/10}function I0(O){if(!O||typeof O!=="object")return!0;let I=Number(O.tokenRateIdr)||0,u=Number(O.brlRateIdr)||0;if(I<=0)return!0;let n=Math.abs(I-1773.05)<0.05,V=u<=0||Math.abs(u-3120)<0.05;return n&&V}function t0(O){if(!O||I0(O))return{...o,tryRateIdr:O?.tryRateIdr!==void 0&&O?.tryRateIdr!==null?Number(O.tryRateIdr):o.tryRateIdr};return{brlRateIdr:Number(O.brlRateIdr)||o.brlRateIdr,tryRateIdr:O.tryRateIdr!==void 0&&O.tryRateIdr!==null?Number(O.tryRateIdr):o.tryRateIdr,minecoinRateIdr:Number(O.minecoinRateIdr)||o.minecoinRateIdr,tokenRateIdr:Number(O.tokenRateIdr)||o.tokenRateIdr}}function W0(O=[],I=null){let u=t0(I),n=Array.isArray(O)?O:[];if(n.length===0)return{...u,basis:"latest_default"};let V=n.map((N)=>({...N,_ts:r(N?.occurredAt)})).filter((N)=>Number.isFinite(N._ts)).sort((N,J)=>J._ts-N._ts),H=V.find((N)=>N.type==="FX_DEPOSIT"&&String(N.fxCurrency||"").toUpperCase()==="BRL"&&Number(N.fxIn)>0&&(Number(N.cashOut)>0||Number(N.capitalCostIdr)>0)),k=H?Math.round((Number(H.cashOut)||Number(H.capitalCostIdr))/Number(H.fxIn)*100)/100:u.brlRateIdr,A=V.find((N)=>N.type==="MINECOIN_BUY"&&Number(N.minecoinsIn)>0),Y=u.minecoinRateIdr;if(A){let J=V.filter((h)=>h.type==="MINECOIN_BUY"&&Number(h.minecoinsIn)>0&&A._ts-h._ts<=86400000&&A._ts-h._ts>=0),K=0,X=0;for(let h of J){let Q=String(h.fxCurrency||"").toUpperCase()==="BRL"&&Number(h.fxOut)>0?Number(h.fxOut)*k:Number(h.cashOut)>0?Number(h.cashOut):Number(h.capitalCostIdr)||0;if(Q>0)K+=Q,X+=Number(h.minecoinsIn)}if(X>0&&K>0)Y=Math.round(K/X*100)/100}let z=V.find((N)=>N.type==="TOKEN_CONVERT"&&Number(N.tokensIn)>0&&Number(N.minecoinsOut)>0),_=z?Math.round(Number(z.minecoinsOut)*Y/Number(z.tokensIn)*100)/100:Math.round(5990*Y/50*100)/100;return{brlRateIdr:k,tryRateIdr:u.tryRateIdr,minecoinRateIdr:Y,tokenRateIdr:_,basis:H||A||z?"latest_restock":"latest_default"}}function e0(O){if(!O)return c.ERA3;let I=String(O.id||"").trim();if(O.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(a0,I))return c.ERA1;let u=r(O.createdAt);if(!Number.isFinite(u))return c.ERA3;if(u<g2)return c.ERA1;if(u<v2)return c.ERA2;return c.ERA3}function u0(O,I=null){let u=e0(O),n=String(O?.id||"").trim(),V=Math.max(0,Number(O?.tokenCost)||0),H=Math.max(0,Math.round(Number(O?.totalNominal)||0)),k=0,A="era3_brazil",Y="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(a0,n))k=a0[n],A="excel",Y="Excel exact";else if(u.id==="ERA1")k=Math.round(V*1773.05),A="era1_turkey",Y="Era 1 TRY rate";else if(u.id==="ERA2")k=Math.round(V*5950),A="era2_bundle",Y="Rp 5.950/tok";else{let N=Number(I),J=Number.isFinite(N)&&N>0&&Math.abs(N-1773.05)>=0.05;k=Math.round(V*(J?N:4410.67)),A=J?"live_ledger":"era3_brazil",Y=J?"Live ledger":"Rp 4.411/tok"}let z=H-k,_=d(z,H);return{era:u,tokens:V,revenueIdr:H,cogsIdr:k,profitIdr:z,marginPercent:_,source:A,sourceLabel:Y}}function i2(O=[],I=null){let u={ERA1:{...c.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...c.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...c.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let Y of Array.isArray(O)?O:[]){if(Y?.status!=="SUCCESS")continue;let z=u0(Y,I),_=u[z.era.id];if(!_)continue;_.salesCount+=1,_.tokensSold+=z.tokens,_.grossRevenue+=z.revenueIdr,_.capitalCost+=z.cogsIdr,_.grossProfit+=z.profitIdr}let n=[u.ERA1,u.ERA2,u.ERA3].map((Y)=>({...Y,marginPercent:d(Y.grossProfit,Y.grossRevenue)})),V=(Y)=>{let z=Y.reduce((_,N)=>({salesCount:_.salesCount+N.salesCount,tokensSold:_.tokensSold+N.tokensSold,grossRevenue:_.grossRevenue+N.grossRevenue,capitalCost:_.capitalCost+N.capitalCost,grossProfit:_.grossProfit+N.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...z,marginPercent:d(z.grossProfit,z.grossRevenue)}},H=V([n[2]]),k=V([n[0],n[1]]),A=V(n);return{eras:n,activeTotal:H,archiveTotal:k,allTime:A}}function c2(O,I,u){let n=Y0(u);if(I==="all")return O;if(I==="year")return O.filter((V)=>{let H=r(V.createdAt);return Number.isFinite(H)&&Y0(H).year===n.year});if(I==="month")return O.filter((V)=>{let H=r(V.createdAt);return Number.isFinite(H)&&Y0(H).ym===n.ym});if(I==="week"){let V=Date.parse(`${n.ymd}T00:00:00+07:00`)-518400000;return O.filter((H)=>{let k=r(H.createdAt);return Number.isFinite(k)&&k>=V})}if(I==="day")return O.filter((V)=>{let H=r(V.createdAt);return Number.isFinite(H)&&Y0(H).ymd===n.ymd});return O}function b2(O,I,u=!1){let n=Y0(I),V=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(O==="day")return`Today (${n.ymd})`;if(O==="week")return"Last 7 Days";if(O==="month")return`Month (${n.ym})`;if(O==="year")return`Year (${n.year}) · ${V}`;return V}function R0(O,I=[],u=[]){let n=Array.isArray(O?.accountWallets)?O.accountWallets:[],V=n.length>0?n.filter((X)=>X.status!=="RETIRED"&&X.status!=="BANNED"):(Array.isArray(I)?I:[]).filter((X)=>X.status!=="RETIRED"&&X.status!=="BANNED"),H=Array.isArray(u)&&u.length>0?W0(u,O?.weightedRates):t0(O?.weightedRates),k=O?.assetValuation,A=k&&Number.isFinite(Number(k.brlCount))?Math.round(Number(k.brlCount)*100)/100:Math.round(V.reduce((X,h)=>X+(Number(h.brl)||0),0)*100)/100,Y=k&&Number.isFinite(Number(k.minecoinsCount))?Math.round(Number(k.minecoinsCount)):Math.round(V.reduce((X,h)=>X+(Number(h.minecoins)||0),0)),z=k&&Number.isFinite(Number(k.tokensCount))?Math.round(Number(k.tokensCount)):Math.round(V.reduce((X,h)=>X+(Number(h.tokens??h.tokenBalance)||0),0)),_=Math.round(V.reduce((X,h)=>X+(Number(h.costumeTokens)||0),0)),N=Math.round(A*H.brlRateIdr),J=Math.round(Y*H.minecoinRateIdr),K=Math.round(z*H.tokenRateIdr);return{activeAccountsCount:V.length,totalBrl:A,brlIdr:N,totalMinecoins:Y,minecoinsIdr:J,totalTokens:z,tokensIdr:K,totalCostumeTokens:_,totalValueIdr:N+J+K,rates:H}}function wI(O=[]){let I=(Array.isArray(O)?O:[]).filter((H)=>H?.status==="SUCCESS"&&e0(H).id==="ERA2").sort((H,k)=>(r(k.createdAt)||0)-(r(H.createdAt)||0)),u=I.reduce((H,k)=>H+Math.max(0,Number(k.tokenCost)||0),0),n=Math.ceil(u/20),V=I.map((H)=>{let k=Math.max(0,Number(H.tokenCost)||0),A=Math.round(k*5950);return{id:`win-${H.id}`,occurredAt:H.createdAt,type:"HIVE_SALE",description:`${H.itemName||"Hive Gift"} (${k} tok · COGS Rp ${A.toLocaleString("id-ID")})`,orderId:H.id,recipient:H.gamertag||null,accountName:H.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(H.totalNominal)||0)),cashOut:A,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:k}});if(n>0)V.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${n} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${n} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:n*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:n*2740,minecoinsOut:n*2635,tokensIn:n*20,tokensOut:0});return V}function RI(O,I=[],u="all",n={}){let V=typeof n==="number"?{nowMs:n,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:n?.nowMs??Date.now(),brazilEraOnly:Boolean(n?.brazilEraOnly),ledgerEntries:Array.isArray(n?.ledgerEntries)?n.ledgerEntries:[]},{nowMs:H,brazilEraOnly:k,ledgerEntries:A}=V,Y=(Array.isArray(I)?I:[]).filter((U)=>U?.status==="SUCCESS");if(Y.length===0)return O;let z=O&&typeof O==="object"?O:{},_=A.length>0?W0(A,z.weightedRates):t0(z.weightedRates),N=A.length>0||!I0(z.weightedRates)?_.tokenRateIdr:null,J=i2(Y,N),K=Array.isArray(z.categories)?z.categories.find((U)=>U.code==="HIVE"):null,X=Number(K?.salesCount)||0;if(!k&&X>Y.length&&Number(z.performance?.capitalCost)>0)return{...z,weightedRates:_,eraBreakdown:J,brazilEraOnly:k,eraReconciled:!0};let j=k?Y.filter((U)=>e0(U).id==="ERA3"):Y,Q=c2(j,u,H),f=0,B=0,l=0,b=new Map;for(let U of Q){let m=u0(U,N);f+=m.revenueIdr,B+=m.cogsIdr,l+=1;let N0=r(U.createdAt);if(!Number.isFinite(N0))continue;let z0=Y0(N0),e=u==="day"?`${z0.hour}:00`:u==="week"||u==="month"?z0.ymd.slice(5):z0.ym,B0=b.get(e)||{label:e,revenue:0,netProfit:0,sales:0};B0.revenue+=m.revenueIdr,B0.netProfit+=m.profitIdr,B0.sales+=1,b.set(e,B0)}let f0=(Array.isArray(z.categories)?z.categories:[]).find((U)=>U.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},c0=Number(f0.grossRevenue)||0,$I=Number(f0.capitalCost)||0,hI=Number(f0.salesCount)||0,b0=Number(z.performance?.opCost??z.opExpenses?.totalIdr)||0,p0=u==="all",L0=f+(p0?c0:0),WI=B+(p0?$I:0),d0=l+(p0?hI:0),ZI=L0-WI,jI=ZI-b0,B2=d0>0?Math.round(L0/d0):0,QI=new Map;for(let U of Array.isArray(z.monthlyMatrix)?z.monthlyMatrix:[])if(U?.month)QI.set(U.month,Number(U.opCost)||0);let o0=new Map;for(let U of j){let m=r(U.createdAt);if(!Number.isFinite(m))continue;let N0=Y0(m).ym,z0=u0(U,N),e=o0.get(N0)||{month:N0,grossRevenue:0,capitalCost:0,opCost:QI.get(N0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};e.grossRevenue+=z0.revenueIdr,e.capitalCost+=z0.cogsIdr,e.grossProfit+=z0.profitIdr,e.sales+=1,o0.set(N0,e)}let M2=Array.from(o0.values()).sort((U,m)=>m.month.localeCompare(U.month)).map((U)=>{let m=U.grossProfit-U.opCost;return{...U,netProfit:m,marginPercent:d(m,U.grossRevenue)}}),CI=Array.from(b.values()).sort((U,m)=>U.label.localeCompare(m.label)),q0=k?J.activeTotal:J.allTime,D0=q0.grossRevenue,qI=q0.capitalCost,GI=q0.grossProfit,$0=D0+c0,P2=qI+$I,UI=q0.salesCount+hI,TI=$0-P2,S2=Number(z.opExpenses?.totalIdr??b0)||0,x2=TI-S2,w2=[{code:"HIVE",label:"Hive Gifting",salesCount:q0.salesCount,grossRevenue:D0,capitalCost:qI,grossProfit:GI,marginPercent:d(GI,D0),revenueSharePercent:d(D0,$0)},{...f0,revenueSharePercent:d(c0,$0)}],s=z.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},yI=s.tokensIdr>0&&!I0(z.weightedRates)?s.tokensIdr:Math.round((Number(s.tokensCount)||0)*_.tokenRateIdr),FI=s.minecoinsIdr>0&&!I0(z.weightedRates)?s.minecoinsIdr:Math.round((Number(s.minecoinsCount)||0)*_.minecoinRateIdr),fI=s.brlIdr>0&&!I0(z.weightedRates)?s.brlIdr:Math.round((Number(s.brlCount)||0)*_.brlRateIdr),LI={...s,tokensIdr:yI,minecoinsIdr:FI,brlIdr:fI,totalIdr:yI+FI+fI},DI=Number(z.bankBalance)||0,l0=DI+LI.totalIdr;return{...z,weightedRates:_,assetValuation:LI,netWorth:l0,performance:{range:u,label:b2(u,H,k),grossRevenue:L0,capitalCost:WI,opCost:b0,grossProfit:ZI,netProfit:jI,marginPercent:d(jI,L0),salesCount:d0,aov:B2},chartBuckets:CI.length>0?CI:z.chartBuckets||[],monthlyMatrix:M2,categories:w2,ratios:{...z.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:UI>0?Math.round($0/UI):0,grossMargin:d(TI,$0),netMargin:d(x2,$0),cashLiquidityRatio:l0>0?d(DI,l0):z.ratios?.cashLiquidityRatio||0},eraBreakdown:J,brazilEraOnly:k,eraReconciled:!0}}var II=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var kI=new Set(["HIVE_SALE","REFUND_REVERSAL"]),vI=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],nI=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],iI=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],p2={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},K0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],HI=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function d2(O={},I={},u=""){let n=[],V=String(u||"").trim();for(let H of HI){let k=I[H.key];if(k===""||k===null||k===void 0)continue;let A=Math.round(Number(O?.[H.key])||0),Y=Math.max(0,Math.round(Number(k)||0)),z=Y-A;if(z===0)continue;n.push({type:"BANK_ADJUSTMENT",description:V?`${V} (${H.label})`:`Balance Sync: ${H.label} -> ${Z(Y)}`,accountName:null,paymentChannel:H.key,cashIn:z>0?z:0,cashOut:z<0?Math.abs(z):0})}return n}function o2(O,I="QRIS",u="BANK",n=""){let V=Math.round(Number(O)||0);if(V<=0)throw new Error("Transfer amount must be greater than Rp 0");let H=String(I||"QRIS").toUpperCase(),k=String(u||"BANK").toUpperCase();if(H===k)throw new Error("Source and destination channels must be different");let A=(z)=>HI.find((_)=>_.key===z)?.label||z,Y=String(n||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${Y} Out (${A(H)} -> ${A(k)})`,accountName:null,paymentChannel:H,cashIn:0,cashOut:V},{type:"BANK_ADJUSTMENT",description:`${Y} In (${A(H)} -> ${A(k)})`,accountName:null,paymentChannel:k,cashIn:V,cashOut:0}]}var l2=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],s2=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],r2={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function y(O){let I=Math.round(Number(O)||0);return I>0?I:0}function g0(O){let I=Number(O)||0;return I>0?Math.round(I*100)/100:0}function OI(O,I){if(!O)return"-";return`${O>0?"+":"-"}${I(Math.abs(O))}`}function Z0(O){if(!O)return"COIN_SALE";if(vI.some((I)=>I.id===O))return O;return p2[String(O).toLowerCase()]||"COIN_SALE"}function VI(O){let I=Z0(O);return I==="FX_DEPOSIT"||I==="PRIVE"||I==="BANK_ADJUST"?"BANK":"QRIS"}function mI(O,I){let u=Z0(O);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return I||"__NONE__"}function v0(O=[],I=[],u="filter"){let n=new Map;for(let k of[...O,...I]){let A=String(k?.gamertag||"").trim();if(!A||n.has(A.toLowerCase()))continue;n.set(A.toLowerCase(),{gamertag:A,status:String(k?.status||"ACTIVE").toUpperCase()})}let V=Array.from(n.values()).sort((k,A)=>{let Y=k.status==="RETIRED"||k.status==="BANNED"?1:0,z=A.status==="RETIRED"||A.status==="BANNED"?1:0;if(Y!==z)return Y-z;return k.gamertag.localeCompare(A.gamertag)}),H=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let k of V){let A=k.status==="RETIRED"||k.status==="BANNED";H.push({value:k.gamertag,label:u==="filter"?`Account: ${k.gamertag}${A?` (${k.status})`:""}`:`${k.gamertag}${A?` (${k.status})`:""}`})}return H}function cI(O){let I=String(O||"").trim();if(!I)return;let u=I;if(/^\d{4}-\d{2}-\d{2}$/.test(I))u=`${I}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(I))u=I.replace(/\s+/,"T");let n=new Date(u);if(Number.isNaN(n.getTime()))throw new Error("Invalid date/time selected");return n.toISOString()}function NI(O){let I=String(O||"").trim();if(!I||I==="__NONE__"||I==="ALL"||I==="-")return null;return I}function a2(O,I={}){let u=Z0(O),n=cI(I.backdate),V=NI(I.accountName),H=I.paymentChannel?String(I.paymentChannel).toUpperCase():null,k=n?{occurredAt:n}:{};switch(u){case"COIN_SALE":{let A=String(I.itemName||"").trim()||"Minecoins",Y=String(I.buyer||"").trim()||null,z=String(I.recipient||"").trim()||Y,_=y(I.cashIn),N=y(I.cashOut),J=y(I.minecoinsIn),K=y(I.minecoinsOut),X=y(I.capitalCostIdr),h=String(I.description||"").trim()||`${A}${Y?` -> ${Y}`:""}`;return{...k,type:"COIN_SALE",description:h,buyer:Y,recipient:z,itemName:A,accountName:V,paymentChannel:H||"QRIS",cashIn:_,cashOut:N,minecoinsIn:J,minecoinsOut:K,...N===0&&X>0?{capitalCostIdr:X}:{}}}case"FX_DEPOSIT":{let A=g0(I.fxIn),Y=y(I.cashOut),z=String(I.description||"").trim()||`DEPOSIT BRL (R$ ${A})`;return{...k,type:"FX_DEPOSIT",description:z,accountName:V,paymentChannel:H||"BANK",fxCurrency:"BRL",fxIn:A,cashOut:Y}}case"MINECOIN_BUY":{let A=y(I.minecoinsIn),Y=g0(I.fxOut),z=y(I.cashOut),_=String(I.description||"").trim()||`Buy ${C(A)} Minecoins`;return{...k,type:"MINECOIN_BUY",description:_,accountName:V,minecoinsIn:A,cashOut:z,fxCurrency:Y>0?"BRL":null,fxOut:Y}}case"TOKEN_CONVERT":{let A=y(I.tokensIn),Y=y(I.minecoinsOut),z=String(I.description||"").trim()||`${A} gift tokens`;return{...k,type:"TOKEN_CONVERT",description:z,accountName:V,tokensIn:A,minecoinsOut:Y}}case"GIVEAWAY":{let A=y(I.tokensOut),Y=y(I.cashOut),z=y(I.capitalCostIdr),_=String(I.recipient||"").trim()||null,N=String(I.description||"").trim()||"Giveaway / Promo";return{...k,type:"GIVEAWAY",description:N,accountName:V,recipient:_,tokensOut:A,cashOut:Y,...z>0?{capitalCostIdr:z}:{}}}case"OP_COST":{let A=y(I.cashOut),Y=y(I.minecoinsOut),z=String(I.description||"").trim()||"OP Cost";return{...k,type:"OP_COST",description:z,accountName:V,paymentChannel:H,cashOut:A,minecoinsOut:Y}}case"PRIVE":{let A=y(I.cashOut),Y=String(I.description||"").trim()||"Prive Withdrawal";return{...k,type:"PRIVE",description:Y,accountName:V,paymentChannel:H||"BANK",cashOut:A}}case"BANK_ADJUST":{let A=I.adjustKind||"CASHBACK_INTEREST",Y=y(I.amount),z=A==="BANK_OUT",_=A==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":A==="BANK_IN"||A==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",N=_==="CAPITAL_INJECTION"?"Capital Injection":_==="BANK_ADJUSTMENT"?z?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...k,type:_,description:String(I.description||"").trim()||N,accountName:V,paymentChannel:H||"BANK",cashIn:z?0:Y,cashOut:z?Y:0}}case"TOKEN_WRITE_OFF":{let A=y(I.tokensOut),Y=y(I.capitalCostIdr),z=String(I.description||"").trim()||"Token Write-Off";return{...k,type:"TOKEN_WRITE_OFF",description:z,accountName:V,tokensOut:A,...Y>0?{capitalCostIdr:Y}:{}}}}}function uI(O,I){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${O.map((u)=>`<button type="button" data-${I}="${E(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${E(u.label)}</button>`).join("")}
      </div>
    `}function t2(O){let I=Z0(O.mode),u=v0(O.accounts||[],O.wallets||[],"picker"),n=O.accountName||u.find((A)=>A.value!=="__NONE__")?.value||"__NONE__",V=O.paymentChannel||VI(I),H=Number(O.rates?.tokenRateIdr)||o.tokenRateIdr,k="";if(I==="COIN_SALE")k=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${uI(nI,"mc-preset")}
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
              ${G({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${G({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(I==="FX_DEPOSIT")k=`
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
              ${G({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${G({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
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
            ${G({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
          </div>
        `;else if(I==="TOKEN_CONVERT")k=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${uI(iI,"tok-preset")}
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
            ${G({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
          </div>
        `;else if(I==="GIVEAWAY")k=`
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
            ${G({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${E(C(Math.round(H)))} / tok).
          </div>
        `;else if(I==="OP_COST")k=`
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
              ${G({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${G({id:"ql-account",options:u,value:O.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(I==="PRIVE")k=`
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
            ${G({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
          </div>
        `;else if(I==="BANK_ADJUST"){let A=O.adjustKind||"CASHBACK_INTEREST";k=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${P({options:l2,value:A,action:"ql-adjust-kind"})}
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
            ${G({id:"ql-channel",options:K0,value:V,action:"ql-set-channel"})}
          </div>
        `}else if(I==="TOKEN_WRITE_OFF")k=`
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
              ${G({id:"ql-account",options:u,value:n,action:"ql-set-account"})}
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
          ${vI.map((A)=>`<button type="button" data-ql-mode="${E(A.id)}" class="btn btn-sm btn-pill ${I===A.id?"btn-primary":"btn-secondary"}">${E(A.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${k}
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
    `}function e2(O,I,u){let n=(V,H)=>{let k=O.querySelector(V);if(k)k.value=String(H)};if(I==="COIN_SALE")if(n("#ql-item",u.itemName),n("#ql-cash-out",u.idrCost),u.fxOut>0)n("#ql-mc-in",0),n("#ql-mc-out",u.minecoins);else n("#ql-mc-in",u.minecoins),n("#ql-mc-out",u.minecoins),n("#ql-cap-cost","");else if(I==="MINECOIN_BUY")n("#ql-mc-in",u.minecoins),n("#ql-cash-out",u.idrCost),n("#ql-fx-out",u.fxOut),n("#ql-desc",u.fxOut>0?`Buy ${C(u.minecoins)} Minecoins (BRL)`:`Buy ${C(u.minecoins)} Minecoins`)}function I1(O,I){let u=(n,V)=>{let H=O.querySelector(n);if(H)H.value=String(V)};u("#ql-tok-in",I.tokens),u("#ql-mc-out",I.minecoinsOut),u("#ql-desc",I.description)}function j0(O,I="COIN_SALE"){let{state:u}=O,n=Z0(I),H=v0(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((Y)=>Y.value!=="__NONE__")?.value||"__NONE__",k={mode:n,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:mI(n,H),paymentChannel:VI(n),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},A=()=>{let Y=t2(k);v(Y,(z)=>{let _=x(z,(K,X)=>{if(K==="ql-set-account")k.accountName=X;if(K==="ql-set-channel")k.paymentChannel=X});g(z,"ql-adjust-kind",(K)=>{k.adjustKind=K;let X=z.querySelector("#ql-desc");if(X){let h={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};X.value=h[K]||X.value}}),z.querySelector("#ql-set-now")?.addEventListener("click",()=>{let K=A0(new Date().toISOString()),X=z.querySelector("#ql-backdate");if(X)X.value=K;k.backdate=K}),z.querySelectorAll("[data-ql-mode]").forEach((K)=>{K.addEventListener("click",()=>{k.mode=Z0(K.getAttribute("data-ql-mode")),k.backdate=z.querySelector("#ql-backdate")?.value||"",k.paymentChannel=VI(k.mode),k.accountName=mI(k.mode,H),A()})}),z.querySelectorAll("[data-mc-preset]").forEach((K)=>{K.addEventListener("click",()=>{let X=nI.find((h)=>h.id===K.getAttribute("data-mc-preset"));if(!X)return;if(e2(z,k.mode,X),k.mode==="COIN_SALE"&&X.fxOut>0){let h=Number(k.rates?.minecoinRateIdr)||o.minecoinRateIdr,j=z.querySelector("#ql-cap-cost");if(j)j.value=String(Math.round(X.minecoins*h))}$(`Applied ${X.label}`,"info")})}),z.querySelectorAll("[data-tok-preset]").forEach((K)=>{K.addEventListener("click",()=>{let X=iI.find((h)=>h.id===K.getAttribute("data-tok-preset"));if(!X)return;I1(z,X),$(`Applied ${X.label}`,"info")})});let N=z.querySelector("#ql-form"),J=z.querySelector("#ql-submit");return N?.addEventListener("submit",async(K)=>{K.preventDefault();let X=(j)=>z.querySelector(j)?.value??"",h;try{h=a2(k.mode,{accountName:k.accountName,paymentChannel:k.paymentChannel,adjustKind:k.adjustKind,backdate:X("#ql-backdate"),buyer:X("#ql-buyer"),itemName:X("#ql-item"),description:X("#ql-desc"),recipient:X("#ql-recipient"),cashIn:X("#ql-cash-in"),cashOut:X("#ql-cash-out"),fxIn:X("#ql-fx-in"),fxOut:X("#ql-fx-out"),minecoinsIn:X("#ql-mc-in"),minecoinsOut:X("#ql-mc-out"),tokensIn:X("#ql-tok-in"),tokensOut:X("#ql-tok-out"),capitalCostIdr:X("#ql-cap-cost"),amount:X("#ql-amount")})}catch(j){$(j?.message||"Invalid input","error");return}if(h.type==="GIVEAWAY"&&h.tokensOut<=0&&h.cashOut<=0){$("Enter tokens out or cash out for giveaway","error");return}if(h.type==="OP_COST"&&h.cashOut<=0&&h.minecoinsOut<=0){$("Enter cash out or minecoins out for OP cost","error");return}J.disabled=!0;try{let j=await q("/api/admin/ledger",h);T();let Q=j?.entry?.orderId||j?.entry?.type||"Entry";if($(`Saved ${Q}`,"success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0})}catch(j){$(j?.message||"Failed saving ledger entry","error"),J.disabled=!1}}),_})};A()}var O1=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],u1=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],n1=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function m0(O){let I=String(O??"").trim();if(!I||I==="__NONE__")return null;return I}function V1(O={}){let I=String(O.description??"").trim();if(!I)throw new Error("Description is required");let u=cI(O.occurredAt),n=String(O.type??"").trim().toUpperCase(),V=String(O.paymentChannel??"").trim().toUpperCase(),H=String(O.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...n?{type:n}:{},description:I,orderId:m0(O.orderId),accountName:NI(O.accountName),paymentChannel:!V||V==="__NONE__"?null:V,cashIn:y(O.cashIn),cashOut:y(O.cashOut),fxCurrency:!H||H==="__NONE__"?null:H,fxIn:g0(O.fxIn),fxOut:g0(O.fxOut),minecoinsIn:y(O.minecoinsIn),minecoinsOut:y(O.minecoinsOut),tokensIn:y(O.tokensIn),tokensOut:y(O.tokensOut),capitalCostIdr:y(O.capitalCostIdr),buyer:m0(O.buyer),recipient:m0(O.recipient),itemName:m0(O.itemName)}}function k1(O={}){let I=v0(O.accounts||[],O.wallets||[],"picker"),u=NI(O.accountName);if(u&&!I.some((Y)=>Y.value===u))I.push({value:u,label:u});let n=u||"__NONE__",V=O.paymentChannel?String(O.paymentChannel).toUpperCase():"__NONE__",H=O.fxCurrency?String(O.fxCurrency).toUpperCase():"__NONE__",k=O.occurredAtLocal!==void 0?O.occurredAtLocal:A0(O.occurredAt),A=kI.has(O.type)&&Boolean(O.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${E(O.orderId||O.id||"")}</div>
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
              ${G({id:"el-type",options:O1,value:O.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${E(k)}" />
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
              ${G({id:"el-fx-currency",options:n1,value:H,action:"el-set-fx-currency"})}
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
              ${G({id:"el-account",options:I,value:n,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${G({id:"el-channel",options:u1,value:V,action:"el-set-channel"})}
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
    `}function bI(O,I,u){let n=kI.has(I.type)&&Boolean(I.orderId);w({title:n?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:n?`Removes "${I.description}" (${S(I.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${I.description}" (${S(I.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await O0(`/api/admin/ledger/${encodeURIComponent(I.id)}`),$("Ledger entry deleted","info"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function H1(O,I,{onDeletedOrSaved:u}={}){if(!I)return;let{state:n}=O,V={...I,accounts:n.accounts||[],wallets:n.financeSummary?.accountWallets||[],type:I.type||"OP_COST",accountName:I.accountName||"__NONE__",paymentChannel:I.paymentChannel||"__NONE__",fxCurrency:I.fxCurrency||"__NONE__",occurredAtLocal:A0(I.occurredAt)},H=k1(V);v(H,(k)=>{let A=x(k,(_,N)=>{if(_==="el-set-type")V.type=N;if(_==="el-set-account")V.accountName=N;if(_==="el-set-channel")V.paymentChannel=N;if(_==="el-set-fx-currency")V.fxCurrency=N});k.querySelector("#el-set-now")?.addEventListener("click",()=>{let _=A0(new Date().toISOString()),N=k.querySelector("#el-occurred-at");if(N)N.value=_;V.occurredAtLocal=_}),k.querySelector("#el-delete")?.addEventListener("click",()=>{T(),bI(O,I,u)});let Y=k.querySelector("#el-form"),z=k.querySelector("#el-submit");return Y?.addEventListener("submit",async(_)=>{_.preventDefault();let N=(K)=>k.querySelector(K)?.value??"",J;try{J=V1({occurredAt:N("#el-occurred-at"),type:V.type,description:N("#el-desc"),orderId:N("#el-order-id"),accountName:V.accountName,paymentChannel:V.paymentChannel,cashIn:N("#el-cash-in"),cashOut:N("#el-cash-out"),fxCurrency:V.fxCurrency,fxIn:N("#el-fx-in"),fxOut:N("#el-fx-out"),minecoinsIn:N("#el-mc-in"),minecoinsOut:N("#el-mc-out"),tokensIn:N("#el-tok-in"),tokensOut:N("#el-tok-out"),capitalCostIdr:N("#el-cap-cost"),buyer:N("#el-buyer"),recipient:N("#el-recipient"),itemName:N("#el-item")})}catch(K){$(K?.message||"Invalid input","error");return}if(z)z.disabled=!0;try{if(await p(`/api/admin/ledger/${encodeURIComponent(I.id)}`,J),T(),$("Ledger entry updated","success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(K){if($(K?.message||"Failed updating ledger entry","error"),z)z.disabled=!1}}),A})}function N1({tab:O="sync",channels:I={},fromChannel:u="QRIS",toChannel:n="BANK"}={}){let V={BANK:Math.round(Number(I?.BANK)||0),QRIS:Math.round(Number(I?.QRIS)||0)},H=V.BANK+V.QRIS,k=O==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${G({id:"bs-from",options:K0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${G({id:"bs-to",options:K0,value:n,action:"bs-set-to"})}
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
                            <div style="font-size:12.5px;font-weight:800;">${E(A.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${Z(V[A.key])} &middot; ${E(A.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${E(A.key)}"
                            data-bs-channel="${E(A.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${V[A.key]}"
                            aria-label="${E(A.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${Z(H)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${Z(H)}</strong></span>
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
    `}function zI(O,I="sync"){let u=O.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},n={tab:I==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},V=()=>{let H=N1({tab:n.tab,channels:u,fromChannel:n.fromChannel,toChannel:n.toChannel});v(H,(k)=>{let A=x(k,(N,J)=>{if(N==="bs-set-from")n.fromChannel=J;if(N==="bs-set-to")n.toChannel=J});k.querySelectorAll("[data-bs-tab]").forEach((N)=>{N.addEventListener("click",()=>{n.tab=N.getAttribute("data-bs-tab")||"sync",V()})}),k.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{T(),j0(O,"BANK_ADJUST")});let Y=()=>{let N=0;k.querySelectorAll("[data-bs-channel]").forEach((K)=>{N+=Math.max(0,Math.round(Number(K.value)||0))});let J=k.querySelector("#bs-new-total");if(J)J.textContent=Z(N)};return k.querySelectorAll("[data-bs-channel]").forEach((N)=>{N.addEventListener("input",Y)}),k.querySelector("#bs-sync-form")?.addEventListener("submit",async(N)=>{N.preventDefault();let J={};k.querySelectorAll("[data-bs-channel]").forEach((j)=>{J[j.getAttribute("data-bs-channel")]=j.value});let K=k.querySelector("#bs-sync-note")?.value||"",X=d2(u,J,K);if(X.length===0){$("All balances already match","info"),T();return}let h=k.querySelector("#bs-sync-submit");if(h)h.disabled=!0;try{for(let j of X)await q("/api/admin/ledger",j);if(T(),$(`Synced ${X.length} channel balance(s)`,"success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0})}catch(j){if($(j?.message||"Failed syncing balances","error"),h)h.disabled=!1}}),k.querySelector("#bs-transfer-form")?.addEventListener("submit",async(N)=>{N.preventDefault();let J=k.querySelector("#bs-transfer-amount")?.value,K=k.querySelector("#bs-transfer-note")?.value||"",X;try{X=o2(J,n.fromChannel,n.toChannel,K)}catch(j){$(j?.message||"Invalid transfer input","error");return}let h=k.querySelector("#bs-transfer-submit");if(h)h.disabled=!0;try{for(let j of X)await q("/api/admin/ledger",j);if(T(),$(`Recorded ${Z(Number(J))} transfer`,"success"),typeof O.refreshDashboardData==="function")await O.refreshDashboardData({quiet:!0})}catch(j){if($(j?.message||"Failed recording transfer","error"),h)h.disabled=!1}}),A})};V()}async function AI(O,I={}){let{state:u}=O,n=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")n.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")n.set("type",u.ledgerTypeFilter);if(n.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())n.set("search",u.ledgerSearch.trim());n.set("page",String(u.ledgerPage||1)),n.set("limit","25");let V=await F(`/api/admin/ledger?${n.toString()}`,I);if(u.ledgerEntries=Array.isArray(V.entries)?V.entries:[],u.ledgerPagination=V.pagination||{page:1,limit:25,total:0,totalPages:1},V.rates)u.ledgerRates=V.rates;return V}function z1(O,{readOnly:I=!1}={}){if(!O||O.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return O.map((u)=>{let n=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),V=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,H=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),k=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),A=u.fxCurrency==="TRY"&&V!==0,Y=u.fxCurrency==="BRL"&&V!==0,z=r2[u.type]||{label:u.type,cls:"badge-muted"},_=!I&&kI.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${z.cls}">${E(z.label)}</span>
                    ${_?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${E(u.orderId)}</strong>`:""}
                    ${A?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${Y?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${E(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${E(S(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${E(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${n>0?"var(--success)":n<0?"var(--danger)":"var(--text-muted)"};">
                  ${E(OI(n,Z))}
                </td>
                <td class="num-right mono" style="color:${Y?"var(--success)":"var(--text-muted)"};">
                  ${V===0?"-":`${V>0?"+":"-"}${E(C(Math.abs(V)))} ${E(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${H>0?"var(--accent-text)":H<0?"var(--warning)":"var(--text-muted)"};">
                  ${E(OI(H,C))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${k>0?"var(--success)":k<0?"var(--danger)":"var(--text-muted)"};">
                  ${E(OI(k,C))}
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
            `}).join("")}function gI(O,I){let u=(I.ledgerSearch||"").trim().toLowerCase(),n=I.ledgerTypeFilter||"ALL",V=n==="ALL"?null:new Set(n.split(",")),H=O.filter((N)=>{if(V&&!V.has(N.type))return!1;if(u){if(![N.description,N.orderId,N.accountName,N.recipient,N.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),k=25,A=H.length,Y=Math.max(1,Math.ceil(A/25)),z=Math.min(Y,Math.max(1,Number(I.ledgerPage)||1)),_=(z-1)*25;return{entries:H.slice(_,_+25),pagination:{page:z,limit:25,total:A,totalPages:Y}}}function pI(O){let{state:I}=O,u=v0(I.accounts||[],I.financeSummary?.accountWallets||[],"filter"),n=I.ledgerRates||I.financeSummary?.weightedRates,V=I.ledgerEntries||[],H=W0(V,n),k=R0(I.financeSummary,I.accounts,V),A=I.ledgerMethodTab||"BRAZIL",Y=wI(I.orders||[]),z=[{value:"BRAZIL",label:`Brazil Method (Live · ${C(I.ledgerPagination?.total??V.length)})`},{value:"WINDOWS",label:`Windows Bundle (${C(Y.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${C(II.length)})`}],_=V,N=I.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},J=A==="WINDOWS"||A==="TURKEY";if(A==="WINDOWS"){let K=gI(Y,I);_=K.entries,N=K.pagination}else if(A==="TURKEY"){let K=gI(II,I);_=K.entries,N=K.pagination}return`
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
              ${L.refresh}<span>${I.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${L.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${C(k.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${Z(k.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${E(Number(k.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(k.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${C(k.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(k.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${C(k.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(k.tokensIdr)}</div>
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
                       <strong class="mono" style="color:var(--success);">${Z(H.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${E(Number(H.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${E(Number(H.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${P({options:z,value:A,action:"ledger-method-tab"})}
          </div>

          ${A==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:A==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${G({id:"ledger-account",options:u,value:I.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${M({id:"switch-try-history",checked:Boolean(I.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${P({options:s2,value:I.ledgerTypeFilter||"ALL",action:"ledger-type"})}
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
                ${z1(_,{readOnly:J})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${N.page} of ${N.totalPages} &middot; ${C(N.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${N.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${N.page>=N.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function dI(O,I){let u=O.querySelector("#ledger-view-root");if(!u)return()=>{};let n=null,V=async()=>{let A=typeof document!=="undefined"?document.activeElement:null,Y=A?.id==="ledger-search-input",z=Y?A.selectionStart:null,_=Y?A.selectionEnd:null;I.state.ledgerLoading=!0;try{await AI(I)}catch(N){$(N?.message||"Failed loading ledger","error")}finally{if(I.state.ledgerLoading=!1,I.render(),Y){let N=O.querySelector("#ledger-search-input");if(N){if(N.focus(),z!==null&&_!==null)N.setSelectionRange(z,_)}}}},H=x(u,(A,Y)=>{if(A==="set-ledger-account")I.state.ledgerAccountFilter=Y,I.state.ledgerPage=1,V()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{j0(I,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{zI(I,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{w({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let A of xI)await q("/api/admin/ledger",A);if($("Logged Dec 12 Brazil batch (5 entries)","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else await V()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{V()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{I.state.ledgerShowTryHistory=!I.state.ledgerShowTryHistory,I.state.ledgerPage=1,V()}),g(u,"ledger-method-tab",(A)=>{I.state.ledgerMethodTab=A||"BRAZIL",I.state.ledgerPage=1,I.render()}),g(u,"ledger-type",(A)=>{if(I.state.ledgerTypeFilter=A,I.state.ledgerPage=1,(I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")V();else I.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(A)=>{if(I.state.ledgerSearch=A.target.value,I.state.ledgerPage=1,(I.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let Y=A.target.selectionStart,z=A.target.selectionEnd;I.render();let _=O.querySelector("#ledger-search-input");if(_){if(_.focus(),Y!==null&&z!==null)_.setSelectionRange(Y,z)}return}clearTimeout(n),n=setTimeout(()=>{V()},280)}),u.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((I.state.ledgerPage||1)>1)if(I.state.ledgerPage-=1,(I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")V();else I.render()}),u.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let Y=I.state.ledgerPagination?.totalPages||1;if((I.state.ledgerPage||1)<Y)I.state.ledgerPage=(I.state.ledgerPage||1)+1,V()}else I.state.ledgerPage=(I.state.ledgerPage||1)+1,I.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((A)=>{A.addEventListener("click",()=>{let Y=A.getAttribute("data-ledger-edit"),z=(I.state.ledgerEntries||[]).find((_)=>_.id===Y);if(!z)return;H1(I,z,{onDeletedOrSaved:V})})}),u.querySelectorAll("[data-ledger-del]").forEach((A)=>{A.addEventListener("click",()=>{let Y=A.getAttribute("data-ledger-del"),z=(I.state.ledgerEntries||[]).find((_)=>_.id===Y);if(!z)return;bI(I,z,V)})}),()=>{clearTimeout(n),H()}}function J0(O){return RI(O?.financeSummary||null,O?.orders||[],O?.financeRange||"all",{brazilEraOnly:Boolean(O?.brazilEraOnly),ledgerEntries:O?.ledgerEntries||[]})}var A1=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],E1=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],Y1=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function K1(O="all"){return{range:O,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function oI(O){if(O>=1e6)return`${(O/1e6).toFixed(1)}M`;if(O>=1000)return`${Math.round(O/1000)}k`;return String(Math.round(O))}function J1(O,I){if(!O||O.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(I!==null&&I!==void 0&&O[I])return{...O[I],idx:I};let u=0;for(let n=1;n<O.length;n++)if((O[n].revenue||0)>=(O[u].revenue||0))u=n;return{...O[u],idx:u}}function lI(O){let I=Number(O.revenue)||0,u=Number(O.netProfit)||0,n=I>0?Math.round(u/I*100):0;return`
      <span><strong>${E(O.label)}</strong> &middot; ${C(O.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${Z(I)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${Z(u)}</strong> (${n}%)</span>
      </span>
    `}function _1(O,I){let u=Array.isArray(O)&&O.length>0?O:[{label:"-",revenue:0,netProfit:0,sales:0}],n=Math.max(1e5,...u.map((X)=>Math.max(0,Number(X.revenue)||0))),V=u.length>14?30:48,H=Math.max(520,62+u.length*V),k=198,A=48,Y=30,z=152,_=(H-48-12)/u.length,N=Math.max(6,Math.min(15,Math.floor(_*0.34))),J=Math.max(24,Math.floor(_*0.92)),K=J1(u,I);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${H} 198" style="width:100%;min-width:${Math.min(H,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${H-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${H-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${H-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${E(oI(n))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${E(oI(n/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((X,h)=>{let j=48+_*h+_/2,Q=Math.max(0,Number(X.revenue)||0),f=Number(X.netProfit)||0,B=Q>0?Math.max(6,Math.round(Q/n*152)):3,l=f>0?Math.max(6,Math.round(f/n*152)):3,b=K.idx===h&&I!==null&&I!==void 0,XI=f<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${h}" style="cursor:pointer;">
                        <rect data-chart-bg="${h}" x="${j-J/2}" y="10" width="${J}" height="162" rx="8" fill="${b?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${j-N-1.5}" y="${166-B}" width="${N}" height="${B}" rx="3" fill="var(--accent)" opacity="${Q>0?0.92:0.24}"/>
                        <rect x="${j+1.5}" y="${166-l}" width="${N}" height="${l}" rx="3" fill="${XI}" opacity="${f!==0?0.92:0.24}"/>
                        <text x="${j}" y="190" text-anchor="middle" fill="${b?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${E(X.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${lI(K)}
        </div>
      </div>
    `}async function Q0(O,I={}){let{state:u}=O,n=u.financeRange||"all",V=await F(`/api/admin/finance/summary?range=${encodeURIComponent(n)}`,I);if(V.summary){u.financeSummary=V.summary,u.ledgerRates=V.summary.weightedRates||u.ledgerRates;let H=V.summary.monthlyMatrix||[];if(H.length>0&&(!u.priveMonth||!H.some((k)=>k.month===u.priveMonth)))u.priveMonth=H[0].month}return V}async function G0(O,I={}){let{state:u}=O,n=new URLSearchParams;if(n.set("range",u.financeRange||"all"),n.set("category",u.txCategoryFilter||"ALL"),n.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())n.set("search",u.txSearch.trim());n.set("page",String(u.txPage||1)),n.set("limit","25");let V=await F(`/api/admin/finance/transactions?${n.toString()}`,I);return u.txItems=Array.isArray(V.items)?V.items:[],u.txPagination=V.pagination||{page:1,limit:25,total:0,totalPages:1},V}function EI(O){let{state:I}=O,u=I.financeRange||"all",n=Boolean(I.brazilEraOnly),V=J0(I),H=V?.performance||K1(u),k=V?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${n?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${n?"Brazil Method Only (Dec 12+) · Show All":"All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${E(H.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${A1.map((A)=>{let Y=u===A.key;return`<button type="button" data-set-range="${A.key}" aria-pressed="${Y?"true":"false"}" class="btn btn-sm btn-pill ${Y?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${A.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${Z(H.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${Z(H.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${Z(H.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${H.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${Z(H.netProfit)} <span style="font-size:12px;">(${H.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${C(H.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${Z(H.aov)})</span>
            </div>
          </div>
        </div>

        ${_1(k,I.activeChartIdx)}
      </div>
    `}function YI(O,I,u){O.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{I.state.brazilEraOnly=!I.state.brazilEraOnly,I.state.activeChartIdx=null,I.render()}),O.querySelectorAll("[data-set-range]").forEach((V)=>{V.addEventListener("click",async()=>{let H=V.getAttribute("data-set-range");if(!H||H===I.state.financeRange)return;I.state.financeRange=H,I.state.activeChartIdx=null,I.state.txPage=1,I.state.financeLoading=!0;try{let k=[Q0(I)];if(typeof u==="function")k.push(u());await Promise.all(k)}catch(k){$(k?.message||"Failed loading range data","error")}finally{I.state.financeLoading=!1,I.render()}})});let n=(V)=>{let H=J0(I.state)?.chartBuckets||[];if(!H[V])return;I.state.activeChartIdx=V;let k=O.querySelector("#chart-readout-bar");if(k)k.innerHTML=lI({...H[V],idx:V});O.querySelectorAll("[data-chart-bg]").forEach((A)=>{let Y=Number(A.getAttribute("data-chart-bg"));A.setAttribute("fill",Y===V?"var(--accent-soft)":"transparent")})};O.querySelectorAll("[data-chart-idx]").forEach((V)=>{let H=Number(V.getAttribute("data-chart-idx"));V.addEventListener("click",()=>n(H)),V.addEventListener("mouseenter",()=>n(H))})}function X1(O){let I=O?.eraBreakdown?.eras||[{...c.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...c.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...c.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[I[2],I[1],I[0]].filter(Boolean),n=O?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(n?.salesCount>0)&&n?`<span class="badge badge-success mono">All Time: ${C(n.salesCount)} orders &middot; ${Z(n.grossRevenue)} &middot; ${n.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((H)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${H.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${H.badgeCls}">${E(H.shortLabel)}</span>
                        <span class="badge ${H.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${H.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${E(H.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${E(H.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${C(H.salesCount)} &middot; ${C(H.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${Z(H.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${Z(H.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${H.grossProfit>=0?"var(--success)":"var(--danger)"};">${Z(H.grossProfit)} (${H.marginPercent}%)</strong>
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
    `}function $1(O){let I=O?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(O?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${I.roi}%`:"INFINITE",sub:u>0?`On ${Z(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${I.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${I.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:Z(I.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${I.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${I.netMargin}%`,sub:"After OP & promo",color:I.netMargin>=0?"var(--success)":"var(--danger)"}].map((V)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${E(V.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${V.color};margin-top:3px;">${E(V.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${E(V.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function h1(O){let I=(O?.categories||[]).filter((n)=>n.code==="HIVE"||n.code==="COIN");return`
      <div class="grid-2">
        ${(I.length>0?I:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((n)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${n.code==="HIVE"?"badge-accent":"badge-success"}">${E(n.code)}</span>
                        <strong style="font-size:14px;">${E(n.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${C(n.salesCount)} sales &middot; ${n.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${Z(n.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${Z(n.capitalCost)}</span>
                      <strong style="color:var(--success);">+${Z(n.grossProfit)} (${n.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function W1(O){let I=O?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
              ${C(I.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${Z(I.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${C(I.tokenWriteOffTokens)} tok (${I.tokenWriteOffCount})</span>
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
                                    ${E(S(u.occurredAt))}
                                    ${u.accountName?` &middot; ${E(u.accountName)}`:""}
                                    ${u.recipient?` &middot; &rarr; ${E(u.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${Z(u.costIdr)}</strong>
                                  ${u.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${C(u.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Z1(O,I){let u=O.txItems||[],n=O.txPagination||{page:1,limit:25,total:0,totalPages:1},V=I?.weightedRates,H=V&&!I0(V)?Number(V.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${P({options:E1,value:O.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${G({id:"tx-method",options:Y1,value:O.txMethodFilter||"ALL",action:"set-tx-method"})}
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((k)=>{let Y=k.category==="HIVE"?u0({id:k.orderId,createdAt:k.occurredAt,tokenCost:k.tokenCost,totalNominal:k.grossRevenue},H):null,z=Y?Y.cogsIdr:k.capitalCostIdr,_=Y?Y.profitIdr:k.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${E(k.orderId)}</strong>
                                        <span class="badge ${k.category==="HIVE"?"badge-accent":"badge-success"}">${E(k.category)}</span>
                                        ${Y?`<span class="badge ${Y.era.badgeCls}">${E(Y.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${E(S(k.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${E(k.buyer)}</strong>
                                      ${k.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${E(k.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${E(k.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${k.accountName?E(k.accountName):"-"}
                                        ${k.tokenCost>0?` &middot; ${C(k.tokenCost)} tok`:""}
                                        ${k.minecoinsOut>0?` &middot; ${C(k.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${E(k.paymentChannel)}</td>
                                    <td class="num-right mono">${Z(k.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${Z(z)}</td>
                                    <td class="num-right mono" style="color:${_>=0?"var(--success)":"var(--danger)"};font-weight:800;">${Z(_)}</td>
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
              ${L.refresh}<span>${I.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${L.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${EI(O)}
        ${X1(u)}
        ${$1(u)}
        ${h1(u)}
        ${W1(u)}
        ${Z1(I,u)}
      </div>
    `}function rI(O,I){let u=O.querySelector("#finance-view-root");if(!u)return()=>{};let n=null,V=async()=>{let k=typeof document!=="undefined"?document.activeElement:null,A=k?.id==="tx-search-input",Y=A?k.selectionStart:null,z=A?k.selectionEnd:null;I.state.txLoading=!0;try{await G0(I)}catch(_){$(_?.message||"Failed loading transactions","error")}finally{if(I.state.txLoading=!1,I.render(),A){let _=O.querySelector("#tx-search-input");if(_){if(_.focus(),Y!==null&&z!==null)_.setSelectionRange(Y,z)}}}};YI(u,I,()=>G0(I));let H=x(u,(k,A)=>{if(k==="set-tx-method")I.state.txMethodFilter=A,I.state.txPage=1,V()});return g(u,"tx-category",(k)=>{I.state.txCategoryFilter=k,I.state.txPage=1,V()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{I.state.financeLoading=!0;try{await Promise.all([Q0(I),G0(I)]),$("Finance synced","success")}catch(k){$(k?.message||"Failed syncing finance","error")}finally{I.state.financeLoading=!1,I.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((k)=>{k.addEventListener("click",()=>{j0(I,k.getAttribute("data-open-quicklog"))})}),u.querySelector("#tx-search-input")?.addEventListener("input",(k)=>{I.state.txSearch=k.target.value,I.state.txPage=1,clearTimeout(n),n=setTimeout(()=>{V()},280)}),u.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((I.state.txPage||1)>1)I.state.txPage-=1,V()}),u.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let k=I.state.txPagination?.totalPages||1;if((I.state.txPage||1)<k)I.state.txPage=(I.state.txPage||1)+1,V()}),()=>{clearTimeout(n),H()}}var V0=50;function j1(O,I=[]){if(!O||!Array.isArray(I))return!1;return I.some((u)=>u?.type==="PRIVE"&&(u.orderId===O||String(u.description||"").includes(O)))}function aI(O,I,u){let n=String(I||"").trim();if(!n)return u;if(!O||n.includes(O))return n;return`${n} (${O})`}var Q1=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function C0(O){if(!O)return!1;return O.status==="REFUND_REQUESTED"||Boolean(O.refundRequestedAt)&&O.status!=="REFUNDED"&&O.status!=="SUCCESS"}function eI(O){if(!O)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(O.status)||C0(O)}function U0(O=[]){return O.filter(eI).length}var tI={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function I2(O){let I=[h0(O.status)];if(C0(O)&&O.status!=="REFUND_REQUESTED")I.push('<span class="badge badge-danger">REFUND REQ</span>');return I.join("")}function C1(O){let I=O.orderFilter||"ALL",u=(O.orderSearch||"").trim().toLowerCase(),n=O.orderSort||"NEEDS_FIRST";return[...O.orders.filter((H)=>{if(I==="NEEDS_ACTION"){if(!eI(H))return!1}else if(I==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(H.status))return!1}else if(I==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(H.status))return!1}else if(I==="REFUND_REQUESTED"){if(!C0(H))return!1}else if(I!=="ALL"&&H.status!==I)return!1;if(u){if(![H.id,H.gamertag,H.itemName,H.platformUserId,H.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((H,k)=>{let A=new Date(H.createdAt||0).getTime()||0,Y=new Date(k.createdAt||0).getTime()||0;if(n==="HIGHEST")return(Number(k.totalNominal)||0)-(Number(H.totalNominal)||0)||Y-A;if(n==="NEEDS_FIRST"){let z=C0(H)&&H.status!=="REFUND_REQUESTED"?2:tI[H.status]||9,_=C0(k)&&k.status!=="REFUND_REQUESTED"?2:tI[k.status]||9;return z-_||Y-A}return Y-A})}function q1(O,I={}){let u=[],n=O.status,V=j1(O.id,I.ledgerEntries);if(n==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${E(O.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${E(O.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${E(O.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))u.push(`<button type="button" data-order-act="retry" data-order-id="${E(O.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${E(O.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${E(O.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((C0(O)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(n))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(n))u.push(`<button type="button" data-order-act="refund" data-order-id="${E(O.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))u.push(`<button type="button" data-order-act="cancel" data-order-id="${E(O.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(n==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),V)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(O.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${E(O.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function O2(O){let I=O?.ledgerEntries||[],u=O?.ledgerRates||O?.financeSummary?.weightedRates;if(I.length>0)return W0(I,u).tokenRateIdr;if(!u||I0(u))return null;return Number(u.tokenRateIdr)||null}function u2(O,I){if(!O)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(I.orderActionSilent),n=u0(O,O2(I));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${E(O.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${E(O.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${n.era.badgeCls}">${E(n.era.shortLabel)}</span>
          ${I2(O)}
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
          <span class="mono">${E(S(O.createdAt))}</span>
        </div>
      </div>

      ${O.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${E(O.failureReason)}</div>`:""}
      ${O.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${E(S(O.refundRequestedAt))}): ${E(O.refundRequestedReason)}</div>`:""}
      ${O.refundNote||O.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${O.refundNote?`Refund Note: ${E(O.refundNote)}`:`Cancel Reason: ${E(O.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${M({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${q1(O,I)}
      </div>
    `}function n2(O){let I=C1(O),u=Math.max(V0,Number(O.orderVisibleCount)||V0),n=I.slice(0,u),V=I.find((A)=>A.id===O.selectedOrderId)||n[0]||null;if(V&&O.selectedOrderId!==V.id)O.selectedOrderId=V.id;if(I.length===0)return`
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
          ${n.map((A)=>{let Y=V&&V.id===A.id,z=u0(A,H);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${Y?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${E(A.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${E(A.id)}</strong>
                            ${I2(A)}
                            <span class="badge ${z.era.badgeCls}">${E(z.era.shortLabel)}</span>
                            <span class="badge badge-muted">${E(A.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${E(A.itemName)} &rarr; <span style="color:var(--accent-text);">${E(A.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${E(S(A.createdAt))} &middot; ${E(A.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${Z(A.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(A.tokenCost||0)} tok &middot; COGS ${Z(z.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${z.profitIdr>=0?"var(--success)":"var(--danger)"};">${z.profitIdr>=0?"+":""}${Z(z.profitIdr)} (${z.marginPercent}%)</div>
                        </div>
                      </div>
                      ${A.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${E(A.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${E(A.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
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
    `}function G1(O){let I=String(O?.orderId||O?.id||"").trim(),u=I.startsWith("HIVE-");return{id:I,platform:u?"manual_excel":"whatsapp",platformUserId:O.buyer||"-",gamertag:O.recipient||O.buyer||"-",itemName:O.itemName||"Hive Gift",tokenCost:Number(O.tokenCost)||0,uniqueCode:0,totalNominal:Number(O.grossRevenue)||0,capitalCostIdr:Number(O.capitalCostIdr)||0,fulfilledAccountGamertag:O.accountName||null,status:"SUCCESS",createdAt:O.occurredAt}}async function a(O,I={}){let[u,n]=await Promise.all([F("/api/orders?limit=50",I),F("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",I).catch(()=>null)]),V=[],H=new Set;for(let k of Array.isArray(u?.orders)?u.orders:[]){if(!k?.id||H.has(k.id))continue;H.add(k.id),V.push(k)}if(n&&Array.isArray(n.items)){let k=[...n.items],A=Math.min(20,Math.max(1,Number(n.pagination?.totalPages)||1));if(A>1){let Y=[];for(let _=2;_<=A;_+=1)Y.push(F(`/api/admin/finance/transactions?range=all&category=HIVE&page=${_}&limit=200`,I).catch(()=>null));let z=await Promise.all(Y);for(let _ of z)if(Array.isArray(_?.items))k.push(..._.items)}for(let Y of k){let z=String(Y?.orderId||Y?.id||"").trim();if(!z||H.has(z))continue;H.add(z),V.push(G1(Y))}}return O.state.orders=V,O.state.orders}function V2(O){let{state:I}=O,u=U0(I.orders),n=[{value:"ALL",label:`All (${I.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${u})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],V=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${L.refresh}<span>${I.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${P({options:n,value:I.orderFilter||"ALL",action:"order-filter"})}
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
            ${G({id:"order-sort",options:V,value:I.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${n2(I)}
        </div>
      </div>
    `}function U1(O,I){let u=Boolean(I.state.orderActionSilent),n=`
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
          ${M({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;v(n,(V)=>{let H=V.querySelector("#edit-gamertag-input");H?.focus(),H?.select();let k=V.querySelector("#switch-fixtag-silent");k?.addEventListener("click",()=>{u=!u,k.setAttribute("aria-checked",u?"true":"false")});let A=V.querySelector("#edit-gamertag-form"),Y=V.querySelector("#btn-save-gamertag");A?.addEventListener("submit",async(z)=>{z.preventDefault();let _=(H?.value||"").trim();if(!Q1.test(_)){$("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}Y.disabled=!0;try{await q(`/api/orders/${encodeURIComponent(O.id)}/update-gamertag`,{gamertag:_,silent:u}),T(),$(`Updated gamertag for ${O.id} to ${_}`,"success"),await a(I),I.render()}catch(N){$(N?.message||"Failed updating gamertag","error"),Y.disabled=!1}})})}function T1(O,I){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${u2(O,I.state)}
      </div>
    `;v(u,(n)=>{n.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(V)=>{I.state.orderActionSilent=!I.state.orderActionSilent,V.currentTarget.setAttribute("aria-checked",I.state.orderActionSilent?"true":"false")}),n.querySelectorAll("[data-order-act]").forEach((V)=>{V.addEventListener("click",()=>{let H=V.getAttribute("data-order-act"),k=V.getAttribute("data-order-id");T(),k2(k,H,I)})})})}async function k2(O,I,u){let n=u.state.orders.find((H)=>H.id===O);if(!n)return;let V=Boolean(u.state.orderActionSilent);if(I==="fixtag"){U1(n,u);return}if(I==="retry"){try{await q(`/api/orders/${encodeURIComponent(n.id)}/retry`,{silent:V}),$(`Order ${n.id} re-enqueued for gifting`,"success"),await a(u),u.render()}catch(H){$(H?.message||"Retry failed","error")}return}if(I==="paid"){w({title:`Mark ${n.id} Paid?`,message:`This records manual payment for ${n.itemName} (${Z(n.totalNominal)}) and queues gifting to ${n.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:V,onConfirm:async({silent:H})=>{if(await q(`/api/orders/${encodeURIComponent(n.id)}/paid`,{silent:H}),$(`Order ${n.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(I==="paid_prive"){w({title:`Mark ${n.id} Paid as Prive?`,message:`Marks ${n.id} (${Z(n.totalNominal)}) as paid & queues gifting to ${n.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${n.id})`,showSilentToggle:!0,defaultSilent:V,onConfirm:async({note:H,silent:k})=>{await q(`/api/orders/${encodeURIComponent(n.id)}/paid`,{silent:k});let A=Math.max(0,Math.round(Number(n.totalNominal)||0));if(A>0)await q("/api/admin/ledger",{type:"PRIVE",description:aI(n.id,H,`Prive (Skipped Payment · ${n.id})`),accountName:null,paymentChannel:"QRIS",cashOut:A});if($(`Order ${n.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(I==="mark_prive"){w({title:`Mark ${n.id} as Prive?`,message:`Logs a Prive offset of ${Z(n.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${n.id} · skipped payment)`,onConfirm:async({note:H})=>{let k=Math.max(0,Math.round(Number(n.totalNominal)||0));if(k>0)await q("/api/admin/ledger",{type:"PRIVE",description:aI(n.id,H,`Prive (Order ${n.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:k});if($(`Logged ${n.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(I==="complete"){w({title:`Complete ${n.id} Manually?`,message:`Marks ${n.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:V,onConfirm:async({silent:H})=>{await q(`/api/orders/${encodeURIComponent(n.id)}/manual-complete`,{silent:H}),$(`Order ${n.id} marked SUCCESS`,"success"),await a(u),u.render()}});return}if(I==="refund"){w({title:`Mark ${n.id} Refunded?`,message:`Marks ${n.id} (${Z(n.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:V,onConfirm:async({note:H,silent:k})=>{await q(`/api/orders/${encodeURIComponent(n.id)}/refund`,{note:H||void 0,silent:k}),$(`Order ${n.id} marked REFUNDED`,"info"),await a(u),u.render()}});return}if(I==="cancel")w({title:`Cancel ${n.id}?`,message:`Cancels order ${n.id} (${n.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:V,onConfirm:async({note:H,silent:k})=>{await q(`/api/orders/${encodeURIComponent(n.id)}/cancel`,{reason:H||"Cancelled by admin",force:!0,silent:k}),$(`Order ${n.id} cancelled`,"info"),await a(u),u.render()}})}function H2(O,I){let u=O.querySelector("#orders-view-root");if(!u)return()=>{};let n=u.querySelector("#orders-results"),V=()=>{if(n)n.innerHTML=n2(I.state)},H=x(u,(z,_)=>{if(z==="set-order-sort")I.state.orderSort=_,I.state.orderVisibleCount=V0,V()});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{I.state.ordersLoading=!0,I.render();try{await a(I),$("Orders synced","success")}catch(z){$(z?.message||"Failed loading orders","error")}finally{I.state.ordersLoading=!1,I.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((z)=>{z.addEventListener("click",()=>{I.state.orderFilter=z.getAttribute("data-pill-val"),I.state.orderVisibleCount=V0,I.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(z)=>{I.state.orderSearch=z.target.value,I.state.orderVisibleCount=V0,V()});let Y=(z)=>{let _=z.target.closest("[data-orders-more]");if(_){let h=_.getAttribute("data-orders-more");if(h==="ALL")I.state.orderVisibleCount=Math.max(V0,(I.state.orders||[]).length);else{let j=Math.max(V0,Number(I.state.orderVisibleCount)||V0);I.state.orderVisibleCount=j+(Number(h)||50)}V();return}let N=z.target.closest("[data-inspect-order]");if(N){let h=N.getAttribute("data-inspect-order");I.state.selectedOrderId=h;let j=I.state.orders.find((Q)=>Q.id===h);if(j)T1(j,I);return}let J=z.target.closest("[data-order-act]");if(J){let h=J.getAttribute("data-order-act"),j=J.getAttribute("data-order-id");k2(j,h,I);return}let K=z.target.closest("[data-zw-switch='toggle-order-silent']");if(K){I.state.orderActionSilent=!I.state.orderActionSilent,K.setAttribute("aria-checked",I.state.orderActionSilent?"true":"false");return}let X=z.target.closest("[data-select-order]");if(X&&!z.target.closest("button"))I.state.selectedOrderId=X.getAttribute("data-select-order"),V()};return n?.addEventListener("click",Y),()=>{H(),n?.removeEventListener("click",Y)}}var i0=o;function k0(O){return Number(O||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function y1(O=[]){let I=(Array.isArray(O)?O:[]).slice(-12).map((A)=>Math.max(0,Number(A.revenue)||0));if(I.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let u=Math.max(1,...I),n=I.map((A,Y)=>{let z=8+Y/(I.length-1)*244,_=52-A/u*40;return{x:Math.round(z*10)/10,y:Math.round(_*10)/10}}),V=n.map((A,Y)=>`${Y===0?"M":"L"}${A.x},${A.y}`).join(" "),H=`${V} L252,58 L8,58 Z`,k=n[n.length-1];return`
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
    `}function N2(O,I,u,n){let V=Math.max(1,Math.min(500,Math.round(Number(O)||5))),H=Math.max(1000,Math.round(Number(u)||w0.baseTokenPriceIdr)),k=n===""||n===null||n===void 0?w0.discountPercent:Number(n),A=Number.isFinite(k)?Math.max(0,Math.min(90,Math.round(k*10)/10)):w0.discountPercent,Y=Math.round(H*(1-A/100)),z=Number(I)||i0.tokenRateIdr,_=V*H,N=V*Y,J=Math.round(N*0.9),K=Math.round(V*z),X=N-K,h=N>0?Math.round(X/N*100):0;return{cleanQty:V,cleanBasePrice:H,cleanDiscount:A,unitSellPrice:Y,effectiveRate:z,baseTotal:_,finalPrice:N,specialPrice:J,capitalCost:K,estProfit:X,estMargin:h}}function z2(O){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${Z(O.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${Z(O.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${O.cleanDiscount}%)</span><strong>${Z(O.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${Z(O.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${E(k0(O.effectiveRate))}/tok)</span><span>${Z(O.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${O.estProfit>=0?"var(--success)":"var(--danger)"};">${Z(O.estProfit)} (${O.estMargin}%)</strong></div>
    `}function A2(O,I){let u=(O||[]).find((k)=>k.month===I)||(O||[])[0]||{month:"No Data",netProfit:0},n=Number(u.netProfit)||0,V=n>0?Math.round(n*0.7):0,H=n-V;return{month:u.month,net:n,prive70:V,retained30:H}}function E2(O){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${Z(O.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${Z(O.retained30)}</div>
      </div>
    `}function F1(O,I){let u=I?.accountWallets||(O.accounts||[]).filter((k)=>k.status!=="RETIRED"&&k.status!=="BANNED").map((k)=>({id:k.id,gamertag:k.gamertag,status:k.status,brl:0,tryHist:0,minecoins:0,tokens:k.tokenBalance||0,costumeTokens:k.costumeTokens||0})),n=I?.weightedRates||i0,V=I?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:u.reduce((k,A)=>k+(Number(A.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},H=R0(I,O.accounts,O.ledgerEntries);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
            <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${C(H.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
          </div>
          <span class="badge badge-accent mono">Total Stock: ${Z(H.totalValueIdr)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${E(k0(H.totalBrl))}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(H.brlIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">${C(H.totalMinecoins)} MC</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(H.minecoinsIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--accent-text);margin-top:2px;">${C(H.totalTokens)} tok</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(H.tokensIdr)}</div>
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
                                    <strong class="mono" style="font-size:15px;">${E(k.gamertag)}</strong>
                                    ${h0(k.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${k.costumeTokens>0?`${C(k.costumeTokens)} costume &middot; `:""}TRY Hist: ${C(k.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${E(k0(k.brl))}</div>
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
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${C(V.minecoinsCount)} &times; Rp ${E(k0(n.minecoinRateIdr))})</span></span>
              <strong class="mono">${Z(V.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${C(V.tokensCount)} &times; Rp ${E(k0(n.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${Z(V.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${E(k0(V.brlCount))} &times; Rp ${E(k0(n.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${Z(V.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${n.tryRateIdr!==null&&n.tryRateIdr!==void 0?`Rp ${E(k0(n.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${Z(V.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function f1(O,I){let u=I?.monthlyMatrix||[],n=I?.weightedRates?.tokenRateIdr||i0.tokenRateIdr,V=N2(O.calcTokenQty,n,O.calcBaseTokenPrice,O.calcDiscountPercent),H=A2(u,O.priveMonth),k=u.length>0?u.map((A)=>({value:A.month,label:`${A.month} · Net ${Z(A.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                                      <td style="font-family:var(--font-sans);font-weight:700;">${E(A.month)} (${C(A.sales)})</td>
                                      <td class="num-right">${Z(A.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${Z(A.opCost)}</td>
                                      <td class="num-right" style="color:${A.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${Z(A.netProfit)}</td>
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
              <span id="calc-rate-badge" class="badge badge-accent mono">${Z(V.unitSellPrice)} / tok (-${V.cleanDiscount}%)</span>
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
            ${G({id:"prive-month",options:k,value:H.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${E2(H)}
            </div>
          </div>
        </div>
      </div>
    `}function Y2(O){let{state:I}=O,u=J0(I),n=U0(I.orders||[]),V=u?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},H=[{name:"BANK",tag:"m-Banking",amount:V.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:V.QRIS||0,color:"var(--success)"},{name:"Capital Injected",tag:"Equity",amount:u?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:u?.totalWithdrawn||0,color:"var(--warning)"}],k=Boolean(u)&&Math.round(Number(u.bankBalance)||0)===0;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${n>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${L.bell}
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
              ${y1(u?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${Z(u?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${H.map((A)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${E(A.name)}</span>
                          <span>${E(A.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${A.color};margin-top:3px;">${Z(A.amount)}</div>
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
                ${L.refresh}<span>${I.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${EI(O)}
        ${F1(I,u)}
        ${f1(I,u)}
      </div>
    `}function K2(O,I){let u=O.querySelector("#home-view-root");if(!u)return()=>{};YI(u,I);let n=x(u,(Y,z)=>{if(Y==="set-prive-month"){I.state.priveMonth=z;let _=A2(J0(I.state)?.monthlyMatrix||[],z),N=u.querySelector("#prive-calc-results");if(N)N.innerHTML=E2(_)}});u.querySelectorAll("[data-open-quicklog]").forEach((Y)=>{Y.addEventListener("click",()=>{j0(I,Y.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((Y)=>{Y.addEventListener("click",()=>{zI(I,Y.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{I.state.financeLoading=!0;try{await Q0(I),$("Vault summary synced","success")}catch(Y){$(Y?.message||"Failed syncing vault summary","error")}finally{I.state.financeLoading=!1,I.render()}});let V=(Y,z,_)=>{let N=J0(I.state)?.weightedRates?.tokenRateIdr||i0.tokenRateIdr,J=N2(Y??I.state.calcTokenQty,N,z??I.state.calcBaseTokenPrice,_??I.state.calcDiscountPercent);I.state.calcTokenQty=J.cleanQty,I.state.calcBaseTokenPrice=J.cleanBasePrice,I.state.calcDiscountPercent=J.cleanDiscount;let K=u.querySelector("#calc-token-qty");if(K&&Number(K.value)!==J.cleanQty)K.value=String(J.cleanQty);let X=u.querySelector("#calc-rate-badge");if(X)X.textContent=`${Z(J.unitSellPrice)} / tok (-${J.cleanDiscount}%)`;let h=u.querySelector("#price-calc-results");if(h)h.innerHTML=z2(J)};u.querySelectorAll("[data-qty-step]").forEach((Y)=>{Y.addEventListener("click",()=>{let z=Number(Y.getAttribute("data-qty-step"))||0;V((Number(I.state.calcTokenQty)||5)+z)})});let H=u.querySelector("#calc-token-qty");return H?.addEventListener("input",(Y)=>{let z=Number(Y.target.value);if(!Number.isFinite(z)||z<1)return;V(z)}),H?.addEventListener("blur",()=>{V(I.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",(Y)=>{let z=Number(Y.target.value);if(!Number.isFinite(z)||z<1000)return;V(I.state.calcTokenQty,z,I.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",(Y)=>{let z=Number(Y.target.value);if(!Number.isFinite(z)||z<0||z>90)return;V(I.state.calcTokenQty,I.state.calcBaseTokenPrice,z)}),()=>{n()}}var L1=5242880,D1=new Set(["image/jpeg","image/png","image/webp"]),KI="https://zwush.store",J2=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],B1=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function Z2(O){return String(O||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function T0(O={},I=KI){let u=String(I||KI).trim().replace(/\/+$/,"")||KI,n=String(O?.targetMode||"ITEM").toUpperCase(),V=new URLSearchParams;if(n==="ITEM"){let A=String(O?.itemName||"").trim();if(A)V.set("item",A)}else if(n==="BANNER"){let A=String(O?.bannerId||"1").trim()||"1";V.set("banner",A)}else if(n==="CATEGORY"){let A=String(O?.category||"").trim(),Y=String(O?.searchQuery||"").trim(),z=String(O?.sort||"").trim();if(A&&A!=="all")V.set("category",A);if(Y)V.set("q",Y);if(z)V.set("sort",z)}let H=Z2(O?.voucherCode);if(H)V.set("voucher",H);if(O?.openCheckout&&n==="ITEM")V.set("checkout","1");let k=V.toString();return k?`${u}/?${k}`:`${u}/`}function j2(O={}){let I=Array.isArray(O.catalogItems)?O.catalogItems:[],u=Array.isArray(O.banners)?O.banners:[],n=u.find((V)=>V?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:I[0]?.name||"",itemSearch:"",bannerId:n?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function t(O){let I=j2(O);if(!O.linkGen||typeof O.linkGen!=="object")O.linkGen=I;let u=O.linkGen;if(!u.itemName&&!u._itemEdited&&I.itemName)u.itemName=I.itemName;if(!u.bannerId&&I.bannerId)u.bannerId=I.bannerId;return u}async function _2(O,I="Copied to clipboard"){try{await navigator.clipboard.writeText(O),$(I,"success")}catch{$("Copy failed; select URL manually","warning")}}function M1(O){let I="=".repeat((4-O.length%4)%4),u=(O+I).replace(/-/g,"+").replace(/_/g,"/"),n=window.atob(u),V=new Uint8Array(n.length);for(let H=0;H<n.length;++H)V[H]=n.charCodeAt(H);return V}function X2(O){if(!O)return"";let I=new Uint8Array(O),u="";for(let n=0;n<I.byteLength;n++)u+=String.fromCharCode(I[n]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function JI(O){return new Promise((I,u)=>{if(!O){u(new Error("No file selected"));return}if(!D1.has(O.type)){u(new Error("Image must be JPEG, PNG, or WebP"));return}if(O.size>L1){u(new Error("Image exceeds 5 MB limit"));return}let n=new FileReader;n.onload=()=>{let V=String(n.result||""),H=V.indexOf(","),k=H>=0?V.slice(H+1):V;I({imageBase64:k,imageMimetype:O.type,previewUrl:V})},n.onerror=()=>u(new Error("Failed reading image file")),n.readAsDataURL(O)})}function P1(){if(typeof navigator==="undefined")return"Admin Browser";let O=navigator.userAgent||"";if(/Android/i.test(O))return"Android PWA";if(/iPhone|iPad/i.test(O))return"iOS Device";if(/Linux/i.test(O))return"Linux Desktop";if(/Windows/i.test(O))return"Windows Desktop";if(/Mac/i.test(O))return"Mac Desktop";return"Admin Browser"}async function S1(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let O=await navigator.serviceWorker.getRegistration();if(!O)return null;let I=await O.pushManager.getSubscription();return I?I.endpoint:null}catch{return null}}async function D(O){let[I,u,n,V,H,k,A,Y,z,_,N,J]=await Promise.allSettled([F("/api/accounts?includeArchived=true"),F("/api/admin/maintenance"),F("/api/vouchers/status"),F("/api/vouchers"),F("/api/banners/admin"),F("/api/catalog"),F("/api/admin/push/vapid-public-key"),F("/api/admin/push/subscriptions"),S1(),F("/api/admin/theme"),F("/api/admin/catalog/minecoins"),F("/api/admin/catalog/hive")]),{state:K}=O;if(I.status==="fulfilled")K.accounts=Array.isArray(I.value.accounts)?I.value.accounts:[],K.accountsSummary={totalTokens:Number(I.value.totalTokens)||0,totalCostumeTokens:Number(I.value.totalCostumeTokens)||0,archivedCount:Number(I.value.archivedCount)||0};if(u.status==="fulfilled")K.maintenance=u.value.maintenance||{active:!1,reason:null};if(n.status==="fulfilled")K.globalDiscount=Number(n.value.discountPercent)||0;if(V.status==="fulfilled")K.vouchers=Array.isArray(V.value.vouchers)?V.value.vouchers:[];if(H.status==="fulfilled")K.banners=Array.isArray(H.value.banners)?H.value.banners:[];if(k.status==="fulfilled")K.catalogItems=Array.isArray(k.value.items)?k.value.items:[];if(A.status==="fulfilled")K.vapid={publicKey:A.value.publicKey||"",configured:Boolean(A.value.configured)};if(Y.status==="fulfilled")K.pushSubscriptions=Array.isArray(Y.value.subscriptions)?Y.value.subscriptions:[];if(z.status==="fulfilled")K.localPushEndpoint=z.value;if(_.status==="fulfilled")K.storefrontTheme=_.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(N.status==="fulfilled")K.minecoinProducts=Array.isArray(N.value.products)?N.value.products:[],K.minecoinsError=null;else K.minecoinsError=N.reason?.message||"Failed loading Minecoins catalog";if(J.status==="fulfilled")K.adminHiveItems=Array.isArray(J.value.items)?J.value.items:[],K.adminHiveSummary=J.value.summary||null,K.adminHiveError=null;else K.adminHiveError=J.reason?.message||"Failed loading Hive catalog"}function x1(O){let I=Boolean(O.showArchivedAccounts),u=O.accounts.filter((H)=>I?!0:H.status!=="RETIRED"&&H.status!=="BANNED"),n=O.accountsSummary?.totalTokens??0,V=O.accountsSummary?.archivedCount??0;return`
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
          ${M({id:"switch-show-archived",checked:I,label:"Show Archived Accounts"})}
        </div>

        ${u.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${u.map((H)=>{let k=H.status==="RETIRED"||H.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${k?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${E(H.gamertag)}</strong>
                                      ${h0(H.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${E(S0(H.lastSyncedAt))}
                                      ${H.costumeTokens>0?` &middot; ${C(H.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${H.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${E(H.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${C(H.tokenBalance)} tok</strong>
                                </div>
                                ${!k?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${E(H.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${E(H.id)}" class="btn btn-sm btn-secondary">${H.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${E(H.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${E(H.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${E(S(H.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function w1(O){let I=O.maintenance||{active:!1,reason:null},n=[0,5,10,15,20,25,30].map((V)=>({value:String(V),label:`${V}%`}));return`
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
            ${M({id:"switch-maintenance",checked:Boolean(I.active),label:"Maintenance Mode"})}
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
          ${I.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${E(S(I.nextScheduledSyncAt))} (${E(I.timezone||"UTC+7")})</div>`:""}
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
    `}function R1(O){return`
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
                                      ${I.expiresAt?` &middot; Expires ${E(S(I.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${M({checked:Boolean(I.active),label:`Toggle voucher ${I.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${E(I.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${E(T0({targetMode:"VOUCHER_ONLY",voucherCode:I.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${E(I.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${E(I.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function m1(O){return`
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
                                  ${I.resolvedImageUrl?`<img src="${E(I.resolvedImageUrl)}" alt="${E(I.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${E(I.title)}</strong>
                                      ${I.badge?`<span class="badge badge-accent">${E(I.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${I.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${E(I.actionType)}${I.actionValue?`: ${E(I.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${M({checked:Boolean(I.enabled),label:`Toggle banner ${I.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${E(I.id)}"`})}
                                  <button type="button" data-copy-store-url="${E(T0({targetMode:"BANNER",bannerId:I.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${E(I.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${E(I.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function g1(O){let I=t(O),u=J2.some((Q)=>Q.value===I.targetMode)?I.targetMode:"ITEM",n=Array.isArray(O.catalogItems)?O.catalogItems:[],V=Array.isArray(O.banners)?O.banners:[],H=Array.isArray(O.vouchers)?O.vouchers:[],k=String(I.itemSearch||"").trim().toLowerCase(),A=k?n.filter((Q)=>String(Q?.name||"").toLowerCase().includes(k)):n,Y=A.length>0?A.slice(0,60).map((Q)=>({value:Q.name,label:`${Q.name} (${Q.tokenCost} tok)`})):[{value:"",label:n.length===0?"Catalog not loaded yet":"No matching catalog items"}],z=[{value:"1",label:"First Active Banner (1)"},...V.map((Q)=>({value:Q.id,label:`#${Q.sortOrder} · ${Q.title}${Q.enabled?"":" (DISABLED)"}`}))],_=new Set;for(let Q of n){let f=String(Q?.categoryId||Q?.category||"").trim().toLowerCase();if(f)_.add(f)}let N=[{value:"",label:"All Categories"},...Array.from(_).sort().map((Q)=>({value:Q,label:Q.charAt(0).toUpperCase()+Q.slice(1)}))],J=[...H].sort((Q,f)=>Number(Boolean(f?.active))-Number(Boolean(Q?.active))),K=[{value:"",label:"No voucher"},...J.map((Q)=>{let f=Q.discountType==="PERCENT"?`${Q.discountValue}%`:Z(Q.discountValue);return{value:Q.code,label:`${Q.code} (${f})${Q.active?"":" · INACTIVE"}`}})],X=Z2(I.voucherCode);if(X&&!K.some((Q)=>Q.value===X))K.push({value:X,label:`${X} (Custom)`});let h=T0(I),j="";if(u==="ITEM")j=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${E(I.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${G({id:"lg-item-select",options:Y,value:I.itemName||Y[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${E(I.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")j=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${G({id:"lg-banner-select",options:z,value:I.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")j=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${G({id:"lg-category-select",options:N,value:I.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${E(I.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${G({id:"lg-sort-select",options:B1,value:I.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else j=`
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
          ${P({options:J2,value:u,action:"lg-mode"})}
        </div>

        ${j}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${G({id:"lg-voucher-select",options:K,value:X,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${E(I.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${u==="ITEM"?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${M({id:"lg-switch-checkout",checked:Boolean(I.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${E(h)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${E(h)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function v1(O){let I=E0(),u=O.vapid||{configured:!1,publicKey:""},n=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,V=Boolean(O.localPushEndpoint);return`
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
            ${M({id:"switch-store-theme",checked:I==="light",label:"Light Theme"})}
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
            ${M({id:"switch-push-device",checked:V,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!n||Boolean(O.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${O.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':O.pushSubscriptions.map((H)=>{let k=O.localPushEndpoint&&H.endpoint===O.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${E(H.deviceLabel)}</strong>
                                      ${k?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${E(H.lastUsedAt?S0(H.lastUsedAt):S0(H.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${E(H.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var i1=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function Q2(O){let I=String(O||"AVAILABLE").toUpperCase();if(I==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(I==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(I==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function c1(O){let I=O.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(I.event||"default").toLowerCase(),n=I.fxEnabled!==!1;return`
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
          ${i1.map((V)=>{let H=u===V.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${E(V.value)}"
                  class="theme-option-card ${H?"is-selected":""}"
                  aria-pressed="${H?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${V.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${V.icon} ${E(V.label)}</strong>
                    ${H?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${E(V.desc)}</div>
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
          ${M({id:"switch-sf-theme-fx",checked:n,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function b1(O){let I=Array.isArray(O.minecoinProducts)?O.minecoinProducts:[],u=I.filter((n)=>n.active&&n.availabilityStatus==="AVAILABLE").length;return`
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
                    ${I.map((n)=>{let V=n.originalPrice>n.rupiahPrice&&n.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${n.resolvedImageUrl?`<img src="${E(n.resolvedImageUrl)}" alt="${E(n.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${E(n.name)}</strong>
                                        ${n.badge?`<span class="badge badge-accent">${E(n.badge)}</span>`:""}
                                        ${Q2(n.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${C(n.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${Z(n.rupiahPrice)}</strong>
                                        ${V?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${Z(n.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${M({checked:Boolean(n.active&&n.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${n.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${E(n.id)}"`})}
                                    <button type="button" data-mc-edit="${E(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${E(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function p1(O){let I=Array.isArray(O.adminHiveItems)?O.adminHiveItems:[],u=O.adminHiveSummary||{total:I.length,active:I.filter((z)=>z.active&&z.availabilityStatus==="AVAILABLE").length,expired:I.filter((z)=>z.availabilityStatus==="EXPIRED").length,soldOut:I.filter((z)=>z.availabilityStatus==="SOLD_OUT").length,hidden:I.filter((z)=>z.availabilityStatus==="HIDDEN").length,customized:I.filter((z)=>z.hasCustomImage||z.customName||z.customCategory||z.customNote).length},n=O.hiveCatalogFilter||"ALL",V=String(O.hiveCatalogSearch||"").trim().toLowerCase(),H=Number(O.hiveCatalogLimit)||24,k=I.filter((z)=>{if(n==="AVAILABLE"&&!(z.active&&z.availabilityStatus==="AVAILABLE"))return!1;if(n==="EXPIRED"&&z.availabilityStatus!=="EXPIRED")return!1;if(n==="SOLD_OUT"&&z.availabilityStatus!=="SOLD_OUT")return!1;if(n==="HIDDEN"&&z.availabilityStatus!=="HIDDEN")return!1;if(n==="CUSTOMIZED"&&!(z.hasCustomImage||z.customName||z.customCategory||z.customNote))return!1;if(V){if(!`${z.name} ${z.displayName||""} ${z.category} ${z.effectiveCategory||""} ${z.customNote||""}`.toLowerCase().includes(V))return!1}return!0}),A=k.slice(0,H),Y=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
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
            value="${E(O.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${P({options:Y,value:n,action:"hive-cat-filter"})}
        </div>

        ${O.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${E(O.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:A.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${A.map((z)=>{let _=Boolean(z.hasCustomImage||z.customName||z.customCategory||z.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!z.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${z.resolvedImageUrl?`<img src="${E(z.resolvedImageUrl)}" alt="${E(z.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${E(z.displayName)}</strong>
                                      ${Q2(z.availabilityStatus)}
                                      ${_?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${z.customName?`<span class="mono">Hive: ${E(z.name)}</span> &middot; `:""}
                                      <span>${E(z.effectiveCategory)}</span> &middot;
                                      <span class="mono">${C(z.tokenCost)} tok</span> &middot;
                                      <span class="mono">${Z(z.rupiahPrice)}</span>
                                      ${z.soldCount>0?` &middot; ${C(z.soldCount)} sold`:""}
                                    </div>
                                    ${z.deactivatedAt&&z.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${E(S(z.deactivatedAt))}</div>`:""}
                                    ${z.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${E(z.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${E(z.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                   </div>`}

        ${k.length>A.length?`<button type="button" id="btn-hive-catalog-more" class="btn btn-sm btn-secondary">
                     Show more (${k.length-A.length} remaining)
                   </button>`:""}
      </div>
    `}function C2(O){let I=Math.max(0,Math.floor(Number(O)||0)),u=Math.floor(I/86400),n=Math.floor(I%86400/3600),V=Math.floor(I%3600/60);if(u>0)return`${u}d ${n}h`;if(n>0)return`${n}h ${V}m`;return`${V}m ${I%60}s`}function q2(O){let I=String(O.level||"info").toLowerCase(),u=I==="error"?"#f87171":I==="warn"?"#fbbf24":"#94a3b8",n=I==="error"?"rgba(239,68,68,0.16)":I==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",V=I==="error"?"#fca5a5":I==="warn"?"#fcd34d":"#7dd3fc",H="";try{H=new Date(O.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{H=String(O.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${E(H)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${n};color:${V};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${E(I)}</span>
      <span style="color:${I==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${E(O.message||"")}</span>
    </div>`}function d1(O){let I=Array.isArray(O.serverLogs)?O.serverLogs:[],u=O.serverLogsLevel||"all",n=(O.serverLogsQuery||"").trim().toLowerCase(),V=Boolean(O.serverLogsLive),H=O.serverLogsMeta||null,k=I.filter((Y)=>{if(u!=="all"&&String(Y.level||"info").toLowerCase()!==u)return!1;if(n&&!String(Y.message||"").toLowerCase().includes(n))return!1;return!0}),A=[{value:"all",label:`All (${I.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${V?"badge-success":"badge-muted"}">${V?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${H?`Uptime ${E(C2(H.uptimeSec))} · RAM ${E(String(H.memoryMb??"-"))} MB · ${E(String(H.totalBuffered??I.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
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
            value="${E(O.serverLogsQuery||"")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${O.serverLogsError?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${E(O.serverLogsError)}</div>`:""}

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${k.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${O.serverLogsLoading?"Loading server logs...":I.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:k.map(q2).join("")}
        </div>
      </div>
    `}function G2(O){let{state:I}=O;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Seasonal theme, Minecoins catalog, Hive item customizer, GiftAccounts, maintenance, vouchers, banners &amp; live logs</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${L.refresh}<span>Refresh All</span>
          </button>
        </div>

        ${c1(I)}

        <div class="grid-2">
          ${x1(I)}
          ${w1(I)}
        </div>

        ${b1(I)}

        ${p1(I)}

        <div class="grid-2">
          ${R1(I)}
          ${m1(I)}
        </div>

        ${g1(I)}

        ${d1(I)}

        ${v1(I)}
      </div>
    `}function o1(O){v(`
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
        `,async(I)=>{let u=I.querySelector("#ms-login-status");try{let n=await q("/api/accounts/login",{});if(!I.isConnected)return;let V=n.fullUrl||n.verificationUri||"https://www.microsoft.com/link",H=typeof n.loginBrowserUrl==="string"&&n.loginBrowserUrl?n.loginBrowserUrl:"";u.innerHTML=`
                  ${H?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${E(H)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${E(n.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${E(V)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${H?"btn-secondary":"btn-primary"}">${H?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,I.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(H),$("Proxied login link copied","success")}catch{$("Copy failed; open link directly","warning")}}),I.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n.userCode||""),$("Device code copied","success")}catch{$("Copy failed; select code manually","warning")}}),I.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await D(O),O.render(),T(),$("Accounts refreshed","success")})}catch(n){if(!I.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${E(n?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function $2(O,I){let u=Boolean(O),n=O?.discountType||"PERCENT",V=O?Boolean(O.active):!0,H=A0(O?.expiresAt),k=`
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
            ${P({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:n,action:"v-type"})}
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
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${E(H)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${M({id:"v-active-switch",checked:V,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;v(k,(A)=>{let Y=A.querySelector("#v-val-label");g(A,"v-type",(z)=>{if(n=z,Y)Y.textContent=n==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),A.querySelector("#v-active-switch")?.addEventListener("click",(z)=>{V=!V,z.currentTarget.setAttribute("aria-checked",V?"true":"false")}),A.querySelector("#voucher-modal-form")?.addEventListener("submit",async(z)=>{z.preventDefault();let _=A.querySelector("#v-code").value.trim().toUpperCase(),N=Number(A.querySelector("#v-val").value),J=A.querySelector("#v-max").value.trim(),K=A.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(_)){$("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(n==="PERCENT"&&(N<1||N>90)){$("Percentage discount must be 1–90%","error");return}if(n==="FLAT"&&N<1000){$("Flat discount must be at least Rp 1.000","error");return}let X={discountType:n,discountValue:N,maxUses:J?Number(J):null,expiresAt:K?new Date(K).toISOString():null},h=A.querySelector("#v-submit");h.disabled=!0;try{if(u)await p(`/api/vouchers/${encodeURIComponent(_)}`,{...X,active:V}),$(`Updated voucher ${_}`,"success");else await q("/api/vouchers",{code:_,...X}),$(`Created voucher ${_}`,"success");T(),await D(I),I.render()}catch(j){$(j?.message||"Failed saving voucher","error"),h.disabled=!1}})})}function h2(O,I){let u=Boolean(O),n=O?.actionType||"NONE",V=O?Boolean(O.enabled):!0,H=O?.imageUrl?"url":"upload",k=null,A=[{value:"NONE",label:"None (Display only)"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],Y=(I.state.catalogItems||[]).map((_)=>({value:_.name,label:`${_.name} (${_.tokenCost} tok)`})),z=`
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
            ${G({id:"b-action-type",options:A,value:n,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${E(O?.actionValue||"")}" placeholder="Item name / URL / voucher" />
            ${Y.length>0?`<div id="b-item-picker-wrap" style="display:${n==="ITEM"?"block":"none"};margin-top:4px;">
                         ${G({id:"b-item-picker",options:Y,value:O?.actionValue||Y[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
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
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${E(O?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${M({id:"b-enabled-switch",checked:V,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;v(z,(_)=>{let N=_.querySelector("#b-item-picker-wrap"),J=_.querySelector("#b-action-val"),K=_.querySelector("#b-img-upload-box"),X=_.querySelector("#b-img-url-box"),h=x(_,(j,Q)=>{if(j==="set-banner-act"){if(n=Q,N)N.style.display=n==="ITEM"?"block":"none"}else if(j==="pick-banner-item"&&J)J.value=Q});return g(_,"b-img-mode",(j)=>{if(H=j,K)K.style.display=H==="upload"?"block":"none";if(X)X.style.display=H==="url"?"block":"none"}),_.querySelector("#b-img-file")?.addEventListener("change",async(j)=>{let Q=j.target.files?.[0];if(!Q){k=null;return}try{k=await JI(Q),$(`Image ready (${Math.round(Q.size/1024)} KB)`,"info")}catch(f){k=null,j.target.value="",$(f?.message||"Invalid image","error")}}),_.querySelector("#b-enabled-switch")?.addEventListener("click",(j)=>{V=!V,j.currentTarget.setAttribute("aria-checked",V?"true":"false")}),_.querySelector("#banner-modal-form")?.addEventListener("submit",async(j)=>{j.preventDefault();let Q={title:_.querySelector("#b-title").value.trim(),subtitle:_.querySelector("#b-subtitle").value.trim()||null,badge:_.querySelector("#b-badge").value.trim()||null,ctaLabel:_.querySelector("#b-cta").value.trim()||null,actionType:n,actionValue:n==="NONE"?null:J.value.trim()||null,sortOrder:Number(_.querySelector("#b-sort").value)||0,enabled:V};if(H==="upload"){if(k)Q.imageBase64=k.imageBase64,Q.imageMimetype=k.imageMimetype;else if(!u){$("Please upload a banner image or switch to HTTPS URL","error");return}}else{let B=_.querySelector("#b-img-url").value.trim();if(B)Q.imageUrl=B;else if(!u){$("Please enter an https:// image URL","error");return}}let f=_.querySelector("#b-submit");f.disabled=!0;try{if(u)await p(`/api/banners/${encodeURIComponent(O.id)}`,Q),$("Banner updated","success");else await q("/api/banners",Q),$("Banner created","success");T(),await D(I),I.render()}catch(B){$(B?.message||"Failed saving banner","error"),f.disabled=!1}}),h})}async function l1(O){let{state:I}=O;if(!("serviceWorker"in navigator)||!("PushManager"in window)){$("Web Push is not supported in this browser","error");return}I.pushBusy=!0,O.render();try{let u=await navigator.serviceWorker.ready,n=await u.pushManager.getSubscription();if(n){let V=n.endpoint;await n.unsubscribe();let H=I.pushSubscriptions.find((k)=>k.endpoint===V);if(H)await O0(`/api/admin/push/subscriptions/${encodeURIComponent(H.id)}`);I.localPushEndpoint=null,$("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){$("Notification permission denied by browser","warning");return}let H=I.vapid?.publicKey;if(!H){$("VAPID public key is not configured on backend","error");return}let k=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:M1(H)}),A=X2(k.getKey("p256dh")),Y=X2(k.getKey("auth"));await q("/api/admin/push/subscribe",{endpoint:k.endpoint,keys:{p256dh:A,auth:Y},deviceLabel:P1(),userAgent:navigator.userAgent}),I.localPushEndpoint=k.endpoint,$("Web Push enabled on this device","success")}await D(O)}catch(u){$(u?.message||"Push subscription update failed","error")}finally{I.pushBusy=!1,O.render()}}async function s1(O,I,u){let n=u.state.accounts.find((V)=>V.id===O);if(!n)return;if(I==="refresh"){try{await q(`/api/accounts/${encodeURIComponent(O)}/refresh`,{}),$(`Refreshed ${n.gamertag}`,"success"),await D(u),u.render()}catch(V){$(V?.message||`Failed refreshing ${n.gamertag}`,"error")}return}if(I==="toggle"){let V=n.status==="DISABLED"?"ACTIVE":"DISABLED";try{await p(`/api/accounts/${encodeURIComponent(O)}`,{status:V}),$(`${n.gamertag} set to ${V}`,"success"),await D(u),u.render()}catch(H){$(H?.message||"Failed updating account status","error")}return}if(I==="retire"){w({title:`Archive ${n.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:V})=>{await q(`/api/accounts/${encodeURIComponent(O)}/retire`,V?{note:V}:{}),$(`${n.gamertag} archived (RETIRED)`,"info"),await D(u),u.render()}});return}if(I==="ban")w({title:`Ban ${n.gamertag} (BANNED)?`,message:`Marks ${n.gamertag} BANNED, zeros its token balance (${n.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:V})=>{await q(`/api/accounts/${encodeURIComponent(O)}/ban`,V?{note:V}:{}),$(`${n.gamertag} marked BANNED`,"info"),await D(u),u.render()}})}function U2(O,I){let u=O.querySelector("#store-view-root");if(!u)return()=>{};let n=()=>{let N=t(I.state),J=T0(N),K=u.querySelector("#lg-url-preview");if(K)K.textContent=J;let X=u.querySelector("#btn-lg-open");if(X)X.setAttribute("href",J)},V=x(u,(N,J)=>{let K=t(I.state);if(N==="lg-set-item"){K.itemName=J||"",K._itemEdited=!0;let X=u.querySelector("#lg-item-input");if(X)X.value=K.itemName;n()}else if(N==="lg-set-banner")K.bannerId=J||"1",n();else if(N==="lg-set-category")K.category=J||"",n();else if(N==="lg-set-sort")K.sort=J||"",n();else if(N==="lg-set-voucher"){K.voucherCode=J||"";let X=u.querySelector("#lg-voucher-input");if(X)X.value=K.voucherCode;n()}});g(u,"lg-mode",(N)=>{let J=t(I.state);J.targetMode=N||"ITEM",I.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(N)=>{let J=t(I.state),K=N.target.selectionStart,X=N.target.selectionEnd;J.itemSearch=N.target.value,I.render();let h=O.querySelector("#lg-item-search");if(h){if(h.focus(),K!==null&&X!==null)h.setSelectionRange(K,X)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(N)=>{let J=t(I.state);J.itemName=N.target.value,J._itemEdited=!0,n()}),u.querySelector("#lg-search-input")?.addEventListener("input",(N)=>{let J=t(I.state);J.searchQuery=N.target.value,n()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(N)=>{let J=t(I.state);J.voucherCode=N.target.value,n()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let N=t(I.state);N.openCheckout=!N.openCheckout,I.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let N=T0(t(I.state));_2(N,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{I.state.linkGen=j2(I.state),I.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((N)=>{N.addEventListener("click",()=>{let J=N.getAttribute("data-copy-store-url");if(J)_2(J,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await D(I),I.render(),$("Store settings synced","success")}catch(N){$(N?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{I.state.accountsRefreshing=!0,I.render();try{let N=await q("/api/accounts/refresh-all?includeArchived=true",{});$(`Refreshed ${N.refreshed??0} account(s)${N.failed?` (${N.failed} failed)`:""}`,"success"),await D(I)}catch(N){$(N?.message||"Account refresh failed","error")}finally{I.state.accountsRefreshing=!1,I.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{o1(I)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{I.state.showArchivedAccounts=!I.state.showArchivedAccounts,I.render()}),u.querySelectorAll("[data-acc-act]").forEach((N)=>{N.addEventListener("click",()=>{s1(N.getAttribute("data-acc-id"),N.getAttribute("data-acc-act"),I)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let N=!I.state.maintenance?.active,J=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let K=await q("/api/admin/maintenance",{active:N,reason:J});I.state.maintenance=K.maintenance,I.render(),$(`Maintenance mode ${N?"ON":"OFF"}`,N?"warning":"success")}catch(K){$(K?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let N=Boolean(I.state.maintenance?.active),J=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let K=await q("/api/admin/maintenance",{active:N,reason:J});I.state.maintenance=K.maintenance,I.render(),$("Maintenance reason saved","success")}catch(K){$(K?.message||"Failed saving reason","error")}});let H=async(N)=>{let J=Math.trunc(Number(N));if(!Number.isFinite(J)||J<0||J>90){$("Discount must be 0% to 90%","error");return}try{let K=await q("/api/vouchers/discount",{percent:J});I.state.globalDiscount=Number(K.discountPercent??J),I.render(),$(`Global discount set to ${I.state.globalDiscount}%`,"success")}catch(K){$(K?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((N)=>{N.addEventListener("click",()=>{H(N.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(N)=>{N.preventDefault();let J=u.querySelector("#input-custom-discount")?.value;H(J)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(N)=>{let J=N.currentTarget;J.disabled=!0;try{let K=await F("/api/catalog/sync");$(K.message||"Catalog sync started","success")}catch(K){$(K?.message||"Catalog sync failed","error")}finally{J.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(N)=>{let J=N.currentTarget;J.disabled=!0;try{await q("/api/catalog/sync-marketplace",{}),$("Marketplace images enriched","success"),await D(I),I.render()}catch(K){$(K?.message||"Marketplace sync failed","error")}finally{J.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>$2(null,I)),u.querySelectorAll("[data-voucher-edit]").forEach((N)=>{N.addEventListener("click",()=>{let J=N.getAttribute("data-voucher-edit"),K=I.state.vouchers.find((X)=>X.code===J);if(K)$2(K,I)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((N)=>{N.addEventListener("click",async()=>{let J=N.getAttribute("data-voucher-code"),K=I.state.vouchers.find((X)=>X.code===J);if(!K)return;try{await p(`/api/vouchers/${encodeURIComponent(J)}`,{active:!K.active}),$(`Voucher ${J} ${!K.active?"activated":"deactivated"}`,"success"),await D(I),I.render()}catch(X){$(X?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((N)=>{N.addEventListener("click",()=>{let J=N.getAttribute("data-voucher-del");w({title:`Delete Voucher ${J}?`,message:`Permanently deletes voucher ${J} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await O0(`/api/vouchers/${encodeURIComponent(J)}`),$(`Voucher ${J} deleted`,"info"),await D(I),I.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>h2(null,I)),u.querySelectorAll("[data-banner-edit]").forEach((N)=>{N.addEventListener("click",()=>{let J=N.getAttribute("data-banner-edit"),K=I.state.banners.find((X)=>X.id===J);if(K)h2(K,I)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((N)=>{N.addEventListener("click",async()=>{let J=N.getAttribute("data-banner-id"),K=I.state.banners.find((X)=>X.id===J);if(!K)return;try{await p(`/api/banners/${encodeURIComponent(J)}`,{enabled:!K.enabled}),$(`Banner "${K.title}" ${!K.enabled?"enabled":"disabled"}`,"success"),await D(I),I.render()}catch(X){$(X?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((N)=>{N.addEventListener("click",()=>{let J=N.getAttribute("data-banner-del"),K=I.state.banners.find((X)=>X.id===J);w({title:`Delete Banner "${K?.title||J}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await O0(`/api/banners/${encodeURIComponent(J)}`),$("Banner deleted","info"),await D(I),I.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{r0(E0()==="light"?"dark":"light"),I.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{I.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(N)=>{N.preventDefault();let J=u.querySelector("#pin-current").value.trim(),K=u.querySelector("#pin-next").value.trim(),X=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(J)||!/^\d{4,8}$/.test(K)){$("PIN must be 4 to 8 digits","error");return}if(K!==X){$("New PIN and confirmation do not match","error");return}let h=u.querySelector("#btn-change-pin");h.disabled=!0;try{await q("/api/admin/auth/change-pin",{currentPin:J,newPin:K}),$("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(j){$(j?.message||"Failed changing PIN","error")}finally{h.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{l1(I)}),u.querySelectorAll("[data-push-del]").forEach((N)=>{N.addEventListener("click",async()=>{let J=N.getAttribute("data-push-del");try{await O0(`/api/admin/push/subscriptions/${encodeURIComponent(J)}`),$("Removed push subscription","info"),await D(I),I.render()}catch(K){$(K?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(N)=>{let J=N.currentTarget;J.disabled=!0;try{let K=await q("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});$(`Test push dispatched (${K.sent??0} sent, ${K.failed??0} failed)`,"success")}catch(K){$(K?.message||"Failed sending test push","error")}finally{J.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((N)=>{N.addEventListener("click",async()=>{let J=N.getAttribute("data-sf-theme-event")||"default",K=I.state.storefrontTheme?.fxEnabled!==!1;try{let X=await q("/api/admin/theme",{event:J,fxEnabled:K});I.state.storefrontTheme=X.theme||{event:J,fxEnabled:K},I.render(),$(`Storefront theme set to ${J.toUpperCase()}`,"success")}catch(X){$(X?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let N=I.state.storefrontTheme?.event||"default",J=I.state.storefrontTheme?.fxEnabled===!1;try{let K=await q("/api/admin/theme",{event:N,fxEnabled:J});I.state.storefrontTheme=K.theme||{event:N,fxEnabled:J},I.render(),$(`Storefront particle FX ${J?"enabled":"disabled"}`,"success")}catch(K){$(K?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>W2(null,I)),u.querySelectorAll("[data-mc-edit]").forEach((N)=>{N.addEventListener("click",()=>{let J=N.getAttribute("data-mc-edit"),K=(I.state.minecoinProducts||[]).find((X)=>X.id===J);if(K)W2(K,I)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((N)=>{N.addEventListener("click",async()=>{let J=N.getAttribute("data-mc-id"),K=(I.state.minecoinProducts||[]).find((h)=>h.id===J);if(!K)return;let X=!(K.active&&K.availabilityStatus==="AVAILABLE");try{await p(`/api/admin/catalog/minecoins/${encodeURIComponent(J)}`,{active:X,availabilityStatus:X?"AVAILABLE":"HIDDEN"}),$(`Minecoins "${K.name}" ${X?"published":"hidden"}`,"success"),await D(I),I.render()}catch(h){$(h?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((N)=>{N.addEventListener("click",()=>{let J=N.getAttribute("data-mc-del"),K=(I.state.minecoinProducts||[]).find((X)=>X.id===J);w({title:`Delete Minecoins "${K?.name||J}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await O0(`/api/admin/catalog/minecoins/${encodeURIComponent(J)}`),$("Minecoins product deleted","info"),await D(I),I.render()}})})}),g(u,"hive-cat-filter",(N)=>{I.state.hiveCatalogFilter=N||"ALL",I.state.hiveCatalogLimit=24,I.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(N)=>{let J=N.target.selectionStart,K=N.target.selectionEnd;I.state.hiveCatalogSearch=N.target.value,I.state.hiveCatalogLimit=24,I.render();let X=O.querySelector("#input-hive-catalog-search");if(X){if(X.focus(),J!==null&&K!==null)X.setSelectionRange(J,K)}}),u.querySelector("#btn-hive-catalog-more")?.addEventListener("click",()=>{I.state.hiveCatalogLimit=(Number(I.state.hiveCatalogLimit)||24)+36,I.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((N)=>{N.addEventListener("click",()=>{let J=N.getAttribute("data-hive-item-edit"),K=(I.state.adminHiveItems||[]).find((X)=>X.id===J);if(K)r1(K,I)})});let k=null,A=!1,Y=!1,z=()=>{let N=u.querySelector("#server-logs-terminal"),J=u.querySelector("#logs-meta-line"),K=Array.isArray(I.state.serverLogs)?I.state.serverLogs:[],X=I.state.serverLogsLevel||"all",h=(I.state.serverLogsQuery||"").trim().toLowerCase(),j=K.filter((Q)=>{if(X!=="all"&&String(Q.level||"info").toLowerCase()!==X)return!1;if(h&&!String(Q.message||"").toLowerCase().includes(h))return!1;return!0});if(J&&I.state.serverLogsMeta){let Q=I.state.serverLogsMeta;J.textContent=`Uptime ${C2(Q.uptimeSec)} · RAM ${Q.memoryMb??"-"} MB · ${Q.totalBuffered??K.length} lines buffered (secrets redacted)`}if(N){let Q=N.scrollHeight-N.scrollTop-N.clientHeight<48;if(N.innerHTML=j.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${K.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:j.map(q2).join(""),Q)N.scrollTop=N.scrollHeight}},_=async({incremental:N=!1}={})=>{if(A||Y)return;Y=!0;try{let J=Array.isArray(I.state.serverLogs)?I.state.serverLogs:[],K=N&&J.length>0?J[J.length-1].id||0:0,X=new URLSearchParams({limit:"300"});if(K>0)X.set("after",String(K));let h=await F(`/api/admin/logs?${X.toString()}`);if(A)return;let j=Array.isArray(h.logs)?h.logs:[];if(N&&K>0){if(j.length>0){let Q=[...J,...j];I.state.serverLogs=Q.length>600?Q.slice(Q.length-600):Q}}else I.state.serverLogs=j;I.state.serverLogsMeta={latestId:h.latestId||0,totalBuffered:h.totalBuffered??I.state.serverLogs.length,uptimeSec:h.uptimeSec??0,memoryMb:h.memoryMb??0},I.state.serverLogsError=null,I.state.serverLogsLoading=!1,z()}catch(J){if(!A){if(I.state.serverLogsLoading=!1,I.state.serverLogsError=J?.message||"Failed loading live server logs",I.state.serverLogsLive=!1,k)clearInterval(k),k=null;I.render()}}finally{Y=!1}};if(I.state.serverLogsLive)_({incremental:I.state.serverLogs.length>0}),k=setInterval(()=>{if(document.visibilityState==="visible")_({incremental:!0})},2500);return g(u,"logs-level",(N)=>{I.state.serverLogsLevel=N||"all",I.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(N)=>{I.state.serverLogsQuery=N.target.value,z()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(I.state.serverLogsLive=!I.state.serverLogsLive,I.state.serverLogsError=null,I.state.serverLogsLive&&I.state.serverLogs.length===0)I.state.serverLogsLoading=!0;I.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(I.state.serverLogsLoading=!0,I.state.serverLogsError=null,await _({incremental:!1}),!A)I.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let N=Array.isArray(I.state.serverLogs)?I.state.serverLogs:[];if(N.length===0){$("No logs to copy","info");return}let J=N.map((X)=>`[${X.timestamp}] [${String(X.level||"info").toUpperCase()}] ${X.message}`).join(`
`),K=await copyText(J);$(K?`Copied ${N.length} log line(s)`:"Clipboard blocked",K?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await q("/api/admin/logs/clear",{}),I.state.serverLogs=[],I.state.serverLogsMeta)I.state.serverLogsMeta.totalBuffered=0;$("Server log buffer cleared","info"),I.render()}catch(N){$(N?.message||"Failed clearing server logs","error")}}),()=>{if(A=!0,k)clearInterval(k),k=null;V()}}function W2(O,I){let u=Boolean(O),n=O?.availabilityStatus||"AVAILABLE",V=O?.imageUrl?"url":"upload",H=null,k=!1,A=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],Y=`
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
            ${G({id:"mc-status-select",options:A,value:n,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${E(O?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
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
    `;v(Y,(z)=>{let _=x(z,(N,J)=>{if(N==="mc-set-status")n=J||"AVAILABLE"});g(z,"mc-img-mode",(N)=>{V=N,z.querySelector("#mc-img-upload-box").style.display=N==="upload"?"flex":"none",z.querySelector("#mc-img-url-box").style.display=N==="url"?"block":"none"}),z.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{k=!0,H=null;let N=z.querySelector("#mc-img-url");if(N)N.value="";z.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),z.querySelector("#mc-img-file")?.addEventListener("change",async(N)=>{let J=N.target.files?.[0];if(!J)return;try{H=await JI(J),k=!1,z.querySelector("#mc-img-preview").innerHTML=`<img src="${H.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(K){H=null,$(K?.message||"Invalid image file","error")}}),z.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(N)=>{N.preventDefault();let J=z.querySelector("#mc-name").value.trim(),K=Math.trunc(Number(z.querySelector("#mc-amount").value)),X=Math.trunc(Number(z.querySelector("#mc-price").value)),h=Math.max(0,Math.trunc(Number(z.querySelector("#mc-orig").value)||0)),j=z.querySelector("#mc-badge").value.trim()||null,Q=Math.max(0,Math.trunc(Number(z.querySelector("#mc-sort").value)||0)),f=z.querySelector("#mc-desc").value.trim()||null;if(!J||K<1||X<1000){$("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let B={name:J,minecoinAmount:K,originalPrice:h,rupiahPrice:X,badge:j,description:f,sortOrder:Q,availabilityStatus:n,active:n==="AVAILABLE"};if(k)B.clearImage=!0;else if(V==="upload"&&H)B.imageBase64=H.imageBase64,B.imageMimetype=H.imageMimetype;else if(V==="url"){let b=z.querySelector("#mc-img-url").value.trim();if(b)B.imageUrl=b}let l=z.querySelector("#mc-submit");l.disabled=!0;try{if(u)await p(`/api/admin/catalog/minecoins/${encodeURIComponent(O.id)}`,B),$(`Updated Minecoins "${J}"`,"success");else await q("/api/admin/catalog/minecoins",B),$(`Created Minecoins "${J}"`,"success");_(),T(),await D(I),I.render()}catch(b){$(b?.message||"Failed saving Minecoins product","error"),l.disabled=!1}})})}function r1(O,I){let u=O.availabilityStatus||(O.active?"AVAILABLE":"EXPIRED"),n=O.customImageUrl?"url":"upload",V=null,H=!1,k=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],A=`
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
          ${G({id:"hi-status-select",options:k,value:u,action:"hi-set-status"})}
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
            ${P({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:n,action:"hi-img-mode"})}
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
    `;v(A,(Y)=>{let z=x(Y,(_,N)=>{if(_==="hi-set-status")u=N||"AVAILABLE"});g(Y,"hi-img-mode",(_)=>{n=_,Y.querySelector("#hi-img-upload-box").style.display=_==="upload"?"flex":"none",Y.querySelector("#hi-img-url-box").style.display=_==="url"?"block":"none"}),Y.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{H=!0,V=null;let _=Y.querySelector("#hi-img-url");if(_)_.value="";Y.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),Y.querySelector("#hi-img-file")?.addEventListener("change",async(_)=>{let N=_.target.files?.[0];if(!N)return;try{V=await JI(N),H=!1,Y.querySelector("#hi-img-preview").innerHTML=`<img src="${V.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(J){V=null,$(J?.message||"Invalid image file","error")}}),Y.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(_)=>{_.preventDefault();let N={customName:Y.querySelector("#hi-custom-name").value.trim()||null,customCategory:Y.querySelector("#hi-custom-cat").value.trim()||null,customNote:Y.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(H)N.clearCustomImage=!0;else if(n==="upload"&&V)N.imageBase64=V.imageBase64,N.imageMimetype=V.imageMimetype;else if(n==="url"){let K=Y.querySelector("#hi-img-url").value.trim();if(K)N.customImageUrl=K;else if(O.customImageUrl)N.customImageUrl=null}let J=Y.querySelector("#hi-submit");J.disabled=!0;try{await p(`/api/admin/catalog/hive/${encodeURIComponent(O.id)}`,N),$(`Saved customization for "${O.name}"`,"success"),z(),T(),await D(I),I.render()}catch(K){$(K?.message||"Failed saving Hive item customization","error"),J.disabled=!1}})})}var a1=15000,t1=1e4,W={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},H0=null,y2=0,y0=null;function _I(O){try{let I=new URL(O,window.location.origin),u=I.pathname.replace(/\/+$/,"")||"/",n=I.searchParams.get("id"),V="home";if(u.startsWith("/orders"))V="orders";else if(u.startsWith("/finance"))V="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))V="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))V="store";return{tab:V,orderId:n}}catch{return{tab:"home",orderId:null}}}function e1(O){if(typeof window==="undefined"||!window.history?.replaceState)return;let I=O==="home"?"/":`/${O}`;if(window.location.pathname!==I)window.history.replaceState(null,"",I)}async function X0({quiet:O=!1}={}){if(!W.authenticated)return;if(y0)return y0;return y0=(async()=>{try{let I=[a(R)];if(W.activeTab==="store"||W.activeTab==="home"||W.accounts.length===0)I.push(D(R));if(W.activeTab==="home"||W.activeTab==="finance")I.push(Q0(R));if(W.activeTab==="finance")I.push(G0(R));if(W.activeTab==="ledger"||W.ledgerEntries.length===0)I.push(AI(R));await Promise.allSettled(I),y2=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,n=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),V=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(W.authenticated&&!(O&&(n||V)))i()}catch(I){if(!O)$(I?.message||"Failed syncing data","error")}finally{y0=null}})(),y0}async function F2(){T();try{await q("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}W.authenticated=!1,W.pinDigits="",W.pinError="",i(),$("Vault locked","info")}function f2(){if(!W.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${L.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${E(W.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${E(W.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var IO='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function L2(O){let I=Math.max(4,Math.min(8,Number(O)||0));return Array.from({length:I},(u,n)=>{let V=n<O;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${V?"var(--accent)":"var(--border-strong)"};background:${V?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function D2(O){if(!O)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${E(O)}</div>`}function OO(){let O=W.pinDigits.length,I=O>=4&&O<=8&&!W.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${f2()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${x0(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${L2(O)}
            </div>

            <div id="pin-error-slot" style="${W.pinError?"":"display:none;"}">${D2(W.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let n=W.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${n}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${n}>${IO}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${n}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${I?"":"disabled"}>
              ${W.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function _0(){if(typeof document==="undefined")return;let O=document.getElementById("pin-lock-view");if(!O){i();return}let I=W.pinDigits.length,u=I>=4&&I<=8&&!W.pinSubmitting,n=O.querySelector("#pin-dots");if(n)n.innerHTML=L2(I);let V=O.querySelector("#pin-error-slot");if(V)V.style.display=W.pinError?"":"none",V.innerHTML=D2(W.pinError);O.querySelectorAll("[data-pin-key]").forEach((k)=>{k.disabled=Boolean(W.pinSubmitting)});let H=O.querySelector("#btn-pin-submit");if(H)H.disabled=!u,H.textContent=W.pinSubmitting?"Verifying...":"Unlock Vault"}function uO(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${x0(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function T2(){if(W.pinSubmitting)return;if(!/^\d{4,8}$/.test(W.pinDigits)){W.pinError="PIN must be 4 to 8 digits",_0();return}W.pinSubmitting=!0,W.pinError="",_0();try{await q("/api/admin/auth/login",{pin:W.pinDigits},{skipAuthRedirect:!0}),W.authenticated=!0,W.pinDigits="",W.pinError="",W.pinSubmitting=!1,i(),await X0({quiet:!0}),i(),$("Zwush Vault unlocked","success")}catch(O){W.pinSubmitting=!1,W.pinDigits="",W.pinError=O?.message||"Invalid PIN",_0()}}function nO(O){let I=U0(W.orders),u=W.accountsSummary?.totalTokens??0,n=E0()==="light",V=[{key:"home",label:"Home",icon:L.home},{key:"orders",label:"Orders",icon:L.orders,badge:I},{key:"finance",label:"Finance",icon:L.finance},{key:"ledger",label:"Ledger",icon:L.ledger},{key:"store",label:"Store",icon:L.store}],H=W.activeTab==="home"?Y2(R):W.activeTab==="orders"?V2(R):W.activeTab==="finance"?sI(R):W.activeTab==="ledger"?pI(R):G2(R);if(O.innerHTML=`
      <div class="vault-shell-bg">
        ${f2()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${x0(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${C(u)} tok &middot; ${W.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${V.map((k)=>{let A=W.activeTab===k.key;return`
                        <button type="button" data-nav="${k.key}" class="btn btn-sm btn-pill ${A?"btn-primary":"btn-ghost"}">
                          ${k.icon}<span>${k.label}</span>
                          ${k.badge?`<span class="badge badge-danger" style="padding:1px 6px;">${k.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${n?L.moon:L.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${L.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${H}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${V.map((k)=>{let A=W.activeTab===k.key;return`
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
    `,W.activeTab==="home")H0=K2(O,R);else if(W.activeTab==="orders")H0=H2(O,R);else if(W.activeTab==="finance")H0=rI(O,R);else if(W.activeTab==="ledger")H0=dI(O,R);else if(W.activeTab==="store")H0=U2(O,R)}function i(){let O=document.getElementById("app-root");if(!O)return;if(H0)H0(),H0=null;if(W.checkingAuth){O.innerHTML=uO();return}if(!W.authenticated){O.innerHTML=OO();return}nO(O)}var R={state:W,render:i,lockVault:F2,refreshDashboardData:X0};function F0(O,I=null){if(W.activeTab=O,I)W.selectedOrderId=I;if(e1(O),i(),window.scrollTo({top:0,behavior:"smooth"}),W.authenticated)X0({quiet:!0})}function VO(){document.addEventListener("click",(O)=>{let I=O.target,u=I.closest("[data-pin-key]");if(u&&!W.authenticated){if(W.pinSubmitting)return;let V=u.getAttribute("data-pin-key");if(W.pinError="",V==="Clear")W.pinDigits="";else if(V==="Back")W.pinDigits=W.pinDigits.slice(0,-1);else if(/^\d$/.test(V)&&W.pinDigits.length<8)W.pinDigits+=V;_0();return}if(I.closest("#btn-pin-submit")&&!W.authenticated){T2();return}if(I.closest("#btn-push-banner-close")){W.pushBanner=null,i();return}if(I.closest("#btn-push-banner-open")){let V=W.pushBanner;if(W.pushBanner=null,V?.url){let{tab:H,orderId:k}=_I(V.url);F0(H,k||V.orderId||null)}else if(V?.orderId)F0("orders",V.orderId);else F0("orders");return}if(I.closest("#btn-theme-toggle")){SI(),i();return}if(I.closest("#btn-lock-session")){F2();return}let n=I.closest("[data-nav]");if(n&&W.authenticated){let V=n.getAttribute("data-nav");if(V)F0(V)}}),document.addEventListener("keydown",(O)=>{if(!W.checkingAuth&&!W.authenticated){if(O.ctrlKey||O.metaKey||O.altKey||W.pinSubmitting)return;if(/^\d$/.test(O.key)&&W.pinDigits.length<8)W.pinDigits+=O.key,W.pinError="",_0();else if(O.key==="Backspace")O.preventDefault(),W.pinDigits=W.pinDigits.slice(0,-1),_0();else if(O.key==="Escape")W.pinDigits="",_0();else if(O.key==="Enter"&&W.pinDigits.length>=4)O.preventDefault(),T2()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&W.authenticated&&Date.now()-y2>t1)X0({quiet:!0})})}function kO(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(O)=>{if(O.data?.type==="ZWUSH_NAVIGATE"&&O.data.url){let{tab:I,orderId:u}=_I(O.data.url);F0(I,u)}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_PUSH_EVENT")if(W.pushBanner={title:I.data.title||"Zwush Vault Notification",body:I.data.body||"",url:I.data.url||"/orders",orderId:I.data.orderId||null},W.authenticated)X0({quiet:!0});else i()})}catch{}}async function HO(){PI();let O=_I(window.location.href);if(W.activeTab=O.tab,O.orderId)W.selectedOrderId=O.orderId;BI(()=>{if(T(),W.authenticated)W.authenticated=!1,W.pinDigits="",W.pinError="Session expired or locked. Enter PIN to continue.",i()}),VO(),kO(),i();try{let I=await F("/api/admin/auth/session",{skipAuthRedirect:!0});W.authenticated=Boolean(I?.authenticated)}catch{W.authenticated=!1}finally{W.checkingAuth=!1}if(i(),W.authenticated)await X0({quiet:!0}),i();setInterval(()=>{if(document.visibilityState==="visible"&&W.authenticated)X0({quiet:!0})},a1)}if(typeof window!=="undefined"&&typeof document!=="undefined")HO();export{OO as renderPinLockView,L2 as renderPinDotsHtml};
