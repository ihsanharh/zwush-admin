var _e=null;function gt(t){_e=typeof t==="function"?t:null}async function xe(t,e={}){let{method:n="GET",headers:s={},body:a,skipAuthRedirect:i=!1,fetcher:o=globalThis.fetch}=e,r=new Headers(s);if(!r.has("Accept"))r.set("Accept","application/json");let d=a;if(a!==void 0&&a!==null&&typeof a==="object"&&!(a instanceof FormData)&&!(a instanceof ArrayBuffer)&&!ArrayBuffer.isView(a)&&!(a instanceof Blob)){if(!r.has("Content-Type"))r.set("Content-Type","application/json");d=JSON.stringify(a)}let p=await o(t,{method:n,headers:r,body:d,credentials:"same-origin"}),u=await p.json().catch(()=>null);if(p.status===401&&!i&&_e)_e(u);if(!p.ok){let y=u&&typeof u.message==="string"&&u.message||`Request failed (${p.status})`,g=Error(y);throw g.status=p.status,g.code=u&&u.code||"HTTP_ERROR",g.data=u,g}return u??{}}function C(t,e={}){return xe(t,{...e,method:"GET"})}function E(t,e,n={}){return xe(t,{...n,method:"POST",body:e})}function yt(t,e,n={}){return xe(t,{...n,method:"PUT",body:e})}function ie(t,e,n={}){return xe(t,{...n,method:"PATCH",body:e})}function oe(t,e={}){return xe(t,{...e,method:"DELETE"})}function l(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function b(t){let e=Math.round(Number(t)||0);return(e<0?"-Rp ":"Rp ")+Math.abs(e).toLocaleString("id-ID")}function w(t){return Number(t||0).toLocaleString("id-ID")}function D(t){if(!t)return"-";let e=new Date(t);if(Number.isNaN(e.getTime()))return String(t);return e.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function bt(t){if(!t)return"";let e=new Date(t);if(Number.isNaN(e.getTime()))return"";let n=(s)=>String(s).padStart(2,"0");return`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`}function Te(t){if(!t)return"Never";let e=new Date(t).getTime();if(Number.isNaN(e))return String(t);let n=Math.max(0,Math.floor((Date.now()-e)/1000));if(n<60)return"just now";let s=Math.floor(n/60);if(s<60)return`${s}m ago`;let a=Math.floor(s/60);if(a<24)return`${a}h ago`;return`${Math.floor(a/24)}d ago`}var R={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function Pe(t=32){return`<img src="/assets/icon.svg" alt="Zwush Vault" width="${t}" height="${t}" style="width:${t}px;height:${t}px;border-radius:10px;flex-shrink:0;display:block;" />`}var un={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function ge(t){let e=String(t||"").toUpperCase(),n=un[e]||{label:e||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${n.cls}">${l(n.label)}</span>`}function I(t,e,n,s,a=null){let i=typeof t==="object"&&t!==null?t:{id:t,options:e||[],value:n,action:s,openSelectId:a},{id:o,options:r=[],value:d,action:c="",placeholder:p="Select...",openSelectId:u=null}=i,y=r.find((h)=>String(h.value)===String(d))||r[0]||null,g=u===o;return`
      <div class="zw-select" data-zw-select="${l(o)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${l(o)}" aria-haspopup="listbox" aria-expanded="${g?"true":"false"}">
          <span class="truncate" data-zw-label>${l(y?y.label:p)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${g?"is-open":""} zwush-popover">
          ${r.map((h)=>{let v=String(h.value)===String(d);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${v?"true":"false"}"
                      class="zw-option ${v?"is-selected":""}"
                      data-zw-action="${l(c)}"
                      data-zw-val="${l(h.value)}"
                    >
                      <span class="truncate">${l(h.label)}</span>
                      ${v?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function O(t,e,n=""){let s=typeof t==="object"&&t!==null?t:{id:t,checked:e,label:n},{id:a="",checked:i=!1,label:o="",action:r="",disabled:d=!1,extraAttr:c=""}=s,p=Boolean(i);return`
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
        ${a.map((p)=>{let u=String(p.value)===String(i);return`
                  <button
                    type="button"
                    aria-pressed="${u?"true":"false"}"
                    class="btn ${c} btn-pill ${u?"btn-primary":"btn-secondary"}"
                    data-pill-action="${l(o)}"
                    data-pill-val="${l(p.value)}"
                  >
                    ${l(p.label)}
                  </button>
                `}).join("")}
      </div>
    `}function X(t,e,n){if(!t)return;let s=`[data-pill-action="${e}"]`;t.querySelectorAll(s).forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-pill-val");if(t.querySelectorAll(s).forEach((o)=>{let r=o===a;o.classList.toggle("btn-primary",r),o.classList.toggle("btn-secondary",!r),o.setAttribute("aria-pressed",r?"true":"false")}),typeof n==="function")n(i,a)})})}function q(t,e){if(!t)return()=>{};let n=(a=null)=>{t.querySelectorAll("[data-zw-select]").forEach((i)=>{if(a&&i.getAttribute("data-zw-select")===a)return;i.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),i.querySelector(".zw-popover")?.classList.remove("is-open")})},s=(a)=>{let i=a.target.closest("[data-zw-trigger]");if(i&&t.contains(i)){a.stopPropagation();let r=i.getAttribute("data-zw-trigger"),c=i.closest("[data-zw-select]")?.querySelector(".zw-popover"),p=!c?.classList.contains("is-open");n(p?r:null),i.setAttribute("aria-expanded",p?"true":"false"),c?.classList.toggle("is-open",p);return}let o=a.target.closest("[data-zw-action]");if(o&&t.contains(o)){let r=o.getAttribute("data-zw-action"),d=o.getAttribute("data-zw-val"),c=o.closest("[data-zw-select]");if(c){let p=c.querySelector("[data-zw-label]"),u=o.querySelector("span")?.textContent||d;if(p)p.textContent=u;c.querySelectorAll(".zw-option").forEach((y)=>{let g=y===o;y.classList.toggle("is-selected",g),y.setAttribute("aria-selected",g?"true":"false")}),c.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),c.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof e==="function")e(r,d,o);return}if(!a.target.closest("[data-zw-select]"))n()};return document.addEventListener("click",s),()=>document.removeEventListener("click",s)}var Ne=null;function A(){if(typeof document>"u")return;if(Ne)Ne(),Ne=null;let t=document.getElementById("modal-root");if(t)t.classList.remove("is-open"),t.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function V(t,e){if(typeof document>"u")return;A();let n=document.getElementById("modal-root");if(!n)return;n.innerHTML=`<div class="modal-panel">${t}</div>`,n.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let s=n.querySelector(".modal-panel"),a=(r)=>{if(r.target===n)A()},i=(r)=>{if(r.key==="Escape")A()};n.addEventListener("click",a),document.addEventListener("keydown",i),n.querySelectorAll("[data-modal-close]").forEach((r)=>{r.addEventListener("click",()=>A())});let o=typeof e==="function"?e(s,A):null;Ne=()=>{if(n.removeEventListener("click",a),document.removeEventListener("keydown",i),typeof o==="function")o()}}function z({title:t,message:e,confirmLabel:n="Confirm",confirmTone:s="btn-primary",noteLabel:a="",notePlaceholder:i="",noteRequired:o=!1,defaultNote:r="",showSilentToggle:d=!1,defaultSilent:c=!1,onConfirm:p}){let u=Boolean(c),y=`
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
                     ${O({id:"zw-confirm-silent",checked:u,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${l(s)}">${l(n)}</button>
        </div>
      </form>
    `;V(y,(g)=>{let h=g.querySelector("#zw-confirm-silent");if(h)h.addEventListener("click",()=>{u=!u,h.setAttribute("aria-checked",u?"true":"false")});let v=g.querySelector("#zw-confirm-form"),x=g.querySelector("#zw-confirm-submit");v?.addEventListener("submit",async(S)=>{S.preventDefault();let L=g.querySelector("#zw-confirm-note"),j=L?L.value.trim():"";x.disabled=!0;try{await p({note:j,silent:u}),A()}catch(W){f(W?.message||"Action failed","error"),x.disabled=!1}})})}function f(t,e="info"){if(typeof document>"u")return;let n=document.getElementById("toast-root");if(!n)return;let s=e==="success"?"var(--success)":e==="error"?"var(--danger)":e==="warning"?"var(--warning)":"var(--accent)",a=document.createElement("div");a.className="surface",a.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",a.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${s};flex-shrink:0;"></span><span>${l(t)}</span>`,n.appendChild(a),setTimeout(()=>{a.style.opacity="0",setTimeout(()=>a.remove(),200)},3200)}var fn={dark:"#050D1E",light:"#F4F7FC"};function re(){if(typeof window>"u")return"dark";try{let t=window.localStorage?.getItem("zwush_admin_theme");if(t==="light"||t==="dark")return t}catch{}return"dark"}function vt(t){let e=t==="light"?"light":"dark";if(typeof document<"u"){let n=document.documentElement;n.setAttribute("data-theme",e),n.style.colorScheme=e;let s=document.querySelector('meta[name="theme-color"]');if(s)s.setAttribute("content",fn[e])}return e}function Ve(t){let e=vt(t);if(typeof window<"u")try{window.localStorage?.setItem("zwush_admin_theme",e)}catch{}return e}function ht(){return vt(re())}function xt(){let t=re()==="light"?"dark":"light";return Ve(t)}var Fe=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var U=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),mn=Date.parse("2026-11-13T00:00:00+07:00"),gn=Date.parse("2026-12-12T00:00:00+07:00"),_=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Era 1 · Historic",label:"Era 1 — Turkey Historic (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Era 2 · Historic",label:"Era 2 — Windows Bundle Historic (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Era 3 · Brazil (Current)",label:"Era 3 — Brazil BRL Current (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Era · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),ee=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),Oe=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),wt=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function Z(t){if(t===null||t===void 0||t==="")return Number.NaN;if(t instanceof Date)return t.getTime();if(typeof t==="number"){if(!Number.isFinite(t))return Number.NaN;return t<100000000000?t*1000:t}let e=String(t).trim();if(!e)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(e)){let n=Number(e);return Number.isFinite(n)?n<100000000000?n*1000:n:Number.NaN}return Date.parse(e)}function le(t){let e=new Date(t+25200000),n=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0"),i=String(e.getUTCHours()).padStart(2,"0");return{year:n,month:s,day:a,hour:i,ym:`${n}-${s}`,ymd:`${n}-${s}-${a}`}}function H(t,e){if(!e||e<=0)return 0;return Math.round(t/e*1000)/10}function Y(t){if(!t||typeof t!=="object")return!0;let e=Number(t.tokenRateIdr)||0,n=Number(t.brlRateIdr)||0;if(e<=0)return!0;let s=Math.abs(e-1773.05)<0.05,a=n<=0||Math.abs(n-3120)<0.05;return s&&a}function Et(t){if(!t||Y(t))return{...U,tryRateIdr:t?.tryRateIdr!==void 0&&t?.tryRateIdr!==null?Number(t.tryRateIdr):U.tryRateIdr};return{brlRateIdr:Number(t.brlRateIdr)||U.brlRateIdr,tryRateIdr:t.tryRateIdr!==void 0&&t.tryRateIdr!==null?Number(t.tryRateIdr):U.tryRateIdr,minecoinRateIdr:Number(t.minecoinRateIdr)||U.minecoinRateIdr,tokenRateIdr:Number(t.tokenRateIdr)||U.tokenRateIdr}}function we(t=[],e=null){let n=Et(e),s=Array.isArray(t)?t:[];if(s.length===0)return{...n,basis:"latest_default"};let a=s.map((u)=>({...u,_ts:Z(u?.occurredAt)})).filter((u)=>Number.isFinite(u._ts)).sort((u,y)=>y._ts-u._ts),i=a.find((u)=>u.type==="FX_DEPOSIT"&&String(u.fxCurrency||"").toUpperCase()==="BRL"&&Number(u.fxIn)>0&&(Number(u.cashOut)>0||Number(u.capitalCostIdr)>0)),o=i?Math.round((Number(i.cashOut)||Number(i.capitalCostIdr))/Number(i.fxIn)*100)/100:n.brlRateIdr,r=a.find((u)=>u.type==="MINECOIN_BUY"&&Number(u.minecoinsIn)>0),d=n.minecoinRateIdr;if(r){let y=a.filter((v)=>v.type==="MINECOIN_BUY"&&Number(v.minecoinsIn)>0&&r._ts-v._ts<=86400000&&r._ts-v._ts>=0),g=0,h=0;for(let v of y){let S=String(v.fxCurrency||"").toUpperCase()==="BRL"&&Number(v.fxOut)>0?Number(v.fxOut)*o:Number(v.cashOut)>0?Number(v.cashOut):Number(v.capitalCostIdr)||0;if(S>0)g+=S,h+=Number(v.minecoinsIn)}if(h>0&&g>0)d=Math.round(g/h*100)/100}let c=a.find((u)=>u.type==="TOKEN_CONVERT"&&Number(u.tokensIn)>0&&Number(u.minecoinsOut)>0),p=c?Math.round(Number(c.minecoinsOut)*d/Number(c.tokensIn)*100)/100:Math.round(5990*d/50*100)/100;return{brlRateIdr:o,tryRateIdr:n.tryRateIdr,minecoinRateIdr:d,tokenRateIdr:p,basis:i||r||c?"latest_restock":"latest_default"}}function $t(t){if(!t)return _.ERA3;let e=String(t.id||"").trim();if(t.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(Fe,e))return _.ERA1;let n=Z(t.createdAt);if(!Number.isFinite(n))return _.ERA3;if(n<mn)return _.ERA1;if(n<gn)return _.ERA2;return _.ERA3}function J(t,e=null){let n=$t(t),s=String(t?.id||"").trim(),a=Math.max(0,Number(t?.tokenCost)||0),i=Math.max(0,Math.round(Number(t?.totalNominal)||0)),o=0,r="era3_brazil",d="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(Fe,s))o=Fe[s],r="excel",d="Excel exact";else if(n.id==="ERA1")o=Math.round(a*1773.05),r="era1_turkey",d="Era 1 TRY rate";else if(n.id==="ERA2")o=Math.round(a*5950),r="era2_bundle",d="Rp 5.950/tok";else{let u=Number(e),y=Number.isFinite(u)&&u>0&&Math.abs(u-1773.05)>=0.05;o=Math.round(a*(y?u:4410.67)),r=y?"live_ledger":"era3_brazil",d=y?"Live ledger":"Rp 4.411/tok"}let c=i-o,p=H(c,i);return{era:n,tokens:a,revenueIdr:i,cogsIdr:o,profitIdr:c,marginPercent:p,source:r,sourceLabel:d}}function yn(t=[],e=null){let n={ERA1:{..._.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{..._.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{..._.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let d of Array.isArray(t)?t:[]){if(d?.status!=="SUCCESS")continue;let c=J(d,e),p=n[c.era.id];if(!p)continue;p.salesCount+=1,p.tokensSold+=c.tokens,p.grossRevenue+=c.revenueIdr,p.capitalCost+=c.cogsIdr,p.grossProfit+=c.profitIdr}let s=[n.ERA1,n.ERA2,n.ERA3].map((d)=>({...d,marginPercent:H(d.grossProfit,d.grossRevenue)})),a=(d)=>{let c=d.reduce((p,u)=>({salesCount:p.salesCount+u.salesCount,tokensSold:p.tokensSold+u.tokensSold,grossRevenue:p.grossRevenue+u.grossRevenue,capitalCost:p.capitalCost+u.capitalCost,grossProfit:p.grossProfit+u.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...c,marginPercent:H(c.grossProfit,c.grossRevenue)}},i=a([s[2]]),o=a([s[0],s[1]]),r=a(s);return{eras:s,activeTotal:i,archiveTotal:o,allTime:r}}function bn(t,e,n){let s=le(n);if(e==="all")return t;if(e==="year")return t.filter((a)=>{let i=Z(a.createdAt);return Number.isFinite(i)&&le(i).year===s.year});if(e==="month")return t.filter((a)=>{let i=Z(a.createdAt);return Number.isFinite(i)&&le(i).ym===s.ym});if(e==="week"){let a=Date.parse(`${s.ymd}T00:00:00+07:00`)-518400000;return t.filter((i)=>{let o=Z(i.createdAt);return Number.isFinite(o)&&o>=a})}if(e==="day")return t.filter((a)=>{let i=Z(a.createdAt);return Number.isFinite(i)&&le(i).ymd===s.ymd});return t}function vn(t,e,n=!1){let s=le(e),a=n?"Brazil Era Only (Dec 12+)":"All Time (All Eras)";if(t==="day")return`Today (${s.ymd})`;if(t==="week")return"Last 7 Days";if(t==="month")return`Month (${s.ym})`;if(t==="year")return`Year (${s.year}) · ${a}`;return a}function St(t,e=[],n="all",s={}){let a=typeof s==="number"?{nowMs:s,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:s?.nowMs??Date.now(),brazilEraOnly:Boolean(s?.brazilEraOnly),ledgerEntries:Array.isArray(s?.ledgerEntries)?s.ledgerEntries:[]},{nowMs:i,brazilEraOnly:o,ledgerEntries:r}=a,d=(Array.isArray(e)?e:[]).filter((k)=>k?.status==="SUCCESS");if(d.length===0)return t;let c=t&&typeof t==="object"?t:{},p=r.length>0?we(r,c.weightedRates):Et(c.weightedRates),u=r.length>0||!Y(c.weightedRates)?p.tokenRateIdr:null,y=yn(d,u),g=o?d.filter((k)=>$t(k).id==="ERA3"):d,h=bn(g,n,i),v=0,x=0,S=0,L=new Map;for(let k of h){let M=J(k,u);v+=M.revenueIdr,x+=M.cogsIdr,S+=1;let ae=Z(k.createdAt);if(!Number.isFinite(ae))continue;let se=le(ae),Q=n==="day"?`${se.hour}:00`:n==="week"||n==="month"?se.ymd.slice(5):se.ym,Ce=L.get(Q)||{label:Q,revenue:0,netProfit:0,sales:0};Ce.revenue+=M.revenueIdr,Ce.netProfit+=M.profitIdr,Ce.sales+=1,L.set(Q,Ce)}let W=(Array.isArray(c.categories)?c.categories:[]).find((k)=>k.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},fe=Number(W.grossRevenue)||0,ke=Number(W.capitalCost)||0,et=Number(W.salesCount)||0,ze=Number(c.performance?.opCost??c.opExpenses?.totalIdr)||0,Be=n==="all",Ae=v+(Be?fe:0),tt=x+(Be?ke:0),Me=S+(Be?et:0),nt=Ae-tt,at=nt-ze,on=Me>0?Math.round(Ae/Me):0,st=new Map;for(let k of Array.isArray(c.monthlyMatrix)?c.monthlyMatrix:[])if(k?.month)st.set(k.month,Number(k.opCost)||0);let De=new Map;for(let k of g){let M=Z(k.createdAt);if(!Number.isFinite(M))continue;let ae=le(M).ym,se=J(k,u),Q=De.get(ae)||{month:ae,grossRevenue:0,capitalCost:0,opCost:st.get(ae)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};Q.grossRevenue+=se.revenueIdr,Q.capitalCost+=se.cogsIdr,Q.grossProfit+=se.profitIdr,Q.sales+=1,De.set(ae,Q)}let rn=Array.from(De.values()).sort((k,M)=>M.month.localeCompare(k.month)).map((k)=>{let M=k.grossProfit-k.opCost;return{...k,netProfit:M,marginPercent:H(M,k.grossRevenue)}}),it=Array.from(L.values()).sort((k,M)=>k.label.localeCompare(M.label)),he=o?y.activeTotal:y.allTime,{grossRevenue:Re,capitalCost:ot,grossProfit:rt}=he,me=Re+fe,ln=ot+ke,lt=he.salesCount+et,ct=me-ln,cn=Number(c.opExpenses?.totalIdr??ze)||0,dn=ct-cn,pn=[{code:"HIVE",label:"Hive Gifting",salesCount:he.salesCount,grossRevenue:Re,capitalCost:ot,grossProfit:rt,marginPercent:H(rt,Re),revenueSharePercent:H(Re,me)},{...W,revenueSharePercent:H(fe,me)}],G=c.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},dt=G.tokensIdr>0&&!Y(c.weightedRates)?G.tokensIdr:Math.round((Number(G.tokensCount)||0)*p.tokenRateIdr),pt=G.minecoinsIdr>0&&!Y(c.weightedRates)?G.minecoinsIdr:Math.round((Number(G.minecoinsCount)||0)*p.minecoinRateIdr),ut=G.brlIdr>0&&!Y(c.weightedRates)?G.brlIdr:Math.round((Number(G.brlCount)||0)*p.brlRateIdr),ft={...G,tokensIdr:dt,minecoinsIdr:pt,brlIdr:ut,totalIdr:dt+pt+ut},mt=Number(c.bankBalance)||0,qe=mt+ft.totalIdr;return{...c,weightedRates:p,assetValuation:ft,netWorth:qe,performance:{range:n,label:vn(n,i,o),grossRevenue:Ae,capitalCost:tt,opCost:ze,grossProfit:nt,netProfit:at,marginPercent:H(at,Ae),salesCount:Me,aov:on},chartBuckets:it.length>0?it:c.chartBuckets||[],monthlyMatrix:rn,categories:pn,ratios:{...c.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:lt>0?Math.round(me/lt):0,grossMargin:H(ct,me),netMargin:H(dn,me),cashLiquidityRatio:qe>0?H(mt,qe):c.ratios?.cashLiquidityRatio||0},eraBreakdown:y,brazilEraOnly:o,eraReconciled:!0}}var hn=new Set(["HIVE_SALE","REFUND_REVERSAL"]),kt=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],je=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],At=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],xn={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},ce=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],Ge=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function wn(t={},e={},n=""){let s=[],a=String(n||"").trim();for(let i of Ge){let o=e[i.key];if(o===""||o===null||o===void 0)continue;let r=Math.round(Number(t?.[i.key])||0),d=Math.max(0,Math.round(Number(o)||0)),c=d-r;if(c===0)continue;s.push({type:"BANK_ADJUSTMENT",description:a?`${a} (${i.label})`:`Balance Sync: ${i.label} -> ${b(d)}`,accountName:null,paymentChannel:i.key,cashIn:c>0?c:0,cashOut:c<0?Math.abs(c):0})}return s}function En(t,e="QRIS",n="BANK",s=""){let a=Math.round(Number(t)||0);if(a<=0)throw Error("Transfer amount must be greater than Rp 0");let i=String(e||"QRIS").toUpperCase(),o=String(n||"BANK").toUpperCase();if(i===o)throw Error("Source and destination channels must be different");let r=(c)=>Ge.find((p)=>p.key===c)?.label||c,d=String(s||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${d} Out (${r(i)} -> ${r(o)})`,accountName:null,paymentChannel:i,cashIn:0,cashOut:a},{type:"BANK_ADJUSTMENT",description:`${d} In (${r(i)} -> ${r(o)})`,accountName:null,paymentChannel:o,cashIn:a,cashOut:0}]}var $n=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],Sn=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],In={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function P(t){let e=Math.round(Number(t)||0);return e>0?e:0}function It(t){let e=Number(t)||0;return e>0?Math.round(e*100)/100:0}function He(t,e){if(!t)return"-";return`${t>0?"+":"-"}${e(Math.abs(t))}`}function Ke(t){if(!t)return"COIN_SALE";if(kt.some((e)=>e.id===t))return t;return xn[String(t).toLowerCase()]||"COIN_SALE"}function We(t=[],e=[],n="filter"){let s=new Map;for(let o of[...t,...e]){let r=String(o?.gamertag||"").trim();if(!r||s.has(r.toLowerCase()))continue;s.set(r.toLowerCase(),{gamertag:r,status:String(o?.status||"ACTIVE").toUpperCase()})}let a=Array.from(s.values()).sort((o,r)=>{let d=o.status==="RETIRED"||o.status==="BANNED"?1:0,c=r.status==="RETIRED"||r.status==="BANNED"?1:0;if(d!==c)return d-c;return o.gamertag.localeCompare(r.gamertag)}),i=n==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let o of a){let r=o.status==="RETIRED"||o.status==="BANNED";i.push({value:o.gamertag,label:n==="filter"?`Account: ${o.gamertag}${r?` (${o.status})`:""}`:`${o.gamertag}${r?` (${o.status})`:""}`})}return i}function kn(t){let e=String(t||"").trim();if(!e)return;let n=/^\d{4}-\d{2}-\d{2}$/.test(e)?`${e}T12:00:00+07:00`:e,s=new Date(n);if(Number.isNaN(s.getTime()))throw Error("Invalid backdate selected");return s.toISOString()}function An(t){let e=String(t||"").trim();if(!e||e==="__NONE__"||e==="ALL"||e==="-")return null;return e}function Rn(t,e={}){let n=Ke(t),s=kn(e.backdate),a=An(e.accountName),i=e.paymentChannel?String(e.paymentChannel).toUpperCase():null,o=s?{occurredAt:s}:{};switch(n){case"COIN_SALE":{let r=String(e.itemName||"").trim()||"Minecoins",d=String(e.buyer||"").trim()||null,c=String(e.recipient||"").trim()||d,p=P(e.cashIn),u=P(e.cashOut),y=P(e.minecoinsIn),g=P(e.minecoinsOut),h=P(e.capitalCostIdr),v=String(e.description||"").trim()||`${r}${d?` -> ${d}`:""}`;return{...o,type:"COIN_SALE",description:v,buyer:d,recipient:c,itemName:r,accountName:a,paymentChannel:i||"QRIS",cashIn:p,cashOut:u,minecoinsIn:y,minecoinsOut:g,...u===0&&h>0?{capitalCostIdr:h}:{}}}case"FX_DEPOSIT":{let r=It(e.fxIn),d=P(e.cashOut),c=String(e.description||"").trim()||`DEPOSIT BRL (R$ ${r})`;return{...o,type:"FX_DEPOSIT",description:c,accountName:a,paymentChannel:i||"BANK",fxCurrency:"BRL",fxIn:r,cashOut:d}}case"MINECOIN_BUY":{let r=P(e.minecoinsIn),d=It(e.fxOut),c=P(e.cashOut),p=String(e.description||"").trim()||`Buy ${w(r)} Minecoins`;return{...o,type:"MINECOIN_BUY",description:p,accountName:a,minecoinsIn:r,cashOut:c,fxCurrency:d>0?"BRL":null,fxOut:d}}case"TOKEN_CONVERT":{let r=P(e.tokensIn),d=P(e.minecoinsOut),c=String(e.description||"").trim()||`${r} gift tokens`;return{...o,type:"TOKEN_CONVERT",description:c,accountName:a,tokensIn:r,minecoinsOut:d}}case"GIVEAWAY":{let r=P(e.tokensOut),d=P(e.cashOut),c=P(e.capitalCostIdr),p=String(e.recipient||"").trim()||null,u=String(e.description||"").trim()||"Giveaway / Promo";return{...o,type:"GIVEAWAY",description:u,accountName:a,recipient:p,tokensOut:r,cashOut:d,...c>0?{capitalCostIdr:c}:{}}}case"OP_COST":{let r=P(e.cashOut),d=P(e.minecoinsOut),c=String(e.description||"").trim()||"OP Cost";return{...o,type:"OP_COST",description:c,accountName:a,paymentChannel:i,cashOut:r,minecoinsOut:d}}case"PRIVE":{let r=P(e.cashOut),d=String(e.description||"").trim()||"Prive Withdrawal";return{...o,type:"PRIVE",description:d,accountName:a,paymentChannel:i||"BANK",cashOut:r}}case"BANK_ADJUST":{let r=e.adjustKind||"CASHBACK_INTEREST",d=P(e.amount),c=r==="BANK_OUT",p=r==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":r==="BANK_IN"||r==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",u=p==="CAPITAL_INJECTION"?"Capital Injection":p==="BANK_ADJUSTMENT"?c?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...o,type:p,description:String(e.description||"").trim()||u,accountName:a,paymentChannel:i||"BANK",cashIn:c?0:d,cashOut:c?d:0}}case"TOKEN_WRITE_OFF":{let r=P(e.tokensOut),d=P(e.capitalCostIdr),c=String(e.description||"").trim()||"Token Write-Off";return{...o,type:"TOKEN_WRITE_OFF",description:c,accountName:a,tokensOut:r,...d>0?{capitalCostIdr:d}:{}}}}}function Ue(t,e){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${t.map((n)=>`<button type="button" data-${e}="${l(n.id)}" class="btn btn-sm btn-secondary btn-pill mono">${l(n.label)}</button>`).join("")}
      </div>
    `}function Cn(t){let e=Ke(t.mode),n=We(t.accounts||[],[],"picker"),s=t.accountName||n.find((r)=>r.value!=="__NONE__")?.value||"__NONE__",a=t.paymentChannel||(e==="FX_DEPOSIT"||e==="PRIVE"?"BANK":"QRIS"),i=Number(t.rates?.tokenRateIdr)||U.tokenRateIdr,o="";if(e==="COIN_SALE")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${Ue(je,"mc-preset")}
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
              ${I({id:"ql-channel",options:ce,value:a,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${I({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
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
              ${I({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${I({id:"ql-channel",options:ce,value:a,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(e==="MINECOIN_BUY")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${Ue(je,"mc-preset")}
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
            ${I({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
          </div>
        `;else if(e==="TOKEN_CONVERT")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${Ue(At,"tok-preset")}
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
            ${I({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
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
            ${I({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${l(w(Math.round(i)))} / tok).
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
              ${I({id:"ql-channel",options:ce,value:a,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${I({id:"ql-account",options:n,value:"__NONE__",action:"ql-set-account"})}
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
            ${I({id:"ql-channel",options:ce,value:a,action:"ql-set-channel"})}
          </div>
        `;else if(e==="BANK_ADJUST"){let r=t.adjustKind||"CASHBACK_INTEREST";o=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${F({options:$n,value:r,action:"ql-adjust-kind"})}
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
            ${I({id:"ql-channel",options:ce,value:a,action:"ql-set-channel"})}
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
              ${I({id:"ql-account",options:n,value:s,action:"ql-set-account"})}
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
          ${kt.map((r)=>`<button type="button" data-ql-mode="${l(r.id)}" class="btn btn-sm btn-pill ${e===r.id?"btn-primary":"btn-secondary"}">${l(r.label)}</button>`).join("")}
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
    `}function Nn(t,e,n){let s=(a,i)=>{let o=t.querySelector(a);if(o)o.value=String(i)};if(e==="COIN_SALE")if(s("#ql-item",n.itemName),s("#ql-cash-out",n.idrCost),n.fxOut>0)s("#ql-mc-in",0),s("#ql-mc-out",n.minecoins);else s("#ql-mc-in",n.minecoins),s("#ql-mc-out",n.minecoins),s("#ql-cap-cost","");else if(e==="MINECOIN_BUY")s("#ql-mc-in",n.minecoins),s("#ql-cash-out",n.idrCost),s("#ql-fx-out",n.fxOut),s("#ql-desc",n.fxOut>0?`Buy ${w(n.minecoins)} Minecoins (BRL)`:`Buy ${w(n.minecoins)} Minecoins`)}function Tn(t,e){let n=(s,a)=>{let i=t.querySelector(s);if(i)i.value=String(a)};n("#ql-tok-in",e.tokens),n("#ql-mc-out",e.minecoinsOut),n("#ql-desc",e.description)}function ye(t,e="COIN_SALE"){let{state:n}=t,a=We(n.accounts||[],n.financeSummary?.accountWallets||[],"picker").find((r)=>r.value!=="__NONE__")?.value||"__NONE__",i={mode:Ke(e),accounts:n.accounts||[],accountName:a,paymentChannel:"QRIS",adjustKind:"CASHBACK_INTEREST",backdate:"",rates:n.ledgerRates||n.financeSummary?.weightedRates||null},o=()=>{let r=Cn(i);V(r,(d)=>{let c=q(d,(y,g)=>{if(y==="ql-set-account")i.accountName=g;if(y==="ql-set-channel")i.paymentChannel=g});X(d,"ql-adjust-kind",(y)=>{i.adjustKind=y;let g=d.querySelector("#ql-desc");if(g){let h={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};g.value=h[y]||g.value}}),d.querySelectorAll("[data-ql-mode]").forEach((y)=>{y.addEventListener("click",()=>{i.mode=y.getAttribute("data-ql-mode"),i.backdate=d.querySelector("#ql-backdate")?.value||"",i.paymentChannel=i.mode==="FX_DEPOSIT"||i.mode==="PRIVE"?"BANK":"QRIS",o()})}),d.querySelectorAll("[data-mc-preset]").forEach((y)=>{y.addEventListener("click",()=>{let g=je.find((h)=>h.id===y.getAttribute("data-mc-preset"));if(!g)return;if(Nn(d,i.mode,g),i.mode==="COIN_SALE"&&g.fxOut>0){let h=Number(i.rates?.minecoinRateIdr)||U.minecoinRateIdr,v=d.querySelector("#ql-cap-cost");if(v)v.value=String(Math.round(g.minecoins*h))}f(`Applied ${g.label}`,"info")})}),d.querySelectorAll("[data-tok-preset]").forEach((y)=>{y.addEventListener("click",()=>{let g=At.find((h)=>h.id===y.getAttribute("data-tok-preset"));if(!g)return;Tn(d,g),f(`Applied ${g.label}`,"info")})});let p=d.querySelector("#ql-form"),u=d.querySelector("#ql-submit");return p?.addEventListener("submit",async(y)=>{y.preventDefault();let g=(v)=>d.querySelector(v)?.value??"",h;try{h=Rn(i.mode,{accountName:i.accountName,paymentChannel:i.paymentChannel,adjustKind:i.adjustKind,backdate:g("#ql-backdate"),buyer:g("#ql-buyer"),itemName:g("#ql-item"),description:g("#ql-desc"),recipient:g("#ql-recipient"),cashIn:g("#ql-cash-in"),cashOut:g("#ql-cash-out"),fxIn:g("#ql-fx-in"),fxOut:g("#ql-fx-out"),minecoinsIn:g("#ql-mc-in"),minecoinsOut:g("#ql-mc-out"),tokensIn:g("#ql-tok-in"),tokensOut:g("#ql-tok-out"),capitalCostIdr:g("#ql-cap-cost"),amount:g("#ql-amount")})}catch(v){f(v?.message||"Invalid input","error");return}if(h.type==="GIVEAWAY"&&h.tokensOut<=0&&h.cashOut<=0){f("Enter tokens out or cash out for giveaway","error");return}if(h.type==="OP_COST"&&h.cashOut<=0&&h.minecoinsOut<=0){f("Enter cash out or minecoins out for OP cost","error");return}u.disabled=!0;try{let v=await E("/api/admin/ledger",h);A();let x=v?.entry?.orderId||v?.entry?.type||"Entry";if(f(`Saved ${x}`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(v){f(v?.message||"Failed saving ledger entry","error"),u.disabled=!1}}),c})};o()}function Pn({tab:t="sync",channels:e={},fromChannel:n="QRIS",toChannel:s="BANK"}={}){let a={BANK:Math.round(Number(e?.BANK)||0),QRIS:Math.round(Number(e?.QRIS)||0)},i=a.BANK+a.QRIS,o=t==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${I({id:"bs-from",options:ce,value:n,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${I({id:"bs-to",options:ce,value:s,action:"bs-set-to"})}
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
                  ${Ge.map((r)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${l(r.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${b(a[r.key])} &middot; ${l(r.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${l(r.key)}"
                            data-bs-channel="${l(r.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${a[r.key]}"
                            aria-label="${l(r.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${b(i)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${b(i)}</strong></span>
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
    `}function Qe(t,e="sync"){let n=t.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},s={tab:e==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},a=()=>{let i=Pn({tab:s.tab,channels:n,fromChannel:s.fromChannel,toChannel:s.toChannel});V(i,(o)=>{let r=q(o,(u,y)=>{if(u==="bs-set-from")s.fromChannel=y;if(u==="bs-set-to")s.toChannel=y});o.querySelectorAll("[data-bs-tab]").forEach((u)=>{u.addEventListener("click",()=>{s.tab=u.getAttribute("data-bs-tab")||"sync",a()})}),o.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{A(),ye(t,"BANK_ADJUST")});let d=()=>{let u=0;o.querySelectorAll("[data-bs-channel]").forEach((g)=>{u+=Math.max(0,Math.round(Number(g.value)||0))});let y=o.querySelector("#bs-new-total");if(y)y.textContent=b(u)};return o.querySelectorAll("[data-bs-channel]").forEach((u)=>{u.addEventListener("input",d)}),o.querySelector("#bs-sync-form")?.addEventListener("submit",async(u)=>{u.preventDefault();let y={};o.querySelectorAll("[data-bs-channel]").forEach((x)=>{y[x.getAttribute("data-bs-channel")]=x.value});let g=o.querySelector("#bs-sync-note")?.value||"",h=wn(n,y,g);if(h.length===0){f("All balances already match","info"),A();return}let v=o.querySelector("#bs-sync-submit");if(v)v.disabled=!0;try{for(let x of h)await E("/api/admin/ledger",x);if(A(),f(`Synced ${h.length} channel balance(s)`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(x){if(f(x?.message||"Failed syncing balances","error"),v)v.disabled=!1}}),o.querySelector("#bs-transfer-form")?.addEventListener("submit",async(u)=>{u.preventDefault();let y=o.querySelector("#bs-transfer-amount")?.value,g=o.querySelector("#bs-transfer-note")?.value||"",h;try{h=En(y,s.fromChannel,s.toChannel,g)}catch(x){f(x?.message||"Invalid transfer input","error");return}let v=o.querySelector("#bs-transfer-submit");if(v)v.disabled=!0;try{for(let x of h)await E("/api/admin/ledger",x);if(A(),f(`Recorded ${b(Number(y))} transfer`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(x){if(f(x?.message||"Failed recording transfer","error"),v)v.disabled=!1}}),r})};a()}async function Ye(t,e={}){let{state:n}=t,s=new URLSearchParams;if(n.ledgerAccountFilter&&n.ledgerAccountFilter!=="ALL")s.set("account",n.ledgerAccountFilter);if(n.ledgerTypeFilter&&n.ledgerTypeFilter!=="ALL")s.set("type",n.ledgerTypeFilter);if(s.set("showTryHistory",n.ledgerShowTryHistory?"true":"false"),n.ledgerSearch&&n.ledgerSearch.trim())s.set("search",n.ledgerSearch.trim());s.set("page",String(n.ledgerPage||1)),s.set("limit","25");let a=await C(`/api/admin/ledger?${s.toString()}`,e);if(n.ledgerEntries=Array.isArray(a.entries)?a.entries:[],n.ledgerPagination=a.pagination||{page:1,limit:25,total:0,totalPages:1},a.rates)n.ledgerRates=a.rates;return a}function On(t){if(!t||t.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return t.map((e)=>{let n=(Number(e.cashIn)||0)-(Number(e.cashOut)||0),s=Math.round(((Number(e.fxIn)||0)-(Number(e.fxOut)||0))*100)/100,a=(Number(e.minecoinsIn)||0)-(Number(e.minecoinsOut)||0),i=(Number(e.tokensIn)||0)-(Number(e.tokensOut)||0),o=e.fxCurrency==="TRY"&&s!==0,r=e.fxCurrency==="BRL"&&s!==0,d=In[e.type]||{label:e.type,cls:"badge-muted"},c=hn.has(e.type)&&Boolean(e.orderId);return`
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
                    ${l(D(e.occurredAt))}
                    ${e.recipient?` &middot; &rarr; ${l(e.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${n>0?"var(--success)":n<0?"var(--danger)":"var(--text-muted)"};">
                  ${l(He(n,b))}
                </td>
                <td class="num-right mono" style="color:${r?"var(--success)":"var(--text-muted)"};">
                  ${s===0?"-":`${s>0?"+":"-"}${l(w(Math.abs(s)))} ${l(e.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${a>0?"var(--accent-text)":a<0?"var(--warning)":"var(--text-muted)"};">
                  ${l(He(a,w))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${i>0?"var(--success)":i<0?"var(--danger)":"var(--text-muted)"};">
                  ${l(He(i,w))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${l(e.accountName||"-")}</div>
                  ${e.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${l(e.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${c?'<span style="font-size:11px;color:var(--text-muted);">Auto</span>':`<button type="button" data-ledger-del="${l(e.id)}" class="btn btn-sm btn-danger" title="Delete manual entry">Del</button>`}
                </td>
              </tr>
            `}).join("")}function Rt(t){let{state:e}=t,n=We(e.accounts||[],e.financeSummary?.accountWallets||[],"filter"),s=e.ledgerRates||e.financeSummary?.weightedRates,a=e.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},i=e.ledgerEntries||[],o=we(i,s);return`
      <div id="ledger-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Inventory &amp; Cash Ledger</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Tracks Bank Cash, BRL (Active), TRY (History), Minecoins &amp; Gift Tokens</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-sync-bank-ledger" class="btn btn-sm btn-secondary btn-pill" style="border-color:var(--accent);color:var(--accent-text);">
              Sync Bank &amp; GoPay
            </button>
            <button type="button" id="btn-seed-dec12-brazil" class="btn btn-sm btn-secondary btn-pill">
              Log Dec 12 Brazil Batch
            </button>
            <button type="button" id="btn-refresh-ledger" class="btn btn-sm btn-secondary btn-pill">
              ${R.refresh}<span>${e.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${R.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        ${o?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${b(o.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${l(Number(o.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${l(Number(o.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="width:240px;">
              ${I({id:"ledger-account",options:n,value:e.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
              ${O({id:"switch-try-history",checked:Boolean(e.ledgerShowTryHistory),label:"Show TRY History"})}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${F({options:Sn,value:e.ledgerTypeFilter||"ALL",action:"ledger-type"})}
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
                ${On(i)}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${a.page} of ${a.totalPages} &middot; ${w(a.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${a.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${a.page>=a.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function Ct(t,e){let n=t.querySelector("#ledger-view-root");if(!n)return()=>{};let s=null,a=async()=>{let r=typeof document<"u"?document.activeElement:null,d=r?.id==="ledger-search-input",c=d?r.selectionStart:null,p=d?r.selectionEnd:null;e.state.ledgerLoading=!0;try{await Ye(e)}catch(u){f(u?.message||"Failed loading ledger","error")}finally{if(e.state.ledgerLoading=!1,e.render(),d){let u=t.querySelector("#ledger-search-input");if(u){if(u.focus(),c!==null&&p!==null)u.setSelectionRange(c,p)}}}},i=q(n,(r,d)=>{if(r==="set-ledger-account")e.state.ledgerAccountFilter=d,e.state.ledgerPage=1,a()});return n.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{ye(e,"COIN_SALE")}),n.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{Qe(e,"sync")}),n.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{z({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let r of wt)await E("/api/admin/ledger",r);if(f("Logged Dec 12 Brazil batch (5 entries)","success"),typeof e.refreshDashboardData==="function")await e.refreshDashboardData({quiet:!0});else await a()}})}),n.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{a()}),n.querySelector("#switch-try-history")?.addEventListener("click",()=>{e.state.ledgerShowTryHistory=!e.state.ledgerShowTryHistory,e.state.ledgerPage=1,a()}),X(n,"ledger-type",(r)=>{e.state.ledgerTypeFilter=r,e.state.ledgerPage=1,a()}),n.querySelector("#ledger-search-input")?.addEventListener("input",(r)=>{e.state.ledgerSearch=r.target.value,e.state.ledgerPage=1,clearTimeout(s),s=setTimeout(()=>{a()},280)}),n.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((e.state.ledgerPage||1)>1)e.state.ledgerPage-=1,a()}),n.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{let r=e.state.ledgerPagination?.totalPages||1;if((e.state.ledgerPage||1)<r)e.state.ledgerPage=(e.state.ledgerPage||1)+1,a()}),n.querySelectorAll("[data-ledger-del]").forEach((r)=>{r.addEventListener("click",()=>{let d=r.getAttribute("data-ledger-del"),c=(e.state.ledgerEntries||[]).find((p)=>p.id===d);if(!c)return;z({title:"Delete Manual Ledger Entry?",message:`Removes "${c.description}" (${D(c.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await oe(`/api/admin/ledger/${encodeURIComponent(d)}`),f("Ledger entry deleted","info"),typeof e.refreshDashboardData==="function")await e.refreshDashboardData({quiet:!0});else await a()}})})}),()=>{clearTimeout(s),i()}}function de(t){return St(t?.financeSummary||null,t?.orders||[],t?.financeRange||"all",{brazilEraOnly:Boolean(t?.brazilEraOnly),ledgerEntries:t?.ledgerEntries||[]})}var Ln=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],zn=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],Bn=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function Mn(t="all"){return{range:t,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function Nt(t){if(t>=1e6)return`${(t/1e6).toFixed(1)}M`;if(t>=1000)return`${Math.round(t/1000)}k`;return String(Math.round(t))}function Dn(t,e){if(!t||t.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(e!==null&&e!==void 0&&t[e])return{...t[e],idx:e};let n=0;for(let s=1;s<t.length;s++)if((t[s].revenue||0)>=(t[n].revenue||0))n=s;return{...t[n],idx:n}}function Tt(t){let e=Number(t.revenue)||0,n=Number(t.netProfit)||0,s=e>0?Math.round(n/e*100):0;return`
      <span><strong>${l(t.label)}</strong> &middot; ${w(t.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${b(e)}</strong> &middot;
        <span style="color:${n>=0?"var(--success)":"var(--danger)"};">Net <strong>${b(n)}</strong> (${s}%)</span>
      </span>
    `}function qn(t,e){let n=Array.isArray(t)&&t.length>0?t:[{label:"-",revenue:0,netProfit:0,sales:0}],s=Math.max(1e5,...n.map((h)=>Math.max(0,Number(h.revenue)||0))),a=n.length>14?30:48,i=Math.max(520,62+n.length*a),o=198,r=48,d=30,c=152,p=(i-48-12)/n.length,u=Math.max(6,Math.min(15,Math.floor(p*0.34))),y=Math.max(24,Math.floor(p*0.92)),g=Dn(n,e);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${i} 198" style="width:100%;min-width:${Math.min(i,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${i-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${i-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${i-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${l(Nt(s))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${l(Nt(s/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${n.map((h,v)=>{let x=48+p*v+p/2,S=Math.max(0,Number(h.revenue)||0),L=Number(h.netProfit)||0,j=S>0?Math.max(6,Math.round(S/s*152)):3,W=L>0?Math.max(6,Math.round(L/s*152)):3,fe=g.idx===v&&e!==null&&e!==void 0,ke=L<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${v}" style="cursor:pointer;">
                        <rect data-chart-bg="${v}" x="${x-y/2}" y="10" width="${y}" height="162" rx="8" fill="${fe?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${x-u-1.5}" y="${166-j}" width="${u}" height="${j}" rx="3" fill="var(--accent)" opacity="${S>0?0.92:0.24}"/>
                        <rect x="${x+1.5}" y="${166-W}" width="${u}" height="${W}" rx="3" fill="${ke}" opacity="${L!==0?0.92:0.24}"/>
                        <text x="${x}" y="190" text-anchor="middle" fill="${fe?"var(--accent-text)":"var(--text-muted)"}" font-size="${n.length>20?"9.5":"11"}" font-weight="700">${l(h.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${Tt(g)}
        </div>
      </div>
    `}async function be(t,e={}){let{state:n}=t,s=n.financeRange||"all",a=await C(`/api/admin/finance/summary?range=${encodeURIComponent(s)}`,e);if(a.summary){n.financeSummary=a.summary,n.ledgerRates=a.summary.weightedRates||n.ledgerRates;let i=a.summary.monthlyMatrix||[];if(i.length>0&&(!n.priveMonth||!i.some((o)=>o.month===n.priveMonth)))n.priveMonth=i[0].month}return a}async function Ee(t,e={}){let{state:n}=t,s=new URLSearchParams;if(s.set("range",n.financeRange||"all"),s.set("category",n.txCategoryFilter||"ALL"),s.set("method",n.txMethodFilter||"ALL"),n.txSearch&&n.txSearch.trim())s.set("search",n.txSearch.trim());s.set("page",String(n.txPage||1)),s.set("limit","25");let a=await C(`/api/admin/finance/transactions?${s.toString()}`,e);return n.txItems=Array.isArray(a.items)?a.items:[],n.txPagination=a.pagination||{page:1,limit:25,total:0,totalPages:1},a}function Xe(t){let{state:e}=t,n=e.financeRange||"all",s=Boolean(e.brazilEraOnly),a=de(e),i=a?.performance||Mn(n),o=a?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${s?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${s?"Brazil Era Only (Dec 12+) · Show All":"All Eras · Filter Brazil Era Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${l(i.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${Ln.map((r)=>{let d=n===r.key;return`<button type="button" data-set-range="${r.key}" aria-pressed="${d?"true":"false"}" class="btn btn-sm btn-pill ${d?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${r.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${b(i.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${b(i.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${b(i.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${i.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${b(i.netProfit)} <span style="font-size:12px;">(${i.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${w(i.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${b(i.aov)})</span>
            </div>
          </div>
        </div>

        ${qn(o,e.activeChartIdx)}
      </div>
    `}function Ze(t,e,n){t.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{e.state.brazilEraOnly=!e.state.brazilEraOnly,e.state.activeChartIdx=null,e.render()}),t.querySelectorAll("[data-set-range]").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-set-range");if(!i||i===e.state.financeRange)return;e.state.financeRange=i,e.state.activeChartIdx=null,e.state.txPage=1,e.state.financeLoading=!0;try{let o=[be(e)];if(typeof n==="function")o.push(n());await Promise.all(o)}catch(o){f(o?.message||"Failed loading range data","error")}finally{e.state.financeLoading=!1,e.render()}})});let s=(a)=>{let i=de(e.state)?.chartBuckets||[];if(!i[a])return;e.state.activeChartIdx=a;let o=t.querySelector("#chart-readout-bar");if(o)o.innerHTML=Tt({...i[a],idx:a});t.querySelectorAll("[data-chart-bg]").forEach((r)=>{let d=Number(r.getAttribute("data-chart-bg"));r.setAttribute("fill",d===a?"var(--accent-soft)":"transparent")})};t.querySelectorAll("[data-chart-idx]").forEach((a)=>{let i=Number(a.getAttribute("data-chart-idx"));a.addEventListener("click",()=>s(i)),a.addEventListener("mouseenter",()=>s(i))})}function _n(t){let e=t?.eraBreakdown?.eras||[{..._.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{..._.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{..._.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],n=[e[2],e[1],e[0]].filter(Boolean),s=t?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Era (Current) &amp; Historic Era Records</h3>
            <div style="font-size:12px;color:var(--text-muted);">Era 3 (Brazil BRL · QRIS) is active &middot; Era 1 &amp; Era 2 are historic records</div>
          </div>
          ${Boolean(s?.salesCount>0)&&s?`<span class="badge badge-success mono">All Time: ${w(s.salesCount)} orders &middot; ${b(s.grossRevenue)} &middot; ${s.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${n.map((i)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${i.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${i.badgeCls}">${l(i.shortLabel)}</span>
                        <span class="badge ${i.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${i.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${l(i.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${l(i.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${w(i.salesCount)} &middot; ${w(i.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${b(i.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${b(i.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${i.grossProfit>=0?"var(--success)":"var(--danger)"};">${b(i.grossProfit)} (${i.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${ee.rowsCount} rows &middot; ${ee.startDate} to ${ee.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${b(ee.closingCashIdr)}</strong> &middot;
            Prive ${b(ee.priveIdr)} &middot;
            OP ${b(ee.opCostIdr)} &middot;
            Cashback ${b(ee.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function Vn(t){let e=t?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},n=Number(t?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:n>0?`${e.roi}%`:"INFINITE",sub:n>0?`On ${b(n)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:n>0?`${e.capitalMultiplier}x`:"INFINITE",sub:n>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${e.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:b(e.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${e.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${e.netMargin}%`,sub:"After OP & promo",color:e.netMargin>=0?"var(--success)":"var(--danger)"}].map((a)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${l(a.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${a.color};margin-top:3px;">${l(a.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${l(a.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function Fn(t){let e=(t?.categories||[]).filter((s)=>s.code==="HIVE"||s.code==="COIN");return`
      <div class="grid-2">
        ${(e.length>0?e:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((s)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${s.code==="HIVE"?"badge-accent":"badge-success"}">${l(s.code)}</span>
                        <strong style="font-size:14px;">${l(s.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${w(s.salesCount)} sales &middot; ${s.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${b(s.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${b(s.capitalCost)}</span>
                      <strong style="color:var(--success);">+${b(s.grossProfit)} (${s.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function Hn(t){let e=t?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${b(e.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${w(e.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${b(e.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${w(e.tokenWriteOffTokens)} tok (${e.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${b(t?.totalWithdrawn||0)}</span>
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
                                    ${l(D(n.occurredAt))}
                                    ${n.accountName?` &middot; ${l(n.accountName)}`:""}
                                    ${n.recipient?` &middot; &rarr; ${l(n.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${b(n.costIdr)}</strong>
                                  ${n.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${w(n.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Un(t,e){let n=t.txItems||[],s=t.txPagination||{page:1,limit:25,total:0,totalPages:1},a=e?.weightedRates,i=a&&!Y(a)?Number(a.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${F({options:zn,value:t.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${I({id:"tx-method",options:Bn,value:t.txMethodFilter||"ALL",action:"set-tx-method"})}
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
              ${n.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':n.map((o)=>{let d=o.category==="HIVE"?J({id:o.orderId,createdAt:o.occurredAt,tokenCost:o.tokenCost,totalNominal:o.grossRevenue},i):null,c=d?d.cogsIdr:o.capitalCostIdr,p=d?d.profitIdr:o.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${l(o.orderId)}</strong>
                                        <span class="badge ${o.category==="HIVE"?"badge-accent":"badge-success"}">${l(o.category)}</span>
                                        ${d?`<span class="badge ${d.era.badgeCls}">${l(d.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${l(D(o.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${l(o.buyer)}</strong>
                                      ${o.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${l(o.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${l(o.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${o.accountName?l(o.accountName):"-"}
                                        ${o.tokenCost>0?` &middot; ${w(o.tokenCost)} tok`:""}
                                        ${o.minecoinsOut>0?` &middot; ${w(o.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${l(o.paymentChannel)}</td>
                                    <td class="num-right mono">${b(o.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${b(c)}</td>
                                    <td class="num-right mono" style="color:${p>=0?"var(--success)":"var(--danger)"};font-weight:800;">${b(p)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${s.page} of ${s.totalPages} &middot; ${w(s.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${s.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${s.page>=s.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function Pt(t){let{state:e}=t,n=de(e);return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Finance &amp; Analytics</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">HIVE orders auto-sync with 3-era cost basis &middot; manual sales are COIN only</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${R.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${R.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${Xe(t)}
        ${_n(n)}
        ${Vn(n)}
        ${Fn(n)}
        ${Hn(n)}
        ${Un(e,n)}
      </div>
    `}function Ot(t,e){let n=t.querySelector("#finance-view-root");if(!n)return()=>{};let s=null,a=async()=>{let o=typeof document<"u"?document.activeElement:null,r=o?.id==="tx-search-input",d=r?o.selectionStart:null,c=r?o.selectionEnd:null;e.state.txLoading=!0;try{await Ee(e)}catch(p){f(p?.message||"Failed loading transactions","error")}finally{if(e.state.txLoading=!1,e.render(),r){let p=t.querySelector("#tx-search-input");if(p){if(p.focus(),d!==null&&c!==null)p.setSelectionRange(d,c)}}}};Ze(n,e,()=>Ee(e));let i=q(n,(o,r)=>{if(o==="set-tx-method")e.state.txMethodFilter=r,e.state.txPage=1,a()});return X(n,"tx-category",(o)=>{e.state.txCategoryFilter=o,e.state.txPage=1,a()}),n.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await Promise.all([be(e),Ee(e)]),f("Finance synced","success")}catch(o){f(o?.message||"Failed syncing finance","error")}finally{e.state.financeLoading=!1,e.render()}}),n.querySelectorAll("[data-open-quicklog]").forEach((o)=>{o.addEventListener("click",()=>{ye(e,o.getAttribute("data-open-quicklog"))})}),n.querySelector("#tx-search-input")?.addEventListener("input",(o)=>{e.state.txSearch=o.target.value,e.state.txPage=1,clearTimeout(s),s=setTimeout(()=>{a()},280)}),n.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((e.state.txPage||1)>1)e.state.txPage-=1,a()}),n.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let o=e.state.txPagination?.totalPages||1;if((e.state.txPage||1)<o)e.state.txPage=(e.state.txPage||1)+1,a()}),()=>{clearTimeout(s),i()}}var te=50;function jn(t,e=[]){if(!t||!Array.isArray(e))return!1;return e.some((n)=>n?.type==="PRIVE"&&(n.orderId===t||String(n.description||"").includes(t)))}var Gn=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function ve(t){if(!t)return!1;return t.status==="REFUND_REQUESTED"||Boolean(t.refundRequestedAt)&&t.status!=="REFUNDED"&&t.status!=="SUCCESS"}function zt(t){if(!t)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(t.status)||ve(t)}function $e(t=[]){return t.filter(zt).length}var Lt={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function Bt(t){let e=[ge(t.status)];if(ve(t)&&t.status!=="REFUND_REQUESTED")e.push('<span class="badge badge-danger">REFUND REQ</span>');return e.join("")}function Kn(t){let e=t.orderFilter||"ALL",n=(t.orderSearch||"").trim().toLowerCase(),s=t.orderSort||"NEEDS_FIRST";return[...t.orders.filter((i)=>{if(e==="NEEDS_ACTION"){if(!zt(i))return!1}else if(e==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(i.status))return!1}else if(e==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(i.status))return!1}else if(e==="REFUND_REQUESTED"){if(!ve(i))return!1}else if(e!=="ALL"&&i.status!==e)return!1;if(n){if(![i.id,i.gamertag,i.itemName,i.platformUserId,i.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(n))return!1}return!0})].sort((i,o)=>{let r=new Date(i.createdAt||0).getTime()||0,d=new Date(o.createdAt||0).getTime()||0;if(s==="HIGHEST")return(Number(o.totalNominal)||0)-(Number(i.totalNominal)||0)||d-r;if(s==="NEEDS_FIRST"){let c=ve(i)&&i.status!=="REFUND_REQUESTED"?2:Lt[i.status]||9,p=ve(o)&&o.status!=="REFUND_REQUESTED"?2:Lt[o.status]||9;return c-p||d-r}return d-r})}function Wn(t,e={}){let n=[],s=t.status,a=jn(t.id,e.ledgerEntries);if(s==="PENDING_PAYMENT")n.push(`<button type="button" data-order-act="paid" data-order-id="${l(t.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),n.push(`<button type="button" data-order-act="paid_prive" data-order-id="${l(t.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),n.push(`<button type="button" data-order-act="cancel" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(s))n.push(`<button type="button" data-order-act="retry" data-order-id="${l(t.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),n.push(`<button type="button" data-order-act="fixtag" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),n.push(`<button type="button" data-order-act="complete" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((ve(t)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(s))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(s))n.push(`<button type="button" data-order-act="refund" data-order-id="${l(t.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(s))n.push(`<button type="button" data-order-act="cancel" data-order-id="${l(t.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(s==="SUCCESS"){if(n.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),a)n.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(t.totalNominal)>0)n.push(`<button type="button" data-order-act="mark_prive" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return n.join("")}function Mt(t){let e=t?.ledgerEntries||[],n=t?.ledgerRates||t?.financeSummary?.weightedRates;if(e.length>0)return we(e,n).tokenRateIdr;if(!n||Y(n))return null;return Number(n.tokenRateIdr)||null}function Dt(t,e){if(!t)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let n=Boolean(e.orderActionSilent),s=J(t,Mt(e));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${l(t.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${l(t.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${s.era.badgeCls}">${l(s.era.shortLabel)}</span>
          ${Bt(t)}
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
          <strong class="mono">${b(t.totalNominal)}</strong>
        </div>
        ${t.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${l(t.voucherCode)} (-${b(t.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(t.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${l(s.sourceLabel)})</span>
          <span class="mono">${b(s.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${s.profitIdr>=0?"var(--success)":"var(--danger)"};">${b(s.profitIdr)} (${s.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${l(D(t.createdAt))}</span>
        </div>
      </div>

      ${t.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${l(t.failureReason)}</div>`:""}
      ${t.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${l(D(t.refundRequestedAt))}): ${l(t.refundRequestedReason)}</div>`:""}
      ${t.refundNote||t.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${t.refundNote?`Refund Note: ${l(t.refundNote)}`:`Cancel Reason: ${l(t.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${O({id:"switch-order-silent",checked:n,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${Wn(t,e)}
      </div>
    `}function qt(t){let e=Kn(t),n=Math.max(te,Number(t.orderVisibleCount)||te),s=e.slice(0,n),a=e.find((r)=>r.id===t.selectedOrderId)||s[0]||null;if(a&&t.selectedOrderId!==a.id)t.selectedOrderId=a.id;if(e.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let i=Mt(t),o=Math.max(0,e.length-s.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${w(s.length)} of ${w(e.length)} matching orders</span>
            <span class="mono">Total loaded: ${w((t.orders||[]).length)}</span>
          </div>
          ${s.map((r)=>{let d=a&&a.id===r.id,c=J(r,i);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${d?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${l(r.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${l(r.id)}</strong>
                            ${Bt(r)}
                            <span class="badge ${c.era.badgeCls}">${l(c.era.shortLabel)}</span>
                            <span class="badge badge-muted">${l(r.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${l(r.itemName)} &rarr; <span style="color:var(--accent-text);">${l(r.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${l(D(r.createdAt))} &middot; ${l(r.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${b(r.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(r.tokenCost||0)} tok &middot; COGS ${b(c.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${c.profitIdr>=0?"var(--success)":"var(--danger)"};">${c.profitIdr>=0?"+":""}${b(c.profitIdr)} (${c.marginPercent}%)</div>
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
                         Show All (${w(e.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${Dt(a,t)}
        </div>
      </div>
    `}async function K(t,e={}){let n=await C("/api/orders?page=1&limit=100",e),s=Array.isArray(n.orders)?[...n.orders]:[],a=Math.min(20,Math.max(1,Number(n.pagination?.totalPages)||1));if(a>1){let r=[];for(let c=2;c<=a;c+=1)r.push(C(`/api/orders?page=${c}&limit=100`,e));let d=await Promise.all(r);for(let c of d)if(Array.isArray(c?.orders))s.push(...c.orders)}let i=new Set,o=[];for(let r of s){if(!r?.id||i.has(r.id))continue;i.add(r.id),o.push(r)}return t.state.orders=o,t.state.orders}function _t(t){let{state:e}=t,n=$e(e.orders),s=[{value:"ALL",label:`All (${e.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${n})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],a=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${R.refresh}<span>${e.ordersLoading?"Syncing...":"Refresh"}</span>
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
            ${I({id:"order-sort",options:a,value:e.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${qt(e)}
        </div>
      </div>
    `}function Qn(t,e){let n=Boolean(e.state.orderActionSilent),s=`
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
          ${O({id:"switch-fixtag-silent",checked:n,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;V(s,(a)=>{let i=a.querySelector("#edit-gamertag-input");i?.focus(),i?.select();let o=a.querySelector("#switch-fixtag-silent");o?.addEventListener("click",()=>{n=!n,o.setAttribute("aria-checked",n?"true":"false")});let r=a.querySelector("#edit-gamertag-form"),d=a.querySelector("#btn-save-gamertag");r?.addEventListener("submit",async(c)=>{c.preventDefault();let p=(i?.value||"").trim();if(!Gn.test(p)){f("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}d.disabled=!0;try{await E(`/api/orders/${encodeURIComponent(t.id)}/update-gamertag`,{gamertag:p,silent:n}),A(),f(`Updated gamertag for ${t.id} to ${p}`,"success"),await K(e),e.render()}catch(u){f(u?.message||"Failed updating gamertag","error"),d.disabled=!1}})})}function Yn(t,e){let n=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${Dt(t,e.state)}
      </div>
    `;V(n,(s)=>{s.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(a)=>{e.state.orderActionSilent=!e.state.orderActionSilent,a.currentTarget.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false")}),s.querySelectorAll("[data-order-act]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-order-act"),o=a.getAttribute("data-order-id");A(),Vt(o,i,e)})})})}async function Vt(t,e,n){let s=n.state.orders.find((i)=>i.id===t);if(!s)return;let a=Boolean(n.state.orderActionSilent);if(e==="fixtag"){Qn(s,n);return}if(e==="retry"){try{await E(`/api/orders/${encodeURIComponent(s.id)}/retry`,{silent:a}),f(`Order ${s.id} re-enqueued for gifting`,"success"),await K(n),n.render()}catch(i){f(i?.message||"Retry failed","error")}return}if(e==="paid"){z({title:`Mark ${s.id} Paid?`,message:`This records manual payment for ${s.itemName} (${b(s.totalNominal)}) and queues gifting to ${s.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:i})=>{if(await E(`/api/orders/${encodeURIComponent(s.id)}/paid`,{silent:i}),f(`Order ${s.id} marked paid`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await K(n),n.render()}});return}if(e==="paid_prive"){z({title:`Mark ${s.id} Paid as Prive?`,message:`Marks ${s.id} (${b(s.totalNominal)}) as paid & queues gifting to ${s.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${s.id})`,showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:i,silent:o})=>{await E(`/api/orders/${encodeURIComponent(s.id)}/paid`,{silent:o});let r=Math.max(0,Math.round(Number(s.totalNominal)||0));if(r>0)await E("/api/admin/ledger",{type:"PRIVE",description:i||`Prive (Skipped Payment · ${s.id})`,accountName:null,paymentChannel:"QRIS",cashOut:r});if(f(`Order ${s.id} marked paid as Prive (bank unchanged)`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await K(n),n.render()}});return}if(e==="mark_prive"){z({title:`Mark ${s.id} as Prive?`,message:`Logs a Prive offset of ${b(s.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${s.id} · skipped payment)`,onConfirm:async({note:i})=>{let o=Math.max(0,Math.round(Number(s.totalNominal)||0));if(o>0)await E("/api/admin/ledger",{type:"PRIVE",description:i||`Prive (Order ${s.id} · skipped payment)`,accountName:null,paymentChannel:"QRIS",cashOut:o});if(f(`Logged ${s.id} as Prive`,"success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else n.render()}});return}if(e==="complete"){z({title:`Complete ${s.id} Manually?`,message:`Marks ${s.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:i})=>{await E(`/api/orders/${encodeURIComponent(s.id)}/manual-complete`,{silent:i}),f(`Order ${s.id} marked SUCCESS`,"success"),await K(n),n.render()}});return}if(e==="refund"){z({title:`Mark ${s.id} Refunded?`,message:`Marks ${s.id} (${b(s.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:i,silent:o})=>{await E(`/api/orders/${encodeURIComponent(s.id)}/refund`,{note:i||void 0,silent:o}),f(`Order ${s.id} marked REFUNDED`,"info"),await K(n),n.render()}});return}if(e==="cancel")z({title:`Cancel ${s.id}?`,message:`Cancels order ${s.id} (${s.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:i,silent:o})=>{await E(`/api/orders/${encodeURIComponent(s.id)}/cancel`,{reason:i||"Cancelled by admin",force:!0,silent:o}),f(`Order ${s.id} cancelled`,"info"),await K(n),n.render()}})}function Ft(t,e){let n=t.querySelector("#orders-view-root");if(!n)return()=>{};let s=n.querySelector("#orders-results"),a=()=>{if(s)s.innerHTML=qt(e.state)},i=q(n,(c,p)=>{if(c==="set-order-sort")e.state.orderSort=p,e.state.orderVisibleCount=te,a()});n.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{e.state.ordersLoading=!0,e.render();try{await K(e),f("Orders synced","success")}catch(c){f(c?.message||"Failed loading orders","error")}finally{e.state.ordersLoading=!1,e.render()}}),n.querySelectorAll("[data-pill-action='order-filter']").forEach((c)=>{c.addEventListener("click",()=>{e.state.orderFilter=c.getAttribute("data-pill-val"),e.state.orderVisibleCount=te,e.render()})}),n.querySelector("#order-search-input")?.addEventListener("input",(c)=>{e.state.orderSearch=c.target.value,e.state.orderVisibleCount=te,a()});let d=(c)=>{let p=c.target.closest("[data-orders-more]");if(p){let v=p.getAttribute("data-orders-more");if(v==="ALL")e.state.orderVisibleCount=Math.max(te,(e.state.orders||[]).length);else{let x=Math.max(te,Number(e.state.orderVisibleCount)||te);e.state.orderVisibleCount=x+(Number(v)||50)}a();return}let u=c.target.closest("[data-inspect-order]");if(u){let v=u.getAttribute("data-inspect-order");e.state.selectedOrderId=v;let x=e.state.orders.find((S)=>S.id===v);if(x)Yn(x,e);return}let y=c.target.closest("[data-order-act]");if(y){let v=y.getAttribute("data-order-act"),x=y.getAttribute("data-order-id");Vt(x,v,e);return}let g=c.target.closest("[data-zw-switch='toggle-order-silent']");if(g){e.state.orderActionSilent=!e.state.orderActionSilent,g.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false");return}let h=c.target.closest("[data-select-order]");if(h&&!c.target.closest("button"))e.state.selectedOrderId=h.getAttribute("data-select-order"),a()};return s?.addEventListener("click",d),()=>{i(),s?.removeEventListener("click",d)}}var Le=U;function pe(t){return Number(t||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Xn(t=[]){let e=(Array.isArray(t)?t:[]).slice(-12).map((r)=>Math.max(0,Number(r.revenue)||0));if(e.length<2)return`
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
    `}function Ht(t,e,n,s){let a=Math.max(1,Math.min(500,Math.round(Number(t)||5))),i=Math.max(1000,Math.round(Number(n)||Oe.baseTokenPriceIdr)),o=s===""||s===null||s===void 0?Oe.discountPercent:Number(s),r=Number.isFinite(o)?Math.max(0,Math.min(90,Math.round(o*10)/10)):Oe.discountPercent,d=Math.round(i*(1-r/100)),c=Number(e)||Le.tokenRateIdr,p=a*i,u=a*d,y=Math.round(u*0.9),g=Math.round(a*c),h=u-g,v=u>0?Math.round(h/u*100):0;return{cleanQty:a,cleanBasePrice:i,cleanDiscount:r,unitSellPrice:d,effectiveRate:c,baseTotal:p,finalPrice:u,specialPrice:y,capitalCost:g,estProfit:h,estMargin:v}}function Ut(t){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${b(t.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${b(t.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${t.cleanDiscount}%)</span><strong>${b(t.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${b(t.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${l(pe(t.effectiveRate))}/tok)</span><span>${b(t.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${t.estProfit>=0?"var(--success)":"var(--danger)"};">${b(t.estProfit)} (${t.estMargin}%)</strong></div>
    `}function jt(t,e){let n=(t||[]).find((o)=>o.month===e)||(t||[])[0]||{month:"No Data",netProfit:0},s=Number(n.netProfit)||0,a=s>0?Math.round(s*0.7):0,i=s-a;return{month:n.month,net:s,prive70:a,retained30:i}}function Gt(t){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${b(t.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${b(t.retained30)}</div>
      </div>
    `}function Zn(t,e){let n=e?.accountWallets||(t.accounts||[]).filter((i)=>i.status!=="RETIRED"&&i.status!=="BANNED").map((i)=>({id:i.id,gamertag:i.gamertag,status:i.status,brl:0,tryHist:0,minecoins:0,tokens:i.tokenBalance||0,costumeTokens:i.costumeTokens||0})),s=e?.weightedRates||Le,a=e?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:n.reduce((i,o)=>i+(Number(o.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0};return`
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
                                    ${ge(i.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${i.costumeTokens>0?`${w(i.costumeTokens)} costume &middot; `:""}TRY Hist: ${w(i.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${l(pe(i.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${w(i.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${w(i.tokens)}</div>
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
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${w(a.minecoinsCount)} &times; Rp ${l(pe(s.minecoinRateIdr))})</span></span>
              <strong class="mono">${b(a.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${w(a.tokensCount)} &times; Rp ${l(pe(s.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${b(a.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${l(pe(a.brlCount))} &times; Rp ${l(pe(s.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${b(a.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${s.tryRateIdr!==null&&s.tryRateIdr!==void 0?`Rp ${l(pe(s.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${b(a.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function Jn(t,e){let n=e?.monthlyMatrix||[],s=e?.weightedRates?.tokenRateIdr||Le.tokenRateIdr,a=Ht(t.calcTokenQty,s,t.calcBaseTokenPrice,t.calcDiscountPercent),i=jt(n,t.priveMonth),o=n.length>0?n.map((r)=>({value:r.month,label:`${r.month} · Net ${b(r.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                                      <td style="font-family:var(--font-sans);font-weight:700;">${l(r.month)} (${w(r.sales)})</td>
                                      <td class="num-right">${b(r.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${b(r.opCost)}</td>
                                      <td class="num-right" style="color:${r.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${b(r.netProfit)}</td>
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
              <span id="calc-rate-badge" class="badge badge-accent mono">${b(a.unitSellPrice)} / tok (-${a.cleanDiscount}%)</span>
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
              ${Ut(a)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${I({id:"prive-month",options:o,value:i.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${Gt(i)}
            </div>
          </div>
        </div>
      </div>
    `}function Kt(t){let{state:e}=t,n=de(e),s=$e(e.orders||[]),a=n?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},i=[{name:"BANK",tag:"m-Banking",amount:a.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:a.QRIS||0,color:"var(--success)"},{name:"Capital Injected",tag:"Equity",amount:n?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:n?.totalWithdrawn||0,color:"var(--warning)"}],o=Boolean(n)&&Math.round(Number(n.bankBalance)||0)===0;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${s>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${R.bell}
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
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${b(n?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${b(n?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${b(n?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${Xn(n?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${b(n?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${i.map((r)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${l(r.name)}</span>
                          <span>${l(r.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${r.color};margin-top:3px;">${b(r.amount)}</div>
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
                ${R.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${Xe(t)}
        ${Zn(e,n)}
        ${Jn(e,n)}
      </div>
    `}function Wt(t,e){let n=t.querySelector("#home-view-root");if(!n)return()=>{};Ze(n,e);let s=q(n,(d,c)=>{if(d==="set-prive-month"){e.state.priveMonth=c;let p=jt(de(e.state)?.monthlyMatrix||[],c),u=n.querySelector("#prive-calc-results");if(u)u.innerHTML=Gt(p)}});n.querySelectorAll("[data-open-quicklog]").forEach((d)=>{d.addEventListener("click",()=>{ye(e,d.getAttribute("data-open-quicklog"))})}),n.querySelectorAll("[data-open-balance-sync]").forEach((d)=>{d.addEventListener("click",()=>{Qe(e,d.getAttribute("data-open-balance-sync")||"sync")})}),n.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await be(e),f("Vault summary synced","success")}catch(d){f(d?.message||"Failed syncing vault summary","error")}finally{e.state.financeLoading=!1,e.render()}});let a=(d,c,p)=>{let u=de(e.state)?.weightedRates?.tokenRateIdr||Le.tokenRateIdr,y=Ht(d??e.state.calcTokenQty,u,c??e.state.calcBaseTokenPrice,p??e.state.calcDiscountPercent);e.state.calcTokenQty=y.cleanQty,e.state.calcBaseTokenPrice=y.cleanBasePrice,e.state.calcDiscountPercent=y.cleanDiscount;let g=n.querySelector("#calc-token-qty");if(g&&Number(g.value)!==y.cleanQty)g.value=String(y.cleanQty);let h=n.querySelector("#calc-rate-badge");if(h)h.textContent=`${b(y.unitSellPrice)} / tok (-${y.cleanDiscount}%)`;let v=n.querySelector("#price-calc-results");if(v)v.innerHTML=Ut(y)};n.querySelectorAll("[data-qty-step]").forEach((d)=>{d.addEventListener("click",()=>{let c=Number(d.getAttribute("data-qty-step"))||0;a((Number(e.state.calcTokenQty)||5)+c)})});let i=n.querySelector("#calc-token-qty");return i?.addEventListener("input",(d)=>{let c=Number(d.target.value);if(!Number.isFinite(c)||c<1)return;a(c)}),i?.addEventListener("blur",()=>{a(e.state.calcTokenQty)}),n.querySelector("#calc-base-price")?.addEventListener("input",(d)=>{let c=Number(d.target.value);if(!Number.isFinite(c)||c<1000)return;a(e.state.calcTokenQty,c,e.state.calcDiscountPercent)}),n.querySelector("#calc-discount-pct")?.addEventListener("input",(d)=>{let c=Number(d.target.value);if(!Number.isFinite(c)||c<0||c>90)return;a(e.state.calcTokenQty,e.state.calcBaseTokenPrice,c)}),()=>{s()}}var ea=5242880,ta=new Set(["image/jpeg","image/png","image/webp"]);function na(t){let e="=".repeat((4-t.length%4)%4),n=(t+e).replace(/-/g,"+").replace(/_/g,"/"),s=window.atob(n),a=new Uint8Array(s.length);for(let i=0;i<s.length;++i)a[i]=s.charCodeAt(i);return a}function Qt(t){if(!t)return"";let e=new Uint8Array(t),n="";for(let s=0;s<e.byteLength;s++)n+=String.fromCharCode(e[s]);return window.btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Zt(t){return new Promise((e,n)=>{if(!t){n(Error("No file selected"));return}if(!ta.has(t.type)){n(Error("Image must be JPEG, PNG, or WebP"));return}if(t.size>ea){n(Error("Image exceeds 5 MB limit"));return}let s=new FileReader;s.onload=()=>{let a=String(s.result||""),i=a.indexOf(","),o=i>=0?a.slice(i+1):a;e({imageBase64:o,imageMimetype:t.type,previewUrl:a})},s.onerror=()=>n(Error("Failed reading image file")),s.readAsDataURL(t)})}function aa(){if(typeof navigator>"u")return"Admin Browser";let t=navigator.userAgent||"";if(/Android/i.test(t))return"Android PWA";if(/iPhone|iPad/i.test(t))return"iOS Device";if(/Linux/i.test(t))return"Linux Desktop";if(/Windows/i.test(t))return"Windows Desktop";if(/Mac/i.test(t))return"Mac Desktop";return"Admin Browser"}async function sa(){if(typeof window>"u"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let t=await navigator.serviceWorker.getRegistration();if(!t)return null;let e=await t.pushManager.getSubscription();return e?e.endpoint:null}catch{return null}}async function N(t){let[e,n,s,a,i,o,r,d,c,p]=await Promise.allSettled([C("/api/accounts?includeArchived=true"),C("/api/admin/maintenance"),C("/api/vouchers/status"),C("/api/vouchers"),C("/api/banners/admin"),C("/api/featured"),C("/api/catalog"),C("/api/admin/push/vapid-public-key"),C("/api/admin/push/subscriptions"),sa()]),{state:u}=t;if(e.status==="fulfilled")u.accounts=Array.isArray(e.value.accounts)?e.value.accounts:[],u.accountsSummary={totalTokens:Number(e.value.totalTokens)||0,totalCostumeTokens:Number(e.value.totalCostumeTokens)||0,archivedCount:Number(e.value.archivedCount)||0};if(n.status==="fulfilled")u.maintenance=n.value.maintenance||{active:!1,reason:null};if(s.status==="fulfilled")u.globalDiscount=Number(s.value.discountPercent)||0;if(a.status==="fulfilled")u.vouchers=Array.isArray(a.value.vouchers)?a.value.vouchers:[];if(i.status==="fulfilled")u.banners=Array.isArray(i.value.banners)?i.value.banners:[];if(o.status==="fulfilled")u.featured=o.value.featured||null;if(r.status==="fulfilled")u.catalogItems=Array.isArray(r.value.items)?r.value.items:[];if(d.status==="fulfilled")u.vapid={publicKey:d.value.publicKey||"",configured:Boolean(d.value.configured)};if(c.status==="fulfilled")u.pushSubscriptions=Array.isArray(c.value.subscriptions)?c.value.subscriptions:[];if(p.status==="fulfilled")u.localPushEndpoint=p.value}function ia(t){let e=Boolean(t.showArchivedAccounts),n=t.accounts.filter((i)=>e?!0:i.status!=="RETIRED"&&i.status!=="BANNED"),s=t.accountsSummary?.totalTokens??0,a=t.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${w(s)} tok</strong>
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
          ${O({id:"switch-show-archived",checked:e,label:"Show Archived Accounts"})}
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
                                      ${ge(i.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${l(Te(i.lastSyncedAt))}
                                      ${i.costumeTokens>0?` &middot; ${w(i.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${i.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${l(i.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${w(i.tokenBalance)} tok</strong>
                                </div>
                                ${!o?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${l(i.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${l(i.id)}" class="btn btn-sm btn-secondary">${i.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${l(i.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${l(i.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${l(D(i.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function oa(t){let e=t.maintenance||{active:!1,reason:null},s=[0,5,10,15,20,25,30].map((a)=>({value:String(a),label:`${a}%`}));return`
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
            ${O({id:"switch-maintenance",checked:Boolean(e.active),label:"Maintenance Mode"})}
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
          ${e.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${l(D(e.nextScheduledSyncAt))} (${l(e.timezone||"UTC+7")})</div>`:""}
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
    `}function ra(t){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${t.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${t.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${t.vouchers.map((e)=>{let n=e.discountType==="PERCENT"?`${e.discountValue}%`:b(e.discountValue),s=e.maxUses?`${e.usedCount}/${e.maxUses}`:`${e.usedCount}/∞`;return`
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
                                      ${e.expiresAt?` &middot; Expires ${l(D(e.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${O({checked:Boolean(e.active),label:`Toggle voucher ${e.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${l(e.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;">
                                  <button type="button" data-voucher-edit="${l(e.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${l(e.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function la(t){let e=t.featured||{};return`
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
            ${e.configured?O({id:"switch-featured-enabled",checked:Boolean(e.enabled),label:"Toggle Featured Bundle"}):""}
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
                                  ${O({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${l(n.id)}"`})}
                                  <button type="button" data-banner-edit="${l(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${l(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function ca(t){let e=re(),n=t.vapid||{configured:!1,publicKey:""},s=typeof window<"u"&&"serviceWorker"in navigator&&"PushManager"in window,a=Boolean(t.localPushEndpoint);return`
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
            ${O({id:"switch-store-theme",checked:e==="light",label:"Light Theme"})}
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
            ${O({id:"switch-push-device",checked:a,label:"Toggle Push Alerts on This Device",disabled:!n.configured||!s||Boolean(t.pushBusy)})}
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
                                      Last push: ${l(i.lastUsedAt?Te(i.lastUsedAt):Te(i.createdAt))}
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
    `}function Jt(t){let{state:e}=t;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">GiftAccounts, maintenance, discounts, vouchers, banners, PIN &amp; Web Push</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${R.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="grid-2">
          ${ia(e)}
          ${oa(e)}
        </div>

        <div class="grid-2">
          ${ra(e)}
          ${la(e)}
        </div>

        ${ca(e)}
      </div>
    `}function da(t){V(`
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
                `,e.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(s.userCode||""),f("Device code copied","success")}catch{f("Copy failed; select code manually","warning")}}),e.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await N(t),t.render(),A(),f("Accounts refreshed","success")})}catch(s){if(!e.isConnected)return;n.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${l(s?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function Yt(t,e){let n=Boolean(t),s=t?.discountType||"PERCENT",a=t?Boolean(t.active):!0,i=bt(t?.expiresAt),o=`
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
                     ${O({id:"v-active-switch",checked:a,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${n?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;V(o,(r)=>{let d=r.querySelector("#v-val-label");X(r,"v-type",(c)=>{if(s=c,d)d.textContent=s==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),r.querySelector("#v-active-switch")?.addEventListener("click",(c)=>{a=!a,c.currentTarget.setAttribute("aria-checked",a?"true":"false")}),r.querySelector("#voucher-modal-form")?.addEventListener("submit",async(c)=>{c.preventDefault();let p=r.querySelector("#v-code").value.trim().toUpperCase(),u=Number(r.querySelector("#v-val").value),y=r.querySelector("#v-max").value.trim(),g=r.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(p)){f("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(s==="PERCENT"&&(u<1||u>90)){f("Percentage discount must be 1–90%","error");return}if(s==="FLAT"&&u<1000){f("Flat discount must be at least Rp 1.000","error");return}let h={discountType:s,discountValue:u,maxUses:y?Number(y):null,expiresAt:g?new Date(g).toISOString():null},v=r.querySelector("#v-submit");v.disabled=!0;try{if(n)await ie(`/api/vouchers/${encodeURIComponent(p)}`,{...h,active:a}),f(`Updated voucher ${p}`,"success");else await E("/api/vouchers",{code:p,...h}),f(`Created voucher ${p}`,"success");A(),await N(e),e.render()}catch(x){f(x?.message||"Failed saving voucher","error"),v.disabled=!1}})})}function Xt(t,e){let n=Boolean(t),s=t?.actionType||"NONE",a=t?Boolean(t.enabled):!0,i=t?.imageUrl?"url":"upload",o=null,r=[{value:"NONE",label:"None (Display only)"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],d=(e.state.catalogItems||[]).map((p)=>({value:p.name,label:`${p.name} (${p.tokenCost} tok)`})),c=`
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
            ${I({id:"b-action-type",options:r,value:s,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${l(t?.actionValue||"")}" placeholder="Item name / URL / voucher" />
            ${d.length>0?`<div id="b-item-picker-wrap" style="display:${s==="ITEM"?"block":"none"};margin-top:4px;">
                         ${I({id:"b-item-picker",options:d,value:t?.actionValue||d[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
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
          ${O({id:"b-enabled-switch",checked:a,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${n?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;V(c,(p)=>{let u=p.querySelector("#b-item-picker-wrap"),y=p.querySelector("#b-action-val"),g=p.querySelector("#b-img-upload-box"),h=p.querySelector("#b-img-url-box"),v=q(p,(x,S)=>{if(x==="set-banner-act"){if(s=S,u)u.style.display=s==="ITEM"?"block":"none"}else if(x==="pick-banner-item"&&y)y.value=S});return X(p,"b-img-mode",(x)=>{if(i=x,g)g.style.display=i==="upload"?"block":"none";if(h)h.style.display=i==="url"?"block":"none"}),p.querySelector("#b-img-file")?.addEventListener("change",async(x)=>{let S=x.target.files?.[0];if(!S){o=null;return}try{o=await Zt(S),f(`Image ready (${Math.round(S.size/1024)} KB)`,"info")}catch(L){o=null,x.target.value="",f(L?.message||"Invalid image","error")}}),p.querySelector("#b-enabled-switch")?.addEventListener("click",(x)=>{a=!a,x.currentTarget.setAttribute("aria-checked",a?"true":"false")}),p.querySelector("#banner-modal-form")?.addEventListener("submit",async(x)=>{x.preventDefault();let S={title:p.querySelector("#b-title").value.trim(),subtitle:p.querySelector("#b-subtitle").value.trim()||null,badge:p.querySelector("#b-badge").value.trim()||null,ctaLabel:p.querySelector("#b-cta").value.trim()||null,actionType:s,actionValue:s==="NONE"?null:y.value.trim()||null,sortOrder:Number(p.querySelector("#b-sort").value)||0,enabled:a};if(i==="upload"){if(o)S.imageBase64=o.imageBase64,S.imageMimetype=o.imageMimetype;else if(!n){f("Please upload a banner image or switch to HTTPS URL","error");return}}else{let j=p.querySelector("#b-img-url").value.trim();if(j)S.imageUrl=j;else if(!n){f("Please enter an https:// image URL","error");return}}let L=p.querySelector("#b-submit");L.disabled=!0;try{if(n)await ie(`/api/banners/${encodeURIComponent(t.id)}`,S),f("Banner updated","success");else await E("/api/banners",S),f("Banner created","success");A(),await N(e),e.render()}catch(j){f(j?.message||"Failed saving banner","error"),L.disabled=!1}}),v})}function pa(t){let e=t.state.featured||{},n=(t.state.catalogItems||[]).map((r)=>({value:r.name,label:`${r.name} (${r.tokenCost} tok)`})),s=e.itemName||n[0]?.value||"",a=e.configured?Boolean(e.enabled):!0,i=null,o=`
      <form id="featured-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">Configure Featured Bundle</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Featured Item Name</span>
          ${n.length>0?I({id:"f-item-select",options:n,value:s,action:"pick-featured-item",placeholder:"Choose catalog item..."}):""}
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
          ${O({id:"f-enabled-switch",checked:a,label:"Featured Bundle Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="f-submit" class="btn btn-primary">Save Featured</button>
        </div>
      </form>
    `;V(o,(r)=>{let d=r.querySelector("#f-item-input"),c=q(r,(p,u)=>{if(p==="pick-featured-item"){if(s=u,d)d.value=u}});return r.querySelector("#f-img-file")?.addEventListener("change",async(p)=>{let u=p.target.files?.[0];if(!u){i=null;return}try{i=await Zt(u),f("Featured image ready","info")}catch(y){i=null,p.target.value="",f(y?.message||"Invalid image","error")}}),r.querySelector("#f-enabled-switch")?.addEventListener("click",(p)=>{a=!a,p.currentTarget.setAttribute("aria-checked",a?"true":"false")}),r.querySelector("#featured-modal-form")?.addEventListener("submit",async(p)=>{p.preventDefault();let u=d.value.trim(),y=r.querySelector("#f-message").value.trim();if(!u||!y){f("Item name and promo message are required","error");return}let g={itemName:u,customMessage:y,enabled:a};if(i)g.imageBase64=i.imageBase64,g.imageMimetype=i.imageMimetype;let h=r.querySelector("#f-submit");h.disabled=!0;try{await yt("/api/featured",g),A(),f("Featured bundle updated","success"),await N(t),t.render()}catch(v){f(v?.message||"Failed saving featured bundle","error"),h.disabled=!1}}),c})}async function ua(t){let{state:e}=t;if(!("serviceWorker"in navigator)||!("PushManager"in window)){f("Web Push is not supported in this browser","error");return}e.pushBusy=!0,t.render();try{let n=await navigator.serviceWorker.ready,s=await n.pushManager.getSubscription();if(s){let a=s.endpoint;await s.unsubscribe();let i=e.pushSubscriptions.find((o)=>o.endpoint===a);if(i)await oe(`/api/admin/push/subscriptions/${encodeURIComponent(i.id)}`);e.localPushEndpoint=null,f("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){f("Notification permission denied by browser","warning");return}let i=e.vapid?.publicKey;if(!i){f("VAPID public key is not configured on backend","error");return}let o=await n.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:na(i)}),r=Qt(o.getKey("p256dh")),d=Qt(o.getKey("auth"));await E("/api/admin/push/subscribe",{endpoint:o.endpoint,keys:{p256dh:r,auth:d},deviceLabel:aa(),userAgent:navigator.userAgent}),e.localPushEndpoint=o.endpoint,f("Web Push enabled on this device","success")}await N(t)}catch(n){f(n?.message||"Push subscription update failed","error")}finally{e.pushBusy=!1,t.render()}}async function fa(t,e,n){let s=n.state.accounts.find((a)=>a.id===t);if(!s)return;if(e==="refresh"){try{await E(`/api/accounts/${encodeURIComponent(t)}/refresh`,{}),f(`Refreshed ${s.gamertag}`,"success"),await N(n),n.render()}catch(a){f(a?.message||`Failed refreshing ${s.gamertag}`,"error")}return}if(e==="toggle"){let a=s.status==="DISABLED"?"ACTIVE":"DISABLED";try{await ie(`/api/accounts/${encodeURIComponent(t)}`,{status:a}),f(`${s.gamertag} set to ${a}`,"success"),await N(n),n.render()}catch(i){f(i?.message||"Failed updating account status","error")}return}if(e==="retire"){z({title:`Archive ${s.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:a})=>{await E(`/api/accounts/${encodeURIComponent(t)}/retire`,a?{note:a}:{}),f(`${s.gamertag} archived (RETIRED)`,"info"),await N(n),n.render()}});return}if(e==="ban")z({title:`Ban ${s.gamertag} (BANNED)?`,message:`Marks ${s.gamertag} BANNED, zeros its token balance (${s.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:a})=>{await E(`/api/accounts/${encodeURIComponent(t)}/ban`,a?{note:a}:{}),f(`${s.gamertag} marked BANNED`,"info"),await N(n),n.render()}})}function en(t,e){let n=t.querySelector("#store-view-root");if(!n)return()=>{};n.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await N(e),e.render(),f("Store settings synced","success")}catch(a){f(a?.message||"Refresh failed","error")}}),n.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{e.state.accountsRefreshing=!0,e.render();try{let a=await E("/api/accounts/refresh-all?includeArchived=true",{});f(`Refreshed ${a.refreshed??0} account(s)${a.failed?` (${a.failed} failed)`:""}`,"success"),await N(e)}catch(a){f(a?.message||"Account refresh failed","error")}finally{e.state.accountsRefreshing=!1,e.render()}}),n.querySelector("#btn-add-account")?.addEventListener("click",()=>{da(e)}),n.querySelector("#switch-show-archived")?.addEventListener("click",()=>{e.state.showArchivedAccounts=!e.state.showArchivedAccounts,e.render()}),n.querySelectorAll("[data-acc-act]").forEach((a)=>{a.addEventListener("click",()=>{fa(a.getAttribute("data-acc-id"),a.getAttribute("data-acc-act"),e)})}),n.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let a=!e.state.maintenance?.active,i=n.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let o=await E("/api/admin/maintenance",{active:a,reason:i});e.state.maintenance=o.maintenance,e.render(),f(`Maintenance mode ${a?"ON":"OFF"}`,a?"warning":"success")}catch(o){f(o?.message||"Failed updating maintenance","error")}}),n.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let a=Boolean(e.state.maintenance?.active),i=n.querySelector("#input-maint-reason")?.value.trim()||"";try{let o=await E("/api/admin/maintenance",{active:a,reason:i});e.state.maintenance=o.maintenance,e.render(),f("Maintenance reason saved","success")}catch(o){f(o?.message||"Failed saving reason","error")}});let s=async(a)=>{let i=Math.trunc(Number(a));if(!Number.isFinite(i)||i<0||i>90){f("Discount must be 0% to 90%","error");return}try{let o=await E("/api/vouchers/discount",{percent:i});e.state.globalDiscount=Number(o.discountPercent??i),e.render(),f(`Global discount set to ${e.state.globalDiscount}%`,"success")}catch(o){f(o?.message||"Failed setting discount","error")}};return n.querySelectorAll("[data-pill-action='set-discount']").forEach((a)=>{a.addEventListener("click",()=>{s(a.getAttribute("data-pill-val"))})}),n.querySelector("#form-custom-discount")?.addEventListener("submit",(a)=>{a.preventDefault();let i=n.querySelector("#input-custom-discount")?.value;s(i)}),n.querySelector("#btn-sync-catalog")?.addEventListener("click",async(a)=>{let i=a.currentTarget;i.disabled=!0;try{let o=await C("/api/catalog/sync");f(o.message||"Catalog sync started","success")}catch(o){f(o?.message||"Catalog sync failed","error")}finally{i.disabled=!1}}),n.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(a)=>{let i=a.currentTarget;i.disabled=!0;try{await E("/api/catalog/sync-marketplace",{}),f("Marketplace images enriched","success"),await N(e),e.render()}catch(o){f(o?.message||"Marketplace sync failed","error")}finally{i.disabled=!1}}),n.querySelector("#btn-new-voucher")?.addEventListener("click",()=>Yt(null,e)),n.querySelectorAll("[data-voucher-edit]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-voucher-edit"),o=e.state.vouchers.find((r)=>r.code===i);if(o)Yt(o,e)})}),n.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-voucher-code"),o=e.state.vouchers.find((r)=>r.code===i);if(!o)return;try{await ie(`/api/vouchers/${encodeURIComponent(i)}`,{active:!o.active}),f(`Voucher ${i} ${!o.active?"activated":"deactivated"}`,"success"),await N(e),e.render()}catch(r){f(r?.message||"Failed toggling voucher","error")}})}),n.querySelectorAll("[data-voucher-del]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-voucher-del");z({title:`Delete Voucher ${i}?`,message:`Permanently deletes voucher ${i} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await oe(`/api/vouchers/${encodeURIComponent(i)}`),f(`Voucher ${i} deleted`,"info"),await N(e),e.render()}})})}),n.querySelector("#btn-new-banner")?.addEventListener("click",()=>Xt(null,e)),n.querySelectorAll("[data-banner-edit]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-banner-edit"),o=e.state.banners.find((r)=>r.id===i);if(o)Xt(o,e)})}),n.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-banner-id"),o=e.state.banners.find((r)=>r.id===i);if(!o)return;try{await ie(`/api/banners/${encodeURIComponent(i)}`,{enabled:!o.enabled}),f(`Banner "${o.title}" ${!o.enabled?"enabled":"disabled"}`,"success"),await N(e),e.render()}catch(r){f(r?.message||"Failed updating banner","error")}})}),n.querySelectorAll("[data-banner-del]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-banner-del"),o=e.state.banners.find((r)=>r.id===i);z({title:`Delete Banner "${o?.title||i}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await oe(`/api/banners/${encodeURIComponent(i)}`),f("Banner deleted","info"),await N(e),e.render()}})})}),n.querySelector("#btn-edit-featured")?.addEventListener("click",()=>pa(e)),n.querySelector("#switch-featured-enabled")?.addEventListener("click",async()=>{let a=!e.state.featured?.enabled;try{await ie("/api/featured/toggle",{enabled:a}),f(`Featured bundle ${a?"enabled":"disabled"}`,"success"),await N(e),e.render()}catch(i){f(i?.message||"Failed toggling featured bundle","error")}}),n.querySelector("#switch-store-theme")?.addEventListener("click",()=>{Ve(re()==="light"?"dark":"light"),e.render()}),n.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{e.lockVault()}),n.querySelector("#form-change-pin")?.addEventListener("submit",async(a)=>{a.preventDefault();let i=n.querySelector("#pin-current").value.trim(),o=n.querySelector("#pin-next").value.trim(),r=n.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(i)||!/^\d{4,8}$/.test(o)){f("PIN must be 4 to 8 digits","error");return}if(o!==r){f("New PIN and confirmation do not match","error");return}let d=n.querySelector("#btn-change-pin");d.disabled=!0;try{await E("/api/admin/auth/change-pin",{currentPin:i,newPin:o}),f("Admin PIN updated (session renewed)","success"),n.querySelector("#form-change-pin").reset()}catch(c){f(c?.message||"Failed changing PIN","error")}finally{d.disabled=!1}}),n.querySelector("#switch-push-device")?.addEventListener("click",()=>{ua(e)}),n.querySelectorAll("[data-push-del]").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-push-del");try{await oe(`/api/admin/push/subscriptions/${encodeURIComponent(i)}`),f("Removed push subscription","info"),await N(e),e.render()}catch(o){f(o?.message||"Failed removing subscription","error")}})}),n.querySelector("#btn-send-test-push")?.addEventListener("click",async(a)=>{let i=a.currentTarget;i.disabled=!0;try{let o=await E("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});f(`Test push dispatched (${o.sent??0} sent, ${o.failed??0} failed)`,"success")}catch(o){f(o?.message||"Failed sending test push","error")}finally{i.disabled=!1}}),()=>{}}var ma=15000,ga=1e4,m={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],featured:null,catalogItems:[],vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},ne=null,nn=0,Se=null;function Je(t){try{let e=new URL(t,window.location.origin),n=e.pathname.replace(/\/+$/,"")||"/",s=e.searchParams.get("id"),a="home";if(n.startsWith("/orders"))a="orders";else if(n.startsWith("/finance"))a="finance";else if(n.startsWith("/ledger")||n.startsWith("/inventory"))a="ledger";else if(n.startsWith("/store")||n.startsWith("/settings"))a="store";return{tab:a,orderId:s}}catch{return{tab:"home",orderId:null}}}function ya(t){if(typeof window>"u"||!window.history?.replaceState)return;let e=t==="home"?"/":`/${t}`;if(window.location.pathname!==e)window.history.replaceState(null,"",e)}async function ue({quiet:t=!1}={}){if(!m.authenticated)return;if(Se)return Se;return Se=(async()=>{try{let e=[K(B)];if(m.activeTab==="store"||m.activeTab==="home"||m.accounts.length===0)e.push(N(B));if(m.activeTab==="home"||m.activeTab==="finance")e.push(be(B));if(m.activeTab==="finance")e.push(Ee(B));if(m.activeTab==="ledger"||m.ledgerEntries.length===0)e.push(Ye(B));await Promise.allSettled(e),nn=Date.now();let n=typeof document<"u"?document.activeElement:null,s=n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"),a=typeof document<"u"&&document.getElementById("modal-root")?.classList.contains("is-open");if(m.authenticated&&!(t&&(s||a)))T()}catch(e){if(!t)f(e?.message||"Failed syncing data","error")}finally{Se=null}})(),Se}async function an(){A();try{await E("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}m.authenticated=!1,m.pinDigits="",m.pinError="",T(),f("Vault locked","info")}function sn(){if(!m.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${R.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${l(m.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${l(m.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}function ba(){let t=m.pinDigits.length,e=t>=4&&t<=8&&!m.pinSubmitting,n=Array.from({length:8},(s,a)=>{let i=a<t,o=a<4,r=i?"var(--accent)":o?"var(--border-strong)":"var(--border)",d=i?"var(--accent)":"transparent",c=a<Math.max(4,t)?13:9;return`<span style="width:${c}px;height:${c}px;border-radius:99px;border:2px solid ${r};background:${d};display:inline-block;transition:all 120ms ease;"></span>`}).join("");return`
      <div class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${sn()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:20px;">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${Pe(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${n}
            </div>

            ${m.pinError?`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${l(m.pinError)}</div>`:""}

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((s)=>{let a=s==="Back"?"⌫":s;return`<button type="button" data-pin-key="${s}" class="btn btn-secondary mono" style="min-height:48px;font-size:15px;" ${m.pinSubmitting?"disabled":""}>${a}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="min-height:44px;font-size:14px;" ${e?"":"disabled"}>
              ${m.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function va(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${Pe(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function tn(){if(m.pinSubmitting)return;if(!/^\d{4,8}$/.test(m.pinDigits)){m.pinError="PIN must be 4 to 8 digits",T();return}m.pinSubmitting=!0,m.pinError="",T();try{await E("/api/admin/auth/login",{pin:m.pinDigits},{skipAuthRedirect:!0}),m.authenticated=!0,m.pinDigits="",m.pinError="",m.pinSubmitting=!1,T(),await ue({quiet:!0}),T(),f("Zwush Vault unlocked","success")}catch(t){m.pinSubmitting=!1,m.pinDigits="",m.pinError=t?.message||"Invalid PIN",T()}}function ha(t){let e=$e(m.orders),n=m.accountsSummary?.totalTokens??0,s=re()==="light",a=[{key:"home",label:"Home",icon:R.home},{key:"orders",label:"Orders",icon:R.orders,badge:e},{key:"finance",label:"Finance",icon:R.finance},{key:"ledger",label:"Ledger",icon:R.ledger},{key:"store",label:"Store",icon:R.store}],i=m.activeTab==="home"?Kt(B):m.activeTab==="orders"?_t(B):m.activeTab==="finance"?Pt(B):m.activeTab==="ledger"?Rt(B):Jt(B);if(t.innerHTML=`
      <div class="vault-shell-bg">
        ${sn()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${Pe(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${w(n)} tok &middot; ${m.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${a.map((o)=>{let r=m.activeTab===o.key;return`
                        <button type="button" data-nav="${o.key}" class="btn btn-sm btn-pill ${r?"btn-primary":"btn-ghost"}">
                          ${o.icon}<span>${o.label}</span>
                          ${o.badge?`<span class="badge badge-danger" style="padding:1px 6px;">${o.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${s?R.moon:R.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${R.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${i}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${a.map((o)=>{let r=m.activeTab===o.key;return`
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
    `,m.activeTab==="home")ne=Wt(t,B);else if(m.activeTab==="orders")ne=Ft(t,B);else if(m.activeTab==="finance")ne=Ot(t,B);else if(m.activeTab==="ledger")ne=Ct(t,B);else if(m.activeTab==="store")ne=en(t,B)}function T(){let t=document.getElementById("app-root");if(!t)return;if(ne)ne(),ne=null;if(m.checkingAuth){t.innerHTML=va();return}if(!m.authenticated){t.innerHTML=ba();return}ha(t)}var B={state:m,render:T,lockVault:an,refreshDashboardData:ue};function Ie(t,e=null){if(m.activeTab=t,e)m.selectedOrderId=e;if(ya(t),T(),window.scrollTo({top:0,behavior:"smooth"}),m.authenticated)ue({quiet:!0})}function xa(){document.addEventListener("click",(t)=>{let e=t.target,n=e.closest("[data-pin-key]");if(n&&!m.authenticated){let a=n.getAttribute("data-pin-key");if(m.pinError="",a==="Clear")m.pinDigits="";else if(a==="Back")m.pinDigits=m.pinDigits.slice(0,-1);else if(/^\d$/.test(a)&&m.pinDigits.length<8)m.pinDigits+=a;T();return}if(e.closest("#btn-pin-submit")&&!m.authenticated){tn();return}if(e.closest("#btn-push-banner-close")){m.pushBanner=null,T();return}if(e.closest("#btn-push-banner-open")){let a=m.pushBanner;if(m.pushBanner=null,a?.url){let{tab:i,orderId:o}=Je(a.url);Ie(i,o||a.orderId||null)}else if(a?.orderId)Ie("orders",a.orderId);else Ie("orders");return}if(e.closest("#btn-theme-toggle")){xt(),T();return}if(e.closest("#btn-lock-session")){an();return}let s=e.closest("[data-nav]");if(s&&m.authenticated){let a=s.getAttribute("data-nav");if(a)Ie(a)}}),document.addEventListener("keydown",(t)=>{if(!m.checkingAuth&&!m.authenticated){if(/^\d$/.test(t.key)&&m.pinDigits.length<8)m.pinDigits+=t.key,m.pinError="",T();else if(t.key==="Backspace")m.pinDigits=m.pinDigits.slice(0,-1),T();else if(t.key==="Escape")m.pinDigits="",T();else if(t.key==="Enter"&&m.pinDigits.length>=4)tn()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&m.authenticated&&Date.now()-nn>ga)ue({quiet:!0})})}function wa(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(t)=>{if(t.data?.type==="ZWUSH_NAVIGATE"&&t.data.url){let{tab:e,orderId:n}=Je(t.data.url);Ie(e,n)}});if(typeof BroadcastChannel<"u")try{new BroadcastChannel("zwush-admin").addEventListener("message",(e)=>{if(e.data?.type==="ZWUSH_PUSH_EVENT")if(m.pushBanner={title:e.data.title||"Zwush Vault Notification",body:e.data.body||"",url:e.data.url||"/orders",orderId:e.data.orderId||null},m.authenticated)ue({quiet:!0});else T()})}catch{}}async function Ea(){ht();let t=Je(window.location.href);if(m.activeTab=t.tab,t.orderId)m.selectedOrderId=t.orderId;gt(()=>{if(A(),m.authenticated)m.authenticated=!1,m.pinDigits="",m.pinError="Session expired or locked. Enter PIN to continue.",T()}),xa(),wa(),T();try{let e=await C("/api/admin/auth/session",{skipAuthRedirect:!0});m.authenticated=Boolean(e?.authenticated)}catch{m.authenticated=!1}finally{m.checkingAuth=!1}if(T(),m.authenticated)await ue({quiet:!0}),T();setInterval(()=>{if(document.visibilityState==="visible"&&m.authenticated)ue({quiet:!0})},ma)}Ea();
