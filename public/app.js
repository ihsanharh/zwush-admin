var Le=null;function rt(t){Le=typeof t==="function"?t:null}async function ye(t,e={}){let{method:n="GET",headers:s={},body:a,skipAuthRedirect:i=!1,fetcher:o=globalThis.fetch}=e,r=new Headers(s);if(!r.has("Accept"))r.set("Accept","application/json");let d=a;if(a!==void 0&&a!==null&&typeof a==="object"&&!(a instanceof FormData)&&!(a instanceof ArrayBuffer)&&!ArrayBuffer.isView(a)&&!(a instanceof Blob)){if(!r.has("Content-Type"))r.set("Content-Type","application/json");d=JSON.stringify(a)}let p=await o(t,{method:n,headers:r,body:d,credentials:"same-origin"}),m=await p.json().catch(()=>null);if(p.status===401&&!i&&Le)Le(m);if(!p.ok){let v=m&&typeof m.message==="string"&&m.message||`Request failed (${p.status})`,g=Error(v);throw g.status=p.status,g.code=m&&m.code||"HTTP_ERROR",g.data=m,g}return m??{}}function C(t,e={}){return ye(t,{...e,method:"GET"})}function E(t,e,n={}){return ye(t,{...n,method:"POST",body:e})}function lt(t,e,n={}){return ye(t,{...n,method:"PUT",body:e})}function se(t,e,n={}){return ye(t,{...n,method:"PATCH",body:e})}function oe(t,e={}){return ye(t,{...e,method:"DELETE"})}function l(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function y(t){let e=Math.round(Number(t)||0);return(e<0?"-Rp ":"Rp ")+Math.abs(e).toLocaleString("id-ID")}function x(t){return Number(t||0).toLocaleString("id-ID")}function M(t){if(!t)return"-";let e=new Date(t);if(Number.isNaN(e.getTime()))return String(t);return e.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function dt(t){if(!t)return"";let e=new Date(t);if(Number.isNaN(e.getTime()))return"";let n=(s)=>String(s).padStart(2,"0");return`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`}function Ce(t){if(!t)return"Never";let e=new Date(t).getTime();if(Number.isNaN(e))return String(t);let n=Math.max(0,Math.floor((Date.now()-e)/1000));if(n<60)return"just now";let s=Math.floor(n/60);if(s<60)return`${s}m ago`;let a=Math.floor(s/60);if(a<24)return`${a}h ago`;return`${Math.floor(a/24)}d ago`}var A={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function Re(t=32){return`<img src="/assets/icon.svg" alt="Zwush Vault" width="${t}" height="${t}" style="width:${t}px;height:${t}px;border-radius:10px;flex-shrink:0;display:block;" />`}var Jt={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function fe(t){let e=String(t||"").toUpperCase(),n=Jt[e]||{label:e||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${n.cls}">${l(n.label)}</span>`}function S(t,e,n,s,a=null){let i=typeof t==="object"&&t!==null?t:{id:t,options:e||[],value:n,action:s,openSelectId:a},{id:o,options:r=[],value:d,action:c="",placeholder:p="Select...",openSelectId:m=null}=i,v=r.find((b)=>String(b.value)===String(d))||r[0]||null,g=m===o;return`
      <div class="zw-select" data-zw-select="${l(o)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${l(o)}" aria-haspopup="listbox" aria-expanded="${g?"true":"false"}">
          <span class="truncate" data-zw-label>${l(v?v.label:p)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${g?"is-open":""} zwush-popover">
          ${r.map((b)=>{let h=String(b.value)===String(d);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${h?"true":"false"}"
                      class="zw-option ${h?"is-selected":""}"
                      data-zw-action="${l(c)}"
                      data-zw-val="${l(b.value)}"
                    >
                      <span class="truncate">${l(b.label)}</span>
                      ${h?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function L(t,e,n=""){let s=typeof t==="object"&&t!==null?t:{id:t,checked:e,label:n},{id:a="",checked:i=!1,label:o="",action:r="",disabled:d=!1,extraAttr:c=""}=s,p=Boolean(i);return`
      <button
        type="button"
        ${a?`id="${l(a)}"`:""}
        role="switch"
        aria-checked="${p?"true":"false"}"
        aria-label="${l(o)}"
        class="zw-switch"
        ${r?`data-zw-switch="${l(r)}"`:""}
        ${d?"disabled":""}
        ${c}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function F(t,e,n){let s=Array.isArray(t)?{options:t,value:e,action:n}:t||{},{options:a=[],value:i,action:o="pill",size:r="sm",className:d=""}=s,c=r==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${l(d)}" role="group">
        ${a.map((p)=>{let m=String(p.value)===String(i);return`
                  <button
                    type="button"
                    aria-pressed="${m?"true":"false"}"
                    class="btn ${c} btn-pill ${m?"btn-primary":"btn-secondary"}"
                    data-pill-action="${l(o)}"
                    data-pill-val="${l(p.value)}"
                  >
                    ${l(p.label)}
                  </button>
                `}).join("")}
      </div>
    `}function Z(t,e,n){if(!t)return;let s=`[data-pill-action="${e}"]`;t.querySelectorAll(s).forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-pill-val");if(t.querySelectorAll(s).forEach((o)=>{let r=o===a;o.classList.toggle("btn-primary",r),o.classList.toggle("btn-secondary",!r),o.setAttribute("aria-pressed",r?"true":"false")}),typeof n==="function")n(i,a)})})}function V(t,e){if(!t)return()=>{};let n=(a=null)=>{t.querySelectorAll("[data-zw-select]").forEach((i)=>{if(a&&i.getAttribute("data-zw-select")===a)return;i.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),i.querySelector(".zw-popover")?.classList.remove("is-open")})},s=(a)=>{let i=a.target.closest("[data-zw-trigger]");if(i&&t.contains(i)){a.stopPropagation();let r=i.getAttribute("data-zw-trigger"),c=i.closest("[data-zw-select]")?.querySelector(".zw-popover"),p=!c?.classList.contains("is-open");n(p?r:null),i.setAttribute("aria-expanded",p?"true":"false"),c?.classList.toggle("is-open",p);return}let o=a.target.closest("[data-zw-action]");if(o&&t.contains(o)){let r=o.getAttribute("data-zw-action"),d=o.getAttribute("data-zw-val"),c=o.closest("[data-zw-select]");if(c){let p=c.querySelector("[data-zw-label]"),m=o.querySelector("span")?.textContent||d;if(p)p.textContent=m;c.querySelectorAll(".zw-option").forEach((v)=>{let g=v===o;v.classList.toggle("is-selected",g),v.setAttribute("aria-selected",g?"true":"false")}),c.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),c.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof e==="function")e(r,d,o);return}if(!a.target.closest("[data-zw-select]"))n()};return document.addEventListener("click",s),()=>document.removeEventListener("click",s)}var ke=null;function T(){if(typeof document>"u")return;if(ke)ke(),ke=null;let t=document.getElementById("modal-root");if(t)t.classList.remove("is-open"),t.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function H(t,e){if(typeof document>"u")return;T();let n=document.getElementById("modal-root");if(!n)return;n.innerHTML=`<div class="modal-panel">${t}</div>`,n.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let s=n.querySelector(".modal-panel"),a=(r)=>{if(r.target===n)T()},i=(r)=>{if(r.key==="Escape")T()};n.addEventListener("click",a),document.addEventListener("keydown",i),n.querySelectorAll("[data-modal-close]").forEach((r)=>{r.addEventListener("click",()=>T())});let o=typeof e==="function"?e(s,T):null;ke=()=>{if(n.removeEventListener("click",a),document.removeEventListener("keydown",i),typeof o==="function")o()}}function q({title:t,message:e,confirmLabel:n="Confirm",confirmTone:s="btn-primary",noteLabel:a="",notePlaceholder:i="",noteRequired:o=!1,defaultNote:r="",showSilentToggle:d=!1,defaultSilent:c=!1,onConfirm:p}){let m=Boolean(c),v=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${l(t)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${e?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${l(e)}</p>`:""}
        ${a?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${l(a)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${l(r)}" placeholder="${l(i)}" ${o?"required":""} />
                   </label>`:""}
        ${d?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${L({id:"zw-confirm-silent",checked:m,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${l(s)}">${l(n)}</button>
        </div>
      </form>
    `;H(v,(g)=>{let b=g.querySelector("#zw-confirm-silent");if(b)b.addEventListener("click",()=>{m=!m,b.setAttribute("aria-checked",m?"true":"false")});let h=g.querySelector("#zw-confirm-form"),w=g.querySelector("#zw-confirm-submit");h?.addEventListener("submit",async(I)=>{I.preventDefault();let P=g.querySelector("#zw-confirm-note"),B=P?P.value.trim():"";w.disabled=!0;try{await p({note:B,silent:m}),T()}catch(Q){u(Q?.message||"Action failed","error"),w.disabled=!1}})})}function u(t,e="info"){if(typeof document>"u")return;let n=document.getElementById("toast-root");if(!n)return;let s=e==="success"?"var(--success)":e==="error"?"var(--danger)":e==="warning"?"var(--warning)":"var(--accent)",a=document.createElement("div");a.className="surface",a.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",a.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${s};flex-shrink:0;"></span><span>${l(t)}</span>`,n.appendChild(a),setTimeout(()=>{a.style.opacity="0",setTimeout(()=>a.remove(),200)},3200)}var en={dark:"#050D1E",light:"#F4F7FC"};function re(){if(typeof window>"u")return"dark";try{let t=window.localStorage?.getItem("zwush_admin_theme");if(t==="light"||t==="dark")return t}catch{}return"dark"}function ct(t){let e=t==="light"?"light":"dark";if(typeof document<"u"){let n=document.documentElement;n.setAttribute("data-theme",e),n.style.colorScheme=e;let s=document.querySelector('meta[name="theme-color"]');if(s)s.setAttribute("content",en[e])}return e}function Pe(t){let e=ct(t);if(typeof window<"u")try{window.localStorage?.setItem("zwush_admin_theme",e)}catch{}return e}function pt(){return ct(re())}function ut(){let t=re()==="light"?"dark":"light";return Pe(t)}var ze=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var U=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),tn=Date.parse("2026-08-30T00:00:00+07:00"),nn=Date.parse("2026-12-12T00:00:00+07:00"),_=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Era 1 · Turkey",label:"Era 1 — Turkey (Excel + TRY)",periodLabel:"May 26 – Aug 29, 2026",badgeCls:"badge-muted",unitTokenCostIdr:1773.05,costRule:"Exact Excel COGS (93 HIVE rows) · Rp 1.773/tok fallback"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Era 2 · Win Bundle",label:"Era 2 — Windows Bundle Multi-Account",periodLabel:"Aug 30 – Dec 11, 2026",badgeCls:"badge-warning",unitTokenCostIdr:5950,costRule:"Rp 119.000 (49K + 70K) ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Era 3 · Brazil",label:"Era 3 — Brazil BRL (zwushstore)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",unitTokenCostIdr:4410.67,costRule:"130 BRL = Rp 330.893 · 7.320 MC · 50 tok = Rp 4.411/tok"})}),ft=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function le(t){if(t===null||t===void 0||t==="")return Number.NaN;if(t instanceof Date)return t.getTime();if(typeof t==="number"){if(!Number.isFinite(t))return Number.NaN;return t<100000000000?t*1000:t}let e=String(t).trim();if(!e)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(e)){let n=Number(e);return Number.isFinite(n)?n<100000000000?n*1000:n:Number.NaN}return Date.parse(e)}function de(t){let e=new Date(t+25200000),n=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0"),i=String(e.getUTCHours()).padStart(2,"0");return{year:n,month:s,day:a,hour:i,ym:`${n}-${s}`,ymd:`${n}-${s}-${a}`}}function j(t,e){if(!e||e<=0)return 0;return Math.round(t/e*1000)/10}function W(t){if(!t||typeof t!=="object")return!0;let e=Number(t.tokenRateIdr)||0,n=Number(t.brlRateIdr)||0;if(e<=0)return!0;let s=Math.abs(e-1773.05)<0.05,a=n<=0||Math.abs(n-3120)<0.05;return s&&a}function De(t){if(!t||W(t))return{...U,tryRateIdr:t?.tryRateIdr!==void 0&&t?.tryRateIdr!==null?Number(t.tryRateIdr):U.tryRateIdr};return{brlRateIdr:Number(t.brlRateIdr)||U.brlRateIdr,tryRateIdr:t.tryRateIdr!==void 0&&t.tryRateIdr!==null?Number(t.tryRateIdr):U.tryRateIdr,minecoinRateIdr:Number(t.minecoinRateIdr)||U.minecoinRateIdr,tokenRateIdr:Number(t.tokenRateIdr)||U.tokenRateIdr}}function an(t){if(!t)return _.ERA3;let e=String(t.id||"").trim();if(t.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(ze,e))return _.ERA1;let n=le(t.createdAt);if(!Number.isFinite(n))return _.ERA3;if(n<tn)return _.ERA1;if(n<nn)return _.ERA2;return _.ERA3}function X(t,e=null){let n=an(t),s=String(t?.id||"").trim(),a=Math.max(0,Number(t?.tokenCost)||0),i=Math.max(0,Math.round(Number(t?.totalNominal)||0)),o=0,r="era3_brazil",d="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(ze,s))o=ze[s],r="excel",d="Excel exact";else if(n.id==="ERA1")o=Math.round(a*1773.05),r="era1_turkey",d="Era 1 TRY rate";else if(n.id==="ERA2")o=Math.round(a*5950),r="era2_bundle",d="Rp 5.950/tok";else{let m=Number(e),v=Number.isFinite(m)&&m>0&&Math.abs(m-1773.05)>=0.05;o=Math.round(a*(v?m:4410.67)),r=v?"live_ledger":"era3_brazil",d=v?"Live ledger":"Rp 4.411/tok"}let c=i-o,p=j(c,i);return{era:n,tokens:a,revenueIdr:i,cogsIdr:o,profitIdr:c,marginPercent:p,source:r,sourceLabel:d}}function sn(t=[],e=null){let n={ERA1:{..._.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{..._.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{..._.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let i of Array.isArray(t)?t:[]){if(i?.status!=="SUCCESS")continue;let o=X(i,e),r=n[o.era.id];if(!r)continue;r.salesCount+=1,r.tokensSold+=o.tokens,r.grossRevenue+=o.revenueIdr,r.capitalCost+=o.cogsIdr,r.grossProfit+=o.profitIdr}let s=[n.ERA1,n.ERA2,n.ERA3].map((i)=>({...i,marginPercent:j(i.grossProfit,i.grossRevenue)})),a=s.reduce((i,o)=>({salesCount:i.salesCount+o.salesCount,tokensSold:i.tokensSold+o.tokensSold,grossRevenue:i.grossRevenue+o.grossRevenue,capitalCost:i.capitalCost+o.capitalCost,grossProfit:i.grossProfit+o.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{eras:s,allTime:{...a,marginPercent:j(a.grossProfit,a.grossRevenue)}}}function on(t,e,n){let s=de(n);if(e==="all")return t;if(e==="year")return t.filter((a)=>{let i=le(a.createdAt);return Number.isFinite(i)&&de(i).year===s.year});if(e==="month")return t.filter((a)=>{let i=le(a.createdAt);return Number.isFinite(i)&&de(i).ym===s.ym});if(e==="week"){let a=Date.parse(`${s.ymd}T00:00:00+07:00`)-518400000;return t.filter((i)=>{let o=le(i.createdAt);return Number.isFinite(o)&&o>=a})}if(e==="day")return t.filter((a)=>{let i=le(a.createdAt);return Number.isFinite(i)&&de(i).ymd===s.ymd});return t}function rn(t,e){let n=de(e);if(t==="day")return`Today (${n.ymd})`;if(t==="week")return"Last 7 Days";if(t==="month")return`Month (${n.ym})`;if(t==="year")return`Year (${n.year})`;return"All Time (3-Era Cost Basis)"}function mt(t,e=[],n="all",s=Date.now()){let a=(Array.isArray(e)?e:[]).filter((k)=>k?.status==="SUCCESS");if(a.length===0)return t;let i=t&&typeof t==="object"?t:{},o=De(i.weightedRates),r=W(i.weightedRates)?null:o.tokenRateIdr,d=sn(a,r),c=on(a,n,s),p=0,m=0,v=0,g=new Map;for(let k of c){let D=X(k,r);p+=D.revenueIdr,m+=D.cogsIdr,v+=1;let ae=le(k.createdAt);if(!Number.isFinite(ae))continue;let ie=de(ae),K=n==="day"?`${ie.hour}:00`:n==="week"||n==="month"?ie.ymd.slice(5):ie.ym,Ae=g.get(K)||{label:K,revenue:0,netProfit:0,sales:0};Ae.revenue+=D.revenueIdr,Ae.netProfit+=D.profitIdr,Ae.sales+=1,g.set(K,Ae)}let h=(Array.isArray(i.categories)?i.categories:[]).find((k)=>k.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},w=Number(h.grossRevenue)||0,I=Number(h.capitalCost)||0,P=Number(h.salesCount)||0,B=Number(i.performance?.opCost??i.opExpenses?.totalIdr)||0,Q=n==="all",ne=p+(Q?w:0),Se=m+(Q?I:0),Ne=v+(Q?P:0),We=ne-Se,Ye=We-B,Kt=Ne>0?Math.round(ne/Ne):0,Qe=new Map;for(let k of Array.isArray(i.monthlyMatrix)?i.monthlyMatrix:[])if(k?.month)Qe.set(k.month,Number(k.opCost)||0);let Te=new Map;for(let k of a){let D=le(k.createdAt);if(!Number.isFinite(D))continue;let ae=de(D).ym,ie=X(k,r),K=Te.get(ae)||{month:ae,grossRevenue:0,capitalCost:0,opCost:Qe.get(ae)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};K.grossRevenue+=ie.revenueIdr,K.capitalCost+=ie.cogsIdr,K.grossProfit+=ie.profitIdr,K.sales+=1,Te.set(ae,K)}let Wt=Array.from(Te.values()).sort((k,D)=>D.month.localeCompare(k.month)).map((k)=>{let D=k.grossProfit-k.opCost;return{...k,netProfit:D,marginPercent:j(D,k.grossRevenue)}}),Ze=Array.from(g.values()).sort((k,D)=>k.label.localeCompare(D.label)),Ie=d.allTime.grossRevenue,Xe=d.allTime.capitalCost,Je=d.allTime.grossProfit,ue=Ie+w,Yt=Xe+I,et=d.allTime.salesCount+P,tt=ue-Yt,Qt=Number(i.opExpenses?.totalIdr??B)||0,Zt=tt-Qt,Xt=[{code:"HIVE",label:"Hive Gifting",salesCount:d.allTime.salesCount,grossRevenue:Ie,capitalCost:Xe,grossProfit:Je,marginPercent:j(Je,Ie),revenueSharePercent:j(Ie,ue)},{...h,revenueSharePercent:j(w,ue)}],G=i.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},nt=G.tokensIdr>0&&!W(i.weightedRates)?G.tokensIdr:Math.round((Number(G.tokensCount)||0)*o.tokenRateIdr),at=G.minecoinsIdr>0&&!W(i.weightedRates)?G.minecoinsIdr:Math.round((Number(G.minecoinsCount)||0)*o.minecoinRateIdr),it=G.brlIdr>0&&!W(i.weightedRates)?G.brlIdr:Math.round((Number(G.brlCount)||0)*o.brlRateIdr),st={...G,tokensIdr:nt,minecoinsIdr:at,brlIdr:it,totalIdr:nt+at+it},ot=Number(i.bankBalance)||0,Oe=ot+st.totalIdr;return{...i,weightedRates:o,assetValuation:st,netWorth:Oe,performance:{range:n,label:rn(n,s),grossRevenue:ne,capitalCost:Se,opCost:B,grossProfit:We,netProfit:Ye,marginPercent:j(Ye,ne),salesCount:Ne,aov:Kt},chartBuckets:Ze.length>0?Ze:i.chartBuckets||[],monthlyMatrix:Wt,categories:Xt,ratios:{...i.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:et>0?Math.round(ue/et):0,grossMargin:j(tt,ue),netMargin:j(Zt,ue),cashLiquidityRatio:Oe>0?j(ot,Oe):i.ratios?.cashLiquidityRatio||0},eraBreakdown:d,eraReconciled:!0}}var ln=new Set(["HIVE_SALE","REFUND_REVERSAL"]),yt=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],qe=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],vt=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],dn={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},ve=[{value:"QRIS",label:"QRIS"},{value:"DANA",label:"DANA"},{value:"GOPAY",label:"GOPAY"},{value:"BANK",label:"BANK"}],cn=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],pn=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],un={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function O(t){let e=Math.round(Number(t)||0);return e>0?e:0}function gt(t){let e=Number(t)||0;return e>0?Math.round(e*100)/100:0}function Me(t,e){if(!t)return"-";return`${t>0?"+":"-"}${e(Math.abs(t))}`}function _e(t){if(!t)return"COIN_SALE";if(yt.some((e)=>e.id===t))return t;return dn[String(t).toLowerCase()]||"COIN_SALE"}function Ve(t=[],e=[],n="filter"){let s=new Map;for(let o of[...t,...e]){let r=String(o?.gamertag||"").trim();if(!r||s.has(r.toLowerCase()))continue;s.set(r.toLowerCase(),{gamertag:r,status:String(o?.status||"ACTIVE").toUpperCase()})}let a=Array.from(s.values()).sort((o,r)=>{let d=o.status==="RETIRED"||o.status==="BANNED"?1:0,c=r.status==="RETIRED"||r.status==="BANNED"?1:0;if(d!==c)return d-c;return o.gamertag.localeCompare(r.gamertag)}),i=n==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let o of a){let r=o.status==="RETIRED"||o.status==="BANNED";i.push({value:o.gamertag,label:n==="filter"?`Account: ${o.gamertag}${r?` (${o.status})`:""}`:`${o.gamertag}${r?` (${o.status})`:""}`})}return i}function fn(t){let e=String(t||"").trim();if(!e)return;let n=/^\d{4}-\d{2}-\d{2}$/.test(e)?`${e}T12:00:00+07:00`:e,s=new Date(n);if(Number.isNaN(s.getTime()))throw Error("Invalid backdate selected");return s.toISOString()}function mn(t){let e=String(t||"").trim();if(!e||e==="__NONE__"||e==="ALL"||e==="-")return null;return e}function gn(t,e={}){let n=_e(t),s=fn(e.backdate),a=mn(e.accountName),i=e.paymentChannel?String(e.paymentChannel).toUpperCase():null,o=s?{occurredAt:s}:{};switch(n){case"COIN_SALE":{let r=String(e.itemName||"").trim()||"Minecoins",d=String(e.buyer||"").trim()||null,c=String(e.recipient||"").trim()||d,p=O(e.cashIn),m=O(e.cashOut),v=O(e.minecoinsIn),g=O(e.minecoinsOut),b=O(e.capitalCostIdr),h=String(e.description||"").trim()||`${r}${d?` -> ${d}`:""}`;return{...o,type:"COIN_SALE",description:h,buyer:d,recipient:c,itemName:r,accountName:a,paymentChannel:i||"QRIS",cashIn:p,cashOut:m,minecoinsIn:v,minecoinsOut:g,...m===0&&b>0?{capitalCostIdr:b}:{}}}case"FX_DEPOSIT":{let r=gt(e.fxIn),d=O(e.cashOut),c=String(e.description||"").trim()||`DEPOSIT BRL (R$ ${r})`;return{...o,type:"FX_DEPOSIT",description:c,accountName:a,paymentChannel:i||"BANK",fxCurrency:"BRL",fxIn:r,cashOut:d}}case"MINECOIN_BUY":{let r=O(e.minecoinsIn),d=gt(e.fxOut),c=O(e.cashOut),p=String(e.description||"").trim()||`Buy ${x(r)} Minecoins`;return{...o,type:"MINECOIN_BUY",description:p,accountName:a,minecoinsIn:r,cashOut:c,fxCurrency:d>0?"BRL":null,fxOut:d}}case"TOKEN_CONVERT":{let r=O(e.tokensIn),d=O(e.minecoinsOut),c=String(e.description||"").trim()||`${r} gift tokens`;return{...o,type:"TOKEN_CONVERT",description:c,accountName:a,tokensIn:r,minecoinsOut:d}}case"GIVEAWAY":{let r=O(e.tokensOut),d=O(e.cashOut),c=O(e.capitalCostIdr),p=String(e.recipient||"").trim()||null,m=String(e.description||"").trim()||"Giveaway / Promo";return{...o,type:"GIVEAWAY",description:m,accountName:a,recipient:p,tokensOut:r,cashOut:d,...c>0?{capitalCostIdr:c}:{}}}case"OP_COST":{let r=O(e.cashOut),d=O(e.minecoinsOut),c=String(e.description||"").trim()||"OP Cost";return{...o,type:"OP_COST",description:c,accountName:a,paymentChannel:i,cashOut:r,minecoinsOut:d}}case"PRIVE":{let r=O(e.cashOut),d=String(e.description||"").trim()||"Prive Withdrawal";return{...o,type:"PRIVE",description:d,accountName:a,paymentChannel:i||"BANK",cashOut:r}}case"BANK_ADJUST":{let r=e.adjustKind||"CASHBACK_INTEREST",d=O(e.amount),c=r==="BANK_OUT",p=r==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":r==="BANK_IN"||r==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",m=p==="CAPITAL_INJECTION"?"Capital Injection":p==="BANK_ADJUSTMENT"?c?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...o,type:p,description:String(e.description||"").trim()||m,accountName:a,paymentChannel:i||"BANK",cashIn:c?0:d,cashOut:c?d:0}}case"TOKEN_WRITE_OFF":{let r=O(e.tokensOut),d=O(e.capitalCostIdr),c=String(e.description||"").trim()||"Token Write-Off";return{...o,type:"TOKEN_WRITE_OFF",description:c,accountName:a,tokensOut:r,...d>0?{capitalCostIdr:d}:{}}}}}function Be(t,e){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${t.map((n)=>`<button type="button" data-${e}="${l(n.id)}" class="btn btn-sm btn-secondary btn-pill mono">${l(n.label)}</button>`).join("")}
      </div>
    `}function yn(t){let e=_e(t.mode),n=Ve(t.accounts||[],[],"picker"),s=t.accountName||n.find((r)=>r.value!=="__NONE__")?.value||"__NONE__",a=t.paymentChannel||(e==="FX_DEPOSIT"||e==="PRIVE"?"BANK":"QRIS"),i=Number(t.rates?.tokenRateIdr)||U.tokenRateIdr,o="";if(e==="COIN_SALE")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${Be(qe,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${l(t.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${l(t.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${l(t.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${l(t.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${l(t.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${l(t.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${l(t.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${S({id:"ql-channel",options:ve,value:a,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${S({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(e==="FX_DEPOSIT")o=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${l(t.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${l(t.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${l(t.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${S({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${S({id:"ql-channel",options:ve,value:a,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(e==="MINECOIN_BUY")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${Be(qe,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${l(t.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${l(t.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${l(t.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${l(t.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${S({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
          </div>
        `;else if(e==="TOKEN_CONVERT")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${Be(vt,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${l(t.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${l(t.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${l(t.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${S({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
          </div>
        `;else if(e==="GIVEAWAY")o=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${l(t.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${l(t.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${l(t.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${l(t.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${S({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${l(x(Math.round(i)))} / tok).
          </div>
        `;else if(e==="OP_COST")o=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${l(t.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${l(t.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${l(t.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${S({id:"ql-channel",options:ve,value:a,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${S({id:"ql-account",options:n,value:"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(e==="PRIVE")o=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${l(t.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${l(t.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${S({id:"ql-channel",options:ve,value:a,action:"ql-set-channel"})}
          </div>
        `;else if(e==="BANK_ADJUST"){let r=t.adjustKind||"CASHBACK_INTEREST";o=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${F({options:cn,value:r,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${l(t.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${l(t.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${S({id:"ql-channel",options:ve,value:a,action:"ql-set-channel"})}
          </div>
        `}else if(e==="TOKEN_WRITE_OFF")o=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${l(t.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${l(t.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${S({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${l(t.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
            </label>
          </div>
        `;return`
      <div class="modal-panel" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Quick Log Ledger Entry</h3>
            <div style="font-size:11.5px;color:var(--text-muted);">Double-entry journal synced directly to Zwush Vault</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${yt.map((r)=>`<button type="button" data-ql-mode="${l(r.id)}" class="btn btn-sm btn-pill ${e===r.id?"btn-primary":"btn-secondary"}">${l(r.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${o}
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Backdate Entry (optional — defaults to now)</span>
            <input id="ql-backdate" type="date" class="field-input mono" value="${l(t.backdate??"")}" />
          </label>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function vn(t,e,n){let s=(a,i)=>{let o=t.querySelector(a);if(o)o.value=String(i)};if(e==="COIN_SALE")if(s("#ql-item",n.itemName),s("#ql-cash-out",n.idrCost),n.fxOut>0)s("#ql-mc-in",0),s("#ql-mc-out",n.minecoins);else s("#ql-mc-in",n.minecoins),s("#ql-mc-out",n.minecoins),s("#ql-cap-cost","");else if(e==="MINECOIN_BUY")s("#ql-mc-in",n.minecoins),s("#ql-cash-out",n.idrCost),s("#ql-fx-out",n.fxOut),s("#ql-desc",n.fxOut>0?`Buy ${x(n.minecoins)} Minecoins (BRL)`:`Buy ${x(n.minecoins)} Minecoins`)}function bn(t,e){let n=(s,a)=>{let i=t.querySelector(s);if(i)i.value=String(a)};n("#ql-tok-in",e.tokens),n("#ql-mc-out",e.minecoinsOut),n("#ql-desc",e.description)}function be(t,e="COIN_SALE"){let{state:n}=t,a=Ve(n.accounts||[],n.financeSummary?.accountWallets||[],"picker").find((r)=>r.value!=="__NONE__")?.value||"__NONE__",i={mode:_e(e),accounts:n.accounts||[],accountName:a,paymentChannel:"QRIS",adjustKind:"CASHBACK_INTEREST",backdate:"",rates:n.ledgerRates||n.financeSummary?.weightedRates||null},o=()=>{let r=yn(i);H(r,(d)=>{let c=V(d,(v,g)=>{if(v==="ql-set-account")i.accountName=g;if(v==="ql-set-channel")i.paymentChannel=g});Z(d,"ql-adjust-kind",(v)=>{i.adjustKind=v;let g=d.querySelector("#ql-desc");if(g){let b={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};g.value=b[v]||g.value}}),d.querySelectorAll("[data-ql-mode]").forEach((v)=>{v.addEventListener("click",()=>{i.mode=v.getAttribute("data-ql-mode"),i.backdate=d.querySelector("#ql-backdate")?.value||"",i.paymentChannel=i.mode==="FX_DEPOSIT"||i.mode==="PRIVE"?"BANK":"QRIS",o()})}),d.querySelectorAll("[data-mc-preset]").forEach((v)=>{v.addEventListener("click",()=>{let g=qe.find((b)=>b.id===v.getAttribute("data-mc-preset"));if(!g)return;if(vn(d,i.mode,g),i.mode==="COIN_SALE"&&g.fxOut>0){let b=Number(i.rates?.minecoinRateIdr)||U.minecoinRateIdr,h=d.querySelector("#ql-cap-cost");if(h)h.value=String(Math.round(g.minecoins*b))}u(`Applied ${g.label}`,"info")})}),d.querySelectorAll("[data-tok-preset]").forEach((v)=>{v.addEventListener("click",()=>{let g=vt.find((b)=>b.id===v.getAttribute("data-tok-preset"));if(!g)return;bn(d,g),u(`Applied ${g.label}`,"info")})});let p=d.querySelector("#ql-form"),m=d.querySelector("#ql-submit");return p?.addEventListener("submit",async(v)=>{v.preventDefault();let g=(h)=>d.querySelector(h)?.value??"",b;try{b=gn(i.mode,{accountName:i.accountName,paymentChannel:i.paymentChannel,adjustKind:i.adjustKind,backdate:g("#ql-backdate"),buyer:g("#ql-buyer"),itemName:g("#ql-item"),description:g("#ql-desc"),recipient:g("#ql-recipient"),cashIn:g("#ql-cash-in"),cashOut:g("#ql-cash-out"),fxIn:g("#ql-fx-in"),fxOut:g("#ql-fx-out"),minecoinsIn:g("#ql-mc-in"),minecoinsOut:g("#ql-mc-out"),tokensIn:g("#ql-tok-in"),tokensOut:g("#ql-tok-out"),capitalCostIdr:g("#ql-cap-cost"),amount:g("#ql-amount")})}catch(h){u(h?.message||"Invalid input","error");return}if(b.type==="GIVEAWAY"&&b.tokensOut<=0&&b.cashOut<=0){u("Enter tokens out or cash out for giveaway","error");return}if(b.type==="OP_COST"&&b.cashOut<=0&&b.minecoinsOut<=0){u("Enter cash out or minecoins out for OP cost","error");return}m.disabled=!0;try{let h=await E("/api/admin/ledger",b);T();let w=h?.entry?.orderId||h?.entry?.type||"Entry";if(u(`Saved ${w}`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(h){u(h?.message||"Failed saving ledger entry","error"),m.disabled=!1}}),c})};o()}async function Fe(t,e={}){let{state:n}=t,s=new URLSearchParams;if(n.ledgerAccountFilter&&n.ledgerAccountFilter!=="ALL")s.set("account",n.ledgerAccountFilter);if(n.ledgerTypeFilter&&n.ledgerTypeFilter!=="ALL")s.set("type",n.ledgerTypeFilter);if(s.set("showTryHistory",n.ledgerShowTryHistory?"true":"false"),n.ledgerSearch&&n.ledgerSearch.trim())s.set("search",n.ledgerSearch.trim());s.set("page",String(n.ledgerPage||1)),s.set("limit","25");let a=await C(`/api/admin/ledger?${s.toString()}`,e);if(n.ledgerEntries=Array.isArray(a.entries)?a.entries:[],n.ledgerPagination=a.pagination||{page:1,limit:25,total:0,totalPages:1},a.rates)n.ledgerRates=a.rates;return a}function hn(t){if(!t||t.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return t.map((e)=>{let n=(Number(e.cashIn)||0)-(Number(e.cashOut)||0),s=Math.round(((Number(e.fxIn)||0)-(Number(e.fxOut)||0))*100)/100,a=(Number(e.minecoinsIn)||0)-(Number(e.minecoinsOut)||0),i=(Number(e.tokensIn)||0)-(Number(e.tokensOut)||0),o=e.fxCurrency==="TRY"&&s!==0,r=e.fxCurrency==="BRL"&&s!==0,d=un[e.type]||{label:e.type,cls:"badge-muted"},c=ln.has(e.type)&&Boolean(e.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${d.cls}">${l(d.label)}</span>
                    ${e.orderId?`<strong class="mono" style="font-size:12px;">${l(e.orderId)}</strong>`:""}
                    ${o?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${r?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${l(e.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${l(M(e.occurredAt))}
                    ${e.recipient?` &middot; &rarr; ${l(e.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${n>0?"var(--success)":n<0?"var(--danger)":"var(--text-muted)"};">
                  ${l(Me(n,y))}
                </td>
                <td class="num-right mono" style="color:${r?"var(--success)":"var(--text-muted)"};">
                  ${s===0?"-":`${s>0?"+":"-"}${l(x(Math.abs(s)))} ${l(e.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${a>0?"var(--accent-text)":a<0?"var(--warning)":"var(--text-muted)"};">
                  ${l(Me(a,x))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${i>0?"var(--success)":i<0?"var(--danger)":"var(--text-muted)"};">
                  ${l(Me(i,x))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${l(e.accountName||"-")}</div>
                  ${e.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${l(e.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${c?'<span style="font-size:11px;color:var(--text-muted);">Auto</span>':`<button type="button" data-ledger-del="${l(e.id)}" class="btn btn-sm btn-danger" title="Delete manual entry">Del</button>`}
                </td>
              </tr>
            `}).join("")}function bt(t){let{state:e}=t,n=Ve(e.accounts||[],e.financeSummary?.accountWallets||[],"filter"),s=e.ledgerRates||e.financeSummary?.weightedRates,a=De(s),i=e.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},o=e.ledgerEntries||[];return`
      <div id="ledger-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Inventory &amp; Cash Ledger</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Tracks Bank Cash, BRL (Active), TRY (History), Minecoins &amp; Gift Tokens</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-seed-dec12-brazil" class="btn btn-sm btn-secondary btn-pill">
              Log Dec 12 Brazil Batch
            </button>
            <button type="button" id="btn-refresh-ledger" class="btn btn-sm btn-secondary btn-pill">
              ${A.refresh}<span>${e.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${A.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        ${a?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Weighted BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${y(a.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Weighted Minecoin Rate</span>
                       <strong class="mono">Rp ${l(Number(a.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Weighted Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${l(Number(a.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="width:240px;">
              ${S({id:"ledger-account",options:n,value:e.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
              ${L({id:"switch-try-history",checked:Boolean(e.ledgerShowTryHistory),label:"Show TRY History"})}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${F({options:pn,value:e.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${l(e.ledgerSearch||"")}"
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
                ${hn(o)}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${i.page} of ${i.totalPages} &middot; ${x(i.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${i.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${i.page>=i.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function ht(t,e){let n=t.querySelector("#ledger-view-root");if(!n)return()=>{};let s=null,a=async()=>{let r=typeof document<"u"?document.activeElement:null,d=r?.id==="ledger-search-input",c=d?r.selectionStart:null,p=d?r.selectionEnd:null;e.state.ledgerLoading=!0;try{await Fe(e)}catch(m){u(m?.message||"Failed loading ledger","error")}finally{if(e.state.ledgerLoading=!1,e.render(),d){let m=t.querySelector("#ledger-search-input");if(m){if(m.focus(),c!==null&&p!==null)m.setSelectionRange(c,p)}}}},i=V(n,(r,d)=>{if(r==="set-ledger-account")e.state.ledgerAccountFilter=d,e.state.ledgerPage=1,a()});return n.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{be(e,"COIN_SALE")}),n.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{q({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let r of ft)await E("/api/admin/ledger",r);if(u("Logged Dec 12 Brazil batch (5 entries)","success"),typeof e.refreshDashboardData==="function")await e.refreshDashboardData({quiet:!0});else await a()}})}),n.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{a()}),n.querySelector("#switch-try-history")?.addEventListener("click",()=>{e.state.ledgerShowTryHistory=!e.state.ledgerShowTryHistory,e.state.ledgerPage=1,a()}),Z(n,"ledger-type",(r)=>{e.state.ledgerTypeFilter=r,e.state.ledgerPage=1,a()}),n.querySelector("#ledger-search-input")?.addEventListener("input",(r)=>{e.state.ledgerSearch=r.target.value,e.state.ledgerPage=1,clearTimeout(s),s=setTimeout(()=>{a()},280)}),n.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((e.state.ledgerPage||1)>1)e.state.ledgerPage-=1,a()}),n.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{let r=e.state.ledgerPagination?.totalPages||1;if((e.state.ledgerPage||1)<r)e.state.ledgerPage=(e.state.ledgerPage||1)+1,a()}),n.querySelectorAll("[data-ledger-del]").forEach((r)=>{r.addEventListener("click",()=>{let d=r.getAttribute("data-ledger-del"),c=(e.state.ledgerEntries||[]).find((p)=>p.id===d);if(!c)return;q({title:"Delete Manual Ledger Entry?",message:`Removes "${c.description}" (${M(c.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await oe(`/api/admin/ledger/${encodeURIComponent(d)}`),u("Ledger entry deleted","info"),typeof e.refreshDashboardData==="function")await e.refreshDashboardData({quiet:!0});else await a()}})})}),()=>{clearTimeout(s),i()}}function J(t){return mt(t?.financeSummary||null,t?.orders||[],t?.financeRange||"all")}var xn=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],wn=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],En=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function $n(t="all"){return{range:t,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function xt(t){if(t>=1e6)return`${(t/1e6).toFixed(1)}M`;if(t>=1000)return`${Math.round(t/1000)}k`;return String(Math.round(t))}function Sn(t,e){if(!t||t.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(e!==null&&e!==void 0&&t[e])return{...t[e],idx:e};let n=0;for(let s=1;s<t.length;s++)if((t[s].revenue||0)>=(t[n].revenue||0))n=s;return{...t[n],idx:n}}function wt(t){let e=Number(t.revenue)||0,n=Number(t.netProfit)||0,s=e>0?Math.round(n/e*100):0;return`
      <span><strong>${l(t.label)}</strong> &middot; ${x(t.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${y(e)}</strong> &middot;
        <span style="color:${n>=0?"var(--success)":"var(--danger)"};">Net <strong>${y(n)}</strong> (${s}%)</span>
      </span>
    `}function In(t,e){let n=Array.isArray(t)&&t.length>0?t:[{label:"-",revenue:0,netProfit:0,sales:0}],s=Math.max(1e5,...n.map((b)=>Math.max(0,Number(b.revenue)||0))),a=n.length>14?30:48,i=Math.max(520,62+n.length*a),o=198,r=48,d=30,c=152,p=(i-48-12)/n.length,m=Math.max(6,Math.min(15,Math.floor(p*0.34))),v=Math.max(24,Math.floor(p*0.92)),g=Sn(n,e);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${i} 198" style="width:100%;min-width:${Math.min(i,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${i-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${i-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${i-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${l(xt(s))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${l(xt(s/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${n.map((b,h)=>{let w=48+p*h+p/2,I=Math.max(0,Number(b.revenue)||0),P=Number(b.netProfit)||0,B=I>0?Math.max(6,Math.round(I/s*152)):3,Q=P>0?Math.max(6,Math.round(P/s*152)):3,ne=g.idx===h&&e!==null&&e!==void 0,Se=P<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${h}" style="cursor:pointer;">
                        <rect data-chart-bg="${h}" x="${w-v/2}" y="10" width="${v}" height="162" rx="8" fill="${ne?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${w-m-1.5}" y="${166-B}" width="${m}" height="${B}" rx="3" fill="var(--accent)" opacity="${I>0?0.92:0.24}"/>
                        <rect x="${w+1.5}" y="${166-Q}" width="${m}" height="${Q}" rx="3" fill="${Se}" opacity="${P!==0?0.92:0.24}"/>
                        <text x="${w}" y="190" text-anchor="middle" fill="${ne?"var(--accent-text)":"var(--text-muted)"}" font-size="${n.length>20?"9.5":"11"}" font-weight="700">${l(b.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${wt(g)}
        </div>
      </div>
    `}async function me(t,e={}){let{state:n}=t,s=n.financeRange||"all",a=await C(`/api/admin/finance/summary?range=${encodeURIComponent(s)}`,e);if(a.summary){n.financeSummary=a.summary,n.ledgerRates=a.summary.weightedRates||n.ledgerRates;let i=a.summary.monthlyMatrix||[];if(i.length>0&&(!n.priveMonth||!i.some((o)=>o.month===n.priveMonth)))n.priveMonth=i[0].month}return a}async function he(t,e={}){let{state:n}=t,s=new URLSearchParams;if(s.set("range",n.financeRange||"all"),s.set("category",n.txCategoryFilter||"ALL"),s.set("method",n.txMethodFilter||"ALL"),n.txSearch&&n.txSearch.trim())s.set("search",n.txSearch.trim());s.set("page",String(n.txPage||1)),s.set("limit","25");let a=await C(`/api/admin/finance/transactions?${s.toString()}`,e);return n.txItems=Array.isArray(a.items)?a.items:[],n.txPagination=a.pagination||{page:1,limit:25,total:0,totalPages:1},a}function He(t){let{state:e}=t,n=e.financeRange||"all",s=J(e),a=s?.performance||$n(n),i=s?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
            <div style="font-size:12px;color:var(--text-muted);">${l(a.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${xn.map((o)=>{let r=n===o.key;return`<button type="button" data-set-range="${o.key}" aria-pressed="${r?"true":"false"}" class="btn btn-sm btn-pill ${r?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${o.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${y(a.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${y(a.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${y(a.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${a.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${y(a.netProfit)} <span style="font-size:12px;">(${a.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${x(a.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${y(a.aov)})</span>
            </div>
          </div>
        </div>

        ${In(i,e.activeChartIdx)}
      </div>
    `}function je(t,e,n){t.querySelectorAll("[data-set-range]").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-set-range");if(!i||i===e.state.financeRange)return;e.state.financeRange=i,e.state.activeChartIdx=null,e.state.txPage=1,e.state.financeLoading=!0;try{let o=[me(e)];if(typeof n==="function")o.push(n());await Promise.all(o)}catch(o){u(o?.message||"Failed loading range data","error")}finally{e.state.financeLoading=!1,e.render()}})});let s=(a)=>{let i=J(e.state)?.chartBuckets||[];if(!i[a])return;e.state.activeChartIdx=a;let o=t.querySelector("#chart-readout-bar");if(o)o.innerHTML=wt({...i[a],idx:a});t.querySelectorAll("[data-chart-bg]").forEach((r)=>{let d=Number(r.getAttribute("data-chart-bg"));r.setAttribute("fill",d===a?"var(--accent-soft)":"transparent")})};t.querySelectorAll("[data-chart-idx]").forEach((a)=>{let i=Number(a.getAttribute("data-chart-idx"));a.addEventListener("click",()=>s(i)),a.addEventListener("mouseenter",()=>s(i))})}function An(t){let e=t?.eraBreakdown?.eras||[{..._.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{..._.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{..._.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">3-Era Historical Cost Basis &amp; Margin Breakdown</h3>
            <div style="font-size:12px;color:var(--text-muted);">Transparent COGS by procurement era across all fulfilled HIVE orders</div>
          </div>
          ${Boolean(t?.eraBreakdown?.allTime?.salesCount>0)?`<span class="badge badge-success mono">${x(t.eraBreakdown.allTime.salesCount)} orders &middot; ${x(t.eraBreakdown.allTime.tokensSold)} tok &middot; ${t.eraBreakdown.allTime.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${e.map((s)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${s.badgeCls}">${l(s.shortLabel)}</span>
                        <span class="mono" style="font-size:11.5px;color:var(--text-muted);">${l(s.periodLabel)}</span>
                      </div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${l(s.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${x(s.salesCount)} &middot; ${x(s.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${y(s.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${y(s.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${s.grossProfit>=0?"var(--success)":"var(--danger)"};">${y(s.grossProfit)} (${s.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function kn(t){let e=t?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},n=Number(t?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:n>0?`${e.roi}%`:"INFINITE",sub:n>0?`On ${y(n)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:n>0?`${e.capitalMultiplier}x`:"INFINITE",sub:n>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${e.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:y(e.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${e.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${e.netMargin}%`,sub:"After OP & promo",color:e.netMargin>=0?"var(--success)":"var(--danger)"}].map((a)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${l(a.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${a.color};margin-top:3px;">${l(a.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${l(a.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function Cn(t){let e=(t?.categories||[]).filter((s)=>s.code==="HIVE"||s.code==="COIN");return`
      <div class="grid-2">
        ${(e.length>0?e:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((s)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${s.code==="HIVE"?"badge-accent":"badge-success"}">${l(s.code)}</span>
                        <strong style="font-size:14px;">${l(s.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${x(s.salesCount)} sales &middot; ${s.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${y(s.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${y(s.capitalCost)}</span>
                      <strong style="color:var(--success);">+${y(s.grossProfit)} (${s.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function Rn(t){let e=t?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${y(e.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${x(e.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${y(e.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${x(e.tokenWriteOffTokens)} tok (${e.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${y(t?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!e.items||e.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${e.items.map((n)=>`
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${n.type==="OP_COST"?"badge-danger":"badge-warning"}">${n.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${l(n.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${l(M(n.occurredAt))}
                                    ${n.accountName?` &middot; ${l(n.accountName)}`:""}
                                    ${n.recipient?` &middot; &rarr; ${l(n.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${y(n.costIdr)}</strong>
                                  ${n.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${x(n.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Nn(t,e){let n=t.txItems||[],s=t.txPagination||{page:1,limit:25,total:0,totalPages:1},a=e?.weightedRates,i=a&&!W(a)?Number(a.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${F({options:wn,value:t.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${S({id:"tx-method",options:En,value:t.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${l(t.txSearch||"")}"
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
              ${n.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':n.map((o)=>{let d=o.category==="HIVE"&&(!o.capitalCostIdr||o.capitalCostIdr<=0)?X({id:o.orderId,createdAt:o.occurredAt,tokenCost:o.tokenCost,totalNominal:o.grossRevenue},i):null,c=d?d.cogsIdr:o.capitalCostIdr,p=d?d.profitIdr:o.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${l(o.orderId)}</strong>
                                        <span class="badge ${o.category==="HIVE"?"badge-accent":"badge-success"}">${l(o.category)}</span>
                                        ${d?`<span class="badge ${d.era.badgeCls}">${l(d.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${l(M(o.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${l(o.buyer)}</strong>
                                      ${o.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${l(o.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${l(o.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${o.accountName?l(o.accountName):"-"}
                                        ${o.tokenCost>0?` &middot; ${x(o.tokenCost)} tok`:""}
                                        ${o.minecoinsOut>0?` &middot; ${x(o.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${l(o.paymentChannel)}</td>
                                    <td class="num-right mono">${y(o.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${y(c)}</td>
                                    <td class="num-right mono" style="color:${p>=0?"var(--success)":"var(--danger)"};font-weight:800;">${y(p)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${s.page} of ${s.totalPages} &middot; ${x(s.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${s.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${s.page>=s.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function Et(t){let{state:e}=t,n=J(e);return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Finance &amp; Analytics</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">HIVE orders auto-sync with 3-era cost basis &middot; manual sales are COIN only</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${A.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${A.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${He(t)}
        ${An(n)}
        ${kn(n)}
        ${Cn(n)}
        ${Rn(n)}
        ${Nn(e,n)}
      </div>
    `}function $t(t,e){let n=t.querySelector("#finance-view-root");if(!n)return()=>{};let s=null,a=async()=>{let o=typeof document<"u"?document.activeElement:null,r=o?.id==="tx-search-input",d=r?o.selectionStart:null,c=r?o.selectionEnd:null;e.state.txLoading=!0;try{await he(e)}catch(p){u(p?.message||"Failed loading transactions","error")}finally{if(e.state.txLoading=!1,e.render(),r){let p=t.querySelector("#tx-search-input");if(p){if(p.focus(),d!==null&&c!==null)p.setSelectionRange(d,c)}}}};je(n,e,()=>he(e));let i=V(n,(o,r)=>{if(o==="set-tx-method")e.state.txMethodFilter=r,e.state.txPage=1,a()});return Z(n,"tx-category",(o)=>{e.state.txCategoryFilter=o,e.state.txPage=1,a()}),n.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await Promise.all([me(e),he(e)]),u("Finance synced","success")}catch(o){u(o?.message||"Failed syncing finance","error")}finally{e.state.financeLoading=!1,e.render()}}),n.querySelectorAll("[data-open-quicklog]").forEach((o)=>{o.addEventListener("click",()=>{be(e,o.getAttribute("data-open-quicklog"))})}),n.querySelector("#tx-search-input")?.addEventListener("input",(o)=>{e.state.txSearch=o.target.value,e.state.txPage=1,clearTimeout(s),s=setTimeout(()=>{a()},280)}),n.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((e.state.txPage||1)>1)e.state.txPage-=1,a()}),n.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let o=e.state.txPagination?.totalPages||1;if((e.state.txPage||1)<o)e.state.txPage=(e.state.txPage||1)+1,a()}),()=>{clearTimeout(s),i()}}var ee=50,Tn=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function ge(t){if(!t)return!1;return t.status==="REFUND_REQUESTED"||Boolean(t.refundRequestedAt)&&t.status!=="REFUNDED"&&t.status!=="SUCCESS"}function It(t){if(!t)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(t.status)||ge(t)}function xe(t=[]){return t.filter(It).length}var St={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function At(t){let e=[fe(t.status)];if(ge(t)&&t.status!=="REFUND_REQUESTED")e.push('<span class="badge badge-danger">REFUND REQ</span>');return e.join("")}function On(t){let e=t.orderFilter||"ALL",n=(t.orderSearch||"").trim().toLowerCase(),s=t.orderSort||"NEEDS_FIRST";return[...t.orders.filter((i)=>{if(e==="NEEDS_ACTION"){if(!It(i))return!1}else if(e==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(i.status))return!1}else if(e==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(i.status))return!1}else if(e==="REFUND_REQUESTED"){if(!ge(i))return!1}else if(e!=="ALL"&&i.status!==e)return!1;if(n){if(![i.id,i.gamertag,i.itemName,i.platformUserId,i.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(n))return!1}return!0})].sort((i,o)=>{let r=new Date(i.createdAt||0).getTime()||0,d=new Date(o.createdAt||0).getTime()||0;if(s==="HIGHEST")return(Number(o.totalNominal)||0)-(Number(i.totalNominal)||0)||d-r;if(s==="NEEDS_FIRST"){let c=ge(i)&&i.status!=="REFUND_REQUESTED"?2:St[i.status]||9,p=ge(o)&&o.status!=="REFUND_REQUESTED"?2:St[o.status]||9;return c-p||d-r}return d-r})}function Ln(t){let e=[],n=t.status;if(n==="PENDING_PAYMENT")e.push(`<button type="button" data-order-act="paid" data-order-id="${l(t.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),e.push(`<button type="button" data-order-act="cancel" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))e.push(`<button type="button" data-order-act="retry" data-order-id="${l(t.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),e.push(`<button type="button" data-order-act="fixtag" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),e.push(`<button type="button" data-order-act="complete" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((ge(t)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(n))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(n))e.push(`<button type="button" data-order-act="refund" data-order-id="${l(t.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))e.push(`<button type="button" data-order-act="cancel" data-order-id="${l(t.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(n==="SUCCESS")e.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>');return e.join("")}function kt(t){let e=t?.ledgerRates||t?.financeSummary?.weightedRates;if(!e||W(e))return null;return Number(e.tokenRateIdr)||null}function Ct(t,e){if(!t)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let n=Boolean(e.orderActionSilent),s=X(t,kt(e));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${l(t.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${l(t.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${s.era.badgeCls}">${l(s.era.shortLabel)}</span>
          ${At(t)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${l(t.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${l(t.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${l(t.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${l(t.uniqueCode)})</span>
          <strong class="mono">${y(t.totalNominal)}</strong>
        </div>
        ${t.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${l(t.voucherCode)} (-${y(t.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(t.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${l(s.sourceLabel)})</span>
          <span class="mono">${y(s.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${s.profitIdr>=0?"var(--success)":"var(--danger)"};">${y(s.profitIdr)} (${s.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${l(M(t.createdAt))}</span>
        </div>
      </div>

      ${t.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${l(t.failureReason)}</div>`:""}
      ${t.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${l(M(t.refundRequestedAt))}): ${l(t.refundRequestedReason)}</div>`:""}
      ${t.refundNote||t.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${t.refundNote?`Refund Note: ${l(t.refundNote)}`:`Cancel Reason: ${l(t.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${L({id:"switch-order-silent",checked:n,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);">
        ${Ln(t)}
      </div>
    `}function Rt(t){let e=On(t),n=Math.max(ee,Number(t.orderVisibleCount)||ee),s=e.slice(0,n),a=e.find((r)=>r.id===t.selectedOrderId)||s[0]||null;if(a&&t.selectedOrderId!==a.id)t.selectedOrderId=a.id;if(e.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let i=kt(t),o=Math.max(0,e.length-s.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${x(s.length)} of ${x(e.length)} matching orders</span>
            <span class="mono">Total loaded: ${x((t.orders||[]).length)}</span>
          </div>
          ${s.map((r)=>{let d=a&&a.id===r.id,c=X(r,i);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${d?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${l(r.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${l(r.id)}</strong>
                            ${At(r)}
                            <span class="badge ${c.era.badgeCls}">${l(c.era.shortLabel)}</span>
                            <span class="badge badge-muted">${l(r.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${l(r.itemName)} &rarr; <span style="color:var(--accent-text);">${l(r.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${l(M(r.createdAt))} &middot; ${l(r.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${y(r.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(r.tokenCost||0)} tok &middot; COGS ${y(c.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${c.profitIdr>=0?"var(--success)":"var(--danger)"};">${c.profitIdr>=0?"+":""}${y(c.profitIdr)} (${c.marginPercent}%)</div>
                        </div>
                      </div>
                      ${r.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${l(r.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${l(r.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${o>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,o)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${x(e.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${Ct(a,t)}
        </div>
      </div>
    `}async function Y(t,e={}){let n=await C("/api/orders?limit=1000",e);return t.state.orders=Array.isArray(n.orders)?n.orders:[],t.state.orders}function Nt(t){let{state:e}=t,n=xe(e.orders),s=[{value:"ALL",label:`All (${e.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${n})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],a=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${A.refresh}<span>${e.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${F({options:s,value:e.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${l(e.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:230px;">
            ${S({id:"order-sort",options:a,value:e.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${Rt(e)}
        </div>
      </div>
    `}function Pn(t,e){let n=Boolean(e.state.orderActionSilent),s=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${l(t.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${l(t.itemName)}</strong> &middot; Current: <strong class="mono">${l(t.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${l(t.gamertag)}"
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
    `;H(s,(a)=>{let i=a.querySelector("#edit-gamertag-input");i?.focus(),i?.select();let o=a.querySelector("#switch-fixtag-silent");o?.addEventListener("click",()=>{n=!n,o.setAttribute("aria-checked",n?"true":"false")});let r=a.querySelector("#edit-gamertag-form"),d=a.querySelector("#btn-save-gamertag");r?.addEventListener("submit",async(c)=>{c.preventDefault();let p=(i?.value||"").trim();if(!Tn.test(p)){u("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}d.disabled=!0;try{await E(`/api/orders/${encodeURIComponent(t.id)}/update-gamertag`,{gamertag:p,silent:n}),T(),u(`Updated gamertag for ${t.id} to ${p}`,"success"),await Y(e),e.render()}catch(m){u(m?.message||"Failed updating gamertag","error"),d.disabled=!1}})})}function zn(t,e){let n=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${Ct(t,e.state)}
      </div>
    `;H(n,(s)=>{s.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(a)=>{e.state.orderActionSilent=!e.state.orderActionSilent,a.currentTarget.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false")}),s.querySelectorAll("[data-order-act]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-order-act"),o=a.getAttribute("data-order-id");T(),Tt(o,i,e)})})})}async function Tt(t,e,n){let s=n.state.orders.find((i)=>i.id===t);if(!s)return;let a=Boolean(n.state.orderActionSilent);if(e==="fixtag"){Pn(s,n);return}if(e==="retry"){try{await E(`/api/orders/${encodeURIComponent(s.id)}/retry`,{silent:a}),u(`Order ${s.id} re-enqueued for gifting`,"success"),await Y(n),n.render()}catch(i){u(i?.message||"Retry failed","error")}return}if(e==="paid"){q({title:`Mark ${s.id} Paid?`,message:`This records manual payment for ${s.itemName} (${y(s.totalNominal)}) and queues gifting to ${s.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:i})=>{await E(`/api/orders/${encodeURIComponent(s.id)}/paid`,{silent:i}),u(`Order ${s.id} marked paid`,"success"),await Y(n),n.render()}});return}if(e==="complete"){q({title:`Complete ${s.id} Manually?`,message:`Marks ${s.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:i})=>{await E(`/api/orders/${encodeURIComponent(s.id)}/manual-complete`,{silent:i}),u(`Order ${s.id} marked SUCCESS`,"success"),await Y(n),n.render()}});return}if(e==="refund"){q({title:`Mark ${s.id} Refunded?`,message:`Marks ${s.id} (${y(s.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:i,silent:o})=>{await E(`/api/orders/${encodeURIComponent(s.id)}/refund`,{note:i||void 0,silent:o}),u(`Order ${s.id} marked REFUNDED`,"info"),await Y(n),n.render()}});return}if(e==="cancel")q({title:`Cancel ${s.id}?`,message:`Cancels order ${s.id} (${s.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:i,silent:o})=>{await E(`/api/orders/${encodeURIComponent(s.id)}/cancel`,{reason:i||"Cancelled by admin",force:!0,silent:o}),u(`Order ${s.id} cancelled`,"info"),await Y(n),n.render()}})}function Ot(t,e){let n=t.querySelector("#orders-view-root");if(!n)return()=>{};let s=n.querySelector("#orders-results"),a=()=>{if(s)s.innerHTML=Rt(e.state)},i=V(n,(c,p)=>{if(c==="set-order-sort")e.state.orderSort=p,e.state.orderVisibleCount=ee,a()});n.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{e.state.ordersLoading=!0,e.render();try{await Y(e),u("Orders synced","success")}catch(c){u(c?.message||"Failed loading orders","error")}finally{e.state.ordersLoading=!1,e.render()}}),n.querySelectorAll("[data-pill-action='order-filter']").forEach((c)=>{c.addEventListener("click",()=>{e.state.orderFilter=c.getAttribute("data-pill-val"),e.state.orderVisibleCount=ee,e.render()})}),n.querySelector("#order-search-input")?.addEventListener("input",(c)=>{e.state.orderSearch=c.target.value,e.state.orderVisibleCount=ee,a()});let d=(c)=>{let p=c.target.closest("[data-orders-more]");if(p){let h=p.getAttribute("data-orders-more");if(h==="ALL")e.state.orderVisibleCount=Math.max(ee,(e.state.orders||[]).length);else{let w=Math.max(ee,Number(e.state.orderVisibleCount)||ee);e.state.orderVisibleCount=w+(Number(h)||50)}a();return}let m=c.target.closest("[data-inspect-order]");if(m){let h=m.getAttribute("data-inspect-order");e.state.selectedOrderId=h;let w=e.state.orders.find((I)=>I.id===h);if(w)zn(w,e);return}let v=c.target.closest("[data-order-act]");if(v){let h=v.getAttribute("data-order-act"),w=v.getAttribute("data-order-id");Tt(w,h,e);return}let g=c.target.closest("[data-zw-switch='toggle-order-silent']");if(g){e.state.orderActionSilent=!e.state.orderActionSilent,g.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false");return}let b=c.target.closest("[data-select-order]");if(b&&!c.target.closest("button"))e.state.selectedOrderId=b.getAttribute("data-select-order"),a()};return s?.addEventListener("click",d),()=>{i(),s?.removeEventListener("click",d)}}var we=U;function ce(t){return Number(t||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Dn(t=[]){let e=(Array.isArray(t)?t:[]).slice(-12).map((r)=>Math.max(0,Number(r.revenue)||0));if(e.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let n=Math.max(1,...e),s=e.map((r,d)=>{let c=8+d/(e.length-1)*244,p=52-r/n*40;return{x:Math.round(c*10)/10,y:Math.round(p*10)/10}}),a=s.map((r,d)=>`${d===0?"M":"L"}${r.x},${r.y}`).join(" "),i=`${a} L252,58 L8,58 Z`,o=s[s.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${i}" fill="url(#zwSparkArea)"/>
        <path d="${a}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${o.x}" cy="${o.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function Ue(t,e){let n=Math.max(1,Math.min(500,Math.round(Number(t)||5))),s=Number(e)||we.tokenRateIdr,a=n*7000,i=Math.round(a*0.9),o=Math.round(n*s),r=a-o,d=a>0?Math.round(r/a*100):0;return{cleanQty:n,effectiveRate:s,finalPrice:a,specialPrice:i,capitalCost:o,estProfit:r,estMargin:d}}function Ge(t){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price</span><strong>${y(t.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10%)</span><strong style="color:var(--accent-text);">${y(t.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${l(ce(t.effectiveRate))}/tok)</span><span>${y(t.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${t.estProfit>=0?"var(--success)":"var(--danger)"};">${y(t.estProfit)} (${t.estMargin}%)</strong></div>
    `}function Lt(t,e){let n=(t||[]).find((o)=>o.month===e)||(t||[])[0]||{month:"No Data",netProfit:0},s=Number(n.netProfit)||0,a=s>0?Math.round(s*0.7):0,i=s-a;return{month:n.month,net:s,prive70:a,retained30:i}}function Pt(t){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${y(t.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${y(t.retained30)}</div>
      </div>
    `}function Mn(t,e){let n=e?.accountWallets||(t.accounts||[]).filter((i)=>i.status!=="RETIRED"&&i.status!=="BANNED").map((i)=>({id:i.id,gamertag:i.gamertag,status:i.status,brl:0,tryHist:0,minecoins:0,tokens:i.tokenBalance||0,costumeTokens:i.costumeTokens||0})),s=e?.weightedRates||we,a=e?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:n.reduce((i,o)=>i+(Number(o.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0};return`
      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${n.length===0?'<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':n.map((i)=>`
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${l(i.gamertag)}</strong>
                                    ${fe(i.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${i.costumeTokens>0?`${x(i.costumeTokens)} costume &middot; `:""}TRY Hist: ${x(i.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${l(ce(i.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${x(i.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${x(i.tokens)}</div>
                                  </div>
                                </div>
                              </div>
                            `).join("")}
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Asset Valuation &amp; Weighted Rates</h3>
            <div style="font-size:12px;color:var(--text-muted);">Live inventory value formula from weighted ledger cost</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${x(a.minecoinsCount)} &times; Rp ${l(ce(s.minecoinRateIdr))})</span></span>
              <strong class="mono">${y(a.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${x(a.tokensCount)} &times; Rp ${l(ce(s.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${y(a.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${l(ce(a.brlCount))} &times; Rp ${l(ce(s.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${y(a.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${s.tryRateIdr!==null&&s.tryRateIdr!==void 0?`Rp ${l(ce(s.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${y(a.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function Bn(t,e){let n=e?.monthlyMatrix||[],s=e?.weightedRates?.tokenRateIdr||we.tokenRateIdr,a=Ue(t.calcTokenQty,s),i=Lt(n,t.priveMonth),o=n.length>0?n.map((r)=>({value:r.month,label:`${r.month} · Net ${y(r.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                ${n.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>':n.map((r)=>`
                                    <tr>
                                      <td style="font-family:var(--font-sans);font-weight:700;">${l(r.month)} (${x(r.sales)})</td>
                                      <td class="num-right">${y(r.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${y(r.opCost)}</td>
                                      <td class="num-right" style="color:${r.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${y(r.netProfit)}</td>
                                      <td class="num-right"><strong>${r.marginPercent}%</strong></td>
                                    </tr>
                                  `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="surface" style="padding:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <h3 style="margin:0;font-size:14.5px;font-weight:800;">Price Calculator</h3>
              <span class="badge badge-accent mono">Rp 7.000 / tok</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Decrease token quantity">-</button>
              <input id="calc-token-qty" type="number" min="1" max="500" value="${a.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
              <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Increase token quantity">+</button>
            </div>
            <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
              ${Ge(a)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${S({id:"prive-month",options:o,value:i.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${Pt(i)}
            </div>
          </div>
        </div>
      </div>
    `}function zt(t){let{state:e}=t,n=J(e),s=xe(e.orders||[]),a=n?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},i=[{name:"QRIS",tag:"Auto",amount:a.QRIS||0,color:"var(--text-primary)"},{name:"DANA",tag:"Wallet",amount:a.DANA||0,color:"var(--text-primary)"},{name:"GOPAY",tag:"Wallet",amount:a.GOPAY||0,color:"var(--text-primary)"},{name:"BANK",tag:"Transfer",amount:a.BANK||0,color:"var(--text-primary)"},{name:"Capital Injected",tag:"Equity",amount:n?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:n?.totalWithdrawn||0,color:"var(--warning)"}];return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${s>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${A.bell}
                       <span>${s} order(s) need attention (Failed, Refund Req, or Pending)</span>
                     </div>
                     <button type="button" data-nav="orders" class="btn btn-sm btn-primary btn-pill">Open Orders</button>
                   </div>`:""}

        <!-- HERO VAULT CARD -->
        <div class="surface hero-vault-glow" style="padding:20px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
            <div style="display:flex;flex-wrap:wrap;gap:22px;align-items:flex-end;">
              <div>
                <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Bank / Cash Balance</div>
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${y(n?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${y(n?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${y(n?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${Dn(n?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${y(n?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip -->
          <div class="grid-6">
            ${i.map((o)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${l(o.name)}</span>
                          <span>${l(o.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${o.color};margin-top:3px;">${y(o.amount)}</div>
                      </div>
                    `).join("")}
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;border-top:1px solid var(--border);">
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">+ Coin Sale</button>
              <button type="button" data-open-quicklog="FX_DEPOSIT" class="btn btn-sm btn-secondary btn-pill">+ Deposit BRL</button>
              <button type="button" data-open-quicklog="TOKEN_CONVERT" class="btn btn-sm btn-secondary btn-pill">+ Buy Tokens</button>
              <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary btn-pill">+ OP / Prive</button>
              <button type="button" data-open-quicklog="BANK_ADJUST" class="btn btn-sm btn-secondary btn-pill" style="border-color:var(--accent);color:var(--accent-text);">+ Reconcile Bank</button>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
                ${A.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${He(t)}
        ${Mn(e,n)}
        ${Bn(e,n)}
      </div>
    `}function Dt(t,e){let n=t.querySelector("#home-view-root");if(!n)return()=>{};je(n,e);let s=V(n,(o,r)=>{if(o==="set-prive-month"){e.state.priveMonth=r;let d=Lt(J(e.state)?.monthlyMatrix||[],r),c=n.querySelector("#prive-calc-results");if(c)c.innerHTML=Pt(d)}});n.querySelectorAll("[data-open-quicklog]").forEach((o)=>{o.addEventListener("click",()=>{be(e,o.getAttribute("data-open-quicklog"))})}),n.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await me(e),u("Vault summary synced","success")}catch(o){u(o?.message||"Failed syncing vault summary","error")}finally{e.state.financeLoading=!1,e.render()}});let a=(o)=>{let r=J(e.state)?.weightedRates?.tokenRateIdr||we.tokenRateIdr,d=Ue(o,r);e.state.calcTokenQty=d.cleanQty;let c=n.querySelector("#calc-token-qty");if(c&&Number(c.value)!==d.cleanQty)c.value=String(d.cleanQty);let p=n.querySelector("#price-calc-results");if(p)p.innerHTML=Ge(d)};n.querySelectorAll("[data-qty-step]").forEach((o)=>{o.addEventListener("click",()=>{let r=Number(o.getAttribute("data-qty-step"))||0;a((Number(e.state.calcTokenQty)||5)+r)})});let i=n.querySelector("#calc-token-qty");return i?.addEventListener("input",(o)=>{let r=Number(o.target.value);if(!Number.isFinite(r)||r<1)return;let d=J(e.state)?.weightedRates?.tokenRateIdr||we.tokenRateIdr,c=Ue(r,d);e.state.calcTokenQty=c.cleanQty;let p=n.querySelector("#price-calc-results");if(p)p.innerHTML=Ge(c)}),i?.addEventListener("blur",()=>{a(e.state.calcTokenQty)}),()=>{s()}}var qn=5242880,_n=new Set(["image/jpeg","image/png","image/webp"]);function Vn(t){let e="=".repeat((4-t.length%4)%4),n=(t+e).replace(/-/g,"+").replace(/_/g,"/"),s=window.atob(n),a=new Uint8Array(s.length);for(let i=0;i<s.length;++i)a[i]=s.charCodeAt(i);return a}function Mt(t){if(!t)return"";let e=new Uint8Array(t),n="";for(let s=0;s<e.byteLength;s++)n+=String.fromCharCode(e[s]);return window.btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function _t(t){return new Promise((e,n)=>{if(!t){n(Error("No file selected"));return}if(!_n.has(t.type)){n(Error("Image must be JPEG, PNG, or WebP"));return}if(t.size>qn){n(Error("Image exceeds 5 MB limit"));return}let s=new FileReader;s.onload=()=>{let a=String(s.result||""),i=a.indexOf(","),o=i>=0?a.slice(i+1):a;e({imageBase64:o,imageMimetype:t.type,previewUrl:a})},s.onerror=()=>n(Error("Failed reading image file")),s.readAsDataURL(t)})}function Fn(){if(typeof navigator>"u")return"Admin Browser";let t=navigator.userAgent||"";if(/Android/i.test(t))return"Android PWA";if(/iPhone|iPad/i.test(t))return"iOS Device";if(/Linux/i.test(t))return"Linux Desktop";if(/Windows/i.test(t))return"Windows Desktop";if(/Mac/i.test(t))return"Mac Desktop";return"Admin Browser"}async function Hn(){if(typeof window>"u"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let t=await navigator.serviceWorker.getRegistration();if(!t)return null;let e=await t.pushManager.getSubscription();return e?e.endpoint:null}catch{return null}}async function R(t){let[e,n,s,a,i,o,r,d,c,p]=await Promise.allSettled([C("/api/accounts?includeArchived=true"),C("/api/admin/maintenance"),C("/api/vouchers/status"),C("/api/vouchers"),C("/api/banners/admin"),C("/api/featured"),C("/api/catalog"),C("/api/admin/push/vapid-public-key"),C("/api/admin/push/subscriptions"),Hn()]),{state:m}=t;if(e.status==="fulfilled")m.accounts=Array.isArray(e.value.accounts)?e.value.accounts:[],m.accountsSummary={totalTokens:Number(e.value.totalTokens)||0,totalCostumeTokens:Number(e.value.totalCostumeTokens)||0,archivedCount:Number(e.value.archivedCount)||0};if(n.status==="fulfilled")m.maintenance=n.value.maintenance||{active:!1,reason:null};if(s.status==="fulfilled")m.globalDiscount=Number(s.value.discountPercent)||0;if(a.status==="fulfilled")m.vouchers=Array.isArray(a.value.vouchers)?a.value.vouchers:[];if(i.status==="fulfilled")m.banners=Array.isArray(i.value.banners)?i.value.banners:[];if(o.status==="fulfilled")m.featured=o.value.featured||null;if(r.status==="fulfilled")m.catalogItems=Array.isArray(r.value.items)?r.value.items:[];if(d.status==="fulfilled")m.vapid={publicKey:d.value.publicKey||"",configured:Boolean(d.value.configured)};if(c.status==="fulfilled")m.pushSubscriptions=Array.isArray(c.value.subscriptions)?c.value.subscriptions:[];if(p.status==="fulfilled")m.localPushEndpoint=p.value}function jn(t){let e=Boolean(t.showArchivedAccounts),n=t.accounts.filter((i)=>e?!0:i.status!=="RETIRED"&&i.status!=="BANNED"),s=t.accountsSummary?.totalTokens??0,a=t.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${x(s)} tok</strong>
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
                    ${n.map((i)=>{let o=i.status==="RETIRED"||i.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${o?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${l(i.gamertag)}</strong>
                                      ${fe(i.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${l(Ce(i.lastSyncedAt))}
                                      ${i.costumeTokens>0?` &middot; ${x(i.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${i.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${l(i.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${x(i.tokenBalance)} tok</strong>
                                </div>
                                ${!o?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${l(i.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${l(i.id)}" class="btn btn-sm btn-secondary">${i.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${l(i.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${l(i.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${l(M(i.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function Un(t){let e=t.maintenance||{active:!1,reason:null},s=[0,5,10,15,20,25,30].map((a)=>({value:String(a),label:`${a}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${e.active?`Active (${l(e.source||"manual")})`:"Checkout live on zwush.store"}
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
              value="${l(e.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${e.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${l(M(e.nextScheduledSyncAt))} (${l(e.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(t.globalDiscount)||0}%</strong>
          </div>
          ${F({options:s,value:String(t.globalDiscount||0),action:"set-discount"})}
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
    `}function Gn(t){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${t.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${t.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${t.vouchers.map((e)=>{let n=e.discountType==="PERCENT"?`${e.discountValue}%`:y(e.discountValue),s=e.maxUses?`${e.usedCount}/${e.maxUses}`:`${e.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${l(e.code)}</strong>
                                      <span class="badge badge-accent mono">${l(n)}</span>
                                      <span class="badge ${e.active?"badge-success":"badge-muted"}">${e.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${l(s)}
                                      ${e.expiresAt?` &middot; Expires ${l(M(e.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${L({checked:Boolean(e.active),label:`Toggle voucher ${e.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${l(e.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;">
                                  <button type="button" data-voucher-edit="${l(e.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${l(e.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function Kn(t){let e=t.featured||{};return`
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
                ${e.configured?`<span class="badge ${e.available&&e.enabled?"badge-success":"badge-warning"}">${e.enabled?e.available?"LIVE":l(e.unavailableReason||"UNAVAILABLE"):"DISABLED"}</span>`:'<span class="badge badge-muted">NOT SET</span>'}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                ${e.itemName?`${l(e.itemName)} — ${l(e.customMessage||"")}`:"Configure a featured item & promo banner for storefront/bot."}
              </div>
            </div>
            ${e.configured?L({id:"switch-featured-enabled",checked:Boolean(e.enabled),label:"Toggle Featured Bundle"}):""}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            ${e.hasImage?`<img src="/api/featured/image?v=${encodeURIComponent(e.updatedAt||"")}" alt="Featured bundle" style="width:96px;height:52px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image uploaded</span>'}
            <button type="button" id="btn-edit-featured" class="btn btn-sm btn-secondary">Configure Featured</button>
          </div>
        </div>

        <!-- Banners List -->
        ${t.banners.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No carousel banners configured yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${t.banners.map((n)=>`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${n.resolvedImageUrl?`<img src="${l(n.resolvedImageUrl)}" alt="${l(n.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${l(n.title)}</strong>
                                      ${n.badge?`<span class="badge badge-accent">${l(n.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${l(n.actionType)}${n.actionValue?`: ${l(n.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${L({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${l(n.id)}"`})}
                                  <button type="button" data-banner-edit="${l(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${l(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Wn(t){let e=re(),n=t.vapid||{configured:!1,publicKey:""},s=typeof window<"u"&&"serviceWorker"in navigator&&"PushManager"in window,a=Boolean(t.localPushEndpoint);return`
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
                ${!n.configured?"Server VAPID keys not configured":!s?"Browser PushManager unavailable":a?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${L({id:"switch-push-device",checked:a,label:"Toggle Push Alerts on This Device",disabled:!n.configured||!s||Boolean(t.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${t.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':t.pushSubscriptions.map((i)=>{let o=t.localPushEndpoint&&i.endpoint===t.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${l(i.deviceLabel)}</strong>
                                      ${o?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${l(i.lastUsedAt?Ce(i.lastUsedAt):Ce(i.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${l(i.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!n.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}function Vt(t){let{state:e}=t;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">GiftAccounts, maintenance, discounts, vouchers, banners, PIN &amp; Web Push</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${A.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="grid-2">
          ${jn(e)}
          ${Un(e)}
        </div>

        <div class="grid-2">
          ${Gn(e)}
          ${Kn(e)}
        </div>

        ${Wn(e)}
      </div>
    `}function Yn(t){H(`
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
        `,async(e)=>{let n=e.querySelector("#ms-login-status");try{let s=await E("/api/accounts/login",{});if(!e.isConnected)return;let a=s.fullUrl||s.verificationUri||"https://www.microsoft.com/link";n.innerHTML=`
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">ENTER THIS DEVICE CODE AT MICROSOFT</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${l(s.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${l(a)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Open Microsoft Link &rarr;</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once you approve in your browser, click below to check the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,e.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(s.userCode||""),u("Device code copied","success")}catch{u("Copy failed; select code manually","warning")}}),e.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await R(t),t.render(),T(),u("Accounts refreshed","success")})}catch(s){if(!e.isConnected)return;n.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${l(s?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function Bt(t,e){let n=Boolean(t),s=t?.discountType||"PERCENT",a=t?Boolean(t.active):!0,i=dt(t?.expiresAt),o=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${n?`Edit Voucher ${l(t.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${l(t?.code||"")}" ${n?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${F({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:s,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${s==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${l(t?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${t?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${l(i)}" />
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
    `;H(o,(r)=>{let d=r.querySelector("#v-val-label");Z(r,"v-type",(c)=>{if(s=c,d)d.textContent=s==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),r.querySelector("#v-active-switch")?.addEventListener("click",(c)=>{a=!a,c.currentTarget.setAttribute("aria-checked",a?"true":"false")}),r.querySelector("#voucher-modal-form")?.addEventListener("submit",async(c)=>{c.preventDefault();let p=r.querySelector("#v-code").value.trim().toUpperCase(),m=Number(r.querySelector("#v-val").value),v=r.querySelector("#v-max").value.trim(),g=r.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(p)){u("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(s==="PERCENT"&&(m<1||m>90)){u("Percentage discount must be 1–90%","error");return}if(s==="FLAT"&&m<1000){u("Flat discount must be at least Rp 1.000","error");return}let b={discountType:s,discountValue:m,maxUses:v?Number(v):null,expiresAt:g?new Date(g).toISOString():null},h=r.querySelector("#v-submit");h.disabled=!0;try{if(n)await se(`/api/vouchers/${encodeURIComponent(p)}`,{...b,active:a}),u(`Updated voucher ${p}`,"success");else await E("/api/vouchers",{code:p,...b}),u(`Created voucher ${p}`,"success");T(),await R(e),e.render()}catch(w){u(w?.message||"Failed saving voucher","error"),h.disabled=!1}})})}function qt(t,e){let n=Boolean(t),s=t?.actionType||"NONE",a=t?Boolean(t.enabled):!0,i=t?.imageUrl?"url":"upload",o=null,r=[{value:"NONE",label:"None (Display only)"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],d=(e.state.catalogItems||[]).map((p)=>({value:p.name,label:`${p.name} (${p.tokenCost} tok)`})),c=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${n?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${l(t?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${l(t?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${l(t?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${l(t?.ctaLabel||"")}" placeholder="Shop Now" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${t?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${S({id:"b-action-type",options:r,value:s,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${l(t?.actionValue||"")}" placeholder="Item name / URL / voucher" />
            ${d.length>0?`<div id="b-item-picker-wrap" style="display:${s==="ITEM"?"block":"none"};margin-top:4px;">
                         ${S({id:"b-item-picker",options:d,value:t?.actionValue||d[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${n?"(leave blank to keep current)":"(required)"}</span>
            ${F({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:i,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${i==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${i==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${l(t?.imageUrl||"")}" placeholder="https://..." />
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
    `;H(c,(p)=>{let m=p.querySelector("#b-item-picker-wrap"),v=p.querySelector("#b-action-val"),g=p.querySelector("#b-img-upload-box"),b=p.querySelector("#b-img-url-box"),h=V(p,(w,I)=>{if(w==="set-banner-act"){if(s=I,m)m.style.display=s==="ITEM"?"block":"none"}else if(w==="pick-banner-item"&&v)v.value=I});return Z(p,"b-img-mode",(w)=>{if(i=w,g)g.style.display=i==="upload"?"block":"none";if(b)b.style.display=i==="url"?"block":"none"}),p.querySelector("#b-img-file")?.addEventListener("change",async(w)=>{let I=w.target.files?.[0];if(!I){o=null;return}try{o=await _t(I),u(`Image ready (${Math.round(I.size/1024)} KB)`,"info")}catch(P){o=null,w.target.value="",u(P?.message||"Invalid image","error")}}),p.querySelector("#b-enabled-switch")?.addEventListener("click",(w)=>{a=!a,w.currentTarget.setAttribute("aria-checked",a?"true":"false")}),p.querySelector("#banner-modal-form")?.addEventListener("submit",async(w)=>{w.preventDefault();let I={title:p.querySelector("#b-title").value.trim(),subtitle:p.querySelector("#b-subtitle").value.trim()||null,badge:p.querySelector("#b-badge").value.trim()||null,ctaLabel:p.querySelector("#b-cta").value.trim()||null,actionType:s,actionValue:s==="NONE"?null:v.value.trim()||null,sortOrder:Number(p.querySelector("#b-sort").value)||0,enabled:a};if(i==="upload"){if(o)I.imageBase64=o.imageBase64,I.imageMimetype=o.imageMimetype;else if(!n){u("Please upload a banner image or switch to HTTPS URL","error");return}}else{let B=p.querySelector("#b-img-url").value.trim();if(B)I.imageUrl=B;else if(!n){u("Please enter an https:// image URL","error");return}}let P=p.querySelector("#b-submit");P.disabled=!0;try{if(n)await se(`/api/banners/${encodeURIComponent(t.id)}`,I),u("Banner updated","success");else await E("/api/banners",I),u("Banner created","success");T(),await R(e),e.render()}catch(B){u(B?.message||"Failed saving banner","error"),P.disabled=!1}}),h})}function Qn(t){let e=t.state.featured||{},n=(t.state.catalogItems||[]).map((r)=>({value:r.name,label:`${r.name} (${r.tokenCost} tok)`})),s=e.itemName||n[0]?.value||"",a=e.configured?Boolean(e.enabled):!0,i=null,o=`
      <form id="featured-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">Configure Featured Bundle</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Featured Item Name</span>
          ${n.length>0?S({id:"f-item-select",options:n,value:s,action:"pick-featured-item",placeholder:"Choose catalog item..."}):""}
          <input id="f-item-input" type="text" class="field-input" value="${l(s)}" maxlength="200" required placeholder="Exact active catalog item name" />
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Message</span>
          <textarea id="f-message" class="field-input" maxlength="1000" required placeholder="Featured bundle description...">${l(e.customMessage||"")}</textarea>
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
    `;H(o,(r)=>{let d=r.querySelector("#f-item-input"),c=V(r,(p,m)=>{if(p==="pick-featured-item"){if(s=m,d)d.value=m}});return r.querySelector("#f-img-file")?.addEventListener("change",async(p)=>{let m=p.target.files?.[0];if(!m){i=null;return}try{i=await _t(m),u("Featured image ready","info")}catch(v){i=null,p.target.value="",u(v?.message||"Invalid image","error")}}),r.querySelector("#f-enabled-switch")?.addEventListener("click",(p)=>{a=!a,p.currentTarget.setAttribute("aria-checked",a?"true":"false")}),r.querySelector("#featured-modal-form")?.addEventListener("submit",async(p)=>{p.preventDefault();let m=d.value.trim(),v=r.querySelector("#f-message").value.trim();if(!m||!v){u("Item name and promo message are required","error");return}let g={itemName:m,customMessage:v,enabled:a};if(i)g.imageBase64=i.imageBase64,g.imageMimetype=i.imageMimetype;let b=r.querySelector("#f-submit");b.disabled=!0;try{await lt("/api/featured",g),T(),u("Featured bundle updated","success"),await R(t),t.render()}catch(h){u(h?.message||"Failed saving featured bundle","error"),b.disabled=!1}}),c})}async function Zn(t){let{state:e}=t;if(!("serviceWorker"in navigator)||!("PushManager"in window)){u("Web Push is not supported in this browser","error");return}e.pushBusy=!0,t.render();try{let n=await navigator.serviceWorker.ready,s=await n.pushManager.getSubscription();if(s){let a=s.endpoint;await s.unsubscribe();let i=e.pushSubscriptions.find((o)=>o.endpoint===a);if(i)await oe(`/api/admin/push/subscriptions/${encodeURIComponent(i.id)}`);e.localPushEndpoint=null,u("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){u("Notification permission denied by browser","warning");return}let i=e.vapid?.publicKey;if(!i){u("VAPID public key is not configured on backend","error");return}let o=await n.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Vn(i)}),r=Mt(o.getKey("p256dh")),d=Mt(o.getKey("auth"));await E("/api/admin/push/subscribe",{endpoint:o.endpoint,keys:{p256dh:r,auth:d},deviceLabel:Fn(),userAgent:navigator.userAgent}),e.localPushEndpoint=o.endpoint,u("Web Push enabled on this device","success")}await R(t)}catch(n){u(n?.message||"Push subscription update failed","error")}finally{e.pushBusy=!1,t.render()}}async function Xn(t,e,n){let s=n.state.accounts.find((a)=>a.id===t);if(!s)return;if(e==="refresh"){try{await E(`/api/accounts/${encodeURIComponent(t)}/refresh`,{}),u(`Refreshed ${s.gamertag}`,"success"),await R(n),n.render()}catch(a){u(a?.message||`Failed refreshing ${s.gamertag}`,"error")}return}if(e==="toggle"){let a=s.status==="DISABLED"?"ACTIVE":"DISABLED";try{await se(`/api/accounts/${encodeURIComponent(t)}`,{status:a}),u(`${s.gamertag} set to ${a}`,"success"),await R(n),n.render()}catch(i){u(i?.message||"Failed updating account status","error")}return}if(e==="retire"){q({title:`Archive ${s.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:a})=>{await E(`/api/accounts/${encodeURIComponent(t)}/retire`,a?{note:a}:{}),u(`${s.gamertag} archived (RETIRED)`,"info"),await R(n),n.render()}});return}if(e==="ban")q({title:`Ban ${s.gamertag} (BANNED)?`,message:`Marks ${s.gamertag} BANNED, zeros its token balance (${s.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:a})=>{await E(`/api/accounts/${encodeURIComponent(t)}/ban`,a?{note:a}:{}),u(`${s.gamertag} marked BANNED`,"info"),await R(n),n.render()}})}function Ft(t,e){let n=t.querySelector("#store-view-root");if(!n)return()=>{};n.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await R(e),e.render(),u("Store settings synced","success")}catch(a){u(a?.message||"Refresh failed","error")}}),n.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{e.state.accountsRefreshing=!0,e.render();try{let a=await E("/api/accounts/refresh-all?includeArchived=true",{});u(`Refreshed ${a.refreshed??0} account(s)${a.failed?` (${a.failed} failed)`:""}`,"success"),await R(e)}catch(a){u(a?.message||"Account refresh failed","error")}finally{e.state.accountsRefreshing=!1,e.render()}}),n.querySelector("#btn-add-account")?.addEventListener("click",()=>{Yn(e)}),n.querySelector("#switch-show-archived")?.addEventListener("click",()=>{e.state.showArchivedAccounts=!e.state.showArchivedAccounts,e.render()}),n.querySelectorAll("[data-acc-act]").forEach((a)=>{a.addEventListener("click",()=>{Xn(a.getAttribute("data-acc-id"),a.getAttribute("data-acc-act"),e)})}),n.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let a=!e.state.maintenance?.active,i=n.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let o=await E("/api/admin/maintenance",{active:a,reason:i});e.state.maintenance=o.maintenance,e.render(),u(`Maintenance mode ${a?"ON":"OFF"}`,a?"warning":"success")}catch(o){u(o?.message||"Failed updating maintenance","error")}}),n.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let a=Boolean(e.state.maintenance?.active),i=n.querySelector("#input-maint-reason")?.value.trim()||"";try{let o=await E("/api/admin/maintenance",{active:a,reason:i});e.state.maintenance=o.maintenance,e.render(),u("Maintenance reason saved","success")}catch(o){u(o?.message||"Failed saving reason","error")}});let s=async(a)=>{let i=Math.trunc(Number(a));if(!Number.isFinite(i)||i<0||i>90){u("Discount must be 0% to 90%","error");return}try{let o=await E("/api/vouchers/discount",{percent:i});e.state.globalDiscount=Number(o.discountPercent??i),e.render(),u(`Global discount set to ${e.state.globalDiscount}%`,"success")}catch(o){u(o?.message||"Failed setting discount","error")}};return n.querySelectorAll("[data-pill-action='set-discount']").forEach((a)=>{a.addEventListener("click",()=>{s(a.getAttribute("data-pill-val"))})}),n.querySelector("#form-custom-discount")?.addEventListener("submit",(a)=>{a.preventDefault();let i=n.querySelector("#input-custom-discount")?.value;s(i)}),n.querySelector("#btn-sync-catalog")?.addEventListener("click",async(a)=>{let i=a.currentTarget;i.disabled=!0;try{let o=await C("/api/catalog/sync");u(o.message||"Catalog sync started","success")}catch(o){u(o?.message||"Catalog sync failed","error")}finally{i.disabled=!1}}),n.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(a)=>{let i=a.currentTarget;i.disabled=!0;try{await E("/api/catalog/sync-marketplace",{}),u("Marketplace images enriched","success"),await R(e),e.render()}catch(o){u(o?.message||"Marketplace sync failed","error")}finally{i.disabled=!1}}),n.querySelector("#btn-new-voucher")?.addEventListener("click",()=>Bt(null,e)),n.querySelectorAll("[data-voucher-edit]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-voucher-edit"),o=e.state.vouchers.find((r)=>r.code===i);if(o)Bt(o,e)})}),n.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-voucher-code"),o=e.state.vouchers.find((r)=>r.code===i);if(!o)return;try{await se(`/api/vouchers/${encodeURIComponent(i)}`,{active:!o.active}),u(`Voucher ${i} ${!o.active?"activated":"deactivated"}`,"success"),await R(e),e.render()}catch(r){u(r?.message||"Failed toggling voucher","error")}})}),n.querySelectorAll("[data-voucher-del]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-voucher-del");q({title:`Delete Voucher ${i}?`,message:`Permanently deletes voucher ${i} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await oe(`/api/vouchers/${encodeURIComponent(i)}`),u(`Voucher ${i} deleted`,"info"),await R(e),e.render()}})})}),n.querySelector("#btn-new-banner")?.addEventListener("click",()=>qt(null,e)),n.querySelectorAll("[data-banner-edit]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-banner-edit"),o=e.state.banners.find((r)=>r.id===i);if(o)qt(o,e)})}),n.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-banner-id"),o=e.state.banners.find((r)=>r.id===i);if(!o)return;try{await se(`/api/banners/${encodeURIComponent(i)}`,{enabled:!o.enabled}),u(`Banner "${o.title}" ${!o.enabled?"enabled":"disabled"}`,"success"),await R(e),e.render()}catch(r){u(r?.message||"Failed updating banner","error")}})}),n.querySelectorAll("[data-banner-del]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-banner-del"),o=e.state.banners.find((r)=>r.id===i);q({title:`Delete Banner "${o?.title||i}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await oe(`/api/banners/${encodeURIComponent(i)}`),u("Banner deleted","info"),await R(e),e.render()}})})}),n.querySelector("#btn-edit-featured")?.addEventListener("click",()=>Qn(e)),n.querySelector("#switch-featured-enabled")?.addEventListener("click",async()=>{let a=!e.state.featured?.enabled;try{await se("/api/featured/toggle",{enabled:a}),u(`Featured bundle ${a?"enabled":"disabled"}`,"success"),await R(e),e.render()}catch(i){u(i?.message||"Failed toggling featured bundle","error")}}),n.querySelector("#switch-store-theme")?.addEventListener("click",()=>{Pe(re()==="light"?"dark":"light"),e.render()}),n.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{e.lockVault()}),n.querySelector("#form-change-pin")?.addEventListener("submit",async(a)=>{a.preventDefault();let i=n.querySelector("#pin-current").value.trim(),o=n.querySelector("#pin-next").value.trim(),r=n.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(i)||!/^\d{4,8}$/.test(o)){u("PIN must be 4 to 8 digits","error");return}if(o!==r){u("New PIN and confirmation do not match","error");return}let d=n.querySelector("#btn-change-pin");d.disabled=!0;try{await E("/api/admin/auth/change-pin",{currentPin:i,newPin:o}),u("Admin PIN updated (session renewed)","success"),n.querySelector("#form-change-pin").reset()}catch(c){u(c?.message||"Failed changing PIN","error")}finally{d.disabled=!1}}),n.querySelector("#switch-push-device")?.addEventListener("click",()=>{Zn(e)}),n.querySelectorAll("[data-push-del]").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-push-del");try{await oe(`/api/admin/push/subscriptions/${encodeURIComponent(i)}`),u("Removed push subscription","info"),await R(e),e.render()}catch(o){u(o?.message||"Failed removing subscription","error")}})}),n.querySelector("#btn-send-test-push")?.addEventListener("click",async(a)=>{let i=a.currentTarget;i.disabled=!0;try{let o=await E("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});u(`Test push dispatched (${o.sent??0} sent, ${o.failed??0} failed)`,"success")}catch(o){u(o?.message||"Failed sending test push","error")}finally{i.disabled=!1}}),()=>{}}var Jn=15000,ea=1e4,f={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],featured:null,catalogItems:[],vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,activeChartIdx:null,calcTokenQty:5,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},te=null,jt=0,Ee=null;function Ke(t){try{let e=new URL(t,window.location.origin),n=e.pathname.replace(/\/+$/,"")||"/",s=e.searchParams.get("id"),a="home";if(n.startsWith("/orders"))a="orders";else if(n.startsWith("/finance"))a="finance";else if(n.startsWith("/ledger")||n.startsWith("/inventory"))a="ledger";else if(n.startsWith("/store")||n.startsWith("/settings"))a="store";return{tab:a,orderId:s}}catch{return{tab:"home",orderId:null}}}function ta(t){if(typeof window>"u"||!window.history?.replaceState)return;let e=t==="home"?"/":`/${t}`;if(window.location.pathname!==e)window.history.replaceState(null,"",e)}async function pe({quiet:t=!1}={}){if(!f.authenticated)return;if(Ee)return Ee;return Ee=(async()=>{try{let e=[Y(z)];if(f.activeTab==="store"||f.activeTab==="home"||f.accounts.length===0)e.push(R(z));if(f.activeTab==="home"||f.activeTab==="finance")e.push(me(z));if(f.activeTab==="finance")e.push(he(z));if(f.activeTab==="ledger")e.push(Fe(z));await Promise.allSettled(e),jt=Date.now();let n=typeof document<"u"?document.activeElement:null,s=n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"),a=typeof document<"u"&&document.getElementById("modal-root")?.classList.contains("is-open");if(f.authenticated&&!(t&&(s||a)))N()}catch(e){if(!t)u(e?.message||"Failed syncing data","error")}finally{Ee=null}})(),Ee}async function Ut(){T();try{await E("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}f.authenticated=!1,f.pinDigits="",f.pinError="",N(),u("Vault locked","info")}function Gt(){if(!f.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${A.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${l(f.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${l(f.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}function na(){let t=f.pinDigits.length,e=t>=4&&t<=8&&!f.pinSubmitting,n=Array.from({length:8},(s,a)=>{let i=a<t,o=a<4,r=i?"var(--accent)":o?"var(--border-strong)":"var(--border)",d=i?"var(--accent)":"transparent",c=a<Math.max(4,t)?13:9;return`<span style="width:${c}px;height:${c}px;border-radius:99px;border:2px solid ${r};background:${d};display:inline-block;transition:all 120ms ease;"></span>`}).join("");return`
      <div class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${Gt()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:20px;">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${Re(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${n}
            </div>

            ${f.pinError?`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${l(f.pinError)}</div>`:""}

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((s)=>{let a=s==="Back"?"⌫":s;return`<button type="button" data-pin-key="${s}" class="btn btn-secondary mono" style="min-height:48px;font-size:15px;" ${f.pinSubmitting?"disabled":""}>${a}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="min-height:44px;font-size:14px;" ${e?"":"disabled"}>
              ${f.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function aa(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${Re(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function Ht(){if(f.pinSubmitting)return;if(!/^\d{4,8}$/.test(f.pinDigits)){f.pinError="PIN must be 4 to 8 digits",N();return}f.pinSubmitting=!0,f.pinError="",N();try{await E("/api/admin/auth/login",{pin:f.pinDigits},{skipAuthRedirect:!0}),f.authenticated=!0,f.pinDigits="",f.pinError="",f.pinSubmitting=!1,N(),await pe({quiet:!0}),N(),u("Zwush Vault unlocked","success")}catch(t){f.pinSubmitting=!1,f.pinDigits="",f.pinError=t?.message||"Invalid PIN",N()}}function ia(t){let e=xe(f.orders),n=f.accountsSummary?.totalTokens??0,s=re()==="light",a=[{key:"home",label:"Home",icon:A.home},{key:"orders",label:"Orders",icon:A.orders,badge:e},{key:"finance",label:"Finance",icon:A.finance},{key:"ledger",label:"Ledger",icon:A.ledger},{key:"store",label:"Store",icon:A.store}],i=f.activeTab==="home"?zt(z):f.activeTab==="orders"?Nt(z):f.activeTab==="finance"?Et(z):f.activeTab==="ledger"?bt(z):Vt(z);if(t.innerHTML=`
      <div class="vault-shell-bg">
        ${Gt()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${Re(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${x(n)} tok &middot; ${f.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${a.map((o)=>{let r=f.activeTab===o.key;return`
                        <button type="button" data-nav="${o.key}" class="btn btn-sm btn-pill ${r?"btn-primary":"btn-ghost"}">
                          ${o.icon}<span>${o.label}</span>
                          ${o.badge?`<span class="badge badge-danger" style="padding:1px 6px;">${o.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${s?A.moon:A.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${A.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${i}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${a.map((o)=>{let r=f.activeTab===o.key;return`
                    <button
                      type="button"
                      data-nav="${o.key}"
                      style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border-radius:9999px;font-size:11.5px;font-weight:700;position:relative;${r?"background:var(--accent-soft);color:var(--accent-text);":"color:var(--text-muted);"}"
                    >
                      ${o.icon}<span>${o.label}</span>
                      ${o.badge?`<span style="position:absolute;top:2px;right:10px;background:var(--danger);color:#FFF;border-radius:99px;padding:0 5px;font-size:11px;font-weight:800;">${o.badge}</span>`:""}
                    </button>
                  `}).join("")}
        </nav>
      </div>
    `,f.activeTab==="home")te=Dt(t,z);else if(f.activeTab==="orders")te=Ot(t,z);else if(f.activeTab==="finance")te=$t(t,z);else if(f.activeTab==="ledger")te=ht(t,z);else if(f.activeTab==="store")te=Ft(t,z)}function N(){let t=document.getElementById("app-root");if(!t)return;if(te)te(),te=null;if(f.checkingAuth){t.innerHTML=aa();return}if(!f.authenticated){t.innerHTML=na();return}ia(t)}var z={state:f,render:N,lockVault:Ut,refreshDashboardData:pe};function $e(t,e=null){if(f.activeTab=t,e)f.selectedOrderId=e;if(ta(t),N(),window.scrollTo({top:0,behavior:"smooth"}),f.authenticated)pe({quiet:!0})}function sa(){document.addEventListener("click",(t)=>{let e=t.target,n=e.closest("[data-pin-key]");if(n&&!f.authenticated){let a=n.getAttribute("data-pin-key");if(f.pinError="",a==="Clear")f.pinDigits="";else if(a==="Back")f.pinDigits=f.pinDigits.slice(0,-1);else if(/^\d$/.test(a)&&f.pinDigits.length<8)f.pinDigits+=a;N();return}if(e.closest("#btn-pin-submit")&&!f.authenticated){Ht();return}if(e.closest("#btn-push-banner-close")){f.pushBanner=null,N();return}if(e.closest("#btn-push-banner-open")){let a=f.pushBanner;if(f.pushBanner=null,a?.url){let{tab:i,orderId:o}=Ke(a.url);$e(i,o||a.orderId||null)}else if(a?.orderId)$e("orders",a.orderId);else $e("orders");return}if(e.closest("#btn-theme-toggle")){ut(),N();return}if(e.closest("#btn-lock-session")){Ut();return}let s=e.closest("[data-nav]");if(s&&f.authenticated){let a=s.getAttribute("data-nav");if(a)$e(a)}}),document.addEventListener("keydown",(t)=>{if(!f.checkingAuth&&!f.authenticated){if(/^\d$/.test(t.key)&&f.pinDigits.length<8)f.pinDigits+=t.key,f.pinError="",N();else if(t.key==="Backspace")f.pinDigits=f.pinDigits.slice(0,-1),N();else if(t.key==="Escape")f.pinDigits="",N();else if(t.key==="Enter"&&f.pinDigits.length>=4)Ht()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&f.authenticated&&Date.now()-jt>ea)pe({quiet:!0})})}function oa(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(t)=>{if(t.data?.type==="ZWUSH_NAVIGATE"&&t.data.url){let{tab:e,orderId:n}=Ke(t.data.url);$e(e,n)}});if(typeof BroadcastChannel<"u")try{new BroadcastChannel("zwush-admin").addEventListener("message",(e)=>{if(e.data?.type==="ZWUSH_PUSH_EVENT")if(f.pushBanner={title:e.data.title||"Zwush Vault Notification",body:e.data.body||"",url:e.data.url||"/orders",orderId:e.data.orderId||null},f.authenticated)pe({quiet:!0});else N()})}catch{}}async function ra(){pt();let t=Ke(window.location.href);if(f.activeTab=t.tab,t.orderId)f.selectedOrderId=t.orderId;rt(()=>{if(T(),f.authenticated)f.authenticated=!1,f.pinDigits="",f.pinError="Session expired or locked. Enter PIN to continue.",N()}),sa(),oa(),N();try{let e=await C("/api/admin/auth/session",{skipAuthRedirect:!0});f.authenticated=Boolean(e?.authenticated)}catch{f.authenticated=!1}finally{f.checkingAuth=!1}if(N(),f.authenticated)await pe({quiet:!0}),N();setInterval(()=>{if(document.visibilityState==="visible"&&f.authenticated)pe({quiet:!0})},Jn)}ra();
