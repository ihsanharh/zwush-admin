var Qe=null;function Rt(t){Qe=typeof t==="function"?t:null}async function Ae(t,e={}){let{method:n="GET",headers:i={},body:a,skipAuthRedirect:r=!1,fetcher:s=globalThis.fetch}=e,o=new Headers(i);if(!o.has("Accept"))o.set("Accept","application/json");let l=a;if(a!==void 0&&a!==null&&typeof a==="object"&&!(a instanceof FormData)&&!(a instanceof ArrayBuffer)&&!ArrayBuffer.isView(a)&&!(a instanceof Blob)){if(!o.has("Content-Type"))o.set("Content-Type","application/json");l=JSON.stringify(a)}let p=await s(t,{method:n,headers:o,body:l,credentials:"same-origin"}),u=await p.json().catch(()=>null);if(p.status===401&&!r&&Qe)Qe(u);if(!p.ok){let h=u&&typeof u.message==="string"&&u.message||`Request failed (${p.status})`,g=Error(h);throw g.status=p.status,g.code=u&&u.code||"HTTP_ERROR",g.data=u,g}return u??{}}function T(t,e={}){return Ae(t,{...e,method:"GET"})}function k(t,e,n={}){return Ae(t,{...n,method:"POST",body:e})}function zt(t,e,n={}){return Ae(t,{...n,method:"PUT",body:e})}function Z(t,e,n={}){return Ae(t,{...n,method:"PATCH",body:e})}function le(t,e={}){return Ae(t,{...e,method:"DELETE"})}function d(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function v(t){let e=Math.round(Number(t)||0);return(e<0?"-Rp ":"Rp ")+Math.abs(e).toLocaleString("id-ID")}function I(t){return Number(t||0).toLocaleString("id-ID")}function P(t){if(!t)return"-";let e=new Date(t);if(Number.isNaN(e.getTime()))return String(t);return e.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function ce(t){if(!t)return"";let e=new Date(t);if(Number.isNaN(e.getTime()))return"";let n=(i)=>String(i).padStart(2,"0");return`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`}function _e(t){if(!t)return"Never";let e=new Date(t).getTime();if(Number.isNaN(e))return String(t);let n=Math.max(0,Math.floor((Date.now()-e)/1000));if(n<60)return"just now";let i=Math.floor(n/60);if(i<60)return`${i}m ago`;let a=Math.floor(i/60);if(a<24)return`${a}h ago`;return`${Math.floor(a/24)}d ago`}var S={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function Ve(t=32){return`<img src="/assets/icon.svg" alt="Zwush Vault" width="${t}" height="${t}" style="width:${t}px;height:${t}px;border-radius:10px;flex-shrink:0;display:block;" />`}var Vn={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function ve(t){let e=String(t||"").toUpperCase(),n=Vn[e]||{label:e||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${n.cls}">${d(n.label)}</span>`}function O(t,e,n,i,a=null){let r=typeof t==="object"&&t!==null?t:{id:t,options:e||[],value:n,action:i,openSelectId:a},{id:s,options:o=[],value:l,action:c="",placeholder:p="Select...",openSelectId:u=null}=r,h=o.find((m)=>String(m.value)===String(l))||o[0]||null,g=u===s;return`
      <div class="zw-select" data-zw-select="${d(s)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${d(s)}" aria-haspopup="listbox" aria-expanded="${g?"true":"false"}">
          <span class="truncate" data-zw-label>${d(h?h.label:p)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${g?"is-open":""} zwush-popover">
          ${o.map((m)=>{let x=String(m.value)===String(l);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${x?"true":"false"}"
                      class="zw-option ${x?"is-selected":""}"
                      data-zw-action="${d(c)}"
                      data-zw-val="${d(m.value)}"
                    >
                      <span class="truncate">${d(m.label)}</span>
                      ${x?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function L(t,e,n=""){let i=typeof t==="object"&&t!==null?t:{id:t,checked:e,label:n},{id:a="",checked:r=!1,label:s="",action:o="",disabled:l=!1,extraAttr:c=""}=i,p=Boolean(r);return`
      <button
        type="button"
        ${a?`id="${d(a)}"`:""}
        role="switch"
        aria-checked="${p?"true":"false"}"
        aria-label="${d(s)}"
        class="zw-switch"
        ${o?`data-zw-switch="${d(o)}"`:""}
        ${l?"disabled":""}
        ${c}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function H(t,e,n){let i=Array.isArray(t)?{options:t,value:e,action:n}:t||{},{options:a=[],value:r,action:s="pill",size:o="sm",className:l=""}=i,c=o==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${d(l)}" role="group">
        ${a.map((p)=>{let u=String(p.value)===String(r);return`
                  <button
                    type="button"
                    aria-pressed="${u?"true":"false"}"
                    class="btn ${c} btn-pill ${u?"btn-primary":"btn-secondary"}"
                    data-pill-action="${d(s)}"
                    data-pill-val="${d(p.value)}"
                  >
                    ${d(p.label)}
                  </button>
                `}).join("")}
      </div>
    `}function K(t,e,n){if(!t)return;let i=`[data-pill-action="${e}"]`;t.querySelectorAll(i).forEach((a)=>{a.addEventListener("click",()=>{let r=a.getAttribute("data-pill-val");if(t.querySelectorAll(i).forEach((s)=>{let o=s===a;s.classList.toggle("btn-primary",o),s.classList.toggle("btn-secondary",!o),s.setAttribute("aria-pressed",o?"true":"false")}),typeof n==="function")n(r,a)})})}function _(t,e){if(!t)return()=>{};let n=(a=null)=>{t.querySelectorAll("[data-zw-select]").forEach((r)=>{if(a&&r.getAttribute("data-zw-select")===a)return;r.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),r.querySelector(".zw-popover")?.classList.remove("is-open")})},i=(a)=>{let r=a.target.closest("[data-zw-trigger]");if(r&&t.contains(r)){a.stopPropagation();let o=r.getAttribute("data-zw-trigger"),c=r.closest("[data-zw-select]")?.querySelector(".zw-popover"),p=!c?.classList.contains("is-open");n(p?o:null),r.setAttribute("aria-expanded",p?"true":"false"),c?.classList.toggle("is-open",p);return}let s=a.target.closest("[data-zw-action]");if(s&&t.contains(s)){let o=s.getAttribute("data-zw-action"),l=s.getAttribute("data-zw-val"),c=s.closest("[data-zw-select]");if(c){let p=c.querySelector("[data-zw-label]"),u=s.querySelector("span")?.textContent||l;if(p)p.textContent=u;c.querySelectorAll(".zw-option").forEach((h)=>{let g=h===s;h.classList.toggle("is-selected",g),h.setAttribute("aria-selected",g?"true":"false")}),c.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),c.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof e==="function")e(o,l,s);return}if(!a.target.closest("[data-zw-select]"))n()};return document.addEventListener("click",i),()=>document.removeEventListener("click",i)}var Pe=null;function C(){if(typeof document>"u")return;if(Pe)Pe(),Pe=null;let t=document.getElementById("modal-root");if(t)t.classList.remove("is-open"),t.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function q(t,e){if(typeof document>"u")return;C();let n=document.getElementById("modal-root");if(!n)return;n.innerHTML=`<div class="modal-panel">${t}</div>`,n.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let i=n.querySelector(".modal-panel"),a=(o)=>{if(o.target===n)C()},r=(o)=>{if(o.key==="Escape")C()};n.addEventListener("click",a),document.addEventListener("keydown",r),n.querySelectorAll("[data-modal-close]").forEach((o)=>{o.addEventListener("click",()=>C())});let s=typeof e==="function"?e(i,C):null;Pe=()=>{if(n.removeEventListener("click",a),document.removeEventListener("keydown",r),typeof s==="function")s()}}function V({title:t,message:e,confirmLabel:n="Confirm",confirmTone:i="btn-primary",noteLabel:a="",notePlaceholder:r="",noteRequired:s=!1,defaultNote:o="",showSilentToggle:l=!1,defaultSilent:c=!1,onConfirm:p}){let u=Boolean(c),h=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${d(t)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${e?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${d(e)}</p>`:""}
        ${a?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${d(a)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${d(o)}" placeholder="${d(r)}" ${s?"required":""} />
                   </label>`:""}
        ${l?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${L({id:"zw-confirm-silent",checked:u,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${d(i)}">${d(n)}</button>
        </div>
      </form>
    `;q(h,(g)=>{let m=g.querySelector("#zw-confirm-silent");if(m)m.addEventListener("click",()=>{u=!u,m.setAttribute("aria-checked",u?"true":"false")});let x=g.querySelector("#zw-confirm-form"),b=g.querySelector("#zw-confirm-submit");x?.addEventListener("submit",async(w)=>{w.preventDefault();let E=g.querySelector("#zw-confirm-note"),z=E?E.value.trim():"";b.disabled=!0;try{await p({note:z,silent:u}),C()}catch(ae){f(ae?.message||"Action failed","error"),b.disabled=!1}})})}function f(t,e="info"){if(typeof document>"u")return;let n=document.getElementById("toast-root");if(!n)return;let i=e==="success"?"var(--success)":e==="error"?"var(--danger)":e==="warning"?"var(--warning)":"var(--accent)",a=document.createElement("div");a.className="surface",a.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",a.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${i};flex-shrink:0;"></span><span>${d(t)}</span>`,n.appendChild(a),setTimeout(()=>{a.style.opacity="0",setTimeout(()=>a.remove(),200)},3200)}var Mn={dark:"#050D1E",light:"#F4F7FC"};function de(){if(typeof window>"u")return"dark";try{let t=window.localStorage?.getItem("zwush_admin_theme");if(t==="light"||t==="dark")return t}catch{}return"dark"}function Lt(t){let e=t==="light"?"light":"dark";if(typeof document<"u"){let n=document.documentElement;n.setAttribute("data-theme",e),n.style.colorScheme=e;let i=document.querySelector('meta[name="theme-color"]');if(i)i.setAttribute("content",Mn[e])}return e}function Xe(t){let e=Lt(t);if(typeof window<"u")try{window.localStorage?.setItem("zwush_admin_theme",e)}catch{}return e}function Pt(){return Lt(de())}function _t(){let t=de()==="light"?"dark":"light";return Xe(t)}var Ze=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var G=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),Bn=Date.parse("2026-11-13T00:00:00+07:00"),Dn=Date.parse("2026-12-12T00:00:00+07:00"),F=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),te=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),Me=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),Vt=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function Y(t){if(t===null||t===void 0||t==="")return Number.NaN;if(t instanceof Date)return t.getTime();if(typeof t==="number"){if(!Number.isFinite(t))return Number.NaN;return t<100000000000?t*1000:t}let e=String(t).trim();if(!e)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(e)){let n=Number(e);return Number.isFinite(n)?n<100000000000?n*1000:n:Number.NaN}return Date.parse(e)}function ue(t){let e=new Date(t+25200000),n=e.getUTCFullYear(),i=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0"),r=String(e.getUTCHours()).padStart(2,"0");return{year:n,month:i,day:a,hour:r,ym:`${n}-${i}`,ymd:`${n}-${i}-${a}`}}function U(t,e){if(!e||e<=0)return 0;return Math.round(t/e*1000)/10}function J(t){if(!t||typeof t!=="object")return!0;let e=Number(t.tokenRateIdr)||0,n=Number(t.brlRateIdr)||0;if(e<=0)return!0;let i=Math.abs(e-1773.05)<0.05,a=n<=0||Math.abs(n-3120)<0.05;return i&&a}function Je(t){if(!t||J(t))return{...G,tryRateIdr:t?.tryRateIdr!==void 0&&t?.tryRateIdr!==null?Number(t.tryRateIdr):G.tryRateIdr};return{brlRateIdr:Number(t.brlRateIdr)||G.brlRateIdr,tryRateIdr:t.tryRateIdr!==void 0&&t.tryRateIdr!==null?Number(t.tryRateIdr):G.tryRateIdr,minecoinRateIdr:Number(t.minecoinRateIdr)||G.minecoinRateIdr,tokenRateIdr:Number(t.tokenRateIdr)||G.tokenRateIdr}}function he(t=[],e=null){let n=Je(e),i=Array.isArray(t)?t:[];if(i.length===0)return{...n,basis:"latest_default"};let a=i.map((u)=>({...u,_ts:Y(u?.occurredAt)})).filter((u)=>Number.isFinite(u._ts)).sort((u,h)=>h._ts-u._ts),r=a.find((u)=>u.type==="FX_DEPOSIT"&&String(u.fxCurrency||"").toUpperCase()==="BRL"&&Number(u.fxIn)>0&&(Number(u.cashOut)>0||Number(u.capitalCostIdr)>0)),s=r?Math.round((Number(r.cashOut)||Number(r.capitalCostIdr))/Number(r.fxIn)*100)/100:n.brlRateIdr,o=a.find((u)=>u.type==="MINECOIN_BUY"&&Number(u.minecoinsIn)>0),l=n.minecoinRateIdr;if(o){let h=a.filter((x)=>x.type==="MINECOIN_BUY"&&Number(x.minecoinsIn)>0&&o._ts-x._ts<=86400000&&o._ts-x._ts>=0),g=0,m=0;for(let x of h){let w=String(x.fxCurrency||"").toUpperCase()==="BRL"&&Number(x.fxOut)>0?Number(x.fxOut)*s:Number(x.cashOut)>0?Number(x.cashOut):Number(x.capitalCostIdr)||0;if(w>0)g+=w,m+=Number(x.minecoinsIn)}if(m>0&&g>0)l=Math.round(g/m*100)/100}let c=a.find((u)=>u.type==="TOKEN_CONVERT"&&Number(u.tokensIn)>0&&Number(u.minecoinsOut)>0),p=c?Math.round(Number(c.minecoinsOut)*l/Number(c.tokensIn)*100)/100:Math.round(5990*l/50*100)/100;return{brlRateIdr:s,tryRateIdr:n.tryRateIdr,minecoinRateIdr:l,tokenRateIdr:p,basis:r||o||c?"latest_restock":"latest_default"}}function et(t){if(!t)return F.ERA3;let e=String(t.id||"").trim();if(t.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(Ze,e))return F.ERA1;let n=Y(t.createdAt);if(!Number.isFinite(n))return F.ERA3;if(n<Bn)return F.ERA1;if(n<Dn)return F.ERA2;return F.ERA3}function ee(t,e=null){let n=et(t),i=String(t?.id||"").trim(),a=Math.max(0,Number(t?.tokenCost)||0),r=Math.max(0,Math.round(Number(t?.totalNominal)||0)),s=0,o="era3_brazil",l="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(Ze,i))s=Ze[i],o="excel",l="Excel exact";else if(n.id==="ERA1")s=Math.round(a*1773.05),o="era1_turkey",l="Era 1 TRY rate";else if(n.id==="ERA2")s=Math.round(a*5950),o="era2_bundle",l="Rp 5.950/tok";else{let u=Number(e),h=Number.isFinite(u)&&u>0&&Math.abs(u-1773.05)>=0.05;s=Math.round(a*(h?u:4410.67)),o=h?"live_ledger":"era3_brazil",l=h?"Live ledger":"Rp 4.411/tok"}let c=r-s,p=U(c,r);return{era:n,tokens:a,revenueIdr:r,cogsIdr:s,profitIdr:c,marginPercent:p,source:o,sourceLabel:l}}function Hn(t=[],e=null){let n={ERA1:{...F.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...F.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...F.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let l of Array.isArray(t)?t:[]){if(l?.status!=="SUCCESS")continue;let c=ee(l,e),p=n[c.era.id];if(!p)continue;p.salesCount+=1,p.tokensSold+=c.tokens,p.grossRevenue+=c.revenueIdr,p.capitalCost+=c.cogsIdr,p.grossProfit+=c.profitIdr}let i=[n.ERA1,n.ERA2,n.ERA3].map((l)=>({...l,marginPercent:U(l.grossProfit,l.grossRevenue)})),a=(l)=>{let c=l.reduce((p,u)=>({salesCount:p.salesCount+u.salesCount,tokensSold:p.tokensSold+u.tokensSold,grossRevenue:p.grossRevenue+u.grossRevenue,capitalCost:p.capitalCost+u.capitalCost,grossProfit:p.grossProfit+u.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...c,marginPercent:U(c.grossProfit,c.grossRevenue)}},r=a([i[2]]),s=a([i[0],i[1]]),o=a(i);return{eras:i,activeTotal:r,archiveTotal:s,allTime:o}}function qn(t,e,n){let i=ue(n);if(e==="all")return t;if(e==="year")return t.filter((a)=>{let r=Y(a.createdAt);return Number.isFinite(r)&&ue(r).year===i.year});if(e==="month")return t.filter((a)=>{let r=Y(a.createdAt);return Number.isFinite(r)&&ue(r).ym===i.ym});if(e==="week"){let a=Date.parse(`${i.ymd}T00:00:00+07:00`)-518400000;return t.filter((r)=>{let s=Y(r.createdAt);return Number.isFinite(s)&&s>=a})}if(e==="day")return t.filter((a)=>{let r=Y(a.createdAt);return Number.isFinite(r)&&ue(r).ymd===i.ymd});return t}function Fn(t,e,n=!1){let i=ue(e),a=n?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(t==="day")return`Today (${i.ymd})`;if(t==="week")return"Last 7 Days";if(t==="month")return`Month (${i.ym})`;if(t==="year")return`Year (${i.year}) · ${a}`;return a}function Be(t,e=[],n=[]){let i=Array.isArray(t?.accountWallets)?t.accountWallets:[],a=i.length>0?i.filter((m)=>m.status!=="RETIRED"&&m.status!=="BANNED"):(Array.isArray(e)?e:[]).filter((m)=>m.status!=="RETIRED"&&m.status!=="BANNED"),r=Array.isArray(n)&&n.length>0?he(n,t?.weightedRates):Je(t?.weightedRates),s=t?.assetValuation,o=s&&Number.isFinite(Number(s.brlCount))?Math.round(Number(s.brlCount)*100)/100:Math.round(a.reduce((m,x)=>m+(Number(x.brl)||0),0)*100)/100,l=s&&Number.isFinite(Number(s.minecoinsCount))?Math.round(Number(s.minecoinsCount)):Math.round(a.reduce((m,x)=>m+(Number(x.minecoins)||0),0)),c=s&&Number.isFinite(Number(s.tokensCount))?Math.round(Number(s.tokensCount)):Math.round(a.reduce((m,x)=>m+(Number(x.tokens??x.tokenBalance)||0),0)),p=Math.round(a.reduce((m,x)=>m+(Number(x.costumeTokens)||0),0)),u=Math.round(o*r.brlRateIdr),h=Math.round(l*r.minecoinRateIdr),g=Math.round(c*r.tokenRateIdr);return{activeAccountsCount:a.length,totalBrl:o,brlIdr:u,totalMinecoins:l,minecoinsIdr:h,totalTokens:c,tokensIdr:g,totalCostumeTokens:p,totalValueIdr:u+h+g,rates:r}}function Mt(t=[]){let e=(Array.isArray(t)?t:[]).filter((r)=>r?.status==="SUCCESS"&&et(r).id==="ERA2").sort((r,s)=>(Y(s.createdAt)||0)-(Y(r.createdAt)||0)),n=e.reduce((r,s)=>r+Math.max(0,Number(s.tokenCost)||0),0),i=Math.ceil(n/20),a=e.map((r)=>{let s=Math.max(0,Number(r.tokenCost)||0),o=Math.round(s*5950);return{id:`win-${r.id}`,occurredAt:r.createdAt,type:"HIVE_SALE",description:`${r.itemName||"Hive Gift"} (${s} tok · COGS Rp ${o.toLocaleString("id-ID")})`,orderId:r.id,recipient:r.gamertag||null,accountName:r.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(r.totalNominal)||0)),cashOut:o,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:s}});if(i>0)a.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${i} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${i} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:i*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:i*2740,minecoinsOut:i*2635,tokensIn:i*20,tokensOut:0});return a}function Bt(t,e=[],n="all",i={}){let a=typeof i==="number"?{nowMs:i,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:i?.nowMs??Date.now(),brazilEraOnly:Boolean(i?.brazilEraOnly),ledgerEntries:Array.isArray(i?.ledgerEntries)?i.ledgerEntries:[]},{nowMs:r,brazilEraOnly:s,ledgerEntries:o}=a,l=(Array.isArray(e)?e:[]).filter((A)=>A?.status==="SUCCESS");if(l.length===0)return t;let c=t&&typeof t==="object"?t:{},p=o.length>0?he(o,c.weightedRates):Je(c.weightedRates),u=o.length>0||!J(c.weightedRates)?p.tokenRateIdr:null,h=Hn(l,u),g=Array.isArray(c.categories)?c.categories.find((A)=>A.code==="HIVE"):null,m=Number(g?.salesCount)||0;if(!s&&m>l.length&&Number(c.performance?.capitalCost)>0)return{...c,weightedRates:p,eraBreakdown:h,brazilEraOnly:s,eraReconciled:!0};let b=s?l.filter((A)=>et(A).id==="ERA3"):l,w=qn(b,n,r),E=0,z=0,ae=0,ge=new Map;for(let A of w){let B=ee(A,u);E+=B.revenueIdr,z+=B.cogsIdr,ae+=1;let oe=Y(A.createdAt);if(!Number.isFinite(oe))continue;let re=ue(oe),X=n==="day"?`${re.hour}:00`:n==="week"||n==="month"?re.ymd.slice(5):re.ym,Le=ge.get(X)||{label:X,revenue:0,netProfit:0,sales:0};Le.revenue+=B.revenueIdr,Le.netProfit+=B.profitIdr,Le.sales+=1,ge.set(X,Le)}let $e=(Array.isArray(c.categories)?c.categories:[]).find((A)=>A.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},Ue=Number($e.grossRevenue)||0,gt=Number($e.capitalCost)||0,xt=Number($e.salesCount)||0,Ge=Number(c.performance?.opCost??c.opExpenses?.totalIdr)||0,je=n==="all",Re=E+(je?Ue:0),vt=z+(je?gt:0),Ke=ae+(je?xt:0),ht=Re-vt,bt=ht-Ge,$n=Ke>0?Math.round(Re/Ke):0,It=new Map;for(let A of Array.isArray(c.monthlyMatrix)?c.monthlyMatrix:[])if(A?.month)It.set(A.month,Number(A.opCost)||0);let Ye=new Map;for(let A of b){let B=Y(A.createdAt);if(!Number.isFinite(B))continue;let oe=ue(B).ym,re=ee(A,u),X=Ye.get(oe)||{month:oe,grossRevenue:0,capitalCost:0,opCost:It.get(oe)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};X.grossRevenue+=re.revenueIdr,X.capitalCost+=re.cogsIdr,X.grossProfit+=re.profitIdr,X.sales+=1,Ye.set(oe,X)}let Rn=Array.from(Ye.values()).sort((A,B)=>B.month.localeCompare(A.month)).map((A)=>{let B=A.grossProfit-A.opCost;return{...A,netProfit:B,marginPercent:U(B,A.grossRevenue)}}),Et=Array.from(ge.values()).sort((A,B)=>A.label.localeCompare(B.label)),ke=s?h.activeTotal:h.allTime,{grossRevenue:ze,capitalCost:Ot,grossProfit:wt}=ke,xe=ze+Ue,zn=Ot+gt,kt=ke.salesCount+xt,At=xe-zn,Ln=Number(c.opExpenses?.totalIdr??Ge)||0,Pn=At-Ln,_n=[{code:"HIVE",label:"Hive Gifting",salesCount:ke.salesCount,grossRevenue:ze,capitalCost:Ot,grossProfit:wt,marginPercent:U(wt,ze),revenueSharePercent:U(ze,xe)},{...$e,revenueSharePercent:U(Ue,xe)}],j=c.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},Nt=j.tokensIdr>0&&!J(c.weightedRates)?j.tokensIdr:Math.round((Number(j.tokensCount)||0)*p.tokenRateIdr),Ct=j.minecoinsIdr>0&&!J(c.weightedRates)?j.minecoinsIdr:Math.round((Number(j.minecoinsCount)||0)*p.minecoinRateIdr),St=j.brlIdr>0&&!J(c.weightedRates)?j.brlIdr:Math.round((Number(j.brlCount)||0)*p.brlRateIdr),Tt={...j,tokensIdr:Nt,minecoinsIdr:Ct,brlIdr:St,totalIdr:Nt+Ct+St},$t=Number(c.bankBalance)||0,We=$t+Tt.totalIdr;return{...c,weightedRates:p,assetValuation:Tt,netWorth:We,performance:{range:n,label:Fn(n,r,s),grossRevenue:Re,capitalCost:vt,opCost:Ge,grossProfit:ht,netProfit:bt,marginPercent:U(bt,Re),salesCount:Ke,aov:$n},chartBuckets:Et.length>0?Et:c.chartBuckets||[],monthlyMatrix:Rn,categories:_n,ratios:{...c.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:kt>0?Math.round(xe/kt):0,grossMargin:U(At,xe),netMargin:U(Pn,xe),cashLiquidityRatio:We>0?U($t,We):c.ratios?.cashLiquidityRatio||0},eraBreakdown:h,brazilEraOnly:s,eraReconciled:!0}}var tt=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var ot=new Set(["HIVE_SALE","REFUND_REVERSAL"]),qt=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],st=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],Ft=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],Un={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},pe=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],rt=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function Gn(t={},e={},n=""){let i=[],a=String(n||"").trim();for(let r of rt){let s=e[r.key];if(s===""||s===null||s===void 0)continue;let o=Math.round(Number(t?.[r.key])||0),l=Math.max(0,Math.round(Number(s)||0)),c=l-o;if(c===0)continue;i.push({type:"BANK_ADJUSTMENT",description:a?`${a} (${r.label})`:`Balance Sync: ${r.label} -> ${v(l)}`,accountName:null,paymentChannel:r.key,cashIn:c>0?c:0,cashOut:c<0?Math.abs(c):0})}return i}function jn(t,e="QRIS",n="BANK",i=""){let a=Math.round(Number(t)||0);if(a<=0)throw Error("Transfer amount must be greater than Rp 0");let r=String(e||"QRIS").toUpperCase(),s=String(n||"BANK").toUpperCase();if(r===s)throw Error("Source and destination channels must be different");let o=(c)=>rt.find((p)=>p.key===c)?.label||c,l=String(i||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${l} Out (${o(r)} -> ${o(s)})`,accountName:null,paymentChannel:r,cashIn:0,cashOut:a},{type:"BANK_ADJUSTMENT",description:`${l} In (${o(r)} -> ${o(s)})`,accountName:null,paymentChannel:s,cashIn:a,cashOut:0}]}var Kn=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],Yn=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],Wn={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function N(t){let e=Math.round(Number(t)||0);return e>0?e:0}function He(t){let e=Number(t)||0;return e>0?Math.round(e*100)/100:0}function nt(t,e){if(!t)return"-";return`${t>0?"+":"-"}${e(Math.abs(t))}`}function be(t){if(!t)return"COIN_SALE";if(qt.some((e)=>e.id===t))return t;return Un[String(t).toLowerCase()]||"COIN_SALE"}function at(t){let e=be(t);return e==="FX_DEPOSIT"||e==="PRIVE"||e==="BANK_ADJUST"?"BANK":"QRIS"}function Dt(t,e){let n=be(t);if(n==="OP_COST"||n==="PRIVE"||n==="BANK_ADJUST")return"__NONE__";return e||"__NONE__"}function qe(t=[],e=[],n="filter"){let i=new Map;for(let s of[...t,...e]){let o=String(s?.gamertag||"").trim();if(!o||i.has(o.toLowerCase()))continue;i.set(o.toLowerCase(),{gamertag:o,status:String(s?.status||"ACTIVE").toUpperCase()})}let a=Array.from(i.values()).sort((s,o)=>{let l=s.status==="RETIRED"||s.status==="BANNED"?1:0,c=o.status==="RETIRED"||o.status==="BANNED"?1:0;if(l!==c)return l-c;return s.gamertag.localeCompare(o.gamertag)}),r=n==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let s of a){let o=s.status==="RETIRED"||s.status==="BANNED";r.push({value:s.gamertag,label:n==="filter"?`Account: ${s.gamertag}${o?` (${s.status})`:""}`:`${s.gamertag}${o?` (${s.status})`:""}`})}return r}function Ut(t){let e=String(t||"").trim();if(!e)return;let n=e;if(/^\d{4}-\d{2}-\d{2}$/.test(e))n=`${e}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(e))n=e.replace(/\s+/,"T");let i=new Date(n);if(Number.isNaN(i.getTime()))throw Error("Invalid date/time selected");return i.toISOString()}function lt(t){let e=String(t||"").trim();if(!e||e==="__NONE__"||e==="ALL"||e==="-")return null;return e}function Qn(t,e={}){let n=be(t),i=Ut(e.backdate),a=lt(e.accountName),r=e.paymentChannel?String(e.paymentChannel).toUpperCase():null,s=i?{occurredAt:i}:{};switch(n){case"COIN_SALE":{let o=String(e.itemName||"").trim()||"Minecoins",l=String(e.buyer||"").trim()||null,c=String(e.recipient||"").trim()||l,p=N(e.cashIn),u=N(e.cashOut),h=N(e.minecoinsIn),g=N(e.minecoinsOut),m=N(e.capitalCostIdr),x=String(e.description||"").trim()||`${o}${l?` -> ${l}`:""}`;return{...s,type:"COIN_SALE",description:x,buyer:l,recipient:c,itemName:o,accountName:a,paymentChannel:r||"QRIS",cashIn:p,cashOut:u,minecoinsIn:h,minecoinsOut:g,...u===0&&m>0?{capitalCostIdr:m}:{}}}case"FX_DEPOSIT":{let o=He(e.fxIn),l=N(e.cashOut),c=String(e.description||"").trim()||`DEPOSIT BRL (R$ ${o})`;return{...s,type:"FX_DEPOSIT",description:c,accountName:a,paymentChannel:r||"BANK",fxCurrency:"BRL",fxIn:o,cashOut:l}}case"MINECOIN_BUY":{let o=N(e.minecoinsIn),l=He(e.fxOut),c=N(e.cashOut),p=String(e.description||"").trim()||`Buy ${I(o)} Minecoins`;return{...s,type:"MINECOIN_BUY",description:p,accountName:a,minecoinsIn:o,cashOut:c,fxCurrency:l>0?"BRL":null,fxOut:l}}case"TOKEN_CONVERT":{let o=N(e.tokensIn),l=N(e.minecoinsOut),c=String(e.description||"").trim()||`${o} gift tokens`;return{...s,type:"TOKEN_CONVERT",description:c,accountName:a,tokensIn:o,minecoinsOut:l}}case"GIVEAWAY":{let o=N(e.tokensOut),l=N(e.cashOut),c=N(e.capitalCostIdr),p=String(e.recipient||"").trim()||null,u=String(e.description||"").trim()||"Giveaway / Promo";return{...s,type:"GIVEAWAY",description:u,accountName:a,recipient:p,tokensOut:o,cashOut:l,...c>0?{capitalCostIdr:c}:{}}}case"OP_COST":{let o=N(e.cashOut),l=N(e.minecoinsOut),c=String(e.description||"").trim()||"OP Cost";return{...s,type:"OP_COST",description:c,accountName:a,paymentChannel:r,cashOut:o,minecoinsOut:l}}case"PRIVE":{let o=N(e.cashOut),l=String(e.description||"").trim()||"Prive Withdrawal";return{...s,type:"PRIVE",description:l,accountName:a,paymentChannel:r||"BANK",cashOut:o}}case"BANK_ADJUST":{let o=e.adjustKind||"CASHBACK_INTEREST",l=N(e.amount),c=o==="BANK_OUT",p=o==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":o==="BANK_IN"||o==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",u=p==="CAPITAL_INJECTION"?"Capital Injection":p==="BANK_ADJUSTMENT"?c?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...s,type:p,description:String(e.description||"").trim()||u,accountName:a,paymentChannel:r||"BANK",cashIn:c?0:l,cashOut:c?l:0}}case"TOKEN_WRITE_OFF":{let o=N(e.tokensOut),l=N(e.capitalCostIdr),c=String(e.description||"").trim()||"Token Write-Off";return{...s,type:"TOKEN_WRITE_OFF",description:c,accountName:a,tokensOut:o,...l>0?{capitalCostIdr:l}:{}}}}}function it(t,e){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${t.map((n)=>`<button type="button" data-${e}="${d(n.id)}" class="btn btn-sm btn-secondary btn-pill mono">${d(n.label)}</button>`).join("")}
      </div>
    `}function Xn(t){let e=be(t.mode),n=qe(t.accounts||[],t.wallets||[],"picker"),i=t.accountName||n.find((o)=>o.value!=="__NONE__")?.value||"__NONE__",a=t.paymentChannel||at(e),r=Number(t.rates?.tokenRateIdr)||G.tokenRateIdr,s="";if(e==="COIN_SALE")s=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${it(st,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${d(t.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${d(t.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${d(t.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${d(t.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${d(t.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${d(t.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${d(t.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${O({id:"ql-channel",options:pe,value:a,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${O({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(e==="FX_DEPOSIT")s=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${d(t.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${d(t.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${d(t.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${O({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${O({id:"ql-channel",options:pe,value:a,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(e==="MINECOIN_BUY")s=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${it(st,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${d(t.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${d(t.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${d(t.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${d(t.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${O({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
          </div>
        `;else if(e==="TOKEN_CONVERT")s=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${it(Ft,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${d(t.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${d(t.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${d(t.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${O({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
          </div>
        `;else if(e==="GIVEAWAY")s=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${d(t.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${d(t.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${d(t.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${d(t.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${O({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${d(I(Math.round(r)))} / tok).
          </div>
        `;else if(e==="OP_COST")s=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${d(t.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${d(t.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${d(t.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${O({id:"ql-channel",options:pe,value:a,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${O({id:"ql-account",options:n,value:t.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(e==="PRIVE")s=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${d(t.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${d(t.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${O({id:"ql-channel",options:pe,value:a,action:"ql-set-channel"})}
          </div>
        `;else if(e==="BANK_ADJUST"){let o=t.adjustKind||"CASHBACK_INTEREST";s=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${H({options:Kn,value:o,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${d(t.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${d(t.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${O({id:"ql-channel",options:pe,value:a,action:"ql-set-channel"})}
          </div>
        `}else if(e==="TOKEN_WRITE_OFF")s=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${d(t.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${d(t.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${O({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${d(t.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${qt.map((o)=>`<button type="button" data-ql-mode="${d(o.id)}" class="btn btn-sm btn-pill ${e===o.id?"btn-primary":"btn-secondary"}">${d(o.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${s}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${d(t.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function Zn(t,e,n){let i=(a,r)=>{let s=t.querySelector(a);if(s)s.value=String(r)};if(e==="COIN_SALE")if(i("#ql-item",n.itemName),i("#ql-cash-out",n.idrCost),n.fxOut>0)i("#ql-mc-in",0),i("#ql-mc-out",n.minecoins);else i("#ql-mc-in",n.minecoins),i("#ql-mc-out",n.minecoins),i("#ql-cap-cost","");else if(e==="MINECOIN_BUY")i("#ql-mc-in",n.minecoins),i("#ql-cash-out",n.idrCost),i("#ql-fx-out",n.fxOut),i("#ql-desc",n.fxOut>0?`Buy ${I(n.minecoins)} Minecoins (BRL)`:`Buy ${I(n.minecoins)} Minecoins`)}function Jn(t,e){let n=(i,a)=>{let r=t.querySelector(i);if(r)r.value=String(a)};n("#ql-tok-in",e.tokens),n("#ql-mc-out",e.minecoinsOut),n("#ql-desc",e.description)}function Ie(t,e="COIN_SALE"){let{state:n}=t,i=be(e),r=qe(n.accounts||[],n.financeSummary?.accountWallets||[],"picker").find((l)=>l.value!=="__NONE__")?.value||"__NONE__",s={mode:i,accounts:n.accounts||[],wallets:n.financeSummary?.accountWallets||[],accountName:Dt(i,r),paymentChannel:at(i),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:n.ledgerRates||n.financeSummary?.weightedRates||null},o=()=>{let l=Xn(s);q(l,(c)=>{let p=_(c,(g,m)=>{if(g==="ql-set-account")s.accountName=m;if(g==="ql-set-channel")s.paymentChannel=m});K(c,"ql-adjust-kind",(g)=>{s.adjustKind=g;let m=c.querySelector("#ql-desc");if(m){let x={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};m.value=x[g]||m.value}}),c.querySelector("#ql-set-now")?.addEventListener("click",()=>{let g=ce(new Date().toISOString()),m=c.querySelector("#ql-backdate");if(m)m.value=g;s.backdate=g}),c.querySelectorAll("[data-ql-mode]").forEach((g)=>{g.addEventListener("click",()=>{s.mode=be(g.getAttribute("data-ql-mode")),s.backdate=c.querySelector("#ql-backdate")?.value||"",s.paymentChannel=at(s.mode),s.accountName=Dt(s.mode,r),o()})}),c.querySelectorAll("[data-mc-preset]").forEach((g)=>{g.addEventListener("click",()=>{let m=st.find((x)=>x.id===g.getAttribute("data-mc-preset"));if(!m)return;if(Zn(c,s.mode,m),s.mode==="COIN_SALE"&&m.fxOut>0){let x=Number(s.rates?.minecoinRateIdr)||G.minecoinRateIdr,b=c.querySelector("#ql-cap-cost");if(b)b.value=String(Math.round(m.minecoins*x))}f(`Applied ${m.label}`,"info")})}),c.querySelectorAll("[data-tok-preset]").forEach((g)=>{g.addEventListener("click",()=>{let m=Ft.find((x)=>x.id===g.getAttribute("data-tok-preset"));if(!m)return;Jn(c,m),f(`Applied ${m.label}`,"info")})});let u=c.querySelector("#ql-form"),h=c.querySelector("#ql-submit");return u?.addEventListener("submit",async(g)=>{g.preventDefault();let m=(b)=>c.querySelector(b)?.value??"",x;try{x=Qn(s.mode,{accountName:s.accountName,paymentChannel:s.paymentChannel,adjustKind:s.adjustKind,backdate:m("#ql-backdate"),buyer:m("#ql-buyer"),itemName:m("#ql-item"),description:m("#ql-desc"),recipient:m("#ql-recipient"),cashIn:m("#ql-cash-in"),cashOut:m("#ql-cash-out"),fxIn:m("#ql-fx-in"),fxOut:m("#ql-fx-out"),minecoinsIn:m("#ql-mc-in"),minecoinsOut:m("#ql-mc-out"),tokensIn:m("#ql-tok-in"),tokensOut:m("#ql-tok-out"),capitalCostIdr:m("#ql-cap-cost"),amount:m("#ql-amount")})}catch(b){f(b?.message||"Invalid input","error");return}if(x.type==="GIVEAWAY"&&x.tokensOut<=0&&x.cashOut<=0){f("Enter tokens out or cash out for giveaway","error");return}if(x.type==="OP_COST"&&x.cashOut<=0&&x.minecoinsOut<=0){f("Enter cash out or minecoins out for OP cost","error");return}h.disabled=!0;try{let b=await k("/api/admin/ledger",x);C();let w=b?.entry?.orderId||b?.entry?.type||"Entry";if(f(`Saved ${w}`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(b){f(b?.message||"Failed saving ledger entry","error"),h.disabled=!1}}),p})};o()}var ei=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],ti=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],ni=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function De(t){let e=String(t??"").trim();if(!e||e==="__NONE__")return null;return e}function ii(t={}){let e=String(t.description??"").trim();if(!e)throw Error("Description is required");let n=Ut(t.occurredAt),i=String(t.type??"").trim().toUpperCase(),a=String(t.paymentChannel??"").trim().toUpperCase(),r=String(t.fxCurrency??"").trim().toUpperCase();return{...n?{occurredAt:n}:{},...i?{type:i}:{},description:e,orderId:De(t.orderId),accountName:lt(t.accountName),paymentChannel:!a||a==="__NONE__"?null:a,cashIn:N(t.cashIn),cashOut:N(t.cashOut),fxCurrency:!r||r==="__NONE__"?null:r,fxIn:He(t.fxIn),fxOut:He(t.fxOut),minecoinsIn:N(t.minecoinsIn),minecoinsOut:N(t.minecoinsOut),tokensIn:N(t.tokensIn),tokensOut:N(t.tokensOut),capitalCostIdr:N(t.capitalCostIdr),buyer:De(t.buyer),recipient:De(t.recipient),itemName:De(t.itemName)}}function si(t={}){let e=qe(t.accounts||[],t.wallets||[],"picker"),n=lt(t.accountName);if(n&&!e.some((l)=>l.value===n))e.push({value:n,label:n});let i=n||"__NONE__",a=t.paymentChannel?String(t.paymentChannel).toUpperCase():"__NONE__",r=t.fxCurrency?String(t.fxCurrency).toUpperCase():"__NONE__",s=t.occurredAtLocal!==void 0?t.occurredAtLocal:ce(t.occurredAt),o=ot.has(t.type)&&Boolean(t.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${d(t.orderId||t.id||"")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${o?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`:""}

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${O({id:"el-type",options:ei,value:t.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${d(s)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${d(t.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${d(t.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${d(t.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${O({id:"el-fx-currency",options:ni,value:r,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${d(t.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${d(t.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${d(t.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${d(t.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${d(t.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${d(t.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${d(t.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${O({id:"el-account",options:e,value:i,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${O({id:"el-channel",options:ti,value:a,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${d(t.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${d(t.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${d(t.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${d(t.recipient??"")}" />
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
    `}function Gt(t,e,n){let i=ot.has(e.type)&&Boolean(e.orderId);V({title:i?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:i?`Removes "${e.description}" (${P(e.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${e.description}" (${P(e.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await le(`/api/admin/ledger/${encodeURIComponent(e.id)}`),f("Ledger entry deleted","info"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0});else if(typeof n==="function")await n()}})}function ai(t,e,{onDeletedOrSaved:n}={}){if(!e)return;let{state:i}=t,a={...e,accounts:i.accounts||[],wallets:i.financeSummary?.accountWallets||[],type:e.type||"OP_COST",accountName:e.accountName||"__NONE__",paymentChannel:e.paymentChannel||"__NONE__",fxCurrency:e.fxCurrency||"__NONE__",occurredAtLocal:ce(e.occurredAt)},r=si(a);q(r,(s)=>{let o=_(s,(p,u)=>{if(p==="el-set-type")a.type=u;if(p==="el-set-account")a.accountName=u;if(p==="el-set-channel")a.paymentChannel=u;if(p==="el-set-fx-currency")a.fxCurrency=u});s.querySelector("#el-set-now")?.addEventListener("click",()=>{let p=ce(new Date().toISOString()),u=s.querySelector("#el-occurred-at");if(u)u.value=p;a.occurredAtLocal=p}),s.querySelector("#el-delete")?.addEventListener("click",()=>{C(),Gt(t,e,n)});let l=s.querySelector("#el-form"),c=s.querySelector("#el-submit");return l?.addEventListener("submit",async(p)=>{p.preventDefault();let u=(g)=>s.querySelector(g)?.value??"",h;try{h=ii({occurredAt:u("#el-occurred-at"),type:a.type,description:u("#el-desc"),orderId:u("#el-order-id"),accountName:a.accountName,paymentChannel:a.paymentChannel,cashIn:u("#el-cash-in"),cashOut:u("#el-cash-out"),fxCurrency:a.fxCurrency,fxIn:u("#el-fx-in"),fxOut:u("#el-fx-out"),minecoinsIn:u("#el-mc-in"),minecoinsOut:u("#el-mc-out"),tokensIn:u("#el-tok-in"),tokensOut:u("#el-tok-out"),capitalCostIdr:u("#el-cap-cost"),buyer:u("#el-buyer"),recipient:u("#el-recipient"),itemName:u("#el-item")})}catch(g){f(g?.message||"Invalid input","error");return}if(c)c.disabled=!0;try{if(await Z(`/api/admin/ledger/${encodeURIComponent(e.id)}`,h),C(),f("Ledger entry updated","success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0});else if(typeof n==="function")await n()}catch(g){if(f(g?.message||"Failed updating ledger entry","error"),c)c.disabled=!1}}),o})}function oi({tab:t="sync",channels:e={},fromChannel:n="QRIS",toChannel:i="BANK"}={}){let a={BANK:Math.round(Number(e?.BANK)||0),QRIS:Math.round(Number(e?.QRIS)||0)},r=a.BANK+a.QRIS,s=t==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${O({id:"bs-from",options:pe,value:n,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${O({id:"bs-to",options:pe,value:i,action:"bs-set-to"})}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${a[n]>0?a[n]:""}" placeholder="e.g. 250000" required />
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
                  ${rt.map((o)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${d(o.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${v(a[o.key])} &middot; ${d(o.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${d(o.key)}"
                            data-bs-channel="${d(o.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${a[o.key]}"
                            aria-label="${d(o.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${v(r)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${v(r)}</strong></span>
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
          <button type="button" data-bs-tab="sync" class="btn btn-sm btn-pill ${t==="sync"?"btn-primary":"btn-secondary"}">Sync Real Balances</button>
          <button type="button" data-bs-tab="transfer" class="btn btn-sm btn-pill ${t==="transfer"?"btn-primary":"btn-secondary"}">Settle GoPay &rarr; m-Banking</button>
        </div>
        ${s}
      </div>
    `}function ct(t,e="sync"){let n=t.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},i={tab:e==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},a=()=>{let r=oi({tab:i.tab,channels:n,fromChannel:i.fromChannel,toChannel:i.toChannel});q(r,(s)=>{let o=_(s,(u,h)=>{if(u==="bs-set-from")i.fromChannel=h;if(u==="bs-set-to")i.toChannel=h});s.querySelectorAll("[data-bs-tab]").forEach((u)=>{u.addEventListener("click",()=>{i.tab=u.getAttribute("data-bs-tab")||"sync",a()})}),s.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{C(),Ie(t,"BANK_ADJUST")});let l=()=>{let u=0;s.querySelectorAll("[data-bs-channel]").forEach((g)=>{u+=Math.max(0,Math.round(Number(g.value)||0))});let h=s.querySelector("#bs-new-total");if(h)h.textContent=v(u)};return s.querySelectorAll("[data-bs-channel]").forEach((u)=>{u.addEventListener("input",l)}),s.querySelector("#bs-sync-form")?.addEventListener("submit",async(u)=>{u.preventDefault();let h={};s.querySelectorAll("[data-bs-channel]").forEach((b)=>{h[b.getAttribute("data-bs-channel")]=b.value});let g=s.querySelector("#bs-sync-note")?.value||"",m=Gn(n,h,g);if(m.length===0){f("All balances already match","info"),C();return}let x=s.querySelector("#bs-sync-submit");if(x)x.disabled=!0;try{for(let b of m)await k("/api/admin/ledger",b);if(C(),f(`Synced ${m.length} channel balance(s)`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(b){if(f(b?.message||"Failed syncing balances","error"),x)x.disabled=!1}}),s.querySelector("#bs-transfer-form")?.addEventListener("submit",async(u)=>{u.preventDefault();let h=s.querySelector("#bs-transfer-amount")?.value,g=s.querySelector("#bs-transfer-note")?.value||"",m;try{m=jn(h,i.fromChannel,i.toChannel,g)}catch(b){f(b?.message||"Invalid transfer input","error");return}let x=s.querySelector("#bs-transfer-submit");if(x)x.disabled=!0;try{for(let b of m)await k("/api/admin/ledger",b);if(C(),f(`Recorded ${v(Number(h))} transfer`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(b){if(f(b?.message||"Failed recording transfer","error"),x)x.disabled=!1}}),o})};a()}async function dt(t,e={}){let{state:n}=t,i=new URLSearchParams;if(n.ledgerAccountFilter&&n.ledgerAccountFilter!=="ALL")i.set("account",n.ledgerAccountFilter);if(n.ledgerTypeFilter&&n.ledgerTypeFilter!=="ALL")i.set("type",n.ledgerTypeFilter);if(i.set("showTryHistory",n.ledgerShowTryHistory?"true":"false"),n.ledgerSearch&&n.ledgerSearch.trim())i.set("search",n.ledgerSearch.trim());i.set("page",String(n.ledgerPage||1)),i.set("limit","25");let a=await T(`/api/admin/ledger?${i.toString()}`,e);if(n.ledgerEntries=Array.isArray(a.entries)?a.entries:[],n.ledgerPagination=a.pagination||{page:1,limit:25,total:0,totalPages:1},a.rates)n.ledgerRates=a.rates;return a}function ri(t,{readOnly:e=!1}={}){if(!t||t.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return t.map((n)=>{let i=(Number(n.cashIn)||0)-(Number(n.cashOut)||0),a=Math.round(((Number(n.fxIn)||0)-(Number(n.fxOut)||0))*100)/100,r=(Number(n.minecoinsIn)||0)-(Number(n.minecoinsOut)||0),s=(Number(n.tokensIn)||0)-(Number(n.tokensOut)||0),o=n.fxCurrency==="TRY"&&a!==0,l=n.fxCurrency==="BRL"&&a!==0,c=Wn[n.type]||{label:n.type,cls:"badge-muted"},p=!e&&ot.has(n.type)&&Boolean(n.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${c.cls}">${d(c.label)}</span>
                    ${p?'<span class="badge badge-muted">Auto</span>':""}
                    ${n.orderId?`<strong class="mono" style="font-size:12px;">${d(n.orderId)}</strong>`:""}
                    ${o?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${l?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${d(n.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${d(P(n.occurredAt))}
                    ${n.recipient?` &middot; &rarr; ${d(n.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${i>0?"var(--success)":i<0?"var(--danger)":"var(--text-muted)"};">
                  ${d(nt(i,v))}
                </td>
                <td class="num-right mono" style="color:${l?"var(--success)":"var(--text-muted)"};">
                  ${a===0?"-":`${a>0?"+":"-"}${d(I(Math.abs(a)))} ${d(n.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${r>0?"var(--accent-text)":r<0?"var(--warning)":"var(--text-muted)"};">
                  ${d(nt(r,I))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${s>0?"var(--success)":s<0?"var(--danger)":"var(--text-muted)"};">
                  ${d(nt(s,I))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${d(n.accountName||"-")}</div>
                  ${n.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${d(n.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${e?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${d(n.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${d(n.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function Ht(t,e){let n=(e.ledgerSearch||"").trim().toLowerCase(),i=e.ledgerTypeFilter||"ALL",a=i==="ALL"?null:new Set(i.split(",")),r=t.filter((u)=>{if(a&&!a.has(u.type))return!1;if(n){if(![u.description,u.orderId,u.accountName,u.recipient,u.type].filter(Boolean).join(" ").toLowerCase().includes(n))return!1}return!0}),s=25,o=r.length,l=Math.max(1,Math.ceil(o/25)),c=Math.min(l,Math.max(1,Number(e.ledgerPage)||1)),p=(c-1)*25;return{entries:r.slice(p,p+25),pagination:{page:c,limit:25,total:o,totalPages:l}}}function jt(t){let{state:e}=t,n=qe(e.accounts||[],e.financeSummary?.accountWallets||[],"filter"),i=e.ledgerRates||e.financeSummary?.weightedRates,a=e.ledgerEntries||[],r=he(a,i),s=Be(e.financeSummary,e.accounts,a),o=e.ledgerMethodTab||"BRAZIL",l=Mt(e.orders||[]),c=[{value:"BRAZIL",label:`Brazil Method (Live · ${I(e.ledgerPagination?.total??a.length)})`},{value:"WINDOWS",label:`Windows Bundle (${I(l.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${I(tt.length)})`}],p=a,u=e.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},h=o==="WINDOWS"||o==="TURKEY";if(o==="WINDOWS"){let g=Ht(l,e);p=g.entries,u=g.pagination}else if(o==="TURKEY"){let g=Ht(tt,e);p=g.entries,u=g.pagination}return`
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
              ${S.refresh}<span>${e.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${S.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${I(s.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${v(s.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${d(Number(s.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${v(s.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${I(s.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${v(s.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${I(s.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${v(s.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${I(s.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${r?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${v(r.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${d(Number(r.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${d(Number(r.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${H({options:c,value:o,action:"ledger-method-tab"})}
          </div>

          ${o==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:o==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${O({id:"ledger-account",options:n,value:e.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${L({id:"switch-try-history",checked:Boolean(e.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${H({options:Yn,value:e.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${d(e.ledgerSearch||"")}"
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
                ${ri(p,{readOnly:h})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${u.page} of ${u.totalPages} &middot; ${I(u.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${u.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${u.page>=u.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function Kt(t,e){let n=t.querySelector("#ledger-view-root");if(!n)return()=>{};let i=null,a=async()=>{let o=typeof document<"u"?document.activeElement:null,l=o?.id==="ledger-search-input",c=l?o.selectionStart:null,p=l?o.selectionEnd:null;e.state.ledgerLoading=!0;try{await dt(e)}catch(u){f(u?.message||"Failed loading ledger","error")}finally{if(e.state.ledgerLoading=!1,e.render(),l){let u=t.querySelector("#ledger-search-input");if(u){if(u.focus(),c!==null&&p!==null)u.setSelectionRange(c,p)}}}},r=_(n,(o,l)=>{if(o==="set-ledger-account")e.state.ledgerAccountFilter=l,e.state.ledgerPage=1,a()});return n.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{Ie(e,"COIN_SALE")}),n.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{ct(e,"sync")}),n.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{V({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let o of Vt)await k("/api/admin/ledger",o);if(f("Logged Dec 12 Brazil batch (5 entries)","success"),typeof e.refreshDashboardData==="function")await e.refreshDashboardData({quiet:!0});else await a()}})}),n.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{a()}),n.querySelector("#switch-try-history")?.addEventListener("click",()=>{e.state.ledgerShowTryHistory=!e.state.ledgerShowTryHistory,e.state.ledgerPage=1,a()}),K(n,"ledger-method-tab",(o)=>{e.state.ledgerMethodTab=o||"BRAZIL",e.state.ledgerPage=1,e.render()}),K(n,"ledger-type",(o)=>{if(e.state.ledgerTypeFilter=o,e.state.ledgerPage=1,(e.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")a();else e.render()}),n.querySelector("#ledger-search-input")?.addEventListener("input",(o)=>{if(e.state.ledgerSearch=o.target.value,e.state.ledgerPage=1,(e.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let l=o.target.selectionStart,c=o.target.selectionEnd;e.render();let p=t.querySelector("#ledger-search-input");if(p){if(p.focus(),l!==null&&c!==null)p.setSelectionRange(l,c)}return}clearTimeout(i),i=setTimeout(()=>{a()},280)}),n.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((e.state.ledgerPage||1)>1)if(e.state.ledgerPage-=1,(e.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")a();else e.render()}),n.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((e.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let l=e.state.ledgerPagination?.totalPages||1;if((e.state.ledgerPage||1)<l)e.state.ledgerPage=(e.state.ledgerPage||1)+1,a()}else e.state.ledgerPage=(e.state.ledgerPage||1)+1,e.render()}),n.querySelectorAll("[data-ledger-edit]").forEach((o)=>{o.addEventListener("click",()=>{let l=o.getAttribute("data-ledger-edit"),c=(e.state.ledgerEntries||[]).find((p)=>p.id===l);if(!c)return;ai(e,c,{onDeletedOrSaved:a})})}),n.querySelectorAll("[data-ledger-del]").forEach((o)=>{o.addEventListener("click",()=>{let l=o.getAttribute("data-ledger-del"),c=(e.state.ledgerEntries||[]).find((p)=>p.id===l);if(!c)return;Gt(e,c,a)})}),()=>{clearTimeout(i),r()}}function fe(t){return Bt(t?.financeSummary||null,t?.orders||[],t?.financeRange||"all",{brazilEraOnly:Boolean(t?.brazilEraOnly),ledgerEntries:t?.ledgerEntries||[]})}var li=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],ci=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],di=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function ui(t="all"){return{range:t,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function Yt(t){if(t>=1e6)return`${(t/1e6).toFixed(1)}M`;if(t>=1000)return`${Math.round(t/1000)}k`;return String(Math.round(t))}function pi(t,e){if(!t||t.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(e!==null&&e!==void 0&&t[e])return{...t[e],idx:e};let n=0;for(let i=1;i<t.length;i++)if((t[i].revenue||0)>=(t[n].revenue||0))n=i;return{...t[n],idx:n}}function Wt(t){let e=Number(t.revenue)||0,n=Number(t.netProfit)||0,i=e>0?Math.round(n/e*100):0;return`
      <span><strong>${d(t.label)}</strong> &middot; ${I(t.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${v(e)}</strong> &middot;
        <span style="color:${n>=0?"var(--success)":"var(--danger)"};">Net <strong>${v(n)}</strong> (${i}%)</span>
      </span>
    `}function fi(t,e){let n=Array.isArray(t)&&t.length>0?t:[{label:"-",revenue:0,netProfit:0,sales:0}],i=Math.max(1e5,...n.map((m)=>Math.max(0,Number(m.revenue)||0))),a=n.length>14?30:48,r=Math.max(520,62+n.length*a),s=198,o=48,l=30,c=152,p=(r-48-12)/n.length,u=Math.max(6,Math.min(15,Math.floor(p*0.34))),h=Math.max(24,Math.floor(p*0.92)),g=pi(n,e);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${r} 198" style="width:100%;min-width:${Math.min(r,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${r-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${r-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${r-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${d(Yt(i))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${d(Yt(i/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${n.map((m,x)=>{let b=48+p*x+p/2,w=Math.max(0,Number(m.revenue)||0),E=Number(m.netProfit)||0,z=w>0?Math.max(6,Math.round(w/i*152)):3,ae=E>0?Math.max(6,Math.round(E/i*152)):3,ge=g.idx===x&&e!==null&&e!==void 0,yt=E<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${x}" style="cursor:pointer;">
                        <rect data-chart-bg="${x}" x="${b-h/2}" y="10" width="${h}" height="162" rx="8" fill="${ge?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${b-u-1.5}" y="${166-z}" width="${u}" height="${z}" rx="3" fill="var(--accent)" opacity="${w>0?0.92:0.24}"/>
                        <rect x="${b+1.5}" y="${166-ae}" width="${u}" height="${ae}" rx="3" fill="${yt}" opacity="${E!==0?0.92:0.24}"/>
                        <text x="${b}" y="190" text-anchor="middle" fill="${ge?"var(--accent-text)":"var(--text-muted)"}" font-size="${n.length>20?"9.5":"11"}" font-weight="700">${d(m.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${Wt(g)}
        </div>
      </div>
    `}async function Ee(t,e={}){let{state:n}=t,i=n.financeRange||"all",a=await T(`/api/admin/finance/summary?range=${encodeURIComponent(i)}`,e);if(a.summary){n.financeSummary=a.summary,n.ledgerRates=a.summary.weightedRates||n.ledgerRates;let r=a.summary.monthlyMatrix||[];if(r.length>0&&(!n.priveMonth||!r.some((s)=>s.month===n.priveMonth)))n.priveMonth=r[0].month}return a}async function Ne(t,e={}){let{state:n}=t,i=new URLSearchParams;if(i.set("range",n.financeRange||"all"),i.set("category",n.txCategoryFilter||"ALL"),i.set("method",n.txMethodFilter||"ALL"),n.txSearch&&n.txSearch.trim())i.set("search",n.txSearch.trim());i.set("page",String(n.txPage||1)),i.set("limit","25");let a=await T(`/api/admin/finance/transactions?${i.toString()}`,e);return n.txItems=Array.isArray(a.items)?a.items:[],n.txPagination=a.pagination||{page:1,limit:25,total:0,totalPages:1},a}function ut(t){let{state:e}=t,n=e.financeRange||"all",i=Boolean(e.brazilEraOnly),a=fe(e),r=a?.performance||ui(n),s=a?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${i?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${i?"Brazil Method Only (Dec 12+) · Show All":"All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${d(r.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${li.map((o)=>{let l=n===o.key;return`<button type="button" data-set-range="${o.key}" aria-pressed="${l?"true":"false"}" class="btn btn-sm btn-pill ${l?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${o.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${v(r.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${v(r.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${v(r.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${r.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${v(r.netProfit)} <span style="font-size:12px;">(${r.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${I(r.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${v(r.aov)})</span>
            </div>
          </div>
        </div>

        ${fi(s,e.activeChartIdx)}
      </div>
    `}function pt(t,e,n){t.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{e.state.brazilEraOnly=!e.state.brazilEraOnly,e.state.activeChartIdx=null,e.render()}),t.querySelectorAll("[data-set-range]").forEach((a)=>{a.addEventListener("click",async()=>{let r=a.getAttribute("data-set-range");if(!r||r===e.state.financeRange)return;e.state.financeRange=r,e.state.activeChartIdx=null,e.state.txPage=1,e.state.financeLoading=!0;try{let s=[Ee(e)];if(typeof n==="function")s.push(n());await Promise.all(s)}catch(s){f(s?.message||"Failed loading range data","error")}finally{e.state.financeLoading=!1,e.render()}})});let i=(a)=>{let r=fe(e.state)?.chartBuckets||[];if(!r[a])return;e.state.activeChartIdx=a;let s=t.querySelector("#chart-readout-bar");if(s)s.innerHTML=Wt({...r[a],idx:a});t.querySelectorAll("[data-chart-bg]").forEach((o)=>{let l=Number(o.getAttribute("data-chart-bg"));o.setAttribute("fill",l===a?"var(--accent-soft)":"transparent")})};t.querySelectorAll("[data-chart-idx]").forEach((a)=>{let r=Number(a.getAttribute("data-chart-idx"));a.addEventListener("click",()=>i(r)),a.addEventListener("mouseenter",()=>i(r))})}function mi(t){let e=t?.eraBreakdown?.eras||[{...F.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...F.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...F.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],n=[e[2],e[1],e[0]].filter(Boolean),i=t?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(i?.salesCount>0)&&i?`<span class="badge badge-success mono">All Time: ${I(i.salesCount)} orders &middot; ${v(i.grossRevenue)} &middot; ${i.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${n.map((r)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${r.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${r.badgeCls}">${d(r.shortLabel)}</span>
                        <span class="badge ${r.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${r.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${d(r.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${d(r.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${I(r.salesCount)} &middot; ${I(r.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${v(r.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${v(r.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${r.grossProfit>=0?"var(--success)":"var(--danger)"};">${v(r.grossProfit)} (${r.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${te.rowsCount} rows &middot; ${te.startDate} to ${te.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${v(te.closingCashIdr)}</strong> &middot;
            Prive ${v(te.priveIdr)} &middot;
            OP ${v(te.opCostIdr)} &middot;
            Cashback ${v(te.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function yi(t){let e=t?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},n=Number(t?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:n>0?`${e.roi}%`:"INFINITE",sub:n>0?`On ${v(n)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:n>0?`${e.capitalMultiplier}x`:"INFINITE",sub:n>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${e.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:v(e.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${e.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${e.netMargin}%`,sub:"After OP & promo",color:e.netMargin>=0?"var(--success)":"var(--danger)"}].map((a)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${d(a.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${a.color};margin-top:3px;">${d(a.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${d(a.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function gi(t){let e=(t?.categories||[]).filter((i)=>i.code==="HIVE"||i.code==="COIN");return`
      <div class="grid-2">
        ${(e.length>0?e:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((i)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${i.code==="HIVE"?"badge-accent":"badge-success"}">${d(i.code)}</span>
                        <strong style="font-size:14px;">${d(i.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${I(i.salesCount)} sales &middot; ${i.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${v(i.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${v(i.capitalCost)}</span>
                      <strong style="color:var(--success);">+${v(i.grossProfit)} (${i.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function xi(t){let e=t?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${v(e.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${I(e.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${v(e.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${I(e.tokenWriteOffTokens)} tok (${e.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${v(t?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!e.items||e.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${e.items.map((n)=>`
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${n.type==="OP_COST"?"badge-danger":"badge-warning"}">${n.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${d(n.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${d(P(n.occurredAt))}
                                    ${n.accountName?` &middot; ${d(n.accountName)}`:""}
                                    ${n.recipient?` &middot; &rarr; ${d(n.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${v(n.costIdr)}</strong>
                                  ${n.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${I(n.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function vi(t,e){let n=t.txItems||[],i=t.txPagination||{page:1,limit:25,total:0,totalPages:1},a=e?.weightedRates,r=a&&!J(a)?Number(a.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${H({options:ci,value:t.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${O({id:"tx-method",options:di,value:t.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${d(t.txSearch||"")}"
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
              ${n.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':n.map((s)=>{let l=s.category==="HIVE"?ee({id:s.orderId,createdAt:s.occurredAt,tokenCost:s.tokenCost,totalNominal:s.grossRevenue},r):null,c=l?l.cogsIdr:s.capitalCostIdr,p=l?l.profitIdr:s.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${d(s.orderId)}</strong>
                                        <span class="badge ${s.category==="HIVE"?"badge-accent":"badge-success"}">${d(s.category)}</span>
                                        ${l?`<span class="badge ${l.era.badgeCls}">${d(l.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${d(P(s.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${d(s.buyer)}</strong>
                                      ${s.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${d(s.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${d(s.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${s.accountName?d(s.accountName):"-"}
                                        ${s.tokenCost>0?` &middot; ${I(s.tokenCost)} tok`:""}
                                        ${s.minecoinsOut>0?` &middot; ${I(s.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${d(s.paymentChannel)}</td>
                                    <td class="num-right mono">${v(s.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${v(c)}</td>
                                    <td class="num-right mono" style="color:${p>=0?"var(--success)":"var(--danger)"};font-weight:800;">${v(p)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${i.page} of ${i.totalPages} &middot; ${I(i.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${i.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${i.page>=i.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function Qt(t){let{state:e}=t,n=fe(e);return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Finance &amp; Analytics</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">HIVE orders auto-sync by procurement method &middot; manual sales are COIN only</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${S.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${S.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${ut(t)}
        ${mi(n)}
        ${yi(n)}
        ${gi(n)}
        ${xi(n)}
        ${vi(e,n)}
      </div>
    `}function Xt(t,e){let n=t.querySelector("#finance-view-root");if(!n)return()=>{};let i=null,a=async()=>{let s=typeof document<"u"?document.activeElement:null,o=s?.id==="tx-search-input",l=o?s.selectionStart:null,c=o?s.selectionEnd:null;e.state.txLoading=!0;try{await Ne(e)}catch(p){f(p?.message||"Failed loading transactions","error")}finally{if(e.state.txLoading=!1,e.render(),o){let p=t.querySelector("#tx-search-input");if(p){if(p.focus(),l!==null&&c!==null)p.setSelectionRange(l,c)}}}};pt(n,e,()=>Ne(e));let r=_(n,(s,o)=>{if(s==="set-tx-method")e.state.txMethodFilter=o,e.state.txPage=1,a()});return K(n,"tx-category",(s)=>{e.state.txCategoryFilter=s,e.state.txPage=1,a()}),n.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await Promise.all([Ee(e),Ne(e)]),f("Finance synced","success")}catch(s){f(s?.message||"Failed syncing finance","error")}finally{e.state.financeLoading=!1,e.render()}}),n.querySelectorAll("[data-open-quicklog]").forEach((s)=>{s.addEventListener("click",()=>{Ie(e,s.getAttribute("data-open-quicklog"))})}),n.querySelector("#tx-search-input")?.addEventListener("input",(s)=>{e.state.txSearch=s.target.value,e.state.txPage=1,clearTimeout(i),i=setTimeout(()=>{a()},280)}),n.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((e.state.txPage||1)>1)e.state.txPage-=1,a()}),n.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let s=e.state.txPagination?.totalPages||1;if((e.state.txPage||1)<s)e.state.txPage=(e.state.txPage||1)+1,a()}),()=>{clearTimeout(i),r()}}var ne=50;function hi(t,e=[]){if(!t||!Array.isArray(e))return!1;return e.some((n)=>n?.type==="PRIVE"&&(n.orderId===t||String(n.description||"").includes(t)))}function Zt(t,e,n){let i=String(e||"").trim();if(!i)return n;if(!t||i.includes(t))return i;return`${i} (${t})`}var bi=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function Oe(t){if(!t)return!1;return t.status==="REFUND_REQUESTED"||Boolean(t.refundRequestedAt)&&t.status!=="REFUNDED"&&t.status!=="SUCCESS"}function en(t){if(!t)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(t.status)||Oe(t)}function Ce(t=[]){return t.filter(en).length}var Jt={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function tn(t){let e=[ve(t.status)];if(Oe(t)&&t.status!=="REFUND_REQUESTED")e.push('<span class="badge badge-danger">REFUND REQ</span>');return e.join("")}function Ii(t){let e=t.orderFilter||"ALL",n=(t.orderSearch||"").trim().toLowerCase(),i=t.orderSort||"NEEDS_FIRST";return[...t.orders.filter((r)=>{if(e==="NEEDS_ACTION"){if(!en(r))return!1}else if(e==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(r.status))return!1}else if(e==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(r.status))return!1}else if(e==="REFUND_REQUESTED"){if(!Oe(r))return!1}else if(e!=="ALL"&&r.status!==e)return!1;if(n){if(![r.id,r.gamertag,r.itemName,r.platformUserId,r.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(n))return!1}return!0})].sort((r,s)=>{let o=new Date(r.createdAt||0).getTime()||0,l=new Date(s.createdAt||0).getTime()||0;if(i==="HIGHEST")return(Number(s.totalNominal)||0)-(Number(r.totalNominal)||0)||l-o;if(i==="NEEDS_FIRST"){let c=Oe(r)&&r.status!=="REFUND_REQUESTED"?2:Jt[r.status]||9,p=Oe(s)&&s.status!=="REFUND_REQUESTED"?2:Jt[s.status]||9;return c-p||l-o}return l-o})}function Ei(t,e={}){let n=[],i=t.status,a=hi(t.id,e.ledgerEntries);if(i==="PENDING_PAYMENT")n.push(`<button type="button" data-order-act="paid" data-order-id="${d(t.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),n.push(`<button type="button" data-order-act="paid_prive" data-order-id="${d(t.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),n.push(`<button type="button" data-order-act="cancel" data-order-id="${d(t.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))n.push(`<button type="button" data-order-act="retry" data-order-id="${d(t.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),n.push(`<button type="button" data-order-act="fixtag" data-order-id="${d(t.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),n.push(`<button type="button" data-order-act="complete" data-order-id="${d(t.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((Oe(t)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(i))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(i))n.push(`<button type="button" data-order-act="refund" data-order-id="${d(t.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))n.push(`<button type="button" data-order-act="cancel" data-order-id="${d(t.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(i==="SUCCESS"){if(n.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),a)n.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(t.totalNominal)>0)n.push(`<button type="button" data-order-act="mark_prive" data-order-id="${d(t.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return n.join("")}function nn(t){let e=t?.ledgerEntries||[],n=t?.ledgerRates||t?.financeSummary?.weightedRates;if(e.length>0)return he(e,n).tokenRateIdr;if(!n||J(n))return null;return Number(n.tokenRateIdr)||null}function sn(t,e){if(!t)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let n=Boolean(e.orderActionSilent),i=ee(t,nn(e));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${d(t.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${d(t.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${i.era.badgeCls}">${d(i.era.shortLabel)}</span>
          ${tn(t)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${d(t.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${d(t.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${d(t.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${d(t.uniqueCode)})</span>
          <strong class="mono">${v(t.totalNominal)}</strong>
        </div>
        ${t.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${d(t.voucherCode)} (-${v(t.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(t.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${d(i.sourceLabel)})</span>
          <span class="mono">${v(i.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${i.profitIdr>=0?"var(--success)":"var(--danger)"};">${v(i.profitIdr)} (${i.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${d(P(t.createdAt))}</span>
        </div>
      </div>

      ${t.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${d(t.failureReason)}</div>`:""}
      ${t.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${d(P(t.refundRequestedAt))}): ${d(t.refundRequestedReason)}</div>`:""}
      ${t.refundNote||t.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${t.refundNote?`Refund Note: ${d(t.refundNote)}`:`Cancel Reason: ${d(t.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${L({id:"switch-order-silent",checked:n,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${Ei(t,e)}
      </div>
    `}function an(t){let e=Ii(t),n=Math.max(ne,Number(t.orderVisibleCount)||ne),i=e.slice(0,n),a=e.find((o)=>o.id===t.selectedOrderId)||i[0]||null;if(a&&t.selectedOrderId!==a.id)t.selectedOrderId=a.id;if(e.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let r=nn(t),s=Math.max(0,e.length-i.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${I(i.length)} of ${I(e.length)} matching orders</span>
            <span class="mono">Total loaded: ${I((t.orders||[]).length)}</span>
          </div>
          ${i.map((o)=>{let l=a&&a.id===o.id,c=ee(o,r);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${l?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${d(o.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${d(o.id)}</strong>
                            ${tn(o)}
                            <span class="badge ${c.era.badgeCls}">${d(c.era.shortLabel)}</span>
                            <span class="badge badge-muted">${d(o.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${d(o.itemName)} &rarr; <span style="color:var(--accent-text);">${d(o.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${d(P(o.createdAt))} &middot; ${d(o.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${v(o.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(o.tokenCost||0)} tok &middot; COGS ${v(c.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${c.profitIdr>=0?"var(--success)":"var(--danger)"};">${c.profitIdr>=0?"+":""}${v(c.profitIdr)} (${c.marginPercent}%)</div>
                        </div>
                      </div>
                      ${o.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${d(o.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${d(o.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${s>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,s)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${I(e.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${sn(a,t)}
        </div>
      </div>
    `}function Oi(t){let e=String(t?.orderId||t?.id||"").trim(),n=e.startsWith("HIVE-");return{id:e,platform:n?"manual_excel":"whatsapp",platformUserId:t.buyer||"-",gamertag:t.recipient||t.buyer||"-",itemName:t.itemName||"Hive Gift",tokenCost:Number(t.tokenCost)||0,uniqueCode:0,totalNominal:Number(t.grossRevenue)||0,capitalCostIdr:Number(t.capitalCostIdr)||0,fulfilledAccountGamertag:t.accountName||null,status:"SUCCESS",createdAt:t.occurredAt}}async function W(t,e={}){let[n,i]=await Promise.all([T("/api/orders?limit=50",e),T("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",e).catch(()=>null)]),a=[],r=new Set;for(let s of Array.isArray(n?.orders)?n.orders:[]){if(!s?.id||r.has(s.id))continue;r.add(s.id),a.push(s)}if(i&&Array.isArray(i.items)){let s=[...i.items],o=Math.min(20,Math.max(1,Number(i.pagination?.totalPages)||1));if(o>1){let l=[];for(let p=2;p<=o;p+=1)l.push(T(`/api/admin/finance/transactions?range=all&category=HIVE&page=${p}&limit=200`,e).catch(()=>null));let c=await Promise.all(l);for(let p of c)if(Array.isArray(p?.items))s.push(...p.items)}for(let l of s){let c=String(l?.orderId||l?.id||"").trim();if(!c||r.has(c))continue;r.add(c),a.push(Oi(l))}}return t.state.orders=a,t.state.orders}function on(t){let{state:e}=t,n=Ce(e.orders),i=[{value:"ALL",label:`All (${e.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${n})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],a=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${S.refresh}<span>${e.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${H({options:i,value:e.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${d(e.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${O({id:"order-sort",options:a,value:e.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${an(e)}
        </div>
      </div>
    `}function wi(t,e){let n=Boolean(e.state.orderActionSilent),i=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${d(t.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${d(t.itemName)}</strong> &middot; Current: <strong class="mono">${d(t.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${d(t.gamertag)}"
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
          ${L({id:"switch-fixtag-silent",checked:n,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;q(i,(a)=>{let r=a.querySelector("#edit-gamertag-input");r?.focus(),r?.select();let s=a.querySelector("#switch-fixtag-silent");s?.addEventListener("click",()=>{n=!n,s.setAttribute("aria-checked",n?"true":"false")});let o=a.querySelector("#edit-gamertag-form"),l=a.querySelector("#btn-save-gamertag");o?.addEventListener("submit",async(c)=>{c.preventDefault();let p=(r?.value||"").trim();if(!bi.test(p)){f("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}l.disabled=!0;try{await k(`/api/orders/${encodeURIComponent(t.id)}/update-gamertag`,{gamertag:p,silent:n}),C(),f(`Updated gamertag for ${t.id} to ${p}`,"success"),await W(e),e.render()}catch(u){f(u?.message||"Failed updating gamertag","error"),l.disabled=!1}})})}function ki(t,e){let n=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${sn(t,e.state)}
      </div>
    `;q(n,(i)=>{i.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(a)=>{e.state.orderActionSilent=!e.state.orderActionSilent,a.currentTarget.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false")}),i.querySelectorAll("[data-order-act]").forEach((a)=>{a.addEventListener("click",()=>{let r=a.getAttribute("data-order-act"),s=a.getAttribute("data-order-id");C(),rn(s,r,e)})})})}async function rn(t,e,n){let i=n.state.orders.find((r)=>r.id===t);if(!i)return;let a=Boolean(n.state.orderActionSilent);if(e==="fixtag"){wi(i,n);return}if(e==="retry"){try{await k(`/api/orders/${encodeURIComponent(i.id)}/retry`,{silent:a}),f(`Order ${i.id} re-enqueued for gifting`,"success"),await W(n),n.render()}catch(r){f(r?.message||"Retry failed","error")}return}if(e==="paid"){V({title:`Mark ${i.id} Paid?`,message:`This records manual payment for ${i.itemName} (${v(i.totalNominal)}) and queues gifting to ${i.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:r})=>{if(await k(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:r}),f(`Order ${i.id} marked paid`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await W(n),n.render()}});return}if(e==="paid_prive"){V({title:`Mark ${i.id} Paid as Prive?`,message:`Marks ${i.id} (${v(i.totalNominal)}) as paid & queues gifting to ${i.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${i.id})`,showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:r,silent:s})=>{await k(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:s});let o=Math.max(0,Math.round(Number(i.totalNominal)||0));if(o>0)await k("/api/admin/ledger",{type:"PRIVE",description:Zt(i.id,r,`Prive (Skipped Payment · ${i.id})`),accountName:null,paymentChannel:"QRIS",cashOut:o});if(f(`Order ${i.id} marked paid as Prive (bank unchanged)`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await W(n),n.render()}});return}if(e==="mark_prive"){V({title:`Mark ${i.id} as Prive?`,message:`Logs a Prive offset of ${v(i.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${i.id} · skipped payment)`,onConfirm:async({note:r})=>{let s=Math.max(0,Math.round(Number(i.totalNominal)||0));if(s>0)await k("/api/admin/ledger",{type:"PRIVE",description:Zt(i.id,r,`Prive (Order ${i.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:s});if(f(`Logged ${i.id} as Prive`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else n.render()}});return}if(e==="complete"){V({title:`Complete ${i.id} Manually?`,message:`Marks ${i.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:r})=>{await k(`/api/orders/${encodeURIComponent(i.id)}/manual-complete`,{silent:r}),f(`Order ${i.id} marked SUCCESS`,"success"),await W(n),n.render()}});return}if(e==="refund"){V({title:`Mark ${i.id} Refunded?`,message:`Marks ${i.id} (${v(i.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:r,silent:s})=>{await k(`/api/orders/${encodeURIComponent(i.id)}/refund`,{note:r||void 0,silent:s}),f(`Order ${i.id} marked REFUNDED`,"info"),await W(n),n.render()}});return}if(e==="cancel")V({title:`Cancel ${i.id}?`,message:`Cancels order ${i.id} (${i.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:r,silent:s})=>{await k(`/api/orders/${encodeURIComponent(i.id)}/cancel`,{reason:r||"Cancelled by admin",force:!0,silent:s}),f(`Order ${i.id} cancelled`,"info"),await W(n),n.render()}})}function ln(t,e){let n=t.querySelector("#orders-view-root");if(!n)return()=>{};let i=n.querySelector("#orders-results"),a=()=>{if(i)i.innerHTML=an(e.state)},r=_(n,(c,p)=>{if(c==="set-order-sort")e.state.orderSort=p,e.state.orderVisibleCount=ne,a()});n.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{e.state.ordersLoading=!0,e.render();try{await W(e),f("Orders synced","success")}catch(c){f(c?.message||"Failed loading orders","error")}finally{e.state.ordersLoading=!1,e.render()}}),n.querySelectorAll("[data-pill-action='order-filter']").forEach((c)=>{c.addEventListener("click",()=>{e.state.orderFilter=c.getAttribute("data-pill-val"),e.state.orderVisibleCount=ne,e.render()})}),n.querySelector("#order-search-input")?.addEventListener("input",(c)=>{e.state.orderSearch=c.target.value,e.state.orderVisibleCount=ne,a()});let l=(c)=>{let p=c.target.closest("[data-orders-more]");if(p){let x=p.getAttribute("data-orders-more");if(x==="ALL")e.state.orderVisibleCount=Math.max(ne,(e.state.orders||[]).length);else{let b=Math.max(ne,Number(e.state.orderVisibleCount)||ne);e.state.orderVisibleCount=b+(Number(x)||50)}a();return}let u=c.target.closest("[data-inspect-order]");if(u){let x=u.getAttribute("data-inspect-order");e.state.selectedOrderId=x;let b=e.state.orders.find((w)=>w.id===x);if(b)ki(b,e);return}let h=c.target.closest("[data-order-act]");if(h){let x=h.getAttribute("data-order-act"),b=h.getAttribute("data-order-id");rn(b,x,e);return}let g=c.target.closest("[data-zw-switch='toggle-order-silent']");if(g){e.state.orderActionSilent=!e.state.orderActionSilent,g.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false");return}let m=c.target.closest("[data-select-order]");if(m&&!c.target.closest("button"))e.state.selectedOrderId=m.getAttribute("data-select-order"),a()};return i?.addEventListener("click",l),()=>{r(),i?.removeEventListener("click",l)}}var Fe=G;function ie(t){return Number(t||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Ai(t=[]){let e=(Array.isArray(t)?t:[]).slice(-12).map((o)=>Math.max(0,Number(o.revenue)||0));if(e.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let n=Math.max(1,...e),i=e.map((o,l)=>{let c=8+l/(e.length-1)*244,p=52-o/n*40;return{x:Math.round(c*10)/10,y:Math.round(p*10)/10}}),a=i.map((o,l)=>`${l===0?"M":"L"}${o.x},${o.y}`).join(" "),r=`${a} L252,58 L8,58 Z`,s=i[i.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${r}" fill="url(#zwSparkArea)"/>
        <path d="${a}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${s.x}" cy="${s.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function cn(t,e,n,i){let a=Math.max(1,Math.min(500,Math.round(Number(t)||5))),r=Math.max(1000,Math.round(Number(n)||Me.baseTokenPriceIdr)),s=i===""||i===null||i===void 0?Me.discountPercent:Number(i),o=Number.isFinite(s)?Math.max(0,Math.min(90,Math.round(s*10)/10)):Me.discountPercent,l=Math.round(r*(1-o/100)),c=Number(e)||Fe.tokenRateIdr,p=a*r,u=a*l,h=Math.round(u*0.9),g=Math.round(a*c),m=u-g,x=u>0?Math.round(m/u*100):0;return{cleanQty:a,cleanBasePrice:r,cleanDiscount:o,unitSellPrice:l,effectiveRate:c,baseTotal:p,finalPrice:u,specialPrice:h,capitalCost:g,estProfit:m,estMargin:x}}function dn(t){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${v(t.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${v(t.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${t.cleanDiscount}%)</span><strong>${v(t.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${v(t.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${d(ie(t.effectiveRate))}/tok)</span><span>${v(t.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${t.estProfit>=0?"var(--success)":"var(--danger)"};">${v(t.estProfit)} (${t.estMargin}%)</strong></div>
    `}function un(t,e){let n=(t||[]).find((s)=>s.month===e)||(t||[])[0]||{month:"No Data",netProfit:0},i=Number(n.netProfit)||0,a=i>0?Math.round(i*0.7):0,r=i-a;return{month:n.month,net:i,prive70:a,retained30:r}}function pn(t){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${v(t.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${v(t.retained30)}</div>
      </div>
    `}function Ni(t,e){let n=e?.accountWallets||(t.accounts||[]).filter((s)=>s.status!=="RETIRED"&&s.status!=="BANNED").map((s)=>({id:s.id,gamertag:s.gamertag,status:s.status,brl:0,tryHist:0,minecoins:0,tokens:s.tokenBalance||0,costumeTokens:s.costumeTokens||0})),i=e?.weightedRates||Fe,a=e?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:n.reduce((s,o)=>s+(Number(o.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},r=Be(e,t.accounts,t.ledgerEntries);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
            <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${I(r.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
          </div>
          <span class="badge badge-accent mono">Total Stock: ${v(r.totalValueIdr)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${d(ie(r.totalBrl))}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${v(r.brlIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">${I(r.totalMinecoins)} MC</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${v(r.minecoinsIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--accent-text);margin-top:2px;">${I(r.totalTokens)} tok</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${v(r.tokensIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${I(r.totalCostumeTokens)} costume</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${I(r.activeAccountsCount)} active accounts</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${n.length===0?'<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':n.map((s)=>`
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${d(s.gamertag)}</strong>
                                    ${ve(s.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${s.costumeTokens>0?`${I(s.costumeTokens)} costume &middot; `:""}TRY Hist: ${I(s.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${d(ie(s.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${I(s.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${I(s.tokens)}</div>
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
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${I(a.minecoinsCount)} &times; Rp ${d(ie(i.minecoinRateIdr))})</span></span>
              <strong class="mono">${v(a.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${I(a.tokensCount)} &times; Rp ${d(ie(i.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${v(a.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${d(ie(a.brlCount))} &times; Rp ${d(ie(i.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${v(a.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${i.tryRateIdr!==null&&i.tryRateIdr!==void 0?`Rp ${d(ie(i.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${v(a.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function Ci(t,e){let n=e?.monthlyMatrix||[],i=e?.weightedRates?.tokenRateIdr||Fe.tokenRateIdr,a=cn(t.calcTokenQty,i,t.calcBaseTokenPrice,t.calcDiscountPercent),r=un(n,t.priveMonth),s=n.length>0?n.map((o)=>({value:o.month,label:`${o.month} · Net ${v(o.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                ${n.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>':n.map((o)=>`
                                    <tr>
                                      <td style="font-family:var(--font-sans);font-weight:700;">${d(o.month)} (${I(o.sales)})</td>
                                      <td class="num-right">${v(o.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${v(o.opCost)}</td>
                                      <td class="num-right" style="color:${o.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${v(o.netProfit)}</td>
                                      <td class="num-right"><strong>${o.marginPercent}%</strong></td>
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
              <span id="calc-rate-badge" class="badge badge-accent mono">${v(a.unitSellPrice)} / tok (-${a.cleanDiscount}%)</span>
            </div>
            <div class="grid-2" style="gap:8px;margin-bottom:10px;">
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Hive Base (Rp / 160 MC)</span>
                <input id="calc-base-price" type="number" min="1000" step="500" value="${a.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Store Discount (%)</span>
                <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${a.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
              </label>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Decrease token quantity">-</button>
              <input id="calc-token-qty" type="number" min="1" max="500" value="${a.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
              <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Increase token quantity">+</button>
            </div>
            <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
              ${dn(a)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${O({id:"prive-month",options:s,value:r.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${pn(r)}
            </div>
          </div>
        </div>
      </div>
    `}function fn(t){let{state:e}=t,n=fe(e),i=Ce(e.orders||[]),a=n?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},r=[{name:"BANK",tag:"m-Banking",amount:a.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:a.QRIS||0,color:"var(--success)"},{name:"Capital Injected",tag:"Equity",amount:n?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:n?.totalWithdrawn||0,color:"var(--warning)"}],s=Boolean(n)&&Math.round(Number(n.bankBalance)||0)===0;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${i>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${S.bell}
                       <span>${i} order(s) need attention (Failed, Refund Req, or Pending)</span>
                     </div>
                     <button type="button" data-nav="orders" class="btn btn-sm btn-primary btn-pill">Open Orders</button>
                   </div>`:""}

        <!-- HERO VAULT CARD -->
        <div class="surface hero-vault-glow" style="padding:20px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
            <div style="display:flex;flex-wrap:wrap;gap:22px;align-items:flex-end;">
              <div>
                <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Bank / Cash Balance</div>
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${v(n?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${v(n?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${v(n?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${Ai(n?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${v(n?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${r.map((o)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${d(o.name)}</span>
                          <span>${d(o.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${o.color};margin-top:3px;">${v(o.amount)}</div>
                      </div>
                    `).join("")}
          </div>

          ${s?`<div class="recessed" style="padding:10px 12px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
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
                ${S.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${ut(t)}
        ${Ni(e,n)}
        ${Ci(e,n)}
      </div>
    `}function mn(t,e){let n=t.querySelector("#home-view-root");if(!n)return()=>{};pt(n,e);let i=_(n,(l,c)=>{if(l==="set-prive-month"){e.state.priveMonth=c;let p=un(fe(e.state)?.monthlyMatrix||[],c),u=n.querySelector("#prive-calc-results");if(u)u.innerHTML=pn(p)}});n.querySelectorAll("[data-open-quicklog]").forEach((l)=>{l.addEventListener("click",()=>{Ie(e,l.getAttribute("data-open-quicklog"))})}),n.querySelectorAll("[data-open-balance-sync]").forEach((l)=>{l.addEventListener("click",()=>{ct(e,l.getAttribute("data-open-balance-sync")||"sync")})}),n.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await Ee(e),f("Vault summary synced","success")}catch(l){f(l?.message||"Failed syncing vault summary","error")}finally{e.state.financeLoading=!1,e.render()}});let a=(l,c,p)=>{let u=fe(e.state)?.weightedRates?.tokenRateIdr||Fe.tokenRateIdr,h=cn(l??e.state.calcTokenQty,u,c??e.state.calcBaseTokenPrice,p??e.state.calcDiscountPercent);e.state.calcTokenQty=h.cleanQty,e.state.calcBaseTokenPrice=h.cleanBasePrice,e.state.calcDiscountPercent=h.cleanDiscount;let g=n.querySelector("#calc-token-qty");if(g&&Number(g.value)!==h.cleanQty)g.value=String(h.cleanQty);let m=n.querySelector("#calc-rate-badge");if(m)m.textContent=`${v(h.unitSellPrice)} / tok (-${h.cleanDiscount}%)`;let x=n.querySelector("#price-calc-results");if(x)x.innerHTML=dn(h)};n.querySelectorAll("[data-qty-step]").forEach((l)=>{l.addEventListener("click",()=>{let c=Number(l.getAttribute("data-qty-step"))||0;a((Number(e.state.calcTokenQty)||5)+c)})});let r=n.querySelector("#calc-token-qty");return r?.addEventListener("input",(l)=>{let c=Number(l.target.value);if(!Number.isFinite(c)||c<1)return;a(c)}),r?.addEventListener("blur",()=>{a(e.state.calcTokenQty)}),n.querySelector("#calc-base-price")?.addEventListener("input",(l)=>{let c=Number(l.target.value);if(!Number.isFinite(c)||c<1000)return;a(e.state.calcTokenQty,c,e.state.calcDiscountPercent)}),n.querySelector("#calc-discount-pct")?.addEventListener("input",(l)=>{let c=Number(l.target.value);if(!Number.isFinite(c)||c<0||c>90)return;a(e.state.calcTokenQty,e.state.calcBaseTokenPrice,c)}),()=>{i()}}var Si=5242880,Ti=new Set(["image/jpeg","image/png","image/webp"]),ft="https://zwush.store",yn=[{value:"ITEM",label:"Item Glow"},{value:"FEATURED",label:"Featured"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],$i=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function bn(t){return String(t||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function we(t={},e=ft){let n=String(e||ft).trim().replace(/\/+$/,"")||ft,i=String(t?.targetMode||"ITEM").toUpperCase(),a=new URLSearchParams;if(i==="ITEM"){let o=String(t?.itemName||"").trim();if(o)a.set("item",o)}else if(i==="FEATURED")a.set("featured","1");else if(i==="BANNER"){let o=String(t?.bannerId||"1").trim()||"1";a.set("banner",o)}else if(i==="CATEGORY"){let o=String(t?.category||"").trim(),l=String(t?.searchQuery||"").trim(),c=String(t?.sort||"").trim();if(o&&o!=="all")a.set("category",o);if(l)a.set("q",l);if(c)a.set("sort",c)}let r=bn(t?.voucherCode);if(r)a.set("voucher",r);if(t?.openCheckout&&(i==="ITEM"||i==="FEATURED"))a.set("checkout","1");let s=a.toString();return s?`${n}/?${s}`:`${n}/`}function In(t={}){let e=Array.isArray(t.catalogItems)?t.catalogItems:[],n=Array.isArray(t.banners)?t.banners:[],i=n.find((a)=>a?.enabled)||n[0]||null;return{targetMode:"ITEM",itemName:e[0]?.name||"",itemSearch:"",bannerId:i?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function Q(t){let e=In(t);if(!t.linkGen||typeof t.linkGen!=="object")t.linkGen=e;let n=t.linkGen;if(!n.itemName&&!n._itemEdited&&e.itemName)n.itemName=e.itemName;if(!n.bannerId&&e.bannerId)n.bannerId=e.bannerId;return n}async function gn(t,e="Copied to clipboard"){try{await navigator.clipboard.writeText(t),f(e,"success")}catch{f("Copy failed; select URL manually","warning")}}function Ri(t){let e="=".repeat((4-t.length%4)%4),n=(t+e).replace(/-/g,"+").replace(/_/g,"/"),i=window.atob(n),a=new Uint8Array(i.length);for(let r=0;r<i.length;++r)a[r]=i.charCodeAt(r);return a}function xn(t){if(!t)return"";let e=new Uint8Array(t),n="";for(let i=0;i<e.byteLength;i++)n+=String.fromCharCode(e[i]);return window.btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function En(t){return new Promise((e,n)=>{if(!t){n(Error("No file selected"));return}if(!Ti.has(t.type)){n(Error("Image must be JPEG, PNG, or WebP"));return}if(t.size>Si){n(Error("Image exceeds 5 MB limit"));return}let i=new FileReader;i.onload=()=>{let a=String(i.result||""),r=a.indexOf(","),s=r>=0?a.slice(r+1):a;e({imageBase64:s,imageMimetype:t.type,previewUrl:a})},i.onerror=()=>n(Error("Failed reading image file")),i.readAsDataURL(t)})}function zi(){if(typeof navigator>"u")return"Admin Browser";let t=navigator.userAgent||"";if(/Android/i.test(t))return"Android PWA";if(/iPhone|iPad/i.test(t))return"iOS Device";if(/Linux/i.test(t))return"Linux Desktop";if(/Windows/i.test(t))return"Windows Desktop";if(/Mac/i.test(t))return"Mac Desktop";return"Admin Browser"}async function Li(){if(typeof window>"u"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let t=await navigator.serviceWorker.getRegistration();if(!t)return null;let e=await t.pushManager.getSubscription();return e?e.endpoint:null}catch{return null}}async function R(t){let[e,n,i,a,r,s,o,l,c,p]=await Promise.allSettled([T("/api/accounts?includeArchived=true"),T("/api/admin/maintenance"),T("/api/vouchers/status"),T("/api/vouchers"),T("/api/banners/admin"),T("/api/featured"),T("/api/catalog"),T("/api/admin/push/vapid-public-key"),T("/api/admin/push/subscriptions"),Li()]),{state:u}=t;if(e.status==="fulfilled")u.accounts=Array.isArray(e.value.accounts)?e.value.accounts:[],u.accountsSummary={totalTokens:Number(e.value.totalTokens)||0,totalCostumeTokens:Number(e.value.totalCostumeTokens)||0,archivedCount:Number(e.value.archivedCount)||0};if(n.status==="fulfilled")u.maintenance=n.value.maintenance||{active:!1,reason:null};if(i.status==="fulfilled")u.globalDiscount=Number(i.value.discountPercent)||0;if(a.status==="fulfilled")u.vouchers=Array.isArray(a.value.vouchers)?a.value.vouchers:[];if(r.status==="fulfilled")u.banners=Array.isArray(r.value.banners)?r.value.banners:[];if(s.status==="fulfilled")u.featured=s.value.featured||null;if(o.status==="fulfilled")u.catalogItems=Array.isArray(o.value.items)?o.value.items:[];if(l.status==="fulfilled")u.vapid={publicKey:l.value.publicKey||"",configured:Boolean(l.value.configured)};if(c.status==="fulfilled")u.pushSubscriptions=Array.isArray(c.value.subscriptions)?c.value.subscriptions:[];if(p.status==="fulfilled")u.localPushEndpoint=p.value}function Pi(t){let e=Boolean(t.showArchivedAccounts),n=t.accounts.filter((r)=>e?!0:r.status!=="RETIRED"&&r.status!=="BANNED"),i=t.accountsSummary?.totalTokens??0,a=t.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${I(i)} tok</strong>
              &middot; ${a} archived
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-accounts" class="btn btn-sm btn-secondary" ${t.accountsRefreshing?"disabled":""}>
              ${t.accountsRefreshing?"Syncing...":"Refresh All"}
            </button>
            <button type="button" id="btn-add-account" class="btn btn-sm btn-primary">+ Add MS Account</button>
          </div>
        </div>

        <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Show Archived (Retired / Banned)</span>
          ${L({id:"switch-show-archived",checked:e,label:"Show Archived Accounts"})}
        </div>

        ${n.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.map((r)=>{let s=r.status==="RETIRED"||r.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${s?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${d(r.gamertag)}</strong>
                                      ${ve(r.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${d(_e(r.lastSyncedAt))}
                                      ${r.costumeTokens>0?` &middot; ${I(r.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${r.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${d(r.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${I(r.tokenBalance)} tok</strong>
                                </div>
                                ${!s?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${d(r.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${d(r.id)}" class="btn btn-sm btn-secondary">${r.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${d(r.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${d(r.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${d(P(r.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function _i(t){let e=t.maintenance||{active:!1,reason:null},i=[0,5,10,15,20,25,30].map((a)=>({value:String(a),label:`${a}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${e.active?`Active (${d(e.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${L({id:"switch-maintenance",checked:Boolean(e.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${d(e.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${e.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${d(P(e.nextScheduledSyncAt))} (${d(e.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(t.globalDiscount)||0}%</strong>
          </div>
          ${H({options:i,value:String(t.globalDiscount||0),action:"set-discount"})}
          <form id="form-custom-discount" style="display:flex;gap:8px;align-items:center;">
            <input id="input-custom-discount" type="number" min="0" max="90" value="${Number(t.globalDiscount)||0}" class="field-input mono" style="max-width:120px;" />
            <button type="submit" class="btn btn-sm btn-secondary">Apply % (0–90)</button>
          </form>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" id="btn-sync-catalog" class="btn btn-secondary" style="flex:1;">Sync Hive Catalog</button>
          <button type="button" id="btn-sync-marketplace" class="btn btn-secondary" style="flex:1;">Sync Marketplace Images</button>
        </div>
      </div>
    `}function Vi(t){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${t.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${t.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${t.vouchers.map((e)=>{let n=e.discountType==="PERCENT"?`${e.discountValue}%`:v(e.discountValue),i=e.maxUses?`${e.usedCount}/${e.maxUses}`:`${e.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${d(e.code)}</strong>
                                      <span class="badge badge-accent mono">${d(n)}</span>
                                      <span class="badge ${e.active?"badge-success":"badge-muted"}">${e.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${d(i)}
                                      ${e.expiresAt?` &middot; Expires ${d(P(e.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${L({checked:Boolean(e.active),label:`Toggle voucher ${e.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${d(e.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${d(we({targetMode:"VOUCHER_ONLY",voucherCode:e.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${d(e.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${d(e.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function Mi(t){let e=t.featured||{};return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Banners &amp; Featured Bundle</h3>
            <div style="font-size:12px;color:var(--text-muted);">${t.banners.length} promo banner(s)</div>
          </div>
          <button type="button" id="btn-new-banner" class="btn btn-sm btn-primary">+ New Banner</button>
        </div>

        <!-- Featured Bundle Box -->
        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong style="font-size:13px;">Featured Promo Bundle</strong>
                ${e.configured?`<span class="badge ${e.available&&e.enabled?"badge-success":"badge-warning"}">${e.enabled?e.available?"LIVE":d(e.unavailableReason||"UNAVAILABLE"):"DISABLED"}</span>`:'<span class="badge badge-muted">NOT SET</span>'}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                ${e.itemName?`${d(e.itemName)} — ${d(e.customMessage||"")}`:"Configure a featured item & promo banner for storefront/bot."}
              </div>
            </div>
            ${e.configured?L({id:"switch-featured-enabled",checked:Boolean(e.enabled),label:"Toggle Featured Bundle"}):""}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            ${e.hasImage?`<img src="/api/featured/image?v=${encodeURIComponent(e.updatedAt||"")}" alt="Featured bundle" style="width:96px;height:52px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image uploaded</span>'}
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" data-copy-store-url="${d(we({targetMode:"FEATURED"}))}" class="btn btn-sm btn-secondary">Copy Link</button>
              <button type="button" id="btn-edit-featured" class="btn btn-sm btn-secondary">Configure Featured</button>
            </div>
          </div>
        </div>

        <!-- Banners List -->
        ${t.banners.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No carousel banners configured yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${t.banners.map((n)=>`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${n.resolvedImageUrl?`<img src="${d(n.resolvedImageUrl)}" alt="${d(n.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${d(n.title)}</strong>
                                      ${n.badge?`<span class="badge badge-accent">${d(n.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${d(n.actionType)}${n.actionValue?`: ${d(n.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${L({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${d(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${d(we({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${d(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${d(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Bi(t){let e=Q(t),n=yn.some((E)=>E.value===e.targetMode)?e.targetMode:"ITEM",i=Array.isArray(t.catalogItems)?t.catalogItems:[],a=Array.isArray(t.banners)?t.banners:[],r=Array.isArray(t.vouchers)?t.vouchers:[],s=t.featured||{},o=String(e.itemSearch||"").trim().toLowerCase(),l=o?i.filter((E)=>String(E?.name||"").toLowerCase().includes(o)):i,c=l.length>0?l.slice(0,60).map((E)=>({value:E.name,label:`${E.name} (${E.tokenCost} tok)`})):[{value:"",label:i.length===0?"Catalog not loaded yet":"No matching catalog items"}],p=[{value:"1",label:"First Active Banner (1)"},...a.map((E)=>({value:E.id,label:`#${E.sortOrder} · ${E.title}${E.enabled?"":" (DISABLED)"}`}))],u=new Set;for(let E of i){let z=String(E?.categoryId||E?.category||"").trim().toLowerCase();if(z)u.add(z)}let h=[{value:"",label:"All Categories"},...Array.from(u).sort().map((E)=>({value:E,label:E.charAt(0).toUpperCase()+E.slice(1)}))],g=[...r].sort((E,z)=>Number(Boolean(z?.active))-Number(Boolean(E?.active))),m=[{value:"",label:"No voucher"},...g.map((E)=>{let z=E.discountType==="PERCENT"?`${E.discountValue}%`:v(E.discountValue);return{value:E.code,label:`${E.code} (${z})${E.active?"":" · INACTIVE"}`}})],x=bn(e.voucherCode);if(x&&!m.some((E)=>E.value===x))m.push({value:x,label:`${x} (Custom)`});let b=we(e),w="";if(n==="ITEM")w=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${d(e.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${O({id:"lg-item-select",options:c,value:e.itemName||c[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${d(e.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(n==="FEATURED")w=`
          <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
            Redirects visitors to your active <strong>Featured Bundle</strong>
            ${s.configured&&s.itemName?` (<span class="mono">${d(s.itemName)}</span>)`:""}
            and glows it in the catalog (falls back to promo banner / top popular item if Featured is disabled).
          </div>
        `;else if(n==="BANNER")w=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${O({id:"lg-banner-select",options:p,value:e.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(n==="CATEGORY")w=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${O({id:"lg-category-select",options:h,value:e.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${d(e.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${O({id:"lg-sort-select",options:$i,value:e.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else w=`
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
          ${H({options:yn,value:n,action:"lg-mode"})}
        </div>

        ${w}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${O({id:"lg-voucher-select",options:m,value:x,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${d(e.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${n==="ITEM"||n==="FEATURED"?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${L({id:"lg-switch-checkout",checked:Boolean(e.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${d(b)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${d(b)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function Di(t){let e=de(),n=t.vapid||{configured:!1,publicKey:""},i=typeof window<"u"&&"serviceWorker"in navigator&&"PushManager"in window,a=Boolean(t.localPushEndpoint);return`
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
            ${L({id:"switch-store-theme",checked:e==="light",label:"Light Theme"})}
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
                ${!n.configured?"Server VAPID keys not configured":!i?"Browser PushManager unavailable":a?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${L({id:"switch-push-device",checked:a,label:"Toggle Push Alerts on This Device",disabled:!n.configured||!i||Boolean(t.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${t.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':t.pushSubscriptions.map((r)=>{let s=t.localPushEndpoint&&r.endpoint===t.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${d(r.deviceLabel)}</strong>
                                      ${s?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${d(r.lastUsedAt?_e(r.lastUsedAt):_e(r.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${d(r.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!n.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}function On(t){let{state:e}=t;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">GiftAccounts, maintenance, discounts, vouchers, banners, PIN &amp; Web Push</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${S.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="grid-2">
          ${Pi(e)}
          ${_i(e)}
        </div>

        <div class="grid-2">
          ${Vi(e)}
          ${Mi(e)}
        </div>

        ${Bi(e)}

        ${Di(e)}
      </div>
    `}function Hi(t){q(`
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
        `,async(e)=>{let n=e.querySelector("#ms-login-status");try{let i=await k("/api/accounts/login",{});if(!e.isConnected)return;let a=i.fullUrl||i.verificationUri||"https://www.microsoft.com/link",r=typeof i.loginBrowserUrl==="string"&&i.loginBrowserUrl?i.loginBrowserUrl:"";n.innerHTML=`
                  ${r?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${d(r)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${d(i.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${d(a)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${r?"btn-secondary":"btn-primary"}">${r?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,e.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(r),f("Proxied login link copied","success")}catch{f("Copy failed; open link directly","warning")}}),e.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.userCode||""),f("Device code copied","success")}catch{f("Copy failed; select code manually","warning")}}),e.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await R(t),t.render(),C(),f("Accounts refreshed","success")})}catch(i){if(!e.isConnected)return;n.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${d(i?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function vn(t,e){let n=Boolean(t),i=t?.discountType||"PERCENT",a=t?Boolean(t.active):!0,r=ce(t?.expiresAt),s=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${n?`Edit Voucher ${d(t.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${d(t?.code||"")}" ${n?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${H({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:i,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${d(t?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${t?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${d(r)}" />
        </label>

        ${n?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${L({id:"v-active-switch",checked:a,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${n?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;q(s,(o)=>{let l=o.querySelector("#v-val-label");K(o,"v-type",(c)=>{if(i=c,l)l.textContent=i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),o.querySelector("#v-active-switch")?.addEventListener("click",(c)=>{a=!a,c.currentTarget.setAttribute("aria-checked",a?"true":"false")}),o.querySelector("#voucher-modal-form")?.addEventListener("submit",async(c)=>{c.preventDefault();let p=o.querySelector("#v-code").value.trim().toUpperCase(),u=Number(o.querySelector("#v-val").value),h=o.querySelector("#v-max").value.trim(),g=o.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(p)){f("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(i==="PERCENT"&&(u<1||u>90)){f("Percentage discount must be 1–90%","error");return}if(i==="FLAT"&&u<1000){f("Flat discount must be at least Rp 1.000","error");return}let m={discountType:i,discountValue:u,maxUses:h?Number(h):null,expiresAt:g?new Date(g).toISOString():null},x=o.querySelector("#v-submit");x.disabled=!0;try{if(n)await Z(`/api/vouchers/${encodeURIComponent(p)}`,{...m,active:a}),f(`Updated voucher ${p}`,"success");else await k("/api/vouchers",{code:p,...m}),f(`Created voucher ${p}`,"success");C(),await R(e),e.render()}catch(b){f(b?.message||"Failed saving voucher","error"),x.disabled=!1}})})}function hn(t,e){let n=Boolean(t),i=t?.actionType||"NONE",a=t?Boolean(t.enabled):!0,r=t?.imageUrl?"url":"upload",s=null,o=[{value:"NONE",label:"None (Display only)"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],l=(e.state.catalogItems||[]).map((p)=>({value:p.name,label:`${p.name} (${p.tokenCost} tok)`})),c=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${n?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${d(t?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${d(t?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${d(t?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${d(t?.ctaLabel||"")}" placeholder="Shop Now" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${t?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${O({id:"b-action-type",options:o,value:i,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${d(t?.actionValue||"")}" placeholder="Item name / URL / voucher" />
            ${l.length>0?`<div id="b-item-picker-wrap" style="display:${i==="ITEM"?"block":"none"};margin-top:4px;">
                         ${O({id:"b-item-picker",options:l,value:t?.actionValue||l[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${n?"(leave blank to keep current)":"(required)"}</span>
            ${H({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:r,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${r==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${r==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${d(t?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${L({id:"b-enabled-switch",checked:a,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${n?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;q(c,(p)=>{let u=p.querySelector("#b-item-picker-wrap"),h=p.querySelector("#b-action-val"),g=p.querySelector("#b-img-upload-box"),m=p.querySelector("#b-img-url-box"),x=_(p,(b,w)=>{if(b==="set-banner-act"){if(i=w,u)u.style.display=i==="ITEM"?"block":"none"}else if(b==="pick-banner-item"&&h)h.value=w});return K(p,"b-img-mode",(b)=>{if(r=b,g)g.style.display=r==="upload"?"block":"none";if(m)m.style.display=r==="url"?"block":"none"}),p.querySelector("#b-img-file")?.addEventListener("change",async(b)=>{let w=b.target.files?.[0];if(!w){s=null;return}try{s=await En(w),f(`Image ready (${Math.round(w.size/1024)} KB)`,"info")}catch(E){s=null,b.target.value="",f(E?.message||"Invalid image","error")}}),p.querySelector("#b-enabled-switch")?.addEventListener("click",(b)=>{a=!a,b.currentTarget.setAttribute("aria-checked",a?"true":"false")}),p.querySelector("#banner-modal-form")?.addEventListener("submit",async(b)=>{b.preventDefault();let w={title:p.querySelector("#b-title").value.trim(),subtitle:p.querySelector("#b-subtitle").value.trim()||null,badge:p.querySelector("#b-badge").value.trim()||null,ctaLabel:p.querySelector("#b-cta").value.trim()||null,actionType:i,actionValue:i==="NONE"?null:h.value.trim()||null,sortOrder:Number(p.querySelector("#b-sort").value)||0,enabled:a};if(r==="upload"){if(s)w.imageBase64=s.imageBase64,w.imageMimetype=s.imageMimetype;else if(!n){f("Please upload a banner image or switch to HTTPS URL","error");return}}else{let z=p.querySelector("#b-img-url").value.trim();if(z)w.imageUrl=z;else if(!n){f("Please enter an https:// image URL","error");return}}let E=p.querySelector("#b-submit");E.disabled=!0;try{if(n)await Z(`/api/banners/${encodeURIComponent(t.id)}`,w),f("Banner updated","success");else await k("/api/banners",w),f("Banner created","success");C(),await R(e),e.render()}catch(z){f(z?.message||"Failed saving banner","error"),E.disabled=!1}}),x})}function qi(t){let e=t.state.featured||{},n=(t.state.catalogItems||[]).map((o)=>({value:o.name,label:`${o.name} (${o.tokenCost} tok)`})),i=e.itemName||n[0]?.value||"",a=e.configured?Boolean(e.enabled):!0,r=null,s=`
      <form id="featured-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">Configure Featured Bundle</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Featured Item Name</span>
          ${n.length>0?O({id:"f-item-select",options:n,value:i,action:"pick-featured-item",placeholder:"Choose catalog item..."}):""}
          <input id="f-item-input" type="text" class="field-input" value="${d(i)}" maxlength="200" required placeholder="Exact active catalog item name" />
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Message</span>
          <textarea id="f-message" class="field-input" maxlength="1000" required placeholder="Featured bundle description...">${d(e.customMessage||"")}</textarea>
        </label>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Image ${e.hasImage?"(optional to replace current)":"(required on first setup)"}</span>
          <input id="f-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Featured Bundle Enabled</span>
          ${L({id:"f-enabled-switch",checked:a,label:"Featured Bundle Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="f-submit" class="btn btn-primary">Save Featured</button>
        </div>
      </form>
    `;q(s,(o)=>{let l=o.querySelector("#f-item-input"),c=_(o,(p,u)=>{if(p==="pick-featured-item"){if(i=u,l)l.value=u}});return o.querySelector("#f-img-file")?.addEventListener("change",async(p)=>{let u=p.target.files?.[0];if(!u){r=null;return}try{r=await En(u),f("Featured image ready","info")}catch(h){r=null,p.target.value="",f(h?.message||"Invalid image","error")}}),o.querySelector("#f-enabled-switch")?.addEventListener("click",(p)=>{a=!a,p.currentTarget.setAttribute("aria-checked",a?"true":"false")}),o.querySelector("#featured-modal-form")?.addEventListener("submit",async(p)=>{p.preventDefault();let u=l.value.trim(),h=o.querySelector("#f-message").value.trim();if(!u||!h){f("Item name and promo message are required","error");return}let g={itemName:u,customMessage:h,enabled:a};if(r)g.imageBase64=r.imageBase64,g.imageMimetype=r.imageMimetype;let m=o.querySelector("#f-submit");m.disabled=!0;try{await zt("/api/featured",g),C(),f("Featured bundle updated","success"),await R(t),t.render()}catch(x){f(x?.message||"Failed saving featured bundle","error"),m.disabled=!1}}),c})}async function Fi(t){let{state:e}=t;if(!("serviceWorker"in navigator)||!("PushManager"in window)){f("Web Push is not supported in this browser","error");return}e.pushBusy=!0,t.render();try{let n=await navigator.serviceWorker.ready,i=await n.pushManager.getSubscription();if(i){let a=i.endpoint;await i.unsubscribe();let r=e.pushSubscriptions.find((s)=>s.endpoint===a);if(r)await le(`/api/admin/push/subscriptions/${encodeURIComponent(r.id)}`);e.localPushEndpoint=null,f("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){f("Notification permission denied by browser","warning");return}let r=e.vapid?.publicKey;if(!r){f("VAPID public key is not configured on backend","error");return}let s=await n.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Ri(r)}),o=xn(s.getKey("p256dh")),l=xn(s.getKey("auth"));await k("/api/admin/push/subscribe",{endpoint:s.endpoint,keys:{p256dh:o,auth:l},deviceLabel:zi(),userAgent:navigator.userAgent}),e.localPushEndpoint=s.endpoint,f("Web Push enabled on this device","success")}await R(t)}catch(n){f(n?.message||"Push subscription update failed","error")}finally{e.pushBusy=!1,t.render()}}async function Ui(t,e,n){let i=n.state.accounts.find((a)=>a.id===t);if(!i)return;if(e==="refresh"){try{await k(`/api/accounts/${encodeURIComponent(t)}/refresh`,{}),f(`Refreshed ${i.gamertag}`,"success"),await R(n),n.render()}catch(a){f(a?.message||`Failed refreshing ${i.gamertag}`,"error")}return}if(e==="toggle"){let a=i.status==="DISABLED"?"ACTIVE":"DISABLED";try{await Z(`/api/accounts/${encodeURIComponent(t)}`,{status:a}),f(`${i.gamertag} set to ${a}`,"success"),await R(n),n.render()}catch(r){f(r?.message||"Failed updating account status","error")}return}if(e==="retire"){V({title:`Archive ${i.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:a})=>{await k(`/api/accounts/${encodeURIComponent(t)}/retire`,a?{note:a}:{}),f(`${i.gamertag} archived (RETIRED)`,"info"),await R(n),n.render()}});return}if(e==="ban")V({title:`Ban ${i.gamertag} (BANNED)?`,message:`Marks ${i.gamertag} BANNED, zeros its token balance (${i.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:a})=>{await k(`/api/accounts/${encodeURIComponent(t)}/ban`,a?{note:a}:{}),f(`${i.gamertag} marked BANNED`,"info"),await R(n),n.render()}})}function wn(t,e){let n=t.querySelector("#store-view-root");if(!n)return()=>{};let i=()=>{let s=Q(e.state),o=we(s),l=n.querySelector("#lg-url-preview");if(l)l.textContent=o;let c=n.querySelector("#btn-lg-open");if(c)c.setAttribute("href",o)},a=_(n,(s,o)=>{let l=Q(e.state);if(s==="lg-set-item"){l.itemName=o||"",l._itemEdited=!0;let c=n.querySelector("#lg-item-input");if(c)c.value=l.itemName;i()}else if(s==="lg-set-banner")l.bannerId=o||"1",i();else if(s==="lg-set-category")l.category=o||"",i();else if(s==="lg-set-sort")l.sort=o||"",i();else if(s==="lg-set-voucher"){l.voucherCode=o||"";let c=n.querySelector("#lg-voucher-input");if(c)c.value=l.voucherCode;i()}});K(n,"lg-mode",(s)=>{let o=Q(e.state);o.targetMode=s||"ITEM",e.render()}),n.querySelector("#lg-item-search")?.addEventListener("input",(s)=>{let o=Q(e.state),l=s.target.selectionStart,c=s.target.selectionEnd;o.itemSearch=s.target.value,e.render();let p=t.querySelector("#lg-item-search");if(p){if(p.focus(),l!==null&&c!==null)p.setSelectionRange(l,c)}}),n.querySelector("#lg-item-input")?.addEventListener("input",(s)=>{let o=Q(e.state);o.itemName=s.target.value,o._itemEdited=!0,i()}),n.querySelector("#lg-search-input")?.addEventListener("input",(s)=>{let o=Q(e.state);o.searchQuery=s.target.value,i()}),n.querySelector("#lg-voucher-input")?.addEventListener("input",(s)=>{let o=Q(e.state);o.voucherCode=s.target.value,i()}),n.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let s=Q(e.state);s.openCheckout=!s.openCheckout,e.render()}),n.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let s=we(Q(e.state));gn(s,"Storefront link copied")}),n.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{e.state.linkGen=In(e.state),e.render()}),n.querySelectorAll("[data-copy-store-url]").forEach((s)=>{s.addEventListener("click",()=>{let o=s.getAttribute("data-copy-store-url");if(o)gn(o,"Storefront link copied")})}),n.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await R(e),e.render(),f("Store settings synced","success")}catch(s){f(s?.message||"Refresh failed","error")}}),n.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{e.state.accountsRefreshing=!0,e.render();try{let s=await k("/api/accounts/refresh-all?includeArchived=true",{});f(`Refreshed ${s.refreshed??0} account(s)${s.failed?` (${s.failed} failed)`:""}`,"success"),await R(e)}catch(s){f(s?.message||"Account refresh failed","error")}finally{e.state.accountsRefreshing=!1,e.render()}}),n.querySelector("#btn-add-account")?.addEventListener("click",()=>{Hi(e)}),n.querySelector("#switch-show-archived")?.addEventListener("click",()=>{e.state.showArchivedAccounts=!e.state.showArchivedAccounts,e.render()}),n.querySelectorAll("[data-acc-act]").forEach((s)=>{s.addEventListener("click",()=>{Ui(s.getAttribute("data-acc-id"),s.getAttribute("data-acc-act"),e)})}),n.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let s=!e.state.maintenance?.active,o=n.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let l=await k("/api/admin/maintenance",{active:s,reason:o});e.state.maintenance=l.maintenance,e.render(),f(`Maintenance mode ${s?"ON":"OFF"}`,s?"warning":"success")}catch(l){f(l?.message||"Failed updating maintenance","error")}}),n.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let s=Boolean(e.state.maintenance?.active),o=n.querySelector("#input-maint-reason")?.value.trim()||"";try{let l=await k("/api/admin/maintenance",{active:s,reason:o});e.state.maintenance=l.maintenance,e.render(),f("Maintenance reason saved","success")}catch(l){f(l?.message||"Failed saving reason","error")}});let r=async(s)=>{let o=Math.trunc(Number(s));if(!Number.isFinite(o)||o<0||o>90){f("Discount must be 0% to 90%","error");return}try{let l=await k("/api/vouchers/discount",{percent:o});e.state.globalDiscount=Number(l.discountPercent??o),e.render(),f(`Global discount set to ${e.state.globalDiscount}%`,"success")}catch(l){f(l?.message||"Failed setting discount","error")}};return n.querySelectorAll("[data-pill-action='set-discount']").forEach((s)=>{s.addEventListener("click",()=>{r(s.getAttribute("data-pill-val"))})}),n.querySelector("#form-custom-discount")?.addEventListener("submit",(s)=>{s.preventDefault();let o=n.querySelector("#input-custom-discount")?.value;r(o)}),n.querySelector("#btn-sync-catalog")?.addEventListener("click",async(s)=>{let o=s.currentTarget;o.disabled=!0;try{let l=await T("/api/catalog/sync");f(l.message||"Catalog sync started","success")}catch(l){f(l?.message||"Catalog sync failed","error")}finally{o.disabled=!1}}),n.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(s)=>{let o=s.currentTarget;o.disabled=!0;try{await k("/api/catalog/sync-marketplace",{}),f("Marketplace images enriched","success"),await R(e),e.render()}catch(l){f(l?.message||"Marketplace sync failed","error")}finally{o.disabled=!1}}),n.querySelector("#btn-new-voucher")?.addEventListener("click",()=>vn(null,e)),n.querySelectorAll("[data-voucher-edit]").forEach((s)=>{s.addEventListener("click",()=>{let o=s.getAttribute("data-voucher-edit"),l=e.state.vouchers.find((c)=>c.code===o);if(l)vn(l,e)})}),n.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((s)=>{s.addEventListener("click",async()=>{let o=s.getAttribute("data-voucher-code"),l=e.state.vouchers.find((c)=>c.code===o);if(!l)return;try{await Z(`/api/vouchers/${encodeURIComponent(o)}`,{active:!l.active}),f(`Voucher ${o} ${!l.active?"activated":"deactivated"}`,"success"),await R(e),e.render()}catch(c){f(c?.message||"Failed toggling voucher","error")}})}),n.querySelectorAll("[data-voucher-del]").forEach((s)=>{s.addEventListener("click",()=>{let o=s.getAttribute("data-voucher-del");V({title:`Delete Voucher ${o}?`,message:`Permanently deletes voucher ${o} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await le(`/api/vouchers/${encodeURIComponent(o)}`),f(`Voucher ${o} deleted`,"info"),await R(e),e.render()}})})}),n.querySelector("#btn-new-banner")?.addEventListener("click",()=>hn(null,e)),n.querySelectorAll("[data-banner-edit]").forEach((s)=>{s.addEventListener("click",()=>{let o=s.getAttribute("data-banner-edit"),l=e.state.banners.find((c)=>c.id===o);if(l)hn(l,e)})}),n.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((s)=>{s.addEventListener("click",async()=>{let o=s.getAttribute("data-banner-id"),l=e.state.banners.find((c)=>c.id===o);if(!l)return;try{await Z(`/api/banners/${encodeURIComponent(o)}`,{enabled:!l.enabled}),f(`Banner "${l.title}" ${!l.enabled?"enabled":"disabled"}`,"success"),await R(e),e.render()}catch(c){f(c?.message||"Failed updating banner","error")}})}),n.querySelectorAll("[data-banner-del]").forEach((s)=>{s.addEventListener("click",()=>{let o=s.getAttribute("data-banner-del"),l=e.state.banners.find((c)=>c.id===o);V({title:`Delete Banner "${l?.title||o}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await le(`/api/banners/${encodeURIComponent(o)}`),f("Banner deleted","info"),await R(e),e.render()}})})}),n.querySelector("#btn-edit-featured")?.addEventListener("click",()=>qi(e)),n.querySelector("#switch-featured-enabled")?.addEventListener("click",async()=>{let s=!e.state.featured?.enabled;try{await Z("/api/featured/toggle",{enabled:s}),f(`Featured bundle ${s?"enabled":"disabled"}`,"success"),await R(e),e.render()}catch(o){f(o?.message||"Failed toggling featured bundle","error")}}),n.querySelector("#switch-store-theme")?.addEventListener("click",()=>{Xe(de()==="light"?"dark":"light"),e.render()}),n.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{e.lockVault()}),n.querySelector("#form-change-pin")?.addEventListener("submit",async(s)=>{s.preventDefault();let o=n.querySelector("#pin-current").value.trim(),l=n.querySelector("#pin-next").value.trim(),c=n.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(o)||!/^\d{4,8}$/.test(l)){f("PIN must be 4 to 8 digits","error");return}if(l!==c){f("New PIN and confirmation do not match","error");return}let p=n.querySelector("#btn-change-pin");p.disabled=!0;try{await k("/api/admin/auth/change-pin",{currentPin:o,newPin:l}),f("Admin PIN updated (session renewed)","success"),n.querySelector("#form-change-pin").reset()}catch(u){f(u?.message||"Failed changing PIN","error")}finally{p.disabled=!1}}),n.querySelector("#switch-push-device")?.addEventListener("click",()=>{Fi(e)}),n.querySelectorAll("[data-push-del]").forEach((s)=>{s.addEventListener("click",async()=>{let o=s.getAttribute("data-push-del");try{await le(`/api/admin/push/subscriptions/${encodeURIComponent(o)}`),f("Removed push subscription","info"),await R(e),e.render()}catch(l){f(l?.message||"Failed removing subscription","error")}})}),n.querySelector("#btn-send-test-push")?.addEventListener("click",async(s)=>{let o=s.currentTarget;o.disabled=!0;try{let l=await k("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});f(`Test push dispatched (${l.sent??0} sent, ${l.failed??0} failed)`,"success")}catch(l){f(l?.message||"Failed sending test push","error")}finally{o.disabled=!1}}),()=>{a()}}var Gi=15000,ji=1e4,y={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],featured:null,catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},se=null,An=0,Se=null;function mt(t){try{let e=new URL(t,window.location.origin),n=e.pathname.replace(/\/+$/,"")||"/",i=e.searchParams.get("id"),a="home";if(n.startsWith("/orders"))a="orders";else if(n.startsWith("/finance"))a="finance";else if(n.startsWith("/ledger")||n.startsWith("/inventory"))a="ledger";else if(n.startsWith("/store")||n.startsWith("/settings"))a="store";return{tab:a,orderId:i}}catch{return{tab:"home",orderId:null}}}function Ki(t){if(typeof window>"u"||!window.history?.replaceState)return;let e=t==="home"?"/":`/${t}`;if(window.location.pathname!==e)window.history.replaceState(null,"",e)}async function ye({quiet:t=!1}={}){if(!y.authenticated)return;if(Se)return Se;return Se=(async()=>{try{let e=[W(M)];if(y.activeTab==="store"||y.activeTab==="home"||y.accounts.length===0)e.push(R(M));if(y.activeTab==="home"||y.activeTab==="finance")e.push(Ee(M));if(y.activeTab==="finance")e.push(Ne(M));if(y.activeTab==="ledger"||y.ledgerEntries.length===0)e.push(dt(M));await Promise.allSettled(e),An=Date.now();let n=typeof document<"u"?document.activeElement:null,i=n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"),a=typeof document<"u"&&document.getElementById("modal-root")?.classList.contains("is-open");if(y.authenticated&&!(t&&(i||a)))D()}catch(e){if(!t)f(e?.message||"Failed syncing data","error")}finally{Se=null}})(),Se}async function Nn(){C();try{await k("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}y.authenticated=!1,y.pinDigits="",y.pinError="",D(),f("Vault locked","info")}function Cn(){if(!y.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${S.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${d(y.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${d(y.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var Yi='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function Sn(t){let e=Math.max(4,Math.min(8,Number(t)||0));return Array.from({length:e},(n,i)=>{let a=i<t;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${a?"var(--accent)":"var(--border-strong)"};background:${a?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function Tn(t){if(!t)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${d(t)}</div>`}function Wi(){let t=y.pinDigits.length,e=t>=4&&t<=8&&!y.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${Cn()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${Ve(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${Sn(t)}
            </div>

            <div id="pin-error-slot" style="${y.pinError?"":"display:none;"}">${Tn(y.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((n)=>{let i=y.pinSubmitting?"disabled":"";if(n==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${i}>Clear</button>`;if(n==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${i}>${Yi}</button>`;return`<button type="button" data-pin-key="${n}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${i}>${n}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${e?"":"disabled"}>
              ${y.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function me(){if(typeof document>"u")return;let t=document.getElementById("pin-lock-view");if(!t){D();return}let e=y.pinDigits.length,n=e>=4&&e<=8&&!y.pinSubmitting,i=t.querySelector("#pin-dots");if(i)i.innerHTML=Sn(e);let a=t.querySelector("#pin-error-slot");if(a)a.style.display=y.pinError?"":"none",a.innerHTML=Tn(y.pinError);t.querySelectorAll("[data-pin-key]").forEach((s)=>{s.disabled=Boolean(y.pinSubmitting)});let r=t.querySelector("#btn-pin-submit");if(r)r.disabled=!n,r.textContent=y.pinSubmitting?"Verifying...":"Unlock Vault"}function Qi(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${Ve(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function kn(){if(y.pinSubmitting)return;if(!/^\d{4,8}$/.test(y.pinDigits)){y.pinError="PIN must be 4 to 8 digits",me();return}y.pinSubmitting=!0,y.pinError="",me();try{await k("/api/admin/auth/login",{pin:y.pinDigits},{skipAuthRedirect:!0}),y.authenticated=!0,y.pinDigits="",y.pinError="",y.pinSubmitting=!1,D(),await ye({quiet:!0}),D(),f("Zwush Vault unlocked","success")}catch(t){y.pinSubmitting=!1,y.pinDigits="",y.pinError=t?.message||"Invalid PIN",me()}}function Xi(t){let e=Ce(y.orders),n=y.accountsSummary?.totalTokens??0,i=de()==="light",a=[{key:"home",label:"Home",icon:S.home},{key:"orders",label:"Orders",icon:S.orders,badge:e},{key:"finance",label:"Finance",icon:S.finance},{key:"ledger",label:"Ledger",icon:S.ledger},{key:"store",label:"Store",icon:S.store}],r=y.activeTab==="home"?fn(M):y.activeTab==="orders"?on(M):y.activeTab==="finance"?Qt(M):y.activeTab==="ledger"?jt(M):On(M);if(t.innerHTML=`
      <div class="vault-shell-bg">
        ${Cn()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${Ve(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${I(n)} tok &middot; ${y.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${a.map((s)=>{let o=y.activeTab===s.key;return`
                        <button type="button" data-nav="${s.key}" class="btn btn-sm btn-pill ${o?"btn-primary":"btn-ghost"}">
                          ${s.icon}<span>${s.label}</span>
                          ${s.badge?`<span class="badge badge-danger" style="padding:1px 6px;">${s.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${i?S.moon:S.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${S.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${r}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${a.map((s)=>{let o=y.activeTab===s.key;return`
                    <button
                      type="button"
                      data-nav="${s.key}"
                      style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border-radius:9999px;font-size:11.5px;font-weight:700;position:relative;${o?"background:var(--accent-soft);color:var(--accent-text);":"color:var(--text-muted);"}"
                    >
                      ${s.icon}<span>${s.label}</span>
                      ${s.badge?`<span style="position:absolute;top:2px;right:10px;background:var(--danger);color:#FFF;border-radius:99px;padding:0 5px;font-size:11px;font-weight:800;">${s.badge}</span>`:""}
                    </button>
                  `}).join("")}
        </nav>
      </div>
    `,y.activeTab==="home")se=mn(t,M);else if(y.activeTab==="orders")se=ln(t,M);else if(y.activeTab==="finance")se=Xt(t,M);else if(y.activeTab==="ledger")se=Kt(t,M);else if(y.activeTab==="store")se=wn(t,M)}function D(){let t=document.getElementById("app-root");if(!t)return;if(se)se(),se=null;if(y.checkingAuth){t.innerHTML=Qi();return}if(!y.authenticated){t.innerHTML=Wi();return}Xi(t)}var M={state:y,render:D,lockVault:Nn,refreshDashboardData:ye};function Te(t,e=null){if(y.activeTab=t,e)y.selectedOrderId=e;if(Ki(t),D(),window.scrollTo({top:0,behavior:"smooth"}),y.authenticated)ye({quiet:!0})}function Zi(){document.addEventListener("click",(t)=>{let e=t.target,n=e.closest("[data-pin-key]");if(n&&!y.authenticated){if(y.pinSubmitting)return;let a=n.getAttribute("data-pin-key");if(y.pinError="",a==="Clear")y.pinDigits="";else if(a==="Back")y.pinDigits=y.pinDigits.slice(0,-1);else if(/^\d$/.test(a)&&y.pinDigits.length<8)y.pinDigits+=a;me();return}if(e.closest("#btn-pin-submit")&&!y.authenticated){kn();return}if(e.closest("#btn-push-banner-close")){y.pushBanner=null,D();return}if(e.closest("#btn-push-banner-open")){let a=y.pushBanner;if(y.pushBanner=null,a?.url){let{tab:r,orderId:s}=mt(a.url);Te(r,s||a.orderId||null)}else if(a?.orderId)Te("orders",a.orderId);else Te("orders");return}if(e.closest("#btn-theme-toggle")){_t(),D();return}if(e.closest("#btn-lock-session")){Nn();return}let i=e.closest("[data-nav]");if(i&&y.authenticated){let a=i.getAttribute("data-nav");if(a)Te(a)}}),document.addEventListener("keydown",(t)=>{if(!y.checkingAuth&&!y.authenticated){if(t.ctrlKey||t.metaKey||t.altKey||y.pinSubmitting)return;if(/^\d$/.test(t.key)&&y.pinDigits.length<8)y.pinDigits+=t.key,y.pinError="",me();else if(t.key==="Backspace")t.preventDefault(),y.pinDigits=y.pinDigits.slice(0,-1),me();else if(t.key==="Escape")y.pinDigits="",me();else if(t.key==="Enter"&&y.pinDigits.length>=4)t.preventDefault(),kn()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&y.authenticated&&Date.now()-An>ji)ye({quiet:!0})})}function Ji(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(t)=>{if(t.data?.type==="ZWUSH_NAVIGATE"&&t.data.url){let{tab:e,orderId:n}=mt(t.data.url);Te(e,n)}});if(typeof BroadcastChannel<"u")try{new BroadcastChannel("zwush-admin").addEventListener("message",(e)=>{if(e.data?.type==="ZWUSH_PUSH_EVENT")if(y.pushBanner={title:e.data.title||"Zwush Vault Notification",body:e.data.body||"",url:e.data.url||"/orders",orderId:e.data.orderId||null},y.authenticated)ye({quiet:!0});else D()})}catch{}}async function es(){Pt();let t=mt(window.location.href);if(y.activeTab=t.tab,t.orderId)y.selectedOrderId=t.orderId;Rt(()=>{if(C(),y.authenticated)y.authenticated=!1,y.pinDigits="",y.pinError="Session expired or locked. Enter PIN to continue.",D()}),Zi(),Ji(),D();try{let e=await T("/api/admin/auth/session",{skipAuthRedirect:!0});y.authenticated=Boolean(e?.authenticated)}catch{y.authenticated=!1}finally{y.checkingAuth=!1}if(D(),y.authenticated)await ye({quiet:!0}),D();setInterval(()=>{if(document.visibilityState==="visible"&&y.authenticated)ye({quiet:!0})},Gi)}if(typeof window<"u"&&typeof document<"u")es();export{Sn as renderPinDotsHtml,Wi as renderPinLockView};
