var e0=null;function gn(I){e0=typeof I==="function"?I:null}async function g0(I,n={}){let{method:u="GET",headers:O={},body:i,skipAuthRedirect:k=!1,fetcher:y=globalThis.fetch}=n,h=new Headers(O);if(!h.has("Accept"))h.set("Accept","application/json");let $=i;if(i!==void 0&&i!==null&&typeof i==="object"&&!(i instanceof FormData)&&!(i instanceof ArrayBuffer)&&!ArrayBuffer.isView(i)&&!(i instanceof Blob)){if(!h.has("Content-Type"))h.set("Content-Type","application/json");$=JSON.stringify(i)}let E=await y(I,{method:u,headers:h,body:$,credentials:"same-origin"}),H=await E.json().catch(()=>null);if(E.status===401&&!k&&e0)e0(H);if(!E.ok){let z=H&&typeof H.message==="string"&&H.message||`Request failed (${E.status})`,A=new Error(z);throw A.status=E.status,A.code=H&&H.code||"HTTP_ERROR",A.data=H,A}return H??{}}function Q(I,n={}){return g0(I,{...n,method:"GET"})}function T(I,n,u={}){return g0(I,{...u,method:"POST",body:n})}function R(I,n,u={}){return g0(I,{...u,method:"PATCH",body:n})}function u0(I,n={}){return g0(I,{...n,method:"DELETE"})}function V(I){return String(I??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function C(I){let n=Math.round(Number(I)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function q(I){return Number(I||0).toLocaleString("id-ID")}function S(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function f0(I){if(!I)return"";let n=new Date(I);if(Number.isNaN(n.getTime()))return"";let u=(O)=>String(O).padStart(2,"0");return`${n.getFullYear()}-${u(n.getMonth()+1)}-${u(n.getDate())}T${u(n.getHours())}:${u(n.getMinutes())}`}function S0(I){if(!I)return"Never";let n=new Date(I).getTime();if(Number.isNaN(n))return String(I);let u=Math.max(0,Math.floor((Date.now()-n)/1000));if(u<60)return"just now";let O=Math.floor(u/60);if(O<60)return`${O}m ago`;let i=Math.floor(O/60);if(i<24)return`${i}h ago`;return`${Math.floor(i/24)}d ago`}var x={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function w0(I=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${I}" height="${I}" style="width:${I}px;height:${I}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var RI={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function K0(I){let n=String(I||"").toUpperCase(),u=RI[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${V(u.label)}</span>`}function j(I,n,u,O,i=null){let k=typeof I==="object"&&I!==null?I:{id:I,options:n||[],value:u,action:O,openSelectId:i},{id:y,options:h=[],value:$,action:f="",placeholder:E="Select...",openSelectId:H=null}=k,z=h.find((N)=>String(N.value)===String($))||h[0]||null,A=H===y;return`
      <div class="zw-select" data-zw-select="${V(y)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${V(y)}" aria-haspopup="listbox" aria-expanded="${A?"true":"false"}">
          <span class="truncate" data-zw-label>${V(z?z.label:E)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${A?"is-open":""} zwush-popover">
          ${h.map((N)=>{let Y=String(N.value)===String($);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${Y?"true":"false"}"
                      class="zw-option ${Y?"is-selected":""}"
                      data-zw-action="${V(f)}"
                      data-zw-val="${V(N.value)}"
                    >
                      <span class="truncate">${V(N.label)}</span>
                      ${Y?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function D(I,n,u=""){let O=typeof I==="object"&&I!==null?I:{id:I,checked:n,label:u},{id:i="",checked:k=!1,label:y="",action:h="",disabled:$=!1,extraAttr:f=""}=O,E=Boolean(k);return`
      <button
        type="button"
        ${i?`id="${V(i)}"`:""}
        role="switch"
        aria-checked="${E?"true":"false"}"
        aria-label="${V(y)}"
        class="zw-switch"
        ${h?`data-zw-switch="${V(h)}"`:""}
        ${$?"disabled":""}
        ${f}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function g(I,n,u){let O=Array.isArray(I)?{options:I,value:n,action:u}:I||{},{options:i=[],value:k,action:y="pill",size:h="sm",className:$=""}=O,f=h==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${V($)}" role="group">
        ${i.map((E)=>{let H=String(E.value)===String(k);return`
                  <button
                    type="button"
                    aria-pressed="${H?"true":"false"}"
                    class="btn ${f} btn-pill ${H?"btn-primary":"btn-secondary"}"
                    data-pill-action="${V(y)}"
                    data-pill-val="${V(E.value)}"
                  >
                    ${V(E.label)}
                  </button>
                `}).join("")}
      </div>
    `}function v(I,n,u){if(!I)return;let O=`[data-pill-action="${n}"]`;I.querySelectorAll(O).forEach((i)=>{i.addEventListener("click",()=>{let k=i.getAttribute("data-pill-val");if(I.querySelectorAll(O).forEach((y)=>{let h=y===i;y.classList.toggle("btn-primary",h),y.classList.toggle("btn-secondary",!h),y.setAttribute("aria-pressed",h?"true":"false")}),typeof u==="function")u(k,i)})})}function w(I,n){if(!I)return()=>{};let u=(i=null)=>{I.querySelectorAll("[data-zw-select]").forEach((k)=>{if(i&&k.getAttribute("data-zw-select")===i)return;k.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),k.querySelector(".zw-popover")?.classList.remove("is-open")})},O=(i)=>{let k=i.target.closest("[data-zw-trigger]");if(k&&I.contains(k)){i.stopPropagation();let h=k.getAttribute("data-zw-trigger"),f=k.closest("[data-zw-select]")?.querySelector(".zw-popover"),E=!f?.classList.contains("is-open");u(E?h:null),k.setAttribute("aria-expanded",E?"true":"false"),f?.classList.toggle("is-open",E);return}let y=i.target.closest("[data-zw-action]");if(y&&I.contains(y)){let h=y.getAttribute("data-zw-action"),$=y.getAttribute("data-zw-val"),f=y.closest("[data-zw-select]");if(f){let E=f.querySelector("[data-zw-label]"),H=y.querySelector("span")?.textContent||$;if(E)E.textContent=H;f.querySelectorAll(".zw-option").forEach((z)=>{let A=z===y;z.classList.toggle("is-selected",A),z.setAttribute("aria-selected",A?"true":"false")}),f.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),f.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n(h,$,y);return}if(!i.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",O),()=>document.removeEventListener("click",O)}var P0=null;function U(){if(typeof document==="undefined")return;if(P0)P0(),P0=null;let I=document.getElementById("modal-root");if(I)I.classList.remove("is-open"),I.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function p(I,n){if(typeof document==="undefined")return;U();let u=document.getElementById("modal-root");if(!u)return;u.innerHTML=`<div class="modal-panel">${I}</div>`,u.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let O=u.querySelector(".modal-panel"),i=(h)=>{if(h.target===u)U()},k=(h)=>{if(h.key==="Escape")U()};u.addEventListener("click",i),document.addEventListener("keydown",k),u.querySelectorAll("[data-modal-close]").forEach((h)=>{h.addEventListener("click",()=>U())});let y=typeof n==="function"?n(O,U):null;P0=()=>{if(u.removeEventListener("click",i),document.removeEventListener("keydown",k),typeof y==="function")y()}}function d({title:I,message:n,confirmLabel:u="Confirm",confirmTone:O="btn-primary",noteLabel:i="",notePlaceholder:k="",noteRequired:y=!1,defaultNote:h="",showSilentToggle:$=!1,defaultSilent:f=!1,onConfirm:E}){let H=Boolean(f),z=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${V(I)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${V(n)}</p>`:""}
        ${i?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${V(i)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${V(h)}" placeholder="${V(k)}" ${y?"required":""} />
                   </label>`:""}
        ${$?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${D({id:"zw-confirm-silent",checked:H,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${V(O)}">${V(u)}</button>
        </div>
      </form>
    `;p(z,(A)=>{let N=A.querySelector("#zw-confirm-silent");if(N)N.addEventListener("click",()=>{H=!H,N.setAttribute("aria-checked",H?"true":"false")});let Y=A.querySelector("#zw-confirm-form"),_=A.querySelector("#zw-confirm-submit");Y?.addEventListener("submit",async(J)=>{J.preventDefault();let X=A.querySelector("#zw-confirm-note"),Z=X?X.value.trim():"";_.disabled=!0;try{await E({note:Z,silent:H}),U()}catch(B){K(B?.message||"Action failed","error"),_.disabled=!1}})})}function K(I,n="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let O=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",i=document.createElement("div");i.className="surface",i.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",i.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${O};flex-shrink:0;"></span><span>${V(I)}</span>`,u.appendChild(i),setTimeout(()=>{i.style.opacity="0",setTimeout(()=>i.remove(),200)},3200)}var sI={dark:"#111318",light:"#F5F6F8"};function z0(){if(typeof window==="undefined")return"dark";try{let I=window.localStorage?.getItem("zwush_admin_theme");if(I==="light"||I==="dark")return I}catch{}return"dark"}function Pn(I){let n=I==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",n),u.style.colorScheme=n;let O=document.querySelector('meta[name="theme-color"]');if(O)O.setAttribute("content",sI[n])}return n}function nn(I){let n=Pn(I);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function Sn(){return Pn(z0())}function wn(){let I=z0()==="light"?"dark":"light";return nn(I)}var In=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var o=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),oI=Date.parse("2026-11-13T00:00:00+07:00"),lI=Date.parse("2026-12-12T00:00:00+07:00"),b=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),i0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),d0=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),dn=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function r(I){if(I===null||I===void 0||I==="")return Number.NaN;if(I instanceof Date)return I.getTime();if(typeof I==="number"){if(!Number.isFinite(I))return Number.NaN;return I<100000000000?I*1000:I}let n=String(I).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let u=Number(n);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(n)}function N0(I){let n=new Date(I+25200000),u=n.getUTCFullYear(),O=String(n.getUTCMonth()+1).padStart(2,"0"),i=String(n.getUTCDate()).padStart(2,"0"),k=String(n.getUTCHours()).padStart(2,"0");return{year:u,month:O,day:i,hour:k,ym:`${u}-${O}`,ymd:`${u}-${O}-${i}`}}function s(I,n){if(!n||n<=0)return 0;return Math.round(I/n*1000)/10}function n0(I){if(!I||typeof I!=="object")return!0;let n=Number(I.tokenRateIdr)||0,u=Number(I.brlRateIdr)||0;if(n<=0)return!0;let O=Math.abs(n-1773.05)<0.05,i=u<=0||Math.abs(u-3120)<0.05;return O&&i}function un(I){if(!I||n0(I))return{...o,tryRateIdr:I?.tryRateIdr!==void 0&&I?.tryRateIdr!==null?Number(I.tryRateIdr):o.tryRateIdr};return{brlRateIdr:Number(I.brlRateIdr)||o.brlRateIdr,tryRateIdr:I.tryRateIdr!==void 0&&I.tryRateIdr!==null?Number(I.tryRateIdr):o.tryRateIdr,minecoinRateIdr:Number(I.minecoinRateIdr)||o.minecoinRateIdr,tokenRateIdr:Number(I.tokenRateIdr)||o.tokenRateIdr}}function _0(I=[],n=null){let u=un(n),O=Array.isArray(I)?I:[];if(O.length===0)return{...u,basis:"latest_default"};let i=O.map((H)=>({...H,_ts:r(H?.occurredAt)})).filter((H)=>Number.isFinite(H._ts)).sort((H,z)=>z._ts-H._ts),k=i.find((H)=>H.type==="FX_DEPOSIT"&&String(H.fxCurrency||"").toUpperCase()==="BRL"&&Number(H.fxIn)>0&&(Number(H.cashOut)>0||Number(H.capitalCostIdr)>0)),y=k?Math.round((Number(k.cashOut)||Number(k.capitalCostIdr))/Number(k.fxIn)*100)/100:u.brlRateIdr,h=i.find((H)=>H.type==="MINECOIN_BUY"&&Number(H.minecoinsIn)>0),$=u.minecoinRateIdr;if(h){let z=i.filter((Y)=>Y.type==="MINECOIN_BUY"&&Number(Y.minecoinsIn)>0&&h._ts-Y._ts<=86400000&&h._ts-Y._ts>=0),A=0,N=0;for(let Y of z){let J=String(Y.fxCurrency||"").toUpperCase()==="BRL"&&Number(Y.fxOut)>0?Number(Y.fxOut)*y:Number(Y.cashOut)>0?Number(Y.cashOut):Number(Y.capitalCostIdr)||0;if(J>0)A+=J,N+=Number(Y.minecoinsIn)}if(N>0&&A>0)$=Math.round(A/N*100)/100}let f=i.find((H)=>H.type==="TOKEN_CONVERT"&&Number(H.tokensIn)>0&&Number(H.minecoinsOut)>0),E=f?Math.round(Number(f.minecoinsOut)*$/Number(f.tokensIn)*100)/100:Math.round(5990*$/50*100)/100;return{brlRateIdr:y,tryRateIdr:u.tryRateIdr,minecoinRateIdr:$,tokenRateIdr:E,basis:k||h||f?"latest_restock":"latest_default"}}function On(I){if(!I)return b.ERA3;let n=String(I.id||"").trim();if(I.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(In,n))return b.ERA1;let u=r(I.createdAt);if(!Number.isFinite(u))return b.ERA3;if(u<oI)return b.ERA1;if(u<lI)return b.ERA2;return b.ERA3}function O0(I,n=null){let u=On(I),O=String(I?.id||"").trim(),i=Math.max(0,Number(I?.tokenCost)||0),k=Math.max(0,Math.round(Number(I?.totalNominal)||0)),y=0,h="era3_brazil",$="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(In,O))y=In[O],h="excel",$="Excel exact";else if(u.id==="ERA1")y=Math.round(i*1773.05),h="era1_turkey",$="Era 1 TRY rate";else if(u.id==="ERA2")y=Math.round(i*5950),h="era2_bundle",$="Rp 5.950/tok";else{let H=Number(n),z=Number.isFinite(H)&&H>0&&Math.abs(H-1773.05)>=0.05;y=Math.round(i*(z?H:4410.67)),h=z?"live_ledger":"era3_brazil",$=z?"Live ledger":"Rp 4.411/tok"}let f=k-y,E=s(f,k);return{era:u,tokens:i,revenueIdr:k,cogsIdr:y,profitIdr:f,marginPercent:E,source:h,sourceLabel:$}}function rI(I=[],n=null){let u={ERA1:{...b.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...b.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...b.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let $ of Array.isArray(I)?I:[]){if($?.status!=="SUCCESS")continue;let f=O0($,n),E=u[f.era.id];if(!E)continue;E.salesCount+=1,E.tokensSold+=f.tokens,E.grossRevenue+=f.revenueIdr,E.capitalCost+=f.cogsIdr,E.grossProfit+=f.profitIdr}let O=[u.ERA1,u.ERA2,u.ERA3].map(($)=>({...$,marginPercent:s($.grossProfit,$.grossRevenue)})),i=($)=>{let f=$.reduce((E,H)=>({salesCount:E.salesCount+H.salesCount,tokensSold:E.tokensSold+H.tokensSold,grossRevenue:E.grossRevenue+H.grossRevenue,capitalCost:E.capitalCost+H.capitalCost,grossProfit:E.grossProfit+H.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...f,marginPercent:s(f.grossProfit,f.grossRevenue)}},k=i([O[2]]),y=i([O[0],O[1]]),h=i(O);return{eras:O,activeTotal:k,archiveTotal:y,allTime:h}}function aI(I,n,u){let O=N0(u);if(n==="all")return I;if(n==="year")return I.filter((i)=>{let k=r(i.createdAt);return Number.isFinite(k)&&N0(k).year===O.year});if(n==="month")return I.filter((i)=>{let k=r(i.createdAt);return Number.isFinite(k)&&N0(k).ym===O.ym});if(n==="week"){let i=Date.parse(`${O.ymd}T00:00:00+07:00`)-518400000;return I.filter((k)=>{let y=r(k.createdAt);return Number.isFinite(y)&&y>=i})}if(n==="day")return I.filter((i)=>{let k=r(i.createdAt);return Number.isFinite(k)&&N0(k).ymd===O.ymd});return I}function tI(I,n,u=!1){let O=N0(n),i=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(I==="day")return`Today (${O.ymd})`;if(I==="week")return"Last 7 Days";if(I==="month")return`Month (${O.ym})`;if(I==="year")return`Year (${O.year}) · ${i}`;return i}function c0(I,n=[],u=[]){let O=Array.isArray(I?.accountWallets)?I.accountWallets:[],i=O.length>0?O.filter((N)=>N.status!=="RETIRED"&&N.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((N)=>N.status!=="RETIRED"&&N.status!=="BANNED"),k=Array.isArray(u)&&u.length>0?_0(u,I?.weightedRates):un(I?.weightedRates),y=I?.assetValuation,h=y&&Number.isFinite(Number(y.brlCount))?Math.round(Number(y.brlCount)*100)/100:Math.round(i.reduce((N,Y)=>N+(Number(Y.brl)||0),0)*100)/100,$=y&&Number.isFinite(Number(y.minecoinsCount))?Math.round(Number(y.minecoinsCount)):Math.round(i.reduce((N,Y)=>N+(Number(Y.minecoins)||0),0)),f=y&&Number.isFinite(Number(y.tokensCount))?Math.round(Number(y.tokensCount)):Math.round(i.reduce((N,Y)=>N+(Number(Y.tokens??Y.tokenBalance)||0),0)),E=Math.round(i.reduce((N,Y)=>N+(Number(Y.costumeTokens)||0),0)),H=Math.round(h*k.brlRateIdr),z=Math.round($*k.minecoinRateIdr),A=Math.round(f*k.tokenRateIdr);return{activeAccountsCount:i.length,totalBrl:h,brlIdr:H,totalMinecoins:$,minecoinsIdr:z,totalTokens:f,tokensIdr:A,totalCostumeTokens:E,totalValueIdr:H+z+A,rates:k}}function cn(I=[]){let n=(Array.isArray(I)?I:[]).filter((k)=>k?.status==="SUCCESS"&&On(k).id==="ERA2").sort((k,y)=>(r(y.createdAt)||0)-(r(k.createdAt)||0)),u=n.reduce((k,y)=>k+Math.max(0,Number(y.tokenCost)||0),0),O=Math.ceil(u/20),i=n.map((k)=>{let y=Math.max(0,Number(k.tokenCost)||0),h=Math.round(y*5950);return{id:`win-${k.id}`,occurredAt:k.createdAt,type:"HIVE_SALE",description:`${k.itemName||"Hive Gift"} (${y} tok · COGS Rp ${h.toLocaleString("id-ID")})`,orderId:k.id,recipient:k.gamertag||null,accountName:k.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(k.totalNominal)||0)),cashOut:h,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:y}});if(O>0)i.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${O} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${O} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:O*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:O*2740,minecoinsOut:O*2635,tokensIn:O*20,tokensOut:0});return i}function vn(I,n=[],u="all",O={}){let i=typeof O==="number"?{nowMs:O,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:O?.nowMs??Date.now(),brazilEraOnly:Boolean(O?.brazilEraOnly),ledgerEntries:Array.isArray(O?.ledgerEntries)?O.ledgerEntries:[]},{nowMs:k,brazilEraOnly:y,ledgerEntries:h}=i,$=(Array.isArray(n)?n:[]).filter((G)=>G?.status==="SUCCESS");if($.length===0)return I;let f=I&&typeof I==="object"?I:{},E=h.length>0?_0(h,f.weightedRates):un(f.weightedRates),H=h.length>0||!n0(f.weightedRates)?E.tokenRateIdr:null,z=rI($,H),A=Array.isArray(f.categories)?f.categories.find((G)=>G.code==="HIVE"):null,N=Number(A?.salesCount)||0;if(!y&&N>$.length&&Number(f.performance?.capitalCost)>0)return{...f,weightedRates:E,eraBreakdown:z,brazilEraOnly:y,eraReconciled:!0};let _=y?$.filter((G)=>On(G).id==="ERA3"):$,J=aI(_,u,k),X=0,Z=0,B=0,P=new Map;for(let G of J){let c=O0(G,H);X+=c.revenueIdr,Z+=c.cogsIdr,B+=1;let h0=r(G.createdAt);if(!Number.isFinite(h0))continue;let V0=N0(h0),e=u==="day"?`${V0.hour}:00`:u==="week"||u==="month"?V0.ymd.slice(5):V0.ym,B0=P.get(e)||{label:e,revenue:0,netProfit:0,sales:0};B0.revenue+=c.revenueIdr,B0.netProfit+=c.profitIdr,B0.sales+=1,P.set(e,B0)}let L0=(Array.isArray(f.categories)?f.categories:[]).find((G)=>G.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},s0=Number(L0.grossRevenue)||0,Wn=Number(L0.capitalCost)||0,Cn=Number(L0.salesCount)||0,o0=Number(f.performance?.opCost??f.opExpenses?.totalIdr)||0,l0=u==="all",D0=X+(l0?s0:0),qn=Z+(l0?Wn:0),r0=B+(l0?Cn:0),Xn=D0-qn,Tn=Xn-o0,dI=r0>0?Math.round(D0/r0):0,jn=new Map;for(let G of Array.isArray(f.monthlyMatrix)?f.monthlyMatrix:[])if(G?.month)jn.set(G.month,Number(G.opCost)||0);let a0=new Map;for(let G of _){let c=r(G.createdAt);if(!Number.isFinite(c))continue;let h0=N0(c).ym,V0=O0(G,H),e=a0.get(h0)||{month:h0,grossRevenue:0,capitalCost:0,opCost:jn.get(h0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};e.grossRevenue+=V0.revenueIdr,e.capitalCost+=V0.cogsIdr,e.grossProfit+=V0.profitIdr,e.sales+=1,a0.set(h0,e)}let cI=Array.from(a0.values()).sort((G,c)=>c.month.localeCompare(G.month)).map((G)=>{let c=G.grossProfit-G.opCost;return{...G,netProfit:c,marginPercent:s(c,G.grossRevenue)}}),Zn=Array.from(P.values()).sort((G,c)=>G.label.localeCompare(c.label)),T0=y?z.activeTotal:z.allTime,M0=T0.grossRevenue,Qn=T0.capitalCost,Gn=T0.grossProfit,Y0=M0+s0,vI=Qn+Wn,Un=T0.salesCount+Cn,xn=Y0-vI,pI=Number(f.opExpenses?.totalIdr??o0)||0,mI=xn-pI,bI=[{code:"HIVE",label:"Hive Gifting",salesCount:T0.salesCount,grossRevenue:M0,capitalCost:Qn,grossProfit:Gn,marginPercent:s(Gn,M0),revenueSharePercent:s(M0,Y0)},{...L0,revenueSharePercent:s(s0,Y0)}],l=f.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},Fn=l.tokensIdr>0&&!n0(f.weightedRates)?l.tokensIdr:Math.round((Number(l.tokensCount)||0)*E.tokenRateIdr),Ln=l.minecoinsIdr>0&&!n0(f.weightedRates)?l.minecoinsIdr:Math.round((Number(l.minecoinsCount)||0)*E.minecoinRateIdr),Dn=l.brlIdr>0&&!n0(f.weightedRates)?l.brlIdr:Math.round((Number(l.brlCount)||0)*E.brlRateIdr),Mn={...l,tokensIdr:Fn,minecoinsIdr:Ln,brlIdr:Dn,totalIdr:Fn+Ln+Dn},Bn=Number(f.bankBalance)||0,t0=Bn+Mn.totalIdr;return{...f,weightedRates:E,assetValuation:Mn,netWorth:t0,performance:{range:u,label:tI(u,k,y),grossRevenue:D0,capitalCost:qn,opCost:o0,grossProfit:Xn,netProfit:Tn,marginPercent:s(Tn,D0),salesCount:r0,aov:dI},chartBuckets:Zn.length>0?Zn:f.chartBuckets||[],monthlyMatrix:cI,categories:bI,ratios:{...f.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:Un>0?Math.round(Y0/Un):0,grossMargin:s(xn,Y0),netMargin:s(mI,Y0),cashLiquidityRatio:t0>0?s(Bn,t0):f.ratios?.cashLiquidityRatio||0},eraBreakdown:z,brazilEraOnly:y,eraReconciled:!0}}var yn=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var zn=new Set(["HIVE_SALE","REFUND_REVERSAL"]),bn=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Vn=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],Rn=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],eI={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},$0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],Nn=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function n2(I={},n={},u=""){let O=[],i=String(u||"").trim();for(let k of Nn){let y=n[k.key];if(y===""||y===null||y===void 0)continue;let h=Math.round(Number(I?.[k.key])||0),$=Math.max(0,Math.round(Number(y)||0)),f=$-h;if(f===0)continue;O.push({type:"BANK_ADJUSTMENT",description:i?`${i} (${k.label})`:`Balance Sync: ${k.label} -> ${C($)}`,accountName:null,paymentChannel:k.key,cashIn:f>0?f:0,cashOut:f<0?Math.abs(f):0})}return O}function I2(I,n="QRIS",u="BANK",O=""){let i=Math.round(Number(I)||0);if(i<=0)throw new Error("Transfer amount must be greater than Rp 0");let k=String(n||"QRIS").toUpperCase(),y=String(u||"BANK").toUpperCase();if(k===y)throw new Error("Source and destination channels must be different");let h=(f)=>Nn.find((E)=>E.key===f)?.label||f,$=String(O||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${$} Out (${h(k)} -> ${h(y)})`,accountName:null,paymentChannel:k,cashIn:0,cashOut:i},{type:"BANK_ADJUSTMENT",description:`${$} In (${h(k)} -> ${h(y)})`,accountName:null,paymentChannel:y,cashIn:i,cashOut:0}]}var u2=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],O2=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],i2={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function F(I){let n=Math.round(Number(I)||0);return n>0?n:0}function p0(I){let n=Number(I)||0;return n>0?Math.round(n*100)/100:0}function kn(I,n){if(!I)return"-";return`${I>0?"+":"-"}${n(Math.abs(I))}`}function J0(I){if(!I)return"COIN_SALE";if(bn.some((n)=>n.id===I))return I;return eI[String(I).toLowerCase()]||"COIN_SALE"}function fn(I){let n=J0(I);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function pn(I,n){let u=J0(I);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function m0(I=[],n=[],u="filter"){let O=new Map;for(let y of[...I,...n]){let h=String(y?.gamertag||"").trim();if(!h||O.has(h.toLowerCase()))continue;O.set(h.toLowerCase(),{gamertag:h,status:String(y?.status||"ACTIVE").toUpperCase()})}let i=Array.from(O.values()).sort((y,h)=>{let $=y.status==="RETIRED"||y.status==="BANNED"?1:0,f=h.status==="RETIRED"||h.status==="BANNED"?1:0;if($!==f)return $-f;return y.gamertag.localeCompare(h.gamertag)}),k=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let y of i){let h=y.status==="RETIRED"||y.status==="BANNED";k.push({value:y.gamertag,label:u==="filter"?`Account: ${y.gamertag}${h?` (${y.status})`:""}`:`${y.gamertag}${h?` (${y.status})`:""}`})}return k}function sn(I){let n=String(I||"").trim();if(!n)return;let u=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))u=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))u=n.replace(/\s+/,"T");let O=new Date(u);if(Number.isNaN(O.getTime()))throw new Error("Invalid date/time selected");return O.toISOString()}function $n(I){let n=String(I||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function y2(I,n={}){let u=J0(I),O=sn(n.backdate),i=$n(n.accountName),k=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,y=O?{occurredAt:O}:{};switch(u){case"COIN_SALE":{let h=String(n.itemName||"").trim()||"Minecoins",$=String(n.buyer||"").trim()||null,f=String(n.recipient||"").trim()||$,E=F(n.cashIn),H=F(n.cashOut),z=F(n.minecoinsIn),A=F(n.minecoinsOut),N=F(n.capitalCostIdr),Y=String(n.description||"").trim()||`${h}${$?` -> ${$}`:""}`;return{...y,type:"COIN_SALE",description:Y,buyer:$,recipient:f,itemName:h,accountName:i,paymentChannel:k||"QRIS",cashIn:E,cashOut:H,minecoinsIn:z,minecoinsOut:A,...H===0&&N>0?{capitalCostIdr:N}:{}}}case"FX_DEPOSIT":{let h=p0(n.fxIn),$=F(n.cashOut),f=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${h})`;return{...y,type:"FX_DEPOSIT",description:f,accountName:i,paymentChannel:k||"BANK",fxCurrency:"BRL",fxIn:h,cashOut:$}}case"MINECOIN_BUY":{let h=F(n.minecoinsIn),$=p0(n.fxOut),f=F(n.cashOut),E=String(n.description||"").trim()||`Buy ${q(h)} Minecoins`;return{...y,type:"MINECOIN_BUY",description:E,accountName:i,minecoinsIn:h,cashOut:f,fxCurrency:$>0?"BRL":null,fxOut:$}}case"TOKEN_CONVERT":{let h=F(n.tokensIn),$=F(n.minecoinsOut),f=String(n.description||"").trim()||`${h} gift tokens`;return{...y,type:"TOKEN_CONVERT",description:f,accountName:i,tokensIn:h,minecoinsOut:$}}case"GIVEAWAY":{let h=F(n.tokensOut),$=F(n.cashOut),f=F(n.capitalCostIdr),E=String(n.recipient||"").trim()||null,H=String(n.description||"").trim()||"Giveaway / Promo";return{...y,type:"GIVEAWAY",description:H,accountName:i,recipient:E,tokensOut:h,cashOut:$,...f>0?{capitalCostIdr:f}:{}}}case"OP_COST":{let h=F(n.cashOut),$=F(n.minecoinsOut),f=String(n.description||"").trim()||"OP Cost";return{...y,type:"OP_COST",description:f,accountName:i,paymentChannel:k,cashOut:h,minecoinsOut:$}}case"PRIVE":{let h=F(n.cashOut),$=String(n.description||"").trim()||"Prive Withdrawal";return{...y,type:"PRIVE",description:$,accountName:i,paymentChannel:k||"BANK",cashOut:h}}case"BANK_ADJUST":{let h=n.adjustKind||"CASHBACK_INTEREST",$=F(n.amount),f=h==="BANK_OUT",E=h==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":h==="BANK_IN"||h==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",H=E==="CAPITAL_INJECTION"?"Capital Injection":E==="BANK_ADJUSTMENT"?f?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...y,type:E,description:String(n.description||"").trim()||H,accountName:i,paymentChannel:k||"BANK",cashIn:f?0:$,cashOut:f?$:0}}case"TOKEN_WRITE_OFF":{let h=F(n.tokensOut),$=F(n.capitalCostIdr),f=String(n.description||"").trim()||"Token Write-Off";return{...y,type:"TOKEN_WRITE_OFF",description:f,accountName:i,tokensOut:h,...$>0?{capitalCostIdr:$}:{}}}}}function hn(I,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${I.map((u)=>`<button type="button" data-${n}="${V(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${V(u.label)}</button>`).join("")}
      </div>
    `}function k2(I){let n=J0(I.mode),u=m0(I.accounts||[],I.wallets||[],"picker"),O=I.accountName||u.find((h)=>h.value!=="__NONE__")?.value||"__NONE__",i=I.paymentChannel||fn(n),k=Number(I.rates?.tokenRateIdr)||o.tokenRateIdr,y="";if(n==="COIN_SALE")y=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${hn(Vn,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${V(I.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${V(I.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${V(I.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${V(I.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${V(I.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${V(I.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${V(I.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${j({id:"ql-channel",options:$0,value:i,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${j({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="FX_DEPOSIT")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${V(I.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${V(I.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${V(I.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${j({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${j({id:"ql-channel",options:$0,value:i,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(n==="MINECOIN_BUY")y=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${hn(Vn,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${V(I.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${V(I.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${V(I.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${V(I.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${j({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
          </div>
        `;else if(n==="TOKEN_CONVERT")y=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${hn(Rn,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${V(I.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${V(I.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${V(I.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${j({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
          </div>
        `;else if(n==="GIVEAWAY")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${V(I.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${V(I.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${V(I.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${V(I.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${j({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${V(q(Math.round(k)))} / tok).
          </div>
        `;else if(n==="OP_COST")y=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${V(I.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${V(I.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${V(I.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${j({id:"ql-channel",options:$0,value:i,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${j({id:"ql-account",options:u,value:I.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="PRIVE")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${V(I.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${V(I.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${j({id:"ql-channel",options:$0,value:i,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let h=I.adjustKind||"CASHBACK_INTEREST";y=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${g({options:u2,value:h,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${V(I.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${V(I.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${j({id:"ql-channel",options:$0,value:i,action:"ql-set-channel"})}
          </div>
        `}else if(n==="TOKEN_WRITE_OFF")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${V(I.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${V(I.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${j({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${V(I.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${bn.map((h)=>`<button type="button" data-ql-mode="${V(h.id)}" class="btn btn-sm btn-pill ${n===h.id?"btn-primary":"btn-secondary"}">${V(h.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${y}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${V(I.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function h2(I,n,u){let O=(i,k)=>{let y=I.querySelector(i);if(y)y.value=String(k)};if(n==="COIN_SALE")if(O("#ql-item",u.itemName),O("#ql-cash-out",u.idrCost),u.fxOut>0)O("#ql-mc-in",0),O("#ql-mc-out",u.minecoins);else O("#ql-mc-in",u.minecoins),O("#ql-mc-out",u.minecoins),O("#ql-cap-cost","");else if(n==="MINECOIN_BUY")O("#ql-mc-in",u.minecoins),O("#ql-cash-out",u.idrCost),O("#ql-fx-out",u.fxOut),O("#ql-desc",u.fxOut>0?`Buy ${q(u.minecoins)} Minecoins (BRL)`:`Buy ${q(u.minecoins)} Minecoins`)}function V2(I,n){let u=(O,i)=>{let k=I.querySelector(O);if(k)k.value=String(i)};u("#ql-tok-in",n.tokens),u("#ql-mc-out",n.minecoinsOut),u("#ql-desc",n.description)}function W0(I,n="COIN_SALE"){let{state:u}=I,O=J0(n),k=m0(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find(($)=>$.value!=="__NONE__")?.value||"__NONE__",y={mode:O,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:pn(O,k),paymentChannel:fn(O),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},h=()=>{let $=k2(y);p($,(f)=>{let E=w(f,(A,N)=>{if(A==="ql-set-account")y.accountName=N;if(A==="ql-set-channel")y.paymentChannel=N});v(f,"ql-adjust-kind",(A)=>{y.adjustKind=A;let N=f.querySelector("#ql-desc");if(N){let Y={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};N.value=Y[A]||N.value}}),f.querySelector("#ql-set-now")?.addEventListener("click",()=>{let A=f0(new Date().toISOString()),N=f.querySelector("#ql-backdate");if(N)N.value=A;y.backdate=A}),f.querySelectorAll("[data-ql-mode]").forEach((A)=>{A.addEventListener("click",()=>{y.mode=J0(A.getAttribute("data-ql-mode")),y.backdate=f.querySelector("#ql-backdate")?.value||"",y.paymentChannel=fn(y.mode),y.accountName=pn(y.mode,k),h()})}),f.querySelectorAll("[data-mc-preset]").forEach((A)=>{A.addEventListener("click",()=>{let N=Vn.find((Y)=>Y.id===A.getAttribute("data-mc-preset"));if(!N)return;if(h2(f,y.mode,N),y.mode==="COIN_SALE"&&N.fxOut>0){let Y=Number(y.rates?.minecoinRateIdr)||o.minecoinRateIdr,_=f.querySelector("#ql-cap-cost");if(_)_.value=String(Math.round(N.minecoins*Y))}K(`Applied ${N.label}`,"info")})}),f.querySelectorAll("[data-tok-preset]").forEach((A)=>{A.addEventListener("click",()=>{let N=Rn.find((Y)=>Y.id===A.getAttribute("data-tok-preset"));if(!N)return;V2(f,N),K(`Applied ${N.label}`,"info")})});let H=f.querySelector("#ql-form"),z=f.querySelector("#ql-submit");return H?.addEventListener("submit",async(A)=>{A.preventDefault();let N=(_)=>f.querySelector(_)?.value??"",Y;try{Y=y2(y.mode,{accountName:y.accountName,paymentChannel:y.paymentChannel,adjustKind:y.adjustKind,backdate:N("#ql-backdate"),buyer:N("#ql-buyer"),itemName:N("#ql-item"),description:N("#ql-desc"),recipient:N("#ql-recipient"),cashIn:N("#ql-cash-in"),cashOut:N("#ql-cash-out"),fxIn:N("#ql-fx-in"),fxOut:N("#ql-fx-out"),minecoinsIn:N("#ql-mc-in"),minecoinsOut:N("#ql-mc-out"),tokensIn:N("#ql-tok-in"),tokensOut:N("#ql-tok-out"),capitalCostIdr:N("#ql-cap-cost"),amount:N("#ql-amount")})}catch(_){K(_?.message||"Invalid input","error");return}if(Y.type==="GIVEAWAY"&&Y.tokensOut<=0&&Y.cashOut<=0){K("Enter tokens out or cash out for giveaway","error");return}if(Y.type==="OP_COST"&&Y.cashOut<=0&&Y.minecoinsOut<=0){K("Enter cash out or minecoins out for OP cost","error");return}z.disabled=!0;try{let _=await T("/api/admin/ledger",Y);U();let J=_?.entry?.orderId||_?.entry?.type||"Entry";if(K(`Saved ${J}`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(_){K(_?.message||"Failed saving ledger entry","error"),z.disabled=!1}}),E})};h()}var f2=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],z2=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],N2=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function v0(I){let n=String(I??"").trim();if(!n||n==="__NONE__")return null;return n}function $2(I={}){let n=String(I.description??"").trim();if(!n)throw new Error("Description is required");let u=sn(I.occurredAt),O=String(I.type??"").trim().toUpperCase(),i=String(I.paymentChannel??"").trim().toUpperCase(),k=String(I.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...O?{type:O}:{},description:n,orderId:v0(I.orderId),accountName:$n(I.accountName),paymentChannel:!i||i==="__NONE__"?null:i,cashIn:F(I.cashIn),cashOut:F(I.cashOut),fxCurrency:!k||k==="__NONE__"?null:k,fxIn:p0(I.fxIn),fxOut:p0(I.fxOut),minecoinsIn:F(I.minecoinsIn),minecoinsOut:F(I.minecoinsOut),tokensIn:F(I.tokensIn),tokensOut:F(I.tokensOut),capitalCostIdr:F(I.capitalCostIdr),buyer:v0(I.buyer),recipient:v0(I.recipient),itemName:v0(I.itemName)}}function A2(I={}){let n=m0(I.accounts||[],I.wallets||[],"picker"),u=$n(I.accountName);if(u&&!n.some(($)=>$.value===u))n.push({value:u,label:u});let O=u||"__NONE__",i=I.paymentChannel?String(I.paymentChannel).toUpperCase():"__NONE__",k=I.fxCurrency?String(I.fxCurrency).toUpperCase():"__NONE__",y=I.occurredAtLocal!==void 0?I.occurredAtLocal:f0(I.occurredAt),h=zn.has(I.type)&&Boolean(I.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${V(I.orderId||I.id||"")}</div>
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
              ${j({id:"el-type",options:f2,value:I.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${V(y)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${V(I.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${V(I.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${V(I.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${j({id:"el-fx-currency",options:N2,value:k,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${V(I.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${V(I.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${V(I.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${V(I.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${V(I.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${V(I.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${V(I.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${j({id:"el-account",options:n,value:O,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${j({id:"el-channel",options:z2,value:i,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${V(I.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${V(I.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${V(I.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${V(I.recipient??"")}" />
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
    `}function on(I,n,u){let O=zn.has(n.type)&&Boolean(n.orderId);d({title:O?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:O?`Removes "${n.description}" (${S(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${S(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await u0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),K("Ledger entry deleted","info"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function H2(I,n,{onDeletedOrSaved:u}={}){if(!n)return;let{state:O}=I,i={...n,accounts:O.accounts||[],wallets:O.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:f0(n.occurredAt)},k=A2(i);p(k,(y)=>{let h=w(y,(E,H)=>{if(E==="el-set-type")i.type=H;if(E==="el-set-account")i.accountName=H;if(E==="el-set-channel")i.paymentChannel=H;if(E==="el-set-fx-currency")i.fxCurrency=H});y.querySelector("#el-set-now")?.addEventListener("click",()=>{let E=f0(new Date().toISOString()),H=y.querySelector("#el-occurred-at");if(H)H.value=E;i.occurredAtLocal=E}),y.querySelector("#el-delete")?.addEventListener("click",()=>{U(),on(I,n,u)});let $=y.querySelector("#el-form"),f=y.querySelector("#el-submit");return $?.addEventListener("submit",async(E)=>{E.preventDefault();let H=(A)=>y.querySelector(A)?.value??"",z;try{z=$2({occurredAt:H("#el-occurred-at"),type:i.type,description:H("#el-desc"),orderId:H("#el-order-id"),accountName:i.accountName,paymentChannel:i.paymentChannel,cashIn:H("#el-cash-in"),cashOut:H("#el-cash-out"),fxCurrency:i.fxCurrency,fxIn:H("#el-fx-in"),fxOut:H("#el-fx-out"),minecoinsIn:H("#el-mc-in"),minecoinsOut:H("#el-mc-out"),tokensIn:H("#el-tok-in"),tokensOut:H("#el-tok-out"),capitalCostIdr:H("#el-cap-cost"),buyer:H("#el-buyer"),recipient:H("#el-recipient"),itemName:H("#el-item")})}catch(A){K(A?.message||"Invalid input","error");return}if(f)f.disabled=!0;try{if(await R(`/api/admin/ledger/${encodeURIComponent(n.id)}`,z),U(),K("Ledger entry updated","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(A){if(K(A?.message||"Failed updating ledger entry","error"),f)f.disabled=!1}}),h})}function E2({tab:I="sync",channels:n={},fromChannel:u="QRIS",toChannel:O="BANK"}={}){let i={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},k=i.BANK+i.QRIS,y=I==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${j({id:"bs-from",options:$0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${j({id:"bs-to",options:$0,value:O,action:"bs-set-to"})}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${i[u]>0?i[u]:""}" placeholder="e.g. 250000" required />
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
                  ${Nn.map((h)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${V(h.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${C(i[h.key])} &middot; ${V(h.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${V(h.key)}"
                            data-bs-channel="${V(h.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${i[h.key]}"
                            aria-label="${V(h.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${C(k)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${C(k)}</strong></span>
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
        ${y}
      </div>
    `}function An(I,n="sync"){let u=I.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},O={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},i=()=>{let k=E2({tab:O.tab,channels:u,fromChannel:O.fromChannel,toChannel:O.toChannel});p(k,(y)=>{let h=w(y,(H,z)=>{if(H==="bs-set-from")O.fromChannel=z;if(H==="bs-set-to")O.toChannel=z});y.querySelectorAll("[data-bs-tab]").forEach((H)=>{H.addEventListener("click",()=>{O.tab=H.getAttribute("data-bs-tab")||"sync",i()})}),y.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{U(),W0(I,"BANK_ADJUST")});let $=()=>{let H=0;y.querySelectorAll("[data-bs-channel]").forEach((A)=>{H+=Math.max(0,Math.round(Number(A.value)||0))});let z=y.querySelector("#bs-new-total");if(z)z.textContent=C(H)};return y.querySelectorAll("[data-bs-channel]").forEach((H)=>{H.addEventListener("input",$)}),y.querySelector("#bs-sync-form")?.addEventListener("submit",async(H)=>{H.preventDefault();let z={};y.querySelectorAll("[data-bs-channel]").forEach((_)=>{z[_.getAttribute("data-bs-channel")]=_.value});let A=y.querySelector("#bs-sync-note")?.value||"",N=n2(u,z,A);if(N.length===0){K("All balances already match","info"),U();return}let Y=y.querySelector("#bs-sync-submit");if(Y)Y.disabled=!0;try{for(let _ of N)await T("/api/admin/ledger",_);if(U(),K(`Synced ${N.length} channel balance(s)`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(_){if(K(_?.message||"Failed syncing balances","error"),Y)Y.disabled=!1}}),y.querySelector("#bs-transfer-form")?.addEventListener("submit",async(H)=>{H.preventDefault();let z=y.querySelector("#bs-transfer-amount")?.value,A=y.querySelector("#bs-transfer-note")?.value||"",N;try{N=I2(z,O.fromChannel,O.toChannel,A)}catch(_){K(_?.message||"Invalid transfer input","error");return}let Y=y.querySelector("#bs-transfer-submit");if(Y)Y.disabled=!0;try{for(let _ of N)await T("/api/admin/ledger",_);if(U(),K(`Recorded ${C(Number(z))} transfer`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(_){if(K(_?.message||"Failed recording transfer","error"),Y)Y.disabled=!1}}),h})};i()}async function Hn(I,n={}){let{state:u}=I,O=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")O.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")O.set("type",u.ledgerTypeFilter);if(O.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())O.set("search",u.ledgerSearch.trim());O.set("page",String(u.ledgerPage||1)),O.set("limit","25");let i=await Q(`/api/admin/ledger?${O.toString()}`,n);if(u.ledgerEntries=Array.isArray(i.entries)?i.entries:[],u.ledgerPagination=i.pagination||{page:1,limit:25,total:0,totalPages:1},i.rates)u.ledgerRates=i.rates;return i}function Y2(I,{readOnly:n=!1}={}){if(!I||I.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return I.map((u)=>{let O=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),i=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,k=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),y=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),h=u.fxCurrency==="TRY"&&i!==0,$=u.fxCurrency==="BRL"&&i!==0,f=i2[u.type]||{label:u.type,cls:"badge-muted"},E=!n&&zn.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${f.cls}">${V(f.label)}</span>
                    ${E?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${V(u.orderId)}</strong>`:""}
                    ${h?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${$?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${V(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${V(S(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${V(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${O>0?"var(--success)":O<0?"var(--danger)":"var(--text-muted)"};">
                  ${V(kn(O,C))}
                </td>
                <td class="num-right mono" style="color:${$?"var(--success)":"var(--text-muted)"};">
                  ${i===0?"-":`${i>0?"+":"-"}${V(q(Math.abs(i)))} ${V(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${k>0?"var(--accent-text)":k<0?"var(--warning)":"var(--text-muted)"};">
                  ${V(kn(k,q))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${y>0?"var(--success)":y<0?"var(--danger)":"var(--text-muted)"};">
                  ${V(kn(y,q))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${V(u.accountName||"-")}</div>
                  ${u.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${V(u.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${n?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${V(u.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${V(u.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function mn(I,n){let u=(n.ledgerSearch||"").trim().toLowerCase(),O=n.ledgerTypeFilter||"ALL",i=O==="ALL"?null:new Set(O.split(",")),k=I.filter((H)=>{if(i&&!i.has(H.type))return!1;if(u){if(![H.description,H.orderId,H.accountName,H.recipient,H.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),y=25,h=k.length,$=Math.max(1,Math.ceil(h/25)),f=Math.min($,Math.max(1,Number(n.ledgerPage)||1)),E=(f-1)*25;return{entries:k.slice(E,E+25),pagination:{page:f,limit:25,total:h,totalPages:$}}}function ln(I){let{state:n}=I,u=m0(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),O=n.ledgerRates||n.financeSummary?.weightedRates,i=n.ledgerEntries||[],k=_0(i,O),y=c0(n.financeSummary,n.accounts,i),h=n.ledgerMethodTab||"BRAZIL",$=cn(n.orders||[]),f=[{value:"BRAZIL",label:`Brazil Method (Live · ${q(n.ledgerPagination?.total??i.length)})`},{value:"WINDOWS",label:`Windows Bundle (${q($.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${q(yn.length)})`}],E=i,H=n.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},z=h==="WINDOWS"||h==="TURKEY";if(h==="WINDOWS"){let A=mn($,n);E=A.entries,H=A.pagination}else if(h==="TURKEY"){let A=mn(yn,n);E=A.entries,H=A.pagination}return`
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
              ${x.refresh}<span>${n.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${x.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${q(y.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${C(y.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${V(Number(y.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${C(y.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${q(y.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${C(y.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${q(y.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${C(y.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${q(y.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${k?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${C(k.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${V(Number(k.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${V(Number(k.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${g({options:f,value:h,action:"ledger-method-tab"})}
          </div>

          ${h==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:h==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${j({id:"ledger-account",options:u,value:n.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${D({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${g({options:O2,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${V(n.ledgerSearch||"")}"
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
                ${Y2(E,{readOnly:z})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${H.page} of ${H.totalPages} &middot; ${q(H.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${H.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${H.page>=H.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function rn(I,n){let u=I.querySelector("#ledger-view-root");if(!u)return()=>{};let O=null,i=async()=>{let h=typeof document!=="undefined"?document.activeElement:null,$=h?.id==="ledger-search-input",f=$?h.selectionStart:null,E=$?h.selectionEnd:null;n.state.ledgerLoading=!0;try{await Hn(n)}catch(H){K(H?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),$){let H=I.querySelector("#ledger-search-input");if(H){if(H.focus(),f!==null&&E!==null)H.setSelectionRange(f,E)}}}},k=w(u,(h,$)=>{if(h==="set-ledger-account")n.state.ledgerAccountFilter=$,n.state.ledgerPage=1,i()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{W0(n,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{An(n,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{d({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let h of dn)await T("/api/admin/ledger",h);if(K("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await i()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{i()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,i()}),v(u,"ledger-method-tab",(h)=>{n.state.ledgerMethodTab=h||"BRAZIL",n.state.ledgerPage=1,n.render()}),v(u,"ledger-type",(h)=>{if(n.state.ledgerTypeFilter=h,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")i();else n.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(h)=>{if(n.state.ledgerSearch=h.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let $=h.target.selectionStart,f=h.target.selectionEnd;n.render();let E=I.querySelector("#ledger-search-input");if(E){if(E.focus(),$!==null&&f!==null)E.setSelectionRange($,f)}return}clearTimeout(O),O=setTimeout(()=>{i()},280)}),u.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((n.state.ledgerPage||1)>1)if(n.state.ledgerPage-=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")i();else n.render()}),u.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let $=n.state.ledgerPagination?.totalPages||1;if((n.state.ledgerPage||1)<$)n.state.ledgerPage=(n.state.ledgerPage||1)+1,i()}else n.state.ledgerPage=(n.state.ledgerPage||1)+1,n.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-ledger-edit"),f=(n.state.ledgerEntries||[]).find((E)=>E.id===$);if(!f)return;H2(n,f,{onDeletedOrSaved:i})})}),u.querySelectorAll("[data-ledger-del]").forEach((h)=>{h.addEventListener("click",()=>{let $=h.getAttribute("data-ledger-del"),f=(n.state.ledgerEntries||[]).find((E)=>E.id===$);if(!f)return;on(n,f,i)})}),()=>{clearTimeout(O),k()}}function A0(I){return vn(I?.financeSummary||null,I?.orders||[],I?.financeRange||"all",{brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:I?.ledgerEntries||[]})}var K2=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],_2=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],J2=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function W2(I="all"){return{range:I,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function an(I){if(I>=1e6)return`${(I/1e6).toFixed(1)}M`;if(I>=1000)return`${Math.round(I/1000)}k`;return String(Math.round(I))}function C2(I,n){if(!I||I.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&I[n])return{...I[n],idx:n};let u=0;for(let O=1;O<I.length;O++)if((I[O].revenue||0)>=(I[u].revenue||0))u=O;return{...I[u],idx:u}}function tn(I){let n=Number(I.revenue)||0,u=Number(I.netProfit)||0,O=n>0?Math.round(u/n*100):0;return`
      <span><strong>${V(I.label)}</strong> &middot; ${q(I.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${C(n)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${C(u)}</strong> (${O}%)</span>
      </span>
    `}function q2(I,n){let u=Array.isArray(I)&&I.length>0?I:[{label:"-",revenue:0,netProfit:0,sales:0}],O=Math.max(1e5,...u.map((N)=>Math.max(0,Number(N.revenue)||0))),i=u.length>14?30:48,k=Math.max(520,62+u.length*i),y=198,h=48,$=30,f=152,E=(k-48-12)/u.length,H=Math.max(6,Math.min(15,Math.floor(E*0.34))),z=Math.max(24,Math.floor(E*0.92)),A=C2(u,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${k} 198" style="width:100%;min-width:${Math.min(k,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${k-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${k-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${k-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${V(an(O))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${V(an(O/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((N,Y)=>{let _=48+E*Y+E/2,J=Math.max(0,Number(N.revenue)||0),X=Number(N.netProfit)||0,Z=J>0?Math.max(6,Math.round(J/O*152)):3,B=X>0?Math.max(6,Math.round(X/O*152)):3,P=A.idx===Y&&n!==null&&n!==void 0,F0=X<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${Y}" style="cursor:pointer;">
                        <rect data-chart-bg="${Y}" x="${_-z/2}" y="10" width="${z}" height="162" rx="8" fill="${P?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${_-H-1.5}" y="${166-Z}" width="${H}" height="${Z}" rx="3" fill="var(--accent)" opacity="${J>0?0.92:0.24}"/>
                        <rect x="${_+1.5}" y="${166-B}" width="${H}" height="${B}" rx="3" fill="${F0}" opacity="${X!==0?0.92:0.24}"/>
                        <text x="${_}" y="190" text-anchor="middle" fill="${P?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${V(N.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${tn(A)}
        </div>
      </div>
    `}async function C0(I,n={}){let{state:u}=I,O=u.financeRange||"all",i=await Q(`/api/admin/finance/summary?range=${encodeURIComponent(O)}`,n);if(i.summary){u.financeSummary=i.summary,u.ledgerRates=i.summary.weightedRates||u.ledgerRates;let k=i.summary.monthlyMatrix||[];if(k.length>0&&(!u.priveMonth||!k.some((y)=>y.month===u.priveMonth)))u.priveMonth=k[0].month}return i}async function j0(I,n={}){let{state:u}=I,O=new URLSearchParams;if(O.set("range",u.financeRange||"all"),O.set("category",u.txCategoryFilter||"ALL"),O.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())O.set("search",u.txSearch.trim());O.set("page",String(u.txPage||1)),O.set("limit","25");let i=await Q(`/api/admin/finance/transactions?${O.toString()}`,n);return u.txItems=Array.isArray(i.items)?i.items:[],u.txPagination=i.pagination||{page:1,limit:25,total:0,totalPages:1},i}function En(I){let{state:n}=I,u=n.financeRange||"all",O=Boolean(n.brazilEraOnly),i=A0(n),k=i?.performance||W2(u),y=i?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${O?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${O?"Brazil Method Only (Dec 12+) · Show All":"All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${V(k.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${K2.map((h)=>{let $=u===h.key;return`<button type="button" data-set-range="${h.key}" aria-pressed="${$?"true":"false"}" class="btn btn-sm btn-pill ${$?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${h.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${C(k.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${C(k.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${C(k.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${k.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${C(k.netProfit)} <span style="font-size:12px;">(${k.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${q(k.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${C(k.aov)})</span>
            </div>
          </div>
        </div>

        ${q2(y,n.activeChartIdx)}
      </div>
    `}function Yn(I,n,u){I.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),I.querySelectorAll("[data-set-range]").forEach((i)=>{i.addEventListener("click",async()=>{let k=i.getAttribute("data-set-range");if(!k||k===n.state.financeRange)return;n.state.financeRange=k,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let y=[C0(n)];if(typeof u==="function")y.push(u());await Promise.all(y)}catch(y){K(y?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let O=(i)=>{let k=A0(n.state)?.chartBuckets||[];if(!k[i])return;n.state.activeChartIdx=i;let y=I.querySelector("#chart-readout-bar");if(y)y.innerHTML=tn({...k[i],idx:i});I.querySelectorAll("[data-chart-bg]").forEach((h)=>{let $=Number(h.getAttribute("data-chart-bg"));h.setAttribute("fill",$===i?"var(--accent-soft)":"transparent")})};I.querySelectorAll("[data-chart-idx]").forEach((i)=>{let k=Number(i.getAttribute("data-chart-idx"));i.addEventListener("click",()=>O(k)),i.addEventListener("mouseenter",()=>O(k))})}function X2(I){let n=I?.eraBreakdown?.eras||[{...b.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...b.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...b.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[n[2],n[1],n[0]].filter(Boolean),O=I?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(O?.salesCount>0)&&O?`<span class="badge badge-success mono">All Time: ${q(O.salesCount)} orders &middot; ${C(O.grossRevenue)} &middot; ${O.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((k)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${k.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${k.badgeCls}">${V(k.shortLabel)}</span>
                        <span class="badge ${k.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${k.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${V(k.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${V(k.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${q(k.salesCount)} &middot; ${q(k.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${C(k.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${C(k.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${k.grossProfit>=0?"var(--success)":"var(--danger)"};">${C(k.grossProfit)} (${k.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${i0.rowsCount} rows &middot; ${i0.startDate} to ${i0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${C(i0.closingCashIdr)}</strong> &middot;
            Prive ${C(i0.priveIdr)} &middot;
            OP ${C(i0.opCostIdr)} &middot;
            Cashback ${C(i0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function T2(I){let n=I?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(I?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${n.roi}%`:"INFINITE",sub:u>0?`On ${C(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${n.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:C(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((i)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${V(i.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${i.color};margin-top:3px;">${V(i.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${V(i.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function j2(I){let n=(I?.categories||[]).filter((O)=>O.code==="HIVE"||O.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((O)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${O.code==="HIVE"?"badge-accent":"badge-success"}">${V(O.code)}</span>
                        <strong style="font-size:14px;">${V(O.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${q(O.salesCount)} sales &middot; ${O.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${C(O.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${C(O.capitalCost)}</span>
                      <strong style="color:var(--success);">+${C(O.grossProfit)} (${O.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function Z2(I){let n=I?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${C(n.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${q(n.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${C(n.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${q(n.tokenWriteOffTokens)} tok (${n.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${C(I?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!n.items||n.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${n.items.map((u)=>`
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${u.type==="OP_COST"?"badge-danger":"badge-warning"}">${u.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${V(u.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${V(S(u.occurredAt))}
                                    ${u.accountName?` &middot; ${V(u.accountName)}`:""}
                                    ${u.recipient?` &middot; &rarr; ${V(u.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${C(u.costIdr)}</strong>
                                  ${u.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${q(u.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Q2(I,n){let u=I.txItems||[],O=I.txPagination||{page:1,limit:25,total:0,totalPages:1},i=n?.weightedRates,k=i&&!n0(i)?Number(i.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${g({options:_2,value:I.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${j({id:"tx-method",options:J2,value:I.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${V(I.txSearch||"")}"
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((y)=>{let $=y.category==="HIVE"?O0({id:y.orderId,createdAt:y.occurredAt,tokenCost:y.tokenCost,totalNominal:y.grossRevenue},k):null,f=$?$.cogsIdr:y.capitalCostIdr,E=$?$.profitIdr:y.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${V(y.orderId)}</strong>
                                        <span class="badge ${y.category==="HIVE"?"badge-accent":"badge-success"}">${V(y.category)}</span>
                                        ${$?`<span class="badge ${$.era.badgeCls}">${V($.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${V(S(y.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${V(y.buyer)}</strong>
                                      ${y.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${V(y.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${V(y.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${y.accountName?V(y.accountName):"-"}
                                        ${y.tokenCost>0?` &middot; ${q(y.tokenCost)} tok`:""}
                                        ${y.minecoinsOut>0?` &middot; ${q(y.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${V(y.paymentChannel)}</td>
                                    <td class="num-right mono">${C(y.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${C(f)}</td>
                                    <td class="num-right mono" style="color:${E>=0?"var(--success)":"var(--danger)"};font-weight:800;">${C(E)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${O.page} of ${O.totalPages} &middot; ${q(O.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${O.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${O.page>=O.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function en(I){let{state:n}=I,u=A0(n);return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Finance &amp; Analytics</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">HIVE orders auto-sync by procurement method &middot; manual sales are COIN only</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${x.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${x.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${En(I)}
        ${X2(u)}
        ${T2(u)}
        ${j2(u)}
        ${Z2(u)}
        ${Q2(n,u)}
      </div>
    `}function nI(I,n){let u=I.querySelector("#finance-view-root");if(!u)return()=>{};let O=null,i=async()=>{let y=typeof document!=="undefined"?document.activeElement:null,h=y?.id==="tx-search-input",$=h?y.selectionStart:null,f=h?y.selectionEnd:null;n.state.txLoading=!0;try{await j0(n)}catch(E){K(E?.message||"Failed loading transactions","error")}finally{if(n.state.txLoading=!1,n.render(),h){let E=I.querySelector("#tx-search-input");if(E){if(E.focus(),$!==null&&f!==null)E.setSelectionRange($,f)}}}};Yn(u,n,()=>j0(n));let k=w(u,(y,h)=>{if(y==="set-tx-method")n.state.txMethodFilter=h,n.state.txPage=1,i()});return v(u,"tx-category",(y)=>{n.state.txCategoryFilter=y,n.state.txPage=1,i()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([C0(n),j0(n)]),K("Finance synced","success")}catch(y){K(y?.message||"Failed syncing finance","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((y)=>{y.addEventListener("click",()=>{W0(n,y.getAttribute("data-open-quicklog"))})}),u.querySelector("#tx-search-input")?.addEventListener("input",(y)=>{n.state.txSearch=y.target.value,n.state.txPage=1,clearTimeout(O),O=setTimeout(()=>{i()},280)}),u.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((n.state.txPage||1)>1)n.state.txPage-=1,i()}),u.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let y=n.state.txPagination?.totalPages||1;if((n.state.txPage||1)<y)n.state.txPage=(n.state.txPage||1)+1,i()}),()=>{clearTimeout(O),k()}}var y0=50;function G2(I,n=[]){if(!I||!Array.isArray(n))return!1;return n.some((u)=>u?.type==="PRIVE"&&(u.orderId===I||String(u.description||"").includes(I)))}function II(I,n,u){let O=String(n||"").trim();if(!O)return u;if(!I||O.includes(I))return O;return`${O} (${I})`}var U2=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function q0(I){if(!I)return!1;return I.status==="REFUND_REQUESTED"||Boolean(I.refundRequestedAt)&&I.status!=="REFUNDED"&&I.status!=="SUCCESS"}function OI(I){if(!I)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(I.status)||q0(I)}function Z0(I=[]){return I.filter(OI).length}var uI={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function iI(I){let n=[K0(I.status)];if(q0(I)&&I.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function x2(I){let n=I.orderFilter||"ALL",u=(I.orderSearch||"").trim().toLowerCase(),O=I.orderSort||"NEEDS_FIRST";return[...I.orders.filter((k)=>{if(n==="NEEDS_ACTION"){if(!OI(k))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(k.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(k.status))return!1}else if(n==="REFUND_REQUESTED"){if(!q0(k))return!1}else if(n!=="ALL"&&k.status!==n)return!1;if(u){if(![k.id,k.gamertag,k.itemName,k.platformUserId,k.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((k,y)=>{let h=new Date(k.createdAt||0).getTime()||0,$=new Date(y.createdAt||0).getTime()||0;if(O==="HIGHEST")return(Number(y.totalNominal)||0)-(Number(k.totalNominal)||0)||$-h;if(O==="NEEDS_FIRST"){let f=q0(k)&&k.status!=="REFUND_REQUESTED"?2:uI[k.status]||9,E=q0(y)&&y.status!=="REFUND_REQUESTED"?2:uI[y.status]||9;return f-E||$-h}return $-h})}function F2(I,n={}){let u=[],O=I.status,i=G2(I.id,n.ledgerEntries);if(O==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${V(I.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${V(I.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${V(I.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(O))u.push(`<button type="button" data-order-act="retry" data-order-id="${V(I.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${V(I.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${V(I.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((q0(I)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(O))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(O))u.push(`<button type="button" data-order-act="refund" data-order-id="${V(I.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(O))u.push(`<button type="button" data-order-act="cancel" data-order-id="${V(I.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(O==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),i)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(I.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${V(I.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function yI(I){let n=I?.ledgerEntries||[],u=I?.ledgerRates||I?.financeSummary?.weightedRates;if(n.length>0)return _0(n,u).tokenRateIdr;if(!u||n0(u))return null;return Number(u.tokenRateIdr)||null}function kI(I,n){if(!I)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(n.orderActionSilent),O=O0(I,yI(n));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${V(I.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${V(I.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${O.era.badgeCls}">${V(O.era.shortLabel)}</span>
          ${iI(I)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${V(I.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${V(I.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${V(I.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${V(I.uniqueCode)})</span>
          <strong class="mono">${C(I.totalNominal)}</strong>
        </div>
        ${I.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${V(I.voucherCode)} (-${C(I.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(I.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${V(O.sourceLabel)})</span>
          <span class="mono">${C(O.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${O.profitIdr>=0?"var(--success)":"var(--danger)"};">${C(O.profitIdr)} (${O.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${V(S(I.createdAt))}</span>
        </div>
      </div>

      ${I.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${V(I.failureReason)}</div>`:""}
      ${I.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${V(S(I.refundRequestedAt))}): ${V(I.refundRequestedReason)}</div>`:""}
      ${I.refundNote||I.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${I.refundNote?`Refund Note: ${V(I.refundNote)}`:`Cancel Reason: ${V(I.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${D({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${F2(I,n)}
      </div>
    `}function hI(I){let n=x2(I),u=Math.max(y0,Number(I.orderVisibleCount)||y0),O=n.slice(0,u),i=n.find((h)=>h.id===I.selectedOrderId)||O[0]||null;if(i&&I.selectedOrderId!==i.id)I.selectedOrderId=i.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let k=yI(I),y=Math.max(0,n.length-O.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${q(O.length)} of ${q(n.length)} matching orders</span>
            <span class="mono">Total loaded: ${q((I.orders||[]).length)}</span>
          </div>
          ${O.map((h)=>{let $=i&&i.id===h.id,f=O0(h,k);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${$?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${V(h.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${V(h.id)}</strong>
                            ${iI(h)}
                            <span class="badge ${f.era.badgeCls}">${V(f.era.shortLabel)}</span>
                            <span class="badge badge-muted">${V(h.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${V(h.itemName)} &rarr; <span style="color:var(--accent-text);">${V(h.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${V(S(h.createdAt))} &middot; ${V(h.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${C(h.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(h.tokenCost||0)} tok &middot; COGS ${C(f.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${f.profitIdr>=0?"var(--success)":"var(--danger)"};">${f.profitIdr>=0?"+":""}${C(f.profitIdr)} (${f.marginPercent}%)</div>
                        </div>
                      </div>
                      ${h.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${V(h.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${V(h.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${y>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,y)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${q(n.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${kI(i,I)}
        </div>
      </div>
    `}function L2(I){let n=String(I?.orderId||I?.id||"").trim(),u=n.startsWith("HIVE-");return{id:n,platform:u?"manual_excel":"whatsapp",platformUserId:I.buyer||"-",gamertag:I.recipient||I.buyer||"-",itemName:I.itemName||"Hive Gift",tokenCost:Number(I.tokenCost)||0,uniqueCode:0,totalNominal:Number(I.grossRevenue)||0,capitalCostIdr:Number(I.capitalCostIdr)||0,fulfilledAccountGamertag:I.accountName||null,status:"SUCCESS",createdAt:I.occurredAt}}async function a(I,n={}){let[u,O]=await Promise.all([Q("/api/orders?limit=50",n),Q("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),i=[],k=new Set;for(let y of Array.isArray(u?.orders)?u.orders:[]){if(!y?.id||k.has(y.id))continue;k.add(y.id),i.push(y)}if(O&&Array.isArray(O.items)){let y=[...O.items],h=Math.min(20,Math.max(1,Number(O.pagination?.totalPages)||1));if(h>1){let $=[];for(let E=2;E<=h;E+=1)$.push(Q(`/api/admin/finance/transactions?range=all&category=HIVE&page=${E}&limit=200`,n).catch(()=>null));let f=await Promise.all($);for(let E of f)if(Array.isArray(E?.items))y.push(...E.items)}for(let $ of y){let f=String($?.orderId||$?.id||"").trim();if(!f||k.has(f))continue;k.add(f),i.push(L2($))}}return I.state.orders=i,I.state.orders}function VI(I){let{state:n}=I,u=Z0(n.orders),O=[{value:"ALL",label:`All (${n.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${u})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],i=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${x.refresh}<span>${n.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${g({options:O,value:n.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${V(n.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${j({id:"order-sort",options:i,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${hI(n)}
        </div>
      </div>
    `}function D2(I,n){let u=Boolean(n.state.orderActionSilent),O=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${V(I.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${V(I.itemName)}</strong> &middot; Current: <strong class="mono">${V(I.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${V(I.gamertag)}"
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
          ${D({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;p(O,(i)=>{let k=i.querySelector("#edit-gamertag-input");k?.focus(),k?.select();let y=i.querySelector("#switch-fixtag-silent");y?.addEventListener("click",()=>{u=!u,y.setAttribute("aria-checked",u?"true":"false")});let h=i.querySelector("#edit-gamertag-form"),$=i.querySelector("#btn-save-gamertag");h?.addEventListener("submit",async(f)=>{f.preventDefault();let E=(k?.value||"").trim();if(!U2.test(E)){K("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}$.disabled=!0;try{await T(`/api/orders/${encodeURIComponent(I.id)}/update-gamertag`,{gamertag:E,silent:u}),U(),K(`Updated gamertag for ${I.id} to ${E}`,"success"),await a(n),n.render()}catch(H){K(H?.message||"Failed updating gamertag","error"),$.disabled=!1}})})}function M2(I,n){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${kI(I,n.state)}
      </div>
    `;p(u,(O)=>{O.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(i)=>{n.state.orderActionSilent=!n.state.orderActionSilent,i.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),O.querySelectorAll("[data-order-act]").forEach((i)=>{i.addEventListener("click",()=>{let k=i.getAttribute("data-order-act"),y=i.getAttribute("data-order-id");U(),fI(y,k,n)})})})}async function fI(I,n,u){let O=u.state.orders.find((k)=>k.id===I);if(!O)return;let i=Boolean(u.state.orderActionSilent);if(n==="fixtag"){D2(O,u);return}if(n==="retry"){try{await T(`/api/orders/${encodeURIComponent(O.id)}/retry`,{silent:i}),K(`Order ${O.id} re-enqueued for gifting`,"success"),await a(u),u.render()}catch(k){K(k?.message||"Retry failed","error")}return}if(n==="paid"){d({title:`Mark ${O.id} Paid?`,message:`This records manual payment for ${O.itemName} (${C(O.totalNominal)}) and queues gifting to ${O.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:i,onConfirm:async({silent:k})=>{if(await T(`/api/orders/${encodeURIComponent(O.id)}/paid`,{silent:k}),K(`Order ${O.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(n==="paid_prive"){d({title:`Mark ${O.id} Paid as Prive?`,message:`Marks ${O.id} (${C(O.totalNominal)}) as paid & queues gifting to ${O.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${O.id})`,showSilentToggle:!0,defaultSilent:i,onConfirm:async({note:k,silent:y})=>{await T(`/api/orders/${encodeURIComponent(O.id)}/paid`,{silent:y});let h=Math.max(0,Math.round(Number(O.totalNominal)||0));if(h>0)await T("/api/admin/ledger",{type:"PRIVE",description:II(O.id,k,`Prive (Skipped Payment · ${O.id})`),accountName:null,paymentChannel:"QRIS",cashOut:h});if(K(`Order ${O.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await a(u),u.render()}});return}if(n==="mark_prive"){d({title:`Mark ${O.id} as Prive?`,message:`Logs a Prive offset of ${C(O.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${O.id} · skipped payment)`,onConfirm:async({note:k})=>{let y=Math.max(0,Math.round(Number(O.totalNominal)||0));if(y>0)await T("/api/admin/ledger",{type:"PRIVE",description:II(O.id,k,`Prive (Order ${O.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:y});if(K(`Logged ${O.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(n==="complete"){d({title:`Complete ${O.id} Manually?`,message:`Marks ${O.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:i,onConfirm:async({silent:k})=>{await T(`/api/orders/${encodeURIComponent(O.id)}/manual-complete`,{silent:k}),K(`Order ${O.id} marked SUCCESS`,"success"),await a(u),u.render()}});return}if(n==="refund"){d({title:`Mark ${O.id} Refunded?`,message:`Marks ${O.id} (${C(O.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:i,onConfirm:async({note:k,silent:y})=>{await T(`/api/orders/${encodeURIComponent(O.id)}/refund`,{note:k||void 0,silent:y}),K(`Order ${O.id} marked REFUNDED`,"info"),await a(u),u.render()}});return}if(n==="cancel")d({title:`Cancel ${O.id}?`,message:`Cancels order ${O.id} (${O.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:i,onConfirm:async({note:k,silent:y})=>{await T(`/api/orders/${encodeURIComponent(O.id)}/cancel`,{reason:k||"Cancelled by admin",force:!0,silent:y}),K(`Order ${O.id} cancelled`,"info"),await a(u),u.render()}})}function zI(I,n){let u=I.querySelector("#orders-view-root");if(!u)return()=>{};let O=u.querySelector("#orders-results"),i=()=>{if(O)O.innerHTML=hI(n.state)},k=w(u,(f,E)=>{if(f==="set-order-sort")n.state.orderSort=E,n.state.orderVisibleCount=y0,i()});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await a(n),K("Orders synced","success")}catch(f){K(f?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((f)=>{f.addEventListener("click",()=>{n.state.orderFilter=f.getAttribute("data-pill-val"),n.state.orderVisibleCount=y0,n.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(f)=>{n.state.orderSearch=f.target.value,n.state.orderVisibleCount=y0,i()});let $=(f)=>{let E=f.target.closest("[data-orders-more]");if(E){let Y=E.getAttribute("data-orders-more");if(Y==="ALL")n.state.orderVisibleCount=Math.max(y0,(n.state.orders||[]).length);else{let _=Math.max(y0,Number(n.state.orderVisibleCount)||y0);n.state.orderVisibleCount=_+(Number(Y)||50)}i();return}let H=f.target.closest("[data-inspect-order]");if(H){let Y=H.getAttribute("data-inspect-order");n.state.selectedOrderId=Y;let _=n.state.orders.find((J)=>J.id===Y);if(_)M2(_,n);return}let z=f.target.closest("[data-order-act]");if(z){let Y=z.getAttribute("data-order-act"),_=z.getAttribute("data-order-id");fI(_,Y,n);return}let A=f.target.closest("[data-zw-switch='toggle-order-silent']");if(A){n.state.orderActionSilent=!n.state.orderActionSilent,A.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let N=f.target.closest("[data-select-order]");if(N&&!f.target.closest("button"))n.state.selectedOrderId=N.getAttribute("data-select-order"),i()};return O?.addEventListener("click",$),()=>{k(),O?.removeEventListener("click",$)}}var b0=o;function k0(I){return Number(I||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function B2(I=[]){let n=(Array.isArray(I)?I:[]).slice(-12).map((h)=>Math.max(0,Number(h.revenue)||0));if(n.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let u=Math.max(1,...n),O=n.map((h,$)=>{let f=8+$/(n.length-1)*244,E=52-h/u*40;return{x:Math.round(f*10)/10,y:Math.round(E*10)/10}}),i=O.map((h,$)=>`${$===0?"M":"L"}${h.x},${h.y}`).join(" "),k=`${i} L252,58 L8,58 Z`,y=O[O.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${k}" fill="url(#zwSparkArea)"/>
        <path d="${i}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${y.x}" cy="${y.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function NI(I,n,u,O){let i=Math.max(1,Math.min(500,Math.round(Number(I)||5))),k=Math.max(1000,Math.round(Number(u)||d0.baseTokenPriceIdr)),y=O===""||O===null||O===void 0?d0.discountPercent:Number(O),h=Number.isFinite(y)?Math.max(0,Math.min(90,Math.round(y*10)/10)):d0.discountPercent,$=Math.round(k*(1-h/100)),f=Number(n)||b0.tokenRateIdr,E=i*k,H=i*$,z=Math.round(H*0.9),A=Math.round(i*f),N=H-A,Y=H>0?Math.round(N/H*100):0;return{cleanQty:i,cleanBasePrice:k,cleanDiscount:h,unitSellPrice:$,effectiveRate:f,baseTotal:E,finalPrice:H,specialPrice:z,capitalCost:A,estProfit:N,estMargin:Y}}function $I(I){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${C(I.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${C(I.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${I.cleanDiscount}%)</span><strong>${C(I.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${C(I.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${V(k0(I.effectiveRate))}/tok)</span><span>${C(I.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${I.estProfit>=0?"var(--success)":"var(--danger)"};">${C(I.estProfit)} (${I.estMargin}%)</strong></div>
    `}function AI(I,n){let u=(I||[]).find((y)=>y.month===n)||(I||[])[0]||{month:"No Data",netProfit:0},O=Number(u.netProfit)||0,i=O>0?Math.round(O*0.7):0,k=O-i;return{month:u.month,net:O,prive70:i,retained30:k}}function HI(I){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${C(I.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${C(I.retained30)}</div>
      </div>
    `}function g2(I,n){let u=n?.accountWallets||(I.accounts||[]).filter((y)=>y.status!=="RETIRED"&&y.status!=="BANNED").map((y)=>({id:y.id,gamertag:y.gamertag,status:y.status,brl:0,tryHist:0,minecoins:0,tokens:y.tokenBalance||0,costumeTokens:y.costumeTokens||0})),O=n?.weightedRates||b0,i=n?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:u.reduce((y,h)=>y+(Number(h.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},k=c0(n,I.accounts,I.ledgerEntries);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
            <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${q(k.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
          </div>
          <span class="badge badge-accent mono">Total Stock: ${C(k.totalValueIdr)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${V(k0(k.totalBrl))}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${C(k.brlIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">${q(k.totalMinecoins)} MC</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${C(k.minecoinsIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--accent-text);margin-top:2px;">${q(k.totalTokens)} tok</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${C(k.tokensIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${q(k.totalCostumeTokens)} costume</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${q(k.activeAccountsCount)} active accounts</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${u.length===0?'<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':u.map((y)=>`
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${V(y.gamertag)}</strong>
                                    ${K0(y.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${y.costumeTokens>0?`${q(y.costumeTokens)} costume &middot; `:""}TRY Hist: ${q(y.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${V(k0(y.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${q(y.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${q(y.tokens)}</div>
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
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${q(i.minecoinsCount)} &times; Rp ${V(k0(O.minecoinRateIdr))})</span></span>
              <strong class="mono">${C(i.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${q(i.tokensCount)} &times; Rp ${V(k0(O.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${C(i.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${V(k0(i.brlCount))} &times; Rp ${V(k0(O.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${C(i.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${O.tryRateIdr!==null&&O.tryRateIdr!==void 0?`Rp ${V(k0(O.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${C(i.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function P2(I,n){let u=n?.monthlyMatrix||[],O=n?.weightedRates?.tokenRateIdr||b0.tokenRateIdr,i=NI(I.calcTokenQty,O,I.calcBaseTokenPrice,I.calcDiscountPercent),k=AI(u,I.priveMonth),y=u.length>0?u.map((h)=>({value:h.month,label:`${h.month} · Net ${C(h.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                ${u.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>':u.map((h)=>`
                                    <tr>
                                      <td style="font-family:var(--font-sans);font-weight:700;">${V(h.month)} (${q(h.sales)})</td>
                                      <td class="num-right">${C(h.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${C(h.opCost)}</td>
                                      <td class="num-right" style="color:${h.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${C(h.netProfit)}</td>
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
              <span id="calc-rate-badge" class="badge badge-accent mono">${C(i.unitSellPrice)} / tok (-${i.cleanDiscount}%)</span>
            </div>
            <div class="grid-2" style="gap:8px;margin-bottom:10px;">
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Hive Base (Rp / 160 MC)</span>
                <input id="calc-base-price" type="number" min="1000" step="500" value="${i.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Store Discount (%)</span>
                <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${i.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
              </label>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Decrease token quantity">-</button>
              <input id="calc-token-qty" type="number" min="1" max="500" value="${i.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
              <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Increase token quantity">+</button>
            </div>
            <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
              ${$I(i)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${j({id:"prive-month",options:y,value:k.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${HI(k)}
            </div>
          </div>
        </div>
      </div>
    `}function EI(I){let{state:n}=I,u=A0(n),O=Z0(n.orders||[]),i=u?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},k=[{name:"BANK",tag:"m-Banking",amount:i.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:i.QRIS||0,color:"var(--success)"},{name:"Capital Injected",tag:"Equity",amount:u?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:u?.totalWithdrawn||0,color:"var(--warning)"}],y=Boolean(u)&&Math.round(Number(u.bankBalance)||0)===0;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${O>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${x.bell}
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
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${C(u?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${C(u?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${C(u?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${B2(u?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${C(u?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${k.map((h)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${V(h.name)}</span>
                          <span>${V(h.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${h.color};margin-top:3px;">${C(h.amount)}</div>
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
                ${x.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${En(I)}
        ${g2(n,u)}
        ${P2(n,u)}
      </div>
    `}function YI(I,n){let u=I.querySelector("#home-view-root");if(!u)return()=>{};Yn(u,n);let O=w(u,($,f)=>{if($==="set-prive-month"){n.state.priveMonth=f;let E=AI(A0(n.state)?.monthlyMatrix||[],f),H=u.querySelector("#prive-calc-results");if(H)H.innerHTML=HI(E)}});u.querySelectorAll("[data-open-quicklog]").forEach(($)=>{$.addEventListener("click",()=>{W0(n,$.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach(($)=>{$.addEventListener("click",()=>{An(n,$.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await C0(n),K("Vault summary synced","success")}catch($){K($?.message||"Failed syncing vault summary","error")}finally{n.state.financeLoading=!1,n.render()}});let i=($,f,E)=>{let H=A0(n.state)?.weightedRates?.tokenRateIdr||b0.tokenRateIdr,z=NI($??n.state.calcTokenQty,H,f??n.state.calcBaseTokenPrice,E??n.state.calcDiscountPercent);n.state.calcTokenQty=z.cleanQty,n.state.calcBaseTokenPrice=z.cleanBasePrice,n.state.calcDiscountPercent=z.cleanDiscount;let A=u.querySelector("#calc-token-qty");if(A&&Number(A.value)!==z.cleanQty)A.value=String(z.cleanQty);let N=u.querySelector("#calc-rate-badge");if(N)N.textContent=`${C(z.unitSellPrice)} / tok (-${z.cleanDiscount}%)`;let Y=u.querySelector("#price-calc-results");if(Y)Y.innerHTML=$I(z)};u.querySelectorAll("[data-qty-step]").forEach(($)=>{$.addEventListener("click",()=>{let f=Number($.getAttribute("data-qty-step"))||0;i((Number(n.state.calcTokenQty)||5)+f)})});let k=u.querySelector("#calc-token-qty");return k?.addEventListener("input",($)=>{let f=Number($.target.value);if(!Number.isFinite(f)||f<1)return;i(f)}),k?.addEventListener("blur",()=>{i(n.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",($)=>{let f=Number($.target.value);if(!Number.isFinite(f)||f<1000)return;i(n.state.calcTokenQty,f,n.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",($)=>{let f=Number($.target.value);if(!Number.isFinite(f)||f<0||f>90)return;i(n.state.calcTokenQty,n.state.calcBaseTokenPrice,f)}),()=>{O()}}var KI=5242880,S2=new Set(["image/jpeg","image/png","image/webp"]),Kn="https://zwush.store",_I=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],w2=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function TI(I){return String(I||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function Q0(I={},n=Kn){let u=String(n||Kn).trim().replace(/\/+$/,"")||Kn,O=String(I?.targetMode||"ITEM").toUpperCase(),i=new URLSearchParams;if(O==="ITEM"){let h=String(I?.itemName||"").trim();if(h)i.set("item",h)}else if(O==="BANNER"){let h=String(I?.bannerId||"1").trim()||"1";i.set("banner",h)}else if(O==="CATEGORY"){let h=String(I?.category||"").trim(),$=String(I?.searchQuery||"").trim(),f=String(I?.sort||"").trim();if(h&&h!=="all")i.set("category",h);if($)i.set("q",$);if(f)i.set("sort",f)}let k=TI(I?.voucherCode);if(k)i.set("voucher",k);if(I?.openCheckout&&O==="ITEM")i.set("checkout","1");let y=i.toString();return y?`${u}/?${y}`:`${u}/`}function jI(I={}){let n=Array.isArray(I.catalogItems)?I.catalogItems:[],u=Array.isArray(I.banners)?I.banners:[],O=u.find((i)=>i?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:O?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function t(I){let n=jI(I);if(!I.linkGen||typeof I.linkGen!=="object")I.linkGen=n;let u=I.linkGen;if(!u.itemName&&!u._itemEdited&&n.itemName)u.itemName=n.itemName;if(!u.bannerId&&n.bannerId)u.bannerId=n.bannerId;return u}async function JI(I,n="Copied to clipboard"){try{await navigator.clipboard.writeText(I),K(n,"success")}catch{K("Copy failed; select URL manually","warning")}}function d2(I){let n="=".repeat((4-I.length%4)%4),u=(I+n).replace(/-/g,"+").replace(/_/g,"/"),O=window.atob(u),i=new Uint8Array(O.length);for(let k=0;k<O.length;++k)i[k]=O.charCodeAt(k);return i}function WI(I){if(!I)return"";let n=new Uint8Array(I),u="";for(let O=0;O<n.byteLength;O++)u+=String.fromCharCode(n[O]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function c2(I){return new Promise((n,u)=>{let O=new FileReader;O.onload=()=>{let i=String(O.result||""),k=i.indexOf(","),y=k>=0?i.slice(k+1):i;n({imageBase64:y,imageMimetype:I.type,previewUrl:i})},O.onerror=()=>u(new Error("Failed reading image file")),O.readAsDataURL(I)})}async function _n(I,n={}){if(!I)throw new Error("No file selected");if(!S2.has(I.type))throw new Error("Image must be JPEG, PNG, or WebP");if(I.size>KI)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(n.maxDimension)||1280),O=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let i="";try{i=URL.createObjectURL(I);let k=await new Promise(($,f)=>{let E=new Image;E.onload=()=>$(E),E.onerror=()=>f(new Error("Image decode failed")),E.src=i}),y=k.naturalWidth||k.width||0,h=k.naturalHeight||k.height||0;if(y>0&&h>0){let $=Math.min(1,u/Math.max(y,h)),f=Math.max(1,Math.round(y*$)),E=Math.max(1,Math.round(h*$)),H=$<1,z=document.createElement("canvas");z.width=f,z.height=E;let A=z.getContext("2d");if(A){A.imageSmoothingEnabled=!0,A.imageSmoothingQuality="high",A.drawImage(k,0,0,f,E);let N=z.toDataURL("image/webp",O);if(N.startsWith("data:image/webp;base64,")){let Y=N.slice(23),_=Math.floor(Y.length*3/4);if((H||_<I.size*0.95)&&_<=KI)return{imageBase64:Y,imageMimetype:"image/webp",previewUrl:N}}}}}catch{}finally{if(i)URL.revokeObjectURL(i)}}return c2(I)}function v2(){if(typeof navigator==="undefined")return"Admin Browser";let I=navigator.userAgent||"";if(/Android/i.test(I))return"Android PWA";if(/iPhone|iPad/i.test(I))return"iOS Device";if(/Linux/i.test(I))return"Linux Desktop";if(/Windows/i.test(I))return"Windows Desktop";if(/Mac/i.test(I))return"Mac Desktop";return"Admin Browser"}async function p2(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let I=await navigator.serviceWorker.getRegistration();if(!I)return null;let n=await I.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function L(I){let[n,u,O,i,k,y,h,$,f,E,H,z,A]=await Promise.allSettled([Q("/api/accounts?includeArchived=true"),Q("/api/admin/maintenance"),Q("/api/vouchers/status"),Q("/api/vouchers"),Q("/api/banners/admin"),Q("/api/catalog"),Q("/api/admin/push/vapid-public-key"),Q("/api/admin/push/subscriptions"),p2(),Q("/api/admin/theme"),Q("/api/admin/catalog/minecoins"),Q("/api/admin/catalog/hive"),Q("/api/admin/hive-sale")]),{state:N}=I;if(n.status==="fulfilled")N.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],N.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(u.status==="fulfilled")N.maintenance=u.value.maintenance||{active:!1,reason:null};if(O.status==="fulfilled")N.globalDiscount=Number(O.value.discountPercent)||0;if(i.status==="fulfilled")N.vouchers=Array.isArray(i.value.vouchers)?i.value.vouchers:[];if(k.status==="fulfilled")N.banners=Array.isArray(k.value.banners)?k.value.banners:[];if(y.status==="fulfilled")N.catalogItems=Array.isArray(y.value.items)?y.value.items:[];if(h.status==="fulfilled")N.vapid={publicKey:h.value.publicKey||"",configured:Boolean(h.value.configured)};if($.status==="fulfilled")N.pushSubscriptions=Array.isArray($.value.subscriptions)?$.value.subscriptions:[];if(f.status==="fulfilled")N.localPushEndpoint=f.value;if(E.status==="fulfilled")N.storefrontTheme=E.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(H.status==="fulfilled")N.minecoinProducts=Array.isArray(H.value.products)?H.value.products:[],N.minecoinsError=null;else N.minecoinsError=H.reason?.message||"Failed loading Minecoins catalog";if(z.status==="fulfilled")N.adminHiveItems=Array.isArray(z.value.items)?z.value.items:[],N.adminHiveSummary=z.value.summary||null,N.adminHiveError=null;else N.adminHiveError=z.reason?.message||"Failed loading Hive catalog";if(A.status==="fulfilled"&&A.value?.hiveSale)N.hiveEventSale=A.value.hiveSale}function m2(I){let n=Boolean(I.showArchivedAccounts),u=I.accounts.filter((k)=>n?!0:k.status!=="RETIRED"&&k.status!=="BANNED"),O=I.accountsSummary?.totalTokens??0,i=I.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${q(O)} tok</strong>
              &middot; ${i} archived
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
          ${D({id:"switch-show-archived",checked:n,label:"Show Archived Accounts"})}
        </div>

        ${u.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${u.map((k)=>{let y=k.status==="RETIRED"||k.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${y?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${V(k.gamertag)}</strong>
                                      ${K0(k.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${V(S0(k.lastSyncedAt))}
                                      ${k.costumeTokens>0?` &middot; ${q(k.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${k.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${V(k.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${q(k.tokenBalance)} tok</strong>
                                </div>
                                ${!y?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${V(k.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${V(k.id)}" class="btn btn-sm btn-secondary">${k.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${V(k.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${V(k.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${V(S(k.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function b2(I){let n=I.maintenance||{active:!1,reason:null},O=[0,5,10,15,20,25,30].map((i)=>({value:String(i),label:`${i}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${n.active?`Active (${V(n.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${D({id:"switch-maintenance",checked:Boolean(n.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${V(n.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${n.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${V(S(n.nextScheduledSyncAt))} (${V(n.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(I.globalDiscount)||0}%</strong>
          </div>
          ${g({options:O,value:String(I.globalDiscount||0),action:"set-discount"})}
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
    `}function R2(I){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${I.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${I.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${I.vouchers.map((n)=>{let u=n.discountType==="PERCENT"?`${n.discountValue}%`:C(n.discountValue),O=n.maxUses?`${n.usedCount}/${n.maxUses}`:`${n.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${V(n.code)}</strong>
                                      <span class="badge badge-accent mono">${V(u)}</span>
                                      <span class="badge ${n.active?"badge-success":"badge-muted"}">${n.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${V(O)}
                                      ${n.expiresAt?` &middot; Expires ${V(S(n.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${D({checked:Boolean(n.active),label:`Toggle voucher ${n.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${V(n.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${V(Q0({targetMode:"VOUCHER_ONLY",voucherCode:n.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${V(n.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${V(n.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function s2(I){return`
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
                                  ${n.resolvedImageUrl?`<img src="${V(n.resolvedImageUrl)}" alt="${V(n.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${V(n.title)}</strong>
                                      ${n.badge?`<span class="badge badge-accent">${V(n.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${V(n.actionType)}${n.actionValue?`: ${V(n.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${D({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${V(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${V(Q0({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${V(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${V(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function o2(I){let n=t(I),u=_I.some((J)=>J.value===n.targetMode)?n.targetMode:"ITEM",O=Array.isArray(I.catalogItems)?I.catalogItems:[],i=Array.isArray(I.banners)?I.banners:[],k=Array.isArray(I.vouchers)?I.vouchers:[],y=String(n.itemSearch||"").trim().toLowerCase(),h=y?O.filter((J)=>String(J?.name||"").toLowerCase().includes(y)):O,$=h.length>0?h.slice(0,60).map((J)=>({value:J.name,label:`${J.name} (${J.tokenCost} tok)`})):[{value:"",label:O.length===0?"Catalog not loaded yet":"No matching catalog items"}],f=[{value:"1",label:"First Active Banner (1)"},...i.map((J)=>({value:J.id,label:`#${J.sortOrder} · ${J.title}${J.enabled?"":" (DISABLED)"}`}))],E=new Set;for(let J of O){let X=String(J?.categoryId||J?.category||"").trim().toLowerCase();if(X)E.add(X)}let H=[{value:"",label:"All Categories"},...Array.from(E).sort().map((J)=>({value:J,label:J.charAt(0).toUpperCase()+J.slice(1)}))],z=[...k].sort((J,X)=>Number(Boolean(X?.active))-Number(Boolean(J?.active))),A=[{value:"",label:"No voucher"},...z.map((J)=>{let X=J.discountType==="PERCENT"?`${J.discountValue}%`:C(J.discountValue);return{value:J.code,label:`${J.code} (${X})${J.active?"":" · INACTIVE"}`}})],N=TI(n.voucherCode);if(N&&!A.some((J)=>J.value===N))A.push({value:N,label:`${N} (Custom)`});let Y=Q0(n),_="";if(u==="ITEM")_=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${V(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${j({id:"lg-item-select",options:$,value:n.itemName||$[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${V(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")_=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${j({id:"lg-banner-select",options:f,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")_=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${j({id:"lg-category-select",options:H,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${V(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${j({id:"lg-sort-select",options:w2,value:n.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else _=`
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
          ${g({options:_I,value:u,action:"lg-mode"})}
        </div>

        ${_}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${j({id:"lg-voucher-select",options:A,value:N,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${V(n.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${u==="ITEM"?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${D({id:"lg-switch-checkout",checked:Boolean(n.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${V(Y)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${V(Y)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function l2(I){let n=z0(),u=I.vapid||{configured:!1,publicKey:""},O=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,i=Boolean(I.localPushEndpoint);return`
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
            ${D({id:"switch-store-theme",checked:n==="light",label:"Light Theme"})}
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
                ${!u.configured?"Server VAPID keys not configured":!O?"Browser PushManager unavailable":i?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${D({id:"switch-push-device",checked:i,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!O||Boolean(I.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${I.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':I.pushSubscriptions.map((k)=>{let y=I.localPushEndpoint&&k.endpoint===I.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${V(k.deviceLabel)}</strong>
                                      ${y?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${V(k.lastUsedAt?S0(k.lastUsedAt):S0(k.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${V(k.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var r2=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function ZI(I){let n=String(I||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function a2(I){let n=I.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(n.event||"default").toLowerCase(),O=n.fxEnabled!==!1;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${V(u.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${r2.map((i)=>{let k=u===i.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${V(i.value)}"
                  class="theme-option-card ${k?"is-selected":""}"
                  aria-pressed="${k?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${i.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${i.icon} ${V(i.label)}</strong>
                    ${k?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${V(i.desc)}</div>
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
          ${D({id:"switch-sf-theme-fx",checked:O,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function t2(I){let n=Array.isArray(I.minecoinProducts)?I.minecoinProducts:[],u=n.filter((O)=>O.active&&O.availabilityStatus==="AVAILABLE").length;return`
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
                     ${V(I.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:n.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.map((O)=>{let i=O.originalPrice>O.rupiahPrice&&O.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${O.resolvedImageUrl?`<img src="${V(O.resolvedImageUrl)}" alt="${V(O.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${V(O.name)}</strong>
                                        ${O.badge?`<span class="badge badge-accent">${V(O.badge)}</span>`:""}
                                        ${ZI(O.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${O.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${q(O.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${C(O.rupiahPrice)}</strong>
                                        ${i?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${C(O.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${D({checked:Boolean(O.active&&O.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${O.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${V(O.id)}"`})}
                                    <button type="button" data-mc-edit="${V(O.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${V(O.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function e2(I){let n=Array.isArray(I.adminHiveItems)?I.adminHiveItems:[],u=I.adminHiveSummary||{total:n.length,active:n.filter((f)=>f.active&&f.availabilityStatus==="AVAILABLE").length,expired:n.filter((f)=>f.availabilityStatus==="EXPIRED").length,soldOut:n.filter((f)=>f.availabilityStatus==="SOLD_OUT").length,hidden:n.filter((f)=>f.availabilityStatus==="HIDDEN").length,customized:n.filter((f)=>f.hasCustomImage||f.customName||f.customCategory||f.customNote).length},O=I.hiveCatalogFilter||"ALL",i=String(I.hiveCatalogSearch||"").trim().toLowerCase(),k=Number(I.hiveCatalogLimit)||24,y=n.filter((f)=>{if(O==="AVAILABLE"&&!(f.active&&f.availabilityStatus==="AVAILABLE"))return!1;if(O==="EXPIRED"&&f.availabilityStatus!=="EXPIRED")return!1;if(O==="SOLD_OUT"&&f.availabilityStatus!=="SOLD_OUT")return!1;if(O==="HIDDEN"&&f.availabilityStatus!=="HIDDEN")return!1;if(O==="CUSTOMIZED"&&!(f.hasCustomImage||f.customName||f.customCategory||f.customNote))return!1;if(i){if(!`${f.name} ${f.displayName||""} ${f.category} ${f.effectiveCategory||""} ${f.customNote||""}`.toLowerCase().includes(i))return!1}return!0}),h=y.slice(0,k),$=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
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
            value="${V(I.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${g({options:$,value:O,action:"hive-cat-filter"})}
        </div>

        ${I.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${V(I.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:h.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${h.map((f)=>{let E=Boolean(f.hasCustomImage||f.customName||f.customCategory||f.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!f.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${f.resolvedImageUrl?`<img src="${V(f.resolvedImageUrl)}" alt="${V(f.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${V(f.displayName)}</strong>
                                      ${ZI(f.availabilityStatus)}
                                      ${E?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${f.customName?`<span class="mono">Hive: ${V(f.name)}</span> &middot; `:""}
                                      <span>${V(f.effectiveCategory)}</span> &middot;
                                      <span class="mono">${q(f.tokenCost)} tok</span> &middot;
                                      <span class="mono">${C(f.rupiahPrice)}</span>
                                      ${f.soldCount>0?` &middot; ${q(f.soldCount)} sold`:""}
                                    </div>
                                    ${f.deactivatedAt&&f.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${V(S(f.deactivatedAt))}</div>`:""}
                                    ${f.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${V(f.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${V(f.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                   </div>`}

        ${y.length>h.length?`<button type="button" id="btn-hive-catalog-more" class="btn btn-sm btn-secondary">
                     Show more (${y.length-h.length} remaining)
                   </button>`:""}
      </div>
    `}function QI(I){let n=Math.max(0,Math.floor(Number(I)||0)),u=Math.floor(n/86400),O=Math.floor(n%86400/3600),i=Math.floor(n%3600/60);if(u>0)return`${u}d ${O}h`;if(O>0)return`${O}h ${i}m`;return`${i}m ${n%60}s`}function GI(I){let n=String(I.level||"info").toLowerCase(),u=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",O=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",i=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",k="";try{k=new Date(I.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{k=String(I.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${V(k)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${O};color:${i};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${V(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${V(I.message||"")}</span>
    </div>`}function nu(I){let n=Array.isArray(I.serverLogs)?I.serverLogs:[],u=I.serverLogsLevel||"all",O=(I.serverLogsQuery||"").trim().toLowerCase(),i=Boolean(I.serverLogsLive),k=I.serverLogsMeta||null,y=n.filter(($)=>{if(u!=="all"&&String($.level||"info").toLowerCase()!==u)return!1;if(O&&!String($.message||"").toLowerCase().includes(O))return!1;return!0}),h=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${i?"badge-success":"badge-muted"}">${i?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${k?`Uptime ${V(QI(k.uptimeSec))} · RAM ${V(String(k.memoryMb??"-"))} MB · ${V(String(k.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" id="btn-logs-toggle-live" class="btn btn-sm ${i?"btn-danger":"btn-primary"}">${i?"Pause Live":"Start Live"}</button>
            <button type="button" id="btn-logs-refresh" class="btn btn-sm btn-secondary">Refresh</button>
            <button type="button" id="btn-logs-copy" class="btn btn-sm btn-secondary">Copy</button>
            <button type="button" id="btn-logs-clear" class="btn btn-sm btn-ghost">Clear</button>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${g({options:h,value:u,action:"logs-level"})}
          </div>
          <input
            id="input-logs-search"
            type="search"
            class="field-input mono"
            value="${V(I.serverLogsQuery||"")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${I.serverLogsError?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${V(I.serverLogsError)}</div>`:""}

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${y.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${I.serverLogsLoading?"Loading server logs...":n.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:y.map(GI).join("")}
        </div>
      </div>
    `}function Iu(I){let n=I.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},u=Array.isArray(n.itemNames)?n.itemNames:[],O=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},i=new Set(u.map((z)=>String(z).toLowerCase())),k=Array.isArray(I.adminHiveItems)&&I.adminHiveItems.length>0?I.adminHiveItems.filter((z)=>z.active):Array.isArray(I.catalogItems)?I.catalogItems:[],y=new Map(k.map((z)=>[String(z.name||"").toLowerCase(),z])),h=String(I.hiveSaleSearch||"").trim().toLowerCase(),$=h?k.filter((z)=>String(z.name||"").toLowerCase().includes(h)):k,f=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],E=[20,25,33,50],H=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0)));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Sale (Display Harga Normal &amp; Diskon Event)</h3>
              <span class="badge ${n.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${n.enabled&&u.length>0?`LIVE · -${H}% (${u.length} item)`:"OFF"}
              </span>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Khusus tampilan frontend saja (harga asli backend/QRIS tetap 100% dari token hasil sync gibot, mis. 7 tok / 15 tok).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${D({id:"switch-hive-sale-showcase",checked:n.showShowcase!==!1,label:"Etalase Promo"})}
            ${D({id:"switch-hive-sale-enabled",checked:Boolean(n.enabled),label:"Enable Hive Event Sale"})}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${V(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${f.map((z)=>`<button type="button" data-hive-sale-preset-name="${V(z)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${V(z)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${H}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${E.map((z)=>`<button type="button" data-hive-sale-preset-pct="${z}" class="btn btn-sm ${H===z?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${z}%</button>`).join("")}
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
              value="${V(n.showcaseSubtitle||"")}"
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
                       ${u.map((z)=>{let A=y.get(String(z).toLowerCase())||null,N=A?.tokenCost??null,Y=Number(A?.originalPrice)||0,_=Number(A?.rupiahPrice)||0,J=Y>0&&H>0&&H<80?Math.round(Y/(1-H/100)/1000)*1000:Y,X=O[z]??O[Object.keys(O).find((Z)=>Z.toLowerCase()===z.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${V(z)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${N!==null?`Synced: ${N} tok · `:""}${_>0?`Real Zwush: ${C(_)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${V(z)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${X!==""&&Number(X)>0?Number(X):""}"
                                         placeholder="${J>0?`Auto ${J}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${V(z)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item dipilih. Klik "+ Semua Rank" atau pilih item dari daftar di bawah.</div>'}

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${V(I.hiveSaleSearch||"")}"
            placeholder="Cari item Hive untuk ditambahkan (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:160px;overflow-y:auto;padding-top:2px;">
            ${$.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':$.slice(0,60).map((z)=>{let A=i.has(String(z.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${V(z.name)}" class="btn btn-sm ${A?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${A?"✓ ":"+ "}${V(z.displayName||z.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Kosongkan Harga Normal untuk hitung otomatis dari % event. Harga jual asli QRIS tetap dari backend (tidak pernah diubah).
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Diskon Event</button>
        </div>
      </div>
    `}function UI(I){let{state:n}=I;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Seasonal theme, Hive event sales, Minecoins catalog, Hive item customizer, GiftAccounts, vouchers, banners &amp; live logs</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${x.refresh}<span>Refresh All</span>
          </button>
        </div>

        ${a2(n)}

        ${Iu(n)}

        <div class="grid-2">
          ${m2(n)}
          ${b2(n)}
        </div>

        ${t2(n)}

        ${e2(n)}

        <div class="grid-2">
          ${R2(n)}
          ${s2(n)}
        </div>

        ${o2(n)}

        ${nu(n)}

        ${l2(n)}
      </div>
    `}function uu(I){p(`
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
        `,async(n)=>{let u=n.querySelector("#ms-login-status");try{let O=await T("/api/accounts/login",{});if(!n.isConnected)return;let i=O.fullUrl||O.verificationUri||"https://www.microsoft.com/link",k=typeof O.loginBrowserUrl==="string"&&O.loginBrowserUrl?O.loginBrowserUrl:"";u.innerHTML=`
                  ${k?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${V(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${V(O.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${V(i)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${k?"btn-secondary":"btn-primary"}">${k?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(k),K("Proxied login link copied","success")}catch{K("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(O.userCode||""),K("Device code copied","success")}catch{K("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await L(I),I.render(),U(),K("Accounts refreshed","success")})}catch(O){if(!n.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${V(O?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function CI(I,n){let u=Boolean(I),O=I?.discountType||"PERCENT",i=I?Boolean(I.active):!0,k=f0(I?.expiresAt),y=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?`Edit Voucher ${V(I.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${V(I?.code||"")}" ${u?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${g({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:O,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${O==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${V(I?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${I?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${V(k)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${D({id:"v-active-switch",checked:i,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;p(y,(h)=>{let $=h.querySelector("#v-val-label");v(h,"v-type",(f)=>{if(O=f,$)$.textContent=O==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),h.querySelector("#v-active-switch")?.addEventListener("click",(f)=>{i=!i,f.currentTarget.setAttribute("aria-checked",i?"true":"false")}),h.querySelector("#voucher-modal-form")?.addEventListener("submit",async(f)=>{f.preventDefault();let E=h.querySelector("#v-code").value.trim().toUpperCase(),H=Number(h.querySelector("#v-val").value),z=h.querySelector("#v-max").value.trim(),A=h.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(E)){K("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(O==="PERCENT"&&(H<1||H>90)){K("Percentage discount must be 1–90%","error");return}if(O==="FLAT"&&H<1000){K("Flat discount must be at least Rp 1.000","error");return}let N={discountType:O,discountValue:H,maxUses:z?Number(z):null,expiresAt:A?new Date(A).toISOString():null},Y=h.querySelector("#v-submit");Y.disabled=!0;try{if(u)await R(`/api/vouchers/${encodeURIComponent(E)}`,{...N,active:i}),K(`Updated voucher ${E}`,"success");else await T("/api/vouchers",{code:E,...N}),K(`Created voucher ${E}`,"success");U(),await L(n),n.render()}catch(_){K(_?.message||"Failed saving voucher","error"),Y.disabled=!1}})})}function qI(I,n){let u=Boolean(I),O=I?.actionType||"NONE",i=I?Boolean(I.enabled):!0,k=I?.imageUrl?"url":"upload",y=null,h=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],$=(n.state.catalogItems||[]).map((E)=>({value:E.name,label:`${E.name} (${E.tokenCost} tok)`})),f=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${V(I?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${V(I?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${V(I?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${V(I?.ctaLabel||"")}" placeholder="Lihat Item Promo" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${I?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${j({id:"b-action-type",options:h,value:O,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${V(I?.actionValue||"")}" placeholder="${O==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${O==="EVENT_SALE"||O==="NONE"?"disabled":""} />
            ${$.length>0?`<div id="b-item-picker-wrap" style="display:${O==="ITEM"?"block":"none"};margin-top:4px;">
                         ${j({id:"b-item-picker",options:$,value:I?.actionValue||$[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${g({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:k,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${k==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${k==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${V(I?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${D({id:"b-enabled-switch",checked:i,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;p(f,(E)=>{let H=E.querySelector("#b-item-picker-wrap"),z=E.querySelector("#b-action-val"),A=E.querySelector("#b-img-upload-box"),N=E.querySelector("#b-img-url-box"),Y=w(E,(_,J)=>{if(_==="set-banner-act"){if(O=J,H)H.style.display=O==="ITEM"?"block":"none";if(z){let X=O==="NONE"||O==="EVENT_SALE";if(z.disabled=X,z.placeholder=O==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",X)z.value=""}}else if(_==="pick-banner-item"&&z)z.value=J});return v(E,"b-img-mode",(_)=>{if(k=_,A)A.style.display=k==="upload"?"block":"none";if(N)N.style.display=k==="url"?"block":"none"}),E.querySelector("#b-img-file")?.addEventListener("change",async(_)=>{let J=_.target.files?.[0];if(!J){y=null;return}try{y=await _n(J),K(`Image ready (${Math.round(J.size/1024)} KB)`,"info")}catch(X){y=null,_.target.value="",K(X?.message||"Invalid image","error")}}),E.querySelector("#b-enabled-switch")?.addEventListener("click",(_)=>{i=!i,_.currentTarget.setAttribute("aria-checked",i?"true":"false")}),E.querySelector("#banner-modal-form")?.addEventListener("submit",async(_)=>{_.preventDefault();let J={title:E.querySelector("#b-title").value.trim(),subtitle:E.querySelector("#b-subtitle").value.trim()||null,badge:E.querySelector("#b-badge").value.trim()||null,ctaLabel:E.querySelector("#b-cta").value.trim()||null,actionType:O,actionValue:O==="NONE"||O==="EVENT_SALE"?null:z.value.trim()||null,sortOrder:Number(E.querySelector("#b-sort").value)||0,enabled:i};if(k==="upload"){if(y)J.imageBase64=y.imageBase64,J.imageMimetype=y.imageMimetype;else if(!u){K("Please upload a banner image or switch to HTTPS URL","error");return}}else{let Z=E.querySelector("#b-img-url").value.trim();if(Z)J.imageUrl=Z;else if(!u){K("Please enter an https:// image URL","error");return}}let X=E.querySelector("#b-submit");X.disabled=!0;try{if(u)await R(`/api/banners/${encodeURIComponent(I.id)}`,J),K("Banner updated","success");else await T("/api/banners",J),K("Banner created","success");U(),await L(n),n.render()}catch(Z){K(Z?.message||"Failed saving banner","error"),X.disabled=!1}}),Y})}async function Ou(I){let{state:n}=I;if(!("serviceWorker"in navigator)||!("PushManager"in window)){K("Web Push is not supported in this browser","error");return}n.pushBusy=!0,I.render();try{let u=await navigator.serviceWorker.ready,O=await u.pushManager.getSubscription();if(O){let i=O.endpoint;await O.unsubscribe();let k=n.pushSubscriptions.find((y)=>y.endpoint===i);if(k)await u0(`/api/admin/push/subscriptions/${encodeURIComponent(k.id)}`);n.localPushEndpoint=null,K("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){K("Notification permission denied by browser","warning");return}let k=n.vapid?.publicKey;if(!k){K("VAPID public key is not configured on backend","error");return}let y=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:d2(k)}),h=WI(y.getKey("p256dh")),$=WI(y.getKey("auth"));await T("/api/admin/push/subscribe",{endpoint:y.endpoint,keys:{p256dh:h,auth:$},deviceLabel:v2(),userAgent:navigator.userAgent}),n.localPushEndpoint=y.endpoint,K("Web Push enabled on this device","success")}await L(I)}catch(u){K(u?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,I.render()}}async function iu(I,n,u){let O=u.state.accounts.find((i)=>i.id===I);if(!O)return;if(n==="refresh"){try{await T(`/api/accounts/${encodeURIComponent(I)}/refresh`,{}),K(`Refreshed ${O.gamertag}`,"success"),await L(u),u.render()}catch(i){K(i?.message||`Failed refreshing ${O.gamertag}`,"error")}return}if(n==="toggle"){let i=O.status==="DISABLED"?"ACTIVE":"DISABLED";try{await R(`/api/accounts/${encodeURIComponent(I)}`,{status:i}),K(`${O.gamertag} set to ${i}`,"success"),await L(u),u.render()}catch(k){K(k?.message||"Failed updating account status","error")}return}if(n==="retire"){d({title:`Archive ${O.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:i})=>{await T(`/api/accounts/${encodeURIComponent(I)}/retire`,i?{note:i}:{}),K(`${O.gamertag} archived (RETIRED)`,"info"),await L(u),u.render()}});return}if(n==="ban")d({title:`Ban ${O.gamertag} (BANNED)?`,message:`Marks ${O.gamertag} BANNED, zeros its token balance (${O.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:i})=>{await T(`/api/accounts/${encodeURIComponent(I)}/ban`,i?{note:i}:{}),K(`${O.gamertag} marked BANNED`,"info"),await L(u),u.render()}})}function xI(I,n){let u=I.querySelector("#store-view-root");if(!u)return()=>{};let O=()=>{let z=t(n.state),A=Q0(z),N=u.querySelector("#lg-url-preview");if(N)N.textContent=A;let Y=u.querySelector("#btn-lg-open");if(Y)Y.setAttribute("href",A)},i=w(u,(z,A)=>{let N=t(n.state);if(z==="lg-set-item"){N.itemName=A||"",N._itemEdited=!0;let Y=u.querySelector("#lg-item-input");if(Y)Y.value=N.itemName;O()}else if(z==="lg-set-banner")N.bannerId=A||"1",O();else if(z==="lg-set-category")N.category=A||"",O();else if(z==="lg-set-sort")N.sort=A||"",O();else if(z==="lg-set-voucher"){N.voucherCode=A||"";let Y=u.querySelector("#lg-voucher-input");if(Y)Y.value=N.voucherCode;O()}});v(u,"lg-mode",(z)=>{let A=t(n.state);A.targetMode=z||"ITEM",n.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(z)=>{let A=t(n.state),N=z.target.selectionStart,Y=z.target.selectionEnd;A.itemSearch=z.target.value,n.render();let _=I.querySelector("#lg-item-search");if(_){if(_.focus(),N!==null&&Y!==null)_.setSelectionRange(N,Y)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(z)=>{let A=t(n.state);A.itemName=z.target.value,A._itemEdited=!0,O()}),u.querySelector("#lg-search-input")?.addEventListener("input",(z)=>{let A=t(n.state);A.searchQuery=z.target.value,O()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(z)=>{let A=t(n.state);A.voucherCode=z.target.value,O()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let z=t(n.state);z.openCheckout=!z.openCheckout,n.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let z=Q0(t(n.state));JI(z,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=jI(n.state),n.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-copy-store-url");if(A)JI(A,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await L(n),n.render(),K("Store settings synced","success")}catch(z){K(z?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let z=await T("/api/accounts/refresh-all?includeArchived=true",{});K(`Refreshed ${z.refreshed??0} account(s)${z.failed?` (${z.failed} failed)`:""}`,"success"),await L(n)}catch(z){K(z?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{uu(n)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),u.querySelectorAll("[data-acc-act]").forEach((z)=>{z.addEventListener("click",()=>{iu(z.getAttribute("data-acc-id"),z.getAttribute("data-acc-act"),n)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let z=!n.state.maintenance?.active,A=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let N=await T("/api/admin/maintenance",{active:z,reason:A});n.state.maintenance=N.maintenance,n.render(),K(`Maintenance mode ${z?"ON":"OFF"}`,z?"warning":"success")}catch(N){K(N?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let z=Boolean(n.state.maintenance?.active),A=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let N=await T("/api/admin/maintenance",{active:z,reason:A});n.state.maintenance=N.maintenance,n.render(),K("Maintenance reason saved","success")}catch(N){K(N?.message||"Failed saving reason","error")}});let k=async(z)=>{let A=Math.trunc(Number(z));if(!Number.isFinite(A)||A<0||A>90){K("Discount must be 0% to 90%","error");return}try{let N=await T("/api/vouchers/discount",{percent:A});n.state.globalDiscount=Number(N.discountPercent??A),n.render(),K(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(N){K(N?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((z)=>{z.addEventListener("click",()=>{k(z.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(z)=>{z.preventDefault();let A=u.querySelector("#input-custom-discount")?.value;k(A)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(z)=>{let A=z.currentTarget;A.disabled=!0;try{let N=await Q("/api/catalog/sync");K(N.message||"Catalog sync started","success")}catch(N){K(N?.message||"Catalog sync failed","error")}finally{A.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(z)=>{let A=z.currentTarget;A.disabled=!0;try{await T("/api/catalog/sync-marketplace",{}),K("Marketplace images enriched","success"),await L(n),n.render()}catch(N){K(N?.message||"Marketplace sync failed","error")}finally{A.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>CI(null,n)),u.querySelectorAll("[data-voucher-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-voucher-edit"),N=n.state.vouchers.find((Y)=>Y.code===A);if(N)CI(N,n)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-voucher-code"),N=n.state.vouchers.find((Y)=>Y.code===A);if(!N)return;try{await R(`/api/vouchers/${encodeURIComponent(A)}`,{active:!N.active}),K(`Voucher ${A} ${!N.active?"activated":"deactivated"}`,"success"),await L(n),n.render()}catch(Y){K(Y?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-voucher-del");d({title:`Delete Voucher ${A}?`,message:`Permanently deletes voucher ${A} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await u0(`/api/vouchers/${encodeURIComponent(A)}`),K(`Voucher ${A} deleted`,"info"),await L(n),n.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>qI(null,n)),u.querySelectorAll("[data-banner-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-banner-edit"),N=n.state.banners.find((Y)=>Y.id===A);if(N)qI(N,n)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-banner-id"),N=n.state.banners.find((Y)=>Y.id===A);if(!N)return;try{await R(`/api/banners/${encodeURIComponent(A)}`,{enabled:!N.enabled}),K(`Banner "${N.title}" ${!N.enabled?"enabled":"disabled"}`,"success"),await L(n),n.render()}catch(Y){K(Y?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-banner-del"),N=n.state.banners.find((Y)=>Y.id===A);d({title:`Delete Banner "${N?.title||A}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await u0(`/api/banners/${encodeURIComponent(A)}`),K("Banner deleted","info"),await L(n),n.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{nn(z0()==="light"?"dark":"light"),n.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(z)=>{z.preventDefault();let A=u.querySelector("#pin-current").value.trim(),N=u.querySelector("#pin-next").value.trim(),Y=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(A)||!/^\d{4,8}$/.test(N)){K("PIN must be 4 to 8 digits","error");return}if(N!==Y){K("New PIN and confirmation do not match","error");return}let _=u.querySelector("#btn-change-pin");_.disabled=!0;try{await T("/api/admin/auth/change-pin",{currentPin:A,newPin:N}),K("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(J){K(J?.message||"Failed changing PIN","error")}finally{_.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{Ou(n)}),u.querySelectorAll("[data-push-del]").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-push-del");try{await u0(`/api/admin/push/subscriptions/${encodeURIComponent(A)}`),K("Removed push subscription","info"),await L(n),n.render()}catch(N){K(N?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(z)=>{let A=z.currentTarget;A.disabled=!0;try{let N=await T("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});K(`Test push dispatched (${N.sent??0} sent, ${N.failed??0} failed)`,"success")}catch(N){K(N?.message||"Failed sending test push","error")}finally{A.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-sf-theme-event")||"default",N=n.state.storefrontTheme?.fxEnabled!==!1;try{let Y=await T("/api/admin/theme",{event:A,fxEnabled:N});n.state.storefrontTheme=Y.theme||{event:A,fxEnabled:N},n.render(),K(`Storefront theme set to ${A.toUpperCase()}`,"success")}catch(Y){K(Y?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let z=n.state.storefrontTheme?.event||"default",A=n.state.storefrontTheme?.fxEnabled===!1;try{let N=await T("/api/admin/theme",{event:z,fxEnabled:A});n.state.storefrontTheme=N.theme||{event:z,fxEnabled:A},n.render(),K(`Storefront particle FX ${A?"enabled":"disabled"}`,"success")}catch(N){K(N?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>XI(null,n)),u.querySelectorAll("[data-mc-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-mc-edit"),N=(n.state.minecoinProducts||[]).find((Y)=>Y.id===A);if(N)XI(N,n)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-mc-id"),N=(n.state.minecoinProducts||[]).find((_)=>_.id===A);if(!N)return;let Y=!(N.active&&N.availabilityStatus==="AVAILABLE");try{await R(`/api/admin/catalog/minecoins/${encodeURIComponent(A)}`,{active:Y,availabilityStatus:Y?"AVAILABLE":"HIDDEN"}),K(`Minecoins "${N.name}" ${Y?"published":"hidden"}`,"success"),await L(n),n.render()}catch(_){K(_?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-mc-del"),N=(n.state.minecoinProducts||[]).find((Y)=>Y.id===A);d({title:`Delete Minecoins "${N?.name||A}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await u0(`/api/admin/catalog/minecoins/${encodeURIComponent(A)}`),K("Minecoins product deleted","info"),await L(n),n.render()}})})}),v(u,"hive-cat-filter",(z)=>{n.state.hiveCatalogFilter=z||"ALL",n.state.hiveCatalogLimit=24,n.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(z)=>{let A=z.target.selectionStart,N=z.target.selectionEnd;n.state.hiveCatalogSearch=z.target.value,n.state.hiveCatalogLimit=24,n.render();let Y=I.querySelector("#input-hive-catalog-search");if(Y){if(Y.focus(),A!==null&&N!==null)Y.setSelectionRange(A,N)}}),u.querySelector("#btn-hive-catalog-more")?.addEventListener("click",()=>{n.state.hiveCatalogLimit=(Number(n.state.hiveCatalogLimit)||24)+36,n.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-hive-item-edit"),N=(n.state.adminHiveItems||[]).find((Y)=>Y.id===A);if(N)yu(N,n)})});let y=null,h=!1,$=!1,f=()=>{let z=u.querySelector("#server-logs-terminal"),A=u.querySelector("#logs-meta-line"),N=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],Y=n.state.serverLogsLevel||"all",_=(n.state.serverLogsQuery||"").trim().toLowerCase(),J=N.filter((X)=>{if(Y!=="all"&&String(X.level||"info").toLowerCase()!==Y)return!1;if(_&&!String(X.message||"").toLowerCase().includes(_))return!1;return!0});if(A&&n.state.serverLogsMeta){let X=n.state.serverLogsMeta;A.textContent=`Uptime ${QI(X.uptimeSec)} · RAM ${X.memoryMb??"-"} MB · ${X.totalBuffered??N.length} lines buffered (secrets redacted)`}if(z){let X=z.scrollHeight-z.scrollTop-z.clientHeight<48;if(z.innerHTML=J.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${N.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:J.map(GI).join(""),X)z.scrollTop=z.scrollHeight}},E=async({incremental:z=!1}={})=>{if(h||$)return;$=!0;try{let A=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],N=z&&A.length>0?A[A.length-1].id||0:0,Y=new URLSearchParams({limit:"300"});if(N>0)Y.set("after",String(N));let _=await Q(`/api/admin/logs?${Y.toString()}`);if(h)return;let J=Array.isArray(_.logs)?_.logs:[];if(z&&N>0){if(J.length>0){let X=[...A,...J];n.state.serverLogs=X.length>600?X.slice(X.length-600):X}}else n.state.serverLogs=J;n.state.serverLogsMeta={latestId:_.latestId||0,totalBuffered:_.totalBuffered??n.state.serverLogs.length,uptimeSec:_.uptimeSec??0,memoryMb:_.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,f()}catch(A){if(!h){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=A?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,y)clearInterval(y),y=null;n.render()}}finally{$=!1}};if(n.state.serverLogsLive)E({incremental:n.state.serverLogs.length>0}),y=setInterval(()=>{if(document.visibilityState==="visible")E({incremental:!0})},2500);v(u,"logs-level",(z)=>{n.state.serverLogsLevel=z||"all",n.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(z)=>{n.state.serverLogsQuery=z.target.value,f()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await E({incremental:!1}),!h)n.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let z=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(z.length===0){K("No logs to copy","info");return}let A=z.map((Y)=>`[${Y.timestamp}] [${String(Y.level||"info").toUpperCase()}] ${Y.message}`).join(`
`),N=await copyText(A);K(N?`Copied ${z.length} log line(s)`:"Clipboard blocked",N?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await T("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;K("Server log buffer cleared","info"),n.render()}catch(z){K(z?.message||"Failed clearing server logs","error")}});let H=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};return n.state.hiveEventSale};return u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let z=H();z.enabled=!z.enabled,n.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let z=H();z.showShowcase=z.showShowcase===!1,n.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(z)=>{H().eventName=z.target.value}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(z)=>{H().showcaseSubtitle=z.target.value}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{H().showcaseSubtitle="",n.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(z)=>{let A=Math.max(0,Math.min(80,Math.round(Number(z.target.value)||0)));H().discountPercent=A}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((z)=>{z.addEventListener("click",()=>{H().eventName=z.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",n.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((z)=>{z.addEventListener("click",()=>{H().discountPercent=Number(z.getAttribute("data-hive-sale-preset-pct"))||33,n.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(z)=>{let A=z.target.selectionStart,N=z.target.selectionEnd;n.state.hiveSaleSearch=z.target.value,n.render();let Y=I.querySelector("#input-hive-sale-search");if(Y){if(Y.focus(),A!==null&&N!==null)Y.setSelectionRange(A,N)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((z)=>{z.addEventListener("input",(A)=>{let N=z.getAttribute("data-hive-sale-item-price")||"";if(!N)return;let Y=H(),_=Math.round(Number(A.target.value)||0);if(_>=1000)Y.itemDisplayPrices[N]=_;else delete Y.itemDisplayPrices[N]})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let z=H(),N=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((J)=>J.active):n.state.catalogItems||[]).filter((J)=>/\b(rank|upgrade)\b/i.test(String(J.name||""))||String(J.categoryId||"").toLowerCase()==="rank").map((J)=>J.name),Y=new Set((z.itemNames||[]).map((J)=>J.toLowerCase())),_=[...z.itemNames||[]];for(let J of N)if(!Y.has(J.toLowerCase()))_.push(J),Y.add(J.toLowerCase());z.itemNames=_,n.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let z=H();z.itemNames=[],z.itemDisplayPrices={},n.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-hive-sale-toggle-item")||"";if(!A)return;let N=H(),Y=Array.isArray(N.itemNames)?[...N.itemNames]:[],_=Y.findIndex((J)=>J.toLowerCase()===A.toLowerCase());if(_>=0)Y.splice(_,1),delete N.itemDisplayPrices[A];else Y.push(A);N.itemNames=Y,n.render()})}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(z)=>{let A=z.currentTarget,N=H(),Y=(u.querySelector("#input-hive-sale-name")?.value||N.eventName||"Hive Event Sale").trim(),_=String(u.querySelector("#input-hive-sale-subtitle")?.value??N.showcaseSubtitle??"").trim().slice(0,180),J=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??N.discountPercent)||0))),X={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((Z)=>{let B=Z.getAttribute("data-hive-sale-item-price")||"",P=Math.round(Number(Z.value)||0);if(B&&P>=1000)X[B]=P}),A.disabled=!0;try{let Z=await T("/api/admin/hive-sale",{enabled:Boolean(N.enabled),showShowcase:N.showShowcase!==!1,eventName:Y||"Hive Event Sale",showcaseSubtitle:_,discountPercent:J,itemNames:Array.isArray(N.itemNames)?N.itemNames:[],itemDisplayPrices:X});n.state.hiveEventSale=Z.hiveSale||{...N,showShowcase:N.showShowcase!==!1,eventName:Y,showcaseSubtitle:_,discountPercent:J,itemDisplayPrices:X},K(n.state.hiveEventSale.enabled?`Hive Event Sale aktif: ${Y} (-${J}%)`:"Hive Event Sale dinonaktifkan","success"),await L(n),n.render()}catch(Z){K(Z?.message||"Gagal menyimpan Hive Event Sale","error"),A.disabled=!1}}),()=>{if(h=!0,y)clearInterval(y),y=null;i()}}function XI(I,n){let u=Boolean(I),O=I?.availabilityStatus||"AVAILABLE",i=I?.imageUrl?"url":"upload",k=null,y=!1,h=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],$=`
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Minecoins Product":"Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${V(I?.name||"")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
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
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${V(I?.badge||"")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${I?.sortOrder??0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${j({id:"mc-status-select",options:h,value:O,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${V(I?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${g({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:i,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${i==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${i==="url"?"block":"none"};">
            <input id="mc-img-url" type="url" class="field-input" value="${V(I?.imageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${I?.resolvedImageUrl?`<img src="${V(I.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`:'<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>'}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${u?"Save Product":"Create Product"}</button>
        </div>
      </form>
    `;p($,(f)=>{let E=w(f,(H,z)=>{if(H==="mc-set-status")O=z||"AVAILABLE"});v(f,"mc-img-mode",(H)=>{i=H,f.querySelector("#mc-img-upload-box").style.display=H==="upload"?"flex":"none",f.querySelector("#mc-img-url-box").style.display=H==="url"?"block":"none"}),f.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{y=!0,k=null;let H=f.querySelector("#mc-img-url");if(H)H.value="";f.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),f.querySelector("#mc-img-file")?.addEventListener("change",async(H)=>{let z=H.target.files?.[0];if(!z)return;try{k=await _n(z),y=!1,f.querySelector("#mc-img-preview").innerHTML=`<img src="${k.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(A){k=null,K(A?.message||"Invalid image file","error")}}),f.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(H)=>{H.preventDefault();let z=f.querySelector("#mc-name").value.trim(),A=Math.trunc(Number(f.querySelector("#mc-amount").value)),N=Math.trunc(Number(f.querySelector("#mc-price").value)),Y=Math.max(0,Math.trunc(Number(f.querySelector("#mc-orig").value)||0)),_=f.querySelector("#mc-badge").value.trim()||null,J=Math.max(0,Math.trunc(Number(f.querySelector("#mc-sort").value)||0)),X=f.querySelector("#mc-desc").value.trim()||null;if(!z||A<1||N<1000){K("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let Z={name:z,minecoinAmount:A,originalPrice:Y,rupiahPrice:N,badge:_,description:X,sortOrder:J,availabilityStatus:O,active:O==="AVAILABLE"};if(y)Z.clearImage=!0;else if(i==="upload"&&k)Z.imageBase64=k.imageBase64,Z.imageMimetype=k.imageMimetype;else if(i==="url"){let P=f.querySelector("#mc-img-url").value.trim();if(P)Z.imageUrl=P}let B=f.querySelector("#mc-submit");B.disabled=!0;try{if(u)await R(`/api/admin/catalog/minecoins/${encodeURIComponent(I.id)}`,Z),K(`Updated Minecoins "${z}"`,"success");else await T("/api/admin/catalog/minecoins",Z),K(`Created Minecoins "${z}"`,"success");E(),U(),await L(n),n.render()}catch(P){K(P?.message||"Failed saving Minecoins product","error"),B.disabled=!1}})})}function yu(I,n){let u=I.availabilityStatus||(I.active?"AVAILABLE":"EXPIRED"),O=I.customImageUrl?"url":"upload",i=null,k=!1,y=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],h=`
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${V(I.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${V(I.customName||"")}" placeholder="${V(I.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${V(I.customCategory||"")}" placeholder="${V(I.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${j({id:"hi-status-select",options:y,value:u,action:"hi-set-status"})}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${V(I.customNote||"")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${g({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:O,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${O==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${O==="url"?"block":"none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${V(I.customImageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${I.resolvedImageUrl?`<img src="${V(I.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>'}
            ${I.hasCustomImage?'<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>':""}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;p(h,($)=>{let f=w($,(E,H)=>{if(E==="hi-set-status")u=H||"AVAILABLE"});v($,"hi-img-mode",(E)=>{O=E,$.querySelector("#hi-img-upload-box").style.display=E==="upload"?"flex":"none",$.querySelector("#hi-img-url-box").style.display=E==="url"?"block":"none"}),$.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{k=!0,i=null;let E=$.querySelector("#hi-img-url");if(E)E.value="";$.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),$.querySelector("#hi-img-file")?.addEventListener("change",async(E)=>{let H=E.target.files?.[0];if(!H)return;try{i=await _n(H),k=!1,$.querySelector("#hi-img-preview").innerHTML=`<img src="${i.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(z){i=null,K(z?.message||"Invalid image file","error")}}),$.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(E)=>{E.preventDefault();let H={customName:$.querySelector("#hi-custom-name").value.trim()||null,customCategory:$.querySelector("#hi-custom-cat").value.trim()||null,customNote:$.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(k)H.clearCustomImage=!0;else if(O==="upload"&&i)H.imageBase64=i.imageBase64,H.imageMimetype=i.imageMimetype;else if(O==="url"){let A=$.querySelector("#hi-img-url").value.trim();if(A)H.customImageUrl=A;else if(I.customImageUrl)H.customImageUrl=null}let z=$.querySelector("#hi-submit");z.disabled=!0;try{await R(`/api/admin/catalog/hive/${encodeURIComponent(I.id)}`,H),K(`Saved customization for "${I.name}"`,"success"),f(),U(),await L(n),n.render()}catch(A){K(A?.message||"Failed saving Hive item customization","error"),z.disabled=!1}})})}var R0=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function ku(I){let n=Math.max(0,Math.floor(Number(I||0)/1000));if(n<60)return`${n}s`;let u=Math.floor(n/60),O=n%60;if(u<60)return O>0?`${u}m ${O}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function FI(I,n){let u=Math.max(0,Math.floor((n-Number(I||n))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;let O=Math.floor(u/60);if(O<60)return`${O}m ago`;let i=Math.floor(O/60);if(i<24)return`${i}h ago`;return`${Math.floor(i/24)}d ago`}function hu(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return I.slice(0,10)}}function Vu(I){let n=String(I.action||"").toLowerCase(),u=String(I.section||"").toLowerCase(),O=String(I.stage||"browsing").toLowerCase();if(O==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Waiting QRIS payment: ${I.itemName}`:"Waiting for QRIS payment"};if(O==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:I.itemName?`Checkout form: ${I.itemName}`:"Filling checkout form"};if(O==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Order completed: ${I.itemName}`:"Viewing completed receipt"};if(O==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&I.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${I.detail}"`};if(n==="filtering_category"&&I.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${I.detail}`};if(u==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:I.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:I.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function X0(I){let{state:n}=I;n.presenceLoading=!0;try{let u=await Q("/api/admin/presence");if(u&&u.success)n.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||45,serverTime:u.serverTime||new Date().toISOString()},n.presenceError=null}catch(u){n.presenceError=u?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function G0(I,n){let{state:u}=I,O=n||u.visitorStatsRange||"24h";u.visitorStatsRange=O,u.visitorStatsLoading=!0;try{let i=await Q(`/api/admin/presence/stats?range=${encodeURIComponent(O)}`);if(i&&i.success)u.visitorStats={range:i.range||O,uniqueVisitors:Number(i.uniqueVisitors)||0,newVisitors:Number(i.newVisitors)||0,returningVisitors:Number(i.returningVisitors)||0,frequentVisitors:Number(i.frequentVisitors)||0,returnRatePercent:Number(i.returnRatePercent)||0,todayWibUnique:Number(i.todayWibUnique)||0,byDevice:i.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(i.topRegions)?i.topRegions:[],windows:i.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(i.trend)?i.trend:[],frequentList:Array.isArray(i.frequentList)?i.frequentList:[],serverTime:i.serverTime||new Date().toISOString()},u.visitorStatsError=null}catch(i){u.visitorStatsError=i?.message||"Failed loading visitor analytics"}finally{u.visitorStatsLoading=!1}}function fu(I,n){let u=I.liveFilter||"ALL",O=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),i=n.visitors.filter((h)=>{if(u==="CHECKOUT")return h.stage==="checkout"||h.stage==="qris"||h.stage==="done";if(u==="BROWSING")return h.stage==="browsing"||h.stage==="history";if(u==="MOBILE")return h.device==="mobile";if(u==="DESKTOP")return h.device==="desktop";return!0}),k=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],y=i.length===0?`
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
                ${i.map((h)=>{let $=Vu(h),f=String(h.sessionId||"").slice(-6).toUpperCase(),E=h.gamertag?h.gamertag:`Visitor #${f}`,H=ku(O-(h.firstSeenAt||O)),z=FI(h.lastSeenAt,O),A=h.device==="desktop"?"Desktop":"Mobile",N=h.storeMode==="minecoins"?"Minecoins":"The Hive",Y=`${h.region||"ID"} • ${h.currency||"IDR"}`,_=h.country&&h.country!==h.region?`<span class="badge badge-neutral mono">${V(h.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${$.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${V(E)}</span>
                                  <span class="badge ${$.badgeCls}">${V($.badge)}</span>
                                  ${h.orderId?`<span class="badge badge-neutral mono">#${V(h.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${V($.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${V(z)}</div>
                                <div>On site ${V(H)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${V(N)}</span>
                              <span class="badge badge-neutral mono">${V(Y)}</span>
                              ${_}
                              <span class="badge badge-neutral">${V(A)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${V(f)}</span>
                            </div>
                          </div>
                        `}).join("")}
              </div>
            `;return`
      ${I.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${V(I.presenceError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${n.totalOnline>0?"var(--success)":"var(--text-primary)"};">${q(n.totalOnline)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${q(n.byDevice?.mobile||0)} mobile &middot; ${q(n.byDevice?.desktop||0)} desktop</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${q((n.byStage?.browsing||0)+(n.byStage?.history||0))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${q(n.byStoreMode?.hive||0)} Hive &middot; ${q(n.byStoreMode?.minecoins||0)} Minecoins</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.checkout||0)>0?"var(--warning)":"var(--text-primary)"};">${q(n.byStage?.checkout||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.qris||0)>0?"var(--success)":"var(--text-primary)"};">${q(n.byStage?.qris||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${q(n.byStage?.done||0)} just completed</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${k.map((h)=>`
                  <button
                    type="button"
                    data-live-filter="${h.key}"
                    class="btn btn-sm btn-pill ${u===h.key?"btn-primary":"btn-secondary"}"
                  >${V(h.label)}</button>
                `).join("")}
      </div>

      ${y}
    `}function zu(I){let n=I.visitorStatsRange||"24h",u=R0.find((Y)=>Y.key===n)||R0[1],O=I.visitorStats;if(!O&&I.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let i=O||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},k=i.serverTime?new Date(i.serverTime).getTime()||Date.now():Date.now(),y=Array.isArray(i.trend)?i.trend:[],h=Math.max(1,...y.map((Y)=>Number(Y.uniqueVisitors)||0)),$=y.length>20?5:y.length>12?3:y.length>8?2:1,f=(i.byDevice?.mobile||0)+(i.byDevice?.desktop||0),E=f>0?Math.round((i.byDevice?.mobile||0)/f*100):0,H=f>0?100-E:0,z=Math.max(0,i.uniqueVisitors-i.returningVisitors),A=y.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${y.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${y.map((Y,_)=>{let J=Number(Y.uniqueVisitors)||0,X=J>0?Math.max(8,Math.round(J/h*100)):3,Z=_===0||_===y.length-1||_%$===0,B=J>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${V(Y.label)}: ${J} unique visitor${J===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${J>0&&y.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${J}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${X}%;border-radius:4px 4px 2px 2px;background:${B};opacity:${J>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${Z?V(Y.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,N=i.frequentList.length===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div style="display:grid;gap:8px;">
                ${i.frequentList.map((Y)=>{let _=String(Y.visitorId||"").slice(-6).toUpperCase(),J=Y.gamertag?Y.gamertag:`Visitor #${_}`,X=Number(Y.visitCount)>=3,Z=FI(new Date(Y.lastSeenAt).getTime(),k),B=hu(Y.firstSeenAt),P=Y.country||Y.region||"ID",F0=Y.device==="desktop"?"Desktop":"Mobile";return`
                          <div style="padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${V(J)}</span>
                                <span class="badge ${X?"badge-warning":"badge-accent"} mono">${X?"Frequent":"Returning"} &middot; ${q(Y.visitCount)}x</span>
                                ${Y.qrisCount>0?`<span class="badge badge-success mono">${q(Y.qrisCount)} QRIS</span>`:""}
                                ${Y.checkoutCount>0?`<span class="badge badge-neutral mono">${q(Y.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${V(P)}</span>
                                <span class="badge badge-neutral">${V(F0)}</span>
                                <span class="mono">First seen ${V(B)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${V(Z)}</div>
                              <div style="font-size:10.5px;color:var(--text-muted);font-weight:500;">VID ${V(_)}</div>
                            </div>
                          </div>
                        `}).join("")}
              </div>
            `;return`
      ${I.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${V(I.visitorStatsError)}</div>`:""}

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${R0.map((Y)=>`
                <button
                  type="button"
                  data-stats-range="${Y.key}"
                  class="btn btn-sm btn-pill ${n===Y.key?"btn-primary":"btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${Y.label}</button>
              `).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${q(i.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${R0.map((Y)=>{let _=Number(i.windows?.[Y.key])||0,J=n===Y.key;return`
              <button
                type="button"
                data-stats-range="${Y.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${J?"var(--accent)":"var(--border-subtle)"};background:${J?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${J?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${Y.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${q(_)}</div>
              </button>
            `}).join("")}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${V(u.label)})</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--accent-text);">${q(i.uniqueVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Today WIB: ${q(i.todayWibUnique)}</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">RETURNING (2+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${i.returningVisitors>0?"var(--success)":"var(--text-primary)"};">${q(i.returningVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${i.returnRatePercent}% return rate</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">FREQUENT (3+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${i.frequentVisitors>0?"var(--warning)":"var(--text-primary)"};">${q(i.frequentVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Regular visitors</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${n==="all"?"ONE-TIME (1x)":"NEW VISITORS"}</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${q(n==="all"?z:i.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${E}% mobile &middot; ${H}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${V(u.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${q(y.length?Math.max(...y.map((Y)=>Y.uniqueVisitors||0)):0)}</span>
        </div>
        ${A}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${V(u.label)})</div>
          ${i.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${i.topRegions.map((Y)=>`<span class="badge badge-neutral mono">${V(Y.region)} &middot; ${q(Y.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${V(u.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${q(i.byDevice?.mobile||0)}</strong> (${E}%)</span>
            <span>Desktop <strong class="mono">${q(i.byDevice?.desktop||0)}</strong> (${H}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${E}%;background:var(--accent);"></div>
            <div style="width:${H}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Matched via first-party browser ID + saved Gamertag (${V(u.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${q(i.frequentList.length)} shown</span>
        </div>
        ${N}
      </div>
    `}function LI(I){let{state:n}=I,u=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:45,serverTime:null},O=n.liveSubTab==="stats"?"stats":"live",i=n.liveRefreshMs??5000,k=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],y=O==="stats"?n.visitorStatsLoading:n.presenceLoading;return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
                <h1 style="margin:0;font-size:17px;font-weight:900;letter-spacing:-0.01em;">Live Storefront &amp; Traffic</h1>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">
                ${O==="stats"?"First-party unique visitors, WIB daily totals, and returning repeat visitor analytics":`Real-time 15s heartbeats + instant action updates from zwush.store (auto-expires after ${u.ttlSeconds}s)`}
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${O==="live"?`
                        <div style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                          ${k.map((h)=>`
                                    <button
                                      type="button"
                                      data-live-refresh="${h.ms}"
                                      class="btn btn-sm btn-pill ${i===h.ms?"btn-primary":"btn-ghost"}"
                                      style="height:28px;padding:0 10px;font-size:11.5px;"
                                    >${h.label}</button>
                                  `).join("")}
                        </div>
                      `:""}
              <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary" ${y?"disabled":""}>
                ${x.refresh}<span>${y?"Syncing...":"Refresh"}</span>
              </button>
            </div>
          </div>

          <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);align-self:flex-start;">
            <button
              type="button"
              data-live-subtab="live"
              class="btn btn-sm btn-pill ${O==="live"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 14px;font-size:12px;"
            >Live Now (${q(u.totalOnline)})</button>
            <button
              type="button"
              data-live-subtab="stats"
              class="btn btn-sm btn-pill ${O==="stats"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 14px;font-size:12px;"
            >Traffic &amp; Returning</button>
          </div>
        </div>

        ${O==="stats"?zu(n):fu(n,u)}
      </div>
    `}function DI(I,n){let{state:u,render:O}=n,i=async(h)=>{let $=h.target.closest("[data-live-subtab]");if($){let z=$.getAttribute("data-live-subtab")==="stats"?"stats":"live";if(u.liveSubTab!==z){if(u.liveSubTab=z,O(),z==="stats"){if(await G0(n),u.authenticated&&u.activeTab==="live")O()}else if(await X0(n),u.authenticated&&u.activeTab==="live")O()}return}let f=h.target.closest("[data-stats-range]");if(f){let z=f.getAttribute("data-stats-range")||"24h";if(u.visitorStatsRange!==z||!u.visitorStats){if(u.visitorStatsRange=z,O(),await G0(n,z),u.authenticated&&u.activeTab==="live")O()}return}let E=h.target.closest("[data-live-filter]");if(E){u.liveFilter=E.getAttribute("data-live-filter")||"ALL",O();return}let H=h.target.closest("[data-live-refresh]");if(H){u.liveRefreshMs=Number(H.getAttribute("data-live-refresh"))||0,O();return}if(h.target.closest("#btn-live-refresh-now")){if(u.liveSubTab==="stats"){if(await Promise.all([G0(n),X0(n)]),O(),u.visitorStatsError)K(u.visitorStatsError,"error")}else if(await X0(n),O(),u.presenceError)K(u.presenceError,"error")}};I.addEventListener("click",i);let k=null,y=u.liveRefreshMs??5000;if(y>0&&u.liveSubTab!=="stats")k=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live"||u.liveSubTab==="stats")return;if(await X0(n),u.authenticated&&u.activeTab==="live")O()},y);return()=>{if(I.removeEventListener("click",i),k)clearInterval(k)}}var Nu=15000,$u=1e4,W={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:45,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},hiveSaleSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},I0=null,BI=0,U0=null;function Jn(I){try{let n=new URL(I,window.location.origin),u=n.pathname.replace(/\/+$/,"")||"/",O=n.searchParams.get("id"),i="home";if(u.startsWith("/orders"))i="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))i="live";else if(u.startsWith("/finance"))i="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))i="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))i="store";return{tab:i,orderId:O}}catch{return{tab:"home",orderId:null}}}function Au(I){if(typeof window==="undefined"||!window.history?.replaceState)return;let n=I==="home"?"/":`/${I}`;if(window.location.pathname!==n)window.history.replaceState(null,"",n)}async function E0({quiet:I=!1}={}){if(!W.authenticated)return;if(U0)return U0;return U0=(async()=>{try{let n=[a(M)];if(W.activeTab==="live"||W.activeTab==="home")n.push(X0(M));if(W.activeTab==="live")n.push(G0(M));if(W.activeTab==="store"||W.activeTab==="home"||W.accounts.length===0)n.push(L(M));if(W.activeTab==="home"||W.activeTab==="finance")n.push(C0(M));if(W.activeTab==="finance")n.push(j0(M));if(W.activeTab==="ledger"||W.ledgerEntries.length===0)n.push(Hn(M));await Promise.allSettled(n),BI=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,O=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),i=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(W.authenticated&&!(I&&(O||i)))m()}catch(n){if(!I)K(n?.message||"Failed syncing data","error")}finally{U0=null}})(),U0}async function gI(){U();try{await T("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}W.authenticated=!1,W.pinDigits="",W.pinError="",m(),K("Vault locked","info")}function PI(){if(!W.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${x.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${V(W.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${V(W.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var Hu='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function SI(I){let n=Math.max(4,Math.min(8,Number(I)||0));return Array.from({length:n},(u,O)=>{let i=O<I;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${i?"var(--accent)":"var(--border-strong)"};background:${i?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function wI(I){if(!I)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${V(I)}</div>`}function Eu(){let I=W.pinDigits.length,n=I>=4&&I<=8&&!W.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${PI()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${w0(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${SI(I)}
            </div>

            <div id="pin-error-slot" style="${W.pinError?"":"display:none;"}">${wI(W.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let O=W.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${O}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${O}>${Hu}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${O}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${W.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function H0(){if(typeof document==="undefined")return;let I=document.getElementById("pin-lock-view");if(!I){m();return}let n=W.pinDigits.length,u=n>=4&&n<=8&&!W.pinSubmitting,O=I.querySelector("#pin-dots");if(O)O.innerHTML=SI(n);let i=I.querySelector("#pin-error-slot");if(i)i.style.display=W.pinError?"":"none",i.innerHTML=wI(W.pinError);I.querySelectorAll("[data-pin-key]").forEach((y)=>{y.disabled=Boolean(W.pinSubmitting)});let k=I.querySelector("#btn-pin-submit");if(k)k.disabled=!u,k.textContent=W.pinSubmitting?"Verifying...":"Unlock Vault"}function Yu(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${w0(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function MI(){if(W.pinSubmitting)return;if(!/^\d{4,8}$/.test(W.pinDigits)){W.pinError="PIN must be 4 to 8 digits",H0();return}W.pinSubmitting=!0,W.pinError="",H0();try{await T("/api/admin/auth/login",{pin:W.pinDigits},{skipAuthRedirect:!0}),W.authenticated=!0,W.pinDigits="",W.pinError="",W.pinSubmitting=!1,m(),await E0({quiet:!0}),m(),K("Zwush Vault unlocked","success")}catch(I){W.pinSubmitting=!1,W.pinDigits="",W.pinError=I?.message||"Invalid PIN",H0()}}function Ku(I){let n=Z0(W.orders),u=W.presence?.totalOnline||0,O=W.accountsSummary?.totalTokens??0,i=z0()==="light",k=[{key:"home",label:"Home",icon:x.home},{key:"orders",label:"Orders",icon:x.orders,badge:n,badgeTone:"danger"},{key:"live",label:"Live",icon:x.live,badge:u,badgeTone:"success"},{key:"finance",label:"Finance",icon:x.finance},{key:"ledger",label:"Ledger",icon:x.ledger},{key:"store",label:"Store",icon:x.store}],y=W.activeTab==="home"?EI(M):W.activeTab==="orders"?VI(M):W.activeTab==="live"?LI(M):W.activeTab==="finance"?en(M):W.activeTab==="ledger"?ln(M):UI(M);if(I.innerHTML=`
      <div class="vault-shell-bg">
        ${PI()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${w0(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${q(O)} tok &middot; ${W.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${k.map((h)=>{let $=W.activeTab===h.key,f=h.badgeTone==="success"?"badge-success":"badge-danger";return`
                        <button type="button" data-nav="${h.key}" class="btn btn-sm btn-pill ${$?"btn-primary":"btn-ghost"}">
                          ${h.icon}<span>${h.label}</span>
                          ${h.badge?`<span class="badge ${f}" style="padding:1px 6px;">${h.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${i?x.moon:x.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${x.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${y}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${k.map((h)=>{let $=W.activeTab===h.key,f=h.badgeTone==="success"?"var(--success)":"var(--danger)";return`
                    <button
                      type="button"
                      data-nav="${h.key}"
                      style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border-radius:9999px;font-size:11px;font-weight:700;position:relative;${$?"background:var(--accent-soft);color:var(--accent-text);":"color:var(--text-muted);"}"
                    >
                      ${h.icon}<span>${h.label}</span>
                      ${h.badge?`<span style="position:absolute;top:2px;right:6px;background:${f};color:#FFF;border-radius:99px;padding:0 5px;font-size:10.5px;font-weight:800;">${h.badge}</span>`:""}
                    </button>
                  `}).join("")}
        </nav>
      </div>
    `,W.activeTab==="home")I0=YI(I,M);else if(W.activeTab==="orders")I0=zI(I,M);else if(W.activeTab==="live")I0=DI(I,M);else if(W.activeTab==="finance")I0=nI(I,M);else if(W.activeTab==="ledger")I0=rn(I,M);else if(W.activeTab==="store")I0=xI(I,M)}function m(){let I=document.getElementById("app-root");if(!I)return;if(I0)I0(),I0=null;if(W.checkingAuth){I.innerHTML=Yu();return}if(!W.authenticated){I.innerHTML=Eu();return}Ku(I)}var M={state:W,render:m,lockVault:gI,refreshDashboardData:E0};function x0(I,n=null){if(W.activeTab=I,n)W.selectedOrderId=n;if(Au(I),m(),window.scrollTo({top:0,behavior:"smooth"}),W.authenticated)E0({quiet:!0})}function _u(){document.addEventListener("click",(I)=>{let n=I.target,u=n.closest("[data-pin-key]");if(u&&!W.authenticated){if(W.pinSubmitting)return;let i=u.getAttribute("data-pin-key");if(W.pinError="",i==="Clear")W.pinDigits="";else if(i==="Back")W.pinDigits=W.pinDigits.slice(0,-1);else if(/^\d$/.test(i)&&W.pinDigits.length<8)W.pinDigits+=i;H0();return}if(n.closest("#btn-pin-submit")&&!W.authenticated){MI();return}if(n.closest("#btn-push-banner-close")){W.pushBanner=null,m();return}if(n.closest("#btn-push-banner-open")){let i=W.pushBanner;if(W.pushBanner=null,i?.url){let{tab:k,orderId:y}=Jn(i.url);x0(k,y||i.orderId||null)}else if(i?.orderId)x0("orders",i.orderId);else x0("orders");return}if(n.closest("#btn-theme-toggle")){wn(),m();return}if(n.closest("#btn-lock-session")){gI();return}let O=n.closest("[data-nav]");if(O&&W.authenticated){let i=O.getAttribute("data-nav");if(i)x0(i)}}),document.addEventListener("keydown",(I)=>{if(!W.checkingAuth&&!W.authenticated){if(I.ctrlKey||I.metaKey||I.altKey||W.pinSubmitting)return;if(/^\d$/.test(I.key)&&W.pinDigits.length<8)W.pinDigits+=I.key,W.pinError="",H0();else if(I.key==="Backspace")I.preventDefault(),W.pinDigits=W.pinDigits.slice(0,-1),H0();else if(I.key==="Escape")W.pinDigits="",H0();else if(I.key==="Enter"&&W.pinDigits.length>=4)I.preventDefault(),MI()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&W.authenticated&&Date.now()-BI>$u)E0({quiet:!0})})}function Ju(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_NAVIGATE"&&I.data.url){let{tab:n,orderId:u}=Jn(I.data.url);x0(n,u)}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if(W.pushBanner={title:n.data.title||"Zwush Vault Notification",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},W.authenticated)E0({quiet:!0});else m()})}catch{}}async function Wu(){Sn();let I=Jn(window.location.href);if(W.activeTab=I.tab,I.orderId)W.selectedOrderId=I.orderId;gn(()=>{if(U(),W.authenticated)W.authenticated=!1,W.pinDigits="",W.pinError="Session expired or locked. Enter PIN to continue.",m()}),_u(),Ju(),m();try{let n=await Q("/api/admin/auth/session",{skipAuthRedirect:!0});W.authenticated=Boolean(n?.authenticated)}catch{W.authenticated=!1}finally{W.checkingAuth=!1}if(m(),W.authenticated)await E0({quiet:!0}),m();setInterval(()=>{if(document.visibilityState==="visible"&&W.authenticated)E0({quiet:!0})},Nu)}if(typeof window!=="undefined"&&typeof document!=="undefined")Wu();export{Eu as renderPinLockView,SI as renderPinDotsHtml};
