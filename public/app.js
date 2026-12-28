var r0=null;function BI(n){r0=typeof n==="function"?n:null}async function B0(n,I={}){let{method:u="GET",headers:O={},body:k,skipAuthRedirect:V=!1,fetcher:z=globalThis.fetch}=I,N=new Headers(O);if(!N.has("Accept"))N.set("Accept","application/json");let Y=k;if(k!==void 0&&k!==null&&typeof k==="object"&&!(k instanceof FormData)&&!(k instanceof ArrayBuffer)&&!ArrayBuffer.isView(k)&&!(k instanceof Blob)){if(!N.has("Content-Type"))N.set("Content-Type","application/json");Y=JSON.stringify(k)}let y=await z(n,{method:u,headers:N,body:Y,credentials:"same-origin"}),K=await y.json().catch(()=>null);if(y.status===401&&!V&&r0)r0(K);if(!y.ok){let h=K&&typeof K.message==="string"&&K.message||`Request failed (${y.status})`,$=new Error(h);throw $.status=y.status,$.code=K&&K.code||"HTTP_ERROR",$.data=K,$}return K??{}}function T(n,I={}){return B0(n,{...I,method:"GET"})}function Q(n,I,u={}){return B0(n,{...u,method:"POST",body:I})}function d(n,I,u={}){return B0(n,{...u,method:"PATCH",body:I})}function u0(n,I={}){return B0(n,{...I,method:"DELETE"})}function A(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function W(n){let I=Math.round(Number(n)||0);return(I<0?"-Rp ":"Rp ")+Math.abs(I).toLocaleString("id-ID")}function Z(n){return Number(n||0).toLocaleString("id-ID")}function x(n){if(!n)return"-";let I=new Date(n);if(Number.isNaN(I.getTime()))return String(n);return I.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function A0(n){if(!n)return"";let I=new Date(n);if(Number.isNaN(I.getTime()))return"";let u=(O)=>String(O).padStart(2,"0");return`${I.getFullYear()}-${u(I.getMonth()+1)}-${u(I.getDate())}T${u(I.getHours())}:${u(I.getMinutes())}`}function S0(n){if(!n)return"Never";let I=new Date(n).getTime();if(Number.isNaN(I))return String(n);let u=Math.max(0,Math.floor((Date.now()-I)/1000));if(u<60)return"just now";let O=Math.floor(u/60);if(O<60)return`${O}m ago`;let k=Math.floor(O/60);if(k<24)return`${k}h ago`;return`${Math.floor(k/24)}d ago`}var L={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function x0(n=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${n}" height="${n}" style="width:${n}px;height:${n}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var c2={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function J0(n){let I=String(n||"").toUpperCase(),u=c2[I]||{label:I||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${A(u.label)}</span>`}function q(n,I,u,O,k=null){let V=typeof n==="object"&&n!==null?n:{id:n,options:I||[],value:u,action:O,openSelectId:k},{id:z,options:N=[],value:Y,action:H="",placeholder:y="Select...",openSelectId:K=null}=V,h=N.find((E)=>String(E.value)===String(Y))||N[0]||null,$=K===z;return`
      <div class="zw-select" data-zw-select="${A(z)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${A(z)}" aria-haspopup="listbox" aria-expanded="${$?"true":"false"}">
          <span class="truncate" data-zw-label>${A(h?h.label:y)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${$?"is-open":""} zwush-popover">
          ${N.map((E)=>{let _=String(E.value)===String(Y);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${_?"true":"false"}"
                      class="zw-option ${_?"is-selected":""}"
                      data-zw-action="${A(H)}"
                      data-zw-val="${A(E.value)}"
                    >
                      <span class="truncate">${A(E.label)}</span>
                      ${_?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function B(n,I,u=""){let O=typeof n==="object"&&n!==null?n:{id:n,checked:I,label:u},{id:k="",checked:V=!1,label:z="",action:N="",disabled:Y=!1,extraAttr:H=""}=O,y=Boolean(V);return`
      <button
        type="button"
        ${k?`id="${A(k)}"`:""}
        role="switch"
        aria-checked="${y?"true":"false"}"
        aria-label="${A(z)}"
        class="zw-switch"
        ${N?`data-zw-switch="${A(N)}"`:""}
        ${Y?"disabled":""}
        ${H}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function S(n,I,u){let O=Array.isArray(n)?{options:n,value:I,action:u}:n||{},{options:k=[],value:V,action:z="pill",size:N="sm",className:Y=""}=O,H=N==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${A(Y)}" role="group">
        ${k.map((y)=>{let K=String(y.value)===String(V);return`
                  <button
                    type="button"
                    aria-pressed="${K?"true":"false"}"
                    class="btn ${H} btn-pill ${K?"btn-primary":"btn-secondary"}"
                    data-pill-action="${A(z)}"
                    data-pill-val="${A(y.value)}"
                  >
                    ${A(y.label)}
                  </button>
                `}).join("")}
      </div>
    `}function m(n,I,u){if(!n)return;let O=`[data-pill-action="${I}"]`;n.querySelectorAll(O).forEach((k)=>{k.addEventListener("click",()=>{let V=k.getAttribute("data-pill-val");if(n.querySelectorAll(O).forEach((z)=>{let N=z===k;z.classList.toggle("btn-primary",N),z.classList.toggle("btn-secondary",!N),z.setAttribute("aria-pressed",N?"true":"false")}),typeof u==="function")u(V,k)})})}function i(n,I){if(!n)return()=>{};let u=(k=null)=>{n.querySelectorAll("[data-zw-select]").forEach((V)=>{if(k&&V.getAttribute("data-zw-select")===k)return;V.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),V.querySelector(".zw-popover")?.classList.remove("is-open")})},O=(k)=>{let V=k.target.closest("[data-zw-trigger]");if(V&&n.contains(V)){k.stopPropagation();let N=V.getAttribute("data-zw-trigger"),H=V.closest("[data-zw-select]")?.querySelector(".zw-popover"),y=!H?.classList.contains("is-open");u(y?N:null),V.setAttribute("aria-expanded",y?"true":"false"),H?.classList.toggle("is-open",y);return}let z=k.target.closest("[data-zw-action]");if(z&&n.contains(z)){let N=z.getAttribute("data-zw-action"),Y=z.getAttribute("data-zw-val"),H=z.closest("[data-zw-select]");if(H){let y=H.querySelector("[data-zw-label]"),K=z.querySelector("span")?.textContent||Y;if(y)y.textContent=K;H.querySelectorAll(".zw-option").forEach((h)=>{let $=h===z;h.classList.toggle("is-selected",$),h.setAttribute("aria-selected",$?"true":"false")}),H.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),H.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof I==="function")I(N,Y,z);return}if(!k.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",O),()=>document.removeEventListener("click",O)}var P0=null;function F(){if(typeof document==="undefined")return;if(P0)P0(),P0=null;let n=document.getElementById("modal-root");if(n)n.classList.remove("is-open"),n.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function c(n,I){if(typeof document==="undefined")return;F();let u=document.getElementById("modal-root");if(!u)return;u.innerHTML=`<div class="modal-panel">${n}</div>`,u.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let O=u.querySelector(".modal-panel"),k=(N)=>{if(N.target===u)F()},V=(N)=>{if(N.key==="Escape")F()};u.addEventListener("click",k),document.addEventListener("keydown",V),u.querySelectorAll("[data-modal-close]").forEach((N)=>{N.addEventListener("click",()=>F())});let z=typeof I==="function"?I(O,F):null;P0=()=>{if(u.removeEventListener("click",k),document.removeEventListener("keydown",V),typeof z==="function")z()}}function w({title:n,message:I,confirmLabel:u="Confirm",confirmTone:O="btn-primary",noteLabel:k="",notePlaceholder:V="",noteRequired:z=!1,defaultNote:N="",showSilentToggle:Y=!1,defaultSilent:H=!1,onConfirm:y}){let K=Boolean(H),h=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${A(n)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${I?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${A(I)}</p>`:""}
        ${k?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${A(k)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${A(N)}" placeholder="${A(V)}" ${z?"required":""} />
                   </label>`:""}
        ${Y?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${B({id:"zw-confirm-silent",checked:K,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${A(O)}">${A(u)}</button>
        </div>
      </form>
    `;c(h,($)=>{let E=$.querySelector("#zw-confirm-silent");if(E)E.addEventListener("click",()=>{K=!K,E.setAttribute("aria-checked",K?"true":"false")});let _=$.querySelector("#zw-confirm-form"),X=$.querySelector("#zw-confirm-submit");_?.addEventListener("submit",async(C)=>{C.preventDefault();let j=$.querySelector("#zw-confirm-note"),G=j?j.value.trim():"";X.disabled=!0;try{await y({note:G,silent:K}),F()}catch(b){J(b?.message||"Action failed","error"),X.disabled=!1}})})}function J(n,I="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let O=I==="success"?"var(--success)":I==="error"?"var(--danger)":I==="warning"?"var(--warning)":"var(--accent)",k=document.createElement("div");k.className="surface",k.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",k.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${O};flex-shrink:0;"></span><span>${A(n)}</span>`,u.appendChild(k),setTimeout(()=>{k.style.opacity="0",setTimeout(()=>k.remove(),200)},3200)}var v2={dark:"#111318",light:"#F5F6F8"};function h0(){if(typeof window==="undefined")return"dark";try{let n=window.localStorage?.getItem("zwush_admin_theme");if(n==="light"||n==="dark")return n}catch{}return"dark"}function PI(n){let I=n==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",I),u.style.colorScheme=I;let O=document.querySelector('meta[name="theme-color"]');if(O)O.setAttribute("content",v2[I])}return I}function a0(n){let I=PI(n);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",I)}catch{}return I}function SI(){return PI(h0())}function xI(){let n=h0()==="light"?"dark":"light";return a0(n)}var t0=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var s=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),b2=Date.parse("2026-11-13T00:00:00+07:00"),p2=Date.parse("2026-12-12T00:00:00+07:00"),p=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),k0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),i0=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),iI=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function r(n){if(n===null||n===void 0||n==="")return Number.NaN;if(n instanceof Date)return n.getTime();if(typeof n==="number"){if(!Number.isFinite(n))return Number.NaN;return n<100000000000?n*1000:n}let I=String(n).trim();if(!I)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(I)){let u=Number(I);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(I)}function E0(n){let I=new Date(n+25200000),u=I.getUTCFullYear(),O=String(I.getUTCMonth()+1).padStart(2,"0"),k=String(I.getUTCDate()).padStart(2,"0"),V=String(I.getUTCHours()).padStart(2,"0");return{year:u,month:O,day:k,hour:V,ym:`${u}-${O}`,ymd:`${u}-${O}-${k}`}}function o(n,I){if(!I||I<=0)return 0;return Math.round(n/I*1000)/10}function I0(n){if(!n||typeof n!=="object")return!0;let I=Number(n.tokenRateIdr)||0,u=Number(n.brlRateIdr)||0;if(I<=0)return!0;let O=Math.abs(I-1773.05)<0.05,k=u<=0||Math.abs(u-3120)<0.05;return O&&k}function e0(n){if(!n||I0(n))return{...s,tryRateIdr:n?.tryRateIdr!==void 0&&n?.tryRateIdr!==null?Number(n.tryRateIdr):s.tryRateIdr};return{brlRateIdr:Number(n.brlRateIdr)||s.brlRateIdr,tryRateIdr:n.tryRateIdr!==void 0&&n.tryRateIdr!==null?Number(n.tryRateIdr):s.tryRateIdr,minecoinRateIdr:Number(n.minecoinRateIdr)||s.minecoinRateIdr,tokenRateIdr:Number(n.tokenRateIdr)||s.tokenRateIdr}}function X0(n=[],I=null){let u=e0(I),O=Array.isArray(n)?n:[];if(O.length===0)return{...u,basis:"latest_default"};let k=O.map((K)=>({...K,_ts:r(K?.occurredAt)})).filter((K)=>Number.isFinite(K._ts)).sort((K,h)=>h._ts-K._ts),V=k.find((K)=>K.type==="FX_DEPOSIT"&&String(K.fxCurrency||"").toUpperCase()==="BRL"&&Number(K.fxIn)>0&&(Number(K.cashOut)>0||Number(K.capitalCostIdr)>0)),z=V?Math.round((Number(V.cashOut)||Number(V.capitalCostIdr))/Number(V.fxIn)*100)/100:u.brlRateIdr,N=k.find((K)=>K.type==="MINECOIN_BUY"&&Number(K.minecoinsIn)>0),Y=u.minecoinRateIdr;if(N){let h=k.filter((_)=>_.type==="MINECOIN_BUY"&&Number(_.minecoinsIn)>0&&N._ts-_._ts<=86400000&&N._ts-_._ts>=0),$=0,E=0;for(let _ of h){let C=String(_.fxCurrency||"").toUpperCase()==="BRL"&&Number(_.fxOut)>0?Number(_.fxOut)*z:Number(_.cashOut)>0?Number(_.cashOut):Number(_.capitalCostIdr)||0;if(C>0)$+=C,E+=Number(_.minecoinsIn)}if(E>0&&$>0)Y=Math.round($/E*100)/100}let H=k.find((K)=>K.type==="TOKEN_CONVERT"&&Number(K.tokensIn)>0&&Number(K.minecoinsOut)>0),y=H?Math.round(Number(H.minecoinsOut)*Y/Number(H.tokensIn)*100)/100:Math.round(5990*Y/50*100)/100;return{brlRateIdr:z,tryRateIdr:u.tryRateIdr,minecoinRateIdr:Y,tokenRateIdr:y,basis:V||N||H?"latest_restock":"latest_default"}}function II(n){if(!n)return p.ERA3;let I=String(n.id||"").trim();if(n.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(t0,I))return p.ERA1;let u=r(n.createdAt);if(!Number.isFinite(u))return p.ERA3;if(u<b2)return p.ERA1;if(u<p2)return p.ERA2;return p.ERA3}function O0(n,I=null){let u=II(n),O=String(n?.id||"").trim(),k=Math.max(0,Number(n?.tokenCost)||0),V=Math.max(0,Math.round(Number(n?.totalNominal)||0)),z=0,N="era3_brazil",Y="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(t0,O))z=t0[O],N="excel",Y="Excel exact";else if(u.id==="ERA1")z=Math.round(k*1773.05),N="era1_turkey",Y="Era 1 TRY rate";else if(u.id==="ERA2")z=Math.round(k*5950),N="era2_bundle",Y="Rp 5.950/tok";else{let K=Number(I),h=Number.isFinite(K)&&K>0&&Math.abs(K-1773.05)>=0.05;z=Math.round(k*(h?K:4410.67)),N=h?"live_ledger":"era3_brazil",Y=h?"Live ledger":"Rp 4.411/tok"}let H=V-z,y=o(H,V);return{era:u,tokens:k,revenueIdr:V,cogsIdr:z,profitIdr:H,marginPercent:y,source:N,sourceLabel:Y}}function d2(n=[],I=null){let u={ERA1:{...p.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...p.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...p.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let Y of Array.isArray(n)?n:[]){if(Y?.status!=="SUCCESS")continue;let H=O0(Y,I),y=u[H.era.id];if(!y)continue;y.salesCount+=1,y.tokensSold+=H.tokens,y.grossRevenue+=H.revenueIdr,y.capitalCost+=H.cogsIdr,y.grossProfit+=H.profitIdr}let O=[u.ERA1,u.ERA2,u.ERA3].map((Y)=>({...Y,marginPercent:o(Y.grossProfit,Y.grossRevenue)})),k=(Y)=>{let H=Y.reduce((y,K)=>({salesCount:y.salesCount+K.salesCount,tokensSold:y.tokensSold+K.tokensSold,grossRevenue:y.grossRevenue+K.grossRevenue,capitalCost:y.capitalCost+K.capitalCost,grossProfit:y.grossProfit+K.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...H,marginPercent:o(H.grossProfit,H.grossRevenue)}},V=k([O[2]]),z=k([O[0],O[1]]),N=k(O);return{eras:O,activeTotal:V,archiveTotal:z,allTime:N}}function o2(n,I,u){let O=E0(u);if(I==="all")return n;if(I==="year")return n.filter((k)=>{let V=r(k.createdAt);return Number.isFinite(V)&&E0(V).year===O.year});if(I==="month")return n.filter((k)=>{let V=r(k.createdAt);return Number.isFinite(V)&&E0(V).ym===O.ym});if(I==="week"){let k=Date.parse(`${O.ymd}T00:00:00+07:00`)-518400000;return n.filter((V)=>{let z=r(V.createdAt);return Number.isFinite(z)&&z>=k})}if(I==="day")return n.filter((k)=>{let V=r(k.createdAt);return Number.isFinite(V)&&E0(V).ymd===O.ymd});return n}function s2(n,I,u=!1){let O=E0(I),k=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(n==="day")return`Today (${O.ymd})`;if(n==="week")return"Last 7 Days";if(n==="month")return`Month (${O.ym})`;if(n==="year")return`Year (${O.year}) · ${k}`;return k}function w0(n,I=[],u=[]){let O=Array.isArray(n?.accountWallets)?n.accountWallets:[],k=O.length>0?O.filter((E)=>E.status!=="RETIRED"&&E.status!=="BANNED"):(Array.isArray(I)?I:[]).filter((E)=>E.status!=="RETIRED"&&E.status!=="BANNED"),V=Array.isArray(u)&&u.length>0?X0(u,n?.weightedRates):e0(n?.weightedRates),z=n?.assetValuation,N=z&&Number.isFinite(Number(z.brlCount))?Math.round(Number(z.brlCount)*100)/100:Math.round(k.reduce((E,_)=>E+(Number(_.brl)||0),0)*100)/100,Y=z&&Number.isFinite(Number(z.minecoinsCount))?Math.round(Number(z.minecoinsCount)):Math.round(k.reduce((E,_)=>E+(Number(_.minecoins)||0),0)),H=z&&Number.isFinite(Number(z.tokensCount))?Math.round(Number(z.tokensCount)):Math.round(k.reduce((E,_)=>E+(Number(_.tokens??_.tokenBalance)||0),0)),y=Math.round(k.reduce((E,_)=>E+(Number(_.costumeTokens)||0),0)),K=Math.round(N*V.brlRateIdr),h=Math.round(Y*V.minecoinRateIdr),$=Math.round(H*V.tokenRateIdr);return{activeAccountsCount:k.length,totalBrl:N,brlIdr:K,totalMinecoins:Y,minecoinsIdr:h,totalTokens:H,tokensIdr:$,totalCostumeTokens:y,totalValueIdr:K+h+$,rates:V}}function wI(n=[]){let I=(Array.isArray(n)?n:[]).filter((V)=>V?.status==="SUCCESS"&&II(V).id==="ERA2").sort((V,z)=>(r(z.createdAt)||0)-(r(V.createdAt)||0)),u=I.reduce((V,z)=>V+Math.max(0,Number(z.tokenCost)||0),0),O=Math.ceil(u/20),k=I.map((V)=>{let z=Math.max(0,Number(V.tokenCost)||0),N=Math.round(z*5950);return{id:`win-${V.id}`,occurredAt:V.createdAt,type:"HIVE_SALE",description:`${V.itemName||"Hive Gift"} (${z} tok · COGS Rp ${N.toLocaleString("id-ID")})`,orderId:V.id,recipient:V.gamertag||null,accountName:V.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(V.totalNominal)||0)),cashOut:N,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:z}});if(O>0)k.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${O} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${O} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:O*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:O*2740,minecoinsOut:O*2635,tokensIn:O*20,tokensOut:0});return k}function gI(n,I=[],u="all",O={}){let k=typeof O==="number"?{nowMs:O,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:O?.nowMs??Date.now(),brazilEraOnly:Boolean(O?.brazilEraOnly),ledgerEntries:Array.isArray(O?.ledgerEntries)?O.ledgerEntries:[]},{nowMs:V,brazilEraOnly:z,ledgerEntries:N}=k,Y=(Array.isArray(I)?I:[]).filter((U)=>U?.status==="SUCCESS");if(Y.length===0)return n;let H=n&&typeof n==="object"?n:{},y=N.length>0?X0(N,H.weightedRates):e0(H.weightedRates),K=N.length>0||!I0(H.weightedRates)?y.tokenRateIdr:null,h=d2(Y,K),$=Array.isArray(H.categories)?H.categories.find((U)=>U.code==="HIVE"):null,E=Number($?.salesCount)||0;if(!z&&E>Y.length&&Number(H.performance?.capitalCost)>0)return{...H,weightedRates:y,eraBreakdown:h,brazilEraOnly:z,eraReconciled:!0};let X=z?Y.filter((U)=>II(U).id==="ERA3"):Y,C=o2(X,u,V),j=0,G=0,b=0,g=new Map;for(let U of C){let R=O0(U,K);j+=R.revenueIdr,G+=R.cogsIdr,b+=1;let N0=r(U.createdAt);if(!Number.isFinite(N0))continue;let H0=E0(N0),e=u==="day"?`${H0.hour}:00`:u==="week"||u==="month"?H0.ymd.slice(5):H0.ym,M0=g.get(e)||{label:e,revenue:0,netProfit:0,sales:0};M0.revenue+=R.revenueIdr,M0.netProfit+=R.profitIdr,M0.sales+=1,g.set(e,M0)}let F0=(Array.isArray(H.categories)?H.categories:[]).find((U)=>U.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},b0=Number(F0.grossRevenue)||0,JI=Number(F0.capitalCost)||0,XI=Number(F0.salesCount)||0,p0=Number(H.performance?.opCost??H.opExpenses?.totalIdr)||0,d0=u==="all",L0=j+(d0?b0:0),fI=G+(d0?JI:0),o0=b+(d0?XI:0),CI=L0-fI,WI=CI-p0,x2=o0>0?Math.round(L0/o0):0,ZI=new Map;for(let U of Array.isArray(H.monthlyMatrix)?H.monthlyMatrix:[])if(U?.month)ZI.set(U.month,Number(U.opCost)||0);let s0=new Map;for(let U of X){let R=r(U.createdAt);if(!Number.isFinite(R))continue;let N0=E0(R).ym,H0=O0(U,K),e=s0.get(N0)||{month:N0,grossRevenue:0,capitalCost:0,opCost:ZI.get(N0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};e.grossRevenue+=H0.revenueIdr,e.capitalCost+=H0.cogsIdr,e.grossProfit+=H0.profitIdr,e.sales+=1,s0.set(N0,e)}let i2=Array.from(s0.values()).sort((U,R)=>R.month.localeCompare(U.month)).map((U)=>{let R=U.grossProfit-U.opCost;return{...U,netProfit:R,marginPercent:o(R,U.grossRevenue)}}),jI=Array.from(g.values()).sort((U,R)=>U.label.localeCompare(R.label)),j0=z?h.activeTotal:h.allTime,D0=j0.grossRevenue,QI=j0.capitalCost,qI=j0.grossProfit,_0=D0+b0,w2=QI+JI,GI=j0.salesCount+XI,TI=_0-w2,g2=Number(H.opExpenses?.totalIdr??p0)||0,R2=TI-g2,m2=[{code:"HIVE",label:"Hive Gifting",salesCount:j0.salesCount,grossRevenue:D0,capitalCost:QI,grossProfit:qI,marginPercent:o(qI,D0),revenueSharePercent:o(D0,_0)},{...F0,revenueSharePercent:o(b0,_0)}],l=H.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},UI=l.tokensIdr>0&&!I0(H.weightedRates)?l.tokensIdr:Math.round((Number(l.tokensCount)||0)*y.tokenRateIdr),FI=l.minecoinsIdr>0&&!I0(H.weightedRates)?l.minecoinsIdr:Math.round((Number(l.minecoinsCount)||0)*y.minecoinRateIdr),LI=l.brlIdr>0&&!I0(H.weightedRates)?l.brlIdr:Math.round((Number(l.brlCount)||0)*y.brlRateIdr),DI={...l,tokensIdr:UI,minecoinsIdr:FI,brlIdr:LI,totalIdr:UI+FI+LI},MI=Number(H.bankBalance)||0,l0=MI+DI.totalIdr;return{...H,weightedRates:y,assetValuation:DI,netWorth:l0,performance:{range:u,label:s2(u,V,z),grossRevenue:L0,capitalCost:fI,opCost:p0,grossProfit:CI,netProfit:WI,marginPercent:o(WI,L0),salesCount:o0,aov:x2},chartBuckets:jI.length>0?jI:H.chartBuckets||[],monthlyMatrix:i2,categories:m2,ratios:{...H.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:GI>0?Math.round(_0/GI):0,grossMargin:o(TI,_0),netMargin:o(R2,_0),cashLiquidityRatio:l0>0?o(MI,l0):H.ratios?.cashLiquidityRatio||0},eraBreakdown:h,brazilEraOnly:z,eraReconciled:!0}}var nI=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var zI=new Set(["HIVE_SALE","REFUND_REVERSAL"]),cI=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],kI=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],vI=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],l2={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},Y0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],NI=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function r2(n={},I={},u=""){let O=[],k=String(u||"").trim();for(let V of NI){let z=I[V.key];if(z===""||z===null||z===void 0)continue;let N=Math.round(Number(n?.[V.key])||0),Y=Math.max(0,Math.round(Number(z)||0)),H=Y-N;if(H===0)continue;O.push({type:"BANK_ADJUSTMENT",description:k?`${k} (${V.label})`:`Balance Sync: ${V.label} -> ${W(Y)}`,accountName:null,paymentChannel:V.key,cashIn:H>0?H:0,cashOut:H<0?Math.abs(H):0})}return O}function a2(n,I="QRIS",u="BANK",O=""){let k=Math.round(Number(n)||0);if(k<=0)throw new Error("Transfer amount must be greater than Rp 0");let V=String(I||"QRIS").toUpperCase(),z=String(u||"BANK").toUpperCase();if(V===z)throw new Error("Source and destination channels must be different");let N=(H)=>NI.find((y)=>y.key===H)?.label||H,Y=String(O||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${Y} Out (${N(V)} -> ${N(z)})`,accountName:null,paymentChannel:V,cashIn:0,cashOut:k},{type:"BANK_ADJUSTMENT",description:`${Y} In (${N(V)} -> ${N(z)})`,accountName:null,paymentChannel:z,cashIn:k,cashOut:0}]}var t2=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],e2=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],In={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function D(n){let I=Math.round(Number(n)||0);return I>0?I:0}function R0(n){let I=Number(n)||0;return I>0?Math.round(I*100)/100:0}function uI(n,I){if(!n)return"-";return`${n>0?"+":"-"}${I(Math.abs(n))}`}function f0(n){if(!n)return"COIN_SALE";if(cI.some((I)=>I.id===n))return n;return l2[String(n).toLowerCase()]||"COIN_SALE"}function VI(n){let I=f0(n);return I==="FX_DEPOSIT"||I==="PRIVE"||I==="BANK_ADJUST"?"BANK":"QRIS"}function RI(n,I){let u=f0(n);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return I||"__NONE__"}function m0(n=[],I=[],u="filter"){let O=new Map;for(let z of[...n,...I]){let N=String(z?.gamertag||"").trim();if(!N||O.has(N.toLowerCase()))continue;O.set(N.toLowerCase(),{gamertag:N,status:String(z?.status||"ACTIVE").toUpperCase()})}let k=Array.from(O.values()).sort((z,N)=>{let Y=z.status==="RETIRED"||z.status==="BANNED"?1:0,H=N.status==="RETIRED"||N.status==="BANNED"?1:0;if(Y!==H)return Y-H;return z.gamertag.localeCompare(N.gamertag)}),V=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let z of k){let N=z.status==="RETIRED"||z.status==="BANNED";V.push({value:z.gamertag,label:u==="filter"?`Account: ${z.gamertag}${N?` (${z.status})`:""}`:`${z.gamertag}${N?` (${z.status})`:""}`})}return V}function bI(n){let I=String(n||"").trim();if(!I)return;let u=I;if(/^\d{4}-\d{2}-\d{2}$/.test(I))u=`${I}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(I))u=I.replace(/\s+/,"T");let O=new Date(u);if(Number.isNaN(O.getTime()))throw new Error("Invalid date/time selected");return O.toISOString()}function HI(n){let I=String(n||"").trim();if(!I||I==="__NONE__"||I==="ALL"||I==="-")return null;return I}function nn(n,I={}){let u=f0(n),O=bI(I.backdate),k=HI(I.accountName),V=I.paymentChannel?String(I.paymentChannel).toUpperCase():null,z=O?{occurredAt:O}:{};switch(u){case"COIN_SALE":{let N=String(I.itemName||"").trim()||"Minecoins",Y=String(I.buyer||"").trim()||null,H=String(I.recipient||"").trim()||Y,y=D(I.cashIn),K=D(I.cashOut),h=D(I.minecoinsIn),$=D(I.minecoinsOut),E=D(I.capitalCostIdr),_=String(I.description||"").trim()||`${N}${Y?` -> ${Y}`:""}`;return{...z,type:"COIN_SALE",description:_,buyer:Y,recipient:H,itemName:N,accountName:k,paymentChannel:V||"QRIS",cashIn:y,cashOut:K,minecoinsIn:h,minecoinsOut:$,...K===0&&E>0?{capitalCostIdr:E}:{}}}case"FX_DEPOSIT":{let N=R0(I.fxIn),Y=D(I.cashOut),H=String(I.description||"").trim()||`DEPOSIT BRL (R$ ${N})`;return{...z,type:"FX_DEPOSIT",description:H,accountName:k,paymentChannel:V||"BANK",fxCurrency:"BRL",fxIn:N,cashOut:Y}}case"MINECOIN_BUY":{let N=D(I.minecoinsIn),Y=R0(I.fxOut),H=D(I.cashOut),y=String(I.description||"").trim()||`Buy ${Z(N)} Minecoins`;return{...z,type:"MINECOIN_BUY",description:y,accountName:k,minecoinsIn:N,cashOut:H,fxCurrency:Y>0?"BRL":null,fxOut:Y}}case"TOKEN_CONVERT":{let N=D(I.tokensIn),Y=D(I.minecoinsOut),H=String(I.description||"").trim()||`${N} gift tokens`;return{...z,type:"TOKEN_CONVERT",description:H,accountName:k,tokensIn:N,minecoinsOut:Y}}case"GIVEAWAY":{let N=D(I.tokensOut),Y=D(I.cashOut),H=D(I.capitalCostIdr),y=String(I.recipient||"").trim()||null,K=String(I.description||"").trim()||"Giveaway / Promo";return{...z,type:"GIVEAWAY",description:K,accountName:k,recipient:y,tokensOut:N,cashOut:Y,...H>0?{capitalCostIdr:H}:{}}}case"OP_COST":{let N=D(I.cashOut),Y=D(I.minecoinsOut),H=String(I.description||"").trim()||"OP Cost";return{...z,type:"OP_COST",description:H,accountName:k,paymentChannel:V,cashOut:N,minecoinsOut:Y}}case"PRIVE":{let N=D(I.cashOut),Y=String(I.description||"").trim()||"Prive Withdrawal";return{...z,type:"PRIVE",description:Y,accountName:k,paymentChannel:V||"BANK",cashOut:N}}case"BANK_ADJUST":{let N=I.adjustKind||"CASHBACK_INTEREST",Y=D(I.amount),H=N==="BANK_OUT",y=N==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":N==="BANK_IN"||N==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",K=y==="CAPITAL_INJECTION"?"Capital Injection":y==="BANK_ADJUSTMENT"?H?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...z,type:y,description:String(I.description||"").trim()||K,accountName:k,paymentChannel:V||"BANK",cashIn:H?0:Y,cashOut:H?Y:0}}case"TOKEN_WRITE_OFF":{let N=D(I.tokensOut),Y=D(I.capitalCostIdr),H=String(I.description||"").trim()||"Token Write-Off";return{...z,type:"TOKEN_WRITE_OFF",description:H,accountName:k,tokensOut:N,...Y>0?{capitalCostIdr:Y}:{}}}}}function OI(n,I){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${n.map((u)=>`<button type="button" data-${I}="${A(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${A(u.label)}</button>`).join("")}
      </div>
    `}function un(n){let I=f0(n.mode),u=m0(n.accounts||[],n.wallets||[],"picker"),O=n.accountName||u.find((N)=>N.value!=="__NONE__")?.value||"__NONE__",k=n.paymentChannel||VI(I),V=Number(n.rates?.tokenRateIdr)||s.tokenRateIdr,z="";if(I==="COIN_SALE")z=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${OI(kI,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${A(n.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${A(n.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${A(n.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${A(n.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${A(n.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${A(n.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${A(n.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${q({id:"ql-channel",options:Y0,value:k,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${q({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(I==="FX_DEPOSIT")z=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${A(n.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${A(n.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${A(n.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${q({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${q({id:"ql-channel",options:Y0,value:k,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(I==="MINECOIN_BUY")z=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${OI(kI,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${A(n.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${A(n.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${A(n.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${A(n.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${q({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
          </div>
        `;else if(I==="TOKEN_CONVERT")z=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${OI(vI,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${A(n.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${A(n.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${A(n.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${q({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
          </div>
        `;else if(I==="GIVEAWAY")z=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${A(n.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${A(n.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${A(n.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${A(n.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${q({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${A(Z(Math.round(V)))} / tok).
          </div>
        `;else if(I==="OP_COST")z=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${A(n.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${A(n.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${A(n.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${q({id:"ql-channel",options:Y0,value:k,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${q({id:"ql-account",options:u,value:n.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(I==="PRIVE")z=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${A(n.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${A(n.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${q({id:"ql-channel",options:Y0,value:k,action:"ql-set-channel"})}
          </div>
        `;else if(I==="BANK_ADJUST"){let N=n.adjustKind||"CASHBACK_INTEREST";z=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${S({options:t2,value:N,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${A(n.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${A(n.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${q({id:"ql-channel",options:Y0,value:k,action:"ql-set-channel"})}
          </div>
        `}else if(I==="TOKEN_WRITE_OFF")z=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${A(n.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${A(n.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${q({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${A(n.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${cI.map((N)=>`<button type="button" data-ql-mode="${A(N.id)}" class="btn btn-sm btn-pill ${I===N.id?"btn-primary":"btn-secondary"}">${A(N.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${z}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${A(n.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function On(n,I,u){let O=(k,V)=>{let z=n.querySelector(k);if(z)z.value=String(V)};if(I==="COIN_SALE")if(O("#ql-item",u.itemName),O("#ql-cash-out",u.idrCost),u.fxOut>0)O("#ql-mc-in",0),O("#ql-mc-out",u.minecoins);else O("#ql-mc-in",u.minecoins),O("#ql-mc-out",u.minecoins),O("#ql-cap-cost","");else if(I==="MINECOIN_BUY")O("#ql-mc-in",u.minecoins),O("#ql-cash-out",u.idrCost),O("#ql-fx-out",u.fxOut),O("#ql-desc",u.fxOut>0?`Buy ${Z(u.minecoins)} Minecoins (BRL)`:`Buy ${Z(u.minecoins)} Minecoins`)}function kn(n,I){let u=(O,k)=>{let V=n.querySelector(O);if(V)V.value=String(k)};u("#ql-tok-in",I.tokens),u("#ql-mc-out",I.minecoinsOut),u("#ql-desc",I.description)}function C0(n,I="COIN_SALE"){let{state:u}=n,O=f0(I),V=m0(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((Y)=>Y.value!=="__NONE__")?.value||"__NONE__",z={mode:O,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:RI(O,V),paymentChannel:VI(O),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},N=()=>{let Y=un(z);c(Y,(H)=>{let y=i(H,($,E)=>{if($==="ql-set-account")z.accountName=E;if($==="ql-set-channel")z.paymentChannel=E});m(H,"ql-adjust-kind",($)=>{z.adjustKind=$;let E=H.querySelector("#ql-desc");if(E){let _={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};E.value=_[$]||E.value}}),H.querySelector("#ql-set-now")?.addEventListener("click",()=>{let $=A0(new Date().toISOString()),E=H.querySelector("#ql-backdate");if(E)E.value=$;z.backdate=$}),H.querySelectorAll("[data-ql-mode]").forEach(($)=>{$.addEventListener("click",()=>{z.mode=f0($.getAttribute("data-ql-mode")),z.backdate=H.querySelector("#ql-backdate")?.value||"",z.paymentChannel=VI(z.mode),z.accountName=RI(z.mode,V),N()})}),H.querySelectorAll("[data-mc-preset]").forEach(($)=>{$.addEventListener("click",()=>{let E=kI.find((_)=>_.id===$.getAttribute("data-mc-preset"));if(!E)return;if(On(H,z.mode,E),z.mode==="COIN_SALE"&&E.fxOut>0){let _=Number(z.rates?.minecoinRateIdr)||s.minecoinRateIdr,X=H.querySelector("#ql-cap-cost");if(X)X.value=String(Math.round(E.minecoins*_))}J(`Applied ${E.label}`,"info")})}),H.querySelectorAll("[data-tok-preset]").forEach(($)=>{$.addEventListener("click",()=>{let E=vI.find((_)=>_.id===$.getAttribute("data-tok-preset"));if(!E)return;kn(H,E),J(`Applied ${E.label}`,"info")})});let K=H.querySelector("#ql-form"),h=H.querySelector("#ql-submit");return K?.addEventListener("submit",async($)=>{$.preventDefault();let E=(X)=>H.querySelector(X)?.value??"",_;try{_=nn(z.mode,{accountName:z.accountName,paymentChannel:z.paymentChannel,adjustKind:z.adjustKind,backdate:E("#ql-backdate"),buyer:E("#ql-buyer"),itemName:E("#ql-item"),description:E("#ql-desc"),recipient:E("#ql-recipient"),cashIn:E("#ql-cash-in"),cashOut:E("#ql-cash-out"),fxIn:E("#ql-fx-in"),fxOut:E("#ql-fx-out"),minecoinsIn:E("#ql-mc-in"),minecoinsOut:E("#ql-mc-out"),tokensIn:E("#ql-tok-in"),tokensOut:E("#ql-tok-out"),capitalCostIdr:E("#ql-cap-cost"),amount:E("#ql-amount")})}catch(X){J(X?.message||"Invalid input","error");return}if(_.type==="GIVEAWAY"&&_.tokensOut<=0&&_.cashOut<=0){J("Enter tokens out or cash out for giveaway","error");return}if(_.type==="OP_COST"&&_.cashOut<=0&&_.minecoinsOut<=0){J("Enter cash out or minecoins out for OP cost","error");return}h.disabled=!0;try{let X=await Q("/api/admin/ledger",_);F();let C=X?.entry?.orderId||X?.entry?.type||"Entry";if(J(`Saved ${C}`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0})}catch(X){J(X?.message||"Failed saving ledger entry","error"),h.disabled=!1}}),y})};N()}var Vn=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],zn=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],Nn=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function g0(n){let I=String(n??"").trim();if(!I||I==="__NONE__")return null;return I}function Hn(n={}){let I=String(n.description??"").trim();if(!I)throw new Error("Description is required");let u=bI(n.occurredAt),O=String(n.type??"").trim().toUpperCase(),k=String(n.paymentChannel??"").trim().toUpperCase(),V=String(n.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...O?{type:O}:{},description:I,orderId:g0(n.orderId),accountName:HI(n.accountName),paymentChannel:!k||k==="__NONE__"?null:k,cashIn:D(n.cashIn),cashOut:D(n.cashOut),fxCurrency:!V||V==="__NONE__"?null:V,fxIn:R0(n.fxIn),fxOut:R0(n.fxOut),minecoinsIn:D(n.minecoinsIn),minecoinsOut:D(n.minecoinsOut),tokensIn:D(n.tokensIn),tokensOut:D(n.tokensOut),capitalCostIdr:D(n.capitalCostIdr),buyer:g0(n.buyer),recipient:g0(n.recipient),itemName:g0(n.itemName)}}function An(n={}){let I=m0(n.accounts||[],n.wallets||[],"picker"),u=HI(n.accountName);if(u&&!I.some((Y)=>Y.value===u))I.push({value:u,label:u});let O=u||"__NONE__",k=n.paymentChannel?String(n.paymentChannel).toUpperCase():"__NONE__",V=n.fxCurrency?String(n.fxCurrency).toUpperCase():"__NONE__",z=n.occurredAtLocal!==void 0?n.occurredAtLocal:A0(n.occurredAt),N=zI.has(n.type)&&Boolean(n.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${A(n.orderId||n.id||"")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${N?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`:""}

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${q({id:"el-type",options:Vn,value:n.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${A(z)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${A(n.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${A(n.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${A(n.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${q({id:"el-fx-currency",options:Nn,value:V,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${A(n.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${A(n.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${A(n.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${A(n.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${A(n.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${A(n.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${A(n.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${q({id:"el-account",options:I,value:O,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${q({id:"el-channel",options:zn,value:k,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${A(n.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${A(n.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${A(n.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${A(n.recipient??"")}" />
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
    `}function pI(n,I,u){let O=zI.has(I.type)&&Boolean(I.orderId);w({title:O?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:O?`Removes "${I.description}" (${x(I.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${I.description}" (${x(I.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await u0(`/api/admin/ledger/${encodeURIComponent(I.id)}`),J("Ledger entry deleted","info"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function hn(n,I,{onDeletedOrSaved:u}={}){if(!I)return;let{state:O}=n,k={...I,accounts:O.accounts||[],wallets:O.financeSummary?.accountWallets||[],type:I.type||"OP_COST",accountName:I.accountName||"__NONE__",paymentChannel:I.paymentChannel||"__NONE__",fxCurrency:I.fxCurrency||"__NONE__",occurredAtLocal:A0(I.occurredAt)},V=An(k);c(V,(z)=>{let N=i(z,(y,K)=>{if(y==="el-set-type")k.type=K;if(y==="el-set-account")k.accountName=K;if(y==="el-set-channel")k.paymentChannel=K;if(y==="el-set-fx-currency")k.fxCurrency=K});z.querySelector("#el-set-now")?.addEventListener("click",()=>{let y=A0(new Date().toISOString()),K=z.querySelector("#el-occurred-at");if(K)K.value=y;k.occurredAtLocal=y}),z.querySelector("#el-delete")?.addEventListener("click",()=>{F(),pI(n,I,u)});let Y=z.querySelector("#el-form"),H=z.querySelector("#el-submit");return Y?.addEventListener("submit",async(y)=>{y.preventDefault();let K=($)=>z.querySelector($)?.value??"",h;try{h=Hn({occurredAt:K("#el-occurred-at"),type:k.type,description:K("#el-desc"),orderId:K("#el-order-id"),accountName:k.accountName,paymentChannel:k.paymentChannel,cashIn:K("#el-cash-in"),cashOut:K("#el-cash-out"),fxCurrency:k.fxCurrency,fxIn:K("#el-fx-in"),fxOut:K("#el-fx-out"),minecoinsIn:K("#el-mc-in"),minecoinsOut:K("#el-mc-out"),tokensIn:K("#el-tok-in"),tokensOut:K("#el-tok-out"),capitalCostIdr:K("#el-cap-cost"),buyer:K("#el-buyer"),recipient:K("#el-recipient"),itemName:K("#el-item")})}catch($){J($?.message||"Invalid input","error");return}if(H)H.disabled=!0;try{if(await d(`/api/admin/ledger/${encodeURIComponent(I.id)}`,h),F(),J("Ledger entry updated","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch($){if(J($?.message||"Failed updating ledger entry","error"),H)H.disabled=!1}}),N})}function En({tab:n="sync",channels:I={},fromChannel:u="QRIS",toChannel:O="BANK"}={}){let k={BANK:Math.round(Number(I?.BANK)||0),QRIS:Math.round(Number(I?.QRIS)||0)},V=k.BANK+k.QRIS,z=n==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${q({id:"bs-from",options:Y0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${q({id:"bs-to",options:Y0,value:O,action:"bs-set-to"})}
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
                  ${NI.map((N)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${A(N.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${W(k[N.key])} &middot; ${A(N.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${A(N.key)}"
                            data-bs-channel="${A(N.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${k[N.key]}"
                            aria-label="${A(N.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${W(V)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${W(V)}</strong></span>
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
          <button type="button" data-bs-tab="sync" class="btn btn-sm btn-pill ${n==="sync"?"btn-primary":"btn-secondary"}">Sync Real Balances</button>
          <button type="button" data-bs-tab="transfer" class="btn btn-sm btn-pill ${n==="transfer"?"btn-primary":"btn-secondary"}">Settle GoPay &rarr; m-Banking</button>
        </div>
        ${z}
      </div>
    `}function AI(n,I="sync"){let u=n.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},O={tab:I==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},k=()=>{let V=En({tab:O.tab,channels:u,fromChannel:O.fromChannel,toChannel:O.toChannel});c(V,(z)=>{let N=i(z,(K,h)=>{if(K==="bs-set-from")O.fromChannel=h;if(K==="bs-set-to")O.toChannel=h});z.querySelectorAll("[data-bs-tab]").forEach((K)=>{K.addEventListener("click",()=>{O.tab=K.getAttribute("data-bs-tab")||"sync",k()})}),z.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{F(),C0(n,"BANK_ADJUST")});let Y=()=>{let K=0;z.querySelectorAll("[data-bs-channel]").forEach(($)=>{K+=Math.max(0,Math.round(Number($.value)||0))});let h=z.querySelector("#bs-new-total");if(h)h.textContent=W(K)};return z.querySelectorAll("[data-bs-channel]").forEach((K)=>{K.addEventListener("input",Y)}),z.querySelector("#bs-sync-form")?.addEventListener("submit",async(K)=>{K.preventDefault();let h={};z.querySelectorAll("[data-bs-channel]").forEach((X)=>{h[X.getAttribute("data-bs-channel")]=X.value});let $=z.querySelector("#bs-sync-note")?.value||"",E=r2(u,h,$);if(E.length===0){J("All balances already match","info"),F();return}let _=z.querySelector("#bs-sync-submit");if(_)_.disabled=!0;try{for(let X of E)await Q("/api/admin/ledger",X);if(F(),J(`Synced ${E.length} channel balance(s)`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0})}catch(X){if(J(X?.message||"Failed syncing balances","error"),_)_.disabled=!1}}),z.querySelector("#bs-transfer-form")?.addEventListener("submit",async(K)=>{K.preventDefault();let h=z.querySelector("#bs-transfer-amount")?.value,$=z.querySelector("#bs-transfer-note")?.value||"",E;try{E=a2(h,O.fromChannel,O.toChannel,$)}catch(X){J(X?.message||"Invalid transfer input","error");return}let _=z.querySelector("#bs-transfer-submit");if(_)_.disabled=!0;try{for(let X of E)await Q("/api/admin/ledger",X);if(F(),J(`Recorded ${W(Number(h))} transfer`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0})}catch(X){if(J(X?.message||"Failed recording transfer","error"),_)_.disabled=!1}}),N})};k()}async function hI(n,I={}){let{state:u}=n,O=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")O.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")O.set("type",u.ledgerTypeFilter);if(O.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())O.set("search",u.ledgerSearch.trim());O.set("page",String(u.ledgerPage||1)),O.set("limit","25");let k=await T(`/api/admin/ledger?${O.toString()}`,I);if(u.ledgerEntries=Array.isArray(k.entries)?k.entries:[],u.ledgerPagination=k.pagination||{page:1,limit:25,total:0,totalPages:1},k.rates)u.ledgerRates=k.rates;return k}function Yn(n,{readOnly:I=!1}={}){if(!n||n.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return n.map((u)=>{let O=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),k=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,V=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),z=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),N=u.fxCurrency==="TRY"&&k!==0,Y=u.fxCurrency==="BRL"&&k!==0,H=In[u.type]||{label:u.type,cls:"badge-muted"},y=!I&&zI.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${H.cls}">${A(H.label)}</span>
                    ${y?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${A(u.orderId)}</strong>`:""}
                    ${N?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${Y?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${A(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${A(x(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${A(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${O>0?"var(--success)":O<0?"var(--danger)":"var(--text-muted)"};">
                  ${A(uI(O,W))}
                </td>
                <td class="num-right mono" style="color:${Y?"var(--success)":"var(--text-muted)"};">
                  ${k===0?"-":`${k>0?"+":"-"}${A(Z(Math.abs(k)))} ${A(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${V>0?"var(--accent-text)":V<0?"var(--warning)":"var(--text-muted)"};">
                  ${A(uI(V,Z))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${z>0?"var(--success)":z<0?"var(--danger)":"var(--text-muted)"};">
                  ${A(uI(z,Z))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${A(u.accountName||"-")}</div>
                  ${u.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${A(u.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${I?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${A(u.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${A(u.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function mI(n,I){let u=(I.ledgerSearch||"").trim().toLowerCase(),O=I.ledgerTypeFilter||"ALL",k=O==="ALL"?null:new Set(O.split(",")),V=n.filter((K)=>{if(k&&!k.has(K.type))return!1;if(u){if(![K.description,K.orderId,K.accountName,K.recipient,K.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),z=25,N=V.length,Y=Math.max(1,Math.ceil(N/25)),H=Math.min(Y,Math.max(1,Number(I.ledgerPage)||1)),y=(H-1)*25;return{entries:V.slice(y,y+25),pagination:{page:H,limit:25,total:N,totalPages:Y}}}function dI(n){let{state:I}=n,u=m0(I.accounts||[],I.financeSummary?.accountWallets||[],"filter"),O=I.ledgerRates||I.financeSummary?.weightedRates,k=I.ledgerEntries||[],V=X0(k,O),z=w0(I.financeSummary,I.accounts,k),N=I.ledgerMethodTab||"BRAZIL",Y=wI(I.orders||[]),H=[{value:"BRAZIL",label:`Brazil Method (Live · ${Z(I.ledgerPagination?.total??k.length)})`},{value:"WINDOWS",label:`Windows Bundle (${Z(Y.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${Z(nI.length)})`}],y=k,K=I.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},h=N==="WINDOWS"||N==="TURKEY";if(N==="WINDOWS"){let $=mI(Y,I);y=$.entries,K=$.pagination}else if(N==="TURKEY"){let $=mI(nI,I);y=$.entries,K=$.pagination}return`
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
            <strong style="font-size:14px;">Global Combined Inventory (${Z(z.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${W(z.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${A(Number(z.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${W(z.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${Z(z.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${W(z.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${Z(z.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${W(z.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${Z(z.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${V?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${W(V.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${A(Number(V.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${A(Number(V.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${S({options:H,value:N,action:"ledger-method-tab"})}
          </div>

          ${N==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:N==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${q({id:"ledger-account",options:u,value:I.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${B({id:"switch-try-history",checked:Boolean(I.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${S({options:e2,value:I.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${A(I.ledgerSearch||"")}"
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
                ${Yn(y,{readOnly:h})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${K.page} of ${K.totalPages} &middot; ${Z(K.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${K.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${K.page>=K.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function oI(n,I){let u=n.querySelector("#ledger-view-root");if(!u)return()=>{};let O=null,k=async()=>{let N=typeof document!=="undefined"?document.activeElement:null,Y=N?.id==="ledger-search-input",H=Y?N.selectionStart:null,y=Y?N.selectionEnd:null;I.state.ledgerLoading=!0;try{await hI(I)}catch(K){J(K?.message||"Failed loading ledger","error")}finally{if(I.state.ledgerLoading=!1,I.render(),Y){let K=n.querySelector("#ledger-search-input");if(K){if(K.focus(),H!==null&&y!==null)K.setSelectionRange(H,y)}}}},V=i(u,(N,Y)=>{if(N==="set-ledger-account")I.state.ledgerAccountFilter=Y,I.state.ledgerPage=1,k()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{C0(I,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{AI(I,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{w({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let N of iI)await Q("/api/admin/ledger",N);if(J("Logged Dec 12 Brazil batch (5 entries)","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else await k()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{k()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{I.state.ledgerShowTryHistory=!I.state.ledgerShowTryHistory,I.state.ledgerPage=1,k()}),m(u,"ledger-method-tab",(N)=>{I.state.ledgerMethodTab=N||"BRAZIL",I.state.ledgerPage=1,I.render()}),m(u,"ledger-type",(N)=>{if(I.state.ledgerTypeFilter=N,I.state.ledgerPage=1,(I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")k();else I.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(N)=>{if(I.state.ledgerSearch=N.target.value,I.state.ledgerPage=1,(I.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let Y=N.target.selectionStart,H=N.target.selectionEnd;I.render();let y=n.querySelector("#ledger-search-input");if(y){if(y.focus(),Y!==null&&H!==null)y.setSelectionRange(Y,H)}return}clearTimeout(O),O=setTimeout(()=>{k()},280)}),u.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((I.state.ledgerPage||1)>1)if(I.state.ledgerPage-=1,(I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")k();else I.render()}),u.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((I.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let Y=I.state.ledgerPagination?.totalPages||1;if((I.state.ledgerPage||1)<Y)I.state.ledgerPage=(I.state.ledgerPage||1)+1,k()}else I.state.ledgerPage=(I.state.ledgerPage||1)+1,I.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((N)=>{N.addEventListener("click",()=>{let Y=N.getAttribute("data-ledger-edit"),H=(I.state.ledgerEntries||[]).find((y)=>y.id===Y);if(!H)return;hn(I,H,{onDeletedOrSaved:k})})}),u.querySelectorAll("[data-ledger-del]").forEach((N)=>{N.addEventListener("click",()=>{let Y=N.getAttribute("data-ledger-del"),H=(I.state.ledgerEntries||[]).find((y)=>y.id===Y);if(!H)return;pI(I,H,k)})}),()=>{clearTimeout(O),V()}}function $0(n){return gI(n?.financeSummary||null,n?.orders||[],n?.financeRange||"all",{brazilEraOnly:Boolean(n?.brazilEraOnly),ledgerEntries:n?.ledgerEntries||[]})}var $n=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],yn=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],Kn=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function _n(n="all"){return{range:n,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function sI(n){if(n>=1e6)return`${(n/1e6).toFixed(1)}M`;if(n>=1000)return`${Math.round(n/1000)}k`;return String(Math.round(n))}function Jn(n,I){if(!n||n.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(I!==null&&I!==void 0&&n[I])return{...n[I],idx:I};let u=0;for(let O=1;O<n.length;O++)if((n[O].revenue||0)>=(n[u].revenue||0))u=O;return{...n[u],idx:u}}function lI(n){let I=Number(n.revenue)||0,u=Number(n.netProfit)||0,O=I>0?Math.round(u/I*100):0;return`
      <span><strong>${A(n.label)}</strong> &middot; ${Z(n.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${W(I)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${W(u)}</strong> (${O}%)</span>
      </span>
    `}function Xn(n,I){let u=Array.isArray(n)&&n.length>0?n:[{label:"-",revenue:0,netProfit:0,sales:0}],O=Math.max(1e5,...u.map((E)=>Math.max(0,Number(E.revenue)||0))),k=u.length>14?30:48,V=Math.max(520,62+u.length*k),z=198,N=48,Y=30,H=152,y=(V-48-12)/u.length,K=Math.max(6,Math.min(15,Math.floor(y*0.34))),h=Math.max(24,Math.floor(y*0.92)),$=Jn(u,I);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${V} 198" style="width:100%;min-width:${Math.min(V,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${V-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${V-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${V-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${A(sI(O))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${A(sI(O/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((E,_)=>{let X=48+y*_+y/2,C=Math.max(0,Number(E.revenue)||0),j=Number(E.netProfit)||0,G=C>0?Math.max(6,Math.round(C/O*152)):3,b=j>0?Math.max(6,Math.round(j/O*152)):3,g=$.idx===_&&I!==null&&I!==void 0,_I=j<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${_}" style="cursor:pointer;">
                        <rect data-chart-bg="${_}" x="${X-h/2}" y="10" width="${h}" height="162" rx="8" fill="${g?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${X-K-1.5}" y="${166-G}" width="${K}" height="${G}" rx="3" fill="var(--accent)" opacity="${C>0?0.92:0.24}"/>
                        <rect x="${X+1.5}" y="${166-b}" width="${K}" height="${b}" rx="3" fill="${_I}" opacity="${j!==0?0.92:0.24}"/>
                        <text x="${X}" y="190" text-anchor="middle" fill="${g?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${A(E.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${lI($)}
        </div>
      </div>
    `}async function W0(n,I={}){let{state:u}=n,O=u.financeRange||"all",k=await T(`/api/admin/finance/summary?range=${encodeURIComponent(O)}`,I);if(k.summary){u.financeSummary=k.summary,u.ledgerRates=k.summary.weightedRates||u.ledgerRates;let V=k.summary.monthlyMatrix||[];if(V.length>0&&(!u.priveMonth||!V.some((z)=>z.month===u.priveMonth)))u.priveMonth=V[0].month}return k}async function Q0(n,I={}){let{state:u}=n,O=new URLSearchParams;if(O.set("range",u.financeRange||"all"),O.set("category",u.txCategoryFilter||"ALL"),O.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())O.set("search",u.txSearch.trim());O.set("page",String(u.txPage||1)),O.set("limit","25");let k=await T(`/api/admin/finance/transactions?${O.toString()}`,I);return u.txItems=Array.isArray(k.items)?k.items:[],u.txPagination=k.pagination||{page:1,limit:25,total:0,totalPages:1},k}function EI(n){let{state:I}=n,u=I.financeRange||"all",O=Boolean(I.brazilEraOnly),k=$0(I),V=k?.performance||_n(u),z=k?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${O?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${O?"Brazil Method Only (Dec 12+) · Show All":"All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${A(V.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${$n.map((N)=>{let Y=u===N.key;return`<button type="button" data-set-range="${N.key}" aria-pressed="${Y?"true":"false"}" class="btn btn-sm btn-pill ${Y?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${N.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${W(V.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${W(V.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${W(V.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${V.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${W(V.netProfit)} <span style="font-size:12px;">(${V.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${Z(V.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${W(V.aov)})</span>
            </div>
          </div>
        </div>

        ${Xn(z,I.activeChartIdx)}
      </div>
    `}function YI(n,I,u){n.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{I.state.brazilEraOnly=!I.state.brazilEraOnly,I.state.activeChartIdx=null,I.render()}),n.querySelectorAll("[data-set-range]").forEach((k)=>{k.addEventListener("click",async()=>{let V=k.getAttribute("data-set-range");if(!V||V===I.state.financeRange)return;I.state.financeRange=V,I.state.activeChartIdx=null,I.state.txPage=1,I.state.financeLoading=!0;try{let z=[W0(I)];if(typeof u==="function")z.push(u());await Promise.all(z)}catch(z){J(z?.message||"Failed loading range data","error")}finally{I.state.financeLoading=!1,I.render()}})});let O=(k)=>{let V=$0(I.state)?.chartBuckets||[];if(!V[k])return;I.state.activeChartIdx=k;let z=n.querySelector("#chart-readout-bar");if(z)z.innerHTML=lI({...V[k],idx:k});n.querySelectorAll("[data-chart-bg]").forEach((N)=>{let Y=Number(N.getAttribute("data-chart-bg"));N.setAttribute("fill",Y===k?"var(--accent-soft)":"transparent")})};n.querySelectorAll("[data-chart-idx]").forEach((k)=>{let V=Number(k.getAttribute("data-chart-idx"));k.addEventListener("click",()=>O(V)),k.addEventListener("mouseenter",()=>O(V))})}function fn(n){let I=n?.eraBreakdown?.eras||[{...p.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...p.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...p.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[I[2],I[1],I[0]].filter(Boolean),O=n?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(O?.salesCount>0)&&O?`<span class="badge badge-success mono">All Time: ${Z(O.salesCount)} orders &middot; ${W(O.grossRevenue)} &middot; ${O.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((V)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${V.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${V.badgeCls}">${A(V.shortLabel)}</span>
                        <span class="badge ${V.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${V.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${A(V.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${A(V.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${Z(V.salesCount)} &middot; ${Z(V.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${W(V.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${W(V.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${V.grossProfit>=0?"var(--success)":"var(--danger)"};">${W(V.grossProfit)} (${V.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${k0.rowsCount} rows &middot; ${k0.startDate} to ${k0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${W(k0.closingCashIdr)}</strong> &middot;
            Prive ${W(k0.priveIdr)} &middot;
            OP ${W(k0.opCostIdr)} &middot;
            Cashback ${W(k0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function Cn(n){let I=n?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(n?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${I.roi}%`:"INFINITE",sub:u>0?`On ${W(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${I.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${I.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:W(I.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${I.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${I.netMargin}%`,sub:"After OP & promo",color:I.netMargin>=0?"var(--success)":"var(--danger)"}].map((k)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${A(k.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${k.color};margin-top:3px;">${A(k.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${A(k.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function Wn(n){let I=(n?.categories||[]).filter((O)=>O.code==="HIVE"||O.code==="COIN");return`
      <div class="grid-2">
        ${(I.length>0?I:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((O)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${O.code==="HIVE"?"badge-accent":"badge-success"}">${A(O.code)}</span>
                        <strong style="font-size:14px;">${A(O.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${Z(O.salesCount)} sales &middot; ${O.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${W(O.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${W(O.capitalCost)}</span>
                      <strong style="color:var(--success);">+${W(O.grossProfit)} (${O.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function Zn(n){let I=n?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${W(I.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${Z(I.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${W(I.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${Z(I.tokenWriteOffTokens)} tok (${I.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${W(n?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!I.items||I.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${I.items.map((u)=>`
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${u.type==="OP_COST"?"badge-danger":"badge-warning"}">${u.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${A(u.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${A(x(u.occurredAt))}
                                    ${u.accountName?` &middot; ${A(u.accountName)}`:""}
                                    ${u.recipient?` &middot; &rarr; ${A(u.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${W(u.costIdr)}</strong>
                                  ${u.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${Z(u.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function jn(n,I){let u=n.txItems||[],O=n.txPagination||{page:1,limit:25,total:0,totalPages:1},k=I?.weightedRates,V=k&&!I0(k)?Number(k.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${S({options:yn,value:n.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${q({id:"tx-method",options:Kn,value:n.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${A(n.txSearch||"")}"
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((z)=>{let Y=z.category==="HIVE"?O0({id:z.orderId,createdAt:z.occurredAt,tokenCost:z.tokenCost,totalNominal:z.grossRevenue},V):null,H=Y?Y.cogsIdr:z.capitalCostIdr,y=Y?Y.profitIdr:z.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${A(z.orderId)}</strong>
                                        <span class="badge ${z.category==="HIVE"?"badge-accent":"badge-success"}">${A(z.category)}</span>
                                        ${Y?`<span class="badge ${Y.era.badgeCls}">${A(Y.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${A(x(z.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${A(z.buyer)}</strong>
                                      ${z.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${A(z.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${A(z.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${z.accountName?A(z.accountName):"-"}
                                        ${z.tokenCost>0?` &middot; ${Z(z.tokenCost)} tok`:""}
                                        ${z.minecoinsOut>0?` &middot; ${Z(z.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${A(z.paymentChannel)}</td>
                                    <td class="num-right mono">${W(z.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${W(H)}</td>
                                    <td class="num-right mono" style="color:${y>=0?"var(--success)":"var(--danger)"};font-weight:800;">${W(y)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${O.page} of ${O.totalPages} &middot; ${Z(O.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${O.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${O.page>=O.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function rI(n){let{state:I}=n,u=$0(I);return`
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

        ${EI(n)}
        ${fn(u)}
        ${Cn(u)}
        ${Wn(u)}
        ${Zn(u)}
        ${jn(I,u)}
      </div>
    `}function aI(n,I){let u=n.querySelector("#finance-view-root");if(!u)return()=>{};let O=null,k=async()=>{let z=typeof document!=="undefined"?document.activeElement:null,N=z?.id==="tx-search-input",Y=N?z.selectionStart:null,H=N?z.selectionEnd:null;I.state.txLoading=!0;try{await Q0(I)}catch(y){J(y?.message||"Failed loading transactions","error")}finally{if(I.state.txLoading=!1,I.render(),N){let y=n.querySelector("#tx-search-input");if(y){if(y.focus(),Y!==null&&H!==null)y.setSelectionRange(Y,H)}}}};YI(u,I,()=>Q0(I));let V=i(u,(z,N)=>{if(z==="set-tx-method")I.state.txMethodFilter=N,I.state.txPage=1,k()});return m(u,"tx-category",(z)=>{I.state.txCategoryFilter=z,I.state.txPage=1,k()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{I.state.financeLoading=!0;try{await Promise.all([W0(I),Q0(I)]),J("Finance synced","success")}catch(z){J(z?.message||"Failed syncing finance","error")}finally{I.state.financeLoading=!1,I.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((z)=>{z.addEventListener("click",()=>{C0(I,z.getAttribute("data-open-quicklog"))})}),u.querySelector("#tx-search-input")?.addEventListener("input",(z)=>{I.state.txSearch=z.target.value,I.state.txPage=1,clearTimeout(O),O=setTimeout(()=>{k()},280)}),u.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((I.state.txPage||1)>1)I.state.txPage-=1,k()}),u.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let z=I.state.txPagination?.totalPages||1;if((I.state.txPage||1)<z)I.state.txPage=(I.state.txPage||1)+1,k()}),()=>{clearTimeout(O),V()}}var V0=50;function Qn(n,I=[]){if(!n||!Array.isArray(I))return!1;return I.some((u)=>u?.type==="PRIVE"&&(u.orderId===n||String(u.description||"").includes(n)))}function tI(n,I,u){let O=String(I||"").trim();if(!O)return u;if(!n||O.includes(n))return O;return`${O} (${n})`}var qn=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function Z0(n){if(!n)return!1;return n.status==="REFUND_REQUESTED"||Boolean(n.refundRequestedAt)&&n.status!=="REFUNDED"&&n.status!=="SUCCESS"}function I2(n){if(!n)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(n.status)||Z0(n)}function q0(n=[]){return n.filter(I2).length}var eI={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function n2(n){let I=[J0(n.status)];if(Z0(n)&&n.status!=="REFUND_REQUESTED")I.push('<span class="badge badge-danger">REFUND REQ</span>');return I.join("")}function Gn(n){let I=n.orderFilter||"ALL",u=(n.orderSearch||"").trim().toLowerCase(),O=n.orderSort||"NEEDS_FIRST";return[...n.orders.filter((V)=>{if(I==="NEEDS_ACTION"){if(!I2(V))return!1}else if(I==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(V.status))return!1}else if(I==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(V.status))return!1}else if(I==="REFUND_REQUESTED"){if(!Z0(V))return!1}else if(I!=="ALL"&&V.status!==I)return!1;if(u){if(![V.id,V.gamertag,V.itemName,V.platformUserId,V.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((V,z)=>{let N=new Date(V.createdAt||0).getTime()||0,Y=new Date(z.createdAt||0).getTime()||0;if(O==="HIGHEST")return(Number(z.totalNominal)||0)-(Number(V.totalNominal)||0)||Y-N;if(O==="NEEDS_FIRST"){let H=Z0(V)&&V.status!=="REFUND_REQUESTED"?2:eI[V.status]||9,y=Z0(z)&&z.status!=="REFUND_REQUESTED"?2:eI[z.status]||9;return H-y||Y-N}return Y-N})}function Tn(n,I={}){let u=[],O=n.status,k=Qn(n.id,I.ledgerEntries);if(O==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${A(n.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${A(n.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${A(n.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(O))u.push(`<button type="button" data-order-act="retry" data-order-id="${A(n.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${A(n.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${A(n.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((Z0(n)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(O))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(O))u.push(`<button type="button" data-order-act="refund" data-order-id="${A(n.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(O))u.push(`<button type="button" data-order-act="cancel" data-order-id="${A(n.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(O==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),k)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(n.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${A(n.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function u2(n){let I=n?.ledgerEntries||[],u=n?.ledgerRates||n?.financeSummary?.weightedRates;if(I.length>0)return X0(I,u).tokenRateIdr;if(!u||I0(u))return null;return Number(u.tokenRateIdr)||null}function O2(n,I){if(!n)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(I.orderActionSilent),O=O0(n,u2(I));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${A(n.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${A(n.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${O.era.badgeCls}">${A(O.era.shortLabel)}</span>
          ${n2(n)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${A(n.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${A(n.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${A(n.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${A(n.uniqueCode)})</span>
          <strong class="mono">${W(n.totalNominal)}</strong>
        </div>
        ${n.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${A(n.voucherCode)} (-${W(n.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(n.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${A(O.sourceLabel)})</span>
          <span class="mono">${W(O.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${O.profitIdr>=0?"var(--success)":"var(--danger)"};">${W(O.profitIdr)} (${O.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${A(x(n.createdAt))}</span>
        </div>
      </div>

      ${n.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${A(n.failureReason)}</div>`:""}
      ${n.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${A(x(n.refundRequestedAt))}): ${A(n.refundRequestedReason)}</div>`:""}
      ${n.refundNote||n.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${n.refundNote?`Refund Note: ${A(n.refundNote)}`:`Cancel Reason: ${A(n.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${B({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${Tn(n,I)}
      </div>
    `}function k2(n){let I=Gn(n),u=Math.max(V0,Number(n.orderVisibleCount)||V0),O=I.slice(0,u),k=I.find((N)=>N.id===n.selectedOrderId)||O[0]||null;if(k&&n.selectedOrderId!==k.id)n.selectedOrderId=k.id;if(I.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let V=u2(n),z=Math.max(0,I.length-O.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${Z(O.length)} of ${Z(I.length)} matching orders</span>
            <span class="mono">Total loaded: ${Z((n.orders||[]).length)}</span>
          </div>
          ${O.map((N)=>{let Y=k&&k.id===N.id,H=O0(N,V);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${Y?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${A(N.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${A(N.id)}</strong>
                            ${n2(N)}
                            <span class="badge ${H.era.badgeCls}">${A(H.era.shortLabel)}</span>
                            <span class="badge badge-muted">${A(N.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${A(N.itemName)} &rarr; <span style="color:var(--accent-text);">${A(N.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${A(x(N.createdAt))} &middot; ${A(N.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${W(N.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(N.tokenCost||0)} tok &middot; COGS ${W(H.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${H.profitIdr>=0?"var(--success)":"var(--danger)"};">${H.profitIdr>=0?"+":""}${W(H.profitIdr)} (${H.marginPercent}%)</div>
                        </div>
                      </div>
                      ${N.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${A(N.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${A(N.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${z>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,z)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${Z(I.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${O2(k,n)}
        </div>
      </div>
    `}function Un(n){let I=String(n?.orderId||n?.id||"").trim(),u=I.startsWith("HIVE-");return{id:I,platform:u?"manual_excel":"whatsapp",platformUserId:n.buyer||"-",gamertag:n.recipient||n.buyer||"-",itemName:n.itemName||"Hive Gift",tokenCost:Number(n.tokenCost)||0,uniqueCode:0,totalNominal:Number(n.grossRevenue)||0,capitalCostIdr:Number(n.capitalCostIdr)||0,fulfilledAccountGamertag:n.accountName||null,status:"SUCCESS",createdAt:n.occurredAt}}async function a(n,I={}){let[u,O]=await Promise.all([T("/api/orders?limit=50",I),T("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",I).catch(()=>null)]),k=[],V=new Set;for(let z of Array.isArray(u?.orders)?u.orders:[]){if(!z?.id||V.has(z.id))continue;V.add(z.id),k.push(z)}if(O&&Array.isArray(O.items)){let z=[...O.items],N=Math.min(20,Math.max(1,Number(O.pagination?.totalPages)||1));if(N>1){let Y=[];for(let y=2;y<=N;y+=1)Y.push(T(`/api/admin/finance/transactions?range=all&category=HIVE&page=${y}&limit=200`,I).catch(()=>null));let H=await Promise.all(Y);for(let y of H)if(Array.isArray(y?.items))z.push(...y.items)}for(let Y of z){let H=String(Y?.orderId||Y?.id||"").trim();if(!H||V.has(H))continue;V.add(H),k.push(Un(Y))}}return n.state.orders=k,n.state.orders}function V2(n){let{state:I}=n,u=q0(I.orders),O=[{value:"ALL",label:`All (${I.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${u})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],k=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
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
          ${S({options:O,value:I.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${A(I.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${q({id:"order-sort",options:k,value:I.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${k2(I)}
        </div>
      </div>
    `}function Fn(n,I){let u=Boolean(I.state.orderActionSilent),O=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${A(n.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${A(n.itemName)}</strong> &middot; Current: <strong class="mono">${A(n.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${A(n.gamertag)}"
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
    `;c(O,(k)=>{let V=k.querySelector("#edit-gamertag-input");V?.focus(),V?.select();let z=k.querySelector("#switch-fixtag-silent");z?.addEventListener("click",()=>{u=!u,z.setAttribute("aria-checked",u?"true":"false")});let N=k.querySelector("#edit-gamertag-form"),Y=k.querySelector("#btn-save-gamertag");N?.addEventListener("submit",async(H)=>{H.preventDefault();let y=(V?.value||"").trim();if(!qn.test(y)){J("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}Y.disabled=!0;try{await Q(`/api/orders/${encodeURIComponent(n.id)}/update-gamertag`,{gamertag:y,silent:u}),F(),J(`Updated gamertag for ${n.id} to ${y}`,"success"),await a(I),I.render()}catch(K){J(K?.message||"Failed updating gamertag","error"),Y.disabled=!1}})})}function Ln(n,I){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${O2(n,I.state)}
      </div>
    `;c(u,(O)=>{O.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(k)=>{I.state.orderActionSilent=!I.state.orderActionSilent,k.currentTarget.setAttribute("aria-checked",I.state.orderActionSilent?"true":"false")}),O.querySelectorAll("[data-order-act]").forEach((k)=>{k.addEventListener("click",()=>{let V=k.getAttribute("data-order-act"),z=k.getAttribute("data-order-id");F(),z2(z,V,I)})})})}async function z2(n,I,u){let O=u.state.orders.find((V)=>V.id===n);if(!O)return;let k=Boolean(u.state.orderActionSilent);if(I==="fixtag"){Fn(O,u);return}if(I==="retry"){try{await Q(`/api/orders/${encodeURIComponent(O.id)}/retry`,{silent:k}),J(`Order ${O.id} re-enqueued for gifting`,"success"),await a(u),u.render()}catch(V){J(V?.message||"Retry failed","error")}return}if(I==="paid"){w({title:`Mark ${O.id} Paid?`,message:`This records manual payment for ${O.itemName} (${W(O.totalNominal)}) and queues gifting to ${O.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:k,onConfirm:async({silent:V})=>{if(await Q(`/api/orders/${encodeURIComponent(O.id)}/paid`,{silent:V}),J(`Order ${O.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(I==="paid_prive"){w({title:`Mark ${O.id} Paid as Prive?`,message:`Marks ${O.id} (${W(O.totalNominal)}) as paid & queues gifting to ${O.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${O.id})`,showSilentToggle:!0,defaultSilent:k,onConfirm:async({note:V,silent:z})=>{await Q(`/api/orders/${encodeURIComponent(O.id)}/paid`,{silent:z});let N=Math.max(0,Math.round(Number(O.totalNominal)||0));if(N>0)await Q("/api/admin/ledger",{type:"PRIVE",description:tI(O.id,V,`Prive (Skipped Payment · ${O.id})`),accountName:null,paymentChannel:"QRIS",cashOut:N});if(J(`Order ${O.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(I==="mark_prive"){w({title:`Mark ${O.id} as Prive?`,message:`Logs a Prive offset of ${W(O.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${O.id} · skipped payment)`,onConfirm:async({note:V})=>{let z=Math.max(0,Math.round(Number(O.totalNominal)||0));if(z>0)await Q("/api/admin/ledger",{type:"PRIVE",description:tI(O.id,V,`Prive (Order ${O.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:z});if(J(`Logged ${O.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(I==="complete"){w({title:`Complete ${O.id} Manually?`,message:`Marks ${O.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:k,onConfirm:async({silent:V})=>{await Q(`/api/orders/${encodeURIComponent(O.id)}/manual-complete`,{silent:V}),J(`Order ${O.id} marked SUCCESS`,"success"),await a(u),u.render()}});return}if(I==="refund"){w({title:`Mark ${O.id} Refunded?`,message:`Marks ${O.id} (${W(O.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:k,onConfirm:async({note:V,silent:z})=>{await Q(`/api/orders/${encodeURIComponent(O.id)}/refund`,{note:V||void 0,silent:z}),J(`Order ${O.id} marked REFUNDED`,"info"),await a(u),u.render()}});return}if(I==="cancel")w({title:`Cancel ${O.id}?`,message:`Cancels order ${O.id} (${O.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:k,onConfirm:async({note:V,silent:z})=>{await Q(`/api/orders/${encodeURIComponent(O.id)}/cancel`,{reason:V||"Cancelled by admin",force:!0,silent:z}),J(`Order ${O.id} cancelled`,"info"),await a(u),u.render()}})}function N2(n,I){let u=n.querySelector("#orders-view-root");if(!u)return()=>{};let O=u.querySelector("#orders-results"),k=()=>{if(O)O.innerHTML=k2(I.state)},V=i(u,(H,y)=>{if(H==="set-order-sort")I.state.orderSort=y,I.state.orderVisibleCount=V0,k()});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{I.state.ordersLoading=!0,I.render();try{await a(I),J("Orders synced","success")}catch(H){J(H?.message||"Failed loading orders","error")}finally{I.state.ordersLoading=!1,I.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((H)=>{H.addEventListener("click",()=>{I.state.orderFilter=H.getAttribute("data-pill-val"),I.state.orderVisibleCount=V0,I.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(H)=>{I.state.orderSearch=H.target.value,I.state.orderVisibleCount=V0,k()});let Y=(H)=>{let y=H.target.closest("[data-orders-more]");if(y){let _=y.getAttribute("data-orders-more");if(_==="ALL")I.state.orderVisibleCount=Math.max(V0,(I.state.orders||[]).length);else{let X=Math.max(V0,Number(I.state.orderVisibleCount)||V0);I.state.orderVisibleCount=X+(Number(_)||50)}k();return}let K=H.target.closest("[data-inspect-order]");if(K){let _=K.getAttribute("data-inspect-order");I.state.selectedOrderId=_;let X=I.state.orders.find((C)=>C.id===_);if(X)Ln(X,I);return}let h=H.target.closest("[data-order-act]");if(h){let _=h.getAttribute("data-order-act"),X=h.getAttribute("data-order-id");z2(X,_,I);return}let $=H.target.closest("[data-zw-switch='toggle-order-silent']");if($){I.state.orderActionSilent=!I.state.orderActionSilent,$.setAttribute("aria-checked",I.state.orderActionSilent?"true":"false");return}let E=H.target.closest("[data-select-order]");if(E&&!H.target.closest("button"))I.state.selectedOrderId=E.getAttribute("data-select-order"),k()};return O?.addEventListener("click",Y),()=>{V(),O?.removeEventListener("click",Y)}}var c0=s;function z0(n){return Number(n||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Dn(n=[]){let I=(Array.isArray(n)?n:[]).slice(-12).map((N)=>Math.max(0,Number(N.revenue)||0));if(I.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let u=Math.max(1,...I),O=I.map((N,Y)=>{let H=8+Y/(I.length-1)*244,y=52-N/u*40;return{x:Math.round(H*10)/10,y:Math.round(y*10)/10}}),k=O.map((N,Y)=>`${Y===0?"M":"L"}${N.x},${N.y}`).join(" "),V=`${k} L252,58 L8,58 Z`,z=O[O.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${V}" fill="url(#zwSparkArea)"/>
        <path d="${k}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${z.x}" cy="${z.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function H2(n,I,u,O){let k=Math.max(1,Math.min(500,Math.round(Number(n)||5))),V=Math.max(1000,Math.round(Number(u)||i0.baseTokenPriceIdr)),z=O===""||O===null||O===void 0?i0.discountPercent:Number(O),N=Number.isFinite(z)?Math.max(0,Math.min(90,Math.round(z*10)/10)):i0.discountPercent,Y=Math.round(V*(1-N/100)),H=Number(I)||c0.tokenRateIdr,y=k*V,K=k*Y,h=Math.round(K*0.9),$=Math.round(k*H),E=K-$,_=K>0?Math.round(E/K*100):0;return{cleanQty:k,cleanBasePrice:V,cleanDiscount:N,unitSellPrice:Y,effectiveRate:H,baseTotal:y,finalPrice:K,specialPrice:h,capitalCost:$,estProfit:E,estMargin:_}}function A2(n){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${W(n.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${W(n.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${n.cleanDiscount}%)</span><strong>${W(n.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${W(n.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${A(z0(n.effectiveRate))}/tok)</span><span>${W(n.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${n.estProfit>=0?"var(--success)":"var(--danger)"};">${W(n.estProfit)} (${n.estMargin}%)</strong></div>
    `}function h2(n,I){let u=(n||[]).find((z)=>z.month===I)||(n||[])[0]||{month:"No Data",netProfit:0},O=Number(u.netProfit)||0,k=O>0?Math.round(O*0.7):0,V=O-k;return{month:u.month,net:O,prive70:k,retained30:V}}function E2(n){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${W(n.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${W(n.retained30)}</div>
      </div>
    `}function Mn(n,I){let u=I?.accountWallets||(n.accounts||[]).filter((z)=>z.status!=="RETIRED"&&z.status!=="BANNED").map((z)=>({id:z.id,gamertag:z.gamertag,status:z.status,brl:0,tryHist:0,minecoins:0,tokens:z.tokenBalance||0,costumeTokens:z.costumeTokens||0})),O=I?.weightedRates||c0,k=I?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:u.reduce((z,N)=>z+(Number(N.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},V=w0(I,n.accounts,n.ledgerEntries);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
            <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${Z(V.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
          </div>
          <span class="badge badge-accent mono">Total Stock: ${W(V.totalValueIdr)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${A(z0(V.totalBrl))}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${W(V.brlIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">${Z(V.totalMinecoins)} MC</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${W(V.minecoinsIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--accent-text);margin-top:2px;">${Z(V.totalTokens)} tok</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${W(V.tokensIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${Z(V.totalCostumeTokens)} costume</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z(V.activeAccountsCount)} active accounts</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${u.length===0?'<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':u.map((z)=>`
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${A(z.gamertag)}</strong>
                                    ${J0(z.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${z.costumeTokens>0?`${Z(z.costumeTokens)} costume &middot; `:""}TRY Hist: ${Z(z.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${A(z0(z.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${Z(z.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${Z(z.tokens)}</div>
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
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${Z(k.minecoinsCount)} &times; Rp ${A(z0(O.minecoinRateIdr))})</span></span>
              <strong class="mono">${W(k.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${Z(k.tokensCount)} &times; Rp ${A(z0(O.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${W(k.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${A(z0(k.brlCount))} &times; Rp ${A(z0(O.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${W(k.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${O.tryRateIdr!==null&&O.tryRateIdr!==void 0?`Rp ${A(z0(O.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${W(k.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function Bn(n,I){let u=I?.monthlyMatrix||[],O=I?.weightedRates?.tokenRateIdr||c0.tokenRateIdr,k=H2(n.calcTokenQty,O,n.calcBaseTokenPrice,n.calcDiscountPercent),V=h2(u,n.priveMonth),z=u.length>0?u.map((N)=>({value:N.month,label:`${N.month} · Net ${W(N.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                ${u.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>':u.map((N)=>`
                                    <tr>
                                      <td style="font-family:var(--font-sans);font-weight:700;">${A(N.month)} (${Z(N.sales)})</td>
                                      <td class="num-right">${W(N.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${W(N.opCost)}</td>
                                      <td class="num-right" style="color:${N.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${W(N.netProfit)}</td>
                                      <td class="num-right"><strong>${N.marginPercent}%</strong></td>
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
              <span id="calc-rate-badge" class="badge badge-accent mono">${W(k.unitSellPrice)} / tok (-${k.cleanDiscount}%)</span>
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
            ${q({id:"prive-month",options:z,value:V.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${E2(V)}
            </div>
          </div>
        </div>
      </div>
    `}function Y2(n){let{state:I}=n,u=$0(I),O=q0(I.orders||[]),k=u?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},V=[{name:"BANK",tag:"m-Banking",amount:k.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:k.QRIS||0,color:"var(--success)"},{name:"Capital Injected",tag:"Equity",amount:u?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:u?.totalWithdrawn||0,color:"var(--warning)"}],z=Boolean(u)&&Math.round(Number(u.bankBalance)||0)===0;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${O>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${L.bell}
                       <span>${O} order(s) need attention (Failed, Refund Req, or Pending)</span>
                     </div>
                     <button type="button" data-nav="orders" class="btn btn-sm btn-primary btn-pill">Open Orders</button>
                   </div>`:""}

        <!-- HERO VAULT CARD -->
        <div class="surface hero-vault-glow" style="padding:20px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
            <div style="display:flex;flex-wrap:wrap;gap:22px;align-items:flex-end;">
              <div>
                <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Bank / Cash Balance</div>
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${W(u?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${W(u?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${W(u?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${Dn(u?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${W(u?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${V.map((N)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${A(N.name)}</span>
                          <span>${A(N.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${N.color};margin-top:3px;">${W(N.amount)}</div>
                      </div>
                    `).join("")}
          </div>

          ${z?`<div class="recessed" style="padding:10px 12px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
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

        ${EI(n)}
        ${Mn(I,u)}
        ${Bn(I,u)}
      </div>
    `}function $2(n,I){let u=n.querySelector("#home-view-root");if(!u)return()=>{};YI(u,I);let O=i(u,(Y,H)=>{if(Y==="set-prive-month"){I.state.priveMonth=H;let y=h2($0(I.state)?.monthlyMatrix||[],H),K=u.querySelector("#prive-calc-results");if(K)K.innerHTML=E2(y)}});u.querySelectorAll("[data-open-quicklog]").forEach((Y)=>{Y.addEventListener("click",()=>{C0(I,Y.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((Y)=>{Y.addEventListener("click",()=>{AI(I,Y.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{I.state.financeLoading=!0;try{await W0(I),J("Vault summary synced","success")}catch(Y){J(Y?.message||"Failed syncing vault summary","error")}finally{I.state.financeLoading=!1,I.render()}});let k=(Y,H,y)=>{let K=$0(I.state)?.weightedRates?.tokenRateIdr||c0.tokenRateIdr,h=H2(Y??I.state.calcTokenQty,K,H??I.state.calcBaseTokenPrice,y??I.state.calcDiscountPercent);I.state.calcTokenQty=h.cleanQty,I.state.calcBaseTokenPrice=h.cleanBasePrice,I.state.calcDiscountPercent=h.cleanDiscount;let $=u.querySelector("#calc-token-qty");if($&&Number($.value)!==h.cleanQty)$.value=String(h.cleanQty);let E=u.querySelector("#calc-rate-badge");if(E)E.textContent=`${W(h.unitSellPrice)} / tok (-${h.cleanDiscount}%)`;let _=u.querySelector("#price-calc-results");if(_)_.innerHTML=A2(h)};u.querySelectorAll("[data-qty-step]").forEach((Y)=>{Y.addEventListener("click",()=>{let H=Number(Y.getAttribute("data-qty-step"))||0;k((Number(I.state.calcTokenQty)||5)+H)})});let V=u.querySelector("#calc-token-qty");return V?.addEventListener("input",(Y)=>{let H=Number(Y.target.value);if(!Number.isFinite(H)||H<1)return;k(H)}),V?.addEventListener("blur",()=>{k(I.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",(Y)=>{let H=Number(Y.target.value);if(!Number.isFinite(H)||H<1000)return;k(I.state.calcTokenQty,H,I.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",(Y)=>{let H=Number(Y.target.value);if(!Number.isFinite(H)||H<0||H>90)return;k(I.state.calcTokenQty,I.state.calcBaseTokenPrice,H)}),()=>{O()}}var y2=5242880,Pn=new Set(["image/jpeg","image/png","image/webp"]),$I="https://zwush.store",K2=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],Sn=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function W2(n){return String(n||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function G0(n={},I=$I){let u=String(I||$I).trim().replace(/\/+$/,"")||$I,O=String(n?.targetMode||"ITEM").toUpperCase(),k=new URLSearchParams;if(O==="ITEM"){let N=String(n?.itemName||"").trim();if(N)k.set("item",N)}else if(O==="BANNER"){let N=String(n?.bannerId||"1").trim()||"1";k.set("banner",N)}else if(O==="CATEGORY"){let N=String(n?.category||"").trim(),Y=String(n?.searchQuery||"").trim(),H=String(n?.sort||"").trim();if(N&&N!=="all")k.set("category",N);if(Y)k.set("q",Y);if(H)k.set("sort",H)}let V=W2(n?.voucherCode);if(V)k.set("voucher",V);if(n?.openCheckout&&O==="ITEM")k.set("checkout","1");let z=k.toString();return z?`${u}/?${z}`:`${u}/`}function Z2(n={}){let I=Array.isArray(n.catalogItems)?n.catalogItems:[],u=Array.isArray(n.banners)?n.banners:[],O=u.find((k)=>k?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:I[0]?.name||"",itemSearch:"",bannerId:O?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function t(n){let I=Z2(n);if(!n.linkGen||typeof n.linkGen!=="object")n.linkGen=I;let u=n.linkGen;if(!u.itemName&&!u._itemEdited&&I.itemName)u.itemName=I.itemName;if(!u.bannerId&&I.bannerId)u.bannerId=I.bannerId;return u}async function _2(n,I="Copied to clipboard"){try{await navigator.clipboard.writeText(n),J(I,"success")}catch{J("Copy failed; select URL manually","warning")}}function xn(n){let I="=".repeat((4-n.length%4)%4),u=(n+I).replace(/-/g,"+").replace(/_/g,"/"),O=window.atob(u),k=new Uint8Array(O.length);for(let V=0;V<O.length;++V)k[V]=O.charCodeAt(V);return k}function J2(n){if(!n)return"";let I=new Uint8Array(n),u="";for(let O=0;O<I.byteLength;O++)u+=String.fromCharCode(I[O]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function wn(n){return new Promise((I,u)=>{let O=new FileReader;O.onload=()=>{let k=String(O.result||""),V=k.indexOf(","),z=V>=0?k.slice(V+1):k;I({imageBase64:z,imageMimetype:n.type,previewUrl:k})},O.onerror=()=>u(new Error("Failed reading image file")),O.readAsDataURL(n)})}async function yI(n,I={}){if(!n)throw new Error("No file selected");if(!Pn.has(n.type))throw new Error("Image must be JPEG, PNG, or WebP");if(n.size>y2)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(I.maxDimension)||1280),O=Number(I.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let k="";try{k=URL.createObjectURL(n);let V=await new Promise((Y,H)=>{let y=new Image;y.onload=()=>Y(y),y.onerror=()=>H(new Error("Image decode failed")),y.src=k}),z=V.naturalWidth||V.width||0,N=V.naturalHeight||V.height||0;if(z>0&&N>0){let Y=Math.min(1,u/Math.max(z,N)),H=Math.max(1,Math.round(z*Y)),y=Math.max(1,Math.round(N*Y)),K=Y<1,h=document.createElement("canvas");h.width=H,h.height=y;let $=h.getContext("2d");if($){$.imageSmoothingEnabled=!0,$.imageSmoothingQuality="high",$.drawImage(V,0,0,H,y);let E=h.toDataURL("image/webp",O);if(E.startsWith("data:image/webp;base64,")){let _=E.slice(23),X=Math.floor(_.length*3/4);if((K||X<n.size*0.95)&&X<=y2)return{imageBase64:_,imageMimetype:"image/webp",previewUrl:E}}}}}catch{}finally{if(k)URL.revokeObjectURL(k)}}return wn(n)}function gn(){if(typeof navigator==="undefined")return"Admin Browser";let n=navigator.userAgent||"";if(/Android/i.test(n))return"Android PWA";if(/iPhone|iPad/i.test(n))return"iOS Device";if(/Linux/i.test(n))return"Linux Desktop";if(/Windows/i.test(n))return"Windows Desktop";if(/Mac/i.test(n))return"Mac Desktop";return"Admin Browser"}async function Rn(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let n=await navigator.serviceWorker.getRegistration();if(!n)return null;let I=await n.pushManager.getSubscription();return I?I.endpoint:null}catch{return null}}async function M(n){let[I,u,O,k,V,z,N,Y,H,y,K,h,$]=await Promise.allSettled([T("/api/accounts?includeArchived=true"),T("/api/admin/maintenance"),T("/api/vouchers/status"),T("/api/vouchers"),T("/api/banners/admin"),T("/api/catalog"),T("/api/admin/push/vapid-public-key"),T("/api/admin/push/subscriptions"),Rn(),T("/api/admin/theme"),T("/api/admin/catalog/minecoins"),T("/api/admin/catalog/hive"),T("/api/admin/hive-sale")]),{state:E}=n;if(I.status==="fulfilled")E.accounts=Array.isArray(I.value.accounts)?I.value.accounts:[],E.accountsSummary={totalTokens:Number(I.value.totalTokens)||0,totalCostumeTokens:Number(I.value.totalCostumeTokens)||0,archivedCount:Number(I.value.archivedCount)||0};if(u.status==="fulfilled")E.maintenance=u.value.maintenance||{active:!1,reason:null};if(O.status==="fulfilled")E.globalDiscount=Number(O.value.discountPercent)||0;if(k.status==="fulfilled")E.vouchers=Array.isArray(k.value.vouchers)?k.value.vouchers:[];if(V.status==="fulfilled")E.banners=Array.isArray(V.value.banners)?V.value.banners:[];if(z.status==="fulfilled")E.catalogItems=Array.isArray(z.value.items)?z.value.items:[];if(N.status==="fulfilled")E.vapid={publicKey:N.value.publicKey||"",configured:Boolean(N.value.configured)};if(Y.status==="fulfilled")E.pushSubscriptions=Array.isArray(Y.value.subscriptions)?Y.value.subscriptions:[];if(H.status==="fulfilled")E.localPushEndpoint=H.value;if(y.status==="fulfilled")E.storefrontTheme=y.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(K.status==="fulfilled")E.minecoinProducts=Array.isArray(K.value.products)?K.value.products:[],E.minecoinsError=null;else E.minecoinsError=K.reason?.message||"Failed loading Minecoins catalog";if(h.status==="fulfilled")E.adminHiveItems=Array.isArray(h.value.items)?h.value.items:[],E.adminHiveSummary=h.value.summary||null,E.adminHiveError=null;else E.adminHiveError=h.reason?.message||"Failed loading Hive catalog";if($.status==="fulfilled"&&$.value?.hiveSale)E.hiveEventSale=$.value.hiveSale}function mn(n){let I=Boolean(n.showArchivedAccounts),u=n.accounts.filter((V)=>I?!0:V.status!=="RETIRED"&&V.status!=="BANNED"),O=n.accountsSummary?.totalTokens??0,k=n.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${Z(O)} tok</strong>
              &middot; ${k} archived
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-accounts" class="btn btn-sm btn-secondary" ${n.accountsRefreshing?"disabled":""}>
              ${n.accountsRefreshing?"Syncing...":"Refresh All"}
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
                    ${u.map((V)=>{let z=V.status==="RETIRED"||V.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${z?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${A(V.gamertag)}</strong>
                                      ${J0(V.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${A(S0(V.lastSyncedAt))}
                                      ${V.costumeTokens>0?` &middot; ${Z(V.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${V.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${A(V.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${Z(V.tokenBalance)} tok</strong>
                                </div>
                                ${!z?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${A(V.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${A(V.id)}" class="btn btn-sm btn-secondary">${V.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${A(V.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${A(V.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${A(x(V.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function cn(n){let I=n.maintenance||{active:!1,reason:null},O=[0,5,10,15,20,25,30].map((k)=>({value:String(k),label:`${k}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${I.active?`Active (${A(I.source||"manual")})`:"Checkout live on zwush.store"}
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
              value="${A(I.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${I.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${A(x(I.nextScheduledSyncAt))} (${A(I.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(n.globalDiscount)||0}%</strong>
          </div>
          ${S({options:O,value:String(n.globalDiscount||0),action:"set-discount"})}
          <form id="form-custom-discount" style="display:flex;gap:8px;align-items:center;">
            <input id="input-custom-discount" type="number" min="0" max="90" value="${Number(n.globalDiscount)||0}" class="field-input mono" style="max-width:120px;" />
            <button type="submit" class="btn btn-sm btn-secondary">Apply % (0–90)</button>
          </form>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" id="btn-sync-catalog" class="btn btn-secondary" style="flex:1;">Sync Hive Catalog</button>
          <button type="button" id="btn-sync-marketplace" class="btn btn-secondary" style="flex:1;">Sync Marketplace Images</button>
        </div>
      </div>
    `}function vn(n){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${n.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${n.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.vouchers.map((I)=>{let u=I.discountType==="PERCENT"?`${I.discountValue}%`:W(I.discountValue),O=I.maxUses?`${I.usedCount}/${I.maxUses}`:`${I.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${A(I.code)}</strong>
                                      <span class="badge badge-accent mono">${A(u)}</span>
                                      <span class="badge ${I.active?"badge-success":"badge-muted"}">${I.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${A(O)}
                                      ${I.expiresAt?` &middot; Expires ${A(x(I.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${B({checked:Boolean(I.active),label:`Toggle voucher ${I.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${A(I.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${A(G0({targetMode:"VOUCHER_ONLY",voucherCode:I.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${A(I.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${A(I.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function bn(n){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Banners</h3>
            <div style="font-size:12px;color:var(--text-muted);">${n.banners.length} promo banner(s) on storefront carousel</div>
          </div>
          <button type="button" id="btn-new-banner" class="btn btn-sm btn-primary">+ New Banner</button>
        </div>

        <!-- Banners List -->
        ${n.banners.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No carousel banners configured yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.banners.map((I)=>`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${I.resolvedImageUrl?`<img src="${A(I.resolvedImageUrl)}" alt="${A(I.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${A(I.title)}</strong>
                                      ${I.badge?`<span class="badge badge-accent">${A(I.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${I.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${A(I.actionType)}${I.actionValue?`: ${A(I.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${B({checked:Boolean(I.enabled),label:`Toggle banner ${I.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${A(I.id)}"`})}
                                  <button type="button" data-copy-store-url="${A(G0({targetMode:"BANNER",bannerId:I.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${A(I.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${A(I.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function pn(n){let I=t(n),u=K2.some((C)=>C.value===I.targetMode)?I.targetMode:"ITEM",O=Array.isArray(n.catalogItems)?n.catalogItems:[],k=Array.isArray(n.banners)?n.banners:[],V=Array.isArray(n.vouchers)?n.vouchers:[],z=String(I.itemSearch||"").trim().toLowerCase(),N=z?O.filter((C)=>String(C?.name||"").toLowerCase().includes(z)):O,Y=N.length>0?N.slice(0,60).map((C)=>({value:C.name,label:`${C.name} (${C.tokenCost} tok)`})):[{value:"",label:O.length===0?"Catalog not loaded yet":"No matching catalog items"}],H=[{value:"1",label:"First Active Banner (1)"},...k.map((C)=>({value:C.id,label:`#${C.sortOrder} · ${C.title}${C.enabled?"":" (DISABLED)"}`}))],y=new Set;for(let C of O){let j=String(C?.categoryId||C?.category||"").trim().toLowerCase();if(j)y.add(j)}let K=[{value:"",label:"All Categories"},...Array.from(y).sort().map((C)=>({value:C,label:C.charAt(0).toUpperCase()+C.slice(1)}))],h=[...V].sort((C,j)=>Number(Boolean(j?.active))-Number(Boolean(C?.active))),$=[{value:"",label:"No voucher"},...h.map((C)=>{let j=C.discountType==="PERCENT"?`${C.discountValue}%`:W(C.discountValue);return{value:C.code,label:`${C.code} (${j})${C.active?"":" · INACTIVE"}`}})],E=W2(I.voucherCode);if(E&&!$.some((C)=>C.value===E))$.push({value:E,label:`${E} (Custom)`});let _=G0(I),X="";if(u==="ITEM")X=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${A(I.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${q({id:"lg-item-select",options:Y,value:I.itemName||Y[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${A(I.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")X=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${q({id:"lg-banner-select",options:H,value:I.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")X=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${q({id:"lg-category-select",options:K,value:I.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${A(I.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${q({id:"lg-sort-select",options:Sn,value:I.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else X=`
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
          ${S({options:K2,value:u,action:"lg-mode"})}
        </div>

        ${X}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${q({id:"lg-voucher-select",options:$,value:E,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${A(I.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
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
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${A(_)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${A(_)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function dn(n){let I=h0(),u=n.vapid||{configured:!1,publicKey:""},O=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,k=Boolean(n.localPushEndpoint);return`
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
                ${!u.configured?"Server VAPID keys not configured":!O?"Browser PushManager unavailable":k?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${B({id:"switch-push-device",checked:k,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!O||Boolean(n.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${n.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':n.pushSubscriptions.map((V)=>{let z=n.localPushEndpoint&&V.endpoint===n.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${A(V.deviceLabel)}</strong>
                                      ${z?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${A(V.lastUsedAt?S0(V.lastUsedAt):S0(V.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${A(V.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var on=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function j2(n){let I=String(n||"AVAILABLE").toUpperCase();if(I==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(I==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(I==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function sn(n){let I=n.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(I.event||"default").toLowerCase(),O=I.fxEnabled!==!1;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${A(u.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${on.map((k)=>{let V=u===k.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${A(k.value)}"
                  class="theme-option-card ${V?"is-selected":""}"
                  aria-pressed="${V?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${k.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${k.icon} ${A(k.label)}</strong>
                    ${V?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${A(k.desc)}</div>
                </button>
              `}).join("")}
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:13px;font-weight:700;">Seasonal Particle FX (Adaptive 1GB RAM)</div>
            <div style="font-size:11.5px;color:var(--text-muted);">
              ${O?"Enabled — automatically scales down on low-RAM phones":"Disabled — static seasonal decor only"}
            </div>
          </div>
          ${B({id:"switch-sf-theme-fx",checked:O,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function ln(n){let I=Array.isArray(n.minecoinProducts)?n.minecoinProducts:[],u=I.filter((O)=>O.active&&O.availabilityStatus==="AVAILABLE").length;return`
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

        ${n.minecoinsError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${A(n.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:I.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${I.map((O)=>{let k=O.originalPrice>O.rupiahPrice&&O.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${O.resolvedImageUrl?`<img src="${A(O.resolvedImageUrl)}" alt="${A(O.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${A(O.name)}</strong>
                                        ${O.badge?`<span class="badge badge-accent">${A(O.badge)}</span>`:""}
                                        ${j2(O.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${O.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${Z(O.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${W(O.rupiahPrice)}</strong>
                                        ${k?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${W(O.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${B({checked:Boolean(O.active&&O.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${O.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${A(O.id)}"`})}
                                    <button type="button" data-mc-edit="${A(O.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${A(O.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function rn(n){let I=Array.isArray(n.adminHiveItems)?n.adminHiveItems:[],u=n.adminHiveSummary||{total:I.length,active:I.filter((H)=>H.active&&H.availabilityStatus==="AVAILABLE").length,expired:I.filter((H)=>H.availabilityStatus==="EXPIRED").length,soldOut:I.filter((H)=>H.availabilityStatus==="SOLD_OUT").length,hidden:I.filter((H)=>H.availabilityStatus==="HIDDEN").length,customized:I.filter((H)=>H.hasCustomImage||H.customName||H.customCategory||H.customNote).length},O=n.hiveCatalogFilter||"ALL",k=String(n.hiveCatalogSearch||"").trim().toLowerCase(),V=Number(n.hiveCatalogLimit)||24,z=I.filter((H)=>{if(O==="AVAILABLE"&&!(H.active&&H.availabilityStatus==="AVAILABLE"))return!1;if(O==="EXPIRED"&&H.availabilityStatus!=="EXPIRED")return!1;if(O==="SOLD_OUT"&&H.availabilityStatus!=="SOLD_OUT")return!1;if(O==="HIDDEN"&&H.availabilityStatus!=="HIDDEN")return!1;if(O==="CUSTOMIZED"&&!(H.hasCustomImage||H.customName||H.customCategory||H.customNote))return!1;if(k){if(!`${H.name} ${H.displayName||""} ${H.category} ${H.effectiveCategory||""} ${H.customNote||""}`.toLowerCase().includes(k))return!1}return!0}),N=z.slice(0,V),Y=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${z.length} shown</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input
            id="input-hive-catalog-search"
            type="search"
            class="field-input"
            value="${A(n.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${S({options:Y,value:O,action:"hive-cat-filter"})}
        </div>

        ${n.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${A(n.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:N.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${N.map((H)=>{let y=Boolean(H.hasCustomImage||H.customName||H.customCategory||H.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!H.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${H.resolvedImageUrl?`<img src="${A(H.resolvedImageUrl)}" alt="${A(H.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${A(H.displayName)}</strong>
                                      ${j2(H.availabilityStatus)}
                                      ${y?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${H.customName?`<span class="mono">Hive: ${A(H.name)}</span> &middot; `:""}
                                      <span>${A(H.effectiveCategory)}</span> &middot;
                                      <span class="mono">${Z(H.tokenCost)} tok</span> &middot;
                                      <span class="mono">${W(H.rupiahPrice)}</span>
                                      ${H.soldCount>0?` &middot; ${Z(H.soldCount)} sold`:""}
                                    </div>
                                    ${H.deactivatedAt&&H.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${A(x(H.deactivatedAt))}</div>`:""}
                                    ${H.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${A(H.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${A(H.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                   </div>`}

        ${z.length>N.length?`<button type="button" id="btn-hive-catalog-more" class="btn btn-sm btn-secondary">
                     Show more (${z.length-N.length} remaining)
                   </button>`:""}
      </div>
    `}function Q2(n){let I=Math.max(0,Math.floor(Number(n)||0)),u=Math.floor(I/86400),O=Math.floor(I%86400/3600),k=Math.floor(I%3600/60);if(u>0)return`${u}d ${O}h`;if(O>0)return`${O}h ${k}m`;return`${k}m ${I%60}s`}function q2(n){let I=String(n.level||"info").toLowerCase(),u=I==="error"?"#f87171":I==="warn"?"#fbbf24":"#94a3b8",O=I==="error"?"rgba(239,68,68,0.16)":I==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",k=I==="error"?"#fca5a5":I==="warn"?"#fcd34d":"#7dd3fc",V="";try{V=new Date(n.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{V=String(n.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${A(V)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${O};color:${k};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${A(I)}</span>
      <span style="color:${I==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${A(n.message||"")}</span>
    </div>`}function an(n){let I=Array.isArray(n.serverLogs)?n.serverLogs:[],u=n.serverLogsLevel||"all",O=(n.serverLogsQuery||"").trim().toLowerCase(),k=Boolean(n.serverLogsLive),V=n.serverLogsMeta||null,z=I.filter((Y)=>{if(u!=="all"&&String(Y.level||"info").toLowerCase()!==u)return!1;if(O&&!String(Y.message||"").toLowerCase().includes(O))return!1;return!0}),N=[{value:"all",label:`All (${I.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${k?"badge-success":"badge-muted"}">${k?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${V?`Uptime ${A(Q2(V.uptimeSec))} · RAM ${A(String(V.memoryMb??"-"))} MB · ${A(String(V.totalBuffered??I.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" id="btn-logs-toggle-live" class="btn btn-sm ${k?"btn-danger":"btn-primary"}">${k?"Pause Live":"Start Live"}</button>
            <button type="button" id="btn-logs-refresh" class="btn btn-sm btn-secondary">Refresh</button>
            <button type="button" id="btn-logs-copy" class="btn btn-sm btn-secondary">Copy</button>
            <button type="button" id="btn-logs-clear" class="btn btn-sm btn-ghost">Clear</button>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${S({options:N,value:u,action:"logs-level"})}
          </div>
          <input
            id="input-logs-search"
            type="search"
            class="field-input mono"
            value="${A(n.serverLogsQuery||"")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${n.serverLogsError?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${A(n.serverLogsError)}</div>`:""}

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${z.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${n.serverLogsLoading?"Loading server logs...":I.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:z.map(q2).join("")}
        </div>
      </div>
    `}function tn(n){let I=n.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},u=Array.isArray(I.itemNames)?I.itemNames:[],O=I.itemDisplayPrices&&typeof I.itemDisplayPrices==="object"?I.itemDisplayPrices:{},k=new Set(u.map((h)=>String(h).toLowerCase())),V=Array.isArray(n.adminHiveItems)&&n.adminHiveItems.length>0?n.adminHiveItems.filter((h)=>h.active):Array.isArray(n.catalogItems)?n.catalogItems:[],z=new Map(V.map((h)=>[String(h.name||"").toLowerCase(),h])),N=String(n.hiveSaleSearch||"").trim().toLowerCase(),Y=N?V.filter((h)=>String(h.name||"").toLowerCase().includes(N)):V,H=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],y=[20,25,33,50],K=Math.max(0,Math.min(80,Math.round(Number(I.discountPercent)||0)));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Sale (Display Harga Normal &amp; Diskon Event)</h3>
              <span class="badge ${I.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${I.enabled&&u.length>0?`LIVE · -${K}% (${u.length} item)`:"OFF"}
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
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${A(I.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${H.map((h)=>`<button type="button" data-hive-sale-preset-name="${A(h)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${A(h)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${K}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${y.map((h)=>`<button type="button" data-hive-sale-preset-pct="${h}" class="btn btn-sm ${K===h?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${h}%</button>`).join("")}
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
              value="${A(I.showcaseSubtitle||"")}"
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
                       ${u.map((h)=>{let $=z.get(String(h).toLowerCase())||null,E=$?.tokenCost??null,_=Number($?.originalPrice)||0,X=Number($?.rupiahPrice)||0,C=_>0&&K>0&&K<80?Math.round(_/(1-K/100)/1000)*1000:_,j=O[h]??O[Object.keys(O).find((G)=>G.toLowerCase()===h.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${A(h)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${E!==null?`Synced: ${E} tok · `:""}${X>0?`Real Zwush: ${W(X)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${A(h)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${j!==""&&Number(j)>0?Number(j):""}"
                                         placeholder="${C>0?`Auto ${C}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${A(h)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item dipilih. Klik "+ Semua Rank" atau pilih item dari daftar di bawah.</div>'}

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${A(n.hiveSaleSearch||"")}"
            placeholder="Cari item Hive untuk ditambahkan (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:160px;overflow-y:auto;padding-top:2px;">
            ${Y.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':Y.slice(0,60).map((h)=>{let $=k.has(String(h.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${A(h.name)}" class="btn btn-sm ${$?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${$?"✓ ":"+ "}${A(h.displayName||h.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Kosongkan Harga Normal untuk hitung otomatis dari % event. Harga jual asli QRIS tetap dari backend (tidak pernah diubah).
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Diskon Event</button>
        </div>
      </div>
    `}function G2(n){let{state:I}=n;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Seasonal theme, Hive event sales, Minecoins catalog, Hive item customizer, GiftAccounts, vouchers, banners &amp; live logs</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${L.refresh}<span>Refresh All</span>
          </button>
        </div>

        ${sn(I)}

        ${tn(I)}

        <div class="grid-2">
          ${mn(I)}
          ${cn(I)}
        </div>

        ${ln(I)}

        ${rn(I)}

        <div class="grid-2">
          ${vn(I)}
          ${bn(I)}
        </div>

        ${pn(I)}

        ${an(I)}

        ${dn(I)}
      </div>
    `}function en(n){c(`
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
        `,async(I)=>{let u=I.querySelector("#ms-login-status");try{let O=await Q("/api/accounts/login",{});if(!I.isConnected)return;let k=O.fullUrl||O.verificationUri||"https://www.microsoft.com/link",V=typeof O.loginBrowserUrl==="string"&&O.loginBrowserUrl?O.loginBrowserUrl:"";u.innerHTML=`
                  ${V?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${A(V)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${A(O.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${A(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${V?"btn-secondary":"btn-primary"}">${V?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,I.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(V),J("Proxied login link copied","success")}catch{J("Copy failed; open link directly","warning")}}),I.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(O.userCode||""),J("Device code copied","success")}catch{J("Copy failed; select code manually","warning")}}),I.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await M(n),n.render(),F(),J("Accounts refreshed","success")})}catch(O){if(!I.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${A(O?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function X2(n,I){let u=Boolean(n),O=n?.discountType||"PERCENT",k=n?Boolean(n.active):!0,V=A0(n?.expiresAt),z=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?`Edit Voucher ${A(n.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${A(n?.code||"")}" ${u?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${S({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:O,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${O==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${A(n?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${n?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${A(V)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${B({id:"v-active-switch",checked:k,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;c(z,(N)=>{let Y=N.querySelector("#v-val-label");m(N,"v-type",(H)=>{if(O=H,Y)Y.textContent=O==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),N.querySelector("#v-active-switch")?.addEventListener("click",(H)=>{k=!k,H.currentTarget.setAttribute("aria-checked",k?"true":"false")}),N.querySelector("#voucher-modal-form")?.addEventListener("submit",async(H)=>{H.preventDefault();let y=N.querySelector("#v-code").value.trim().toUpperCase(),K=Number(N.querySelector("#v-val").value),h=N.querySelector("#v-max").value.trim(),$=N.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(y)){J("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(O==="PERCENT"&&(K<1||K>90)){J("Percentage discount must be 1–90%","error");return}if(O==="FLAT"&&K<1000){J("Flat discount must be at least Rp 1.000","error");return}let E={discountType:O,discountValue:K,maxUses:h?Number(h):null,expiresAt:$?new Date($).toISOString():null},_=N.querySelector("#v-submit");_.disabled=!0;try{if(u)await d(`/api/vouchers/${encodeURIComponent(y)}`,{...E,active:k}),J(`Updated voucher ${y}`,"success");else await Q("/api/vouchers",{code:y,...E}),J(`Created voucher ${y}`,"success");F(),await M(I),I.render()}catch(X){J(X?.message||"Failed saving voucher","error"),_.disabled=!1}})})}function f2(n,I){let u=Boolean(n),O=n?.actionType||"NONE",k=n?Boolean(n.enabled):!0,V=n?.imageUrl?"url":"upload",z=null,N=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],Y=(I.state.catalogItems||[]).map((y)=>({value:y.name,label:`${y.name} (${y.tokenCost} tok)`})),H=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${A(n?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${A(n?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${A(n?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${A(n?.ctaLabel||"")}" placeholder="Lihat Item Promo" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${n?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${q({id:"b-action-type",options:N,value:O,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${A(n?.actionValue||"")}" placeholder="${O==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${O==="EVENT_SALE"||O==="NONE"?"disabled":""} />
            ${Y.length>0?`<div id="b-item-picker-wrap" style="display:${O==="ITEM"?"block":"none"};margin-top:4px;">
                         ${q({id:"b-item-picker",options:Y,value:n?.actionValue||Y[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${S({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:V,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${V==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${V==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${A(n?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${B({id:"b-enabled-switch",checked:k,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;c(H,(y)=>{let K=y.querySelector("#b-item-picker-wrap"),h=y.querySelector("#b-action-val"),$=y.querySelector("#b-img-upload-box"),E=y.querySelector("#b-img-url-box"),_=i(y,(X,C)=>{if(X==="set-banner-act"){if(O=C,K)K.style.display=O==="ITEM"?"block":"none";if(h){let j=O==="NONE"||O==="EVENT_SALE";if(h.disabled=j,h.placeholder=O==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",j)h.value=""}}else if(X==="pick-banner-item"&&h)h.value=C});return m(y,"b-img-mode",(X)=>{if(V=X,$)$.style.display=V==="upload"?"block":"none";if(E)E.style.display=V==="url"?"block":"none"}),y.querySelector("#b-img-file")?.addEventListener("change",async(X)=>{let C=X.target.files?.[0];if(!C){z=null;return}try{z=await yI(C),J(`Image ready (${Math.round(C.size/1024)} KB)`,"info")}catch(j){z=null,X.target.value="",J(j?.message||"Invalid image","error")}}),y.querySelector("#b-enabled-switch")?.addEventListener("click",(X)=>{k=!k,X.currentTarget.setAttribute("aria-checked",k?"true":"false")}),y.querySelector("#banner-modal-form")?.addEventListener("submit",async(X)=>{X.preventDefault();let C={title:y.querySelector("#b-title").value.trim(),subtitle:y.querySelector("#b-subtitle").value.trim()||null,badge:y.querySelector("#b-badge").value.trim()||null,ctaLabel:y.querySelector("#b-cta").value.trim()||null,actionType:O,actionValue:O==="NONE"||O==="EVENT_SALE"?null:h.value.trim()||null,sortOrder:Number(y.querySelector("#b-sort").value)||0,enabled:k};if(V==="upload"){if(z)C.imageBase64=z.imageBase64,C.imageMimetype=z.imageMimetype;else if(!u){J("Please upload a banner image or switch to HTTPS URL","error");return}}else{let G=y.querySelector("#b-img-url").value.trim();if(G)C.imageUrl=G;else if(!u){J("Please enter an https:// image URL","error");return}}let j=y.querySelector("#b-submit");j.disabled=!0;try{if(u)await d(`/api/banners/${encodeURIComponent(n.id)}`,C),J("Banner updated","success");else await Q("/api/banners",C),J("Banner created","success");F(),await M(I),I.render()}catch(G){J(G?.message||"Failed saving banner","error"),j.disabled=!1}}),_})}async function Iu(n){let{state:I}=n;if(!("serviceWorker"in navigator)||!("PushManager"in window)){J("Web Push is not supported in this browser","error");return}I.pushBusy=!0,n.render();try{let u=await navigator.serviceWorker.ready,O=await u.pushManager.getSubscription();if(O){let k=O.endpoint;await O.unsubscribe();let V=I.pushSubscriptions.find((z)=>z.endpoint===k);if(V)await u0(`/api/admin/push/subscriptions/${encodeURIComponent(V.id)}`);I.localPushEndpoint=null,J("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){J("Notification permission denied by browser","warning");return}let V=I.vapid?.publicKey;if(!V){J("VAPID public key is not configured on backend","error");return}let z=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:xn(V)}),N=J2(z.getKey("p256dh")),Y=J2(z.getKey("auth"));await Q("/api/admin/push/subscribe",{endpoint:z.endpoint,keys:{p256dh:N,auth:Y},deviceLabel:gn(),userAgent:navigator.userAgent}),I.localPushEndpoint=z.endpoint,J("Web Push enabled on this device","success")}await M(n)}catch(u){J(u?.message||"Push subscription update failed","error")}finally{I.pushBusy=!1,n.render()}}async function nu(n,I,u){let O=u.state.accounts.find((k)=>k.id===n);if(!O)return;if(I==="refresh"){try{await Q(`/api/accounts/${encodeURIComponent(n)}/refresh`,{}),J(`Refreshed ${O.gamertag}`,"success"),await M(u),u.render()}catch(k){J(k?.message||`Failed refreshing ${O.gamertag}`,"error")}return}if(I==="toggle"){let k=O.status==="DISABLED"?"ACTIVE":"DISABLED";try{await d(`/api/accounts/${encodeURIComponent(n)}`,{status:k}),J(`${O.gamertag} set to ${k}`,"success"),await M(u),u.render()}catch(V){J(V?.message||"Failed updating account status","error")}return}if(I==="retire"){w({title:`Archive ${O.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:k})=>{await Q(`/api/accounts/${encodeURIComponent(n)}/retire`,k?{note:k}:{}),J(`${O.gamertag} archived (RETIRED)`,"info"),await M(u),u.render()}});return}if(I==="ban")w({title:`Ban ${O.gamertag} (BANNED)?`,message:`Marks ${O.gamertag} BANNED, zeros its token balance (${O.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:k})=>{await Q(`/api/accounts/${encodeURIComponent(n)}/ban`,k?{note:k}:{}),J(`${O.gamertag} marked BANNED`,"info"),await M(u),u.render()}})}function T2(n,I){let u=n.querySelector("#store-view-root");if(!u)return()=>{};let O=()=>{let h=t(I.state),$=G0(h),E=u.querySelector("#lg-url-preview");if(E)E.textContent=$;let _=u.querySelector("#btn-lg-open");if(_)_.setAttribute("href",$)},k=i(u,(h,$)=>{let E=t(I.state);if(h==="lg-set-item"){E.itemName=$||"",E._itemEdited=!0;let _=u.querySelector("#lg-item-input");if(_)_.value=E.itemName;O()}else if(h==="lg-set-banner")E.bannerId=$||"1",O();else if(h==="lg-set-category")E.category=$||"",O();else if(h==="lg-set-sort")E.sort=$||"",O();else if(h==="lg-set-voucher"){E.voucherCode=$||"";let _=u.querySelector("#lg-voucher-input");if(_)_.value=E.voucherCode;O()}});m(u,"lg-mode",(h)=>{let $=t(I.state);$.targetMode=h||"ITEM",I.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(h)=>{let $=t(I.state),E=h.target.selectionStart,_=h.target.selectionEnd;$.itemSearch=h.target.value,I.render();let X=n.querySelector("#lg-item-search");if(X){if(X.focus(),E!==null&&_!==null)X.setSelectionRange(E,_)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(h)=>{let $=t(I.state);$.itemName=h.target.value,$._itemEdited=!0,O()}),u.querySelector("#lg-search-input")?.addEventListener("input",(h)=>{let $=t(I.state);$.searchQuery=h.target.value,O()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(h)=>{let $=t(I.state);$.voucherCode=h.target.value,O()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let h=t(I.state);h.openCheckout=!h.openCheckout,I.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let h=G0(t(I.state));_2(h,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{I.state.linkGen=Z2(I.state),I.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-copy-store-url");if($)_2($,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await M(I),I.render(),J("Store settings synced","success")}catch(h){J(h?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{I.state.accountsRefreshing=!0,I.render();try{let h=await Q("/api/accounts/refresh-all?includeArchived=true",{});J(`Refreshed ${h.refreshed??0} account(s)${h.failed?` (${h.failed} failed)`:""}`,"success"),await M(I)}catch(h){J(h?.message||"Account refresh failed","error")}finally{I.state.accountsRefreshing=!1,I.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{en(I)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{I.state.showArchivedAccounts=!I.state.showArchivedAccounts,I.render()}),u.querySelectorAll("[data-acc-act]").forEach((h)=>{h.addEventListener("click",()=>{nu(h.getAttribute("data-acc-id"),h.getAttribute("data-acc-act"),I)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let h=!I.state.maintenance?.active,$=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let E=await Q("/api/admin/maintenance",{active:h,reason:$});I.state.maintenance=E.maintenance,I.render(),J(`Maintenance mode ${h?"ON":"OFF"}`,h?"warning":"success")}catch(E){J(E?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let h=Boolean(I.state.maintenance?.active),$=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let E=await Q("/api/admin/maintenance",{active:h,reason:$});I.state.maintenance=E.maintenance,I.render(),J("Maintenance reason saved","success")}catch(E){J(E?.message||"Failed saving reason","error")}});let V=async(h)=>{let $=Math.trunc(Number(h));if(!Number.isFinite($)||$<0||$>90){J("Discount must be 0% to 90%","error");return}try{let E=await Q("/api/vouchers/discount",{percent:$});I.state.globalDiscount=Number(E.discountPercent??$),I.render(),J(`Global discount set to ${I.state.globalDiscount}%`,"success")}catch(E){J(E?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((h)=>{h.addEventListener("click",()=>{V(h.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(h)=>{h.preventDefault();let $=u.querySelector("#input-custom-discount")?.value;V($)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(h)=>{let $=h.currentTarget;$.disabled=!0;try{let E=await T("/api/catalog/sync");J(E.message||"Catalog sync started","success")}catch(E){J(E?.message||"Catalog sync failed","error")}finally{$.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(h)=>{let $=h.currentTarget;$.disabled=!0;try{await Q("/api/catalog/sync-marketplace",{}),J("Marketplace images enriched","success"),await M(I),I.render()}catch(E){J(E?.message||"Marketplace sync failed","error")}finally{$.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>X2(null,I)),u.querySelectorAll("[data-voucher-edit]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-voucher-edit"),E=I.state.vouchers.find((_)=>_.code===$);if(E)X2(E,I)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((h)=>{h.addEventListener("click",async()=>{let $=h.getAttribute("data-voucher-code"),E=I.state.vouchers.find((_)=>_.code===$);if(!E)return;try{await d(`/api/vouchers/${encodeURIComponent($)}`,{active:!E.active}),J(`Voucher ${$} ${!E.active?"activated":"deactivated"}`,"success"),await M(I),I.render()}catch(_){J(_?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-voucher-del");w({title:`Delete Voucher ${$}?`,message:`Permanently deletes voucher ${$} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await u0(`/api/vouchers/${encodeURIComponent($)}`),J(`Voucher ${$} deleted`,"info"),await M(I),I.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>f2(null,I)),u.querySelectorAll("[data-banner-edit]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-banner-edit"),E=I.state.banners.find((_)=>_.id===$);if(E)f2(E,I)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((h)=>{h.addEventListener("click",async()=>{let $=h.getAttribute("data-banner-id"),E=I.state.banners.find((_)=>_.id===$);if(!E)return;try{await d(`/api/banners/${encodeURIComponent($)}`,{enabled:!E.enabled}),J(`Banner "${E.title}" ${!E.enabled?"enabled":"disabled"}`,"success"),await M(I),I.render()}catch(_){J(_?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-banner-del"),E=I.state.banners.find((_)=>_.id===$);w({title:`Delete Banner "${E?.title||$}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await u0(`/api/banners/${encodeURIComponent($)}`),J("Banner deleted","info"),await M(I),I.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{a0(h0()==="light"?"dark":"light"),I.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{I.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(h)=>{h.preventDefault();let $=u.querySelector("#pin-current").value.trim(),E=u.querySelector("#pin-next").value.trim(),_=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test($)||!/^\d{4,8}$/.test(E)){J("PIN must be 4 to 8 digits","error");return}if(E!==_){J("New PIN and confirmation do not match","error");return}let X=u.querySelector("#btn-change-pin");X.disabled=!0;try{await Q("/api/admin/auth/change-pin",{currentPin:$,newPin:E}),J("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(C){J(C?.message||"Failed changing PIN","error")}finally{X.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{Iu(I)}),u.querySelectorAll("[data-push-del]").forEach((h)=>{h.addEventListener("click",async()=>{let $=h.getAttribute("data-push-del");try{await u0(`/api/admin/push/subscriptions/${encodeURIComponent($)}`),J("Removed push subscription","info"),await M(I),I.render()}catch(E){J(E?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(h)=>{let $=h.currentTarget;$.disabled=!0;try{let E=await Q("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});J(`Test push dispatched (${E.sent??0} sent, ${E.failed??0} failed)`,"success")}catch(E){J(E?.message||"Failed sending test push","error")}finally{$.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((h)=>{h.addEventListener("click",async()=>{let $=h.getAttribute("data-sf-theme-event")||"default",E=I.state.storefrontTheme?.fxEnabled!==!1;try{let _=await Q("/api/admin/theme",{event:$,fxEnabled:E});I.state.storefrontTheme=_.theme||{event:$,fxEnabled:E},I.render(),J(`Storefront theme set to ${$.toUpperCase()}`,"success")}catch(_){J(_?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let h=I.state.storefrontTheme?.event||"default",$=I.state.storefrontTheme?.fxEnabled===!1;try{let E=await Q("/api/admin/theme",{event:h,fxEnabled:$});I.state.storefrontTheme=E.theme||{event:h,fxEnabled:$},I.render(),J(`Storefront particle FX ${$?"enabled":"disabled"}`,"success")}catch(E){J(E?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>C2(null,I)),u.querySelectorAll("[data-mc-edit]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-mc-edit"),E=(I.state.minecoinProducts||[]).find((_)=>_.id===$);if(E)C2(E,I)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((h)=>{h.addEventListener("click",async()=>{let $=h.getAttribute("data-mc-id"),E=(I.state.minecoinProducts||[]).find((X)=>X.id===$);if(!E)return;let _=!(E.active&&E.availabilityStatus==="AVAILABLE");try{await d(`/api/admin/catalog/minecoins/${encodeURIComponent($)}`,{active:_,availabilityStatus:_?"AVAILABLE":"HIDDEN"}),J(`Minecoins "${E.name}" ${_?"published":"hidden"}`,"success"),await M(I),I.render()}catch(X){J(X?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-mc-del"),E=(I.state.minecoinProducts||[]).find((_)=>_.id===$);w({title:`Delete Minecoins "${E?.name||$}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await u0(`/api/admin/catalog/minecoins/${encodeURIComponent($)}`),J("Minecoins product deleted","info"),await M(I),I.render()}})})}),m(u,"hive-cat-filter",(h)=>{I.state.hiveCatalogFilter=h||"ALL",I.state.hiveCatalogLimit=24,I.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(h)=>{let $=h.target.selectionStart,E=h.target.selectionEnd;I.state.hiveCatalogSearch=h.target.value,I.state.hiveCatalogLimit=24,I.render();let _=n.querySelector("#input-hive-catalog-search");if(_){if(_.focus(),$!==null&&E!==null)_.setSelectionRange($,E)}}),u.querySelector("#btn-hive-catalog-more")?.addEventListener("click",()=>{I.state.hiveCatalogLimit=(Number(I.state.hiveCatalogLimit)||24)+36,I.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-hive-item-edit"),E=(I.state.adminHiveItems||[]).find((_)=>_.id===$);if(E)uu(E,I)})});let z=null,N=!1,Y=!1,H=()=>{let h=u.querySelector("#server-logs-terminal"),$=u.querySelector("#logs-meta-line"),E=Array.isArray(I.state.serverLogs)?I.state.serverLogs:[],_=I.state.serverLogsLevel||"all",X=(I.state.serverLogsQuery||"").trim().toLowerCase(),C=E.filter((j)=>{if(_!=="all"&&String(j.level||"info").toLowerCase()!==_)return!1;if(X&&!String(j.message||"").toLowerCase().includes(X))return!1;return!0});if($&&I.state.serverLogsMeta){let j=I.state.serverLogsMeta;$.textContent=`Uptime ${Q2(j.uptimeSec)} · RAM ${j.memoryMb??"-"} MB · ${j.totalBuffered??E.length} lines buffered (secrets redacted)`}if(h){let j=h.scrollHeight-h.scrollTop-h.clientHeight<48;if(h.innerHTML=C.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${E.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:C.map(q2).join(""),j)h.scrollTop=h.scrollHeight}},y=async({incremental:h=!1}={})=>{if(N||Y)return;Y=!0;try{let $=Array.isArray(I.state.serverLogs)?I.state.serverLogs:[],E=h&&$.length>0?$[$.length-1].id||0:0,_=new URLSearchParams({limit:"300"});if(E>0)_.set("after",String(E));let X=await T(`/api/admin/logs?${_.toString()}`);if(N)return;let C=Array.isArray(X.logs)?X.logs:[];if(h&&E>0){if(C.length>0){let j=[...$,...C];I.state.serverLogs=j.length>600?j.slice(j.length-600):j}}else I.state.serverLogs=C;I.state.serverLogsMeta={latestId:X.latestId||0,totalBuffered:X.totalBuffered??I.state.serverLogs.length,uptimeSec:X.uptimeSec??0,memoryMb:X.memoryMb??0},I.state.serverLogsError=null,I.state.serverLogsLoading=!1,H()}catch($){if(!N){if(I.state.serverLogsLoading=!1,I.state.serverLogsError=$?.message||"Failed loading live server logs",I.state.serverLogsLive=!1,z)clearInterval(z),z=null;I.render()}}finally{Y=!1}};if(I.state.serverLogsLive)y({incremental:I.state.serverLogs.length>0}),z=setInterval(()=>{if(document.visibilityState==="visible")y({incremental:!0})},2500);m(u,"logs-level",(h)=>{I.state.serverLogsLevel=h||"all",I.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(h)=>{I.state.serverLogsQuery=h.target.value,H()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(I.state.serverLogsLive=!I.state.serverLogsLive,I.state.serverLogsError=null,I.state.serverLogsLive&&I.state.serverLogs.length===0)I.state.serverLogsLoading=!0;I.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(I.state.serverLogsLoading=!0,I.state.serverLogsError=null,await y({incremental:!1}),!N)I.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let h=Array.isArray(I.state.serverLogs)?I.state.serverLogs:[];if(h.length===0){J("No logs to copy","info");return}let $=h.map((_)=>`[${_.timestamp}] [${String(_.level||"info").toUpperCase()}] ${_.message}`).join(`
`),E=await copyText($);J(E?`Copied ${h.length} log line(s)`:"Clipboard blocked",E?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await Q("/api/admin/logs/clear",{}),I.state.serverLogs=[],I.state.serverLogsMeta)I.state.serverLogsMeta.totalBuffered=0;J("Server log buffer cleared","info"),I.render()}catch(h){J(h?.message||"Failed clearing server logs","error")}});let K=()=>{if(!I.state.hiveEventSale)I.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null};if(I.state.hiveEventSale.showShowcase===void 0)I.state.hiveEventSale.showShowcase=!0;if(!I.state.hiveEventSale.itemDisplayPrices||typeof I.state.hiveEventSale.itemDisplayPrices!=="object")I.state.hiveEventSale.itemDisplayPrices={};return I.state.hiveEventSale};return u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let h=K();h.enabled=!h.enabled,I.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let h=K();h.showShowcase=h.showShowcase===!1,I.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(h)=>{K().eventName=h.target.value}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(h)=>{K().showcaseSubtitle=h.target.value}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{K().showcaseSubtitle="",I.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(h)=>{let $=Math.max(0,Math.min(80,Math.round(Number(h.target.value)||0)));K().discountPercent=$}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((h)=>{h.addEventListener("click",()=>{K().eventName=h.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",I.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((h)=>{h.addEventListener("click",()=>{K().discountPercent=Number(h.getAttribute("data-hive-sale-preset-pct"))||33,I.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(h)=>{let $=h.target.selectionStart,E=h.target.selectionEnd;I.state.hiveSaleSearch=h.target.value,I.render();let _=n.querySelector("#input-hive-sale-search");if(_){if(_.focus(),$!==null&&E!==null)_.setSelectionRange($,E)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((h)=>{h.addEventListener("input",($)=>{let E=h.getAttribute("data-hive-sale-item-price")||"";if(!E)return;let _=K(),X=Math.round(Number($.target.value)||0);if(X>=1000)_.itemDisplayPrices[E]=X;else delete _.itemDisplayPrices[E]})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let h=K(),E=(Array.isArray(I.state.adminHiveItems)&&I.state.adminHiveItems.length>0?I.state.adminHiveItems.filter((C)=>C.active):I.state.catalogItems||[]).filter((C)=>/\b(rank|upgrade)\b/i.test(String(C.name||""))||String(C.categoryId||"").toLowerCase()==="rank").map((C)=>C.name),_=new Set((h.itemNames||[]).map((C)=>C.toLowerCase())),X=[...h.itemNames||[]];for(let C of E)if(!_.has(C.toLowerCase()))X.push(C),_.add(C.toLowerCase());h.itemNames=X,I.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let h=K();h.itemNames=[],h.itemDisplayPrices={},I.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-hive-sale-toggle-item")||"";if(!$)return;let E=K(),_=Array.isArray(E.itemNames)?[...E.itemNames]:[],X=_.findIndex((C)=>C.toLowerCase()===$.toLowerCase());if(X>=0)_.splice(X,1),delete E.itemDisplayPrices[$];else _.push($);E.itemNames=_,I.render()})}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(h)=>{let $=h.currentTarget,E=K(),_=(u.querySelector("#input-hive-sale-name")?.value||E.eventName||"Hive Event Sale").trim(),X=String(u.querySelector("#input-hive-sale-subtitle")?.value??E.showcaseSubtitle??"").trim().slice(0,180),C=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??E.discountPercent)||0))),j={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((G)=>{let b=G.getAttribute("data-hive-sale-item-price")||"",g=Math.round(Number(G.value)||0);if(b&&g>=1000)j[b]=g}),$.disabled=!0;try{let G=await Q("/api/admin/hive-sale",{enabled:Boolean(E.enabled),showShowcase:E.showShowcase!==!1,eventName:_||"Hive Event Sale",showcaseSubtitle:X,discountPercent:C,itemNames:Array.isArray(E.itemNames)?E.itemNames:[],itemDisplayPrices:j});I.state.hiveEventSale=G.hiveSale||{...E,showShowcase:E.showShowcase!==!1,eventName:_,showcaseSubtitle:X,discountPercent:C,itemDisplayPrices:j},J(I.state.hiveEventSale.enabled?`Hive Event Sale aktif: ${_} (-${C}%)`:"Hive Event Sale dinonaktifkan","success"),await M(I),I.render()}catch(G){J(G?.message||"Gagal menyimpan Hive Event Sale","error"),$.disabled=!1}}),()=>{if(N=!0,z)clearInterval(z),z=null;k()}}function C2(n,I){let u=Boolean(n),O=n?.availabilityStatus||"AVAILABLE",k=n?.imageUrl?"url":"upload",V=null,z=!1,N=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],Y=`
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Minecoins Product":"Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${A(n?.name||"")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Minecoins Amount</span>
            <input id="mc-amount" type="number" min="1" max="1000000" class="field-input mono" value="${n?.minecoinAmount??1720}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Zwush Price (Rp)</span>
            <input id="mc-price" type="number" min="1000" class="field-input mono" value="${n?.rupiahPrice??125000}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Official Retail (Rp)</span>
            <input id="mc-orig" type="number" min="0" class="field-input mono" value="${n?.originalPrice??0}" placeholder="Optional" />
          </label>
        </div>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge (optional)</span>
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${A(n?.badge||"")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${n?.sortOrder??0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${q({id:"mc-status-select",options:N,value:O,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${A(n?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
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
            <input id="mc-img-url" type="url" class="field-input" value="${A(n?.imageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${n?.resolvedImageUrl?`<img src="${A(n.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`:'<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>'}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${u?"Save Product":"Create Product"}</button>
        </div>
      </form>
    `;c(Y,(H)=>{let y=i(H,(K,h)=>{if(K==="mc-set-status")O=h||"AVAILABLE"});m(H,"mc-img-mode",(K)=>{k=K,H.querySelector("#mc-img-upload-box").style.display=K==="upload"?"flex":"none",H.querySelector("#mc-img-url-box").style.display=K==="url"?"block":"none"}),H.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{z=!0,V=null;let K=H.querySelector("#mc-img-url");if(K)K.value="";H.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),H.querySelector("#mc-img-file")?.addEventListener("change",async(K)=>{let h=K.target.files?.[0];if(!h)return;try{V=await yI(h),z=!1,H.querySelector("#mc-img-preview").innerHTML=`<img src="${V.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch($){V=null,J($?.message||"Invalid image file","error")}}),H.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(K)=>{K.preventDefault();let h=H.querySelector("#mc-name").value.trim(),$=Math.trunc(Number(H.querySelector("#mc-amount").value)),E=Math.trunc(Number(H.querySelector("#mc-price").value)),_=Math.max(0,Math.trunc(Number(H.querySelector("#mc-orig").value)||0)),X=H.querySelector("#mc-badge").value.trim()||null,C=Math.max(0,Math.trunc(Number(H.querySelector("#mc-sort").value)||0)),j=H.querySelector("#mc-desc").value.trim()||null;if(!h||$<1||E<1000){J("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let G={name:h,minecoinAmount:$,originalPrice:_,rupiahPrice:E,badge:X,description:j,sortOrder:C,availabilityStatus:O,active:O==="AVAILABLE"};if(z)G.clearImage=!0;else if(k==="upload"&&V)G.imageBase64=V.imageBase64,G.imageMimetype=V.imageMimetype;else if(k==="url"){let g=H.querySelector("#mc-img-url").value.trim();if(g)G.imageUrl=g}let b=H.querySelector("#mc-submit");b.disabled=!0;try{if(u)await d(`/api/admin/catalog/minecoins/${encodeURIComponent(n.id)}`,G),J(`Updated Minecoins "${h}"`,"success");else await Q("/api/admin/catalog/minecoins",G),J(`Created Minecoins "${h}"`,"success");y(),F(),await M(I),I.render()}catch(g){J(g?.message||"Failed saving Minecoins product","error"),b.disabled=!1}})})}function uu(n,I){let u=n.availabilityStatus||(n.active?"AVAILABLE":"EXPIRED"),O=n.customImageUrl?"url":"upload",k=null,V=!1,z=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],N=`
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${A(n.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${A(n.customName||"")}" placeholder="${A(n.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${A(n.customCategory||"")}" placeholder="${A(n.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${q({id:"hi-status-select",options:z,value:u,action:"hi-set-status"})}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${A(n.customNote||"")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${S({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:O,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${O==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${O==="url"?"block":"none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${A(n.customImageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${n.resolvedImageUrl?`<img src="${A(n.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>'}
            ${n.hasCustomImage?'<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>':""}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;c(N,(Y)=>{let H=i(Y,(y,K)=>{if(y==="hi-set-status")u=K||"AVAILABLE"});m(Y,"hi-img-mode",(y)=>{O=y,Y.querySelector("#hi-img-upload-box").style.display=y==="upload"?"flex":"none",Y.querySelector("#hi-img-url-box").style.display=y==="url"?"block":"none"}),Y.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{V=!0,k=null;let y=Y.querySelector("#hi-img-url");if(y)y.value="";Y.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),Y.querySelector("#hi-img-file")?.addEventListener("change",async(y)=>{let K=y.target.files?.[0];if(!K)return;try{k=await yI(K),V=!1,Y.querySelector("#hi-img-preview").innerHTML=`<img src="${k.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(h){k=null,J(h?.message||"Invalid image file","error")}}),Y.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(y)=>{y.preventDefault();let K={customName:Y.querySelector("#hi-custom-name").value.trim()||null,customCategory:Y.querySelector("#hi-custom-cat").value.trim()||null,customNote:Y.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(V)K.clearCustomImage=!0;else if(O==="upload"&&k)K.imageBase64=k.imageBase64,K.imageMimetype=k.imageMimetype;else if(O==="url"){let $=Y.querySelector("#hi-img-url").value.trim();if($)K.customImageUrl=$;else if(n.customImageUrl)K.customImageUrl=null}let h=Y.querySelector("#hi-submit");h.disabled=!0;try{await d(`/api/admin/catalog/hive/${encodeURIComponent(n.id)}`,K),J(`Saved customization for "${n.name}"`,"success"),H(),F(),await M(I),I.render()}catch($){J($?.message||"Failed saving Hive item customization","error"),h.disabled=!1}})})}function Ou(n){let I=Math.max(0,Math.floor(Number(n||0)/1000));if(I<60)return`${I}s`;let u=Math.floor(I/60),O=I%60;if(u<60)return O>0?`${u}m ${O}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function ku(n,I){let u=Math.max(0,Math.floor((I-Number(n||I))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;return`${Math.floor(u/60)}m ago`}function Vu(n){let I=String(n.action||"").toLowerCase(),u=String(n.section||"").toLowerCase(),O=String(n.stage||"browsing").toLowerCase();if(O==="qris"||I==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:n.itemName?`Waiting QRIS payment: ${n.itemName}`:"Waiting for QRIS payment"};if(O==="checkout"||I==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:n.itemName?`Checkout form: ${n.itemName}`:"Filling checkout form"};if(O==="done"||I==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:n.itemName?`Order completed: ${n.itemName}`:"Viewing completed receipt"};if(O==="history"||I==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(I==="searching"&&n.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${n.detail}"`};if(I==="filtering_category"&&n.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${n.detail}`};if(u==="catalog"||I==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:n.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||I==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||I==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||I==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:n.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function v0(n){let{state:I}=n;I.presenceLoading=!0;try{let u=await T("/api/admin/presence");if(u&&u.success)I.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||45,serverTime:u.serverTime||new Date().toISOString()},I.presenceError=null}catch(u){I.presenceError=u?.message||"Failed loading live presence"}finally{I.presenceLoading=!1}}function U2(n){let{state:I}=n,u=I.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:45,serverTime:null},O=I.liveFilter||"ALL",k=I.liveRefreshMs??5000,V=u.serverTime?new Date(u.serverTime).getTime()||Date.now():Date.now(),z=u.visitors.filter((y)=>{if(O==="CHECKOUT")return y.stage==="checkout"||y.stage==="qris"||y.stage==="done";if(O==="BROWSING")return y.stage==="browsing"||y.stage==="history";if(O==="MOBILE")return y.device==="mobile";if(O==="DESKTOP")return y.device==="desktop";return!0}),N=[{key:"ALL",label:`All (${u.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(u.byStage?.checkout||0)+(u.byStage?.qris||0)+(u.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(u.byStage?.browsing||0)+(u.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${u.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${u.byDevice?.desktop||0})`}],Y=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],H=z.length===0?`
              <div class="surface" style="padding:36px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">
                  ${u.totalOnline===0?"No active visitors right now":"No visitors match this filter"}
                </div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:420px;margin:0 auto;line-height:1.5;">
                  ${u.totalOnline===0?"Visitors appear here automatically within seconds of opening zwush.store and disappear as soon as they close the tab.":"Switch back to All to see everyone currently active on zwush.store."}
                </div>
              </div>
            `:`
              <div style="display:grid;gap:10px;">
                ${z.map((y)=>{let K=Vu(y),h=String(y.sessionId||"").slice(-6).toUpperCase(),$=y.gamertag?y.gamertag:`Visitor #${h}`,E=Ou(V-(y.firstSeenAt||V)),_=ku(y.lastSeenAt,V),X=y.device==="desktop"?"Desktop":"Mobile",C=y.storeMode==="minecoins"?"Minecoins":"The Hive",j=`${y.region||"ID"} • ${y.currency||"IDR"}`,G=y.country&&y.country!==y.region?`<span class="badge badge-neutral mono">${A(y.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${K.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${A($)}</span>
                                  <span class="badge ${K.badgeCls}">${A(K.badge)}</span>
                                  ${y.orderId?`<span class="badge badge-neutral mono">#${A(y.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${A(K.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${A(_)}</div>
                                <div>On site ${A(E)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${A(C)}</span>
                              <span class="badge badge-neutral mono">${A(j)}</span>
                              ${G}
                              <span class="badge badge-neutral">${A(X)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${A(h)}</span>
                            </div>
                          </div>
                        `}).join("")}
              </div>
            `;return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="surface" style="padding:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
              <h1 style="margin:0;font-size:17px;font-weight:900;letter-spacing:-0.01em;">Live Storefront Visitors</h1>
            </div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">
              Real-time 15s heartbeats + instant action updates from zwush.store (auto-expires after ${u.ttlSeconds}s)
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
              ${Y.map((y)=>`
                        <button
                          type="button"
                          data-live-refresh="${y.ms}"
                          class="btn btn-sm btn-pill ${k===y.ms?"btn-primary":"btn-ghost"}"
                          style="height:28px;padding:0 10px;font-size:11.5px;"
                        >${y.label}</button>
                      `).join("")}
            </div>
            <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary" ${I.presenceLoading?"disabled":""}>
              ${L.refresh}<span>${I.presenceLoading?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        ${I.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${A(I.presenceError)}</div>`:""}

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="surface" style="padding:14px;">
            <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
            <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${u.totalOnline>0?"var(--success)":"var(--text-primary)"};">${Z(u.totalOnline)}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${Z(u.byDevice?.mobile||0)} mobile &middot; ${Z(u.byDevice?.desktop||0)} desktop</div>
          </div>
          <div class="surface" style="padding:14px;">
            <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
            <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${Z((u.byStage?.browsing||0)+(u.byStage?.history||0))}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${Z(u.byStoreMode?.hive||0)} Hive &middot; ${Z(u.byStoreMode?.minecoins||0)} Minecoins</div>
          </div>
          <div class="surface" style="padding:14px;">
            <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
            <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(u.byStage?.checkout||0)>0?"var(--warning)":"var(--text-primary)"};">${Z(u.byStage?.checkout||0)}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
          </div>
          <div class="surface" style="padding:14px;">
            <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
            <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(u.byStage?.qris||0)>0?"var(--success)":"var(--text-primary)"};">${Z(u.byStage?.qris||0)}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${Z(u.byStage?.done||0)} just completed</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${N.map((y)=>`
                    <button
                      type="button"
                      data-live-filter="${y.key}"
                      class="btn btn-sm btn-pill ${O===y.key?"btn-primary":"btn-secondary"}"
                    >${A(y.label)}</button>
                  `).join("")}
        </div>

        ${H}
      </div>
    `}function F2(n,I){let{state:u,render:O}=I,k=async(N)=>{let Y=N.target.closest("[data-live-filter]");if(Y){u.liveFilter=Y.getAttribute("data-live-filter")||"ALL",O();return}let H=N.target.closest("[data-live-refresh]");if(H){u.liveRefreshMs=Number(H.getAttribute("data-live-refresh"))||0,O();return}if(N.target.closest("#btn-live-refresh-now")){if(await v0(I),O(),u.presenceError)J(u.presenceError,"error")}};n.addEventListener("click",k);let V=null,z=u.liveRefreshMs??5000;if(z>0)V=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live")return;if(await v0(I),u.authenticated&&u.activeTab==="live")O()},z);return()=>{if(n.removeEventListener("click",k),V)clearInterval(V)}}var zu=15000,Nu=1e4,f={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:45,serverTime:null},presenceLoading:!1,presenceError:null,liveFilter:"ALL",liveRefreshMs:5000,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},hiveSaleSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},n0=null,D2=0,T0=null;function KI(n){try{let I=new URL(n,window.location.origin),u=I.pathname.replace(/\/+$/,"")||"/",O=I.searchParams.get("id"),k="home";if(u.startsWith("/orders"))k="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))k="live";else if(u.startsWith("/finance"))k="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))k="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))k="store";return{tab:k,orderId:O}}catch{return{tab:"home",orderId:null}}}function Hu(n){if(typeof window==="undefined"||!window.history?.replaceState)return;let I=n==="home"?"/":`/${n}`;if(window.location.pathname!==I)window.history.replaceState(null,"",I)}async function K0({quiet:n=!1}={}){if(!f.authenticated)return;if(T0)return T0;return T0=(async()=>{try{let I=[a(P)];if(f.activeTab==="live"||f.activeTab==="home")I.push(v0(P));if(f.activeTab==="store"||f.activeTab==="home"||f.accounts.length===0)I.push(M(P));if(f.activeTab==="home"||f.activeTab==="finance")I.push(W0(P));if(f.activeTab==="finance")I.push(Q0(P));if(f.activeTab==="ledger"||f.ledgerEntries.length===0)I.push(hI(P));await Promise.allSettled(I),D2=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,O=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),k=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(f.authenticated&&!(n&&(O||k)))v()}catch(I){if(!n)J(I?.message||"Failed syncing data","error")}finally{T0=null}})(),T0}async function M2(){F();try{await Q("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}f.authenticated=!1,f.pinDigits="",f.pinError="",v(),J("Vault locked","info")}function B2(){if(!f.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${L.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${A(f.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${A(f.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var Au='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function P2(n){let I=Math.max(4,Math.min(8,Number(n)||0));return Array.from({length:I},(u,O)=>{let k=O<n;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${k?"var(--accent)":"var(--border-strong)"};background:${k?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function S2(n){if(!n)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${A(n)}</div>`}function hu(){let n=f.pinDigits.length,I=n>=4&&n<=8&&!f.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${B2()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${x0(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${P2(n)}
            </div>

            <div id="pin-error-slot" style="${f.pinError?"":"display:none;"}">${S2(f.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let O=f.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${O}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${O}>${Au}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${O}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${I?"":"disabled"}>
              ${f.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function y0(){if(typeof document==="undefined")return;let n=document.getElementById("pin-lock-view");if(!n){v();return}let I=f.pinDigits.length,u=I>=4&&I<=8&&!f.pinSubmitting,O=n.querySelector("#pin-dots");if(O)O.innerHTML=P2(I);let k=n.querySelector("#pin-error-slot");if(k)k.style.display=f.pinError?"":"none",k.innerHTML=S2(f.pinError);n.querySelectorAll("[data-pin-key]").forEach((z)=>{z.disabled=Boolean(f.pinSubmitting)});let V=n.querySelector("#btn-pin-submit");if(V)V.disabled=!u,V.textContent=f.pinSubmitting?"Verifying...":"Unlock Vault"}function Eu(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${x0(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function L2(){if(f.pinSubmitting)return;if(!/^\d{4,8}$/.test(f.pinDigits)){f.pinError="PIN must be 4 to 8 digits",y0();return}f.pinSubmitting=!0,f.pinError="",y0();try{await Q("/api/admin/auth/login",{pin:f.pinDigits},{skipAuthRedirect:!0}),f.authenticated=!0,f.pinDigits="",f.pinError="",f.pinSubmitting=!1,v(),await K0({quiet:!0}),v(),J("Zwush Vault unlocked","success")}catch(n){f.pinSubmitting=!1,f.pinDigits="",f.pinError=n?.message||"Invalid PIN",y0()}}function Yu(n){let I=q0(f.orders),u=f.presence?.totalOnline||0,O=f.accountsSummary?.totalTokens??0,k=h0()==="light",V=[{key:"home",label:"Home",icon:L.home},{key:"orders",label:"Orders",icon:L.orders,badge:I,badgeTone:"danger"},{key:"live",label:"Live",icon:L.live,badge:u,badgeTone:"success"},{key:"finance",label:"Finance",icon:L.finance},{key:"ledger",label:"Ledger",icon:L.ledger},{key:"store",label:"Store",icon:L.store}],z=f.activeTab==="home"?Y2(P):f.activeTab==="orders"?V2(P):f.activeTab==="live"?U2(P):f.activeTab==="finance"?rI(P):f.activeTab==="ledger"?dI(P):G2(P);if(n.innerHTML=`
      <div class="vault-shell-bg">
        ${B2()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${x0(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${Z(O)} tok &middot; ${f.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${V.map((N)=>{let Y=f.activeTab===N.key,H=N.badgeTone==="success"?"badge-success":"badge-danger";return`
                        <button type="button" data-nav="${N.key}" class="btn btn-sm btn-pill ${Y?"btn-primary":"btn-ghost"}">
                          ${N.icon}<span>${N.label}</span>
                          ${N.badge?`<span class="badge ${H}" style="padding:1px 6px;">${N.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${k?L.moon:L.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${L.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${z}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${V.map((N)=>{let Y=f.activeTab===N.key,H=N.badgeTone==="success"?"var(--success)":"var(--danger)";return`
                    <button
                      type="button"
                      data-nav="${N.key}"
                      style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border-radius:9999px;font-size:11px;font-weight:700;position:relative;${Y?"background:var(--accent-soft);color:var(--accent-text);":"color:var(--text-muted);"}"
                    >
                      ${N.icon}<span>${N.label}</span>
                      ${N.badge?`<span style="position:absolute;top:2px;right:6px;background:${H};color:#FFF;border-radius:99px;padding:0 5px;font-size:10.5px;font-weight:800;">${N.badge}</span>`:""}
                    </button>
                  `}).join("")}
        </nav>
      </div>
    `,f.activeTab==="home")n0=$2(n,P);else if(f.activeTab==="orders")n0=N2(n,P);else if(f.activeTab==="live")n0=F2(n,P);else if(f.activeTab==="finance")n0=aI(n,P);else if(f.activeTab==="ledger")n0=oI(n,P);else if(f.activeTab==="store")n0=T2(n,P)}function v(){let n=document.getElementById("app-root");if(!n)return;if(n0)n0(),n0=null;if(f.checkingAuth){n.innerHTML=Eu();return}if(!f.authenticated){n.innerHTML=hu();return}Yu(n)}var P={state:f,render:v,lockVault:M2,refreshDashboardData:K0};function U0(n,I=null){if(f.activeTab=n,I)f.selectedOrderId=I;if(Hu(n),v(),window.scrollTo({top:0,behavior:"smooth"}),f.authenticated)K0({quiet:!0})}function $u(){document.addEventListener("click",(n)=>{let I=n.target,u=I.closest("[data-pin-key]");if(u&&!f.authenticated){if(f.pinSubmitting)return;let k=u.getAttribute("data-pin-key");if(f.pinError="",k==="Clear")f.pinDigits="";else if(k==="Back")f.pinDigits=f.pinDigits.slice(0,-1);else if(/^\d$/.test(k)&&f.pinDigits.length<8)f.pinDigits+=k;y0();return}if(I.closest("#btn-pin-submit")&&!f.authenticated){L2();return}if(I.closest("#btn-push-banner-close")){f.pushBanner=null,v();return}if(I.closest("#btn-push-banner-open")){let k=f.pushBanner;if(f.pushBanner=null,k?.url){let{tab:V,orderId:z}=KI(k.url);U0(V,z||k.orderId||null)}else if(k?.orderId)U0("orders",k.orderId);else U0("orders");return}if(I.closest("#btn-theme-toggle")){xI(),v();return}if(I.closest("#btn-lock-session")){M2();return}let O=I.closest("[data-nav]");if(O&&f.authenticated){let k=O.getAttribute("data-nav");if(k)U0(k)}}),document.addEventListener("keydown",(n)=>{if(!f.checkingAuth&&!f.authenticated){if(n.ctrlKey||n.metaKey||n.altKey||f.pinSubmitting)return;if(/^\d$/.test(n.key)&&f.pinDigits.length<8)f.pinDigits+=n.key,f.pinError="",y0();else if(n.key==="Backspace")n.preventDefault(),f.pinDigits=f.pinDigits.slice(0,-1),y0();else if(n.key==="Escape")f.pinDigits="",y0();else if(n.key==="Enter"&&f.pinDigits.length>=4)n.preventDefault(),L2()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&f.authenticated&&Date.now()-D2>Nu)K0({quiet:!0})})}function yu(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_NAVIGATE"&&n.data.url){let{tab:I,orderId:u}=KI(n.data.url);U0(I,u)}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_PUSH_EVENT")if(f.pushBanner={title:I.data.title||"Zwush Vault Notification",body:I.data.body||"",url:I.data.url||"/orders",orderId:I.data.orderId||null},f.authenticated)K0({quiet:!0});else v()})}catch{}}async function Ku(){SI();let n=KI(window.location.href);if(f.activeTab=n.tab,n.orderId)f.selectedOrderId=n.orderId;BI(()=>{if(F(),f.authenticated)f.authenticated=!1,f.pinDigits="",f.pinError="Session expired or locked. Enter PIN to continue.",v()}),$u(),yu(),v();try{let I=await T("/api/admin/auth/session",{skipAuthRedirect:!0});f.authenticated=Boolean(I?.authenticated)}catch{f.authenticated=!1}finally{f.checkingAuth=!1}if(v(),f.authenticated)await K0({quiet:!0}),v();setInterval(()=>{if(document.visibilityState==="visible"&&f.authenticated)K0({quiet:!0})},zu)}if(typeof window!=="undefined"&&typeof document!=="undefined")Ku();export{hu as renderPinLockView,P2 as renderPinDotsHtml};
