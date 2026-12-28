var un=null;function Dn(u){un=typeof u==="function"?u:null}async function L0(u,n={}){let{method:i="GET",headers:I={},body:O,skipAuthRedirect:f=!1,fetcher:y=globalThis.fetch}=n,h=new Headers(I);if(!h.has("Accept"))h.set("Accept","application/json");let V=O;if(O!==void 0&&O!==null&&typeof O==="object"&&!(O instanceof FormData)&&!(O instanceof ArrayBuffer)&&!ArrayBuffer.isView(O)&&!(O instanceof Blob)){if(!h.has("Content-Type"))h.set("Content-Type","application/json");V=JSON.stringify(O)}let H=await y(u,{method:i,headers:h,body:V,credentials:"same-origin"}),d=await H.json().catch(()=>null);if(H.status===401&&!f&&un)un(d);if(!H.ok){let z=d&&typeof d.message==="string"&&d.message||`Request failed (${H.status})`,A=new Error(z);throw A.status=H.status,A.code=d&&d.code||"HTTP_ERROR",A.data=d,A}return d??{}}function q(u,n={}){return L0(u,{...n,method:"GET"})}function _(u,n,i={}){return L0(u,{...i,method:"POST",body:n})}function m(u,n,i={}){return L0(u,{...i,method:"PATCH",body:n})}function i0(u,n={}){return L0(u,{...n,method:"DELETE"})}function k(u){return String(u??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function T(u){let n=Math.round(Number(u)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function K(u){return Number(u||0).toLocaleString("id-ID")}function Q(u){if(!u)return"-";let n=new Date(u);if(Number.isNaN(n.getTime()))return String(u);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function z0(u){if(!u)return"";let n=new Date(u);if(Number.isNaN(n.getTime()))return"";let i=(I)=>String(I).padStart(2,"0");return`${n.getFullYear()}-${i(n.getMonth()+1)}-${i(n.getDate())}T${i(n.getHours())}:${i(n.getMinutes())}`}function D0(u){if(!u)return"Never";let n=new Date(u).getTime();if(Number.isNaN(n))return String(u);let i=Math.max(0,Math.floor((Date.now()-n)/1000));if(i<60)return"just now";let I=Math.floor(i/60);if(I<60)return`${I}m ago`;let O=Math.floor(I/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}var p={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function o0(u=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${u}" height="${u}" style="width:${u}px;height:${u}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var Ru={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function I0(u){let n=String(u||"").toUpperCase(),i=Ru[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${i.cls}">${k(i.label)}</span>`}function J(u,n,i,I,O=null){let f=typeof u==="object"&&u!==null?u:{id:u,options:n||[],value:i,action:I,openSelectId:O},{id:y,options:h=[],value:V,action:$="",placeholder:H="Select...",openSelectId:d=null}=f,z=h.find((N)=>String(N.value)===String(V))||h[0]||null,A=d===y;return`
      <div class="zw-select" data-zw-select="${k(y)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${k(y)}" aria-haspopup="listbox" aria-expanded="${A?"true":"false"}">
          <span class="truncate" data-zw-label>${k(z?z.label:H)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${A?"is-open":""} zwush-popover">
          ${h.map((N)=>{let x=String(N.value)===String(V);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${x?"true":"false"}"
                      class="zw-option ${x?"is-selected":""}"
                      data-zw-action="${k($)}"
                      data-zw-val="${k(N.value)}"
                    >
                      <span class="truncate">${k(N.label)}</span>
                      ${x?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function U(u,n,i=""){let I=typeof u==="object"&&u!==null?u:{id:u,checked:n,label:i},{id:O="",checked:f=!1,label:y="",action:h="",disabled:V=!1,extraAttr:$=""}=I,H=Boolean(f);return`
      <button
        type="button"
        ${O?`id="${k(O)}"`:""}
        role="switch"
        aria-checked="${H?"true":"false"}"
        aria-label="${k(y)}"
        class="zw-switch"
        ${h?`data-zw-switch="${k(h)}"`:""}
        ${V?"disabled":""}
        ${$}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function L(u,n,i){let I=Array.isArray(u)?{options:u,value:n,action:i}:u||{},{options:O=[],value:f,action:y="pill",size:h="sm",className:V=""}=I,$=h==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${k(V)}" role="group">
        ${O.map((H)=>{let d=String(H.value)===String(f);return`
                  <button
                    type="button"
                    aria-pressed="${d?"true":"false"}"
                    class="btn ${$} btn-pill ${d?"btn-primary":"btn-secondary"}"
                    data-pill-action="${k(y)}"
                    data-pill-val="${k(H.value)}"
                  >
                    ${k(H.label)}
                  </button>
                `}).join("")}
      </div>
    `}function S(u,n,i){if(!u)return;let I=`[data-pill-action="${n}"]`;u.querySelectorAll(I).forEach((O)=>{O.addEventListener("click",()=>{let f=O.getAttribute("data-pill-val");if(u.querySelectorAll(I).forEach((y)=>{let h=y===O;y.classList.toggle("btn-primary",h),y.classList.toggle("btn-secondary",!h),y.setAttribute("aria-pressed",h?"true":"false")}),typeof i==="function")i(f,O)})})}function o(u,n){if(!u)return()=>{};let i=(O=null)=>{u.querySelectorAll("[data-zw-select]").forEach((f)=>{if(O&&f.getAttribute("data-zw-select")===O)return;f.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),f.querySelector(".zw-popover")?.classList.remove("is-open")})},I=(O)=>{let f=O.target.closest("[data-zw-trigger]");if(f&&u.contains(f)){O.stopPropagation();let h=f.getAttribute("data-zw-trigger"),$=f.closest("[data-zw-select]")?.querySelector(".zw-popover"),H=!$?.classList.contains("is-open");i(H?h:null),f.setAttribute("aria-expanded",H?"true":"false"),$?.classList.toggle("is-open",H);return}let y=O.target.closest("[data-zw-action]");if(y&&u.contains(y)){let h=y.getAttribute("data-zw-action"),V=y.getAttribute("data-zw-val"),$=y.closest("[data-zw-select]");if($){let H=$.querySelector("[data-zw-label]"),d=y.querySelector("span")?.textContent||V;if(H)H.textContent=d;$.querySelectorAll(".zw-option").forEach((z)=>{let A=z===y;z.classList.toggle("is-selected",A),z.setAttribute("aria-selected",A?"true":"false")}),$.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),$.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n(h,V,y);return}if(!O.target.closest("[data-zw-select]"))i()};return document.addEventListener("click",I),()=>document.removeEventListener("click",I)}var v0=null;function j(){if(typeof document==="undefined")return;if(v0)v0(),v0=null;let u=document.getElementById("modal-root");if(u)u.classList.remove("is-open"),u.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function v(u,n){if(typeof document==="undefined")return;j();let i=document.getElementById("modal-root");if(!i)return;i.innerHTML=`<div class="modal-panel">${u}</div>`,i.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let I=i.querySelector(".modal-panel"),O=(h)=>{if(h.target===i)j()},f=(h)=>{if(h.key==="Escape")j()};i.addEventListener("click",O),document.addEventListener("keydown",f),i.querySelectorAll("[data-modal-close]").forEach((h)=>{h.addEventListener("click",()=>j())});let y=typeof n==="function"?n(I,j):null;v0=()=>{if(i.removeEventListener("click",O),document.removeEventListener("keydown",f),typeof y==="function")y()}}function M({title:u,message:n,confirmLabel:i="Confirm",confirmTone:I="btn-primary",noteLabel:O="",notePlaceholder:f="",noteRequired:y=!1,defaultNote:h="",showSilentToggle:V=!1,defaultSilent:$=!1,onConfirm:H}){let d=Boolean($),z=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${k(u)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${k(n)}</p>`:""}
        ${O?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${k(O)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${k(h)}" placeholder="${k(f)}" ${y?"required":""} />
                   </label>`:""}
        ${V?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${U({id:"zw-confirm-silent",checked:d,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${k(I)}">${k(i)}</button>
        </div>
      </form>
    `;v(z,(A)=>{let N=A.querySelector("#zw-confirm-silent");if(N)N.addEventListener("click",()=>{d=!d,N.setAttribute("aria-checked",d?"true":"false")});let x=A.querySelector("#zw-confirm-form"),Y=A.querySelector("#zw-confirm-submit");x?.addEventListener("submit",async(g)=>{g.preventDefault();let W=A.querySelector("#zw-confirm-note"),s=W?W.value.trim():"";Y.disabled=!0;try{await H({note:s,silent:d}),j()}catch(F){E(F?.message||"Action failed","error"),Y.disabled=!1}})})}function E(u,n="info"){if(typeof document==="undefined")return;let i=document.getElementById("toast-root");if(!i)return;let I=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",O=document.createElement("div");O.className="surface",O.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",O.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${I};flex-shrink:0;"></span><span>${k(u)}</span>`,i.appendChild(O),setTimeout(()=>{O.style.opacity="0",setTimeout(()=>O.remove(),200)},3200)}var lu={dark:"#111318",light:"#F5F6F8"};function V0(){if(typeof window==="undefined")return"dark";try{let u=window.localStorage?.getItem("zwush_admin_theme");if(u==="light"||u==="dark")return u}catch{}return"dark"}function on(u){let n=u==="light"?"light":"dark";if(typeof document!=="undefined"){let i=document.documentElement;i.setAttribute("data-theme",n),i.style.colorScheme=n;let I=document.querySelector('meta[name="theme-color"]');if(I)I.setAttribute("content",lu[n])}return n}function In(u){let n=on(u);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function Mn(){return on(V0())}function wn(){let u=V0()==="light"?"dark":"light";return In(u)}var On=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var r=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),tu=Date.parse("2026-11-13T00:00:00+07:00"),au=Date.parse("2026-12-12T00:00:00+07:00"),B=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),f0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),M0=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),Sn=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function l(u){if(u===null||u===void 0||u==="")return Number.NaN;if(u instanceof Date)return u.getTime();if(typeof u==="number"){if(!Number.isFinite(u))return Number.NaN;return u<100000000000?u*1000:u}let n=String(u).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let i=Number(n);return Number.isFinite(i)?i<100000000000?i*1000:i:Number.NaN}return Date.parse(n)}function N0(u){let n=new Date(u+25200000),i=n.getUTCFullYear(),I=String(n.getUTCMonth()+1).padStart(2,"0"),O=String(n.getUTCDate()).padStart(2,"0"),f=String(n.getUTCHours()).padStart(2,"0");return{year:i,month:I,day:O,hour:f,ym:`${i}-${I}`,ymd:`${i}-${I}-${O}`}}function b(u,n){if(!n||n<=0)return 0;return Math.round(u/n*1000)/10}function n0(u){if(!u||typeof u!=="object")return!0;let n=Number(u.tokenRateIdr)||0,i=Number(u.brlRateIdr)||0;if(n<=0)return!0;let I=Math.abs(n-1773.05)<0.05,O=i<=0||Math.abs(i-3120)<0.05;return I&&O}function fn(u){if(!u||n0(u))return{...r,tryRateIdr:u?.tryRateIdr!==void 0&&u?.tryRateIdr!==null?Number(u.tryRateIdr):r.tryRateIdr};return{brlRateIdr:Number(u.brlRateIdr)||r.brlRateIdr,tryRateIdr:u.tryRateIdr!==void 0&&u.tryRateIdr!==null?Number(u.tryRateIdr):r.tryRateIdr,minecoinRateIdr:Number(u.minecoinRateIdr)||r.minecoinRateIdr,tokenRateIdr:Number(u.tokenRateIdr)||r.tokenRateIdr}}function C0(u=[],n=null){let i=fn(n),I=Array.isArray(u)?u:[];if(I.length===0)return{...i,basis:"latest_default"};let O=I.map((d)=>({...d,_ts:l(d?.occurredAt)})).filter((d)=>Number.isFinite(d._ts)).sort((d,z)=>z._ts-d._ts),f=O.find((d)=>d.type==="FX_DEPOSIT"&&String(d.fxCurrency||"").toUpperCase()==="BRL"&&Number(d.fxIn)>0&&(Number(d.cashOut)>0||Number(d.capitalCostIdr)>0)),y=f?Math.round((Number(f.cashOut)||Number(f.capitalCostIdr))/Number(f.fxIn)*100)/100:i.brlRateIdr,h=O.find((d)=>d.type==="MINECOIN_BUY"&&Number(d.minecoinsIn)>0),V=i.minecoinRateIdr;if(h){let z=O.filter((x)=>x.type==="MINECOIN_BUY"&&Number(x.minecoinsIn)>0&&h._ts-x._ts<=86400000&&h._ts-x._ts>=0),A=0,N=0;for(let x of z){let g=String(x.fxCurrency||"").toUpperCase()==="BRL"&&Number(x.fxOut)>0?Number(x.fxOut)*y:Number(x.cashOut)>0?Number(x.cashOut):Number(x.capitalCostIdr)||0;if(g>0)A+=g,N+=Number(x.minecoinsIn)}if(N>0&&A>0)V=Math.round(A/N*100)/100}let $=O.find((d)=>d.type==="TOKEN_CONVERT"&&Number(d.tokensIn)>0&&Number(d.minecoinsOut)>0),H=$?Math.round(Number($.minecoinsOut)*V/Number($.tokensIn)*100)/100:Math.round(5990*V/50*100)/100;return{brlRateIdr:y,tryRateIdr:i.tryRateIdr,minecoinRateIdr:V,tokenRateIdr:H,basis:f||h||$?"latest_restock":"latest_default"}}function yn(u){if(!u)return B.ERA3;let n=String(u.id||"").trim();if(u.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(On,n))return B.ERA1;let i=l(u.createdAt);if(!Number.isFinite(i))return B.ERA3;if(i<tu)return B.ERA1;if(i<au)return B.ERA2;return B.ERA3}function O0(u,n=null){let i=yn(u),I=String(u?.id||"").trim(),O=Math.max(0,Number(u?.tokenCost)||0),f=Math.max(0,Math.round(Number(u?.totalNominal)||0)),y=0,h="era3_brazil",V="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(On,I))y=On[I],h="excel",V="Excel exact";else if(i.id==="ERA1")y=Math.round(O*1773.05),h="era1_turkey",V="Era 1 TRY rate";else if(i.id==="ERA2")y=Math.round(O*5950),h="era2_bundle",V="Rp 5.950/tok";else{let d=Number(n),z=Number.isFinite(d)&&d>0&&Math.abs(d-1773.05)>=0.05;y=Math.round(O*(z?d:4410.67)),h=z?"live_ledger":"era3_brazil",V=z?"Live ledger":"Rp 4.411/tok"}let $=f-y,H=b($,f);return{era:i,tokens:O,revenueIdr:f,cogsIdr:y,profitIdr:$,marginPercent:H,source:h,sourceLabel:V}}function eu(u=[],n=null){let i={ERA1:{...B.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...B.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...B.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let V of Array.isArray(u)?u:[]){if(V?.status!=="SUCCESS")continue;let $=O0(V,n),H=i[$.era.id];if(!H)continue;H.salesCount+=1,H.tokensSold+=$.tokens,H.grossRevenue+=$.revenueIdr,H.capitalCost+=$.cogsIdr,H.grossProfit+=$.profitIdr}let I=[i.ERA1,i.ERA2,i.ERA3].map((V)=>({...V,marginPercent:b(V.grossProfit,V.grossRevenue)})),O=(V)=>{let $=V.reduce((H,d)=>({salesCount:H.salesCount+d.salesCount,tokensSold:H.tokensSold+d.tokensSold,grossRevenue:H.grossRevenue+d.grossRevenue,capitalCost:H.capitalCost+d.capitalCost,grossProfit:H.grossProfit+d.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...$,marginPercent:b($.grossProfit,$.grossRevenue)}},f=O([I[2]]),y=O([I[0],I[1]]),h=O(I);return{eras:I,activeTotal:f,archiveTotal:y,allTime:h}}function ni(u,n,i){let I=N0(i);if(n==="all")return u;if(n==="year")return u.filter((O)=>{let f=l(O.createdAt);return Number.isFinite(f)&&N0(f).year===I.year});if(n==="month")return u.filter((O)=>{let f=l(O.createdAt);return Number.isFinite(f)&&N0(f).ym===I.ym});if(n==="week"){let O=Date.parse(`${I.ymd}T00:00:00+07:00`)-518400000;return u.filter((f)=>{let y=l(f.createdAt);return Number.isFinite(y)&&y>=O})}if(n==="day")return u.filter((O)=>{let f=l(O.createdAt);return Number.isFinite(f)&&N0(f).ymd===I.ymd});return u}function ui(u,n,i=!1){let I=N0(n),O=i?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(u==="day")return`Today (${I.ymd})`;if(u==="week")return"Last 7 Days";if(u==="month")return`Month (${I.ym})`;if(u==="year")return`Year (${I.year}) · ${O}`;return O}function w0(u,n=[],i=[]){let I=Array.isArray(u?.accountWallets)?u.accountWallets:[],O=I.length>0?I.filter((N)=>N.status!=="RETIRED"&&N.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((N)=>N.status!=="RETIRED"&&N.status!=="BANNED"),f=Array.isArray(i)&&i.length>0?C0(i,u?.weightedRates):fn(u?.weightedRates),y=u?.assetValuation,h=y&&Number.isFinite(Number(y.brlCount))?Math.round(Number(y.brlCount)*100)/100:Math.round(O.reduce((N,x)=>N+(Number(x.brl)||0),0)*100)/100,V=y&&Number.isFinite(Number(y.minecoinsCount))?Math.round(Number(y.minecoinsCount)):Math.round(O.reduce((N,x)=>N+(Number(x.minecoins)||0),0)),$=y&&Number.isFinite(Number(y.tokensCount))?Math.round(Number(y.tokensCount)):Math.round(O.reduce((N,x)=>N+(Number(x.tokens??x.tokenBalance)||0),0)),H=Math.round(O.reduce((N,x)=>N+(Number(x.costumeTokens)||0),0)),d=Math.round(h*f.brlRateIdr),z=Math.round(V*f.minecoinRateIdr),A=Math.round($*f.tokenRateIdr);return{activeAccountsCount:O.length,totalBrl:h,brlIdr:d,totalMinecoins:V,minecoinsIdr:z,totalTokens:$,tokensIdr:A,totalCostumeTokens:H,totalValueIdr:d+z+A,rates:f}}function Pn(u=[]){let n=(Array.isArray(u)?u:[]).filter((f)=>f?.status==="SUCCESS"&&yn(f).id==="ERA2").sort((f,y)=>(l(y.createdAt)||0)-(l(f.createdAt)||0)),i=n.reduce((f,y)=>f+Math.max(0,Number(y.tokenCost)||0),0),I=Math.ceil(i/20),O=n.map((f)=>{let y=Math.max(0,Number(f.tokenCost)||0),h=Math.round(y*5950);return{id:`win-${f.id}`,occurredAt:f.createdAt,type:"HIVE_SALE",description:`${f.itemName||"Hive Gift"} (${y} tok · COGS Rp ${h.toLocaleString("id-ID")})`,orderId:f.id,recipient:f.gamertag||null,accountName:f.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(f.totalNominal)||0)),cashOut:h,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:y}});if(I>0)O.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${I} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${I} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:I*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:I*2740,minecoinsOut:I*2635,tokensIn:I*20,tokensOut:0});return O}function Bn(u,n=[],i="all",I={}){let O=typeof I==="number"?{nowMs:I,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:I?.nowMs??Date.now(),brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:Array.isArray(I?.ledgerEntries)?I.ledgerEntries:[]},{nowMs:f,brazilEraOnly:y,ledgerEntries:h}=O,V=(Array.isArray(n)?n:[]).filter((X)=>X?.status==="SUCCESS");if(V.length===0)return u;let $=u&&typeof u==="object"?u:{},H=h.length>0?C0(h,$.weightedRates):fn($.weightedRates),d=h.length>0||!n0($.weightedRates)?H.tokenRateIdr:null,z=eu(V,d),A=Array.isArray($.categories)?$.categories.find((X)=>X.code==="HIVE"):null,N=Number(A?.salesCount)||0;if(!y&&N>V.length&&Number($.performance?.capitalCost)>0)return{...$,weightedRates:H,eraBreakdown:z,brazilEraOnly:y,eraReconciled:!0};let Y=y?V.filter((X)=>yn(X).id==="ERA3"):V,g=ni(Y,i,f),W=0,s=0,F=0,D=new Map;for(let X of g){let w=O0(X,d);W+=w.revenueIdr,s+=w.cogsIdr,F+=1;let k0=l(X.createdAt);if(!Number.isFinite(k0))continue;let $0=N0(k0),e=i==="day"?`${$0.hour}:00`:i==="week"||i==="month"?$0.ymd.slice(5):$0.ym,F0=D.get(e)||{label:e,revenue:0,netProfit:0,sales:0};F0.revenue+=w.revenueIdr,F0.netProfit+=w.profitIdr,F0.sales+=1,D.set(e,F0)}let Y0=(Array.isArray($.categories)?$.categories:[]).find((X)=>X.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},R0=Number(Y0.grossRevenue)||0,Wn=Number(Y0.capitalCost)||0,_n=Number(Y0.salesCount)||0,l0=Number($.performance?.opCost??$.opExpenses?.totalIdr)||0,t0=i==="all",U0=W+(t0?R0:0),Jn=s+(t0?Wn:0),a0=F+(t0?_n:0),sn=U0-Jn,qn=sn-l0,Su=a0>0?Math.round(U0/a0):0,jn=new Map;for(let X of Array.isArray($.monthlyMatrix)?$.monthlyMatrix:[])if(X?.month)jn.set(X.month,Number(X.opCost)||0);let e0=new Map;for(let X of Y){let w=l(X.createdAt);if(!Number.isFinite(w))continue;let k0=N0(w).ym,$0=O0(X,d),e=e0.get(k0)||{month:k0,grossRevenue:0,capitalCost:0,opCost:jn.get(k0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};e.grossRevenue+=$0.revenueIdr,e.capitalCost+=$0.cogsIdr,e.grossProfit+=$0.profitIdr,e.sales+=1,e0.set(k0,e)}let Pu=Array.from(e0.values()).sort((X,w)=>w.month.localeCompare(X.month)).map((X)=>{let w=X.grossProfit-X.opCost;return{...X,netProfit:w,marginPercent:b(w,X.grossRevenue)}}),Xn=Array.from(D.values()).sort((X,w)=>X.label.localeCompare(w.label)),s0=y?z.activeTotal:z.allTime,c0=s0.grossRevenue,pn=s0.capitalCost,Zn=s0.grossProfit,g0=c0+R0,Bu=pn+Wn,Gn=s0.salesCount+_n,Qn=g0-Bu,mu=Number($.opExpenses?.totalIdr??l0)||0,bu=Qn-mu,ru=[{code:"HIVE",label:"Hive Gifting",salesCount:s0.salesCount,grossRevenue:c0,capitalCost:pn,grossProfit:Zn,marginPercent:b(Zn,c0),revenueSharePercent:b(c0,g0)},{...Y0,revenueSharePercent:b(R0,g0)}],R=$.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},Un=R.tokensIdr>0&&!n0($.weightedRates)?R.tokensIdr:Math.round((Number(R.tokensCount)||0)*H.tokenRateIdr),cn=R.minecoinsIdr>0&&!n0($.weightedRates)?R.minecoinsIdr:Math.round((Number(R.minecoinsCount)||0)*H.minecoinRateIdr),Fn=R.brlIdr>0&&!n0($.weightedRates)?R.brlIdr:Math.round((Number(R.brlCount)||0)*H.brlRateIdr),Ln={...R,tokensIdr:Un,minecoinsIdr:cn,brlIdr:Fn,totalIdr:Un+cn+Fn},vn=Number($.bankBalance)||0,nn=vn+Ln.totalIdr;return{...$,weightedRates:H,assetValuation:Ln,netWorth:nn,performance:{range:i,label:ui(i,f,y),grossRevenue:U0,capitalCost:Jn,opCost:l0,grossProfit:sn,netProfit:qn,marginPercent:b(qn,U0),salesCount:a0,aov:Su},chartBuckets:Xn.length>0?Xn:$.chartBuckets||[],monthlyMatrix:Pu,categories:ru,ratios:{...$.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:Gn>0?Math.round(g0/Gn):0,grossMargin:b(Qn,g0),netMargin:b(bu,g0),cashLiquidityRatio:nn>0?b(vn,nn):$.ratios?.cashLiquidityRatio||0},eraBreakdown:z,brazilEraOnly:y,eraReconciled:!0}}var hn=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var Nn=new Set(["HIVE_SALE","REFUND_REVERSAL"]),rn=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],zn=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],Rn=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],ii={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},A0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],An=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function Ii(u={},n={},i=""){let I=[],O=String(i||"").trim();for(let f of An){let y=n[f.key];if(y===""||y===null||y===void 0)continue;let h=Math.round(Number(u?.[f.key])||0),V=Math.max(0,Math.round(Number(y)||0)),$=V-h;if($===0)continue;I.push({type:"BANK_ADJUSTMENT",description:O?`${O} (${f.label})`:`Balance Sync: ${f.label} -> ${T(V)}`,accountName:null,paymentChannel:f.key,cashIn:$>0?$:0,cashOut:$<0?Math.abs($):0})}return I}function Oi(u,n="QRIS",i="BANK",I=""){let O=Math.round(Number(u)||0);if(O<=0)throw new Error("Transfer amount must be greater than Rp 0");let f=String(n||"QRIS").toUpperCase(),y=String(i||"BANK").toUpperCase();if(f===y)throw new Error("Source and destination channels must be different");let h=($)=>An.find((H)=>H.key===$)?.label||$,V=String(I||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${V} Out (${h(f)} -> ${h(y)})`,accountName:null,paymentChannel:f,cashIn:0,cashOut:O},{type:"BANK_ADJUSTMENT",description:`${V} In (${h(f)} -> ${h(y)})`,accountName:null,paymentChannel:y,cashIn:O,cashOut:0}]}var fi=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],yi=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],hi={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function Z(u){let n=Math.round(Number(u)||0);return n>0?n:0}function P0(u){let n=Number(u)||0;return n>0?Math.round(n*100)/100:0}function kn(u,n){if(!u)return"-";return`${u>0?"+":"-"}${n(Math.abs(u))}`}function K0(u){if(!u)return"COIN_SALE";if(rn.some((n)=>n.id===u))return u;return ii[String(u).toLowerCase()]||"COIN_SALE"}function Vn(u){let n=K0(u);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function mn(u,n){let i=K0(u);if(i==="OP_COST"||i==="PRIVE"||i==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function B0(u=[],n=[],i="filter"){let I=new Map;for(let y of[...u,...n]){let h=String(y?.gamertag||"").trim();if(!h||I.has(h.toLowerCase()))continue;I.set(h.toLowerCase(),{gamertag:h,status:String(y?.status||"ACTIVE").toUpperCase()})}let O=Array.from(I.values()).sort((y,h)=>{let V=y.status==="RETIRED"||y.status==="BANNED"?1:0,$=h.status==="RETIRED"||h.status==="BANNED"?1:0;if(V!==$)return V-$;return y.gamertag.localeCompare(h.gamertag)}),f=i==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let y of O){let h=y.status==="RETIRED"||y.status==="BANNED";f.push({value:y.gamertag,label:i==="filter"?`Account: ${y.gamertag}${h?` (${y.status})`:""}`:`${y.gamertag}${h?` (${y.status})`:""}`})}return f}function ln(u){let n=String(u||"").trim();if(!n)return;let i=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))i=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))i=n.replace(/\s+/,"T");let I=new Date(i);if(Number.isNaN(I.getTime()))throw new Error("Invalid date/time selected");return I.toISOString()}function dn(u){let n=String(u||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function ki(u,n={}){let i=K0(u),I=ln(n.backdate),O=dn(n.accountName),f=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,y=I?{occurredAt:I}:{};switch(i){case"COIN_SALE":{let h=String(n.itemName||"").trim()||"Minecoins",V=String(n.buyer||"").trim()||null,$=String(n.recipient||"").trim()||V,H=Z(n.cashIn),d=Z(n.cashOut),z=Z(n.minecoinsIn),A=Z(n.minecoinsOut),N=Z(n.capitalCostIdr),x=String(n.description||"").trim()||`${h}${V?` -> ${V}`:""}`;return{...y,type:"COIN_SALE",description:x,buyer:V,recipient:$,itemName:h,accountName:O,paymentChannel:f||"QRIS",cashIn:H,cashOut:d,minecoinsIn:z,minecoinsOut:A,...d===0&&N>0?{capitalCostIdr:N}:{}}}case"FX_DEPOSIT":{let h=P0(n.fxIn),V=Z(n.cashOut),$=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${h})`;return{...y,type:"FX_DEPOSIT",description:$,accountName:O,paymentChannel:f||"BANK",fxCurrency:"BRL",fxIn:h,cashOut:V}}case"MINECOIN_BUY":{let h=Z(n.minecoinsIn),V=P0(n.fxOut),$=Z(n.cashOut),H=String(n.description||"").trim()||`Buy ${K(h)} Minecoins`;return{...y,type:"MINECOIN_BUY",description:H,accountName:O,minecoinsIn:h,cashOut:$,fxCurrency:V>0?"BRL":null,fxOut:V}}case"TOKEN_CONVERT":{let h=Z(n.tokensIn),V=Z(n.minecoinsOut),$=String(n.description||"").trim()||`${h} gift tokens`;return{...y,type:"TOKEN_CONVERT",description:$,accountName:O,tokensIn:h,minecoinsOut:V}}case"GIVEAWAY":{let h=Z(n.tokensOut),V=Z(n.cashOut),$=Z(n.capitalCostIdr),H=String(n.recipient||"").trim()||null,d=String(n.description||"").trim()||"Giveaway / Promo";return{...y,type:"GIVEAWAY",description:d,accountName:O,recipient:H,tokensOut:h,cashOut:V,...$>0?{capitalCostIdr:$}:{}}}case"OP_COST":{let h=Z(n.cashOut),V=Z(n.minecoinsOut),$=String(n.description||"").trim()||"OP Cost";return{...y,type:"OP_COST",description:$,accountName:O,paymentChannel:f,cashOut:h,minecoinsOut:V}}case"PRIVE":{let h=Z(n.cashOut),V=String(n.description||"").trim()||"Prive Withdrawal";return{...y,type:"PRIVE",description:V,accountName:O,paymentChannel:f||"BANK",cashOut:h}}case"BANK_ADJUST":{let h=n.adjustKind||"CASHBACK_INTEREST",V=Z(n.amount),$=h==="BANK_OUT",H=h==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":h==="BANK_IN"||h==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",d=H==="CAPITAL_INJECTION"?"Capital Injection":H==="BANK_ADJUSTMENT"?$?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...y,type:H,description:String(n.description||"").trim()||d,accountName:O,paymentChannel:f||"BANK",cashIn:$?0:V,cashOut:$?V:0}}case"TOKEN_WRITE_OFF":{let h=Z(n.tokensOut),V=Z(n.capitalCostIdr),$=String(n.description||"").trim()||"Token Write-Off";return{...y,type:"TOKEN_WRITE_OFF",description:$,accountName:O,tokensOut:h,...V>0?{capitalCostIdr:V}:{}}}}}function $n(u,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${u.map((i)=>`<button type="button" data-${n}="${k(i.id)}" class="btn btn-sm btn-secondary btn-pill mono">${k(i.label)}</button>`).join("")}
      </div>
    `}function $i(u){let n=K0(u.mode),i=B0(u.accounts||[],u.wallets||[],"picker"),I=u.accountName||i.find((h)=>h.value!=="__NONE__")?.value||"__NONE__",O=u.paymentChannel||Vn(n),f=Number(u.rates?.tokenRateIdr)||r.tokenRateIdr,y="";if(n==="COIN_SALE")y=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${$n(zn,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${k(u.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${k(u.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${k(u.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${k(u.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${k(u.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${k(u.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${k(u.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${J({id:"ql-channel",options:A0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${J({id:"ql-account",options:i,value:I,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="FX_DEPOSIT")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${k(u.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${k(u.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${k(u.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${J({id:"ql-account",options:i,value:I,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${J({id:"ql-channel",options:A0,value:O,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(n==="MINECOIN_BUY")y=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${$n(zn,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${k(u.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${k(u.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${k(u.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${k(u.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${J({id:"ql-account",options:i,value:I,action:"ql-set-account"})}
          </div>
        `;else if(n==="TOKEN_CONVERT")y=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${$n(Rn,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${k(u.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${k(u.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${k(u.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${J({id:"ql-account",options:i,value:I,action:"ql-set-account"})}
          </div>
        `;else if(n==="GIVEAWAY")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${k(u.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${k(u.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${k(u.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${k(u.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${J({id:"ql-account",options:i,value:I,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${k(K(Math.round(f)))} / tok).
          </div>
        `;else if(n==="OP_COST")y=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${k(u.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${k(u.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${k(u.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${J({id:"ql-channel",options:A0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${J({id:"ql-account",options:i,value:u.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="PRIVE")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${k(u.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${k(u.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${J({id:"ql-channel",options:A0,value:O,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let h=u.adjustKind||"CASHBACK_INTEREST";y=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${L({options:fi,value:h,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${k(u.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${k(u.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${J({id:"ql-channel",options:A0,value:O,action:"ql-set-channel"})}
          </div>
        `}else if(n==="TOKEN_WRITE_OFF")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${k(u.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${k(u.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${J({id:"ql-account",options:i,value:I,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${k(u.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${rn.map((h)=>`<button type="button" data-ql-mode="${k(h.id)}" class="btn btn-sm btn-pill ${n===h.id?"btn-primary":"btn-secondary"}">${k(h.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${y}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${k(u.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function zi(u,n,i){let I=(O,f)=>{let y=u.querySelector(O);if(y)y.value=String(f)};if(n==="COIN_SALE")if(I("#ql-item",i.itemName),I("#ql-cash-out",i.idrCost),i.fxOut>0)I("#ql-mc-in",0),I("#ql-mc-out",i.minecoins);else I("#ql-mc-in",i.minecoins),I("#ql-mc-out",i.minecoins),I("#ql-cap-cost","");else if(n==="MINECOIN_BUY")I("#ql-mc-in",i.minecoins),I("#ql-cash-out",i.idrCost),I("#ql-fx-out",i.fxOut),I("#ql-desc",i.fxOut>0?`Buy ${K(i.minecoins)} Minecoins (BRL)`:`Buy ${K(i.minecoins)} Minecoins`)}function Vi(u,n){let i=(I,O)=>{let f=u.querySelector(I);if(f)f.value=String(O)};i("#ql-tok-in",n.tokens),i("#ql-mc-out",n.minecoinsOut),i("#ql-desc",n.description)}function T0(u,n="COIN_SALE"){let{state:i}=u,I=K0(n),f=B0(i.accounts||[],i.financeSummary?.accountWallets||[],"picker").find((V)=>V.value!=="__NONE__")?.value||"__NONE__",y={mode:I,accounts:i.accounts||[],wallets:i.financeSummary?.accountWallets||[],accountName:mn(I,f),paymentChannel:Vn(I),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:i.ledgerRates||i.financeSummary?.weightedRates||null},h=()=>{let V=$i(y);v(V,($)=>{let H=o($,(A,N)=>{if(A==="ql-set-account")y.accountName=N;if(A==="ql-set-channel")y.paymentChannel=N});S($,"ql-adjust-kind",(A)=>{y.adjustKind=A;let N=$.querySelector("#ql-desc");if(N){let x={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};N.value=x[A]||N.value}}),$.querySelector("#ql-set-now")?.addEventListener("click",()=>{let A=z0(new Date().toISOString()),N=$.querySelector("#ql-backdate");if(N)N.value=A;y.backdate=A}),$.querySelectorAll("[data-ql-mode]").forEach((A)=>{A.addEventListener("click",()=>{y.mode=K0(A.getAttribute("data-ql-mode")),y.backdate=$.querySelector("#ql-backdate")?.value||"",y.paymentChannel=Vn(y.mode),y.accountName=mn(y.mode,f),h()})}),$.querySelectorAll("[data-mc-preset]").forEach((A)=>{A.addEventListener("click",()=>{let N=zn.find((x)=>x.id===A.getAttribute("data-mc-preset"));if(!N)return;if(zi($,y.mode,N),y.mode==="COIN_SALE"&&N.fxOut>0){let x=Number(y.rates?.minecoinRateIdr)||r.minecoinRateIdr,Y=$.querySelector("#ql-cap-cost");if(Y)Y.value=String(Math.round(N.minecoins*x))}E(`Applied ${N.label}`,"info")})}),$.querySelectorAll("[data-tok-preset]").forEach((A)=>{A.addEventListener("click",()=>{let N=Rn.find((x)=>x.id===A.getAttribute("data-tok-preset"));if(!N)return;Vi($,N),E(`Applied ${N.label}`,"info")})});let d=$.querySelector("#ql-form"),z=$.querySelector("#ql-submit");return d?.addEventListener("submit",async(A)=>{A.preventDefault();let N=(Y)=>$.querySelector(Y)?.value??"",x;try{x=ki(y.mode,{accountName:y.accountName,paymentChannel:y.paymentChannel,adjustKind:y.adjustKind,backdate:N("#ql-backdate"),buyer:N("#ql-buyer"),itemName:N("#ql-item"),description:N("#ql-desc"),recipient:N("#ql-recipient"),cashIn:N("#ql-cash-in"),cashOut:N("#ql-cash-out"),fxIn:N("#ql-fx-in"),fxOut:N("#ql-fx-out"),minecoinsIn:N("#ql-mc-in"),minecoinsOut:N("#ql-mc-out"),tokensIn:N("#ql-tok-in"),tokensOut:N("#ql-tok-out"),capitalCostIdr:N("#ql-cap-cost"),amount:N("#ql-amount")})}catch(Y){E(Y?.message||"Invalid input","error");return}if(x.type==="GIVEAWAY"&&x.tokensOut<=0&&x.cashOut<=0){E("Enter tokens out or cash out for giveaway","error");return}if(x.type==="OP_COST"&&x.cashOut<=0&&x.minecoinsOut<=0){E("Enter cash out or minecoins out for OP cost","error");return}z.disabled=!0;try{let Y=await _("/api/admin/ledger",x);j();let g=Y?.entry?.orderId||Y?.entry?.type||"Entry";if(E(`Saved ${g}`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0})}catch(Y){E(Y?.message||"Failed saving ledger entry","error"),z.disabled=!1}}),H})};h()}var Ni=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Ai=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],di=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function S0(u){let n=String(u??"").trim();if(!n||n==="__NONE__")return null;return n}function Hi(u={}){let n=String(u.description??"").trim();if(!n)throw new Error("Description is required");let i=ln(u.occurredAt),I=String(u.type??"").trim().toUpperCase(),O=String(u.paymentChannel??"").trim().toUpperCase(),f=String(u.fxCurrency??"").trim().toUpperCase();return{...i?{occurredAt:i}:{},...I?{type:I}:{},description:n,orderId:S0(u.orderId),accountName:dn(u.accountName),paymentChannel:!O||O==="__NONE__"?null:O,cashIn:Z(u.cashIn),cashOut:Z(u.cashOut),fxCurrency:!f||f==="__NONE__"?null:f,fxIn:P0(u.fxIn),fxOut:P0(u.fxOut),minecoinsIn:Z(u.minecoinsIn),minecoinsOut:Z(u.minecoinsOut),tokensIn:Z(u.tokensIn),tokensOut:Z(u.tokensOut),capitalCostIdr:Z(u.capitalCostIdr),buyer:S0(u.buyer),recipient:S0(u.recipient),itemName:S0(u.itemName)}}function xi(u={}){let n=B0(u.accounts||[],u.wallets||[],"picker"),i=dn(u.accountName);if(i&&!n.some((V)=>V.value===i))n.push({value:i,label:i});let I=i||"__NONE__",O=u.paymentChannel?String(u.paymentChannel).toUpperCase():"__NONE__",f=u.fxCurrency?String(u.fxCurrency).toUpperCase():"__NONE__",y=u.occurredAtLocal!==void 0?u.occurredAtLocal:z0(u.occurredAt),h=Nn.has(u.type)&&Boolean(u.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${k(u.orderId||u.id||"")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${h?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`:""}

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${J({id:"el-type",options:Ni,value:u.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${k(y)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${k(u.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${k(u.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${k(u.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${J({id:"el-fx-currency",options:di,value:f,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${k(u.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${k(u.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${k(u.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${k(u.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${k(u.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${k(u.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${k(u.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${J({id:"el-account",options:n,value:I,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${J({id:"el-channel",options:Ai,value:O,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${k(u.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${k(u.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${k(u.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${k(u.recipient??"")}" />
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
    `}function tn(u,n,i){let I=Nn.has(n.type)&&Boolean(n.orderId);M({title:I?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:I?`Removes "${n.description}" (${Q(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${Q(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await i0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),E("Ledger entry deleted","info"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else if(typeof i==="function")await i()}})}function Ei(u,n,{onDeletedOrSaved:i}={}){if(!n)return;let{state:I}=u,O={...n,accounts:I.accounts||[],wallets:I.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:z0(n.occurredAt)},f=xi(O);v(f,(y)=>{let h=o(y,(H,d)=>{if(H==="el-set-type")O.type=d;if(H==="el-set-account")O.accountName=d;if(H==="el-set-channel")O.paymentChannel=d;if(H==="el-set-fx-currency")O.fxCurrency=d});y.querySelector("#el-set-now")?.addEventListener("click",()=>{let H=z0(new Date().toISOString()),d=y.querySelector("#el-occurred-at");if(d)d.value=H;O.occurredAtLocal=H}),y.querySelector("#el-delete")?.addEventListener("click",()=>{j(),tn(u,n,i)});let V=y.querySelector("#el-form"),$=y.querySelector("#el-submit");return V?.addEventListener("submit",async(H)=>{H.preventDefault();let d=(A)=>y.querySelector(A)?.value??"",z;try{z=Hi({occurredAt:d("#el-occurred-at"),type:O.type,description:d("#el-desc"),orderId:d("#el-order-id"),accountName:O.accountName,paymentChannel:O.paymentChannel,cashIn:d("#el-cash-in"),cashOut:d("#el-cash-out"),fxCurrency:O.fxCurrency,fxIn:d("#el-fx-in"),fxOut:d("#el-fx-out"),minecoinsIn:d("#el-mc-in"),minecoinsOut:d("#el-mc-out"),tokensIn:d("#el-tok-in"),tokensOut:d("#el-tok-out"),capitalCostIdr:d("#el-cap-cost"),buyer:d("#el-buyer"),recipient:d("#el-recipient"),itemName:d("#el-item")})}catch(A){E(A?.message||"Invalid input","error");return}if($)$.disabled=!0;try{if(await m(`/api/admin/ledger/${encodeURIComponent(n.id)}`,z),j(),E("Ledger entry updated","success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else if(typeof i==="function")await i()}catch(A){if(E(A?.message||"Failed updating ledger entry","error"),$)$.disabled=!1}}),h})}function Yi({tab:u="sync",channels:n={},fromChannel:i="QRIS",toChannel:I="BANK"}={}){let O={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},f=O.BANK+O.QRIS,y=u==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${J({id:"bs-from",options:A0,value:i,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${J({id:"bs-to",options:A0,value:I,action:"bs-set-to"})}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${O[i]>0?O[i]:""}" placeholder="e.g. 250000" required />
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
                  ${An.map((h)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${k(h.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${T(O[h.key])} &middot; ${k(h.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${k(h.key)}"
                            data-bs-channel="${k(h.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${O[h.key]}"
                            aria-label="${k(h.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${T(f)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${T(f)}</strong></span>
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
          <button type="button" data-bs-tab="sync" class="btn btn-sm btn-pill ${u==="sync"?"btn-primary":"btn-secondary"}">Sync Real Balances</button>
          <button type="button" data-bs-tab="transfer" class="btn btn-sm btn-pill ${u==="transfer"?"btn-primary":"btn-secondary"}">Settle GoPay &rarr; m-Banking</button>
        </div>
        ${y}
      </div>
    `}function Hn(u,n="sync"){let i=u.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},I={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},O=()=>{let f=Yi({tab:I.tab,channels:i,fromChannel:I.fromChannel,toChannel:I.toChannel});v(f,(y)=>{let h=o(y,(d,z)=>{if(d==="bs-set-from")I.fromChannel=z;if(d==="bs-set-to")I.toChannel=z});y.querySelectorAll("[data-bs-tab]").forEach((d)=>{d.addEventListener("click",()=>{I.tab=d.getAttribute("data-bs-tab")||"sync",O()})}),y.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{j(),T0(u,"BANK_ADJUST")});let V=()=>{let d=0;y.querySelectorAll("[data-bs-channel]").forEach((A)=>{d+=Math.max(0,Math.round(Number(A.value)||0))});let z=y.querySelector("#bs-new-total");if(z)z.textContent=T(d)};return y.querySelectorAll("[data-bs-channel]").forEach((d)=>{d.addEventListener("input",V)}),y.querySelector("#bs-sync-form")?.addEventListener("submit",async(d)=>{d.preventDefault();let z={};y.querySelectorAll("[data-bs-channel]").forEach((Y)=>{z[Y.getAttribute("data-bs-channel")]=Y.value});let A=y.querySelector("#bs-sync-note")?.value||"",N=Ii(i,z,A);if(N.length===0){E("All balances already match","info"),j();return}let x=y.querySelector("#bs-sync-submit");if(x)x.disabled=!0;try{for(let Y of N)await _("/api/admin/ledger",Y);if(j(),E(`Synced ${N.length} channel balance(s)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0})}catch(Y){if(E(Y?.message||"Failed syncing balances","error"),x)x.disabled=!1}}),y.querySelector("#bs-transfer-form")?.addEventListener("submit",async(d)=>{d.preventDefault();let z=y.querySelector("#bs-transfer-amount")?.value,A=y.querySelector("#bs-transfer-note")?.value||"",N;try{N=Oi(z,I.fromChannel,I.toChannel,A)}catch(Y){E(Y?.message||"Invalid transfer input","error");return}let x=y.querySelector("#bs-transfer-submit");if(x)x.disabled=!0;try{for(let Y of N)await _("/api/admin/ledger",Y);if(j(),E(`Recorded ${T(Number(z))} transfer`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0})}catch(Y){if(E(Y?.message||"Failed recording transfer","error"),x)x.disabled=!1}}),h})};O()}async function xn(u,n={}){let{state:i}=u,I=new URLSearchParams;if(i.ledgerAccountFilter&&i.ledgerAccountFilter!=="ALL")I.set("account",i.ledgerAccountFilter);if(i.ledgerTypeFilter&&i.ledgerTypeFilter!=="ALL")I.set("type",i.ledgerTypeFilter);if(I.set("showTryHistory",i.ledgerShowTryHistory?"true":"false"),i.ledgerSearch&&i.ledgerSearch.trim())I.set("search",i.ledgerSearch.trim());I.set("page",String(i.ledgerPage||1)),I.set("limit","25");let O=await q(`/api/admin/ledger?${I.toString()}`,n);if(i.ledgerEntries=Array.isArray(O.entries)?O.entries:[],i.ledgerPagination=O.pagination||{page:1,limit:25,total:0,totalPages:1},O.rates)i.ledgerRates=O.rates;return O}function gi(u,{readOnly:n=!1}={}){if(!u||u.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return u.map((i)=>{let I=(Number(i.cashIn)||0)-(Number(i.cashOut)||0),O=Math.round(((Number(i.fxIn)||0)-(Number(i.fxOut)||0))*100)/100,f=(Number(i.minecoinsIn)||0)-(Number(i.minecoinsOut)||0),y=(Number(i.tokensIn)||0)-(Number(i.tokensOut)||0),h=i.fxCurrency==="TRY"&&O!==0,V=i.fxCurrency==="BRL"&&O!==0,$=hi[i.type]||{label:i.type,cls:"badge-muted"},H=!n&&Nn.has(i.type)&&Boolean(i.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${$.cls}">${k($.label)}</span>
                    ${H?'<span class="badge badge-muted">Auto</span>':""}
                    ${i.orderId?`<strong class="mono" style="font-size:12px;">${k(i.orderId)}</strong>`:""}
                    ${h?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${V?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${k(i.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${k(Q(i.occurredAt))}
                    ${i.recipient?` &middot; &rarr; ${k(i.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${I>0?"var(--success)":I<0?"var(--danger)":"var(--text-muted)"};">
                  ${k(kn(I,T))}
                </td>
                <td class="num-right mono" style="color:${V?"var(--success)":"var(--text-muted)"};">
                  ${O===0?"-":`${O>0?"+":"-"}${k(K(Math.abs(O)))} ${k(i.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${f>0?"var(--accent-text)":f<0?"var(--warning)":"var(--text-muted)"};">
                  ${k(kn(f,K))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${y>0?"var(--success)":y<0?"var(--danger)":"var(--text-muted)"};">
                  ${k(kn(y,K))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${k(i.accountName||"-")}</div>
                  ${i.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${k(i.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${n?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${k(i.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${k(i.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function bn(u,n){let i=(n.ledgerSearch||"").trim().toLowerCase(),I=n.ledgerTypeFilter||"ALL",O=I==="ALL"?null:new Set(I.split(",")),f=u.filter((d)=>{if(O&&!O.has(d.type))return!1;if(i){if(![d.description,d.orderId,d.accountName,d.recipient,d.type].filter(Boolean).join(" ").toLowerCase().includes(i))return!1}return!0}),y=25,h=f.length,V=Math.max(1,Math.ceil(h/25)),$=Math.min(V,Math.max(1,Number(n.ledgerPage)||1)),H=($-1)*25;return{entries:f.slice(H,H+25),pagination:{page:$,limit:25,total:h,totalPages:V}}}function an(u){let{state:n}=u,i=B0(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),I=n.ledgerRates||n.financeSummary?.weightedRates,O=n.ledgerEntries||[],f=C0(O,I),y=w0(n.financeSummary,n.accounts,O),h=n.ledgerMethodTab||"BRAZIL",V=Pn(n.orders||[]),$=[{value:"BRAZIL",label:`Brazil Method (Live · ${K(n.ledgerPagination?.total??O.length)})`},{value:"WINDOWS",label:`Windows Bundle (${K(V.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${K(hn.length)})`}],H=O,d=n.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},z=h==="WINDOWS"||h==="TURKEY";if(h==="WINDOWS"){let A=bn(V,n);H=A.entries,d=A.pagination}else if(h==="TURKEY"){let A=bn(hn,n);H=A.entries,d=A.pagination}return`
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
              ${p.refresh}<span>${n.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${p.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${K(y.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${T(y.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${k(Number(y.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${T(y.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${K(y.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${T(y.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${K(y.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${T(y.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${K(y.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${f?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${T(f.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${k(Number(f.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${k(Number(f.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${L({options:$,value:h,action:"ledger-method-tab"})}
          </div>

          ${h==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:h==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${J({id:"ledger-account",options:i,value:n.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${U({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${L({options:yi,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${k(n.ledgerSearch||"")}"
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
                ${gi(H,{readOnly:z})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${d.page} of ${d.totalPages} &middot; ${K(d.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${d.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${d.page>=d.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function en(u,n){let i=u.querySelector("#ledger-view-root");if(!i)return()=>{};let I=null,O=async()=>{let h=typeof document!=="undefined"?document.activeElement:null,V=h?.id==="ledger-search-input",$=V?h.selectionStart:null,H=V?h.selectionEnd:null;n.state.ledgerLoading=!0;try{await xn(n)}catch(d){E(d?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),V){let d=u.querySelector("#ledger-search-input");if(d){if(d.focus(),$!==null&&H!==null)d.setSelectionRange($,H)}}}},f=o(i,(h,V)=>{if(h==="set-ledger-account")n.state.ledgerAccountFilter=V,n.state.ledgerPage=1,O()});return i.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{T0(n,"COIN_SALE")}),i.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{Hn(n,"sync")}),i.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{M({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let h of Sn)await _("/api/admin/ledger",h);if(E("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await O()}})}),i.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{O()}),i.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,O()}),S(i,"ledger-method-tab",(h)=>{n.state.ledgerMethodTab=h||"BRAZIL",n.state.ledgerPage=1,n.render()}),S(i,"ledger-type",(h)=>{if(n.state.ledgerTypeFilter=h,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),i.querySelector("#ledger-search-input")?.addEventListener("input",(h)=>{if(n.state.ledgerSearch=h.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let V=h.target.selectionStart,$=h.target.selectionEnd;n.render();let H=u.querySelector("#ledger-search-input");if(H){if(H.focus(),V!==null&&$!==null)H.setSelectionRange(V,$)}return}clearTimeout(I),I=setTimeout(()=>{O()},280)}),i.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((n.state.ledgerPage||1)>1)if(n.state.ledgerPage-=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),i.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let V=n.state.ledgerPagination?.totalPages||1;if((n.state.ledgerPage||1)<V)n.state.ledgerPage=(n.state.ledgerPage||1)+1,O()}else n.state.ledgerPage=(n.state.ledgerPage||1)+1,n.render()}),i.querySelectorAll("[data-ledger-edit]").forEach((h)=>{h.addEventListener("click",()=>{let V=h.getAttribute("data-ledger-edit"),$=(n.state.ledgerEntries||[]).find((H)=>H.id===V);if(!$)return;Ei(n,$,{onDeletedOrSaved:O})})}),i.querySelectorAll("[data-ledger-del]").forEach((h)=>{h.addEventListener("click",()=>{let V=h.getAttribute("data-ledger-del"),$=(n.state.ledgerEntries||[]).find((H)=>H.id===V);if(!$)return;tn(n,$,O)})}),()=>{clearTimeout(I),f()}}function d0(u){return Bn(u?.financeSummary||null,u?.orders||[],u?.financeRange||"all",{brazilEraOnly:Boolean(u?.brazilEraOnly),ledgerEntries:u?.ledgerEntries||[]})}var Ci=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],Ki=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],Ti=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function Wi(u="all"){return{range:u,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function nu(u){if(u>=1e6)return`${(u/1e6).toFixed(1)}M`;if(u>=1000)return`${Math.round(u/1000)}k`;return String(Math.round(u))}function _i(u,n){if(!u||u.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&u[n])return{...u[n],idx:n};let i=0;for(let I=1;I<u.length;I++)if((u[I].revenue||0)>=(u[i].revenue||0))i=I;return{...u[i],idx:i}}function uu(u){let n=Number(u.revenue)||0,i=Number(u.netProfit)||0,I=n>0?Math.round(i/n*100):0;return`
      <span><strong>${k(u.label)}</strong> &middot; ${K(u.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${T(n)}</strong> &middot;
        <span style="color:${i>=0?"var(--success)":"var(--danger)"};">Net <strong>${T(i)}</strong> (${I}%)</span>
      </span>
    `}function Ji(u,n){let i=Array.isArray(u)&&u.length>0?u:[{label:"-",revenue:0,netProfit:0,sales:0}],I=Math.max(1e5,...i.map((N)=>Math.max(0,Number(N.revenue)||0))),O=i.length>14?30:48,f=Math.max(520,62+i.length*O),y=198,h=48,V=30,$=152,H=(f-48-12)/i.length,d=Math.max(6,Math.min(15,Math.floor(H*0.34))),z=Math.max(24,Math.floor(H*0.92)),A=_i(i,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${f} 198" style="width:100%;min-width:${Math.min(f,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${f-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${f-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${f-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${k(nu(I))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${k(nu(I/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${i.map((N,x)=>{let Y=48+H*x+H/2,g=Math.max(0,Number(N.revenue)||0),W=Number(N.netProfit)||0,s=g>0?Math.max(6,Math.round(g/I*152)):3,F=W>0?Math.max(6,Math.round(W/I*152)):3,D=A.idx===x&&n!==null&&n!==void 0,Q0=W<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${x}" style="cursor:pointer;">
                        <rect data-chart-bg="${x}" x="${Y-z/2}" y="10" width="${z}" height="162" rx="8" fill="${D?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${Y-d-1.5}" y="${166-s}" width="${d}" height="${s}" rx="3" fill="var(--accent)" opacity="${g>0?0.92:0.24}"/>
                        <rect x="${Y+1.5}" y="${166-F}" width="${d}" height="${F}" rx="3" fill="${Q0}" opacity="${W!==0?0.92:0.24}"/>
                        <text x="${Y}" y="190" text-anchor="middle" fill="${D?"var(--accent-text)":"var(--text-muted)"}" font-size="${i.length>20?"9.5":"11"}" font-weight="700">${k(N.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${uu(A)}
        </div>
      </div>
    `}async function W0(u,n={}){let{state:i}=u,I=i.financeRange||"all",O=await q(`/api/admin/finance/summary?range=${encodeURIComponent(I)}`,n);if(O.summary){i.financeSummary=O.summary,i.ledgerRates=O.summary.weightedRates||i.ledgerRates;let f=O.summary.monthlyMatrix||[];if(f.length>0&&(!i.priveMonth||!f.some((y)=>y.month===i.priveMonth)))i.priveMonth=f[0].month}return O}async function q0(u,n={}){let{state:i}=u,I=new URLSearchParams;if(I.set("range",i.financeRange||"all"),I.set("category",i.txCategoryFilter||"ALL"),I.set("method",i.txMethodFilter||"ALL"),i.txSearch&&i.txSearch.trim())I.set("search",i.txSearch.trim());I.set("page",String(i.txPage||1)),I.set("limit","25");let O=await q(`/api/admin/finance/transactions?${I.toString()}`,n);return i.txItems=Array.isArray(O.items)?O.items:[],i.txPagination=O.pagination||{page:1,limit:25,total:0,totalPages:1},O}function En(u){let{state:n}=u,i=n.financeRange||"all",I=Boolean(n.brazilEraOnly),O=d0(n),f=O?.performance||Wi(i),y=O?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${I?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${I?"Brazil Method Only (Dec 12+) · Show All":"All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${k(f.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${Ci.map((h)=>{let V=i===h.key;return`<button type="button" data-set-range="${h.key}" aria-pressed="${V?"true":"false"}" class="btn btn-sm btn-pill ${V?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${h.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${T(f.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${T(f.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${T(f.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${f.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${T(f.netProfit)} <span style="font-size:12px;">(${f.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${K(f.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${T(f.aov)})</span>
            </div>
          </div>
        </div>

        ${Ji(y,n.activeChartIdx)}
      </div>
    `}function Yn(u,n,i){u.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),u.querySelectorAll("[data-set-range]").forEach((O)=>{O.addEventListener("click",async()=>{let f=O.getAttribute("data-set-range");if(!f||f===n.state.financeRange)return;n.state.financeRange=f,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let y=[W0(n)];if(typeof i==="function")y.push(i());await Promise.all(y)}catch(y){E(y?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let I=(O)=>{let f=d0(n.state)?.chartBuckets||[];if(!f[O])return;n.state.activeChartIdx=O;let y=u.querySelector("#chart-readout-bar");if(y)y.innerHTML=uu({...f[O],idx:O});u.querySelectorAll("[data-chart-bg]").forEach((h)=>{let V=Number(h.getAttribute("data-chart-bg"));h.setAttribute("fill",V===O?"var(--accent-soft)":"transparent")})};u.querySelectorAll("[data-chart-idx]").forEach((O)=>{let f=Number(O.getAttribute("data-chart-idx"));O.addEventListener("click",()=>I(f)),O.addEventListener("mouseenter",()=>I(f))})}function si(u){let n=u?.eraBreakdown?.eras||[{...B.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...B.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...B.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],i=[n[2],n[1],n[0]].filter(Boolean),I=u?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(I?.salesCount>0)&&I?`<span class="badge badge-success mono">All Time: ${K(I.salesCount)} orders &middot; ${T(I.grossRevenue)} &middot; ${I.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${i.map((f)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${f.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${f.badgeCls}">${k(f.shortLabel)}</span>
                        <span class="badge ${f.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${f.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${k(f.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${k(f.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${K(f.salesCount)} &middot; ${K(f.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${T(f.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${T(f.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${f.grossProfit>=0?"var(--success)":"var(--danger)"};">${T(f.grossProfit)} (${f.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${f0.rowsCount} rows &middot; ${f0.startDate} to ${f0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${T(f0.closingCashIdr)}</strong> &middot;
            Prive ${T(f0.priveIdr)} &middot;
            OP ${T(f0.opCostIdr)} &middot;
            Cashback ${T(f0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function qi(u){let n=u?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},i=Number(u?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:i>0?`${n.roi}%`:"INFINITE",sub:i>0?`On ${T(i)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:i>0?`${n.capitalMultiplier}x`:"INFINITE",sub:i>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:T(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((O)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${k(O.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${O.color};margin-top:3px;">${k(O.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${k(O.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function ji(u){let n=(u?.categories||[]).filter((I)=>I.code==="HIVE"||I.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((I)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${I.code==="HIVE"?"badge-accent":"badge-success"}">${k(I.code)}</span>
                        <strong style="font-size:14px;">${k(I.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${K(I.salesCount)} sales &middot; ${I.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${T(I.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${T(I.capitalCost)}</span>
                      <strong style="color:var(--success);">+${T(I.grossProfit)} (${I.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function Xi(u){let n=u?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${T(n.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${K(n.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${T(n.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${K(n.tokenWriteOffTokens)} tok (${n.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${T(u?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!n.items||n.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${n.items.map((i)=>`
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${i.type==="OP_COST"?"badge-danger":"badge-warning"}">${i.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${k(i.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${k(Q(i.occurredAt))}
                                    ${i.accountName?` &middot; ${k(i.accountName)}`:""}
                                    ${i.recipient?` &middot; &rarr; ${k(i.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${T(i.costIdr)}</strong>
                                  ${i.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${K(i.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function pi(u,n){let i=u.txItems||[],I=u.txPagination||{page:1,limit:25,total:0,totalPages:1},O=n?.weightedRates,f=O&&!n0(O)?Number(O.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${L({options:Ki,value:u.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${J({id:"tx-method",options:Ti,value:u.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${k(u.txSearch||"")}"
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
              ${i.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':i.map((y)=>{let V=y.category==="HIVE"?O0({id:y.orderId,createdAt:y.occurredAt,tokenCost:y.tokenCost,totalNominal:y.grossRevenue},f):null,$=V?V.cogsIdr:y.capitalCostIdr,H=V?V.profitIdr:y.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${k(y.orderId)}</strong>
                                        <span class="badge ${y.category==="HIVE"?"badge-accent":"badge-success"}">${k(y.category)}</span>
                                        ${V?`<span class="badge ${V.era.badgeCls}">${k(V.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${k(Q(y.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${k(y.buyer)}</strong>
                                      ${y.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${k(y.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${k(y.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${y.accountName?k(y.accountName):"-"}
                                        ${y.tokenCost>0?` &middot; ${K(y.tokenCost)} tok`:""}
                                        ${y.minecoinsOut>0?` &middot; ${K(y.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${k(y.paymentChannel)}</td>
                                    <td class="num-right mono">${T(y.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${T($)}</td>
                                    <td class="num-right mono" style="color:${H>=0?"var(--success)":"var(--danger)"};font-weight:800;">${T(H)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${I.page} of ${I.totalPages} &middot; ${K(I.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${I.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${I.page>=I.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function iu(u){let{state:n}=u,i=d0(n);return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!i?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Finance &amp; Analytics</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">HIVE orders auto-sync by procurement method &middot; manual sales are COIN only</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${p.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${p.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${En(u)}
        ${si(i)}
        ${qi(i)}
        ${ji(i)}
        ${Xi(i)}
        ${pi(n,i)}
      </div>
    `}function Iu(u,n){let i=u.querySelector("#finance-view-root");if(!i)return()=>{};let I=null,O=async()=>{let y=typeof document!=="undefined"?document.activeElement:null,h=y?.id==="tx-search-input",V=h?y.selectionStart:null,$=h?y.selectionEnd:null;n.state.txLoading=!0;try{await q0(n)}catch(H){E(H?.message||"Failed loading transactions","error")}finally{if(n.state.txLoading=!1,n.render(),h){let H=u.querySelector("#tx-search-input");if(H){if(H.focus(),V!==null&&$!==null)H.setSelectionRange(V,$)}}}};Yn(i,n,()=>q0(n));let f=o(i,(y,h)=>{if(y==="set-tx-method")n.state.txMethodFilter=h,n.state.txPage=1,O()});return S(i,"tx-category",(y)=>{n.state.txCategoryFilter=y,n.state.txPage=1,O()}),i.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([W0(n),q0(n)]),E("Finance synced","success")}catch(y){E(y?.message||"Failed syncing finance","error")}finally{n.state.financeLoading=!1,n.render()}}),i.querySelectorAll("[data-open-quicklog]").forEach((y)=>{y.addEventListener("click",()=>{T0(n,y.getAttribute("data-open-quicklog"))})}),i.querySelector("#tx-search-input")?.addEventListener("input",(y)=>{n.state.txSearch=y.target.value,n.state.txPage=1,clearTimeout(I),I=setTimeout(()=>{O()},280)}),i.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((n.state.txPage||1)>1)n.state.txPage-=1,O()}),i.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let y=n.state.txPagination?.totalPages||1;if((n.state.txPage||1)<y)n.state.txPage=(n.state.txPage||1)+1,O()}),()=>{clearTimeout(I),f()}}var y0=50;function Zi(u,n=[]){if(!u||!Array.isArray(n))return!1;return n.some((i)=>i?.type==="PRIVE"&&(i.orderId===u||String(i.description||"").includes(u)))}function Ou(u,n,i){let I=String(n||"").trim();if(!I)return i;if(!u||I.includes(u))return I;return`${I} (${u})`}var Gi=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function _0(u){if(!u)return!1;return u.status==="REFUND_REQUESTED"||Boolean(u.refundRequestedAt)&&u.status!=="REFUNDED"&&u.status!=="SUCCESS"}function yu(u){if(!u)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(u.status)||_0(u)}function j0(u=[]){return u.filter(yu).length}var fu={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function hu(u){let n=[I0(u.status)];if(_0(u)&&u.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function Qi(u){let n=u.orderFilter||"ALL",i=(u.orderSearch||"").trim().toLowerCase(),I=u.orderSort||"NEEDS_FIRST";return[...u.orders.filter((f)=>{if(n==="NEEDS_ACTION"){if(!yu(f))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(f.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(f.status))return!1}else if(n==="REFUND_REQUESTED"){if(!_0(f))return!1}else if(n!=="ALL"&&f.status!==n)return!1;if(i){if(![f.id,f.gamertag,f.itemName,f.platformUserId,f.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(i))return!1}return!0})].sort((f,y)=>{let h=new Date(f.createdAt||0).getTime()||0,V=new Date(y.createdAt||0).getTime()||0;if(I==="HIGHEST")return(Number(y.totalNominal)||0)-(Number(f.totalNominal)||0)||V-h;if(I==="NEEDS_FIRST"){let $=_0(f)&&f.status!=="REFUND_REQUESTED"?2:fu[f.status]||9,H=_0(y)&&y.status!=="REFUND_REQUESTED"?2:fu[y.status]||9;return $-H||V-h}return V-h})}function Ui(u,n={}){let i=[],I=u.status,O=Zi(u.id,n.ledgerEntries);if(I==="PENDING_PAYMENT")i.push(`<button type="button" data-order-act="paid" data-order-id="${k(u.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),i.push(`<button type="button" data-order-act="paid_prive" data-order-id="${k(u.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),i.push(`<button type="button" data-order-act="cancel" data-order-id="${k(u.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(I))i.push(`<button type="button" data-order-act="retry" data-order-id="${k(u.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),i.push(`<button type="button" data-order-act="fixtag" data-order-id="${k(u.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),i.push(`<button type="button" data-order-act="complete" data-order-id="${k(u.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((_0(u)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(I))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(I))i.push(`<button type="button" data-order-act="refund" data-order-id="${k(u.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(I))i.push(`<button type="button" data-order-act="cancel" data-order-id="${k(u.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(I==="SUCCESS"){if(i.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),O)i.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(u.totalNominal)>0)i.push(`<button type="button" data-order-act="mark_prive" data-order-id="${k(u.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return i.join("")}function ku(u){let n=u?.ledgerEntries||[],i=u?.ledgerRates||u?.financeSummary?.weightedRates;if(n.length>0)return C0(n,i).tokenRateIdr;if(!i||n0(i))return null;return Number(i.tokenRateIdr)||null}function $u(u,n){if(!u)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let i=Boolean(n.orderActionSilent),I=O0(u,ku(n));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${k(u.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${k(u.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${I.era.badgeCls}">${k(I.era.shortLabel)}</span>
          ${hu(u)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${k(u.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${k(u.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${k(u.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${k(u.uniqueCode)})</span>
          <strong class="mono">${T(u.totalNominal)}</strong>
        </div>
        ${u.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${k(u.voucherCode)} (-${T(u.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(u.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${k(I.sourceLabel)})</span>
          <span class="mono">${T(I.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${I.profitIdr>=0?"var(--success)":"var(--danger)"};">${T(I.profitIdr)} (${I.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${k(Q(u.createdAt))}</span>
        </div>
      </div>

      ${u.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${k(u.failureReason)}</div>`:""}
      ${u.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${k(Q(u.refundRequestedAt))}): ${k(u.refundRequestedReason)}</div>`:""}
      ${u.refundNote||u.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${u.refundNote?`Refund Note: ${k(u.refundNote)}`:`Cancel Reason: ${k(u.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${U({id:"switch-order-silent",checked:i,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${Ui(u,n)}
      </div>
    `}function zu(u){let n=Qi(u),i=Math.max(y0,Number(u.orderVisibleCount)||y0),I=n.slice(0,i),O=n.find((h)=>h.id===u.selectedOrderId)||I[0]||null;if(O&&u.selectedOrderId!==O.id)u.selectedOrderId=O.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let f=ku(u),y=Math.max(0,n.length-I.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${K(I.length)} of ${K(n.length)} matching orders</span>
            <span class="mono">Total loaded: ${K((u.orders||[]).length)}</span>
          </div>
          ${I.map((h)=>{let V=O&&O.id===h.id,$=O0(h,f);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${V?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${k(h.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${k(h.id)}</strong>
                            ${hu(h)}
                            <span class="badge ${$.era.badgeCls}">${k($.era.shortLabel)}</span>
                            <span class="badge badge-muted">${k(h.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${k(h.itemName)} &rarr; <span style="color:var(--accent-text);">${k(h.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${k(Q(h.createdAt))} &middot; ${k(h.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${T(h.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(h.tokenCost||0)} tok &middot; COGS ${T($.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${$.profitIdr>=0?"var(--success)":"var(--danger)"};">${$.profitIdr>=0?"+":""}${T($.profitIdr)} (${$.marginPercent}%)</div>
                        </div>
                      </div>
                      ${h.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${k(h.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${k(h.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${y>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,y)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${K(n.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${$u(O,u)}
        </div>
      </div>
    `}function ci(u){let n=String(u?.orderId||u?.id||"").trim(),i=n.startsWith("HIVE-");return{id:n,platform:i?"manual_excel":"whatsapp",platformUserId:u.buyer||"-",gamertag:u.recipient||u.buyer||"-",itemName:u.itemName||"Hive Gift",tokenCost:Number(u.tokenCost)||0,uniqueCode:0,totalNominal:Number(u.grossRevenue)||0,capitalCostIdr:Number(u.capitalCostIdr)||0,fulfilledAccountGamertag:u.accountName||null,status:"SUCCESS",createdAt:u.occurredAt}}async function t(u,n={}){let[i,I]=await Promise.all([q("/api/orders?limit=50",n),q("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),O=[],f=new Set;for(let y of Array.isArray(i?.orders)?i.orders:[]){if(!y?.id||f.has(y.id))continue;f.add(y.id),O.push(y)}if(I&&Array.isArray(I.items)){let y=[...I.items],h=Math.min(20,Math.max(1,Number(I.pagination?.totalPages)||1));if(h>1){let V=[];for(let H=2;H<=h;H+=1)V.push(q(`/api/admin/finance/transactions?range=all&category=HIVE&page=${H}&limit=200`,n).catch(()=>null));let $=await Promise.all(V);for(let H of $)if(Array.isArray(H?.items))y.push(...H.items)}for(let V of y){let $=String(V?.orderId||V?.id||"").trim();if(!$||f.has($))continue;f.add($),O.push(ci(V))}}return u.state.orders=O,u.state.orders}function Vu(u){let{state:n}=u,i=j0(n.orders),I=[{value:"ALL",label:`All (${n.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${i})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],O=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${p.refresh}<span>${n.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${L({options:I,value:n.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${k(n.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${J({id:"order-sort",options:O,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${zu(n)}
        </div>
      </div>
    `}function Fi(u,n){let i=Boolean(n.state.orderActionSilent),I=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${k(u.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${k(u.itemName)}</strong> &middot; Current: <strong class="mono">${k(u.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${k(u.gamertag)}"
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
          ${U({id:"switch-fixtag-silent",checked:i,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;v(I,(O)=>{let f=O.querySelector("#edit-gamertag-input");f?.focus(),f?.select();let y=O.querySelector("#switch-fixtag-silent");y?.addEventListener("click",()=>{i=!i,y.setAttribute("aria-checked",i?"true":"false")});let h=O.querySelector("#edit-gamertag-form"),V=O.querySelector("#btn-save-gamertag");h?.addEventListener("submit",async($)=>{$.preventDefault();let H=(f?.value||"").trim();if(!Gi.test(H)){E("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}V.disabled=!0;try{await _(`/api/orders/${encodeURIComponent(u.id)}/update-gamertag`,{gamertag:H,silent:i}),j(),E(`Updated gamertag for ${u.id} to ${H}`,"success"),await t(n),n.render()}catch(d){E(d?.message||"Failed updating gamertag","error"),V.disabled=!1}})})}function Li(u,n){let i=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${$u(u,n.state)}
      </div>
    `;v(i,(I)=>{I.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(O)=>{n.state.orderActionSilent=!n.state.orderActionSilent,O.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),I.querySelectorAll("[data-order-act]").forEach((O)=>{O.addEventListener("click",()=>{let f=O.getAttribute("data-order-act"),y=O.getAttribute("data-order-id");j(),Nu(y,f,n)})})})}async function Nu(u,n,i){let I=i.state.orders.find((f)=>f.id===u);if(!I)return;let O=Boolean(i.state.orderActionSilent);if(n==="fixtag"){Fi(I,i);return}if(n==="retry"){try{await _(`/api/orders/${encodeURIComponent(I.id)}/retry`,{silent:O}),E(`Order ${I.id} re-enqueued for gifting`,"success"),await t(i),i.render()}catch(f){E(f?.message||"Retry failed","error")}return}if(n==="paid"){M({title:`Mark ${I.id} Paid?`,message:`This records manual payment for ${I.itemName} (${T(I.totalNominal)}) and queues gifting to ${I.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:f})=>{if(await _(`/api/orders/${encodeURIComponent(I.id)}/paid`,{silent:f}),E(`Order ${I.id} marked paid`,"success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0});else await t(i),i.render()}});return}if(n==="paid_prive"){M({title:`Mark ${I.id} Paid as Prive?`,message:`Marks ${I.id} (${T(I.totalNominal)}) as paid & queues gifting to ${I.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${I.id})`,showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:f,silent:y})=>{await _(`/api/orders/${encodeURIComponent(I.id)}/paid`,{silent:y});let h=Math.max(0,Math.round(Number(I.totalNominal)||0));if(h>0)await _("/api/admin/ledger",{type:"PRIVE",description:Ou(I.id,f,`Prive (Skipped Payment · ${I.id})`),accountName:null,paymentChannel:"QRIS",cashOut:h});if(E(`Order ${I.id} marked paid as Prive (bank unchanged)`,"success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0});else await t(i),i.render()}});return}if(n==="mark_prive"){M({title:`Mark ${I.id} as Prive?`,message:`Logs a Prive offset of ${T(I.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${I.id} · skipped payment)`,onConfirm:async({note:f})=>{let y=Math.max(0,Math.round(Number(I.totalNominal)||0));if(y>0)await _("/api/admin/ledger",{type:"PRIVE",description:Ou(I.id,f,`Prive (Order ${I.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:y});if(E(`Logged ${I.id} as Prive`,"success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0});else i.render()}});return}if(n==="complete"){M({title:`Complete ${I.id} Manually?`,message:`Marks ${I.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:f})=>{await _(`/api/orders/${encodeURIComponent(I.id)}/manual-complete`,{silent:f}),E(`Order ${I.id} marked SUCCESS`,"success"),await t(i),i.render()}});return}if(n==="refund"){M({title:`Mark ${I.id} Refunded?`,message:`Marks ${I.id} (${T(I.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:f,silent:y})=>{await _(`/api/orders/${encodeURIComponent(I.id)}/refund`,{note:f||void 0,silent:y}),E(`Order ${I.id} marked REFUNDED`,"info"),await t(i),i.render()}});return}if(n==="cancel")M({title:`Cancel ${I.id}?`,message:`Cancels order ${I.id} (${I.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:f,silent:y})=>{await _(`/api/orders/${encodeURIComponent(I.id)}/cancel`,{reason:f||"Cancelled by admin",force:!0,silent:y}),E(`Order ${I.id} cancelled`,"info"),await t(i),i.render()}})}function Au(u,n){let i=u.querySelector("#orders-view-root");if(!i)return()=>{};let I=i.querySelector("#orders-results"),O=()=>{if(I)I.innerHTML=zu(n.state)},f=o(i,($,H)=>{if($==="set-order-sort")n.state.orderSort=H,n.state.orderVisibleCount=y0,O()});i.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await t(n),E("Orders synced","success")}catch($){E($?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),i.querySelectorAll("[data-pill-action='order-filter']").forEach(($)=>{$.addEventListener("click",()=>{n.state.orderFilter=$.getAttribute("data-pill-val"),n.state.orderVisibleCount=y0,n.render()})}),i.querySelector("#order-search-input")?.addEventListener("input",($)=>{n.state.orderSearch=$.target.value,n.state.orderVisibleCount=y0,O()});let V=($)=>{let H=$.target.closest("[data-orders-more]");if(H){let x=H.getAttribute("data-orders-more");if(x==="ALL")n.state.orderVisibleCount=Math.max(y0,(n.state.orders||[]).length);else{let Y=Math.max(y0,Number(n.state.orderVisibleCount)||y0);n.state.orderVisibleCount=Y+(Number(x)||50)}O();return}let d=$.target.closest("[data-inspect-order]");if(d){let x=d.getAttribute("data-inspect-order");n.state.selectedOrderId=x;let Y=n.state.orders.find((g)=>g.id===x);if(Y)Li(Y,n);return}let z=$.target.closest("[data-order-act]");if(z){let x=z.getAttribute("data-order-act"),Y=z.getAttribute("data-order-id");Nu(Y,x,n);return}let A=$.target.closest("[data-zw-switch='toggle-order-silent']");if(A){n.state.orderActionSilent=!n.state.orderActionSilent,A.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let N=$.target.closest("[data-select-order]");if(N&&!$.target.closest("button"))n.state.selectedOrderId=N.getAttribute("data-select-order"),O()};return I?.addEventListener("click",V),()=>{f(),I?.removeEventListener("click",V)}}var m0=r;function h0(u){return Number(u||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function vi(u=[]){let n=(Array.isArray(u)?u:[]).slice(-12).map((h)=>Math.max(0,Number(h.revenue)||0));if(n.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let i=Math.max(1,...n),I=n.map((h,V)=>{let $=8+V/(n.length-1)*244,H=52-h/i*40;return{x:Math.round($*10)/10,y:Math.round(H*10)/10}}),O=I.map((h,V)=>`${V===0?"M":"L"}${h.x},${h.y}`).join(" "),f=`${O} L252,58 L8,58 Z`,y=I[I.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${f}" fill="url(#zwSparkArea)"/>
        <path d="${O}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${y.x}" cy="${y.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function du(u,n,i,I){let O=Math.max(1,Math.min(500,Math.round(Number(u)||5))),f=Math.max(1000,Math.round(Number(i)||M0.baseTokenPriceIdr)),y=I===""||I===null||I===void 0?M0.discountPercent:Number(I),h=Number.isFinite(y)?Math.max(0,Math.min(90,Math.round(y*10)/10)):M0.discountPercent,V=Math.round(f*(1-h/100)),$=Number(n)||m0.tokenRateIdr,H=O*f,d=O*V,z=Math.round(d*0.9),A=Math.round(O*$),N=d-A,x=d>0?Math.round(N/d*100):0;return{cleanQty:O,cleanBasePrice:f,cleanDiscount:h,unitSellPrice:V,effectiveRate:$,baseTotal:H,finalPrice:d,specialPrice:z,capitalCost:A,estProfit:N,estMargin:x}}function Hu(u){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${T(u.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${T(u.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${u.cleanDiscount}%)</span><strong>${T(u.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${T(u.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${k(h0(u.effectiveRate))}/tok)</span><span>${T(u.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${u.estProfit>=0?"var(--success)":"var(--danger)"};">${T(u.estProfit)} (${u.estMargin}%)</strong></div>
    `}function xu(u,n){let i=(u||[]).find((y)=>y.month===n)||(u||[])[0]||{month:"No Data",netProfit:0},I=Number(i.netProfit)||0,O=I>0?Math.round(I*0.7):0,f=I-O;return{month:i.month,net:I,prive70:O,retained30:f}}function Eu(u){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${T(u.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${T(u.retained30)}</div>
      </div>
    `}function Di(u,n){let i=n?.accountWallets||(u.accounts||[]).filter((y)=>y.status!=="RETIRED"&&y.status!=="BANNED").map((y)=>({id:y.id,gamertag:y.gamertag,status:y.status,brl:0,tryHist:0,minecoins:0,tokens:y.tokenBalance||0,costumeTokens:y.costumeTokens||0})),I=n?.weightedRates||m0,O=n?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:i.reduce((y,h)=>y+(Number(h.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},f=w0(n,u.accounts,u.ledgerEntries);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
            <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${K(f.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
          </div>
          <span class="badge badge-accent mono">Total Stock: ${T(f.totalValueIdr)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${k(h0(f.totalBrl))}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${T(f.brlIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">${K(f.totalMinecoins)} MC</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${T(f.minecoinsIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--accent-text);margin-top:2px;">${K(f.totalTokens)} tok</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${T(f.tokensIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${K(f.totalCostumeTokens)} costume</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${K(f.activeAccountsCount)} active accounts</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${i.length===0?'<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':i.map((y)=>`
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${k(y.gamertag)}</strong>
                                    ${I0(y.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${y.costumeTokens>0?`${K(y.costumeTokens)} costume &middot; `:""}TRY Hist: ${K(y.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${k(h0(y.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${K(y.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${K(y.tokens)}</div>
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
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${K(O.minecoinsCount)} &times; Rp ${k(h0(I.minecoinRateIdr))})</span></span>
              <strong class="mono">${T(O.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${K(O.tokensCount)} &times; Rp ${k(h0(I.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${T(O.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${k(h0(O.brlCount))} &times; Rp ${k(h0(I.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${T(O.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${I.tryRateIdr!==null&&I.tryRateIdr!==void 0?`Rp ${k(h0(I.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${T(O.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function oi(u,n){let i=n?.monthlyMatrix||[],I=n?.weightedRates?.tokenRateIdr||m0.tokenRateIdr,O=du(u.calcTokenQty,I,u.calcBaseTokenPrice,u.calcDiscountPercent),f=xu(i,u.priveMonth),y=i.length>0?i.map((h)=>({value:h.month,label:`${h.month} · Net ${T(h.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                ${i.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>':i.map((h)=>`
                                    <tr>
                                      <td style="font-family:var(--font-sans);font-weight:700;">${k(h.month)} (${K(h.sales)})</td>
                                      <td class="num-right">${T(h.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${T(h.opCost)}</td>
                                      <td class="num-right" style="color:${h.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${T(h.netProfit)}</td>
                                      <td class="num-right"><strong>${h.marginPercent}%</strong></td>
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
              <span id="calc-rate-badge" class="badge badge-accent mono">${T(O.unitSellPrice)} / tok (-${O.cleanDiscount}%)</span>
            </div>
            <div class="grid-2" style="gap:8px;margin-bottom:10px;">
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Hive Base (Rp / 160 MC)</span>
                <input id="calc-base-price" type="number" min="1000" step="500" value="${O.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Store Discount (%)</span>
                <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${O.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
              </label>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Decrease token quantity">-</button>
              <input id="calc-token-qty" type="number" min="1" max="500" value="${O.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
              <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Increase token quantity">+</button>
            </div>
            <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
              ${Hu(O)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${J({id:"prive-month",options:y,value:f.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${Eu(f)}
            </div>
          </div>
        </div>
      </div>
    `}function Yu(u){let{state:n}=u,i=d0(n),I=j0(n.orders||[]),O=i?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},f=[{name:"BANK",tag:"m-Banking",amount:O.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:O.QRIS||0,color:"var(--success)"},{name:"Capital Injected",tag:"Equity",amount:i?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:i?.totalWithdrawn||0,color:"var(--warning)"}],y=Boolean(i)&&Math.round(Number(i.bankBalance)||0)===0;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!i?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${I>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${p.bell}
                       <span>${I} order(s) need attention (Failed, Refund Req, or Pending)</span>
                     </div>
                     <button type="button" data-nav="orders" class="btn btn-sm btn-primary btn-pill">Open Orders</button>
                   </div>`:""}

        <!-- HERO VAULT CARD -->
        <div class="surface hero-vault-glow" style="padding:20px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
            <div style="display:flex;flex-wrap:wrap;gap:22px;align-items:flex-end;">
              <div>
                <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Bank / Cash Balance</div>
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${T(i?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${T(i?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${T(i?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${vi(i?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${T(i?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${f.map((h)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${k(h.name)}</span>
                          <span>${k(h.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${h.color};margin-top:3px;">${T(h.amount)}</div>
                      </div>
                    `).join("")}
          </div>

          ${y?`<div class="recessed" style="padding:10px 12px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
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
                ${p.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${En(u)}
        ${Di(n,i)}
        ${oi(n,i)}
      </div>
    `}function gu(u,n){let i=u.querySelector("#home-view-root");if(!i)return()=>{};Yn(i,n);let I=o(i,(V,$)=>{if(V==="set-prive-month"){n.state.priveMonth=$;let H=xu(d0(n.state)?.monthlyMatrix||[],$),d=i.querySelector("#prive-calc-results");if(d)d.innerHTML=Eu(H)}});i.querySelectorAll("[data-open-quicklog]").forEach((V)=>{V.addEventListener("click",()=>{T0(n,V.getAttribute("data-open-quicklog"))})}),i.querySelectorAll("[data-open-balance-sync]").forEach((V)=>{V.addEventListener("click",()=>{Hn(n,V.getAttribute("data-open-balance-sync")||"sync")})}),i.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await W0(n),E("Vault summary synced","success")}catch(V){E(V?.message||"Failed syncing vault summary","error")}finally{n.state.financeLoading=!1,n.render()}});let O=(V,$,H)=>{let d=d0(n.state)?.weightedRates?.tokenRateIdr||m0.tokenRateIdr,z=du(V??n.state.calcTokenQty,d,$??n.state.calcBaseTokenPrice,H??n.state.calcDiscountPercent);n.state.calcTokenQty=z.cleanQty,n.state.calcBaseTokenPrice=z.cleanBasePrice,n.state.calcDiscountPercent=z.cleanDiscount;let A=i.querySelector("#calc-token-qty");if(A&&Number(A.value)!==z.cleanQty)A.value=String(z.cleanQty);let N=i.querySelector("#calc-rate-badge");if(N)N.textContent=`${T(z.unitSellPrice)} / tok (-${z.cleanDiscount}%)`;let x=i.querySelector("#price-calc-results");if(x)x.innerHTML=Hu(z)};i.querySelectorAll("[data-qty-step]").forEach((V)=>{V.addEventListener("click",()=>{let $=Number(V.getAttribute("data-qty-step"))||0;O((Number(n.state.calcTokenQty)||5)+$)})});let f=i.querySelector("#calc-token-qty");return f?.addEventListener("input",(V)=>{let $=Number(V.target.value);if(!Number.isFinite($)||$<1)return;O($)}),f?.addEventListener("blur",()=>{O(n.state.calcTokenQty)}),i.querySelector("#calc-base-price")?.addEventListener("input",(V)=>{let $=Number(V.target.value);if(!Number.isFinite($)||$<1000)return;O(n.state.calcTokenQty,$,n.state.calcDiscountPercent)}),i.querySelector("#calc-discount-pct")?.addEventListener("input",(V)=>{let $=Number(V.target.value);if(!Number.isFinite($)||$<0||$>90)return;O(n.state.calcTokenQty,n.state.calcBaseTokenPrice,$)}),()=>{I()}}var Cu=5242880,Mi=new Set(["image/jpeg","image/png","image/webp"]),gn="https://zwush.store",Ku=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],wi=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function qu(u){return String(u||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function X0(u={},n=gn){let i=String(n||gn).trim().replace(/\/+$/,"")||gn,I=String(u?.targetMode||"ITEM").toUpperCase(),O=new URLSearchParams;if(I==="ITEM"){let h=String(u?.itemName||"").trim();if(h)O.set("item",h)}else if(I==="BANNER"){let h=String(u?.bannerId||"1").trim()||"1";O.set("banner",h)}else if(I==="CATEGORY"){let h=String(u?.category||"").trim(),V=String(u?.searchQuery||"").trim(),$=String(u?.sort||"").trim();if(h&&h!=="all")O.set("category",h);if(V)O.set("q",V);if($)O.set("sort",$)}let f=qu(u?.voucherCode);if(f)O.set("voucher",f);if(u?.openCheckout&&I==="ITEM")O.set("checkout","1");let y=O.toString();return y?`${i}/?${y}`:`${i}/`}function ju(u={}){let n=Array.isArray(u.catalogItems)?u.catalogItems:[],i=Array.isArray(u.banners)?u.banners:[],I=i.find((O)=>O?.enabled)||i[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:I?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function a(u){let n=ju(u);if(!u.linkGen||typeof u.linkGen!=="object")u.linkGen=n;let i=u.linkGen;if(!i.itemName&&!i._itemEdited&&n.itemName)i.itemName=n.itemName;if(!i.bannerId&&n.bannerId)i.bannerId=n.bannerId;return i}async function Tu(u,n="Copied to clipboard"){try{await navigator.clipboard.writeText(u),E(n,"success")}catch{E("Copy failed; select URL manually","warning")}}function Si(u){let n="=".repeat((4-u.length%4)%4),i=(u+n).replace(/-/g,"+").replace(/_/g,"/"),I=window.atob(i),O=new Uint8Array(I.length);for(let f=0;f<I.length;++f)O[f]=I.charCodeAt(f);return O}function Wu(u){if(!u)return"";let n=new Uint8Array(u),i="";for(let I=0;I<n.byteLength;I++)i+=String.fromCharCode(n[I]);return window.btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Pi(u){return new Promise((n,i)=>{let I=new FileReader;I.onload=()=>{let O=String(I.result||""),f=O.indexOf(","),y=f>=0?O.slice(f+1):O;n({imageBase64:y,imageMimetype:u.type,previewUrl:O})},I.onerror=()=>i(new Error("Failed reading image file")),I.readAsDataURL(u)})}async function Cn(u,n={}){if(!u)throw new Error("No file selected");if(!Mi.has(u.type))throw new Error("Image must be JPEG, PNG, or WebP");if(u.size>Cu)throw new Error("Image exceeds 5 MB limit");let i=Math.max(320,Number(n.maxDimension)||1280),I=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let O="";try{O=URL.createObjectURL(u);let f=await new Promise((V,$)=>{let H=new Image;H.onload=()=>V(H),H.onerror=()=>$(new Error("Image decode failed")),H.src=O}),y=f.naturalWidth||f.width||0,h=f.naturalHeight||f.height||0;if(y>0&&h>0){let V=Math.min(1,i/Math.max(y,h)),$=Math.max(1,Math.round(y*V)),H=Math.max(1,Math.round(h*V)),d=V<1,z=document.createElement("canvas");z.width=$,z.height=H;let A=z.getContext("2d");if(A){A.imageSmoothingEnabled=!0,A.imageSmoothingQuality="high",A.drawImage(f,0,0,$,H);let N=z.toDataURL("image/webp",I);if(N.startsWith("data:image/webp;base64,")){let x=N.slice(23),Y=Math.floor(x.length*3/4);if((d||Y<u.size*0.95)&&Y<=Cu)return{imageBase64:x,imageMimetype:"image/webp",previewUrl:N}}}}}catch{}finally{if(O)URL.revokeObjectURL(O)}}return Pi(u)}function Bi(){if(typeof navigator==="undefined")return"Admin Browser";let u=navigator.userAgent||"";if(/Android/i.test(u))return"Android PWA";if(/iPhone|iPad/i.test(u))return"iOS Device";if(/Linux/i.test(u))return"Linux Desktop";if(/Windows/i.test(u))return"Windows Desktop";if(/Mac/i.test(u))return"Mac Desktop";return"Admin Browser"}async function mi(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let u=await navigator.serviceWorker.getRegistration();if(!u)return null;let n=await u.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function G(u){let[n,i,I,O,f,y,h,V,$,H,d,z,A]=await Promise.allSettled([q("/api/accounts?includeArchived=true"),q("/api/admin/maintenance"),q("/api/vouchers/status"),q("/api/vouchers"),q("/api/banners/admin"),q("/api/catalog"),q("/api/admin/push/vapid-public-key"),q("/api/admin/push/subscriptions"),mi(),q("/api/admin/theme"),q("/api/admin/catalog/minecoins"),q("/api/admin/catalog/hive"),q("/api/admin/hive-sale")]),{state:N}=u;if(n.status==="fulfilled")N.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],N.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(i.status==="fulfilled")N.maintenance=i.value.maintenance||{active:!1,reason:null};if(I.status==="fulfilled")N.globalDiscount=Number(I.value.discountPercent)||0;if(O.status==="fulfilled")N.vouchers=Array.isArray(O.value.vouchers)?O.value.vouchers:[];if(f.status==="fulfilled")N.banners=Array.isArray(f.value.banners)?f.value.banners:[];if(y.status==="fulfilled")N.catalogItems=Array.isArray(y.value.items)?y.value.items:[];if(h.status==="fulfilled")N.vapid={publicKey:h.value.publicKey||"",configured:Boolean(h.value.configured)};if(V.status==="fulfilled")N.pushSubscriptions=Array.isArray(V.value.subscriptions)?V.value.subscriptions:[];if($.status==="fulfilled")N.localPushEndpoint=$.value;if(H.status==="fulfilled")N.storefrontTheme=H.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(d.status==="fulfilled")N.minecoinProducts=Array.isArray(d.value.products)?d.value.products:[],N.minecoinsError=null;else N.minecoinsError=d.reason?.message||"Failed loading Minecoins catalog";if(z.status==="fulfilled")N.adminHiveItems=Array.isArray(z.value.items)?z.value.items:[],N.adminHiveSummary=z.value.summary||null,N.adminHiveError=null;else N.adminHiveError=z.reason?.message||"Failed loading Hive catalog";if(A.status==="fulfilled"&&A.value?.hiveSale)N.hiveEventSale=A.value.hiveSale}function bi(u){let n=Boolean(u.showArchivedAccounts),i=u.accounts.filter((f)=>n?!0:f.status!=="RETIRED"&&f.status!=="BANNED"),I=u.accountsSummary?.totalTokens??0,O=u.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${K(I)} tok</strong>
              &middot; ${O} archived
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-accounts" class="btn btn-sm btn-secondary" ${u.accountsRefreshing?"disabled":""}>
              ${u.accountsRefreshing?"Syncing...":"Refresh All"}
            </button>
            <button type="button" id="btn-add-account" class="btn btn-sm btn-primary">+ Add MS Account</button>
          </div>
        </div>

        <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Show Archived (Retired / Banned)</span>
          ${U({id:"switch-show-archived",checked:n,label:"Show Archived Accounts"})}
        </div>

        ${i.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${i.map((f)=>{let y=f.status==="RETIRED"||f.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${y?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${k(f.gamertag)}</strong>
                                      ${I0(f.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${k(D0(f.lastSyncedAt))}
                                      ${f.costumeTokens>0?` &middot; ${K(f.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${f.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${k(f.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${K(f.tokenBalance)} tok</strong>
                                </div>
                                ${!y?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${k(f.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${k(f.id)}" class="btn btn-sm btn-secondary">${f.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${k(f.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${k(f.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${k(Q(f.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function ri(u){let n=u.maintenance||{active:!1,reason:null},I=[0,5,10,15,20,25,30].map((O)=>({value:String(O),label:`${O}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${n.active?`Active (${k(n.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${U({id:"switch-maintenance",checked:Boolean(n.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${k(n.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${n.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${k(Q(n.nextScheduledSyncAt))} (${k(n.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(u.globalDiscount)||0}%</strong>
          </div>
          ${L({options:I,value:String(u.globalDiscount||0),action:"set-discount"})}
          <form id="form-custom-discount" style="display:flex;gap:8px;align-items:center;">
            <input id="input-custom-discount" type="number" min="0" max="90" value="${Number(u.globalDiscount)||0}" class="field-input mono" style="max-width:120px;" />
            <button type="submit" class="btn btn-sm btn-secondary">Apply % (0–90)</button>
          </form>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" id="btn-sync-catalog" class="btn btn-secondary" style="flex:1;">Sync Hive Catalog</button>
          <button type="button" id="btn-sync-marketplace" class="btn btn-secondary" style="flex:1;">Sync Marketplace Images</button>
        </div>
      </div>
    `}function Ri(u){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${u.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${u.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${u.vouchers.map((n)=>{let i=n.discountType==="PERCENT"?`${n.discountValue}%`:T(n.discountValue),I=n.maxUses?`${n.usedCount}/${n.maxUses}`:`${n.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${k(n.code)}</strong>
                                      <span class="badge badge-accent mono">${k(i)}</span>
                                      <span class="badge ${n.active?"badge-success":"badge-muted"}">${n.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${k(I)}
                                      ${n.expiresAt?` &middot; Expires ${k(Q(n.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${U({checked:Boolean(n.active),label:`Toggle voucher ${n.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${k(n.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${k(X0({targetMode:"VOUCHER_ONLY",voucherCode:n.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${k(n.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${k(n.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function li(u){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Banners</h3>
            <div style="font-size:12px;color:var(--text-muted);">${u.banners.length} promo banner(s) on storefront carousel</div>
          </div>
          <button type="button" id="btn-new-banner" class="btn btn-sm btn-primary">+ New Banner</button>
        </div>

        <!-- Banners List -->
        ${u.banners.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No carousel banners configured yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${u.banners.map((n)=>`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${n.resolvedImageUrl?`<img src="${k(n.resolvedImageUrl)}" alt="${k(n.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${k(n.title)}</strong>
                                      ${n.badge?`<span class="badge badge-accent">${k(n.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${k(n.actionType)}${n.actionValue?`: ${k(n.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${U({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${k(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${k(X0({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${k(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${k(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function ti(u){let n=a(u),i=Ku.some((g)=>g.value===n.targetMode)?n.targetMode:"ITEM",I=Array.isArray(u.catalogItems)?u.catalogItems:[],O=Array.isArray(u.banners)?u.banners:[],f=Array.isArray(u.vouchers)?u.vouchers:[],y=String(n.itemSearch||"").trim().toLowerCase(),h=y?I.filter((g)=>String(g?.name||"").toLowerCase().includes(y)):I,V=h.length>0?h.slice(0,60).map((g)=>({value:g.name,label:`${g.name} (${g.tokenCost} tok)`})):[{value:"",label:I.length===0?"Catalog not loaded yet":"No matching catalog items"}],$=[{value:"1",label:"First Active Banner (1)"},...O.map((g)=>({value:g.id,label:`#${g.sortOrder} · ${g.title}${g.enabled?"":" (DISABLED)"}`}))],H=new Set;for(let g of I){let W=String(g?.categoryId||g?.category||"").trim().toLowerCase();if(W)H.add(W)}let d=[{value:"",label:"All Categories"},...Array.from(H).sort().map((g)=>({value:g,label:g.charAt(0).toUpperCase()+g.slice(1)}))],z=[...f].sort((g,W)=>Number(Boolean(W?.active))-Number(Boolean(g?.active))),A=[{value:"",label:"No voucher"},...z.map((g)=>{let W=g.discountType==="PERCENT"?`${g.discountValue}%`:T(g.discountValue);return{value:g.code,label:`${g.code} (${W})${g.active?"":" · INACTIVE"}`}})],N=qu(n.voucherCode);if(N&&!A.some((g)=>g.value===N))A.push({value:N,label:`${N} (Custom)`});let x=X0(n),Y="";if(i==="ITEM")Y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${k(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${J({id:"lg-item-select",options:V,value:n.itemName||V[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${k(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(i==="BANNER")Y=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${J({id:"lg-banner-select",options:$,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(i==="CATEGORY")Y=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${J({id:"lg-category-select",options:d,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${k(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${J({id:"lg-sort-select",options:wi,value:n.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else Y=`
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
          ${L({options:Ku,value:i,action:"lg-mode"})}
        </div>

        ${Y}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${J({id:"lg-voucher-select",options:A,value:N,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${k(n.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${i==="ITEM"?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${U({id:"lg-switch-checkout",checked:Boolean(n.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${k(x)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${k(x)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function ai(u){let n=V0(),i=u.vapid||{configured:!1,publicKey:""},I=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,O=Boolean(u.localPushEndpoint);return`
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
            ${U({id:"switch-store-theme",checked:n==="light",label:"Light Theme"})}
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
                ${!i.configured?"Server VAPID keys not configured":!I?"Browser PushManager unavailable":O?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${U({id:"switch-push-device",checked:O,label:"Toggle Push Alerts on This Device",disabled:!i.configured||!I||Boolean(u.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${u.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':u.pushSubscriptions.map((f)=>{let y=u.localPushEndpoint&&f.endpoint===u.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${k(f.deviceLabel)}</strong>
                                      ${y?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${k(f.lastUsedAt?D0(f.lastUsedAt):D0(f.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${k(f.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!i.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var ei=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function Xu(u){let n=String(u||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function nI(u){let n=u.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},i=String(n.event||"default").toLowerCase(),I=n.fxEnabled!==!1;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${k(i.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${ei.map((O)=>{let f=i===O.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${k(O.value)}"
                  class="theme-option-card ${f?"is-selected":""}"
                  aria-pressed="${f?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${O.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${O.icon} ${k(O.label)}</strong>
                    ${f?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${k(O.desc)}</div>
                </button>
              `}).join("")}
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:13px;font-weight:700;">Seasonal Particle FX (Adaptive 1GB RAM)</div>
            <div style="font-size:11.5px;color:var(--text-muted);">
              ${I?"Enabled — automatically scales down on low-RAM phones":"Disabled — static seasonal decor only"}
            </div>
          </div>
          ${U({id:"switch-sf-theme-fx",checked:I,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function uI(u){let n=Array.isArray(u.minecoinProducts)?u.minecoinProducts:[],i=n.filter((I)=>I.active&&I.availabilityStatus==="AVAILABLE").length;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Custom Minecoins Catalog</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              ${n.length} product(s) configured &middot; ${i} live on <span class="mono">Top Up Minecoins</span>
            </div>
          </div>
          <button type="button" id="btn-new-minecoin" class="btn btn-sm btn-primary">+ New Minecoins</button>
        </div>

        ${u.minecoinsError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${k(u.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:n.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.map((I)=>{let O=I.originalPrice>I.rupiahPrice&&I.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${I.resolvedImageUrl?`<img src="${k(I.resolvedImageUrl)}" alt="${k(I.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${k(I.name)}</strong>
                                        ${I.badge?`<span class="badge badge-accent">${k(I.badge)}</span>`:""}
                                        ${Xu(I.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${I.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${K(I.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${T(I.rupiahPrice)}</strong>
                                        ${O?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${T(I.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${U({checked:Boolean(I.active&&I.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${I.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${k(I.id)}"`})}
                                    <button type="button" data-mc-edit="${k(I.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${k(I.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function iI(u){let n=Array.isArray(u.adminHiveItems)?u.adminHiveItems:[],i=u.adminHiveSummary||{total:n.length,active:n.filter(($)=>$.active&&$.availabilityStatus==="AVAILABLE").length,expired:n.filter(($)=>$.availabilityStatus==="EXPIRED").length,soldOut:n.filter(($)=>$.availabilityStatus==="SOLD_OUT").length,hidden:n.filter(($)=>$.availabilityStatus==="HIDDEN").length,customized:n.filter(($)=>$.hasCustomImage||$.customName||$.customCategory||$.customNote).length},I=u.hiveCatalogFilter||"ALL",O=String(u.hiveCatalogSearch||"").trim().toLowerCase(),f=Number(u.hiveCatalogLimit)||24,y=n.filter(($)=>{if(I==="AVAILABLE"&&!($.active&&$.availabilityStatus==="AVAILABLE"))return!1;if(I==="EXPIRED"&&$.availabilityStatus!=="EXPIRED")return!1;if(I==="SOLD_OUT"&&$.availabilityStatus!=="SOLD_OUT")return!1;if(I==="HIDDEN"&&$.availabilityStatus!=="HIDDEN")return!1;if(I==="CUSTOMIZED"&&!($.hasCustomImage||$.customName||$.customCategory||$.customNote))return!1;if(O){if(!`${$.name} ${$.displayName||""} ${$.category} ${$.effectiveCategory||""} ${$.customNote||""}`.toLowerCase().includes(O))return!1}return!0}),h=y.slice(0,f),V=[{value:"ALL",label:`All (${i.total})`},{value:"AVAILABLE",label:`Live (${i.active})`},{value:"EXPIRED",label:`Expired (${i.expired})`},{value:"SOLD_OUT",label:`Sold Out (${i.soldOut})`},{value:"HIDDEN",label:`Hidden (${i.hidden})`},{value:"CUSTOMIZED",label:`Customized (${i.customized})`}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${y.length} shown</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input
            id="input-hive-catalog-search"
            type="search"
            class="field-input"
            value="${k(u.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${L({options:V,value:I,action:"hive-cat-filter"})}
        </div>

        ${u.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${k(u.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:h.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${h.map(($)=>{let H=Boolean($.hasCustomImage||$.customName||$.customCategory||$.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!$.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${$.resolvedImageUrl?`<img src="${k($.resolvedImageUrl)}" alt="${k($.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${k($.displayName)}</strong>
                                      ${Xu($.availabilityStatus)}
                                      ${H?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${$.customName?`<span class="mono">Hive: ${k($.name)}</span> &middot; `:""}
                                      <span>${k($.effectiveCategory)}</span> &middot;
                                      <span class="mono">${K($.tokenCost)} tok</span> &middot;
                                      <span class="mono">${T($.rupiahPrice)}</span>
                                      ${$.soldCount>0?` &middot; ${K($.soldCount)} sold`:""}
                                    </div>
                                    ${$.deactivatedAt&&$.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${k(Q($.deactivatedAt))}</div>`:""}
                                    ${$.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${k($.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${k($.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                   </div>`}

        ${y.length>h.length?`<button type="button" id="btn-hive-catalog-more" class="btn btn-sm btn-secondary">
                     Show more (${y.length-h.length} remaining)
                   </button>`:""}
      </div>
    `}function pu(u){let n=Math.max(0,Math.floor(Number(u)||0)),i=Math.floor(n/86400),I=Math.floor(n%86400/3600),O=Math.floor(n%3600/60);if(i>0)return`${i}d ${I}h`;if(I>0)return`${I}h ${O}m`;return`${O}m ${n%60}s`}function Zu(u){let n=String(u.level||"info").toLowerCase(),i=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",I=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",O=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",f="";try{f=new Date(u.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{f=String(u.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${k(f)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${I};color:${O};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${k(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":i};white-space:pre-wrap;word-break:break-word;flex:1;">${k(u.message||"")}</span>
    </div>`}function II(u){let n=Array.isArray(u.serverLogs)?u.serverLogs:[],i=u.serverLogsLevel||"all",I=(u.serverLogsQuery||"").trim().toLowerCase(),O=Boolean(u.serverLogsLive),f=u.serverLogsMeta||null,y=n.filter((V)=>{if(i!=="all"&&String(V.level||"info").toLowerCase()!==i)return!1;if(I&&!String(V.message||"").toLowerCase().includes(I))return!1;return!0}),h=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${O?"badge-success":"badge-muted"}">${O?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${f?`Uptime ${k(pu(f.uptimeSec))} · RAM ${k(String(f.memoryMb??"-"))} MB · ${k(String(f.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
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
            ${L({options:h,value:i,action:"logs-level"})}
          </div>
          <input
            id="input-logs-search"
            type="search"
            class="field-input mono"
            value="${k(u.serverLogsQuery||"")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${u.serverLogsError?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${k(u.serverLogsError)}</div>`:""}

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${y.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${u.serverLogsLoading?"Loading server logs...":n.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:y.map(Zu).join("")}
        </div>
      </div>
    `}function OI(u){let n=u.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},i=Array.isArray(n.itemNames)?n.itemNames:[],I=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},O=new Set(i.map((z)=>String(z).toLowerCase())),f=Array.isArray(u.adminHiveItems)&&u.adminHiveItems.length>0?u.adminHiveItems.filter((z)=>z.active):Array.isArray(u.catalogItems)?u.catalogItems:[],y=new Map(f.map((z)=>[String(z.name||"").toLowerCase(),z])),h=String(u.hiveSaleSearch||"").trim().toLowerCase(),V=h?f.filter((z)=>String(z.name||"").toLowerCase().includes(h)):f,$=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],H=[20,25,33,50],d=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0)));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Sale (Display Harga Normal &amp; Diskon Event)</h3>
              <span class="badge ${n.enabled&&i.length>0?"badge-warning":"badge-muted"}">
                ${n.enabled&&i.length>0?`LIVE · -${d}% (${i.length} item)`:"OFF"}
              </span>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Khusus tampilan frontend saja (harga asli backend/QRIS tetap 100% dari token hasil sync gibot, mis. 7 tok / 15 tok).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${U({id:"switch-hive-sale-showcase",checked:n.showShowcase!==!1,label:"Etalase Promo"})}
            ${U({id:"switch-hive-sale-enabled",checked:Boolean(n.enabled),label:"Enable Hive Event Sale"})}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${k(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${$.map((z)=>`<button type="button" data-hive-sale-preset-name="${k(z)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${k(z)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${d}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${H.map((z)=>`<button type="button" data-hive-sale-preset-pct="${z}" class="btn btn-sm ${d===z?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${z}%</button>`).join("")}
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
              value="${k(n.showcaseSubtitle||"")}"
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
            <strong style="font-size:12.5px;">Item Terpilih &amp; Custom Harga Normal Display (${i.length} item)</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" id="btn-hive-sale-select-ranks" class="btn btn-sm btn-secondary" style="font-size:11px;">+ Semua Rank</button>
              <button type="button" id="btn-hive-sale-clear-items" class="btn btn-sm btn-ghost" style="font-size:11px;">Hapus Pilihan</button>
            </div>
          </div>

          ${i.length>0?`<div style="display:flex;flex-direction:column;gap:8px;">
                       ${i.map((z)=>{let A=y.get(String(z).toLowerCase())||null,N=A?.tokenCost??null,x=Number(A?.originalPrice)||0,Y=Number(A?.rupiahPrice)||0,g=x>0&&d>0&&d<80?Math.round(x/(1-d/100)/1000)*1000:x,W=I[z]??I[Object.keys(I).find((s)=>s.toLowerCase()===z.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${k(z)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${N!==null?`Synced: ${N} tok · `:""}${Y>0?`Real Zwush: ${T(Y)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${k(z)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${W!==""&&Number(W)>0?Number(W):""}"
                                         placeholder="${g>0?`Auto ${g}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${k(z)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item dipilih. Klik "+ Semua Rank" atau pilih item dari daftar di bawah.</div>'}

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${k(u.hiveSaleSearch||"")}"
            placeholder="Cari item Hive untuk ditambahkan (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:160px;overflow-y:auto;padding-top:2px;">
            ${V.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':V.slice(0,60).map((z)=>{let A=O.has(String(z.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${k(z.name)}" class="btn btn-sm ${A?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${A?"✓ ":"+ "}${k(z.displayName||z.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Kosongkan Harga Normal untuk hitung otomatis dari % event. Harga jual asli QRIS tetap dari backend (tidak pernah diubah).
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Diskon Event</button>
        </div>
      </div>
    `}function Gu(u){let{state:n}=u;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Seasonal theme, Hive event sales, Minecoins catalog, Hive item customizer, GiftAccounts, vouchers, banners &amp; live logs</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${p.refresh}<span>Refresh All</span>
          </button>
        </div>

        ${nI(n)}

        ${OI(n)}

        <div class="grid-2">
          ${bi(n)}
          ${ri(n)}
        </div>

        ${uI(n)}

        ${iI(n)}

        <div class="grid-2">
          ${Ri(n)}
          ${li(n)}
        </div>

        ${ti(n)}

        ${II(n)}

        ${ai(n)}
      </div>
    `}function fI(u){v(`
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
        `,async(n)=>{let i=n.querySelector("#ms-login-status");try{let I=await _("/api/accounts/login",{});if(!n.isConnected)return;let O=I.fullUrl||I.verificationUri||"https://www.microsoft.com/link",f=typeof I.loginBrowserUrl==="string"&&I.loginBrowserUrl?I.loginBrowserUrl:"";i.innerHTML=`
                  ${f?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${k(f)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${k(I.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${k(O)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${f?"btn-secondary":"btn-primary"}">${f?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(f),E("Proxied login link copied","success")}catch{E("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(I.userCode||""),E("Device code copied","success")}catch{E("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await G(u),u.render(),j(),E("Accounts refreshed","success")})}catch(I){if(!n.isConnected)return;i.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${k(I?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function _u(u,n){let i=Boolean(u),I=u?.discountType||"PERCENT",O=u?Boolean(u.active):!0,f=z0(u?.expiresAt),y=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${i?`Edit Voucher ${k(u.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${k(u?.code||"")}" ${i?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${L({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:I,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${I==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${k(u?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${u?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${k(f)}" />
        </label>

        ${i?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${U({id:"v-active-switch",checked:O,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${i?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;v(y,(h)=>{let V=h.querySelector("#v-val-label");S(h,"v-type",($)=>{if(I=$,V)V.textContent=I==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),h.querySelector("#v-active-switch")?.addEventListener("click",($)=>{O=!O,$.currentTarget.setAttribute("aria-checked",O?"true":"false")}),h.querySelector("#voucher-modal-form")?.addEventListener("submit",async($)=>{$.preventDefault();let H=h.querySelector("#v-code").value.trim().toUpperCase(),d=Number(h.querySelector("#v-val").value),z=h.querySelector("#v-max").value.trim(),A=h.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(H)){E("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(I==="PERCENT"&&(d<1||d>90)){E("Percentage discount must be 1–90%","error");return}if(I==="FLAT"&&d<1000){E("Flat discount must be at least Rp 1.000","error");return}let N={discountType:I,discountValue:d,maxUses:z?Number(z):null,expiresAt:A?new Date(A).toISOString():null},x=h.querySelector("#v-submit");x.disabled=!0;try{if(i)await m(`/api/vouchers/${encodeURIComponent(H)}`,{...N,active:O}),E(`Updated voucher ${H}`,"success");else await _("/api/vouchers",{code:H,...N}),E(`Created voucher ${H}`,"success");j(),await G(n),n.render()}catch(Y){E(Y?.message||"Failed saving voucher","error"),x.disabled=!1}})})}function Ju(u,n){let i=Boolean(u),I=u?.actionType||"NONE",O=u?Boolean(u.enabled):!0,f=u?.imageUrl?"url":"upload",y=null,h=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],V=(n.state.catalogItems||[]).map((H)=>({value:H.name,label:`${H.name} (${H.tokenCost} tok)`})),$=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${i?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${k(u?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${k(u?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${k(u?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${k(u?.ctaLabel||"")}" placeholder="Lihat Item Promo" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${u?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${J({id:"b-action-type",options:h,value:I,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${k(u?.actionValue||"")}" placeholder="${I==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${I==="EVENT_SALE"||I==="NONE"?"disabled":""} />
            ${V.length>0?`<div id="b-item-picker-wrap" style="display:${I==="ITEM"?"block":"none"};margin-top:4px;">
                         ${J({id:"b-item-picker",options:V,value:u?.actionValue||V[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${i?"(leave blank to keep current)":"(required)"}</span>
            ${L({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:f,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${f==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${f==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${k(u?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${U({id:"b-enabled-switch",checked:O,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${i?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;v($,(H)=>{let d=H.querySelector("#b-item-picker-wrap"),z=H.querySelector("#b-action-val"),A=H.querySelector("#b-img-upload-box"),N=H.querySelector("#b-img-url-box"),x=o(H,(Y,g)=>{if(Y==="set-banner-act"){if(I=g,d)d.style.display=I==="ITEM"?"block":"none";if(z){let W=I==="NONE"||I==="EVENT_SALE";if(z.disabled=W,z.placeholder=I==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",W)z.value=""}}else if(Y==="pick-banner-item"&&z)z.value=g});return S(H,"b-img-mode",(Y)=>{if(f=Y,A)A.style.display=f==="upload"?"block":"none";if(N)N.style.display=f==="url"?"block":"none"}),H.querySelector("#b-img-file")?.addEventListener("change",async(Y)=>{let g=Y.target.files?.[0];if(!g){y=null;return}try{y=await Cn(g),E(`Image ready (${Math.round(g.size/1024)} KB)`,"info")}catch(W){y=null,Y.target.value="",E(W?.message||"Invalid image","error")}}),H.querySelector("#b-enabled-switch")?.addEventListener("click",(Y)=>{O=!O,Y.currentTarget.setAttribute("aria-checked",O?"true":"false")}),H.querySelector("#banner-modal-form")?.addEventListener("submit",async(Y)=>{Y.preventDefault();let g={title:H.querySelector("#b-title").value.trim(),subtitle:H.querySelector("#b-subtitle").value.trim()||null,badge:H.querySelector("#b-badge").value.trim()||null,ctaLabel:H.querySelector("#b-cta").value.trim()||null,actionType:I,actionValue:I==="NONE"||I==="EVENT_SALE"?null:z.value.trim()||null,sortOrder:Number(H.querySelector("#b-sort").value)||0,enabled:O};if(f==="upload"){if(y)g.imageBase64=y.imageBase64,g.imageMimetype=y.imageMimetype;else if(!i){E("Please upload a banner image or switch to HTTPS URL","error");return}}else{let s=H.querySelector("#b-img-url").value.trim();if(s)g.imageUrl=s;else if(!i){E("Please enter an https:// image URL","error");return}}let W=H.querySelector("#b-submit");W.disabled=!0;try{if(i)await m(`/api/banners/${encodeURIComponent(u.id)}`,g),E("Banner updated","success");else await _("/api/banners",g),E("Banner created","success");j(),await G(n),n.render()}catch(s){E(s?.message||"Failed saving banner","error"),W.disabled=!1}}),x})}async function yI(u){let{state:n}=u;if(!("serviceWorker"in navigator)||!("PushManager"in window)){E("Web Push is not supported in this browser","error");return}n.pushBusy=!0,u.render();try{let i=await navigator.serviceWorker.ready,I=await i.pushManager.getSubscription();if(I){let O=I.endpoint;await I.unsubscribe();let f=n.pushSubscriptions.find((y)=>y.endpoint===O);if(f)await i0(`/api/admin/push/subscriptions/${encodeURIComponent(f.id)}`);n.localPushEndpoint=null,E("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){E("Notification permission denied by browser","warning");return}let f=n.vapid?.publicKey;if(!f){E("VAPID public key is not configured on backend","error");return}let y=await i.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Si(f)}),h=Wu(y.getKey("p256dh")),V=Wu(y.getKey("auth"));await _("/api/admin/push/subscribe",{endpoint:y.endpoint,keys:{p256dh:h,auth:V},deviceLabel:Bi(),userAgent:navigator.userAgent}),n.localPushEndpoint=y.endpoint,E("Web Push enabled on this device","success")}await G(u)}catch(i){E(i?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,u.render()}}async function hI(u,n,i){let I=i.state.accounts.find((O)=>O.id===u);if(!I)return;if(n==="refresh"){try{await _(`/api/accounts/${encodeURIComponent(u)}/refresh`,{}),E(`Refreshed ${I.gamertag}`,"success"),await G(i),i.render()}catch(O){E(O?.message||`Failed refreshing ${I.gamertag}`,"error")}return}if(n==="toggle"){let O=I.status==="DISABLED"?"ACTIVE":"DISABLED";try{await m(`/api/accounts/${encodeURIComponent(u)}`,{status:O}),E(`${I.gamertag} set to ${O}`,"success"),await G(i),i.render()}catch(f){E(f?.message||"Failed updating account status","error")}return}if(n==="retire"){M({title:`Archive ${I.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:O})=>{await _(`/api/accounts/${encodeURIComponent(u)}/retire`,O?{note:O}:{}),E(`${I.gamertag} archived (RETIRED)`,"info"),await G(i),i.render()}});return}if(n==="ban")M({title:`Ban ${I.gamertag} (BANNED)?`,message:`Marks ${I.gamertag} BANNED, zeros its token balance (${I.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:O})=>{await _(`/api/accounts/${encodeURIComponent(u)}/ban`,O?{note:O}:{}),E(`${I.gamertag} marked BANNED`,"info"),await G(i),i.render()}})}function Qu(u,n){let i=u.querySelector("#store-view-root");if(!i)return()=>{};let I=()=>{let z=a(n.state),A=X0(z),N=i.querySelector("#lg-url-preview");if(N)N.textContent=A;let x=i.querySelector("#btn-lg-open");if(x)x.setAttribute("href",A)},O=o(i,(z,A)=>{let N=a(n.state);if(z==="lg-set-item"){N.itemName=A||"",N._itemEdited=!0;let x=i.querySelector("#lg-item-input");if(x)x.value=N.itemName;I()}else if(z==="lg-set-banner")N.bannerId=A||"1",I();else if(z==="lg-set-category")N.category=A||"",I();else if(z==="lg-set-sort")N.sort=A||"",I();else if(z==="lg-set-voucher"){N.voucherCode=A||"";let x=i.querySelector("#lg-voucher-input");if(x)x.value=N.voucherCode;I()}});S(i,"lg-mode",(z)=>{let A=a(n.state);A.targetMode=z||"ITEM",n.render()}),i.querySelector("#lg-item-search")?.addEventListener("input",(z)=>{let A=a(n.state),N=z.target.selectionStart,x=z.target.selectionEnd;A.itemSearch=z.target.value,n.render();let Y=u.querySelector("#lg-item-search");if(Y){if(Y.focus(),N!==null&&x!==null)Y.setSelectionRange(N,x)}}),i.querySelector("#lg-item-input")?.addEventListener("input",(z)=>{let A=a(n.state);A.itemName=z.target.value,A._itemEdited=!0,I()}),i.querySelector("#lg-search-input")?.addEventListener("input",(z)=>{let A=a(n.state);A.searchQuery=z.target.value,I()}),i.querySelector("#lg-voucher-input")?.addEventListener("input",(z)=>{let A=a(n.state);A.voucherCode=z.target.value,I()}),i.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let z=a(n.state);z.openCheckout=!z.openCheckout,n.render()}),i.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let z=X0(a(n.state));Tu(z,"Storefront link copied")}),i.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=ju(n.state),n.render()}),i.querySelectorAll("[data-copy-store-url]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-copy-store-url");if(A)Tu(A,"Storefront link copied")})}),i.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await G(n),n.render(),E("Store settings synced","success")}catch(z){E(z?.message||"Refresh failed","error")}}),i.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let z=await _("/api/accounts/refresh-all?includeArchived=true",{});E(`Refreshed ${z.refreshed??0} account(s)${z.failed?` (${z.failed} failed)`:""}`,"success"),await G(n)}catch(z){E(z?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),i.querySelector("#btn-add-account")?.addEventListener("click",()=>{fI(n)}),i.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),i.querySelectorAll("[data-acc-act]").forEach((z)=>{z.addEventListener("click",()=>{hI(z.getAttribute("data-acc-id"),z.getAttribute("data-acc-act"),n)})}),i.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let z=!n.state.maintenance?.active,A=i.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let N=await _("/api/admin/maintenance",{active:z,reason:A});n.state.maintenance=N.maintenance,n.render(),E(`Maintenance mode ${z?"ON":"OFF"}`,z?"warning":"success")}catch(N){E(N?.message||"Failed updating maintenance","error")}}),i.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let z=Boolean(n.state.maintenance?.active),A=i.querySelector("#input-maint-reason")?.value.trim()||"";try{let N=await _("/api/admin/maintenance",{active:z,reason:A});n.state.maintenance=N.maintenance,n.render(),E("Maintenance reason saved","success")}catch(N){E(N?.message||"Failed saving reason","error")}});let f=async(z)=>{let A=Math.trunc(Number(z));if(!Number.isFinite(A)||A<0||A>90){E("Discount must be 0% to 90%","error");return}try{let N=await _("/api/vouchers/discount",{percent:A});n.state.globalDiscount=Number(N.discountPercent??A),n.render(),E(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(N){E(N?.message||"Failed setting discount","error")}};i.querySelectorAll("[data-pill-action='set-discount']").forEach((z)=>{z.addEventListener("click",()=>{f(z.getAttribute("data-pill-val"))})}),i.querySelector("#form-custom-discount")?.addEventListener("submit",(z)=>{z.preventDefault();let A=i.querySelector("#input-custom-discount")?.value;f(A)}),i.querySelector("#btn-sync-catalog")?.addEventListener("click",async(z)=>{let A=z.currentTarget;A.disabled=!0;try{let N=await q("/api/catalog/sync");E(N.message||"Catalog sync started","success")}catch(N){E(N?.message||"Catalog sync failed","error")}finally{A.disabled=!1}}),i.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(z)=>{let A=z.currentTarget;A.disabled=!0;try{await _("/api/catalog/sync-marketplace",{}),E("Marketplace images enriched","success"),await G(n),n.render()}catch(N){E(N?.message||"Marketplace sync failed","error")}finally{A.disabled=!1}}),i.querySelector("#btn-new-voucher")?.addEventListener("click",()=>_u(null,n)),i.querySelectorAll("[data-voucher-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-voucher-edit"),N=n.state.vouchers.find((x)=>x.code===A);if(N)_u(N,n)})}),i.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-voucher-code"),N=n.state.vouchers.find((x)=>x.code===A);if(!N)return;try{await m(`/api/vouchers/${encodeURIComponent(A)}`,{active:!N.active}),E(`Voucher ${A} ${!N.active?"activated":"deactivated"}`,"success"),await G(n),n.render()}catch(x){E(x?.message||"Failed toggling voucher","error")}})}),i.querySelectorAll("[data-voucher-del]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-voucher-del");M({title:`Delete Voucher ${A}?`,message:`Permanently deletes voucher ${A} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await i0(`/api/vouchers/${encodeURIComponent(A)}`),E(`Voucher ${A} deleted`,"info"),await G(n),n.render()}})})}),i.querySelector("#btn-new-banner")?.addEventListener("click",()=>Ju(null,n)),i.querySelectorAll("[data-banner-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-banner-edit"),N=n.state.banners.find((x)=>x.id===A);if(N)Ju(N,n)})}),i.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-banner-id"),N=n.state.banners.find((x)=>x.id===A);if(!N)return;try{await m(`/api/banners/${encodeURIComponent(A)}`,{enabled:!N.enabled}),E(`Banner "${N.title}" ${!N.enabled?"enabled":"disabled"}`,"success"),await G(n),n.render()}catch(x){E(x?.message||"Failed updating banner","error")}})}),i.querySelectorAll("[data-banner-del]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-banner-del"),N=n.state.banners.find((x)=>x.id===A);M({title:`Delete Banner "${N?.title||A}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await i0(`/api/banners/${encodeURIComponent(A)}`),E("Banner deleted","info"),await G(n),n.render()}})})}),i.querySelector("#switch-store-theme")?.addEventListener("click",()=>{In(V0()==="light"?"dark":"light"),n.render()}),i.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),i.querySelector("#form-change-pin")?.addEventListener("submit",async(z)=>{z.preventDefault();let A=i.querySelector("#pin-current").value.trim(),N=i.querySelector("#pin-next").value.trim(),x=i.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(A)||!/^\d{4,8}$/.test(N)){E("PIN must be 4 to 8 digits","error");return}if(N!==x){E("New PIN and confirmation do not match","error");return}let Y=i.querySelector("#btn-change-pin");Y.disabled=!0;try{await _("/api/admin/auth/change-pin",{currentPin:A,newPin:N}),E("Admin PIN updated (session renewed)","success"),i.querySelector("#form-change-pin").reset()}catch(g){E(g?.message||"Failed changing PIN","error")}finally{Y.disabled=!1}}),i.querySelector("#switch-push-device")?.addEventListener("click",()=>{yI(n)}),i.querySelectorAll("[data-push-del]").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-push-del");try{await i0(`/api/admin/push/subscriptions/${encodeURIComponent(A)}`),E("Removed push subscription","info"),await G(n),n.render()}catch(N){E(N?.message||"Failed removing subscription","error")}})}),i.querySelector("#btn-send-test-push")?.addEventListener("click",async(z)=>{let A=z.currentTarget;A.disabled=!0;try{let N=await _("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});E(`Test push dispatched (${N.sent??0} sent, ${N.failed??0} failed)`,"success")}catch(N){E(N?.message||"Failed sending test push","error")}finally{A.disabled=!1}}),i.querySelectorAll("[data-sf-theme-event]").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-sf-theme-event")||"default",N=n.state.storefrontTheme?.fxEnabled!==!1;try{let x=await _("/api/admin/theme",{event:A,fxEnabled:N});n.state.storefrontTheme=x.theme||{event:A,fxEnabled:N},n.render(),E(`Storefront theme set to ${A.toUpperCase()}`,"success")}catch(x){E(x?.message||"Failed updating storefront theme","error")}})}),i.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let z=n.state.storefrontTheme?.event||"default",A=n.state.storefrontTheme?.fxEnabled===!1;try{let N=await _("/api/admin/theme",{event:z,fxEnabled:A});n.state.storefrontTheme=N.theme||{event:z,fxEnabled:A},n.render(),E(`Storefront particle FX ${A?"enabled":"disabled"}`,"success")}catch(N){E(N?.message||"Failed updating particle FX setting","error")}}),i.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>su(null,n)),i.querySelectorAll("[data-mc-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-mc-edit"),N=(n.state.minecoinProducts||[]).find((x)=>x.id===A);if(N)su(N,n)})}),i.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-mc-id"),N=(n.state.minecoinProducts||[]).find((Y)=>Y.id===A);if(!N)return;let x=!(N.active&&N.availabilityStatus==="AVAILABLE");try{await m(`/api/admin/catalog/minecoins/${encodeURIComponent(A)}`,{active:x,availabilityStatus:x?"AVAILABLE":"HIDDEN"}),E(`Minecoins "${N.name}" ${x?"published":"hidden"}`,"success"),await G(n),n.render()}catch(Y){E(Y?.message||"Failed toggling Minecoins product","error")}})}),i.querySelectorAll("[data-mc-del]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-mc-del"),N=(n.state.minecoinProducts||[]).find((x)=>x.id===A);M({title:`Delete Minecoins "${N?.name||A}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await i0(`/api/admin/catalog/minecoins/${encodeURIComponent(A)}`),E("Minecoins product deleted","info"),await G(n),n.render()}})})}),S(i,"hive-cat-filter",(z)=>{n.state.hiveCatalogFilter=z||"ALL",n.state.hiveCatalogLimit=24,n.render()}),i.querySelector("#input-hive-catalog-search")?.addEventListener("input",(z)=>{let A=z.target.selectionStart,N=z.target.selectionEnd;n.state.hiveCatalogSearch=z.target.value,n.state.hiveCatalogLimit=24,n.render();let x=u.querySelector("#input-hive-catalog-search");if(x){if(x.focus(),A!==null&&N!==null)x.setSelectionRange(A,N)}}),i.querySelector("#btn-hive-catalog-more")?.addEventListener("click",()=>{n.state.hiveCatalogLimit=(Number(n.state.hiveCatalogLimit)||24)+36,n.render()}),i.querySelectorAll("[data-hive-item-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-hive-item-edit"),N=(n.state.adminHiveItems||[]).find((x)=>x.id===A);if(N)kI(N,n)})});let y=null,h=!1,V=!1,$=()=>{let z=i.querySelector("#server-logs-terminal"),A=i.querySelector("#logs-meta-line"),N=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],x=n.state.serverLogsLevel||"all",Y=(n.state.serverLogsQuery||"").trim().toLowerCase(),g=N.filter((W)=>{if(x!=="all"&&String(W.level||"info").toLowerCase()!==x)return!1;if(Y&&!String(W.message||"").toLowerCase().includes(Y))return!1;return!0});if(A&&n.state.serverLogsMeta){let W=n.state.serverLogsMeta;A.textContent=`Uptime ${pu(W.uptimeSec)} · RAM ${W.memoryMb??"-"} MB · ${W.totalBuffered??N.length} lines buffered (secrets redacted)`}if(z){let W=z.scrollHeight-z.scrollTop-z.clientHeight<48;if(z.innerHTML=g.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${N.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:g.map(Zu).join(""),W)z.scrollTop=z.scrollHeight}},H=async({incremental:z=!1}={})=>{if(h||V)return;V=!0;try{let A=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],N=z&&A.length>0?A[A.length-1].id||0:0,x=new URLSearchParams({limit:"300"});if(N>0)x.set("after",String(N));let Y=await q(`/api/admin/logs?${x.toString()}`);if(h)return;let g=Array.isArray(Y.logs)?Y.logs:[];if(z&&N>0){if(g.length>0){let W=[...A,...g];n.state.serverLogs=W.length>600?W.slice(W.length-600):W}}else n.state.serverLogs=g;n.state.serverLogsMeta={latestId:Y.latestId||0,totalBuffered:Y.totalBuffered??n.state.serverLogs.length,uptimeSec:Y.uptimeSec??0,memoryMb:Y.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,$()}catch(A){if(!h){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=A?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,y)clearInterval(y),y=null;n.render()}}finally{V=!1}};if(n.state.serverLogsLive)H({incremental:n.state.serverLogs.length>0}),y=setInterval(()=>{if(document.visibilityState==="visible")H({incremental:!0})},2500);S(i,"logs-level",(z)=>{n.state.serverLogsLevel=z||"all",n.render()}),i.querySelector("#input-logs-search")?.addEventListener("input",(z)=>{n.state.serverLogsQuery=z.target.value,$()}),i.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),i.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await H({incremental:!1}),!h)n.render()}),i.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let z=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(z.length===0){E("No logs to copy","info");return}let A=z.map((x)=>`[${x.timestamp}] [${String(x.level||"info").toUpperCase()}] ${x.message}`).join(`
`),N=await copyText(A);E(N?`Copied ${z.length} log line(s)`:"Clipboard blocked",N?"success":"error")}),i.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await _("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;E("Server log buffer cleared","info"),n.render()}catch(z){E(z?.message||"Failed clearing server logs","error")}});let d=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};return n.state.hiveEventSale};return i.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let z=d();z.enabled=!z.enabled,n.render()}),i.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let z=d();z.showShowcase=z.showShowcase===!1,n.render()}),i.querySelector("#input-hive-sale-name")?.addEventListener("input",(z)=>{d().eventName=z.target.value}),i.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(z)=>{d().showcaseSubtitle=z.target.value}),i.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{d().showcaseSubtitle="",n.render()}),i.querySelector("#input-hive-sale-pct")?.addEventListener("input",(z)=>{let A=Math.max(0,Math.min(80,Math.round(Number(z.target.value)||0)));d().discountPercent=A}),i.querySelectorAll("[data-hive-sale-preset-name]").forEach((z)=>{z.addEventListener("click",()=>{d().eventName=z.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",n.render()})}),i.querySelectorAll("[data-hive-sale-preset-pct]").forEach((z)=>{z.addEventListener("click",()=>{d().discountPercent=Number(z.getAttribute("data-hive-sale-preset-pct"))||33,n.render()})}),i.querySelector("#input-hive-sale-search")?.addEventListener("input",(z)=>{let A=z.target.selectionStart,N=z.target.selectionEnd;n.state.hiveSaleSearch=z.target.value,n.render();let x=u.querySelector("#input-hive-sale-search");if(x){if(x.focus(),A!==null&&N!==null)x.setSelectionRange(A,N)}}),i.querySelectorAll("[data-hive-sale-item-price]").forEach((z)=>{z.addEventListener("input",(A)=>{let N=z.getAttribute("data-hive-sale-item-price")||"";if(!N)return;let x=d(),Y=Math.round(Number(A.target.value)||0);if(Y>=1000)x.itemDisplayPrices[N]=Y;else delete x.itemDisplayPrices[N]})}),i.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let z=d(),N=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((g)=>g.active):n.state.catalogItems||[]).filter((g)=>/\b(rank|upgrade)\b/i.test(String(g.name||""))||String(g.categoryId||"").toLowerCase()==="rank").map((g)=>g.name),x=new Set((z.itemNames||[]).map((g)=>g.toLowerCase())),Y=[...z.itemNames||[]];for(let g of N)if(!x.has(g.toLowerCase()))Y.push(g),x.add(g.toLowerCase());z.itemNames=Y,n.render()}),i.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let z=d();z.itemNames=[],z.itemDisplayPrices={},n.render()}),i.querySelectorAll("[data-hive-sale-toggle-item]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-hive-sale-toggle-item")||"";if(!A)return;let N=d(),x=Array.isArray(N.itemNames)?[...N.itemNames]:[],Y=x.findIndex((g)=>g.toLowerCase()===A.toLowerCase());if(Y>=0)x.splice(Y,1),delete N.itemDisplayPrices[A];else x.push(A);N.itemNames=x,n.render()})}),i.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(z)=>{let A=z.currentTarget,N=d(),x=(i.querySelector("#input-hive-sale-name")?.value||N.eventName||"Hive Event Sale").trim(),Y=String(i.querySelector("#input-hive-sale-subtitle")?.value??N.showcaseSubtitle??"").trim().slice(0,180),g=Math.max(0,Math.min(80,Math.round(Number(i.querySelector("#input-hive-sale-pct")?.value??N.discountPercent)||0))),W={};i.querySelectorAll("[data-hive-sale-item-price]").forEach((s)=>{let F=s.getAttribute("data-hive-sale-item-price")||"",D=Math.round(Number(s.value)||0);if(F&&D>=1000)W[F]=D}),A.disabled=!0;try{let s=await _("/api/admin/hive-sale",{enabled:Boolean(N.enabled),showShowcase:N.showShowcase!==!1,eventName:x||"Hive Event Sale",showcaseSubtitle:Y,discountPercent:g,itemNames:Array.isArray(N.itemNames)?N.itemNames:[],itemDisplayPrices:W});n.state.hiveEventSale=s.hiveSale||{...N,showShowcase:N.showShowcase!==!1,eventName:x,showcaseSubtitle:Y,discountPercent:g,itemDisplayPrices:W},E(n.state.hiveEventSale.enabled?`Hive Event Sale aktif: ${x} (-${g}%)`:"Hive Event Sale dinonaktifkan","success"),await G(n),n.render()}catch(s){E(s?.message||"Gagal menyimpan Hive Event Sale","error"),A.disabled=!1}}),()=>{if(h=!0,y)clearInterval(y),y=null;O()}}function su(u,n){let i=Boolean(u),I=u?.availabilityStatus||"AVAILABLE",O=u?.imageUrl?"url":"upload",f=null,y=!1,h=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],V=`
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${i?"Edit Minecoins Product":"Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${k(u?.name||"")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Minecoins Amount</span>
            <input id="mc-amount" type="number" min="1" max="1000000" class="field-input mono" value="${u?.minecoinAmount??1720}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Zwush Price (Rp)</span>
            <input id="mc-price" type="number" min="1000" class="field-input mono" value="${u?.rupiahPrice??125000}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Official Retail (Rp)</span>
            <input id="mc-orig" type="number" min="0" class="field-input mono" value="${u?.originalPrice??0}" placeholder="Optional" />
          </label>
        </div>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge (optional)</span>
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${k(u?.badge||"")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${u?.sortOrder??0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${J({id:"mc-status-select",options:h,value:I,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${k(u?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${L({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:O,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${O==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${O==="url"?"block":"none"};">
            <input id="mc-img-url" type="url" class="field-input" value="${k(u?.imageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${u?.resolvedImageUrl?`<img src="${k(u.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`:'<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>'}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${i?"Save Product":"Create Product"}</button>
        </div>
      </form>
    `;v(V,($)=>{let H=o($,(d,z)=>{if(d==="mc-set-status")I=z||"AVAILABLE"});S($,"mc-img-mode",(d)=>{O=d,$.querySelector("#mc-img-upload-box").style.display=d==="upload"?"flex":"none",$.querySelector("#mc-img-url-box").style.display=d==="url"?"block":"none"}),$.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{y=!0,f=null;let d=$.querySelector("#mc-img-url");if(d)d.value="";$.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),$.querySelector("#mc-img-file")?.addEventListener("change",async(d)=>{let z=d.target.files?.[0];if(!z)return;try{f=await Cn(z),y=!1,$.querySelector("#mc-img-preview").innerHTML=`<img src="${f.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(A){f=null,E(A?.message||"Invalid image file","error")}}),$.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(d)=>{d.preventDefault();let z=$.querySelector("#mc-name").value.trim(),A=Math.trunc(Number($.querySelector("#mc-amount").value)),N=Math.trunc(Number($.querySelector("#mc-price").value)),x=Math.max(0,Math.trunc(Number($.querySelector("#mc-orig").value)||0)),Y=$.querySelector("#mc-badge").value.trim()||null,g=Math.max(0,Math.trunc(Number($.querySelector("#mc-sort").value)||0)),W=$.querySelector("#mc-desc").value.trim()||null;if(!z||A<1||N<1000){E("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let s={name:z,minecoinAmount:A,originalPrice:x,rupiahPrice:N,badge:Y,description:W,sortOrder:g,availabilityStatus:I,active:I==="AVAILABLE"};if(y)s.clearImage=!0;else if(O==="upload"&&f)s.imageBase64=f.imageBase64,s.imageMimetype=f.imageMimetype;else if(O==="url"){let D=$.querySelector("#mc-img-url").value.trim();if(D)s.imageUrl=D}let F=$.querySelector("#mc-submit");F.disabled=!0;try{if(i)await m(`/api/admin/catalog/minecoins/${encodeURIComponent(u.id)}`,s),E(`Updated Minecoins "${z}"`,"success");else await _("/api/admin/catalog/minecoins",s),E(`Created Minecoins "${z}"`,"success");H(),j(),await G(n),n.render()}catch(D){E(D?.message||"Failed saving Minecoins product","error"),F.disabled=!1}})})}function kI(u,n){let i=u.availabilityStatus||(u.active?"AVAILABLE":"EXPIRED"),I=u.customImageUrl?"url":"upload",O=null,f=!1,y=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],h=`
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${k(u.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${k(u.customName||"")}" placeholder="${k(u.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${k(u.customCategory||"")}" placeholder="${k(u.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${J({id:"hi-status-select",options:y,value:i,action:"hi-set-status"})}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${k(u.customNote||"")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${L({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:I,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${I==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${I==="url"?"block":"none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${k(u.customImageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${u.resolvedImageUrl?`<img src="${k(u.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>'}
            ${u.hasCustomImage?'<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>':""}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;v(h,(V)=>{let $=o(V,(H,d)=>{if(H==="hi-set-status")i=d||"AVAILABLE"});S(V,"hi-img-mode",(H)=>{I=H,V.querySelector("#hi-img-upload-box").style.display=H==="upload"?"flex":"none",V.querySelector("#hi-img-url-box").style.display=H==="url"?"block":"none"}),V.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{f=!0,O=null;let H=V.querySelector("#hi-img-url");if(H)H.value="";V.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),V.querySelector("#hi-img-file")?.addEventListener("change",async(H)=>{let d=H.target.files?.[0];if(!d)return;try{O=await Cn(d),f=!1,V.querySelector("#hi-img-preview").innerHTML=`<img src="${O.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(z){O=null,E(z?.message||"Invalid image file","error")}}),V.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(H)=>{H.preventDefault();let d={customName:V.querySelector("#hi-custom-name").value.trim()||null,customCategory:V.querySelector("#hi-custom-cat").value.trim()||null,customNote:V.querySelector("#hi-note").value.trim()||null,availabilityStatus:i,active:i==="AVAILABLE"};if(f)d.clearCustomImage=!0;else if(I==="upload"&&O)d.imageBase64=O.imageBase64,d.imageMimetype=O.imageMimetype;else if(I==="url"){let A=V.querySelector("#hi-img-url").value.trim();if(A)d.customImageUrl=A;else if(u.customImageUrl)d.customImageUrl=null}let z=V.querySelector("#hi-submit");z.disabled=!0;try{await m(`/api/admin/catalog/hive/${encodeURIComponent(u.id)}`,d),E(`Saved customization for "${u.name}"`,"success"),$(),j(),await G(n),n.render()}catch(A){E(A?.message||"Failed saving Hive item customization","error"),z.disabled=!1}})})}var b0=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function $I(u){let n=Math.max(0,Math.floor(Number(u||0)/1000));if(n<60)return`${n}s`;let i=Math.floor(n/60),I=n%60;if(i<60)return I>0?`${i}m ${I}s`:`${i}m`;return`${Math.floor(i/60)}h ${i%60}m`}function r0(u,n){let i=Math.max(0,Math.floor((n-Number(u||n))/1000));if(i<=2)return"just now";if(i<60)return`${i}s ago`;let I=Math.floor(i/60);if(I<60)return`${I}m ago`;let O=Math.floor(I/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}function Kn(u){if(!u)return"-";let n=new Date(u);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return u.slice(0,10)}}function zI(u){let n=String(u.action||"").toLowerCase(),i=String(u.section||"").toLowerCase(),I=String(u.stage||"browsing").toLowerCase();if(I==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:u.itemName?`Waiting QRIS payment: ${u.itemName}`:"Waiting for QRIS payment"};if(I==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:u.itemName?`Checkout form: ${u.itemName}`:"Filling checkout form"};if(I==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:u.itemName?`Order completed: ${u.itemName}`:"Viewing completed receipt"};if(I==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&u.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${u.detail}"`};if(n==="filtering_category"&&u.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${u.detail}`};if(i==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:u.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(i==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(i==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(i==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:u.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function H0(u){let{state:n}=u;n.presenceLoading=!0;try{let i=await q("/api/admin/presence");if(i&&i.success)n.presence={totalOnline:Number(i.totalOnline)||0,byStage:i.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:i.byDevice||{mobile:0,desktop:0},byStoreMode:i.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(i.visitors)?i.visitors:[],ttlSeconds:Number(i.ttlSeconds)||120,serverTime:i.serverTime||new Date().toISOString()},n.presenceError=null}catch(i){n.presenceError=i?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function p0(u,n){let{state:i}=u,I=n||i.visitorStatsRange||"24h";i.visitorStatsRange=I,i.visitorStatsLoading=!0;try{let O=await q(`/api/admin/presence/stats?range=${encodeURIComponent(I)}`);if(O&&O.success)i.visitorStats={range:O.range||I,uniqueVisitors:Number(O.uniqueVisitors)||0,newVisitors:Number(O.newVisitors)||0,returningVisitors:Number(O.returningVisitors)||0,frequentVisitors:Number(O.frequentVisitors)||0,returnRatePercent:Number(O.returnRatePercent)||0,todayWibUnique:Number(O.todayWibUnique)||0,byDevice:O.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(O.topRegions)?O.topRegions:[],windows:O.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(O.trend)?O.trend:[],frequentList:Array.isArray(O.frequentList)?O.frequentList:[],serverTime:O.serverTime||new Date().toISOString()},i.visitorStatsError=null}catch(O){i.visitorStatsError=O?.message||"Failed loading visitor analytics"}finally{i.visitorStatsLoading=!1}}async function J0(u){let{state:n}=u,i=n.visitorProfileFilter||"all",I=n.visitorProfileSearch||"";n.visitorProfilesLoading=!0;try{let O=new URLSearchParams({filter:i,limit:"80"});if(I.trim())O.set("search",I.trim());let f=await q(`/api/admin/presence/profiles?${O.toString()}`);if(f&&f.success)n.visitorProfiles={knownCount:Number(f.knownCount)||0,guest24hCount:Number(f.guest24hCount)||0,profiles:Array.isArray(f.profiles)?f.profiles:[],serverTime:f.serverTime||new Date().toISOString()},n.visitorProfilesError=null}catch(O){n.visitorProfilesError=O?.message||"Failed loading Last Seen profiles"}finally{n.visitorProfilesLoading=!1}}function Uu(u,n){if(!u||u.length===0)return'<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>';return`
      <div style="display:grid;gap:7px;">
        ${u.map((i)=>`
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${k(i.itemName)}</span>
                        ${I0(i.status)}
                        ${n?`<span class="badge badge-warning mono">To: ${k(i.gamertag)}</span>`:""}
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${k(i.id)} &middot; ${k(Q(i.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${T(i.totalNominal)}
                    </div>
                  </div>
                `).join("")}
      </div>
    `}async function VI(u){v(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);try{let n=await q(`/api/admin/presence/profiles/${encodeURIComponent(u)}`);if(!n||!n.success||!n.profile){j(),E("Visitor profile not found","error");return}let i=n.profile,I=Array.isArray(n.selfOrders)?n.selfOrders:[],O=Array.isArray(n.giftedOrders)?n.giftedOrders:[],f=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),y=String(i.visitorIds?.[0]||i.profileKey||"").slice(-6).toUpperCase(),h=i.gamertag?i.gamertag:`Guest #${y}`,V=r0(new Date(i.lastSeenAt).getTime(),f);v(`
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${k(h)}</h2>
                      <span class="badge ${i.isPermanent?"badge-success":"badge-neutral"}">
                        ${i.isPermanent?"Permanent Gamertag":"24h Web Guest"}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${k(V)} (${k(Q(i.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" id="btn-close-profile-modal" class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${K(i.visitCount)}x</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${k(Kn(i.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR SELF</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${K(i.selfPaidCount)}/${K(i.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${T(i.selfSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${i.giftOrderCount>0?"var(--warning)":"var(--text-primary)"};">${K(i.giftPaidCount)}/${K(i.giftOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${T(i.giftSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">DEVICE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${i.device==="desktop"?"Desktop":"Mobile"} &middot; ${k(i.country||i.region||"ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${K(i.visitorIds?.length||1)} browser${(i.visitorIds?.length||1)>1?"s":""}</div>
                  </div>
                </div>

                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                    <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${K(O.length)})</span>
                    ${i.giftedRecipients?.length?`<span class="badge badge-warning mono">${k(i.giftedRecipients.join(", "))}</span>`:""}
                  </div>
                  ${Uu(O,!0)}
                </div>

                <div>
                  <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                    Purchased for Self (${K(I.length)})
                  </div>
                  ${Uu(I,!1)}
                </div>
              </div>
            `,($)=>{let H=$.querySelector("#btn-close-profile-modal");if(H)H.addEventListener("click",j)})}catch(n){j(),E(n?.message||"Failed loading profile details","error")}}function NI(u,n){let i=u.liveFilter||"ALL",I=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),O=n.visitors.filter((h)=>{if(i==="CHECKOUT")return h.stage==="checkout"||h.stage==="qris"||h.stage==="done";if(i==="BROWSING")return h.stage==="browsing"||h.stage==="history";if(i==="MOBILE")return h.device==="mobile";if(i==="DESKTOP")return h.device==="desktop";return!0}),f=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],y=O.length===0?`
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
                ${O.map((h)=>{let V=zI(h),$=String(h.sessionId||"").slice(-6).toUpperCase(),H=h.gamertag?h.gamertag:`Visitor #${$}`,d=$I(I-(h.firstSeenAt||I)),z=r0(h.lastSeenAt,I),A=h.device==="desktop"?"Desktop":"Mobile",N=h.storeMode==="minecoins"?"Minecoins":"The Hive",x=`${h.region||"ID"} • ${h.currency||"IDR"}`,Y=h.country&&h.country!==h.region?`<span class="badge badge-neutral mono">${k(h.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${V.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${k(H)}</span>
                                  <span class="badge ${V.badgeCls}">${k(V.badge)}</span>
                                  ${h.orderId?`<span class="badge badge-neutral mono">#${k(h.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${k(V.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${k(z)}</div>
                                <div>On site ${k(d)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${k(N)}</span>
                              <span class="badge badge-neutral mono">${k(x)}</span>
                              ${Y}
                              <span class="badge badge-neutral">${k(A)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${k($)}</span>
                            </div>
                          </div>
                        `}).join("")}
              </div>
            `;return`
      ${u.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${k(u.presenceError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${n.totalOnline>0?"var(--success)":"var(--text-primary)"};">${K(n.totalOnline)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${K(n.byDevice?.mobile||0)} mobile &middot; ${K(n.byDevice?.desktop||0)} desktop</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${K((n.byStage?.browsing||0)+(n.byStage?.history||0))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${K(n.byStoreMode?.hive||0)} Hive &middot; ${K(n.byStoreMode?.minecoins||0)} Minecoins</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.checkout||0)>0?"var(--warning)":"var(--text-primary)"};">${K(n.byStage?.checkout||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.qris||0)>0?"var(--success)":"var(--text-primary)"};">${K(n.byStage?.qris||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${K(n.byStage?.done||0)} just completed</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${f.map((h)=>`
                  <button
                    type="button"
                    data-live-filter="${h.key}"
                    class="btn btn-sm btn-pill ${i===h.key?"btn-primary":"btn-secondary"}"
                  >${k(h.label)}</button>
                `).join("")}
      </div>

      ${y}
    `}function AI(u){let n=u.visitorStatsRange||"24h",i=b0.find((x)=>x.key===n)||b0[1],I=u.visitorStats;if(!I&&u.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let O=I||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},f=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),y=Array.isArray(O.trend)?O.trend:[],h=Math.max(1,...y.map((x)=>Number(x.uniqueVisitors)||0)),V=y.length>20?5:y.length>12?3:y.length>8?2:1,$=(O.byDevice?.mobile||0)+(O.byDevice?.desktop||0),H=$>0?Math.round((O.byDevice?.mobile||0)/$*100):0,d=$>0?100-H:0,z=Math.max(0,O.uniqueVisitors-O.returningVisitors),A=y.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${y.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${y.map((x,Y)=>{let g=Number(x.uniqueVisitors)||0,W=g>0?Math.max(8,Math.round(g/h*100)):3,s=Y===0||Y===y.length-1||Y%V===0,F=g>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${k(x.label)}: ${g} unique visitor${g===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${g>0&&y.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${g}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${W}%;border-radius:4px 4px 2px 2px;background:${F};opacity:${g>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${s?k(x.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,N=O.frequentList.length===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div style="display:grid;gap:8px;">
                ${O.frequentList.map((x)=>{let Y=String(x.visitorId||"").slice(-6).toUpperCase(),g=x.gamertag?x.gamertag:`Guest #${Y}`,W=Number(x.visitCount)>=3,s=r0(new Date(x.lastSeenAt).getTime(),f),F=Kn(x.firstSeenAt),D=x.country||x.region||"ID",Q0=x.device==="desktop"?"Desktop":"Mobile",Y0=x.profileKey||x.visitorId;return`
                          <button
                            type="button"
                            data-open-profile="${k(Y0)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${k(g)}</span>
                                <span class="badge ${W?"badge-warning":"badge-accent"} mono">${W?"Frequent":"Returning"} &middot; ${K(x.visitCount)}x</span>
                                ${x.qrisCount>0?`<span class="badge badge-success mono">${K(x.qrisCount)} QRIS</span>`:""}
                                ${x.checkoutCount>0?`<span class="badge badge-neutral mono">${K(x.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${k(D)}</span>
                                <span class="badge badge-neutral">${k(Q0)}</span>
                                <span class="mono">First seen ${k(F)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${k(s)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `}).join("")}
              </div>
            `;return`
      ${u.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${k(u.visitorStatsError)}</div>`:""}

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${b0.map((x)=>`
                <button
                  type="button"
                  data-stats-range="${x.key}"
                  class="btn btn-sm btn-pill ${n===x.key?"btn-primary":"btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${x.label}</button>
              `).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${K(O.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${b0.map((x)=>{let Y=Number(O.windows?.[x.key])||0,g=n===x.key;return`
              <button
                type="button"
                data-stats-range="${x.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${g?"var(--accent)":"var(--border-subtle)"};background:${g?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${g?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${x.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${K(Y)}</div>
              </button>
            `}).join("")}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${k(i.label)})</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--accent-text);">${K(O.uniqueVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Today WIB: ${K(O.todayWibUnique)}</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">RETURNING (2+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.returningVisitors>0?"var(--success)":"var(--text-primary)"};">${K(O.returningVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${O.returnRatePercent}% return rate</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">FREQUENT (3+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.frequentVisitors>0?"var(--warning)":"var(--text-primary)"};">${K(O.frequentVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Regular visitors</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${n==="all"?"ONE-TIME (1x)":"NEW VISITORS"}</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${K(n==="all"?z:O.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${H}% mobile &middot; ${d}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${k(i.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${K(y.length?Math.max(...y.map((x)=>x.uniqueVisitors||0)):0)}</span>
        </div>
        ${A}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${k(i.label)})</div>
          ${O.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${O.topRegions.map((x)=>`<span class="badge badge-neutral mono">${k(x.region)} &middot; ${K(x.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${k(i.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${K(O.byDevice?.mobile||0)}</strong> (${H}%)</span>
            <span>Desktop <strong class="mono">${K(O.byDevice?.desktop||0)}</strong> (${d}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${H}%;background:var(--accent);"></div>
            <div style="width:${d}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs Gifted purchases (${k(i.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${K(O.frequentList.length)} shown</span>
        </div>
        ${N}
      </div>
    `}function dI(u){let n=u.visitorProfiles,i=u.visitorProfileFilter||"all",I=u.visitorProfileSearch||"";if(!n&&u.visitorProfilesLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;let O=n||{knownCount:0,guest24hCount:0,profiles:[],serverTime:new Date().toISOString()},f=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),y=[{key:"all",label:`All (${K(O.knownCount+O.guest24hCount)})`},{key:"known",label:`Gamertags Permanent (${K(O.knownCount)})`},{key:"guests",label:`Web Guests 24h (${K(O.guest24hCount)})`}],h=O.profiles.length===0?`
              <div class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Players who save their Gamertag are kept permanently with full Self vs Gifted-to-Others order history. Web guests without a Gamertag are kept for 24 hours.
                </div>
              </div>
            `:`
              <div style="display:grid;gap:10px;">
                ${O.profiles.map((V)=>{let $=String(V.visitorIds?.[0]||V.profileKey||"").slice(-6).toUpperCase(),H=V.gamertag?V.gamertag:`Guest #${$}`,d=r0(new Date(V.lastSeenAt).getTime(),f),z=Q(V.lastSeenAt),A=Kn(V.firstSeenAt),N=V.country||V.region||"ID",x=V.device==="desktop"?"Desktop":"Mobile",Y=V.visitCount>=3?"badge-warning":V.visitCount>=2?"badge-accent":"badge-neutral",g=V.giftedRecipients&&V.giftedRecipients.length>0?V.giftedRecipients.slice(0,3).join(", ")+(V.giftedRecipients.length>3?` +${V.giftedRecipients.length-3}`:""):"";return`
                          <button
                            type="button"
                            data-open-profile="${k(V.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${V.isPermanent?"var(--success)":"var(--border-strong)"};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${k(H)}</span>
                                  <span class="badge ${V.isPermanent?"badge-success":"badge-neutral"}">
                                    ${V.isPermanent?"Permanent":"24h Guest"}
                                  </span>
                                  <span class="badge ${Y} mono">${K(V.visitCount)}x visits</span>
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${V.selfOrderCount>0?`<span class="badge badge-success mono">Self: ${K(V.selfPaidCount)}/${K(V.selfOrderCount)} (${T(V.selfSpendIdr)})</span>`:""}
                                  ${V.giftOrderCount>0?`<span class="badge badge-warning mono">For Others: ${K(V.giftOrderCount)} &rarr; ${k(g)}</span>`:""}
                                  ${V.totalOrderCount===0?'<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>':""}
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${k(d)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${k(z)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${k(N)}</span>
                              <span class="badge badge-neutral">${k(x)}</span>
                              <span class="mono">First seen ${k(A)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `}).join("")}
              </div>
            `;return`
      ${u.visitorProfilesError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${k(u.visitorProfilesError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAG PROFILES (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${K(O.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved forever with Self &amp; Gifted orders</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (LAST 24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${K(O.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Auto-cleared after 24h (stats preserved)</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${y.map((V)=>`
                    <button
                      type="button"
                      data-profile-filter="${V.key}"
                      class="btn btn-sm btn-pill ${i===V.key?"btn-primary":"btn-secondary"}"
                    >${k(V.label)}</button>
                  `).join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="input"
          value="${k(I)}"
          placeholder="Search gamertag or guest ID..."
          style="max-width:240px;height:34px;font-size:12.5px;"
        />
      </div>

      ${h}
    `}function cu(u){let{state:n}=u,i=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},I=n.liveSubTab==="stats"?"stats":n.liveSubTab==="profiles"?"profiles":"live",O=n.liveRefreshMs??5000,f=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],y=I==="stats"?n.visitorStatsLoading:I==="profiles"?n.visitorProfilesLoading:n.presenceLoading,h=I==="stats"?"First-party unique visitors, WIB daily totals, and returning repeat visitor analytics":I==="profiles"?"Permanent Last Seen for Gamertag players (Self vs Gifted purchases) & 24h recent web guests":`Real-time 60s heartbeats + instant action updates from zwush.store (auto-expires after ${i.ttlSeconds}s)`;return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="width:9px;height:9px;border-radius:999px;background:${i.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
                <h1 style="margin:0;font-size:17px;font-weight:900;letter-spacing:-0.01em;">Live Storefront &amp; Traffic</h1>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">
                ${k(h)}
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${I==="live"?`
                        <div style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                          ${f.map((V)=>`
                                    <button
                                      type="button"
                                      data-live-refresh="${V.ms}"
                                      class="btn btn-sm btn-pill ${O===V.ms?"btn-primary":"btn-ghost"}"
                                      style="height:28px;padding:0 10px;font-size:11.5px;"
                                    >${V.label}</button>
                                  `).join("")}
                        </div>
                      `:""}
              <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary" ${y?"disabled":""}>
                ${p.refresh}<span>${y?"Syncing...":"Refresh"}</span>
              </button>
            </div>
          </div>

          <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);align-self:flex-start;flex-wrap:wrap;">
            <button
              type="button"
              data-live-subtab="live"
              class="btn btn-sm btn-pill ${I==="live"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 13px;font-size:12px;"
            >Live Now (${K(i.totalOnline)})</button>
            <button
              type="button"
              data-live-subtab="stats"
              class="btn btn-sm btn-pill ${I==="stats"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 13px;font-size:12px;"
            >Traffic &amp; Returning</button>
            <button
              type="button"
              data-live-subtab="profiles"
              class="btn btn-sm btn-pill ${I==="profiles"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 13px;font-size:12px;"
            >Last Seen</button>
          </div>
        </div>

        ${I==="stats"?AI(n):I==="profiles"?dI(n):NI(n,i)}
      </div>
    `}function Fu(u,n){let{state:i,render:I}=n,O=null,f=async($)=>{let H=$.target.closest("[data-open-profile]");if(H){let Y=H.getAttribute("data-open-profile");if(Y)VI(Y);return}let d=$.target.closest("[data-live-subtab]");if(d){let Y=d.getAttribute("data-live-subtab"),g=Y==="stats"?"stats":Y==="profiles"?"profiles":"live";if(i.liveSubTab!==g){if(i.liveSubTab=g,I(),g==="stats")await p0(n);else if(g==="profiles")await J0(n);else await H0(n);if(i.authenticated&&i.activeTab==="live")I()}return}let z=$.target.closest("[data-stats-range]");if(z){let Y=z.getAttribute("data-stats-range")||"24h";if(i.visitorStatsRange!==Y||!i.visitorStats){if(i.visitorStatsRange=Y,I(),await p0(n,Y),i.authenticated&&i.activeTab==="live")I()}return}let A=$.target.closest("[data-profile-filter]");if(A){let Y=A.getAttribute("data-profile-filter")||"all";if(i.visitorProfileFilter!==Y){if(i.visitorProfileFilter=Y,I(),await J0(n),i.authenticated&&i.activeTab==="live")I()}return}let N=$.target.closest("[data-live-filter]");if(N){i.liveFilter=N.getAttribute("data-live-filter")||"ALL",I();return}let x=$.target.closest("[data-live-refresh]");if(x){i.liveRefreshMs=Number(x.getAttribute("data-live-refresh"))||0,I();return}if($.target.closest("#btn-live-refresh-now")){if(i.liveSubTab==="stats"){if(await Promise.all([p0(n),H0(n)]),I(),i.visitorStatsError)E(i.visitorStatsError,"error")}else if(i.liveSubTab==="profiles"){if(await Promise.all([J0(n),H0(n)]),I(),i.visitorProfilesError)E(i.visitorProfilesError,"error")}else if(await H0(n),I(),i.presenceError)E(i.presenceError,"error")}},y=($)=>{if($.target&&$.target.id==="last-seen-search"){if(i.visitorProfileSearch=$.target.value||"",O)clearTimeout(O);O=setTimeout(async()=>{if(await J0(n),i.authenticated&&i.activeTab==="live"&&i.liveSubTab==="profiles"){I();let H=document.getElementById("last-seen-search");if(H)H.focus(),H.setSelectionRange(H.value.length,H.value.length)}},320)}};u.addEventListener("click",f),u.addEventListener("input",y);let h=null,V=i.liveRefreshMs??5000;if(V>0&&i.liveSubTab==="live")h=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!i.authenticated||i.activeTab!=="live"||i.liveSubTab!=="live")return;if(await H0(n),i.authenticated&&i.activeTab==="live"&&i.liveSubTab==="live")I()},V);return()=>{if(u.removeEventListener("click",f),u.removeEventListener("input",y),O)clearTimeout(O);if(h)clearInterval(h)}}var HI=15000,xI=1e4,C={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,visitorProfiles:null,visitorProfileFilter:"all",visitorProfileSearch:"",visitorProfilesLoading:!1,visitorProfilesError:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},hiveSaleSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},u0=null,vu=0,Z0=null;function Tn(u){try{let n=new URL(u,window.location.origin),i=n.pathname.replace(/\/+$/,"")||"/",I=n.searchParams.get("id"),O="home";if(i.startsWith("/orders"))O="orders";else if(i.startsWith("/live")||i.startsWith("/visitors"))O="live";else if(i.startsWith("/finance"))O="finance";else if(i.startsWith("/ledger")||i.startsWith("/inventory"))O="ledger";else if(i.startsWith("/store")||i.startsWith("/settings"))O="store";return{tab:O,orderId:I}}catch{return{tab:"home",orderId:null}}}function EI(u){if(typeof window==="undefined"||!window.history?.replaceState)return;let n=u==="home"?"/":`/${u}`;if(window.location.pathname!==n)window.history.replaceState(null,"",n)}async function E0({quiet:u=!1}={}){if(!C.authenticated)return;if(Z0)return Z0;return Z0=(async()=>{try{let n=[t(c)];if(C.activeTab==="live"||C.activeTab==="home")n.push(H0(c));if(C.activeTab==="live"){if(n.push(p0(c)),C.liveSubTab==="profiles")n.push(J0(c))}if(C.activeTab==="store"||C.activeTab==="home"||C.accounts.length===0)n.push(G(c));if(C.activeTab==="home"||C.activeTab==="finance")n.push(W0(c));if(C.activeTab==="finance")n.push(q0(c));if(C.activeTab==="ledger"||C.ledgerEntries.length===0)n.push(xn(c));await Promise.allSettled(n),vu=Date.now();let i=typeof document!=="undefined"?document.activeElement:null,I=i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"),O=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(C.authenticated&&!(u&&(I||O)))P()}catch(n){if(!u)E(n?.message||"Failed syncing data","error")}finally{Z0=null}})(),Z0}async function Du(){j();try{await _("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}C.authenticated=!1,C.pinDigits="",C.pinError="",P(),E("Vault locked","info")}function ou(){if(!C.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${p.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${k(C.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${k(C.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var YI='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function Mu(u){let n=Math.max(4,Math.min(8,Number(u)||0));return Array.from({length:n},(i,I)=>{let O=I<u;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${O?"var(--accent)":"var(--border-strong)"};background:${O?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function wu(u){if(!u)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${k(u)}</div>`}function gI(){let u=C.pinDigits.length,n=u>=4&&u<=8&&!C.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${ou()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${o0(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${Mu(u)}
            </div>

            <div id="pin-error-slot" style="${C.pinError?"":"display:none;"}">${wu(C.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((i)=>{let I=C.pinSubmitting?"disabled":"";if(i==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${I}>Clear</button>`;if(i==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${I}>${YI}</button>`;return`<button type="button" data-pin-key="${i}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${I}>${i}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${C.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function x0(){if(typeof document==="undefined")return;let u=document.getElementById("pin-lock-view");if(!u){P();return}let n=C.pinDigits.length,i=n>=4&&n<=8&&!C.pinSubmitting,I=u.querySelector("#pin-dots");if(I)I.innerHTML=Mu(n);let O=u.querySelector("#pin-error-slot");if(O)O.style.display=C.pinError?"":"none",O.innerHTML=wu(C.pinError);u.querySelectorAll("[data-pin-key]").forEach((y)=>{y.disabled=Boolean(C.pinSubmitting)});let f=u.querySelector("#btn-pin-submit");if(f)f.disabled=!i,f.textContent=C.pinSubmitting?"Verifying...":"Unlock Vault"}function CI(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${o0(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function Lu(){if(C.pinSubmitting)return;if(!/^\d{4,8}$/.test(C.pinDigits)){C.pinError="PIN must be 4 to 8 digits",x0();return}C.pinSubmitting=!0,C.pinError="",x0();try{await _("/api/admin/auth/login",{pin:C.pinDigits},{skipAuthRedirect:!0}),C.authenticated=!0,C.pinDigits="",C.pinError="",C.pinSubmitting=!1,P(),await E0({quiet:!0}),P(),E("Zwush Vault unlocked","success")}catch(u){C.pinSubmitting=!1,C.pinDigits="",C.pinError=u?.message||"Invalid PIN",x0()}}function KI(u){let n=j0(C.orders),i=C.presence?.totalOnline||0,I=C.accountsSummary?.totalTokens??0,O=V0()==="light",f=[{key:"home",label:"Home",icon:p.home},{key:"orders",label:"Orders",icon:p.orders,badge:n,badgeTone:"danger"},{key:"live",label:"Live",icon:p.live,badge:i,badgeTone:"success"},{key:"finance",label:"Finance",icon:p.finance},{key:"ledger",label:"Ledger",icon:p.ledger},{key:"store",label:"Store",icon:p.store}],y=C.activeTab==="home"?Yu(c):C.activeTab==="orders"?Vu(c):C.activeTab==="live"?cu(c):C.activeTab==="finance"?iu(c):C.activeTab==="ledger"?an(c):Gu(c);if(u.innerHTML=`
      <div class="vault-shell-bg">
        ${ou()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${o0(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${K(I)} tok &middot; ${C.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${f.map((h)=>{let V=C.activeTab===h.key,$=h.badgeTone==="success"?"badge-success":"badge-danger";return`
                        <button type="button" data-nav="${h.key}" class="btn btn-sm btn-pill ${V?"btn-primary":"btn-ghost"}">
                          ${h.icon}<span>${h.label}</span>
                          ${h.badge?`<span class="badge ${$}" style="padding:1px 6px;">${h.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${O?p.moon:p.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${p.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${y}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${f.map((h)=>{let V=C.activeTab===h.key,$=h.badgeTone==="success"?"var(--success)":"var(--danger)";return`
                    <button
                      type="button"
                      data-nav="${h.key}"
                      style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border-radius:9999px;font-size:11px;font-weight:700;position:relative;${V?"background:var(--accent-soft);color:var(--accent-text);":"color:var(--text-muted);"}"
                    >
                      ${h.icon}<span>${h.label}</span>
                      ${h.badge?`<span style="position:absolute;top:2px;right:6px;background:${$};color:#FFF;border-radius:99px;padding:0 5px;font-size:10.5px;font-weight:800;">${h.badge}</span>`:""}
                    </button>
                  `}).join("")}
        </nav>
      </div>
    `,C.activeTab==="home")u0=gu(u,c);else if(C.activeTab==="orders")u0=Au(u,c);else if(C.activeTab==="live")u0=Fu(u,c);else if(C.activeTab==="finance")u0=Iu(u,c);else if(C.activeTab==="ledger")u0=en(u,c);else if(C.activeTab==="store")u0=Qu(u,c)}function P(){let u=document.getElementById("app-root");if(!u)return;if(u0)u0(),u0=null;if(C.checkingAuth){u.innerHTML=CI();return}if(!C.authenticated){u.innerHTML=gI();return}KI(u)}var c={state:C,render:P,lockVault:Du,refreshDashboardData:E0};function G0(u,n=null){if(C.activeTab=u,n)C.selectedOrderId=n;if(EI(u),P(),window.scrollTo({top:0,behavior:"smooth"}),C.authenticated)E0({quiet:!0})}function TI(){document.addEventListener("click",(u)=>{let n=u.target,i=n.closest("[data-pin-key]");if(i&&!C.authenticated){if(C.pinSubmitting)return;let O=i.getAttribute("data-pin-key");if(C.pinError="",O==="Clear")C.pinDigits="";else if(O==="Back")C.pinDigits=C.pinDigits.slice(0,-1);else if(/^\d$/.test(O)&&C.pinDigits.length<8)C.pinDigits+=O;x0();return}if(n.closest("#btn-pin-submit")&&!C.authenticated){Lu();return}if(n.closest("#btn-push-banner-close")){C.pushBanner=null,P();return}if(n.closest("#btn-push-banner-open")){let O=C.pushBanner;if(C.pushBanner=null,O?.url){let{tab:f,orderId:y}=Tn(O.url);G0(f,y||O.orderId||null)}else if(O?.orderId)G0("orders",O.orderId);else G0("orders");return}if(n.closest("#btn-theme-toggle")){wn(),P();return}if(n.closest("#btn-lock-session")){Du();return}let I=n.closest("[data-nav]");if(I&&C.authenticated){let O=I.getAttribute("data-nav");if(O)G0(O)}}),document.addEventListener("keydown",(u)=>{if(!C.checkingAuth&&!C.authenticated){if(u.ctrlKey||u.metaKey||u.altKey||C.pinSubmitting)return;if(/^\d$/.test(u.key)&&C.pinDigits.length<8)C.pinDigits+=u.key,C.pinError="",x0();else if(u.key==="Backspace")u.preventDefault(),C.pinDigits=C.pinDigits.slice(0,-1),x0();else if(u.key==="Escape")C.pinDigits="",x0();else if(u.key==="Enter"&&C.pinDigits.length>=4)u.preventDefault(),Lu()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&C.authenticated&&Date.now()-vu>xI)E0({quiet:!0})})}function WI(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(u)=>{if(u.data?.type==="ZWUSH_NAVIGATE"&&u.data.url){let{tab:n,orderId:i}=Tn(u.data.url);G0(n,i)}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if(C.pushBanner={title:n.data.title||"Zwush Vault Notification",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},C.authenticated)E0({quiet:!0});else P()})}catch{}}async function _I(){Mn();let u=Tn(window.location.href);if(C.activeTab=u.tab,u.orderId)C.selectedOrderId=u.orderId;Dn(()=>{if(j(),C.authenticated)C.authenticated=!1,C.pinDigits="",C.pinError="Session expired or locked. Enter PIN to continue.",P()}),TI(),WI(),P();try{let n=await q("/api/admin/auth/session",{skipAuthRedirect:!0});C.authenticated=Boolean(n?.authenticated)}catch{C.authenticated=!1}finally{C.checkingAuth=!1}if(P(),C.authenticated)await E0({quiet:!0}),P();setInterval(()=>{if(document.visibilityState==="visible"&&C.authenticated)E0({quiet:!0})},HI)}if(typeof window!=="undefined"&&typeof document!=="undefined")_I();export{gI as renderPinLockView,Mu as renderPinDotsHtml};
