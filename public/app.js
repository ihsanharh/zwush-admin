var qe=null;function Et(t){qe=typeof t==="function"?t:null}async function Ie(t,e={}){let{method:n="GET",headers:i={},body:s,skipAuthRedirect:a=!1,fetcher:o=globalThis.fetch}=e,r=new Headers(i);if(!r.has("Accept"))r.set("Accept","application/json");let l=s;if(s!==void 0&&s!==null&&typeof s==="object"&&!(s instanceof FormData)&&!(s instanceof ArrayBuffer)&&!ArrayBuffer.isView(s)&&!(s instanceof Blob)){if(!r.has("Content-Type"))r.set("Content-Type","application/json");l=JSON.stringify(s)}let u=await o(t,{method:n,headers:r,body:l,credentials:"same-origin"}),p=await u.json().catch(()=>null);if(u.status===401&&!a&&qe)qe(p);if(!u.ok){let y=p&&typeof p.message==="string"&&p.message||`Request failed (${u.status})`,m=Error(y);throw m.status=u.status,m.code=p&&p.code||"HTTP_ERROR",m.data=p,m}return p??{}}function C(t,e={}){return Ie(t,{...e,method:"GET"})}function E(t,e,n={}){return Ie(t,{...n,method:"POST",body:e})}function Ot(t,e,n={}){return Ie(t,{...n,method:"PUT",body:e})}function oe(t,e,n={}){return Ie(t,{...n,method:"PATCH",body:e})}function re(t,e={}){return Ie(t,{...e,method:"DELETE"})}function c(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function x(t){let e=Math.round(Number(t)||0);return(e<0?"-Rp ":"Rp ")+Math.abs(e).toLocaleString("id-ID")}function b(t){return Number(t||0).toLocaleString("id-ID")}function M(t){if(!t)return"-";let e=new Date(t);if(Number.isNaN(e.getTime()))return String(t);return e.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function wt(t){if(!t)return"";let e=new Date(t);if(Number.isNaN(e.getTime()))return"";let n=(i)=>String(i).padStart(2,"0");return`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`}function $e(t){if(!t)return"Never";let e=new Date(t).getTime();if(Number.isNaN(e))return String(t);let n=Math.max(0,Math.floor((Date.now()-e)/1000));if(n<60)return"just now";let i=Math.floor(n/60);if(i<60)return`${i}m ago`;let s=Math.floor(i/60);if(s<24)return`${s}h ago`;return`${Math.floor(s/24)}d ago`}var N={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function Re(t=32){return`<img src="/assets/icon.svg" alt="Zwush Vault" width="${t}" height="${t}" style="width:${t}px;height:${t}px;border-radius:10px;flex-shrink:0;display:block;" />`}var hn={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function ye(t){let e=String(t||"").toUpperCase(),n=hn[e]||{label:e||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${n.cls}">${c(n.label)}</span>`}function w(t,e,n,i,s=null){let a=typeof t==="object"&&t!==null?t:{id:t,options:e||[],value:n,action:i,openSelectId:s},{id:o,options:r=[],value:l,action:d="",placeholder:u="Select...",openSelectId:p=null}=a,y=r.find((v)=>String(v.value)===String(l))||r[0]||null,m=p===o;return`
      <div class="zw-select" data-zw-select="${c(o)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${c(o)}" aria-haspopup="listbox" aria-expanded="${m?"true":"false"}">
          <span class="truncate" data-zw-label>${c(y?y.label:u)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${m?"is-open":""} zwush-popover">
          ${r.map((v)=>{let h=String(v.value)===String(l);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${h?"true":"false"}"
                      class="zw-option ${h?"is-selected":""}"
                      data-zw-action="${c(d)}"
                      data-zw-val="${c(v.value)}"
                    >
                      <span class="truncate">${c(v.label)}</span>
                      ${h?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function z(t,e,n=""){let i=typeof t==="object"&&t!==null?t:{id:t,checked:e,label:n},{id:s="",checked:a=!1,label:o="",action:r="",disabled:l=!1,extraAttr:d=""}=i,u=Boolean(a);return`
      <button
        type="button"
        ${s?`id="${c(s)}"`:""}
        role="switch"
        aria-checked="${u?"true":"false"}"
        aria-label="${c(o)}"
        class="zw-switch"
        ${r?`data-zw-switch="${c(r)}"`:""}
        ${l?"disabled":""}
        ${d}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function q(t,e,n){let i=Array.isArray(t)?{options:t,value:e,action:n}:t||{},{options:s=[],value:a,action:o="pill",size:r="sm",className:l=""}=i,d=r==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${c(l)}" role="group">
        ${s.map((u)=>{let p=String(u.value)===String(a);return`
                  <button
                    type="button"
                    aria-pressed="${p?"true":"false"}"
                    class="btn ${d} btn-pill ${p?"btn-primary":"btn-secondary"}"
                    data-pill-action="${c(o)}"
                    data-pill-val="${c(u.value)}"
                  >
                    ${c(u.label)}
                  </button>
                `}).join("")}
      </div>
    `}function Q(t,e,n){if(!t)return;let i=`[data-pill-action="${e}"]`;t.querySelectorAll(i).forEach((s)=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-pill-val");if(t.querySelectorAll(i).forEach((o)=>{let r=o===s;o.classList.toggle("btn-primary",r),o.classList.toggle("btn-secondary",!r),o.setAttribute("aria-pressed",r?"true":"false")}),typeof n==="function")n(a,s)})})}function B(t,e){if(!t)return()=>{};let n=(s=null)=>{t.querySelectorAll("[data-zw-select]").forEach((a)=>{if(s&&a.getAttribute("data-zw-select")===s)return;a.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),a.querySelector(".zw-popover")?.classList.remove("is-open")})},i=(s)=>{let a=s.target.closest("[data-zw-trigger]");if(a&&t.contains(a)){s.stopPropagation();let r=a.getAttribute("data-zw-trigger"),d=a.closest("[data-zw-select]")?.querySelector(".zw-popover"),u=!d?.classList.contains("is-open");n(u?r:null),a.setAttribute("aria-expanded",u?"true":"false"),d?.classList.toggle("is-open",u);return}let o=s.target.closest("[data-zw-action]");if(o&&t.contains(o)){let r=o.getAttribute("data-zw-action"),l=o.getAttribute("data-zw-val"),d=o.closest("[data-zw-select]");if(d){let u=d.querySelector("[data-zw-label]"),p=o.querySelector("span")?.textContent||l;if(u)u.textContent=p;d.querySelectorAll(".zw-option").forEach((y)=>{let m=y===o;y.classList.toggle("is-selected",m),y.setAttribute("aria-selected",m?"true":"false")}),d.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),d.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof e==="function")e(r,l,o);return}if(!s.target.closest("[data-zw-select]"))n()};return document.addEventListener("click",i),()=>document.removeEventListener("click",i)}var Se=null;function A(){if(typeof document>"u")return;if(Se)Se(),Se=null;let t=document.getElementById("modal-root");if(t)t.classList.remove("is-open"),t.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function F(t,e){if(typeof document>"u")return;A();let n=document.getElementById("modal-root");if(!n)return;n.innerHTML=`<div class="modal-panel">${t}</div>`,n.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let i=n.querySelector(".modal-panel"),s=(r)=>{if(r.target===n)A()},a=(r)=>{if(r.key==="Escape")A()};n.addEventListener("click",s),document.addEventListener("keydown",a),n.querySelectorAll("[data-modal-close]").forEach((r)=>{r.addEventListener("click",()=>A())});let o=typeof e==="function"?e(i,A):null;Se=()=>{if(n.removeEventListener("click",s),document.removeEventListener("keydown",a),typeof o==="function")o()}}function L({title:t,message:e,confirmLabel:n="Confirm",confirmTone:i="btn-primary",noteLabel:s="",notePlaceholder:a="",noteRequired:o=!1,defaultNote:r="",showSilentToggle:l=!1,defaultSilent:d=!1,onConfirm:u}){let p=Boolean(d),y=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${c(t)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${e?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${c(e)}</p>`:""}
        ${s?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${c(s)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${c(r)}" placeholder="${c(a)}" ${o?"required":""} />
                   </label>`:""}
        ${l?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${z({id:"zw-confirm-silent",checked:p,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${c(i)}">${c(n)}</button>
        </div>
      </form>
    `;F(y,(m)=>{let v=m.querySelector("#zw-confirm-silent");if(v)v.addEventListener("click",()=>{p=!p,v.setAttribute("aria-checked",p?"true":"false")});let h=m.querySelector("#zw-confirm-form"),I=m.querySelector("#zw-confirm-submit");h?.addEventListener("submit",async(k)=>{k.preventDefault();let P=m.querySelector("#zw-confirm-note"),H=P?P.value.trim():"";I.disabled=!0;try{await u({note:H,silent:p}),A()}catch(se){f(se?.message||"Action failed","error"),I.disabled=!1}})})}function f(t,e="info"){if(typeof document>"u")return;let n=document.getElementById("toast-root");if(!n)return;let i=e==="success"?"var(--success)":e==="error"?"var(--danger)":e==="warning"?"var(--warning)":"var(--accent)",s=document.createElement("div");s.className="surface",s.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",s.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${i};flex-shrink:0;"></span><span>${c(t)}</span>`,n.appendChild(s),setTimeout(()=>{s.style.opacity="0",setTimeout(()=>s.remove(),200)},3200)}var bn={dark:"#050D1E",light:"#F4F7FC"};function ce(){if(typeof window>"u")return"dark";try{let t=window.localStorage?.getItem("zwush_admin_theme");if(t==="light"||t==="dark")return t}catch{}return"dark"}function kt(t){let e=t==="light"?"light":"dark";if(typeof document<"u"){let n=document.documentElement;n.setAttribute("data-theme",e),n.style.colorScheme=e;let i=document.querySelector('meta[name="theme-color"]');if(i)i.setAttribute("content",bn[e])}return e}function Fe(t){let e=kt(t);if(typeof window<"u")try{window.localStorage?.setItem("zwush_admin_theme",e)}catch{}return e}function At(){return kt(ce())}function Nt(){let t=ce()==="light"?"dark":"light";return Fe(t)}var Ue=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var j=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),In=Date.parse("2026-11-13T00:00:00+07:00"),En=Date.parse("2026-12-12T00:00:00+07:00"),D=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),J=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),ze=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),Ct=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function K(t){if(t===null||t===void 0||t==="")return Number.NaN;if(t instanceof Date)return t.getTime();if(typeof t==="number"){if(!Number.isFinite(t))return Number.NaN;return t<100000000000?t*1000:t}let e=String(t).trim();if(!e)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(e)){let n=Number(e);return Number.isFinite(n)?n<100000000000?n*1000:n:Number.NaN}return Date.parse(e)}function le(t){let e=new Date(t+25200000),n=e.getUTCFullYear(),i=String(e.getUTCMonth()+1).padStart(2,"0"),s=String(e.getUTCDate()).padStart(2,"0"),a=String(e.getUTCHours()).padStart(2,"0");return{year:n,month:i,day:s,hour:a,ym:`${n}-${i}`,ymd:`${n}-${i}-${s}`}}function U(t,e){if(!e||e<=0)return 0;return Math.round(t/e*1000)/10}function X(t){if(!t||typeof t!=="object")return!0;let e=Number(t.tokenRateIdr)||0,n=Number(t.brlRateIdr)||0;if(e<=0)return!0;let i=Math.abs(e-1773.05)<0.05,s=n<=0||Math.abs(n-3120)<0.05;return i&&s}function je(t){if(!t||X(t))return{...j,tryRateIdr:t?.tryRateIdr!==void 0&&t?.tryRateIdr!==null?Number(t.tryRateIdr):j.tryRateIdr};return{brlRateIdr:Number(t.brlRateIdr)||j.brlRateIdr,tryRateIdr:t.tryRateIdr!==void 0&&t.tryRateIdr!==null?Number(t.tryRateIdr):j.tryRateIdr,minecoinRateIdr:Number(t.minecoinRateIdr)||j.minecoinRateIdr,tokenRateIdr:Number(t.tokenRateIdr)||j.tokenRateIdr}}function ge(t=[],e=null){let n=je(e),i=Array.isArray(t)?t:[];if(i.length===0)return{...n,basis:"latest_default"};let s=i.map((p)=>({...p,_ts:K(p?.occurredAt)})).filter((p)=>Number.isFinite(p._ts)).sort((p,y)=>y._ts-p._ts),a=s.find((p)=>p.type==="FX_DEPOSIT"&&String(p.fxCurrency||"").toUpperCase()==="BRL"&&Number(p.fxIn)>0&&(Number(p.cashOut)>0||Number(p.capitalCostIdr)>0)),o=a?Math.round((Number(a.cashOut)||Number(a.capitalCostIdr))/Number(a.fxIn)*100)/100:n.brlRateIdr,r=s.find((p)=>p.type==="MINECOIN_BUY"&&Number(p.minecoinsIn)>0),l=n.minecoinRateIdr;if(r){let y=s.filter((h)=>h.type==="MINECOIN_BUY"&&Number(h.minecoinsIn)>0&&r._ts-h._ts<=86400000&&r._ts-h._ts>=0),m=0,v=0;for(let h of y){let k=String(h.fxCurrency||"").toUpperCase()==="BRL"&&Number(h.fxOut)>0?Number(h.fxOut)*o:Number(h.cashOut)>0?Number(h.cashOut):Number(h.capitalCostIdr)||0;if(k>0)m+=k,v+=Number(h.minecoinsIn)}if(v>0&&m>0)l=Math.round(m/v*100)/100}let d=s.find((p)=>p.type==="TOKEN_CONVERT"&&Number(p.tokensIn)>0&&Number(p.minecoinsOut)>0),u=d?Math.round(Number(d.minecoinsOut)*l/Number(d.tokensIn)*100)/100:Math.round(5990*l/50*100)/100;return{brlRateIdr:o,tryRateIdr:n.tryRateIdr,minecoinRateIdr:l,tokenRateIdr:u,basis:a||r||d?"latest_restock":"latest_default"}}function Ge(t){if(!t)return D.ERA3;let e=String(t.id||"").trim();if(t.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(Ue,e))return D.ERA1;let n=K(t.createdAt);if(!Number.isFinite(n))return D.ERA3;if(n<In)return D.ERA1;if(n<En)return D.ERA2;return D.ERA3}function Z(t,e=null){let n=Ge(t),i=String(t?.id||"").trim(),s=Math.max(0,Number(t?.tokenCost)||0),a=Math.max(0,Math.round(Number(t?.totalNominal)||0)),o=0,r="era3_brazil",l="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(Ue,i))o=Ue[i],r="excel",l="Excel exact";else if(n.id==="ERA1")o=Math.round(s*1773.05),r="era1_turkey",l="Era 1 TRY rate";else if(n.id==="ERA2")o=Math.round(s*5950),r="era2_bundle",l="Rp 5.950/tok";else{let p=Number(e),y=Number.isFinite(p)&&p>0&&Math.abs(p-1773.05)>=0.05;o=Math.round(s*(y?p:4410.67)),r=y?"live_ledger":"era3_brazil",l=y?"Live ledger":"Rp 4.411/tok"}let d=a-o,u=U(d,a);return{era:n,tokens:s,revenueIdr:a,cogsIdr:o,profitIdr:d,marginPercent:u,source:r,sourceLabel:l}}function On(t=[],e=null){let n={ERA1:{...D.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...D.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...D.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let l of Array.isArray(t)?t:[]){if(l?.status!=="SUCCESS")continue;let d=Z(l,e),u=n[d.era.id];if(!u)continue;u.salesCount+=1,u.tokensSold+=d.tokens,u.grossRevenue+=d.revenueIdr,u.capitalCost+=d.cogsIdr,u.grossProfit+=d.profitIdr}let i=[n.ERA1,n.ERA2,n.ERA3].map((l)=>({...l,marginPercent:U(l.grossProfit,l.grossRevenue)})),s=(l)=>{let d=l.reduce((u,p)=>({salesCount:u.salesCount+p.salesCount,tokensSold:u.tokensSold+p.tokensSold,grossRevenue:u.grossRevenue+p.grossRevenue,capitalCost:u.capitalCost+p.capitalCost,grossProfit:u.grossProfit+p.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...d,marginPercent:U(d.grossProfit,d.grossRevenue)}},a=s([i[2]]),o=s([i[0],i[1]]),r=s(i);return{eras:i,activeTotal:a,archiveTotal:o,allTime:r}}function wn(t,e,n){let i=le(n);if(e==="all")return t;if(e==="year")return t.filter((s)=>{let a=K(s.createdAt);return Number.isFinite(a)&&le(a).year===i.year});if(e==="month")return t.filter((s)=>{let a=K(s.createdAt);return Number.isFinite(a)&&le(a).ym===i.ym});if(e==="week"){let s=Date.parse(`${i.ymd}T00:00:00+07:00`)-518400000;return t.filter((a)=>{let o=K(a.createdAt);return Number.isFinite(o)&&o>=s})}if(e==="day")return t.filter((s)=>{let a=K(s.createdAt);return Number.isFinite(a)&&le(a).ymd===i.ymd});return t}function kn(t,e,n=!1){let i=le(e),s=n?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(t==="day")return`Today (${i.ymd})`;if(t==="week")return"Last 7 Days";if(t==="month")return`Month (${i.ym})`;if(t==="year")return`Year (${i.year}) · ${s}`;return s}function Pe(t,e=[],n=[]){let i=Array.isArray(t?.accountWallets)?t.accountWallets:[],s=i.length>0?i.filter((v)=>v.status!=="RETIRED"&&v.status!=="BANNED"):(Array.isArray(e)?e:[]).filter((v)=>v.status!=="RETIRED"&&v.status!=="BANNED"),a=Array.isArray(n)&&n.length>0?ge(n,t?.weightedRates):je(t?.weightedRates),o=t?.assetValuation,r=o&&Number.isFinite(Number(o.brlCount))?Math.round(Number(o.brlCount)*100)/100:Math.round(s.reduce((v,h)=>v+(Number(h.brl)||0),0)*100)/100,l=o&&Number.isFinite(Number(o.minecoinsCount))?Math.round(Number(o.minecoinsCount)):Math.round(s.reduce((v,h)=>v+(Number(h.minecoins)||0),0)),d=o&&Number.isFinite(Number(o.tokensCount))?Math.round(Number(o.tokensCount)):Math.round(s.reduce((v,h)=>v+(Number(h.tokens??h.tokenBalance)||0),0)),u=Math.round(s.reduce((v,h)=>v+(Number(h.costumeTokens)||0),0)),p=Math.round(r*a.brlRateIdr),y=Math.round(l*a.minecoinRateIdr),m=Math.round(d*a.tokenRateIdr);return{activeAccountsCount:s.length,totalBrl:r,brlIdr:p,totalMinecoins:l,minecoinsIdr:y,totalTokens:d,tokensIdr:m,totalCostumeTokens:u,totalValueIdr:p+y+m,rates:a}}function Tt(t=[]){let e=(Array.isArray(t)?t:[]).filter((a)=>a?.status==="SUCCESS"&&Ge(a).id==="ERA2").sort((a,o)=>(K(o.createdAt)||0)-(K(a.createdAt)||0)),n=e.reduce((a,o)=>a+Math.max(0,Number(o.tokenCost)||0),0),i=Math.ceil(n/20),s=e.map((a)=>{let o=Math.max(0,Number(a.tokenCost)||0),r=Math.round(o*5950);return{id:`win-${a.id}`,occurredAt:a.createdAt,type:"HIVE_SALE",description:`${a.itemName||"Hive Gift"} (${o} tok · COGS Rp ${r.toLocaleString("id-ID")})`,orderId:a.id,recipient:a.gamertag||null,accountName:a.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(a.totalNominal)||0)),cashOut:r,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:o}});if(i>0)s.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${i} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${i} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:i*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:i*2740,minecoinsOut:i*2635,tokensIn:i*20,tokensOut:0});return s}function St(t,e=[],n="all",i={}){let s=typeof i==="number"?{nowMs:i,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:i?.nowMs??Date.now(),brazilEraOnly:Boolean(i?.brazilEraOnly),ledgerEntries:Array.isArray(i?.ledgerEntries)?i.ledgerEntries:[]},{nowMs:a,brazilEraOnly:o,ledgerEntries:r}=s,l=(Array.isArray(e)?e:[]).filter((O)=>O?.status==="SUCCESS");if(l.length===0)return t;let d=t&&typeof t==="object"?t:{},u=r.length>0?ge(r,d.weightedRates):je(d.weightedRates),p=r.length>0||!X(d.weightedRates)?u.tokenRateIdr:null,y=On(l,p),m=Array.isArray(d.categories)?d.categories.find((O)=>O.code==="HIVE"):null,v=Number(m?.salesCount)||0;if(!o&&v>l.length&&Number(d.performance?.capitalCost)>0)return{...d,weightedRates:u,eraBreakdown:y,brazilEraOnly:o,eraReconciled:!0};let I=o?l.filter((O)=>Ge(O).id==="ERA3"):l,k=wn(I,n,a),P=0,H=0,se=0,fe=new Map;for(let O of k){let _=Z(O,p);P+=_.revenueIdr,H+=_.cogsIdr,se+=1;let ie=K(O.createdAt);if(!Number.isFinite(ie))continue;let ae=le(ie),W=n==="day"?`${ae.hour}:00`:n==="week"||n==="month"?ae.ymd.slice(5):ae.ym,Te=fe.get(W)||{label:W,revenue:0,netProfit:0,sales:0};Te.revenue+=_.revenueIdr,Te.netProfit+=_.profitIdr,Te.sales+=1,fe.set(W,Te)}let Ae=(Array.isArray(d.categories)?d.categories:[]).find((O)=>O.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},Ve=Number(Ae.grossRevenue)||0,ot=Number(Ae.capitalCost)||0,rt=Number(Ae.salesCount)||0,_e=Number(d.performance?.opCost??d.opExpenses?.totalIdr)||0,Me=n==="all",Ne=P+(Me?Ve:0),ct=H+(Me?ot:0),Be=se+(Me?rt:0),lt=Ne-ct,dt=lt-_e,fn=Be>0?Math.round(Ne/Be):0,ut=new Map;for(let O of Array.isArray(d.monthlyMatrix)?d.monthlyMatrix:[])if(O?.month)ut.set(O.month,Number(O.opCost)||0);let De=new Map;for(let O of I){let _=K(O.createdAt);if(!Number.isFinite(_))continue;let ie=le(_).ym,ae=Z(O,p),W=De.get(ie)||{month:ie,grossRevenue:0,capitalCost:0,opCost:ut.get(ie)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};W.grossRevenue+=ae.revenueIdr,W.capitalCost+=ae.cogsIdr,W.grossProfit+=ae.profitIdr,W.sales+=1,De.set(ie,W)}let mn=Array.from(De.values()).sort((O,_)=>_.month.localeCompare(O.month)).map((O)=>{let _=O.grossProfit-O.opCost;return{...O,netProfit:_,marginPercent:U(_,O.grossRevenue)}}),pt=Array.from(fe.values()).sort((O,_)=>O.label.localeCompare(_.label)),be=o?y.activeTotal:y.allTime,{grossRevenue:Ce,capitalCost:ft,grossProfit:mt}=be,me=Ce+Ve,yn=ft+ot,yt=be.salesCount+rt,gt=me-yn,gn=Number(d.opExpenses?.totalIdr??_e)||0,xn=gt-gn,vn=[{code:"HIVE",label:"Hive Gifting",salesCount:be.salesCount,grossRevenue:Ce,capitalCost:ft,grossProfit:mt,marginPercent:U(mt,Ce),revenueSharePercent:U(Ce,me)},{...Ae,revenueSharePercent:U(Ve,me)}],G=d.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},xt=G.tokensIdr>0&&!X(d.weightedRates)?G.tokensIdr:Math.round((Number(G.tokensCount)||0)*u.tokenRateIdr),vt=G.minecoinsIdr>0&&!X(d.weightedRates)?G.minecoinsIdr:Math.round((Number(G.minecoinsCount)||0)*u.minecoinRateIdr),ht=G.brlIdr>0&&!X(d.weightedRates)?G.brlIdr:Math.round((Number(G.brlCount)||0)*u.brlRateIdr),bt={...G,tokensIdr:xt,minecoinsIdr:vt,brlIdr:ht,totalIdr:xt+vt+ht},It=Number(d.bankBalance)||0,He=It+bt.totalIdr;return{...d,weightedRates:u,assetValuation:bt,netWorth:He,performance:{range:n,label:kn(n,a,o),grossRevenue:Ne,capitalCost:ct,opCost:_e,grossProfit:lt,netProfit:dt,marginPercent:U(dt,Ne),salesCount:Be,aov:fn},chartBuckets:pt.length>0?pt:d.chartBuckets||[],monthlyMatrix:mn,categories:vn,ratios:{...d.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:yt>0?Math.round(me/yt):0,grossMargin:U(gt,me),netMargin:U(xn,me),cashLiquidityRatio:He>0?U(It,He):d.ratios?.cashLiquidityRatio||0},eraBreakdown:y,brazilEraOnly:o,eraReconciled:!0}}var Ke=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var An=new Set(["HIVE_SALE","REFUND_REVERSAL"]),zt=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Qe=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],Pt=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],Nn={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},de=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],Xe=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function Cn(t={},e={},n=""){let i=[],s=String(n||"").trim();for(let a of Xe){let o=e[a.key];if(o===""||o===null||o===void 0)continue;let r=Math.round(Number(t?.[a.key])||0),l=Math.max(0,Math.round(Number(o)||0)),d=l-r;if(d===0)continue;i.push({type:"BANK_ADJUSTMENT",description:s?`${s} (${a.label})`:`Balance Sync: ${a.label} -> ${x(l)}`,accountName:null,paymentChannel:a.key,cashIn:d>0?d:0,cashOut:d<0?Math.abs(d):0})}return i}function Tn(t,e="QRIS",n="BANK",i=""){let s=Math.round(Number(t)||0);if(s<=0)throw Error("Transfer amount must be greater than Rp 0");let a=String(e||"QRIS").toUpperCase(),o=String(n||"BANK").toUpperCase();if(a===o)throw Error("Source and destination channels must be different");let r=(d)=>Xe.find((u)=>u.key===d)?.label||d,l=String(i||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${l} Out (${r(a)} -> ${r(o)})`,accountName:null,paymentChannel:a,cashIn:0,cashOut:s},{type:"BANK_ADJUSTMENT",description:`${l} In (${r(a)} -> ${r(o)})`,accountName:null,paymentChannel:o,cashIn:s,cashOut:0}]}var Sn=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],$n=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],Rn={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function R(t){let e=Math.round(Number(t)||0);return e>0?e:0}function $t(t){let e=Number(t)||0;return e>0?Math.round(e*100)/100:0}function Ye(t,e){if(!t)return"-";return`${t>0?"+":"-"}${e(Math.abs(t))}`}function Ze(t){if(!t)return"COIN_SALE";if(zt.some((e)=>e.id===t))return t;return Nn[String(t).toLowerCase()]||"COIN_SALE"}function Je(t=[],e=[],n="filter"){let i=new Map;for(let o of[...t,...e]){let r=String(o?.gamertag||"").trim();if(!r||i.has(r.toLowerCase()))continue;i.set(r.toLowerCase(),{gamertag:r,status:String(o?.status||"ACTIVE").toUpperCase()})}let s=Array.from(i.values()).sort((o,r)=>{let l=o.status==="RETIRED"||o.status==="BANNED"?1:0,d=r.status==="RETIRED"||r.status==="BANNED"?1:0;if(l!==d)return l-d;return o.gamertag.localeCompare(r.gamertag)}),a=n==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let o of s){let r=o.status==="RETIRED"||o.status==="BANNED";a.push({value:o.gamertag,label:n==="filter"?`Account: ${o.gamertag}${r?` (${o.status})`:""}`:`${o.gamertag}${r?` (${o.status})`:""}`})}return a}function zn(t){let e=String(t||"").trim();if(!e)return;let n=/^\d{4}-\d{2}-\d{2}$/.test(e)?`${e}T12:00:00+07:00`:e,i=new Date(n);if(Number.isNaN(i.getTime()))throw Error("Invalid backdate selected");return i.toISOString()}function Pn(t){let e=String(t||"").trim();if(!e||e==="__NONE__"||e==="ALL"||e==="-")return null;return e}function Ln(t,e={}){let n=Ze(t),i=zn(e.backdate),s=Pn(e.accountName),a=e.paymentChannel?String(e.paymentChannel).toUpperCase():null,o=i?{occurredAt:i}:{};switch(n){case"COIN_SALE":{let r=String(e.itemName||"").trim()||"Minecoins",l=String(e.buyer||"").trim()||null,d=String(e.recipient||"").trim()||l,u=R(e.cashIn),p=R(e.cashOut),y=R(e.minecoinsIn),m=R(e.minecoinsOut),v=R(e.capitalCostIdr),h=String(e.description||"").trim()||`${r}${l?` -> ${l}`:""}`;return{...o,type:"COIN_SALE",description:h,buyer:l,recipient:d,itemName:r,accountName:s,paymentChannel:a||"QRIS",cashIn:u,cashOut:p,minecoinsIn:y,minecoinsOut:m,...p===0&&v>0?{capitalCostIdr:v}:{}}}case"FX_DEPOSIT":{let r=$t(e.fxIn),l=R(e.cashOut),d=String(e.description||"").trim()||`DEPOSIT BRL (R$ ${r})`;return{...o,type:"FX_DEPOSIT",description:d,accountName:s,paymentChannel:a||"BANK",fxCurrency:"BRL",fxIn:r,cashOut:l}}case"MINECOIN_BUY":{let r=R(e.minecoinsIn),l=$t(e.fxOut),d=R(e.cashOut),u=String(e.description||"").trim()||`Buy ${b(r)} Minecoins`;return{...o,type:"MINECOIN_BUY",description:u,accountName:s,minecoinsIn:r,cashOut:d,fxCurrency:l>0?"BRL":null,fxOut:l}}case"TOKEN_CONVERT":{let r=R(e.tokensIn),l=R(e.minecoinsOut),d=String(e.description||"").trim()||`${r} gift tokens`;return{...o,type:"TOKEN_CONVERT",description:d,accountName:s,tokensIn:r,minecoinsOut:l}}case"GIVEAWAY":{let r=R(e.tokensOut),l=R(e.cashOut),d=R(e.capitalCostIdr),u=String(e.recipient||"").trim()||null,p=String(e.description||"").trim()||"Giveaway / Promo";return{...o,type:"GIVEAWAY",description:p,accountName:s,recipient:u,tokensOut:r,cashOut:l,...d>0?{capitalCostIdr:d}:{}}}case"OP_COST":{let r=R(e.cashOut),l=R(e.minecoinsOut),d=String(e.description||"").trim()||"OP Cost";return{...o,type:"OP_COST",description:d,accountName:s,paymentChannel:a,cashOut:r,minecoinsOut:l}}case"PRIVE":{let r=R(e.cashOut),l=String(e.description||"").trim()||"Prive Withdrawal";return{...o,type:"PRIVE",description:l,accountName:s,paymentChannel:a||"BANK",cashOut:r}}case"BANK_ADJUST":{let r=e.adjustKind||"CASHBACK_INTEREST",l=R(e.amount),d=r==="BANK_OUT",u=r==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":r==="BANK_IN"||r==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",p=u==="CAPITAL_INJECTION"?"Capital Injection":u==="BANK_ADJUSTMENT"?d?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...o,type:u,description:String(e.description||"").trim()||p,accountName:s,paymentChannel:a||"BANK",cashIn:d?0:l,cashOut:d?l:0}}case"TOKEN_WRITE_OFF":{let r=R(e.tokensOut),l=R(e.capitalCostIdr),d=String(e.description||"").trim()||"Token Write-Off";return{...o,type:"TOKEN_WRITE_OFF",description:d,accountName:s,tokensOut:r,...l>0?{capitalCostIdr:l}:{}}}}}function We(t,e){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${t.map((n)=>`<button type="button" data-${e}="${c(n.id)}" class="btn btn-sm btn-secondary btn-pill mono">${c(n.label)}</button>`).join("")}
      </div>
    `}function Vn(t){let e=Ze(t.mode),n=Je(t.accounts||[],[],"picker"),i=t.accountName||n.find((r)=>r.value!=="__NONE__")?.value||"__NONE__",s=t.paymentChannel||(e==="FX_DEPOSIT"||e==="PRIVE"?"BANK":"QRIS"),a=Number(t.rates?.tokenRateIdr)||j.tokenRateIdr,o="";if(e==="COIN_SALE")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${We(Qe,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${c(t.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${c(t.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${c(t.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(t.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${c(t.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${c(t.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${c(t.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${w({id:"ql-channel",options:de,value:s,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${w({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(e==="FX_DEPOSIT")o=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${c(t.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(t.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${c(t.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${w({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${w({id:"ql-channel",options:de,value:s,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(e==="MINECOIN_BUY")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${We(Qe,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${c(t.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(t.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${c(t.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${c(t.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${w({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
          </div>
        `;else if(e==="TOKEN_CONVERT")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${We(Pt,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${c(t.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${c(t.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${c(t.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${w({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
          </div>
        `;else if(e==="GIVEAWAY")o=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${c(t.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${c(t.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${c(t.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(t.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${w({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${c(b(Math.round(a)))} / tok).
          </div>
        `;else if(e==="OP_COST")o=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${c(t.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(t.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${c(t.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${w({id:"ql-channel",options:de,value:s,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${w({id:"ql-account",options:n,value:"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(e==="PRIVE")o=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${c(t.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${c(t.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${w({id:"ql-channel",options:de,value:s,action:"ql-set-channel"})}
          </div>
        `;else if(e==="BANK_ADJUST"){let r=t.adjustKind||"CASHBACK_INTEREST";o=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${q({options:Sn,value:r,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${c(t.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${c(t.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${w({id:"ql-channel",options:de,value:s,action:"ql-set-channel"})}
          </div>
        `}else if(e==="TOKEN_WRITE_OFF")o=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${c(t.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${c(t.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${w({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${c(t.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${zt.map((r)=>`<button type="button" data-ql-mode="${c(r.id)}" class="btn btn-sm btn-pill ${e===r.id?"btn-primary":"btn-secondary"}">${c(r.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${o}
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Backdate Entry (optional — defaults to now)</span>
            <input id="ql-backdate" type="date" class="field-input mono" value="${c(t.backdate??"")}" />
          </label>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function _n(t,e,n){let i=(s,a)=>{let o=t.querySelector(s);if(o)o.value=String(a)};if(e==="COIN_SALE")if(i("#ql-item",n.itemName),i("#ql-cash-out",n.idrCost),n.fxOut>0)i("#ql-mc-in",0),i("#ql-mc-out",n.minecoins);else i("#ql-mc-in",n.minecoins),i("#ql-mc-out",n.minecoins),i("#ql-cap-cost","");else if(e==="MINECOIN_BUY")i("#ql-mc-in",n.minecoins),i("#ql-cash-out",n.idrCost),i("#ql-fx-out",n.fxOut),i("#ql-desc",n.fxOut>0?`Buy ${b(n.minecoins)} Minecoins (BRL)`:`Buy ${b(n.minecoins)} Minecoins`)}function Mn(t,e){let n=(i,s)=>{let a=t.querySelector(i);if(a)a.value=String(s)};n("#ql-tok-in",e.tokens),n("#ql-mc-out",e.minecoinsOut),n("#ql-desc",e.description)}function xe(t,e="COIN_SALE"){let{state:n}=t,s=Je(n.accounts||[],n.financeSummary?.accountWallets||[],"picker").find((r)=>r.value!=="__NONE__")?.value||"__NONE__",a={mode:Ze(e),accounts:n.accounts||[],accountName:s,paymentChannel:"QRIS",adjustKind:"CASHBACK_INTEREST",backdate:"",rates:n.ledgerRates||n.financeSummary?.weightedRates||null},o=()=>{let r=Vn(a);F(r,(l)=>{let d=B(l,(y,m)=>{if(y==="ql-set-account")a.accountName=m;if(y==="ql-set-channel")a.paymentChannel=m});Q(l,"ql-adjust-kind",(y)=>{a.adjustKind=y;let m=l.querySelector("#ql-desc");if(m){let v={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};m.value=v[y]||m.value}}),l.querySelectorAll("[data-ql-mode]").forEach((y)=>{y.addEventListener("click",()=>{a.mode=y.getAttribute("data-ql-mode"),a.backdate=l.querySelector("#ql-backdate")?.value||"",a.paymentChannel=a.mode==="FX_DEPOSIT"||a.mode==="PRIVE"?"BANK":"QRIS",o()})}),l.querySelectorAll("[data-mc-preset]").forEach((y)=>{y.addEventListener("click",()=>{let m=Qe.find((v)=>v.id===y.getAttribute("data-mc-preset"));if(!m)return;if(_n(l,a.mode,m),a.mode==="COIN_SALE"&&m.fxOut>0){let v=Number(a.rates?.minecoinRateIdr)||j.minecoinRateIdr,h=l.querySelector("#ql-cap-cost");if(h)h.value=String(Math.round(m.minecoins*v))}f(`Applied ${m.label}`,"info")})}),l.querySelectorAll("[data-tok-preset]").forEach((y)=>{y.addEventListener("click",()=>{let m=Pt.find((v)=>v.id===y.getAttribute("data-tok-preset"));if(!m)return;Mn(l,m),f(`Applied ${m.label}`,"info")})});let u=l.querySelector("#ql-form"),p=l.querySelector("#ql-submit");return u?.addEventListener("submit",async(y)=>{y.preventDefault();let m=(h)=>l.querySelector(h)?.value??"",v;try{v=Ln(a.mode,{accountName:a.accountName,paymentChannel:a.paymentChannel,adjustKind:a.adjustKind,backdate:m("#ql-backdate"),buyer:m("#ql-buyer"),itemName:m("#ql-item"),description:m("#ql-desc"),recipient:m("#ql-recipient"),cashIn:m("#ql-cash-in"),cashOut:m("#ql-cash-out"),fxIn:m("#ql-fx-in"),fxOut:m("#ql-fx-out"),minecoinsIn:m("#ql-mc-in"),minecoinsOut:m("#ql-mc-out"),tokensIn:m("#ql-tok-in"),tokensOut:m("#ql-tok-out"),capitalCostIdr:m("#ql-cap-cost"),amount:m("#ql-amount")})}catch(h){f(h?.message||"Invalid input","error");return}if(v.type==="GIVEAWAY"&&v.tokensOut<=0&&v.cashOut<=0){f("Enter tokens out or cash out for giveaway","error");return}if(v.type==="OP_COST"&&v.cashOut<=0&&v.minecoinsOut<=0){f("Enter cash out or minecoins out for OP cost","error");return}p.disabled=!0;try{let h=await E("/api/admin/ledger",v);A();let I=h?.entry?.orderId||h?.entry?.type||"Entry";if(f(`Saved ${I}`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(h){f(h?.message||"Failed saving ledger entry","error"),p.disabled=!1}}),d})};o()}function Bn({tab:t="sync",channels:e={},fromChannel:n="QRIS",toChannel:i="BANK"}={}){let s={BANK:Math.round(Number(e?.BANK)||0),QRIS:Math.round(Number(e?.QRIS)||0)},a=s.BANK+s.QRIS,o=t==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${w({id:"bs-from",options:de,value:n,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${w({id:"bs-to",options:de,value:i,action:"bs-set-to"})}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${s[n]>0?s[n]:""}" placeholder="e.g. 250000" required />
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
                  ${Xe.map((r)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${c(r.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${x(s[r.key])} &middot; ${c(r.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${c(r.key)}"
                            data-bs-channel="${c(r.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${s[r.key]}"
                            aria-label="${c(r.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${x(a)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${x(a)}</strong></span>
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
      <div class="modal-panel" style="display:flex;flex-direction:column;gap:14px;">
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
        ${o}
      </div>
    `}function et(t,e="sync"){let n=t.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},i={tab:e==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},s=()=>{let a=Bn({tab:i.tab,channels:n,fromChannel:i.fromChannel,toChannel:i.toChannel});F(a,(o)=>{let r=B(o,(p,y)=>{if(p==="bs-set-from")i.fromChannel=y;if(p==="bs-set-to")i.toChannel=y});o.querySelectorAll("[data-bs-tab]").forEach((p)=>{p.addEventListener("click",()=>{i.tab=p.getAttribute("data-bs-tab")||"sync",s()})}),o.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{A(),xe(t,"BANK_ADJUST")});let l=()=>{let p=0;o.querySelectorAll("[data-bs-channel]").forEach((m)=>{p+=Math.max(0,Math.round(Number(m.value)||0))});let y=o.querySelector("#bs-new-total");if(y)y.textContent=x(p)};return o.querySelectorAll("[data-bs-channel]").forEach((p)=>{p.addEventListener("input",l)}),o.querySelector("#bs-sync-form")?.addEventListener("submit",async(p)=>{p.preventDefault();let y={};o.querySelectorAll("[data-bs-channel]").forEach((I)=>{y[I.getAttribute("data-bs-channel")]=I.value});let m=o.querySelector("#bs-sync-note")?.value||"",v=Cn(n,y,m);if(v.length===0){f("All balances already match","info"),A();return}let h=o.querySelector("#bs-sync-submit");if(h)h.disabled=!0;try{for(let I of v)await E("/api/admin/ledger",I);if(A(),f(`Synced ${v.length} channel balance(s)`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(I){if(f(I?.message||"Failed syncing balances","error"),h)h.disabled=!1}}),o.querySelector("#bs-transfer-form")?.addEventListener("submit",async(p)=>{p.preventDefault();let y=o.querySelector("#bs-transfer-amount")?.value,m=o.querySelector("#bs-transfer-note")?.value||"",v;try{v=Tn(y,i.fromChannel,i.toChannel,m)}catch(I){f(I?.message||"Invalid transfer input","error");return}let h=o.querySelector("#bs-transfer-submit");if(h)h.disabled=!0;try{for(let I of v)await E("/api/admin/ledger",I);if(A(),f(`Recorded ${x(Number(y))} transfer`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(I){if(f(I?.message||"Failed recording transfer","error"),h)h.disabled=!1}}),r})};s()}async function tt(t,e={}){let{state:n}=t,i=new URLSearchParams;if(n.ledgerAccountFilter&&n.ledgerAccountFilter!=="ALL")i.set("account",n.ledgerAccountFilter);if(n.ledgerTypeFilter&&n.ledgerTypeFilter!=="ALL")i.set("type",n.ledgerTypeFilter);if(i.set("showTryHistory",n.ledgerShowTryHistory?"true":"false"),n.ledgerSearch&&n.ledgerSearch.trim())i.set("search",n.ledgerSearch.trim());i.set("page",String(n.ledgerPage||1)),i.set("limit","25");let s=await C(`/api/admin/ledger?${i.toString()}`,e);if(n.ledgerEntries=Array.isArray(s.entries)?s.entries:[],n.ledgerPagination=s.pagination||{page:1,limit:25,total:0,totalPages:1},s.rates)n.ledgerRates=s.rates;return s}function Dn(t,{readOnly:e=!1}={}){if(!t||t.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return t.map((n)=>{let i=(Number(n.cashIn)||0)-(Number(n.cashOut)||0),s=Math.round(((Number(n.fxIn)||0)-(Number(n.fxOut)||0))*100)/100,a=(Number(n.minecoinsIn)||0)-(Number(n.minecoinsOut)||0),o=(Number(n.tokensIn)||0)-(Number(n.tokensOut)||0),r=n.fxCurrency==="TRY"&&s!==0,l=n.fxCurrency==="BRL"&&s!==0,d=Rn[n.type]||{label:n.type,cls:"badge-muted"},u=e||An.has(n.type)&&Boolean(n.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${d.cls}">${c(d.label)}</span>
                    ${n.orderId?`<strong class="mono" style="font-size:12px;">${c(n.orderId)}</strong>`:""}
                    ${r?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${l?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${c(n.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${c(M(n.occurredAt))}
                    ${n.recipient?` &middot; &rarr; ${c(n.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${i>0?"var(--success)":i<0?"var(--danger)":"var(--text-muted)"};">
                  ${c(Ye(i,x))}
                </td>
                <td class="num-right mono" style="color:${l?"var(--success)":"var(--text-muted)"};">
                  ${s===0?"-":`${s>0?"+":"-"}${c(b(Math.abs(s)))} ${c(n.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${a>0?"var(--accent-text)":a<0?"var(--warning)":"var(--text-muted)"};">
                  ${c(Ye(a,b))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${o>0?"var(--success)":o<0?"var(--danger)":"var(--text-muted)"};">
                  ${c(Ye(o,b))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${c(n.accountName||"-")}</div>
                  ${n.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${c(n.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${e?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':u?'<span style="font-size:11px;color:var(--text-muted);">Auto</span>':`<button type="button" data-ledger-del="${c(n.id)}" class="btn btn-sm btn-danger" title="Delete manual entry">Del</button>`}
                </td>
              </tr>
            `}).join("")}function Rt(t,e){let n=(e.ledgerSearch||"").trim().toLowerCase(),i=e.ledgerTypeFilter||"ALL",s=i==="ALL"?null:new Set(i.split(",")),a=t.filter((p)=>{if(s&&!s.has(p.type))return!1;if(n){if(![p.description,p.orderId,p.accountName,p.recipient,p.type].filter(Boolean).join(" ").toLowerCase().includes(n))return!1}return!0}),o=25,r=a.length,l=Math.max(1,Math.ceil(r/25)),d=Math.min(l,Math.max(1,Number(e.ledgerPage)||1)),u=(d-1)*25;return{entries:a.slice(u,u+25),pagination:{page:d,limit:25,total:r,totalPages:l}}}function Lt(t){let{state:e}=t,n=Je(e.accounts||[],e.financeSummary?.accountWallets||[],"filter"),i=e.ledgerRates||e.financeSummary?.weightedRates,s=e.ledgerEntries||[],a=ge(s,i),o=Pe(e.financeSummary,e.accounts,s),r=e.ledgerMethodTab||"BRAZIL",l=Tt(e.orders||[]),d=[{value:"BRAZIL",label:`Brazil Method (Live · ${b(e.ledgerPagination?.total??s.length)})`},{value:"WINDOWS",label:`Windows Bundle (${b(l.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${b(Ke.length)})`}],u=s,p=e.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},y=r==="WINDOWS"||r==="TURKEY";if(r==="WINDOWS"){let m=Rt(l,e);u=m.entries,p=m.pagination}else if(r==="TURKEY"){let m=Rt(Ke,e);u=m.entries,p=m.pagination}return`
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
              ${N.refresh}<span>${e.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${N.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${b(o.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${x(o.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${c(Number(o.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${x(o.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${b(o.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${x(o.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${b(o.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${x(o.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${b(o.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${a?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${x(a.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${c(Number(a.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${c(Number(a.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${q({options:d,value:r,action:"ledger-method-tab"})}
          </div>

          ${r==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:r==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:240px;">
                         ${w({id:"ledger-account",options:n,value:e.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${z({id:"switch-try-history",checked:Boolean(e.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${q({options:$n,value:e.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${c(e.ledgerSearch||"")}"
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
                ${Dn(u,{readOnly:y})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${p.page} of ${p.totalPages} &middot; ${b(p.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${p.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${p.page>=p.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function Vt(t,e){let n=t.querySelector("#ledger-view-root");if(!n)return()=>{};let i=null,s=async()=>{let r=typeof document<"u"?document.activeElement:null,l=r?.id==="ledger-search-input",d=l?r.selectionStart:null,u=l?r.selectionEnd:null;e.state.ledgerLoading=!0;try{await tt(e)}catch(p){f(p?.message||"Failed loading ledger","error")}finally{if(e.state.ledgerLoading=!1,e.render(),l){let p=t.querySelector("#ledger-search-input");if(p){if(p.focus(),d!==null&&u!==null)p.setSelectionRange(d,u)}}}},a=B(n,(r,l)=>{if(r==="set-ledger-account")e.state.ledgerAccountFilter=l,e.state.ledgerPage=1,s()});return n.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{xe(e,"COIN_SALE")}),n.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{et(e,"sync")}),n.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{L({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let r of Ct)await E("/api/admin/ledger",r);if(f("Logged Dec 12 Brazil batch (5 entries)","success"),typeof e.refreshDashboardData==="function")await e.refreshDashboardData({quiet:!0});else await s()}})}),n.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{s()}),n.querySelector("#switch-try-history")?.addEventListener("click",()=>{e.state.ledgerShowTryHistory=!e.state.ledgerShowTryHistory,e.state.ledgerPage=1,s()}),Q(n,"ledger-method-tab",(r)=>{e.state.ledgerMethodTab=r||"BRAZIL",e.state.ledgerPage=1,e.render()}),Q(n,"ledger-type",(r)=>{if(e.state.ledgerTypeFilter=r,e.state.ledgerPage=1,(e.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")s();else e.render()}),n.querySelector("#ledger-search-input")?.addEventListener("input",(r)=>{if(e.state.ledgerSearch=r.target.value,e.state.ledgerPage=1,(e.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let l=r.target.selectionStart,d=r.target.selectionEnd;e.render();let u=t.querySelector("#ledger-search-input");if(u){if(u.focus(),l!==null&&d!==null)u.setSelectionRange(l,d)}return}clearTimeout(i),i=setTimeout(()=>{s()},280)}),n.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((e.state.ledgerPage||1)>1)if(e.state.ledgerPage-=1,(e.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")s();else e.render()}),n.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((e.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let l=e.state.ledgerPagination?.totalPages||1;if((e.state.ledgerPage||1)<l)e.state.ledgerPage=(e.state.ledgerPage||1)+1,s()}else e.state.ledgerPage=(e.state.ledgerPage||1)+1,e.render()}),n.querySelectorAll("[data-ledger-del]").forEach((r)=>{r.addEventListener("click",()=>{let l=r.getAttribute("data-ledger-del"),d=(e.state.ledgerEntries||[]).find((u)=>u.id===l);if(!d)return;L({title:"Delete Manual Ledger Entry?",message:`Removes "${d.description}" (${M(d.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await re(`/api/admin/ledger/${encodeURIComponent(l)}`),f("Ledger entry deleted","info"),typeof e.refreshDashboardData==="function")await e.refreshDashboardData({quiet:!0});else await s()}})})}),()=>{clearTimeout(i),a()}}function ue(t){return St(t?.financeSummary||null,t?.orders||[],t?.financeRange||"all",{brazilEraOnly:Boolean(t?.brazilEraOnly),ledgerEntries:t?.ledgerEntries||[]})}var Hn=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],qn=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],Fn=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function Un(t="all"){return{range:t,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function _t(t){if(t>=1e6)return`${(t/1e6).toFixed(1)}M`;if(t>=1000)return`${Math.round(t/1000)}k`;return String(Math.round(t))}function jn(t,e){if(!t||t.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(e!==null&&e!==void 0&&t[e])return{...t[e],idx:e};let n=0;for(let i=1;i<t.length;i++)if((t[i].revenue||0)>=(t[n].revenue||0))n=i;return{...t[n],idx:n}}function Mt(t){let e=Number(t.revenue)||0,n=Number(t.netProfit)||0,i=e>0?Math.round(n/e*100):0;return`
      <span><strong>${c(t.label)}</strong> &middot; ${b(t.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${x(e)}</strong> &middot;
        <span style="color:${n>=0?"var(--success)":"var(--danger)"};">Net <strong>${x(n)}</strong> (${i}%)</span>
      </span>
    `}function Gn(t,e){let n=Array.isArray(t)&&t.length>0?t:[{label:"-",revenue:0,netProfit:0,sales:0}],i=Math.max(1e5,...n.map((v)=>Math.max(0,Number(v.revenue)||0))),s=n.length>14?30:48,a=Math.max(520,62+n.length*s),o=198,r=48,l=30,d=152,u=(a-48-12)/n.length,p=Math.max(6,Math.min(15,Math.floor(u*0.34))),y=Math.max(24,Math.floor(u*0.92)),m=jn(n,e);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${a} 198" style="width:100%;min-width:${Math.min(a,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${a-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${a-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${a-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${c(_t(i))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${c(_t(i/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${n.map((v,h)=>{let I=48+u*h+u/2,k=Math.max(0,Number(v.revenue)||0),P=Number(v.netProfit)||0,H=k>0?Math.max(6,Math.round(k/i*152)):3,se=P>0?Math.max(6,Math.round(P/i*152)):3,fe=m.idx===h&&e!==null&&e!==void 0,at=P<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${h}" style="cursor:pointer;">
                        <rect data-chart-bg="${h}" x="${I-y/2}" y="10" width="${y}" height="162" rx="8" fill="${fe?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${I-p-1.5}" y="${166-H}" width="${p}" height="${H}" rx="3" fill="var(--accent)" opacity="${k>0?0.92:0.24}"/>
                        <rect x="${I+1.5}" y="${166-se}" width="${p}" height="${se}" rx="3" fill="${at}" opacity="${P!==0?0.92:0.24}"/>
                        <text x="${I}" y="190" text-anchor="middle" fill="${fe?"var(--accent-text)":"var(--text-muted)"}" font-size="${n.length>20?"9.5":"11"}" font-weight="700">${c(v.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${Mt(m)}
        </div>
      </div>
    `}async function ve(t,e={}){let{state:n}=t,i=n.financeRange||"all",s=await C(`/api/admin/finance/summary?range=${encodeURIComponent(i)}`,e);if(s.summary){n.financeSummary=s.summary,n.ledgerRates=s.summary.weightedRates||n.ledgerRates;let a=s.summary.monthlyMatrix||[];if(a.length>0&&(!n.priveMonth||!a.some((o)=>o.month===n.priveMonth)))n.priveMonth=a[0].month}return s}async function Ee(t,e={}){let{state:n}=t,i=new URLSearchParams;if(i.set("range",n.financeRange||"all"),i.set("category",n.txCategoryFilter||"ALL"),i.set("method",n.txMethodFilter||"ALL"),n.txSearch&&n.txSearch.trim())i.set("search",n.txSearch.trim());i.set("page",String(n.txPage||1)),i.set("limit","25");let s=await C(`/api/admin/finance/transactions?${i.toString()}`,e);return n.txItems=Array.isArray(s.items)?s.items:[],n.txPagination=s.pagination||{page:1,limit:25,total:0,totalPages:1},s}function nt(t){let{state:e}=t,n=e.financeRange||"all",i=Boolean(e.brazilEraOnly),s=ue(e),a=s?.performance||Un(n),o=s?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${i?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${i?"Brazil Method Only (Dec 12+) · Show All":"All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${c(a.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${Hn.map((r)=>{let l=n===r.key;return`<button type="button" data-set-range="${r.key}" aria-pressed="${l?"true":"false"}" class="btn btn-sm btn-pill ${l?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${r.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${x(a.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${x(a.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${x(a.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${a.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${x(a.netProfit)} <span style="font-size:12px;">(${a.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${b(a.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${x(a.aov)})</span>
            </div>
          </div>
        </div>

        ${Gn(o,e.activeChartIdx)}
      </div>
    `}function st(t,e,n){t.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{e.state.brazilEraOnly=!e.state.brazilEraOnly,e.state.activeChartIdx=null,e.render()}),t.querySelectorAll("[data-set-range]").forEach((s)=>{s.addEventListener("click",async()=>{let a=s.getAttribute("data-set-range");if(!a||a===e.state.financeRange)return;e.state.financeRange=a,e.state.activeChartIdx=null,e.state.txPage=1,e.state.financeLoading=!0;try{let o=[ve(e)];if(typeof n==="function")o.push(n());await Promise.all(o)}catch(o){f(o?.message||"Failed loading range data","error")}finally{e.state.financeLoading=!1,e.render()}})});let i=(s)=>{let a=ue(e.state)?.chartBuckets||[];if(!a[s])return;e.state.activeChartIdx=s;let o=t.querySelector("#chart-readout-bar");if(o)o.innerHTML=Mt({...a[s],idx:s});t.querySelectorAll("[data-chart-bg]").forEach((r)=>{let l=Number(r.getAttribute("data-chart-bg"));r.setAttribute("fill",l===s?"var(--accent-soft)":"transparent")})};t.querySelectorAll("[data-chart-idx]").forEach((s)=>{let a=Number(s.getAttribute("data-chart-idx"));s.addEventListener("click",()=>i(a)),s.addEventListener("mouseenter",()=>i(a))})}function Kn(t){let e=t?.eraBreakdown?.eras||[{...D.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...D.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...D.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],n=[e[2],e[1],e[0]].filter(Boolean),i=t?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(i?.salesCount>0)&&i?`<span class="badge badge-success mono">All Time: ${b(i.salesCount)} orders &middot; ${x(i.grossRevenue)} &middot; ${i.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${n.map((a)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${a.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${a.badgeCls}">${c(a.shortLabel)}</span>
                        <span class="badge ${a.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${a.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${c(a.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${c(a.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${b(a.salesCount)} &middot; ${b(a.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${x(a.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${x(a.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${a.grossProfit>=0?"var(--success)":"var(--danger)"};">${x(a.grossProfit)} (${a.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${J.rowsCount} rows &middot; ${J.startDate} to ${J.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${x(J.closingCashIdr)}</strong> &middot;
            Prive ${x(J.priveIdr)} &middot;
            OP ${x(J.opCostIdr)} &middot;
            Cashback ${x(J.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function Yn(t){let e=t?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},n=Number(t?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:n>0?`${e.roi}%`:"INFINITE",sub:n>0?`On ${x(n)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:n>0?`${e.capitalMultiplier}x`:"INFINITE",sub:n>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${e.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:x(e.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${e.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${e.netMargin}%`,sub:"After OP & promo",color:e.netMargin>=0?"var(--success)":"var(--danger)"}].map((s)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${c(s.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${s.color};margin-top:3px;">${c(s.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${c(s.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function Wn(t){let e=(t?.categories||[]).filter((i)=>i.code==="HIVE"||i.code==="COIN");return`
      <div class="grid-2">
        ${(e.length>0?e:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((i)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${i.code==="HIVE"?"badge-accent":"badge-success"}">${c(i.code)}</span>
                        <strong style="font-size:14px;">${c(i.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${b(i.salesCount)} sales &middot; ${i.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${x(i.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${x(i.capitalCost)}</span>
                      <strong style="color:var(--success);">+${x(i.grossProfit)} (${i.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function Qn(t){let e=t?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${x(e.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${b(e.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${x(e.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${b(e.tokenWriteOffTokens)} tok (${e.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${x(t?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!e.items||e.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${e.items.map((n)=>`
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${n.type==="OP_COST"?"badge-danger":"badge-warning"}">${n.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${c(n.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${c(M(n.occurredAt))}
                                    ${n.accountName?` &middot; ${c(n.accountName)}`:""}
                                    ${n.recipient?` &middot; &rarr; ${c(n.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${x(n.costIdr)}</strong>
                                  ${n.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${b(n.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Xn(t,e){let n=t.txItems||[],i=t.txPagination||{page:1,limit:25,total:0,totalPages:1},s=e?.weightedRates,a=s&&!X(s)?Number(s.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${q({options:qn,value:t.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${w({id:"tx-method",options:Fn,value:t.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${c(t.txSearch||"")}"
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
              ${n.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':n.map((o)=>{let l=o.category==="HIVE"?Z({id:o.orderId,createdAt:o.occurredAt,tokenCost:o.tokenCost,totalNominal:o.grossRevenue},a):null,d=l?l.cogsIdr:o.capitalCostIdr,u=l?l.profitIdr:o.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${c(o.orderId)}</strong>
                                        <span class="badge ${o.category==="HIVE"?"badge-accent":"badge-success"}">${c(o.category)}</span>
                                        ${l?`<span class="badge ${l.era.badgeCls}">${c(l.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${c(M(o.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${c(o.buyer)}</strong>
                                      ${o.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${c(o.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${c(o.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${o.accountName?c(o.accountName):"-"}
                                        ${o.tokenCost>0?` &middot; ${b(o.tokenCost)} tok`:""}
                                        ${o.minecoinsOut>0?` &middot; ${b(o.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${c(o.paymentChannel)}</td>
                                    <td class="num-right mono">${x(o.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${x(d)}</td>
                                    <td class="num-right mono" style="color:${u>=0?"var(--success)":"var(--danger)"};font-weight:800;">${x(u)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${i.page} of ${i.totalPages} &middot; ${b(i.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${i.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${i.page>=i.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function Bt(t){let{state:e}=t,n=ue(e);return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Finance &amp; Analytics</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">HIVE orders auto-sync by procurement method &middot; manual sales are COIN only</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${N.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${N.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${nt(t)}
        ${Kn(n)}
        ${Yn(n)}
        ${Wn(n)}
        ${Qn(n)}
        ${Xn(e,n)}
      </div>
    `}function Dt(t,e){let n=t.querySelector("#finance-view-root");if(!n)return()=>{};let i=null,s=async()=>{let o=typeof document<"u"?document.activeElement:null,r=o?.id==="tx-search-input",l=r?o.selectionStart:null,d=r?o.selectionEnd:null;e.state.txLoading=!0;try{await Ee(e)}catch(u){f(u?.message||"Failed loading transactions","error")}finally{if(e.state.txLoading=!1,e.render(),r){let u=t.querySelector("#tx-search-input");if(u){if(u.focus(),l!==null&&d!==null)u.setSelectionRange(l,d)}}}};st(n,e,()=>Ee(e));let a=B(n,(o,r)=>{if(o==="set-tx-method")e.state.txMethodFilter=r,e.state.txPage=1,s()});return Q(n,"tx-category",(o)=>{e.state.txCategoryFilter=o,e.state.txPage=1,s()}),n.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await Promise.all([ve(e),Ee(e)]),f("Finance synced","success")}catch(o){f(o?.message||"Failed syncing finance","error")}finally{e.state.financeLoading=!1,e.render()}}),n.querySelectorAll("[data-open-quicklog]").forEach((o)=>{o.addEventListener("click",()=>{xe(e,o.getAttribute("data-open-quicklog"))})}),n.querySelector("#tx-search-input")?.addEventListener("input",(o)=>{e.state.txSearch=o.target.value,e.state.txPage=1,clearTimeout(i),i=setTimeout(()=>{s()},280)}),n.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((e.state.txPage||1)>1)e.state.txPage-=1,s()}),n.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let o=e.state.txPagination?.totalPages||1;if((e.state.txPage||1)<o)e.state.txPage=(e.state.txPage||1)+1,s()}),()=>{clearTimeout(i),a()}}var ee=50;function Zn(t,e=[]){if(!t||!Array.isArray(e))return!1;return e.some((n)=>n?.type==="PRIVE"&&(n.orderId===t||String(n.description||"").includes(t)))}var Jn=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function he(t){if(!t)return!1;return t.status==="REFUND_REQUESTED"||Boolean(t.refundRequestedAt)&&t.status!=="REFUNDED"&&t.status!=="SUCCESS"}function qt(t){if(!t)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(t.status)||he(t)}function Oe(t=[]){return t.filter(qt).length}var Ht={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function Ft(t){let e=[ye(t.status)];if(he(t)&&t.status!=="REFUND_REQUESTED")e.push('<span class="badge badge-danger">REFUND REQ</span>');return e.join("")}function es(t){let e=t.orderFilter||"ALL",n=(t.orderSearch||"").trim().toLowerCase(),i=t.orderSort||"NEEDS_FIRST";return[...t.orders.filter((a)=>{if(e==="NEEDS_ACTION"){if(!qt(a))return!1}else if(e==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(a.status))return!1}else if(e==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(a.status))return!1}else if(e==="REFUND_REQUESTED"){if(!he(a))return!1}else if(e!=="ALL"&&a.status!==e)return!1;if(n){if(![a.id,a.gamertag,a.itemName,a.platformUserId,a.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(n))return!1}return!0})].sort((a,o)=>{let r=new Date(a.createdAt||0).getTime()||0,l=new Date(o.createdAt||0).getTime()||0;if(i==="HIGHEST")return(Number(o.totalNominal)||0)-(Number(a.totalNominal)||0)||l-r;if(i==="NEEDS_FIRST"){let d=he(a)&&a.status!=="REFUND_REQUESTED"?2:Ht[a.status]||9,u=he(o)&&o.status!=="REFUND_REQUESTED"?2:Ht[o.status]||9;return d-u||l-r}return l-r})}function ts(t,e={}){let n=[],i=t.status,s=Zn(t.id,e.ledgerEntries);if(i==="PENDING_PAYMENT")n.push(`<button type="button" data-order-act="paid" data-order-id="${c(t.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),n.push(`<button type="button" data-order-act="paid_prive" data-order-id="${c(t.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),n.push(`<button type="button" data-order-act="cancel" data-order-id="${c(t.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))n.push(`<button type="button" data-order-act="retry" data-order-id="${c(t.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),n.push(`<button type="button" data-order-act="fixtag" data-order-id="${c(t.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),n.push(`<button type="button" data-order-act="complete" data-order-id="${c(t.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((he(t)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(i))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(i))n.push(`<button type="button" data-order-act="refund" data-order-id="${c(t.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))n.push(`<button type="button" data-order-act="cancel" data-order-id="${c(t.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(i==="SUCCESS"){if(n.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),s)n.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(t.totalNominal)>0)n.push(`<button type="button" data-order-act="mark_prive" data-order-id="${c(t.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return n.join("")}function Ut(t){let e=t?.ledgerEntries||[],n=t?.ledgerRates||t?.financeSummary?.weightedRates;if(e.length>0)return ge(e,n).tokenRateIdr;if(!n||X(n))return null;return Number(n.tokenRateIdr)||null}function jt(t,e){if(!t)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let n=Boolean(e.orderActionSilent),i=Z(t,Ut(e));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${c(t.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${c(t.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${i.era.badgeCls}">${c(i.era.shortLabel)}</span>
          ${Ft(t)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${c(t.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${c(t.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${c(t.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${c(t.uniqueCode)})</span>
          <strong class="mono">${x(t.totalNominal)}</strong>
        </div>
        ${t.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${c(t.voucherCode)} (-${x(t.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(t.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${c(i.sourceLabel)})</span>
          <span class="mono">${x(i.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${i.profitIdr>=0?"var(--success)":"var(--danger)"};">${x(i.profitIdr)} (${i.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${c(M(t.createdAt))}</span>
        </div>
      </div>

      ${t.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${c(t.failureReason)}</div>`:""}
      ${t.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${c(M(t.refundRequestedAt))}): ${c(t.refundRequestedReason)}</div>`:""}
      ${t.refundNote||t.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${t.refundNote?`Refund Note: ${c(t.refundNote)}`:`Cancel Reason: ${c(t.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${z({id:"switch-order-silent",checked:n,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${ts(t,e)}
      </div>
    `}function Gt(t){let e=es(t),n=Math.max(ee,Number(t.orderVisibleCount)||ee),i=e.slice(0,n),s=e.find((r)=>r.id===t.selectedOrderId)||i[0]||null;if(s&&t.selectedOrderId!==s.id)t.selectedOrderId=s.id;if(e.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let a=Ut(t),o=Math.max(0,e.length-i.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${b(i.length)} of ${b(e.length)} matching orders</span>
            <span class="mono">Total loaded: ${b((t.orders||[]).length)}</span>
          </div>
          ${i.map((r)=>{let l=s&&s.id===r.id,d=Z(r,a);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${l?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${c(r.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${c(r.id)}</strong>
                            ${Ft(r)}
                            <span class="badge ${d.era.badgeCls}">${c(d.era.shortLabel)}</span>
                            <span class="badge badge-muted">${c(r.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${c(r.itemName)} &rarr; <span style="color:var(--accent-text);">${c(r.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${c(M(r.createdAt))} &middot; ${c(r.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${x(r.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(r.tokenCost||0)} tok &middot; COGS ${x(d.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${d.profitIdr>=0?"var(--success)":"var(--danger)"};">${d.profitIdr>=0?"+":""}${x(d.profitIdr)} (${d.marginPercent}%)</div>
                        </div>
                      </div>
                      ${r.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${c(r.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${c(r.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${o>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,o)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${b(e.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${jt(s,t)}
        </div>
      </div>
    `}function ns(t){let e=String(t?.orderId||t?.id||"").trim(),n=e.startsWith("HIVE-");return{id:e,platform:n?"manual_excel":"whatsapp",platformUserId:t.buyer||"-",gamertag:t.recipient||t.buyer||"-",itemName:t.itemName||"Hive Gift",tokenCost:Number(t.tokenCost)||0,uniqueCode:0,totalNominal:Number(t.grossRevenue)||0,capitalCostIdr:Number(t.capitalCostIdr)||0,fulfilledAccountGamertag:t.accountName||null,status:"SUCCESS",createdAt:t.occurredAt}}async function Y(t,e={}){let[n,i]=await Promise.all([C("/api/orders?limit=50",e),C("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",e).catch(()=>null)]),s=[],a=new Set;for(let o of Array.isArray(n?.orders)?n.orders:[]){if(!o?.id||a.has(o.id))continue;a.add(o.id),s.push(o)}if(i&&Array.isArray(i.items)){let o=[...i.items],r=Math.min(20,Math.max(1,Number(i.pagination?.totalPages)||1));if(r>1){let l=[];for(let u=2;u<=r;u+=1)l.push(C(`/api/admin/finance/transactions?range=all&category=HIVE&page=${u}&limit=200`,e).catch(()=>null));let d=await Promise.all(l);for(let u of d)if(Array.isArray(u?.items))o.push(...u.items)}for(let l of o){let d=String(l?.orderId||l?.id||"").trim();if(!d||a.has(d))continue;a.add(d),s.push(ns(l))}}return t.state.orders=s,t.state.orders}function Kt(t){let{state:e}=t,n=Oe(e.orders),i=[{value:"ALL",label:`All (${e.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${n})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],s=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${N.refresh}<span>${e.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${q({options:i,value:e.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${c(e.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:230px;">
            ${w({id:"order-sort",options:s,value:e.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${Gt(e)}
        </div>
      </div>
    `}function ss(t,e){let n=Boolean(e.state.orderActionSilent),i=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${c(t.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${c(t.itemName)}</strong> &middot; Current: <strong class="mono">${c(t.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${c(t.gamertag)}"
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
          ${z({id:"switch-fixtag-silent",checked:n,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;F(i,(s)=>{let a=s.querySelector("#edit-gamertag-input");a?.focus(),a?.select();let o=s.querySelector("#switch-fixtag-silent");o?.addEventListener("click",()=>{n=!n,o.setAttribute("aria-checked",n?"true":"false")});let r=s.querySelector("#edit-gamertag-form"),l=s.querySelector("#btn-save-gamertag");r?.addEventListener("submit",async(d)=>{d.preventDefault();let u=(a?.value||"").trim();if(!Jn.test(u)){f("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}l.disabled=!0;try{await E(`/api/orders/${encodeURIComponent(t.id)}/update-gamertag`,{gamertag:u,silent:n}),A(),f(`Updated gamertag for ${t.id} to ${u}`,"success"),await Y(e),e.render()}catch(p){f(p?.message||"Failed updating gamertag","error"),l.disabled=!1}})})}function is(t,e){let n=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${jt(t,e.state)}
      </div>
    `;F(n,(i)=>{i.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(s)=>{e.state.orderActionSilent=!e.state.orderActionSilent,s.currentTarget.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false")}),i.querySelectorAll("[data-order-act]").forEach((s)=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-order-act"),o=s.getAttribute("data-order-id");A(),Yt(o,a,e)})})})}async function Yt(t,e,n){let i=n.state.orders.find((a)=>a.id===t);if(!i)return;let s=Boolean(n.state.orderActionSilent);if(e==="fixtag"){ss(i,n);return}if(e==="retry"){try{await E(`/api/orders/${encodeURIComponent(i.id)}/retry`,{silent:s}),f(`Order ${i.id} re-enqueued for gifting`,"success"),await Y(n),n.render()}catch(a){f(a?.message||"Retry failed","error")}return}if(e==="paid"){L({title:`Mark ${i.id} Paid?`,message:`This records manual payment for ${i.itemName} (${x(i.totalNominal)}) and queues gifting to ${i.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:s,onConfirm:async({silent:a})=>{if(await E(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:a}),f(`Order ${i.id} marked paid`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await Y(n),n.render()}});return}if(e==="paid_prive"){L({title:`Mark ${i.id} Paid as Prive?`,message:`Marks ${i.id} (${x(i.totalNominal)}) as paid & queues gifting to ${i.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${i.id})`,showSilentToggle:!0,defaultSilent:s,onConfirm:async({note:a,silent:o})=>{await E(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:o});let r=Math.max(0,Math.round(Number(i.totalNominal)||0));if(r>0)await E("/api/admin/ledger",{type:"PRIVE",description:a||`Prive (Skipped Payment · ${i.id})`,accountName:null,paymentChannel:"QRIS",cashOut:r});if(f(`Order ${i.id} marked paid as Prive (bank unchanged)`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await Y(n),n.render()}});return}if(e==="mark_prive"){L({title:`Mark ${i.id} as Prive?`,message:`Logs a Prive offset of ${x(i.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${i.id} · skipped payment)`,onConfirm:async({note:a})=>{let o=Math.max(0,Math.round(Number(i.totalNominal)||0));if(o>0)await E("/api/admin/ledger",{type:"PRIVE",description:a||`Prive (Order ${i.id} · skipped payment)`,accountName:null,paymentChannel:"QRIS",cashOut:o});if(f(`Logged ${i.id} as Prive`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else n.render()}});return}if(e==="complete"){L({title:`Complete ${i.id} Manually?`,message:`Marks ${i.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:s,onConfirm:async({silent:a})=>{await E(`/api/orders/${encodeURIComponent(i.id)}/manual-complete`,{silent:a}),f(`Order ${i.id} marked SUCCESS`,"success"),await Y(n),n.render()}});return}if(e==="refund"){L({title:`Mark ${i.id} Refunded?`,message:`Marks ${i.id} (${x(i.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:s,onConfirm:async({note:a,silent:o})=>{await E(`/api/orders/${encodeURIComponent(i.id)}/refund`,{note:a||void 0,silent:o}),f(`Order ${i.id} marked REFUNDED`,"info"),await Y(n),n.render()}});return}if(e==="cancel")L({title:`Cancel ${i.id}?`,message:`Cancels order ${i.id} (${i.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:s,onConfirm:async({note:a,silent:o})=>{await E(`/api/orders/${encodeURIComponent(i.id)}/cancel`,{reason:a||"Cancelled by admin",force:!0,silent:o}),f(`Order ${i.id} cancelled`,"info"),await Y(n),n.render()}})}function Wt(t,e){let n=t.querySelector("#orders-view-root");if(!n)return()=>{};let i=n.querySelector("#orders-results"),s=()=>{if(i)i.innerHTML=Gt(e.state)},a=B(n,(d,u)=>{if(d==="set-order-sort")e.state.orderSort=u,e.state.orderVisibleCount=ee,s()});n.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{e.state.ordersLoading=!0,e.render();try{await Y(e),f("Orders synced","success")}catch(d){f(d?.message||"Failed loading orders","error")}finally{e.state.ordersLoading=!1,e.render()}}),n.querySelectorAll("[data-pill-action='order-filter']").forEach((d)=>{d.addEventListener("click",()=>{e.state.orderFilter=d.getAttribute("data-pill-val"),e.state.orderVisibleCount=ee,e.render()})}),n.querySelector("#order-search-input")?.addEventListener("input",(d)=>{e.state.orderSearch=d.target.value,e.state.orderVisibleCount=ee,s()});let l=(d)=>{let u=d.target.closest("[data-orders-more]");if(u){let h=u.getAttribute("data-orders-more");if(h==="ALL")e.state.orderVisibleCount=Math.max(ee,(e.state.orders||[]).length);else{let I=Math.max(ee,Number(e.state.orderVisibleCount)||ee);e.state.orderVisibleCount=I+(Number(h)||50)}s();return}let p=d.target.closest("[data-inspect-order]");if(p){let h=p.getAttribute("data-inspect-order");e.state.selectedOrderId=h;let I=e.state.orders.find((k)=>k.id===h);if(I)is(I,e);return}let y=d.target.closest("[data-order-act]");if(y){let h=y.getAttribute("data-order-act"),I=y.getAttribute("data-order-id");Yt(I,h,e);return}let m=d.target.closest("[data-zw-switch='toggle-order-silent']");if(m){e.state.orderActionSilent=!e.state.orderActionSilent,m.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false");return}let v=d.target.closest("[data-select-order]");if(v&&!d.target.closest("button"))e.state.selectedOrderId=v.getAttribute("data-select-order"),s()};return i?.addEventListener("click",l),()=>{a(),i?.removeEventListener("click",l)}}var Le=j;function te(t){return Number(t||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function as(t=[]){let e=(Array.isArray(t)?t:[]).slice(-12).map((r)=>Math.max(0,Number(r.revenue)||0));if(e.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let n=Math.max(1,...e),i=e.map((r,l)=>{let d=8+l/(e.length-1)*244,u=52-r/n*40;return{x:Math.round(d*10)/10,y:Math.round(u*10)/10}}),s=i.map((r,l)=>`${l===0?"M":"L"}${r.x},${r.y}`).join(" "),a=`${s} L252,58 L8,58 Z`,o=i[i.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${a}" fill="url(#zwSparkArea)"/>
        <path d="${s}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${o.x}" cy="${o.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function Qt(t,e,n,i){let s=Math.max(1,Math.min(500,Math.round(Number(t)||5))),a=Math.max(1000,Math.round(Number(n)||ze.baseTokenPriceIdr)),o=i===""||i===null||i===void 0?ze.discountPercent:Number(i),r=Number.isFinite(o)?Math.max(0,Math.min(90,Math.round(o*10)/10)):ze.discountPercent,l=Math.round(a*(1-r/100)),d=Number(e)||Le.tokenRateIdr,u=s*a,p=s*l,y=Math.round(p*0.9),m=Math.round(s*d),v=p-m,h=p>0?Math.round(v/p*100):0;return{cleanQty:s,cleanBasePrice:a,cleanDiscount:r,unitSellPrice:l,effectiveRate:d,baseTotal:u,finalPrice:p,specialPrice:y,capitalCost:m,estProfit:v,estMargin:h}}function Xt(t){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${x(t.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${x(t.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${t.cleanDiscount}%)</span><strong>${x(t.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${x(t.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${c(te(t.effectiveRate))}/tok)</span><span>${x(t.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${t.estProfit>=0?"var(--success)":"var(--danger)"};">${x(t.estProfit)} (${t.estMargin}%)</strong></div>
    `}function Zt(t,e){let n=(t||[]).find((o)=>o.month===e)||(t||[])[0]||{month:"No Data",netProfit:0},i=Number(n.netProfit)||0,s=i>0?Math.round(i*0.7):0,a=i-s;return{month:n.month,net:i,prive70:s,retained30:a}}function Jt(t){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${x(t.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${x(t.retained30)}</div>
      </div>
    `}function os(t,e){let n=e?.accountWallets||(t.accounts||[]).filter((o)=>o.status!=="RETIRED"&&o.status!=="BANNED").map((o)=>({id:o.id,gamertag:o.gamertag,status:o.status,brl:0,tryHist:0,minecoins:0,tokens:o.tokenBalance||0,costumeTokens:o.costumeTokens||0})),i=e?.weightedRates||Le,s=e?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:n.reduce((o,r)=>o+(Number(r.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},a=Pe(e,t.accounts,t.ledgerEntries);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
            <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${b(a.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
          </div>
          <span class="badge badge-accent mono">Total Stock: ${x(a.totalValueIdr)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${c(te(a.totalBrl))}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${x(a.brlIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">${b(a.totalMinecoins)} MC</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${x(a.minecoinsIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--accent-text);margin-top:2px;">${b(a.totalTokens)} tok</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${x(a.tokensIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${b(a.totalCostumeTokens)} costume</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${b(a.activeAccountsCount)} active accounts</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${n.length===0?'<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':n.map((o)=>`
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${c(o.gamertag)}</strong>
                                    ${ye(o.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${o.costumeTokens>0?`${b(o.costumeTokens)} costume &middot; `:""}TRY Hist: ${b(o.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${c(te(o.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${b(o.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${b(o.tokens)}</div>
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
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${b(s.minecoinsCount)} &times; Rp ${c(te(i.minecoinRateIdr))})</span></span>
              <strong class="mono">${x(s.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${b(s.tokensCount)} &times; Rp ${c(te(i.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${x(s.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${c(te(s.brlCount))} &times; Rp ${c(te(i.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${x(s.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${i.tryRateIdr!==null&&i.tryRateIdr!==void 0?`Rp ${c(te(i.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${x(s.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function rs(t,e){let n=e?.monthlyMatrix||[],i=e?.weightedRates?.tokenRateIdr||Le.tokenRateIdr,s=Qt(t.calcTokenQty,i,t.calcBaseTokenPrice,t.calcDiscountPercent),a=Zt(n,t.priveMonth),o=n.length>0?n.map((r)=>({value:r.month,label:`${r.month} · Net ${x(r.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                                      <td style="font-family:var(--font-sans);font-weight:700;">${c(r.month)} (${b(r.sales)})</td>
                                      <td class="num-right">${x(r.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${x(r.opCost)}</td>
                                      <td class="num-right" style="color:${r.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${x(r.netProfit)}</td>
                                      <td class="num-right"><strong>${r.marginPercent}%</strong></td>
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
              <span id="calc-rate-badge" class="badge badge-accent mono">${x(s.unitSellPrice)} / tok (-${s.cleanDiscount}%)</span>
            </div>
            <div class="grid-2" style="gap:8px;margin-bottom:10px;">
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Hive Base (Rp / 160 MC)</span>
                <input id="calc-base-price" type="number" min="1000" step="500" value="${s.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Store Discount (%)</span>
                <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${s.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
              </label>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Decrease token quantity">-</button>
              <input id="calc-token-qty" type="number" min="1" max="500" value="${s.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
              <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Increase token quantity">+</button>
            </div>
            <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
              ${Xt(s)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${w({id:"prive-month",options:o,value:a.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${Jt(a)}
            </div>
          </div>
        </div>
      </div>
    `}function en(t){let{state:e}=t,n=ue(e),i=Oe(e.orders||[]),s=n?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},a=[{name:"BANK",tag:"m-Banking",amount:s.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:s.QRIS||0,color:"var(--success)"},{name:"Capital Injected",tag:"Equity",amount:n?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:n?.totalWithdrawn||0,color:"var(--warning)"}],o=Boolean(n)&&Math.round(Number(n.bankBalance)||0)===0;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${i>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${N.bell}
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
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${x(n?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${x(n?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${x(n?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${as(n?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${x(n?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${a.map((r)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${c(r.name)}</span>
                          <span>${c(r.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${r.color};margin-top:3px;">${x(r.amount)}</div>
                      </div>
                    `).join("")}
          </div>

          ${o?`<div class="recessed" style="padding:10px 12px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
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
                ${N.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${nt(t)}
        ${os(e,n)}
        ${rs(e,n)}
      </div>
    `}function tn(t,e){let n=t.querySelector("#home-view-root");if(!n)return()=>{};st(n,e);let i=B(n,(l,d)=>{if(l==="set-prive-month"){e.state.priveMonth=d;let u=Zt(ue(e.state)?.monthlyMatrix||[],d),p=n.querySelector("#prive-calc-results");if(p)p.innerHTML=Jt(u)}});n.querySelectorAll("[data-open-quicklog]").forEach((l)=>{l.addEventListener("click",()=>{xe(e,l.getAttribute("data-open-quicklog"))})}),n.querySelectorAll("[data-open-balance-sync]").forEach((l)=>{l.addEventListener("click",()=>{et(e,l.getAttribute("data-open-balance-sync")||"sync")})}),n.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await ve(e),f("Vault summary synced","success")}catch(l){f(l?.message||"Failed syncing vault summary","error")}finally{e.state.financeLoading=!1,e.render()}});let s=(l,d,u)=>{let p=ue(e.state)?.weightedRates?.tokenRateIdr||Le.tokenRateIdr,y=Qt(l??e.state.calcTokenQty,p,d??e.state.calcBaseTokenPrice,u??e.state.calcDiscountPercent);e.state.calcTokenQty=y.cleanQty,e.state.calcBaseTokenPrice=y.cleanBasePrice,e.state.calcDiscountPercent=y.cleanDiscount;let m=n.querySelector("#calc-token-qty");if(m&&Number(m.value)!==y.cleanQty)m.value=String(y.cleanQty);let v=n.querySelector("#calc-rate-badge");if(v)v.textContent=`${x(y.unitSellPrice)} / tok (-${y.cleanDiscount}%)`;let h=n.querySelector("#price-calc-results");if(h)h.innerHTML=Xt(y)};n.querySelectorAll("[data-qty-step]").forEach((l)=>{l.addEventListener("click",()=>{let d=Number(l.getAttribute("data-qty-step"))||0;s((Number(e.state.calcTokenQty)||5)+d)})});let a=n.querySelector("#calc-token-qty");return a?.addEventListener("input",(l)=>{let d=Number(l.target.value);if(!Number.isFinite(d)||d<1)return;s(d)}),a?.addEventListener("blur",()=>{s(e.state.calcTokenQty)}),n.querySelector("#calc-base-price")?.addEventListener("input",(l)=>{let d=Number(l.target.value);if(!Number.isFinite(d)||d<1000)return;s(e.state.calcTokenQty,d,e.state.calcDiscountPercent)}),n.querySelector("#calc-discount-pct")?.addEventListener("input",(l)=>{let d=Number(l.target.value);if(!Number.isFinite(d)||d<0||d>90)return;s(e.state.calcTokenQty,e.state.calcBaseTokenPrice,d)}),()=>{i()}}var cs=5242880,ls=new Set(["image/jpeg","image/png","image/webp"]);function ds(t){let e="=".repeat((4-t.length%4)%4),n=(t+e).replace(/-/g,"+").replace(/_/g,"/"),i=window.atob(n),s=new Uint8Array(i.length);for(let a=0;a<i.length;++a)s[a]=i.charCodeAt(a);return s}function nn(t){if(!t)return"";let e=new Uint8Array(t),n="";for(let i=0;i<e.byteLength;i++)n+=String.fromCharCode(e[i]);return window.btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function on(t){return new Promise((e,n)=>{if(!t){n(Error("No file selected"));return}if(!ls.has(t.type)){n(Error("Image must be JPEG, PNG, or WebP"));return}if(t.size>cs){n(Error("Image exceeds 5 MB limit"));return}let i=new FileReader;i.onload=()=>{let s=String(i.result||""),a=s.indexOf(","),o=a>=0?s.slice(a+1):s;e({imageBase64:o,imageMimetype:t.type,previewUrl:s})},i.onerror=()=>n(Error("Failed reading image file")),i.readAsDataURL(t)})}function us(){if(typeof navigator>"u")return"Admin Browser";let t=navigator.userAgent||"";if(/Android/i.test(t))return"Android PWA";if(/iPhone|iPad/i.test(t))return"iOS Device";if(/Linux/i.test(t))return"Linux Desktop";if(/Windows/i.test(t))return"Windows Desktop";if(/Mac/i.test(t))return"Mac Desktop";return"Admin Browser"}async function ps(){if(typeof window>"u"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let t=await navigator.serviceWorker.getRegistration();if(!t)return null;let e=await t.pushManager.getSubscription();return e?e.endpoint:null}catch{return null}}async function T(t){let[e,n,i,s,a,o,r,l,d,u]=await Promise.allSettled([C("/api/accounts?includeArchived=true"),C("/api/admin/maintenance"),C("/api/vouchers/status"),C("/api/vouchers"),C("/api/banners/admin"),C("/api/featured"),C("/api/catalog"),C("/api/admin/push/vapid-public-key"),C("/api/admin/push/subscriptions"),ps()]),{state:p}=t;if(e.status==="fulfilled")p.accounts=Array.isArray(e.value.accounts)?e.value.accounts:[],p.accountsSummary={totalTokens:Number(e.value.totalTokens)||0,totalCostumeTokens:Number(e.value.totalCostumeTokens)||0,archivedCount:Number(e.value.archivedCount)||0};if(n.status==="fulfilled")p.maintenance=n.value.maintenance||{active:!1,reason:null};if(i.status==="fulfilled")p.globalDiscount=Number(i.value.discountPercent)||0;if(s.status==="fulfilled")p.vouchers=Array.isArray(s.value.vouchers)?s.value.vouchers:[];if(a.status==="fulfilled")p.banners=Array.isArray(a.value.banners)?a.value.banners:[];if(o.status==="fulfilled")p.featured=o.value.featured||null;if(r.status==="fulfilled")p.catalogItems=Array.isArray(r.value.items)?r.value.items:[];if(l.status==="fulfilled")p.vapid={publicKey:l.value.publicKey||"",configured:Boolean(l.value.configured)};if(d.status==="fulfilled")p.pushSubscriptions=Array.isArray(d.value.subscriptions)?d.value.subscriptions:[];if(u.status==="fulfilled")p.localPushEndpoint=u.value}function fs(t){let e=Boolean(t.showArchivedAccounts),n=t.accounts.filter((a)=>e?!0:a.status!=="RETIRED"&&a.status!=="BANNED"),i=t.accountsSummary?.totalTokens??0,s=t.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${b(i)} tok</strong>
              &middot; ${s} archived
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
          ${z({id:"switch-show-archived",checked:e,label:"Show Archived Accounts"})}
        </div>

        ${n.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.map((a)=>{let o=a.status==="RETIRED"||a.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${o?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${c(a.gamertag)}</strong>
                                      ${ye(a.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${c($e(a.lastSyncedAt))}
                                      ${a.costumeTokens>0?` &middot; ${b(a.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${a.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${c(a.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${b(a.tokenBalance)} tok</strong>
                                </div>
                                ${!o?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${c(a.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${c(a.id)}" class="btn btn-sm btn-secondary">${a.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${c(a.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${c(a.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${c(M(a.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function ms(t){let e=t.maintenance||{active:!1,reason:null},i=[0,5,10,15,20,25,30].map((s)=>({value:String(s),label:`${s}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${e.active?`Active (${c(e.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${z({id:"switch-maintenance",checked:Boolean(e.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${c(e.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${e.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${c(M(e.nextScheduledSyncAt))} (${c(e.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(t.globalDiscount)||0}%</strong>
          </div>
          ${q({options:i,value:String(t.globalDiscount||0),action:"set-discount"})}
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
    `}function ys(t){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${t.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${t.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${t.vouchers.map((e)=>{let n=e.discountType==="PERCENT"?`${e.discountValue}%`:x(e.discountValue),i=e.maxUses?`${e.usedCount}/${e.maxUses}`:`${e.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${c(e.code)}</strong>
                                      <span class="badge badge-accent mono">${c(n)}</span>
                                      <span class="badge ${e.active?"badge-success":"badge-muted"}">${e.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${c(i)}
                                      ${e.expiresAt?` &middot; Expires ${c(M(e.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${z({checked:Boolean(e.active),label:`Toggle voucher ${e.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${c(e.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;">
                                  <button type="button" data-voucher-edit="${c(e.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${c(e.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function gs(t){let e=t.featured||{};return`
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
                ${e.configured?`<span class="badge ${e.available&&e.enabled?"badge-success":"badge-warning"}">${e.enabled?e.available?"LIVE":c(e.unavailableReason||"UNAVAILABLE"):"DISABLED"}</span>`:'<span class="badge badge-muted">NOT SET</span>'}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                ${e.itemName?`${c(e.itemName)} — ${c(e.customMessage||"")}`:"Configure a featured item & promo banner for storefront/bot."}
              </div>
            </div>
            ${e.configured?z({id:"switch-featured-enabled",checked:Boolean(e.enabled),label:"Toggle Featured Bundle"}):""}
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
                                  ${n.resolvedImageUrl?`<img src="${c(n.resolvedImageUrl)}" alt="${c(n.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${c(n.title)}</strong>
                                      ${n.badge?`<span class="badge badge-accent">${c(n.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${c(n.actionType)}${n.actionValue?`: ${c(n.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${z({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${c(n.id)}"`})}
                                  <button type="button" data-banner-edit="${c(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${c(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function xs(t){let e=ce(),n=t.vapid||{configured:!1,publicKey:""},i=typeof window<"u"&&"serviceWorker"in navigator&&"PushManager"in window,s=Boolean(t.localPushEndpoint);return`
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
            ${z({id:"switch-store-theme",checked:e==="light",label:"Light Theme"})}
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
                ${!n.configured?"Server VAPID keys not configured":!i?"Browser PushManager unavailable":s?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${z({id:"switch-push-device",checked:s,label:"Toggle Push Alerts on This Device",disabled:!n.configured||!i||Boolean(t.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${t.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':t.pushSubscriptions.map((a)=>{let o=t.localPushEndpoint&&a.endpoint===t.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${c(a.deviceLabel)}</strong>
                                      ${o?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${c(a.lastUsedAt?$e(a.lastUsedAt):$e(a.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${c(a.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!n.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}function rn(t){let{state:e}=t;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">GiftAccounts, maintenance, discounts, vouchers, banners, PIN &amp; Web Push</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${N.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="grid-2">
          ${fs(e)}
          ${ms(e)}
        </div>

        <div class="grid-2">
          ${ys(e)}
          ${gs(e)}
        </div>

        ${xs(e)}
      </div>
    `}function vs(t){F(`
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
        `,async(e)=>{let n=e.querySelector("#ms-login-status");try{let i=await E("/api/accounts/login",{});if(!e.isConnected)return;let s=i.fullUrl||i.verificationUri||"https://www.microsoft.com/link";n.innerHTML=`
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">ENTER THIS DEVICE CODE AT MICROSOFT</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${c(i.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${c(s)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Open Microsoft Link &rarr;</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once you approve in your browser, click below to check the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,e.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.userCode||""),f("Device code copied","success")}catch{f("Copy failed; select code manually","warning")}}),e.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await T(t),t.render(),A(),f("Accounts refreshed","success")})}catch(i){if(!e.isConnected)return;n.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${c(i?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function sn(t,e){let n=Boolean(t),i=t?.discountType||"PERCENT",s=t?Boolean(t.active):!0,a=wt(t?.expiresAt),o=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${n?`Edit Voucher ${c(t.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${c(t?.code||"")}" ${n?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${q({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:i,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${c(t?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${t?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${c(a)}" />
        </label>

        ${n?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${z({id:"v-active-switch",checked:s,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${n?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;F(o,(r)=>{let l=r.querySelector("#v-val-label");Q(r,"v-type",(d)=>{if(i=d,l)l.textContent=i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),r.querySelector("#v-active-switch")?.addEventListener("click",(d)=>{s=!s,d.currentTarget.setAttribute("aria-checked",s?"true":"false")}),r.querySelector("#voucher-modal-form")?.addEventListener("submit",async(d)=>{d.preventDefault();let u=r.querySelector("#v-code").value.trim().toUpperCase(),p=Number(r.querySelector("#v-val").value),y=r.querySelector("#v-max").value.trim(),m=r.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(u)){f("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(i==="PERCENT"&&(p<1||p>90)){f("Percentage discount must be 1–90%","error");return}if(i==="FLAT"&&p<1000){f("Flat discount must be at least Rp 1.000","error");return}let v={discountType:i,discountValue:p,maxUses:y?Number(y):null,expiresAt:m?new Date(m).toISOString():null},h=r.querySelector("#v-submit");h.disabled=!0;try{if(n)await oe(`/api/vouchers/${encodeURIComponent(u)}`,{...v,active:s}),f(`Updated voucher ${u}`,"success");else await E("/api/vouchers",{code:u,...v}),f(`Created voucher ${u}`,"success");A(),await T(e),e.render()}catch(I){f(I?.message||"Failed saving voucher","error"),h.disabled=!1}})})}function an(t,e){let n=Boolean(t),i=t?.actionType||"NONE",s=t?Boolean(t.enabled):!0,a=t?.imageUrl?"url":"upload",o=null,r=[{value:"NONE",label:"None (Display only)"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],l=(e.state.catalogItems||[]).map((u)=>({value:u.name,label:`${u.name} (${u.tokenCost} tok)`})),d=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${n?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${c(t?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${c(t?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${c(t?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${c(t?.ctaLabel||"")}" placeholder="Shop Now" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${t?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${w({id:"b-action-type",options:r,value:i,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${c(t?.actionValue||"")}" placeholder="Item name / URL / voucher" />
            ${l.length>0?`<div id="b-item-picker-wrap" style="display:${i==="ITEM"?"block":"none"};margin-top:4px;">
                         ${w({id:"b-item-picker",options:l,value:t?.actionValue||l[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${n?"(leave blank to keep current)":"(required)"}</span>
            ${q({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:a,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${a==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${a==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${c(t?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${z({id:"b-enabled-switch",checked:s,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${n?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;F(d,(u)=>{let p=u.querySelector("#b-item-picker-wrap"),y=u.querySelector("#b-action-val"),m=u.querySelector("#b-img-upload-box"),v=u.querySelector("#b-img-url-box"),h=B(u,(I,k)=>{if(I==="set-banner-act"){if(i=k,p)p.style.display=i==="ITEM"?"block":"none"}else if(I==="pick-banner-item"&&y)y.value=k});return Q(u,"b-img-mode",(I)=>{if(a=I,m)m.style.display=a==="upload"?"block":"none";if(v)v.style.display=a==="url"?"block":"none"}),u.querySelector("#b-img-file")?.addEventListener("change",async(I)=>{let k=I.target.files?.[0];if(!k){o=null;return}try{o=await on(k),f(`Image ready (${Math.round(k.size/1024)} KB)`,"info")}catch(P){o=null,I.target.value="",f(P?.message||"Invalid image","error")}}),u.querySelector("#b-enabled-switch")?.addEventListener("click",(I)=>{s=!s,I.currentTarget.setAttribute("aria-checked",s?"true":"false")}),u.querySelector("#banner-modal-form")?.addEventListener("submit",async(I)=>{I.preventDefault();let k={title:u.querySelector("#b-title").value.trim(),subtitle:u.querySelector("#b-subtitle").value.trim()||null,badge:u.querySelector("#b-badge").value.trim()||null,ctaLabel:u.querySelector("#b-cta").value.trim()||null,actionType:i,actionValue:i==="NONE"?null:y.value.trim()||null,sortOrder:Number(u.querySelector("#b-sort").value)||0,enabled:s};if(a==="upload"){if(o)k.imageBase64=o.imageBase64,k.imageMimetype=o.imageMimetype;else if(!n){f("Please upload a banner image or switch to HTTPS URL","error");return}}else{let H=u.querySelector("#b-img-url").value.trim();if(H)k.imageUrl=H;else if(!n){f("Please enter an https:// image URL","error");return}}let P=u.querySelector("#b-submit");P.disabled=!0;try{if(n)await oe(`/api/banners/${encodeURIComponent(t.id)}`,k),f("Banner updated","success");else await E("/api/banners",k),f("Banner created","success");A(),await T(e),e.render()}catch(H){f(H?.message||"Failed saving banner","error"),P.disabled=!1}}),h})}function hs(t){let e=t.state.featured||{},n=(t.state.catalogItems||[]).map((r)=>({value:r.name,label:`${r.name} (${r.tokenCost} tok)`})),i=e.itemName||n[0]?.value||"",s=e.configured?Boolean(e.enabled):!0,a=null,o=`
      <form id="featured-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">Configure Featured Bundle</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Featured Item Name</span>
          ${n.length>0?w({id:"f-item-select",options:n,value:i,action:"pick-featured-item",placeholder:"Choose catalog item..."}):""}
          <input id="f-item-input" type="text" class="field-input" value="${c(i)}" maxlength="200" required placeholder="Exact active catalog item name" />
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Message</span>
          <textarea id="f-message" class="field-input" maxlength="1000" required placeholder="Featured bundle description...">${c(e.customMessage||"")}</textarea>
        </label>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Image ${e.hasImage?"(optional to replace current)":"(required on first setup)"}</span>
          <input id="f-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Featured Bundle Enabled</span>
          ${z({id:"f-enabled-switch",checked:s,label:"Featured Bundle Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="f-submit" class="btn btn-primary">Save Featured</button>
        </div>
      </form>
    `;F(o,(r)=>{let l=r.querySelector("#f-item-input"),d=B(r,(u,p)=>{if(u==="pick-featured-item"){if(i=p,l)l.value=p}});return r.querySelector("#f-img-file")?.addEventListener("change",async(u)=>{let p=u.target.files?.[0];if(!p){a=null;return}try{a=await on(p),f("Featured image ready","info")}catch(y){a=null,u.target.value="",f(y?.message||"Invalid image","error")}}),r.querySelector("#f-enabled-switch")?.addEventListener("click",(u)=>{s=!s,u.currentTarget.setAttribute("aria-checked",s?"true":"false")}),r.querySelector("#featured-modal-form")?.addEventListener("submit",async(u)=>{u.preventDefault();let p=l.value.trim(),y=r.querySelector("#f-message").value.trim();if(!p||!y){f("Item name and promo message are required","error");return}let m={itemName:p,customMessage:y,enabled:s};if(a)m.imageBase64=a.imageBase64,m.imageMimetype=a.imageMimetype;let v=r.querySelector("#f-submit");v.disabled=!0;try{await Ot("/api/featured",m),A(),f("Featured bundle updated","success"),await T(t),t.render()}catch(h){f(h?.message||"Failed saving featured bundle","error"),v.disabled=!1}}),d})}async function bs(t){let{state:e}=t;if(!("serviceWorker"in navigator)||!("PushManager"in window)){f("Web Push is not supported in this browser","error");return}e.pushBusy=!0,t.render();try{let n=await navigator.serviceWorker.ready,i=await n.pushManager.getSubscription();if(i){let s=i.endpoint;await i.unsubscribe();let a=e.pushSubscriptions.find((o)=>o.endpoint===s);if(a)await re(`/api/admin/push/subscriptions/${encodeURIComponent(a.id)}`);e.localPushEndpoint=null,f("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){f("Notification permission denied by browser","warning");return}let a=e.vapid?.publicKey;if(!a){f("VAPID public key is not configured on backend","error");return}let o=await n.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:ds(a)}),r=nn(o.getKey("p256dh")),l=nn(o.getKey("auth"));await E("/api/admin/push/subscribe",{endpoint:o.endpoint,keys:{p256dh:r,auth:l},deviceLabel:us(),userAgent:navigator.userAgent}),e.localPushEndpoint=o.endpoint,f("Web Push enabled on this device","success")}await T(t)}catch(n){f(n?.message||"Push subscription update failed","error")}finally{e.pushBusy=!1,t.render()}}async function Is(t,e,n){let i=n.state.accounts.find((s)=>s.id===t);if(!i)return;if(e==="refresh"){try{await E(`/api/accounts/${encodeURIComponent(t)}/refresh`,{}),f(`Refreshed ${i.gamertag}`,"success"),await T(n),n.render()}catch(s){f(s?.message||`Failed refreshing ${i.gamertag}`,"error")}return}if(e==="toggle"){let s=i.status==="DISABLED"?"ACTIVE":"DISABLED";try{await oe(`/api/accounts/${encodeURIComponent(t)}`,{status:s}),f(`${i.gamertag} set to ${s}`,"success"),await T(n),n.render()}catch(a){f(a?.message||"Failed updating account status","error")}return}if(e==="retire"){L({title:`Archive ${i.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:s})=>{await E(`/api/accounts/${encodeURIComponent(t)}/retire`,s?{note:s}:{}),f(`${i.gamertag} archived (RETIRED)`,"info"),await T(n),n.render()}});return}if(e==="ban")L({title:`Ban ${i.gamertag} (BANNED)?`,message:`Marks ${i.gamertag} BANNED, zeros its token balance (${i.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:s})=>{await E(`/api/accounts/${encodeURIComponent(t)}/ban`,s?{note:s}:{}),f(`${i.gamertag} marked BANNED`,"info"),await T(n),n.render()}})}function cn(t,e){let n=t.querySelector("#store-view-root");if(!n)return()=>{};n.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await T(e),e.render(),f("Store settings synced","success")}catch(s){f(s?.message||"Refresh failed","error")}}),n.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{e.state.accountsRefreshing=!0,e.render();try{let s=await E("/api/accounts/refresh-all?includeArchived=true",{});f(`Refreshed ${s.refreshed??0} account(s)${s.failed?` (${s.failed} failed)`:""}`,"success"),await T(e)}catch(s){f(s?.message||"Account refresh failed","error")}finally{e.state.accountsRefreshing=!1,e.render()}}),n.querySelector("#btn-add-account")?.addEventListener("click",()=>{vs(e)}),n.querySelector("#switch-show-archived")?.addEventListener("click",()=>{e.state.showArchivedAccounts=!e.state.showArchivedAccounts,e.render()}),n.querySelectorAll("[data-acc-act]").forEach((s)=>{s.addEventListener("click",()=>{Is(s.getAttribute("data-acc-id"),s.getAttribute("data-acc-act"),e)})}),n.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let s=!e.state.maintenance?.active,a=n.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let o=await E("/api/admin/maintenance",{active:s,reason:a});e.state.maintenance=o.maintenance,e.render(),f(`Maintenance mode ${s?"ON":"OFF"}`,s?"warning":"success")}catch(o){f(o?.message||"Failed updating maintenance","error")}}),n.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let s=Boolean(e.state.maintenance?.active),a=n.querySelector("#input-maint-reason")?.value.trim()||"";try{let o=await E("/api/admin/maintenance",{active:s,reason:a});e.state.maintenance=o.maintenance,e.render(),f("Maintenance reason saved","success")}catch(o){f(o?.message||"Failed saving reason","error")}});let i=async(s)=>{let a=Math.trunc(Number(s));if(!Number.isFinite(a)||a<0||a>90){f("Discount must be 0% to 90%","error");return}try{let o=await E("/api/vouchers/discount",{percent:a});e.state.globalDiscount=Number(o.discountPercent??a),e.render(),f(`Global discount set to ${e.state.globalDiscount}%`,"success")}catch(o){f(o?.message||"Failed setting discount","error")}};return n.querySelectorAll("[data-pill-action='set-discount']").forEach((s)=>{s.addEventListener("click",()=>{i(s.getAttribute("data-pill-val"))})}),n.querySelector("#form-custom-discount")?.addEventListener("submit",(s)=>{s.preventDefault();let a=n.querySelector("#input-custom-discount")?.value;i(a)}),n.querySelector("#btn-sync-catalog")?.addEventListener("click",async(s)=>{let a=s.currentTarget;a.disabled=!0;try{let o=await C("/api/catalog/sync");f(o.message||"Catalog sync started","success")}catch(o){f(o?.message||"Catalog sync failed","error")}finally{a.disabled=!1}}),n.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(s)=>{let a=s.currentTarget;a.disabled=!0;try{await E("/api/catalog/sync-marketplace",{}),f("Marketplace images enriched","success"),await T(e),e.render()}catch(o){f(o?.message||"Marketplace sync failed","error")}finally{a.disabled=!1}}),n.querySelector("#btn-new-voucher")?.addEventListener("click",()=>sn(null,e)),n.querySelectorAll("[data-voucher-edit]").forEach((s)=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-voucher-edit"),o=e.state.vouchers.find((r)=>r.code===a);if(o)sn(o,e)})}),n.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((s)=>{s.addEventListener("click",async()=>{let a=s.getAttribute("data-voucher-code"),o=e.state.vouchers.find((r)=>r.code===a);if(!o)return;try{await oe(`/api/vouchers/${encodeURIComponent(a)}`,{active:!o.active}),f(`Voucher ${a} ${!o.active?"activated":"deactivated"}`,"success"),await T(e),e.render()}catch(r){f(r?.message||"Failed toggling voucher","error")}})}),n.querySelectorAll("[data-voucher-del]").forEach((s)=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-voucher-del");L({title:`Delete Voucher ${a}?`,message:`Permanently deletes voucher ${a} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await re(`/api/vouchers/${encodeURIComponent(a)}`),f(`Voucher ${a} deleted`,"info"),await T(e),e.render()}})})}),n.querySelector("#btn-new-banner")?.addEventListener("click",()=>an(null,e)),n.querySelectorAll("[data-banner-edit]").forEach((s)=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-banner-edit"),o=e.state.banners.find((r)=>r.id===a);if(o)an(o,e)})}),n.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((s)=>{s.addEventListener("click",async()=>{let a=s.getAttribute("data-banner-id"),o=e.state.banners.find((r)=>r.id===a);if(!o)return;try{await oe(`/api/banners/${encodeURIComponent(a)}`,{enabled:!o.enabled}),f(`Banner "${o.title}" ${!o.enabled?"enabled":"disabled"}`,"success"),await T(e),e.render()}catch(r){f(r?.message||"Failed updating banner","error")}})}),n.querySelectorAll("[data-banner-del]").forEach((s)=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-banner-del"),o=e.state.banners.find((r)=>r.id===a);L({title:`Delete Banner "${o?.title||a}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await re(`/api/banners/${encodeURIComponent(a)}`),f("Banner deleted","info"),await T(e),e.render()}})})}),n.querySelector("#btn-edit-featured")?.addEventListener("click",()=>hs(e)),n.querySelector("#switch-featured-enabled")?.addEventListener("click",async()=>{let s=!e.state.featured?.enabled;try{await oe("/api/featured/toggle",{enabled:s}),f(`Featured bundle ${s?"enabled":"disabled"}`,"success"),await T(e),e.render()}catch(a){f(a?.message||"Failed toggling featured bundle","error")}}),n.querySelector("#switch-store-theme")?.addEventListener("click",()=>{Fe(ce()==="light"?"dark":"light"),e.render()}),n.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{e.lockVault()}),n.querySelector("#form-change-pin")?.addEventListener("submit",async(s)=>{s.preventDefault();let a=n.querySelector("#pin-current").value.trim(),o=n.querySelector("#pin-next").value.trim(),r=n.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(a)||!/^\d{4,8}$/.test(o)){f("PIN must be 4 to 8 digits","error");return}if(o!==r){f("New PIN and confirmation do not match","error");return}let l=n.querySelector("#btn-change-pin");l.disabled=!0;try{await E("/api/admin/auth/change-pin",{currentPin:a,newPin:o}),f("Admin PIN updated (session renewed)","success"),n.querySelector("#form-change-pin").reset()}catch(d){f(d?.message||"Failed changing PIN","error")}finally{l.disabled=!1}}),n.querySelector("#switch-push-device")?.addEventListener("click",()=>{bs(e)}),n.querySelectorAll("[data-push-del]").forEach((s)=>{s.addEventListener("click",async()=>{let a=s.getAttribute("data-push-del");try{await re(`/api/admin/push/subscriptions/${encodeURIComponent(a)}`),f("Removed push subscription","info"),await T(e),e.render()}catch(o){f(o?.message||"Failed removing subscription","error")}})}),n.querySelector("#btn-send-test-push")?.addEventListener("click",async(s)=>{let a=s.currentTarget;a.disabled=!0;try{let o=await E("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});f(`Test push dispatched (${o.sent??0} sent, ${o.failed??0} failed)`,"success")}catch(o){f(o?.message||"Failed sending test push","error")}finally{a.disabled=!1}}),()=>{}}var Es=15000,Os=1e4,g={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],featured:null,catalogItems:[],vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},ne=null,dn=0,we=null;function it(t){try{let e=new URL(t,window.location.origin),n=e.pathname.replace(/\/+$/,"")||"/",i=e.searchParams.get("id"),s="home";if(n.startsWith("/orders"))s="orders";else if(n.startsWith("/finance"))s="finance";else if(n.startsWith("/ledger")||n.startsWith("/inventory"))s="ledger";else if(n.startsWith("/store")||n.startsWith("/settings"))s="store";return{tab:s,orderId:i}}catch{return{tab:"home",orderId:null}}}function ws(t){if(typeof window>"u"||!window.history?.replaceState)return;let e=t==="home"?"/":`/${t}`;if(window.location.pathname!==e)window.history.replaceState(null,"",e)}async function pe({quiet:t=!1}={}){if(!g.authenticated)return;if(we)return we;return we=(async()=>{try{let e=[Y(V)];if(g.activeTab==="store"||g.activeTab==="home"||g.accounts.length===0)e.push(T(V));if(g.activeTab==="home"||g.activeTab==="finance")e.push(ve(V));if(g.activeTab==="finance")e.push(Ee(V));if(g.activeTab==="ledger"||g.ledgerEntries.length===0)e.push(tt(V));await Promise.allSettled(e),dn=Date.now();let n=typeof document<"u"?document.activeElement:null,i=n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"),s=typeof document<"u"&&document.getElementById("modal-root")?.classList.contains("is-open");if(g.authenticated&&!(t&&(i||s)))S()}catch(e){if(!t)f(e?.message||"Failed syncing data","error")}finally{we=null}})(),we}async function un(){A();try{await E("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}g.authenticated=!1,g.pinDigits="",g.pinError="",S(),f("Vault locked","info")}function pn(){if(!g.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${N.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${c(g.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${c(g.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}function ks(){let t=g.pinDigits.length,e=t>=4&&t<=8&&!g.pinSubmitting,n=Array.from({length:8},(i,s)=>{let a=s<t,o=s<4,r=a?"var(--accent)":o?"var(--border-strong)":"var(--border)",l=a?"var(--accent)":"transparent",d=s<Math.max(4,t)?13:9;return`<span style="width:${d}px;height:${d}px;border-radius:99px;border:2px solid ${r};background:${l};display:inline-block;transition:all 120ms ease;"></span>`}).join("");return`
      <div class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${pn()}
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

            ${g.pinError?`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${c(g.pinError)}</div>`:""}

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((i)=>{let s=i==="Back"?"⌫":i;return`<button type="button" data-pin-key="${i}" class="btn btn-secondary mono" style="min-height:48px;font-size:15px;" ${g.pinSubmitting?"disabled":""}>${s}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="min-height:44px;font-size:14px;" ${e?"":"disabled"}>
              ${g.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function As(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${Re(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function ln(){if(g.pinSubmitting)return;if(!/^\d{4,8}$/.test(g.pinDigits)){g.pinError="PIN must be 4 to 8 digits",S();return}g.pinSubmitting=!0,g.pinError="",S();try{await E("/api/admin/auth/login",{pin:g.pinDigits},{skipAuthRedirect:!0}),g.authenticated=!0,g.pinDigits="",g.pinError="",g.pinSubmitting=!1,S(),await pe({quiet:!0}),S(),f("Zwush Vault unlocked","success")}catch(t){g.pinSubmitting=!1,g.pinDigits="",g.pinError=t?.message||"Invalid PIN",S()}}function Ns(t){let e=Oe(g.orders),n=g.accountsSummary?.totalTokens??0,i=ce()==="light",s=[{key:"home",label:"Home",icon:N.home},{key:"orders",label:"Orders",icon:N.orders,badge:e},{key:"finance",label:"Finance",icon:N.finance},{key:"ledger",label:"Ledger",icon:N.ledger},{key:"store",label:"Store",icon:N.store}],a=g.activeTab==="home"?en(V):g.activeTab==="orders"?Kt(V):g.activeTab==="finance"?Bt(V):g.activeTab==="ledger"?Lt(V):rn(V);if(t.innerHTML=`
      <div class="vault-shell-bg">
        ${pn()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${Re(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${b(n)} tok &middot; ${g.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${s.map((o)=>{let r=g.activeTab===o.key;return`
                        <button type="button" data-nav="${o.key}" class="btn btn-sm btn-pill ${r?"btn-primary":"btn-ghost"}">
                          ${o.icon}<span>${o.label}</span>
                          ${o.badge?`<span class="badge badge-danger" style="padding:1px 6px;">${o.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${i?N.moon:N.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${N.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${a}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${s.map((o)=>{let r=g.activeTab===o.key;return`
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
    `,g.activeTab==="home")ne=tn(t,V);else if(g.activeTab==="orders")ne=Wt(t,V);else if(g.activeTab==="finance")ne=Dt(t,V);else if(g.activeTab==="ledger")ne=Vt(t,V);else if(g.activeTab==="store")ne=cn(t,V)}function S(){let t=document.getElementById("app-root");if(!t)return;if(ne)ne(),ne=null;if(g.checkingAuth){t.innerHTML=As();return}if(!g.authenticated){t.innerHTML=ks();return}Ns(t)}var V={state:g,render:S,lockVault:un,refreshDashboardData:pe};function ke(t,e=null){if(g.activeTab=t,e)g.selectedOrderId=e;if(ws(t),S(),window.scrollTo({top:0,behavior:"smooth"}),g.authenticated)pe({quiet:!0})}function Cs(){document.addEventListener("click",(t)=>{let e=t.target,n=e.closest("[data-pin-key]");if(n&&!g.authenticated){let s=n.getAttribute("data-pin-key");if(g.pinError="",s==="Clear")g.pinDigits="";else if(s==="Back")g.pinDigits=g.pinDigits.slice(0,-1);else if(/^\d$/.test(s)&&g.pinDigits.length<8)g.pinDigits+=s;S();return}if(e.closest("#btn-pin-submit")&&!g.authenticated){ln();return}if(e.closest("#btn-push-banner-close")){g.pushBanner=null,S();return}if(e.closest("#btn-push-banner-open")){let s=g.pushBanner;if(g.pushBanner=null,s?.url){let{tab:a,orderId:o}=it(s.url);ke(a,o||s.orderId||null)}else if(s?.orderId)ke("orders",s.orderId);else ke("orders");return}if(e.closest("#btn-theme-toggle")){Nt(),S();return}if(e.closest("#btn-lock-session")){un();return}let i=e.closest("[data-nav]");if(i&&g.authenticated){let s=i.getAttribute("data-nav");if(s)ke(s)}}),document.addEventListener("keydown",(t)=>{if(!g.checkingAuth&&!g.authenticated){if(/^\d$/.test(t.key)&&g.pinDigits.length<8)g.pinDigits+=t.key,g.pinError="",S();else if(t.key==="Backspace")g.pinDigits=g.pinDigits.slice(0,-1),S();else if(t.key==="Escape")g.pinDigits="",S();else if(t.key==="Enter"&&g.pinDigits.length>=4)ln()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&g.authenticated&&Date.now()-dn>Os)pe({quiet:!0})})}function Ts(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(t)=>{if(t.data?.type==="ZWUSH_NAVIGATE"&&t.data.url){let{tab:e,orderId:n}=it(t.data.url);ke(e,n)}});if(typeof BroadcastChannel<"u")try{new BroadcastChannel("zwush-admin").addEventListener("message",(e)=>{if(e.data?.type==="ZWUSH_PUSH_EVENT")if(g.pushBanner={title:e.data.title||"Zwush Vault Notification",body:e.data.body||"",url:e.data.url||"/orders",orderId:e.data.orderId||null},g.authenticated)pe({quiet:!0});else S()})}catch{}}async function Ss(){At();let t=it(window.location.href);if(g.activeTab=t.tab,t.orderId)g.selectedOrderId=t.orderId;Et(()=>{if(A(),g.authenticated)g.authenticated=!1,g.pinDigits="",g.pinError="Session expired or locked. Enter PIN to continue.",S()}),Cs(),Ts(),S();try{let e=await C("/api/admin/auth/session",{skipAuthRedirect:!0});g.authenticated=Boolean(e?.authenticated)}catch{g.authenticated=!1}finally{g.checkingAuth=!1}if(S(),g.authenticated)await pe({quiet:!0}),S();setInterval(()=>{if(document.visibilityState==="visible"&&g.authenticated)pe({quiet:!0})},Es)}Ss();
