var on=null;function bn(i){on=typeof i==="function"?i:null}async function Z0(i,n={}){let{method:u="GET",headers:I={},body:s,skipAuthRedirect:y=!1,fetcher:f=globalThis.fetch}=n,d=new Headers(I);if(!d.has("Accept"))d.set("Accept","application/json");let p=s;if(s!==void 0&&s!==null&&typeof s==="object"&&!(s instanceof FormData)&&!(s instanceof ArrayBuffer)&&!ArrayBuffer.isView(s)&&!(s instanceof Blob)){if(!d.has("Content-Type"))d.set("Content-Type","application/json");p=JSON.stringify(s)}let r=await f(i,{method:u,headers:d,body:p,credentials:"same-origin"}),k=await r.json().catch(()=>null);if(r.status===401&&!y&&on)on(k);if(!r.ok){let O=k&&typeof k.message==="string"&&k.message||`Request failed (${r.status})`,x=new Error(O);throw x.status=r.status,x.code=k&&k.code||"HTTP_ERROR",x.data=k,x}return k??{}}function C(i,n={}){return Z0(i,{...n,method:"GET"})}function E(i,n,u={}){return Z0(i,{...u,method:"POST",body:n})}function M(i,n,u={}){return Z0(i,{...u,method:"PATCH",body:n})}function u0(i,n={}){return Z0(i,{...n,method:"DELETE"})}function c(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function A(i){let n=Math.round(Number(i)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function V(i){return Number(i||0).toLocaleString("id-ID")}function _(i){if(!i)return"-";let n=new Date(i);if(Number.isNaN(n.getTime()))return String(i);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function d0(i){if(!i)return"";let n=new Date(i);if(Number.isNaN(n.getTime()))return"";let u=(I)=>String(I).padStart(2,"0");return`${n.getFullYear()}-${u(n.getMonth()+1)}-${u(n.getDate())}T${u(n.getHours())}:${u(n.getMinutes())}`}function U0(i){if(!i)return"Never";let n=new Date(i).getTime();if(Number.isNaN(n))return String(i);let u=Math.max(0,Math.floor((Date.now()-n)/1000));if(u<60)return"just now";let I=Math.floor(u/60);if(I<60)return`${I}m ago`;let s=Math.floor(I/60);if(s<24)return`${s}h ago`;return`${Math.floor(s/24)}d ago`}var m={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>',menu:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>'};function L0(i=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${i}" height="${i}" style="width:${i}px;height:${i}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var su={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function t(i){let n=String(i||"").toUpperCase(),u=su[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${c(u.label)}</span>`}function H(i,n,u,I,s=null){let y=typeof i==="object"&&i!==null?i:{id:i,options:n||[],value:u,action:I,openSelectId:s},{id:f,options:d=[],value:p,action:o="",placeholder:r="Select...",openSelectId:k=null}=y,O=d.find((h)=>String(h.value)===String(p))||d[0]||null,x=k===f;return`
      <div class="zw-select" data-zw-select="${c(f)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${c(f)}" aria-haspopup="listbox" aria-expanded="${x?"true":"false"}">
          <span class="truncate" data-zw-label>${c(O?O.label:r)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${x?"is-open":""} zwush-popover">
          ${d.map((h)=>{let l=String(h.value)===String(p);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${l?"true":"false"}"
                      class="zw-option ${l?"is-selected":""}"
                      data-zw-action="${c(o)}"
                      data-zw-val="${c(h.value)}"
                    >
                      <span class="truncate">${c(h.label)}</span>
                      ${l?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function W(i,n,u=""){let I=typeof i==="object"&&i!==null?i:{id:i,checked:n,label:u},{id:s="",checked:y=!1,label:f="",action:d="",disabled:p=!1,extraAttr:o=""}=I,r=Boolean(y);return`
      <button
        type="button"
        ${s?`id="${c(s)}"`:""}
        role="switch"
        aria-checked="${r?"true":"false"}"
        aria-label="${c(f)}"
        class="zw-switch"
        ${d?`data-zw-switch="${c(d)}"`:""}
        ${p?"disabled":""}
        ${o}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function X(i,n,u){let I=Array.isArray(i)?{options:i,value:n,action:u}:i||{},{options:s=[],value:y,action:f="pill",size:d="sm",className:p=""}=I,o=d==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${c(p)}" role="group">
        ${s.map((r)=>{let k=String(r.value)===String(y);return`
                  <button
                    type="button"
                    aria-pressed="${k?"true":"false"}"
                    class="btn ${o} btn-pill ${k?"btn-primary":"btn-secondary"}"
                    data-pill-action="${c(f)}"
                    data-pill-val="${c(r.value)}"
                  >
                    ${c(r.label)}
                  </button>
                `}).join("")}
      </div>
    `}function D(i,n,u){if(!i)return;let I=`[data-pill-action="${n}"]`;i.querySelectorAll(I).forEach((s)=>{s.addEventListener("click",()=>{let y=s.getAttribute("data-pill-val");if(i.querySelectorAll(I).forEach((f)=>{let d=f===s;f.classList.toggle("btn-primary",d),f.classList.toggle("btn-secondary",!d),f.setAttribute("aria-pressed",d?"true":"false")}),typeof u==="function")u(y,s)})})}function U(i,n){if(!i)return()=>{};let u=(s=null)=>{i.querySelectorAll("[data-zw-select]").forEach((y)=>{if(s&&y.getAttribute("data-zw-select")===s)return;y.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),y.querySelector(".zw-popover")?.classList.remove("is-open")})},I=(s)=>{let y=s.target.closest("[data-zw-trigger]");if(y&&i.contains(y)){s.stopPropagation();let d=y.getAttribute("data-zw-trigger"),o=y.closest("[data-zw-select]")?.querySelector(".zw-popover"),r=!o?.classList.contains("is-open");u(r?d:null),y.setAttribute("aria-expanded",r?"true":"false"),o?.classList.toggle("is-open",r);return}let f=s.target.closest("[data-zw-action]");if(f&&i.contains(f)){let d=f.getAttribute("data-zw-action"),p=f.getAttribute("data-zw-val"),o=f.closest("[data-zw-select]");if(o){let r=o.querySelector("[data-zw-label]"),k=f.querySelector("span")?.textContent||p;if(r)r.textContent=k;o.querySelectorAll(".zw-option").forEach((O)=>{let x=O===f;O.classList.toggle("is-selected",x),O.setAttribute("aria-selected",x?"true":"false")}),o.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),o.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n(d,p,f);return}if(!s.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",I),()=>document.removeEventListener("click",I)}var w0=null;function K(){if(typeof document==="undefined")return;if(w0)w0(),w0=null;let i=document.getElementById("modal-root");if(i)i.classList.remove("is-open"),i.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function G(i,n){if(typeof document==="undefined")return;K();let u=document.getElementById("modal-root");if(!u)return;u.innerHTML=`<div class="modal-panel">${i}</div>`,u.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let I=u.querySelector(".modal-panel"),s=(d)=>{if(d.target===u)K()},y=(d)=>{if(d.key==="Escape")K()};u.addEventListener("click",s),document.addEventListener("keydown",y),u.querySelectorAll("[data-modal-close]").forEach((d)=>{d.addEventListener("click",()=>K())});let f=typeof n==="function"?n(I,K):null;w0=()=>{if(u.removeEventListener("click",s),document.removeEventListener("keydown",y),typeof f==="function")f()}}function L({title:i,message:n,confirmLabel:u="Confirm",confirmTone:I="btn-primary",noteLabel:s="",notePlaceholder:y="",noteRequired:f=!1,defaultNote:d="",showSilentToggle:p=!1,defaultSilent:o=!1,onConfirm:r}){let k=Boolean(o),O=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${c(i)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${c(n)}</p>`:""}
        ${s?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${c(s)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${c(d)}" placeholder="${c(y)}" ${f?"required":""} />
                   </label>`:""}
        ${p?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${W({id:"zw-confirm-silent",checked:k,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${c(I)}">${c(u)}</button>
        </div>
      </form>
    `;G(O,(x)=>{let h=x.querySelector("#zw-confirm-silent");if(h)h.addEventListener("click",()=>{k=!k,h.setAttribute("aria-checked",k?"true":"false")});let l=x.querySelector("#zw-confirm-form"),z=x.querySelector("#zw-confirm-submit");l?.addEventListener("submit",async(v)=>{v.preventDefault();let N=x.querySelector("#zw-confirm-note"),Y=N?N.value.trim():"";z.disabled=!0;try{await r({note:Y,silent:k}),K()}catch(Q){g(Q?.message||"Action failed","error"),z.disabled=!1}})})}function g(i,n="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let I=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",s=document.createElement("div");s.className="surface",s.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",s.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${I};flex-shrink:0;"></span><span>${c(i)}</span>`,u.appendChild(s),setTimeout(()=>{s.style.opacity="0",setTimeout(()=>s.remove(),200)},3200)}var yu={dark:"#111318",light:"#F5F6F8"};function O0(){if(typeof window==="undefined")return"dark";try{let i=window.localStorage?.getItem("zwush_admin_theme");if(i==="light"||i==="dark")return i}catch{}return"dark"}function tn(i){let n=i==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",n),u.style.colorScheme=n;let I=document.querySelector('meta[name="theme-color"]');if(I)I.setAttribute("content",yu[n])}return n}function cn(i){let n=tn(i);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function Rn(){return tn(O0())}function en(){let i=O0()==="light"?"dark":"light";return cn(i)}var dn=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var S=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),fu=Date.parse("2026-11-13T00:00:00+07:00"),ou=Date.parse("2026-12-12T00:00:00+07:00"),P=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),s0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),F0=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),an=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function R(i){if(i===null||i===void 0||i==="")return Number.NaN;if(i instanceof Date)return i.getTime();if(typeof i==="number"){if(!Number.isFinite(i))return Number.NaN;return i<100000000000?i*1000:i}let n=String(i).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let u=Number(n);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(n)}function p0(i){let n=new Date(i+25200000),u=n.getUTCFullYear(),I=String(n.getUTCMonth()+1).padStart(2,"0"),s=String(n.getUTCDate()).padStart(2,"0"),y=String(n.getUTCHours()).padStart(2,"0");return{year:u,month:I,day:s,hour:y,ym:`${u}-${I}`,ymd:`${u}-${I}-${s}`}}function B(i,n){if(!n||n<=0)return 0;return Math.round(i/n*1000)/10}function i0(i){if(!i||typeof i!=="object")return!0;let n=Number(i.tokenRateIdr)||0,u=Number(i.brlRateIdr)||0;if(n<=0)return!0;let I=Math.abs(n-1773.05)<0.05,s=u<=0||Math.abs(u-3120)<0.05;return I&&s}function On(i){if(!i||i0(i))return{...S,tryRateIdr:i?.tryRateIdr!==void 0&&i?.tryRateIdr!==null?Number(i.tryRateIdr):S.tryRateIdr};return{brlRateIdr:Number(i.brlRateIdr)||S.brlRateIdr,tryRateIdr:i.tryRateIdr!==void 0&&i.tryRateIdr!==null?Number(i.tryRateIdr):S.tryRateIdr,minecoinRateIdr:Number(i.minecoinRateIdr)||S.minecoinRateIdr,tokenRateIdr:Number(i.tokenRateIdr)||S.tokenRateIdr}}function v0(i=[],n=null){let u=On(n),I=Array.isArray(i)?i:[];if(I.length===0)return{...u,basis:"latest_default"};let s=I.map((k)=>({...k,_ts:R(k?.occurredAt)})).filter((k)=>Number.isFinite(k._ts)).sort((k,O)=>O._ts-k._ts),y=s.find((k)=>k.type==="FX_DEPOSIT"&&String(k.fxCurrency||"").toUpperCase()==="BRL"&&Number(k.fxIn)>0&&(Number(k.cashOut)>0||Number(k.capitalCostIdr)>0)),f=y?Math.round((Number(y.cashOut)||Number(y.capitalCostIdr))/Number(y.fxIn)*100)/100:u.brlRateIdr,d=s.find((k)=>k.type==="MINECOIN_BUY"&&Number(k.minecoinsIn)>0),p=u.minecoinRateIdr;if(d){let O=s.filter((l)=>l.type==="MINECOIN_BUY"&&Number(l.minecoinsIn)>0&&d._ts-l._ts<=86400000&&d._ts-l._ts>=0),x=0,h=0;for(let l of O){let v=String(l.fxCurrency||"").toUpperCase()==="BRL"&&Number(l.fxOut)>0?Number(l.fxOut)*f:Number(l.cashOut)>0?Number(l.cashOut):Number(l.capitalCostIdr)||0;if(v>0)x+=v,h+=Number(l.minecoinsIn)}if(h>0&&x>0)p=Math.round(x/h*100)/100}let o=s.find((k)=>k.type==="TOKEN_CONVERT"&&Number(k.tokensIn)>0&&Number(k.minecoinsOut)>0),r=o?Math.round(Number(o.minecoinsOut)*p/Number(o.tokensIn)*100)/100:Math.round(5990*p/50*100)/100;return{brlRateIdr:f,tryRateIdr:u.tryRateIdr,minecoinRateIdr:p,tokenRateIdr:r,basis:y||d||o?"latest_restock":"latest_default"}}function pn(i){if(!i)return P.ERA3;let n=String(i.id||"").trim();if(i.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(dn,n))return P.ERA1;let u=R(i.createdAt);if(!Number.isFinite(u))return P.ERA3;if(u<fu)return P.ERA1;if(u<ou)return P.ERA2;return P.ERA3}function I0(i,n=null){let u=pn(i),I=String(i?.id||"").trim(),s=Math.max(0,Number(i?.tokenCost)||0),y=Math.max(0,Math.round(Number(i?.totalNominal)||0)),f=0,d="era3_brazil",p="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(dn,I))f=dn[I],d="excel",p="Excel exact";else if(u.id==="ERA1")f=Math.round(s*1773.05),d="era1_turkey",p="Era 1 TRY rate";else if(u.id==="ERA2")f=Math.round(s*5950),d="era2_bundle",p="Rp 5.950/tok";else{let k=Number(n),O=Number.isFinite(k)&&k>0&&Math.abs(k-1773.05)>=0.05;f=Math.round(s*(O?k:4410.67)),d=O?"live_ledger":"era3_brazil",p=O?"Live ledger":"Rp 4.411/tok"}let o=y-f,r=B(o,y);return{era:u,tokens:s,revenueIdr:y,cogsIdr:f,profitIdr:o,marginPercent:r,source:d,sourceLabel:p}}function cu(i=[],n=null){let u={ERA1:{...P.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...P.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...P.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let p of Array.isArray(i)?i:[]){if(p?.status!=="SUCCESS")continue;let o=I0(p,n),r=u[o.era.id];if(!r)continue;r.salesCount+=1,r.tokensSold+=o.tokens,r.grossRevenue+=o.revenueIdr,r.capitalCost+=o.cogsIdr,r.grossProfit+=o.profitIdr}let I=[u.ERA1,u.ERA2,u.ERA3].map((p)=>({...p,marginPercent:B(p.grossProfit,p.grossRevenue)})),s=(p)=>{let o=p.reduce((r,k)=>({salesCount:r.salesCount+k.salesCount,tokensSold:r.tokensSold+k.tokensSold,grossRevenue:r.grossRevenue+k.grossRevenue,capitalCost:r.capitalCost+k.capitalCost,grossProfit:r.grossProfit+k.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...o,marginPercent:B(o.grossProfit,o.grossRevenue)}},y=s([I[2]]),f=s([I[0],I[1]]),d=s(I);return{eras:I,activeTotal:y,archiveTotal:f,allTime:d}}function du(i,n,u){let I=p0(u);if(n==="all")return i;if(n==="year")return i.filter((s)=>{let y=R(s.createdAt);return Number.isFinite(y)&&p0(y).year===I.year});if(n==="month")return i.filter((s)=>{let y=R(s.createdAt);return Number.isFinite(y)&&p0(y).ym===I.ym});if(n==="week"){let s=Date.parse(`${I.ymd}T00:00:00+07:00`)-518400000;return i.filter((y)=>{let f=R(y.createdAt);return Number.isFinite(f)&&f>=s})}if(n==="day")return i.filter((s)=>{let y=R(s.createdAt);return Number.isFinite(y)&&p0(y).ymd===I.ymd});return i}function Ou(i,n,u=!1){let I=p0(n),s=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(i==="day")return`Today (${I.ymd})`;if(i==="week")return"Last 7 Days";if(i==="month")return`Month (${I.ym})`;if(i==="year")return`Year (${I.year}) · ${s}`;return s}function D0(i,n=[],u=[]){let I=Array.isArray(i?.accountWallets)?i.accountWallets:[],s=I.length>0?I.filter((h)=>h.status!=="RETIRED"&&h.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((h)=>h.status!=="RETIRED"&&h.status!=="BANNED"),y=Array.isArray(u)&&u.length>0?v0(u,i?.weightedRates):On(i?.weightedRates),f=i?.assetValuation,d=f&&Number.isFinite(Number(f.brlCount))?Math.round(Number(f.brlCount)*100)/100:Math.round(s.reduce((h,l)=>h+(Number(l.brl)||0),0)*100)/100,p=f&&Number.isFinite(Number(f.minecoinsCount))?Math.round(Number(f.minecoinsCount)):Math.round(s.reduce((h,l)=>h+(Number(l.minecoins)||0),0)),o=f&&Number.isFinite(Number(f.tokensCount))?Math.round(Number(f.tokensCount)):Math.round(s.reduce((h,l)=>h+(Number(l.tokens??l.tokenBalance)||0),0)),r=Math.round(s.reduce((h,l)=>h+(Number(l.costumeTokens)||0),0)),k=Math.round(d*y.brlRateIdr),O=Math.round(p*y.minecoinRateIdr),x=Math.round(o*y.tokenRateIdr);return{activeAccountsCount:s.length,totalBrl:d,brlIdr:k,totalMinecoins:p,minecoinsIdr:O,totalTokens:o,tokensIdr:x,totalCostumeTokens:r,totalValueIdr:k+O+x,rates:y}}function ni(i=[]){let n=(Array.isArray(i)?i:[]).filter((y)=>y?.status==="SUCCESS"&&pn(y).id==="ERA2").sort((y,f)=>(R(f.createdAt)||0)-(R(y.createdAt)||0)),u=n.reduce((y,f)=>y+Math.max(0,Number(f.tokenCost)||0),0),I=Math.ceil(u/20),s=n.map((y)=>{let f=Math.max(0,Number(y.tokenCost)||0),d=Math.round(f*5950);return{id:`win-${y.id}`,occurredAt:y.createdAt,type:"HIVE_SALE",description:`${y.itemName||"Hive Gift"} (${f} tok · COGS Rp ${d.toLocaleString("id-ID")})`,orderId:y.id,recipient:y.gamertag||null,accountName:y.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(y.totalNominal)||0)),cashOut:d,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:f}});if(I>0)s.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${I} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${I} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:I*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:I*2740,minecoinsOut:I*2635,tokensIn:I*20,tokensOut:0});return s}function ii(i,n=[],u="all",I={}){let s=typeof I==="number"?{nowMs:I,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:I?.nowMs??Date.now(),brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:Array.isArray(I?.ledgerEntries)?I.ledgerEntries:[]},{nowMs:y,brazilEraOnly:f,ledgerEntries:d}=s,p=(Array.isArray(n)?n:[]).filter((T)=>T?.status==="SUCCESS");if(p.length===0)return i;let o=i&&typeof i==="object"?i:{},r=d.length>0?v0(d,o.weightedRates):On(o.weightedRates),k=d.length>0||!i0(o.weightedRates)?r.tokenRateIdr:null,O=cu(p,k),x=Array.isArray(o.categories)?o.categories.find((T)=>T.code==="HIVE"):null,h=Number(x?.salesCount)||0;if(!f&&h>p.length&&Number(o.performance?.capitalCost)>0)return{...o,weightedRates:r,eraBreakdown:O,brazilEraOnly:f,eraReconciled:!0};let z=f?p.filter((T)=>pn(T).id==="ERA3"):p,v=du(z,u,y),N=0,Y=0,Q=0,w=new Map;for(let T of v){let F=I0(T,k);N+=F.revenueIdr,Y+=F.cogsIdr,Q+=1;let o0=R(T.createdAt);if(!Number.isFinite(o0))continue;let c0=p0(o0),n0=u==="day"?`${c0.hour}:00`:u==="week"||u==="month"?c0.ymd.slice(5):c0.ym,G0=w.get(n0)||{label:n0,revenue:0,netProfit:0,sales:0};G0.revenue+=F.revenueIdr,G0.netProfit+=F.profitIdr,G0.sales+=1,w.set(n0,G0)}let g0=(Array.isArray(o.categories)?o.categories:[]).find((T)=>T.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},nn=Number(g0.grossRevenue)||0,_n=Number(g0.capitalCost)||0,Wn=Number(g0.salesCount)||0,un=Number(o.performance?.opCost??o.opExpenses?.totalIdr)||0,In=u==="all",Q0=N+(In?nn:0),Jn=Y+(In?_n:0),sn=Q+(In?Wn:0),Qn=Q0-Jn,Xn=Qn-un,ei=sn>0?Math.round(Q0/sn):0,Gn=new Map;for(let T of Array.isArray(o.monthlyMatrix)?o.monthlyMatrix:[])if(T?.month)Gn.set(T.month,Number(T.opCost)||0);let yn=new Map;for(let T of z){let F=R(T.createdAt);if(!Number.isFinite(F))continue;let o0=p0(F).ym,c0=I0(T,k),n0=yn.get(o0)||{month:o0,grossRevenue:0,capitalCost:0,opCost:Gn.get(o0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};n0.grossRevenue+=c0.revenueIdr,n0.capitalCost+=c0.cogsIdr,n0.grossProfit+=c0.profitIdr,n0.sales+=1,yn.set(o0,n0)}let ai=Array.from(yn.values()).sort((T,F)=>F.month.localeCompare(T.month)).map((T)=>{let F=T.grossProfit-T.opCost;return{...T,netProfit:F,marginPercent:B(F,T.grossRevenue)}}),Zn=Array.from(w.values()).sort((T,F)=>T.label.localeCompare(F.label)),C0=f?O.activeTotal:O.allTime,X0=C0.grossRevenue,wn=C0.capitalCost,Un=C0.grossProfit,z0=X0+nn,nu=wn+_n,Ln=C0.salesCount+Wn,Fn=z0-nu,iu=Number(o.opExpenses?.totalIdr??un)||0,uu=Fn-iu,Iu=[{code:"HIVE",label:"Hive Gifting",salesCount:C0.salesCount,grossRevenue:X0,capitalCost:wn,grossProfit:Un,marginPercent:B(Un,X0),revenueSharePercent:B(X0,z0)},{...g0,revenueSharePercent:B(nn,z0)}],b=o.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},Dn=b.tokensIdr>0&&!i0(o.weightedRates)?b.tokensIdr:Math.round((Number(b.tokensCount)||0)*r.tokenRateIdr),Pn=b.minecoinsIdr>0&&!i0(o.weightedRates)?b.minecoinsIdr:Math.round((Number(b.minecoinsCount)||0)*r.minecoinRateIdr),Mn=b.brlIdr>0&&!i0(o.weightedRates)?b.brlIdr:Math.round((Number(b.brlCount)||0)*r.brlRateIdr),Bn={...b,tokensIdr:Dn,minecoinsIdr:Pn,brlIdr:Mn,totalIdr:Dn+Pn+Mn},Sn=Number(o.bankBalance)||0,fn=Sn+Bn.totalIdr;return{...o,weightedRates:r,assetValuation:Bn,netWorth:fn,performance:{range:u,label:Ou(u,y,f),grossRevenue:Q0,capitalCost:Jn,opCost:un,grossProfit:Qn,netProfit:Xn,marginPercent:B(Xn,Q0),salesCount:sn,aov:ei},chartBuckets:Zn.length>0?Zn:o.chartBuckets||[],monthlyMatrix:ai,categories:Iu,ratios:{...o.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:Ln>0?Math.round(z0/Ln):0,grossMargin:B(Fn,z0),netMargin:B(uu,z0),cashLiquidityRatio:fn>0?B(Sn,fn):o.ratios?.cashLiquidityRatio||0},eraBreakdown:O,brazilEraOnly:f,eraReconciled:!0}}var hn=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var $n=new Set(["HIVE_SALE","REFUND_REVERSAL"]),si=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],rn=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],yi=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],pu={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},h0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],gn=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function hu(i={},n={},u=""){let I=[],s=String(u||"").trim();for(let y of gn){let f=n[y.key];if(f===""||f===null||f===void 0)continue;let d=Math.round(Number(i?.[y.key])||0),p=Math.max(0,Math.round(Number(f)||0)),o=p-d;if(o===0)continue;I.push({type:"BANK_ADJUSTMENT",description:s?`${s} (${y.label})`:`Balance Sync: ${y.label} -> ${A(p)}`,accountName:null,paymentChannel:y.key,cashIn:o>0?o:0,cashOut:o<0?Math.abs(o):0})}return I}function xu(i,n="QRIS",u="BANK",I=""){let s=Math.round(Number(i)||0);if(s<=0)throw new Error("Transfer amount must be greater than Rp 0");let y=String(n||"QRIS").toUpperCase(),f=String(u||"BANK").toUpperCase();if(y===f)throw new Error("Source and destination channels must be different");let d=(o)=>gn.find((r)=>r.key===o)?.label||o,p=String(I||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${p} Out (${d(y)} -> ${d(f)})`,accountName:null,paymentChannel:y,cashIn:0,cashOut:s},{type:"BANK_ADJUSTMENT",description:`${p} In (${d(y)} -> ${d(f)})`,accountName:null,paymentChannel:f,cashIn:s,cashOut:0}]}var ku=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],ru=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],lu={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function q(i){let n=Math.round(Number(i)||0);return n>0?n:0}function M0(i){let n=Number(i)||0;return n>0?Math.round(n*100)/100:0}function xn(i,n){if(!i)return"-";return`${i>0?"+":"-"}${n(Math.abs(i))}`}function V0(i){if(!i)return"COIN_SALE";if(si.some((n)=>n.id===i))return i;return pu[String(i).toLowerCase()]||"COIN_SALE"}function ln(i){let n=V0(i);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function ui(i,n){let u=V0(i);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function B0(i=[],n=[],u="filter"){let I=new Map;for(let f of[...i,...n]){let d=String(f?.gamertag||"").trim();if(!d||I.has(d.toLowerCase()))continue;I.set(d.toLowerCase(),{gamertag:d,status:String(f?.status||"ACTIVE").toUpperCase()})}let s=Array.from(I.values()).sort((f,d)=>{let p=f.status==="RETIRED"||f.status==="BANNED"?1:0,o=d.status==="RETIRED"||d.status==="BANNED"?1:0;if(p!==o)return p-o;return f.gamertag.localeCompare(d.gamertag)}),y=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let f of s){let d=f.status==="RETIRED"||f.status==="BANNED";y.push({value:f.gamertag,label:u==="filter"?`Account: ${f.gamertag}${d?` (${f.status})`:""}`:`${f.gamertag}${d?` (${f.status})`:""}`})}return y}function fi(i){let n=String(i||"").trim();if(!n)return;let u=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))u=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))u=n.replace(/\s+/,"T");let I=new Date(u);if(Number.isNaN(I.getTime()))throw new Error("Invalid date/time selected");return I.toISOString()}function zn(i){let n=String(i||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function $u(i,n={}){let u=V0(i),I=fi(n.backdate),s=zn(n.accountName),y=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,f=I?{occurredAt:I}:{};switch(u){case"COIN_SALE":{let d=String(n.itemName||"").trim()||"Minecoins",p=String(n.buyer||"").trim()||null,o=String(n.recipient||"").trim()||p,r=q(n.cashIn),k=q(n.cashOut),O=q(n.minecoinsIn),x=q(n.minecoinsOut),h=q(n.capitalCostIdr),l=String(n.description||"").trim()||`${d}${p?` -> ${p}`:""}`;return{...f,type:"COIN_SALE",description:l,buyer:p,recipient:o,itemName:d,accountName:s,paymentChannel:y||"QRIS",cashIn:r,cashOut:k,minecoinsIn:O,minecoinsOut:x,...k===0&&h>0?{capitalCostIdr:h}:{}}}case"FX_DEPOSIT":{let d=M0(n.fxIn),p=q(n.cashOut),o=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${d})`;return{...f,type:"FX_DEPOSIT",description:o,accountName:s,paymentChannel:y||"BANK",fxCurrency:"BRL",fxIn:d,cashOut:p}}case"MINECOIN_BUY":{let d=q(n.minecoinsIn),p=M0(n.fxOut),o=q(n.cashOut),r=String(n.description||"").trim()||`Buy ${V(d)} Minecoins`;return{...f,type:"MINECOIN_BUY",description:r,accountName:s,minecoinsIn:d,cashOut:o,fxCurrency:p>0?"BRL":null,fxOut:p}}case"TOKEN_CONVERT":{let d=q(n.tokensIn),p=q(n.minecoinsOut),o=String(n.description||"").trim()||`${d} gift tokens`;return{...f,type:"TOKEN_CONVERT",description:o,accountName:s,tokensIn:d,minecoinsOut:p}}case"GIVEAWAY":{let d=q(n.tokensOut),p=q(n.cashOut),o=q(n.capitalCostIdr),r=String(n.recipient||"").trim()||null,k=String(n.description||"").trim()||"Giveaway / Promo";return{...f,type:"GIVEAWAY",description:k,accountName:s,recipient:r,tokensOut:d,cashOut:p,...o>0?{capitalCostIdr:o}:{}}}case"OP_COST":{let d=q(n.cashOut),p=q(n.minecoinsOut),o=String(n.description||"").trim()||"OP Cost";return{...f,type:"OP_COST",description:o,accountName:s,paymentChannel:y,cashOut:d,minecoinsOut:p}}case"PRIVE":{let d=q(n.cashOut),p=String(n.description||"").trim()||"Prive Withdrawal";return{...f,type:"PRIVE",description:p,accountName:s,paymentChannel:y||"BANK",cashOut:d}}case"BANK_ADJUST":{let d=n.adjustKind||"CASHBACK_INTEREST",p=q(n.amount),o=d==="BANK_OUT",r=d==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":d==="BANK_IN"||d==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",k=r==="CAPITAL_INJECTION"?"Capital Injection":r==="BANK_ADJUSTMENT"?o?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...f,type:r,description:String(n.description||"").trim()||k,accountName:s,paymentChannel:y||"BANK",cashIn:o?0:p,cashOut:o?p:0}}case"TOKEN_WRITE_OFF":{let d=q(n.tokensOut),p=q(n.capitalCostIdr),o=String(n.description||"").trim()||"Token Write-Off";return{...f,type:"TOKEN_WRITE_OFF",description:o,accountName:s,tokensOut:d,...p>0?{capitalCostIdr:p}:{}}}}}function kn(i,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${i.map((u)=>`<button type="button" data-${n}="${c(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${c(u.label)}</button>`).join("")}
      </div>
    `}function gu(i){let n=V0(i.mode),u=B0(i.accounts||[],i.wallets||[],"picker"),I=i.accountName||u.find((d)=>d.value!=="__NONE__")?.value||"__NONE__",s=i.paymentChannel||ln(n),y=Number(i.rates?.tokenRateIdr)||S.tokenRateIdr,f="";if(n==="COIN_SALE")f=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${kn(rn,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${c(i.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${c(i.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${c(i.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(i.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${c(i.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${c(i.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${c(i.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${H({id:"ql-channel",options:h0,value:s,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${H({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="FX_DEPOSIT")f=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${c(i.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(i.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${c(i.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${H({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${H({id:"ql-channel",options:h0,value:s,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(n==="MINECOIN_BUY")f=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${kn(rn,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${c(i.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(i.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${c(i.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${c(i.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${H({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
          </div>
        `;else if(n==="TOKEN_CONVERT")f=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${kn(yi,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${c(i.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${c(i.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${c(i.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${H({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
          </div>
        `;else if(n==="GIVEAWAY")f=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${c(i.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${c(i.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${c(i.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(i.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${H({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${c(V(Math.round(y)))} / tok).
          </div>
        `;else if(n==="OP_COST")f=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${c(i.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${c(i.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${c(i.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${H({id:"ql-channel",options:h0,value:s,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${H({id:"ql-account",options:u,value:i.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="PRIVE")f=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${c(i.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${c(i.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${H({id:"ql-channel",options:h0,value:s,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let d=i.adjustKind||"CASHBACK_INTEREST";f=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${X({options:ku,value:d,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${c(i.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${c(i.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${H({id:"ql-channel",options:h0,value:s,action:"ql-set-channel"})}
          </div>
        `}else if(n==="TOKEN_WRITE_OFF")f=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${c(i.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${c(i.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${H({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${c(i.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${si.map((d)=>`<button type="button" data-ql-mode="${c(d.id)}" class="btn btn-sm btn-pill ${n===d.id?"btn-primary":"btn-secondary"}">${c(d.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${f}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${c(i.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function zu(i,n,u){let I=(s,y)=>{let f=i.querySelector(s);if(f)f.value=String(y)};if(n==="COIN_SALE")if(I("#ql-item",u.itemName),I("#ql-cash-out",u.idrCost),u.fxOut>0)I("#ql-mc-in",0),I("#ql-mc-out",u.minecoins);else I("#ql-mc-in",u.minecoins),I("#ql-mc-out",u.minecoins),I("#ql-cap-cost","");else if(n==="MINECOIN_BUY")I("#ql-mc-in",u.minecoins),I("#ql-cash-out",u.idrCost),I("#ql-fx-out",u.fxOut),I("#ql-desc",u.fxOut>0?`Buy ${V(u.minecoins)} Minecoins (BRL)`:`Buy ${V(u.minecoins)} Minecoins`)}function vu(i,n){let u=(I,s)=>{let y=i.querySelector(I);if(y)y.value=String(s)};u("#ql-tok-in",n.tokens),u("#ql-mc-out",n.minecoinsOut),u("#ql-desc",n.description)}function K0(i,n="COIN_SALE"){let{state:u}=i,I=V0(n),y=B0(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((p)=>p.value!=="__NONE__")?.value||"__NONE__",f={mode:I,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:ui(I,y),paymentChannel:ln(I),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},d=()=>{let p=gu(f);G(p,(o)=>{let r=U(o,(x,h)=>{if(x==="ql-set-account")f.accountName=h;if(x==="ql-set-channel")f.paymentChannel=h});D(o,"ql-adjust-kind",(x)=>{f.adjustKind=x;let h=o.querySelector("#ql-desc");if(h){let l={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};h.value=l[x]||h.value}}),o.querySelector("#ql-set-now")?.addEventListener("click",()=>{let x=d0(new Date().toISOString()),h=o.querySelector("#ql-backdate");if(h)h.value=x;f.backdate=x}),o.querySelectorAll("[data-ql-mode]").forEach((x)=>{x.addEventListener("click",()=>{f.mode=V0(x.getAttribute("data-ql-mode")),f.backdate=o.querySelector("#ql-backdate")?.value||"",f.paymentChannel=ln(f.mode),f.accountName=ui(f.mode,y),d()})}),o.querySelectorAll("[data-mc-preset]").forEach((x)=>{x.addEventListener("click",()=>{let h=rn.find((l)=>l.id===x.getAttribute("data-mc-preset"));if(!h)return;if(zu(o,f.mode,h),f.mode==="COIN_SALE"&&h.fxOut>0){let l=Number(f.rates?.minecoinRateIdr)||S.minecoinRateIdr,z=o.querySelector("#ql-cap-cost");if(z)z.value=String(Math.round(h.minecoins*l))}g(`Applied ${h.label}`,"info")})}),o.querySelectorAll("[data-tok-preset]").forEach((x)=>{x.addEventListener("click",()=>{let h=yi.find((l)=>l.id===x.getAttribute("data-tok-preset"));if(!h)return;vu(o,h),g(`Applied ${h.label}`,"info")})});let k=o.querySelector("#ql-form"),O=o.querySelector("#ql-submit");return k?.addEventListener("submit",async(x)=>{x.preventDefault();let h=(z)=>o.querySelector(z)?.value??"",l;try{l=$u(f.mode,{accountName:f.accountName,paymentChannel:f.paymentChannel,adjustKind:f.adjustKind,backdate:h("#ql-backdate"),buyer:h("#ql-buyer"),itemName:h("#ql-item"),description:h("#ql-desc"),recipient:h("#ql-recipient"),cashIn:h("#ql-cash-in"),cashOut:h("#ql-cash-out"),fxIn:h("#ql-fx-in"),fxOut:h("#ql-fx-out"),minecoinsIn:h("#ql-mc-in"),minecoinsOut:h("#ql-mc-out"),tokensIn:h("#ql-tok-in"),tokensOut:h("#ql-tok-out"),capitalCostIdr:h("#ql-cap-cost"),amount:h("#ql-amount")})}catch(z){g(z?.message||"Invalid input","error");return}if(l.type==="GIVEAWAY"&&l.tokensOut<=0&&l.cashOut<=0){g("Enter tokens out or cash out for giveaway","error");return}if(l.type==="OP_COST"&&l.cashOut<=0&&l.minecoinsOut<=0){g("Enter cash out or minecoins out for OP cost","error");return}O.disabled=!0;try{let z=await E("/api/admin/ledger",l);K();let v=z?.entry?.orderId||z?.entry?.type||"Entry";if(g(`Saved ${v}`,"success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0})}catch(z){g(z?.message||"Failed saving ledger entry","error"),O.disabled=!1}}),r})};d()}var Vu=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Au=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],Nu=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function P0(i){let n=String(i??"").trim();if(!n||n==="__NONE__")return null;return n}function Eu(i={}){let n=String(i.description??"").trim();if(!n)throw new Error("Description is required");let u=fi(i.occurredAt),I=String(i.type??"").trim().toUpperCase(),s=String(i.paymentChannel??"").trim().toUpperCase(),y=String(i.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...I?{type:I}:{},description:n,orderId:P0(i.orderId),accountName:zn(i.accountName),paymentChannel:!s||s==="__NONE__"?null:s,cashIn:q(i.cashIn),cashOut:q(i.cashOut),fxCurrency:!y||y==="__NONE__"?null:y,fxIn:M0(i.fxIn),fxOut:M0(i.fxOut),minecoinsIn:q(i.minecoinsIn),minecoinsOut:q(i.minecoinsOut),tokensIn:q(i.tokensIn),tokensOut:q(i.tokensOut),capitalCostIdr:q(i.capitalCostIdr),buyer:P0(i.buyer),recipient:P0(i.recipient),itemName:P0(i.itemName)}}function Hu(i={}){let n=B0(i.accounts||[],i.wallets||[],"picker"),u=zn(i.accountName);if(u&&!n.some((p)=>p.value===u))n.push({value:u,label:u});let I=u||"__NONE__",s=i.paymentChannel?String(i.paymentChannel).toUpperCase():"__NONE__",y=i.fxCurrency?String(i.fxCurrency).toUpperCase():"__NONE__",f=i.occurredAtLocal!==void 0?i.occurredAtLocal:d0(i.occurredAt),d=$n.has(i.type)&&Boolean(i.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${c(i.orderId||i.id||"")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${d?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`:""}

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${H({id:"el-type",options:Vu,value:i.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${c(f)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${c(i.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${c(i.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${c(i.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${H({id:"el-fx-currency",options:Nu,value:y,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${c(i.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${c(i.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${c(i.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${c(i.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${c(i.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${c(i.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${c(i.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${H({id:"el-account",options:n,value:I,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${H({id:"el-channel",options:Au,value:s,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${c(i.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${c(i.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${c(i.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${c(i.recipient??"")}" />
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
    `}function oi(i,n,u){let I=$n.has(n.type)&&Boolean(n.orderId);L({title:I?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:I?`Removes "${n.description}" (${_(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${_(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await u0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),g("Ledger entry deleted","info"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function mu(i,n,{onDeletedOrSaved:u}={}){if(!n)return;let{state:I}=i,s={...n,accounts:I.accounts||[],wallets:I.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:d0(n.occurredAt)},y=Hu(s);G(y,(f)=>{let d=U(f,(r,k)=>{if(r==="el-set-type")s.type=k;if(r==="el-set-account")s.accountName=k;if(r==="el-set-channel")s.paymentChannel=k;if(r==="el-set-fx-currency")s.fxCurrency=k});f.querySelector("#el-set-now")?.addEventListener("click",()=>{let r=d0(new Date().toISOString()),k=f.querySelector("#el-occurred-at");if(k)k.value=r;s.occurredAtLocal=r}),f.querySelector("#el-delete")?.addEventListener("click",()=>{K(),oi(i,n,u)});let p=f.querySelector("#el-form"),o=f.querySelector("#el-submit");return p?.addEventListener("submit",async(r)=>{r.preventDefault();let k=(x)=>f.querySelector(x)?.value??"",O;try{O=Eu({occurredAt:k("#el-occurred-at"),type:s.type,description:k("#el-desc"),orderId:k("#el-order-id"),accountName:s.accountName,paymentChannel:s.paymentChannel,cashIn:k("#el-cash-in"),cashOut:k("#el-cash-out"),fxCurrency:s.fxCurrency,fxIn:k("#el-fx-in"),fxOut:k("#el-fx-out"),minecoinsIn:k("#el-mc-in"),minecoinsOut:k("#el-mc-out"),tokensIn:k("#el-tok-in"),tokensOut:k("#el-tok-out"),capitalCostIdr:k("#el-cap-cost"),buyer:k("#el-buyer"),recipient:k("#el-recipient"),itemName:k("#el-item")})}catch(x){g(x?.message||"Invalid input","error");return}if(o)o.disabled=!0;try{if(await M(`/api/admin/ledger/${encodeURIComponent(n.id)}`,O),K(),g("Ledger entry updated","success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(x){if(g(x?.message||"Failed updating ledger entry","error"),o)o.disabled=!1}}),d})}function Yu({tab:i="sync",channels:n={},fromChannel:u="QRIS",toChannel:I="BANK"}={}){let s={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},y=s.BANK+s.QRIS,f=i==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${H({id:"bs-from",options:h0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${H({id:"bs-to",options:h0,value:I,action:"bs-set-to"})}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${s[u]>0?s[u]:""}" placeholder="e.g. 250000" required />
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
                  ${gn.map((d)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${c(d.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${A(s[d.key])} &middot; ${c(d.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${c(d.key)}"
                            data-bs-channel="${c(d.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${s[d.key]}"
                            aria-label="${c(d.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${A(y)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${A(y)}</strong></span>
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
          <button type="button" data-bs-tab="sync" class="btn btn-sm btn-pill ${i==="sync"?"btn-primary":"btn-secondary"}">Sync Real Balances</button>
          <button type="button" data-bs-tab="transfer" class="btn btn-sm btn-pill ${i==="transfer"?"btn-primary":"btn-secondary"}">Settle GoPay &rarr; m-Banking</button>
        </div>
        ${f}
      </div>
    `}function vn(i,n="sync"){let u=i.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},I={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},s=()=>{let y=Yu({tab:I.tab,channels:u,fromChannel:I.fromChannel,toChannel:I.toChannel});G(y,(f)=>{let d=U(f,(k,O)=>{if(k==="bs-set-from")I.fromChannel=O;if(k==="bs-set-to")I.toChannel=O});f.querySelectorAll("[data-bs-tab]").forEach((k)=>{k.addEventListener("click",()=>{I.tab=k.getAttribute("data-bs-tab")||"sync",s()})}),f.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{K(),K0(i,"BANK_ADJUST")});let p=()=>{let k=0;f.querySelectorAll("[data-bs-channel]").forEach((x)=>{k+=Math.max(0,Math.round(Number(x.value)||0))});let O=f.querySelector("#bs-new-total");if(O)O.textContent=A(k)};return f.querySelectorAll("[data-bs-channel]").forEach((k)=>{k.addEventListener("input",p)}),f.querySelector("#bs-sync-form")?.addEventListener("submit",async(k)=>{k.preventDefault();let O={};f.querySelectorAll("[data-bs-channel]").forEach((z)=>{O[z.getAttribute("data-bs-channel")]=z.value});let x=f.querySelector("#bs-sync-note")?.value||"",h=hu(u,O,x);if(h.length===0){g("All balances already match","info"),K();return}let l=f.querySelector("#bs-sync-submit");if(l)l.disabled=!0;try{for(let z of h)await E("/api/admin/ledger",z);if(K(),g(`Synced ${h.length} channel balance(s)`,"success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0})}catch(z){if(g(z?.message||"Failed syncing balances","error"),l)l.disabled=!1}}),f.querySelector("#bs-transfer-form")?.addEventListener("submit",async(k)=>{k.preventDefault();let O=f.querySelector("#bs-transfer-amount")?.value,x=f.querySelector("#bs-transfer-note")?.value||"",h;try{h=xu(O,I.fromChannel,I.toChannel,x)}catch(z){g(z?.message||"Invalid transfer input","error");return}let l=f.querySelector("#bs-transfer-submit");if(l)l.disabled=!0;try{for(let z of h)await E("/api/admin/ledger",z);if(K(),g(`Recorded ${A(Number(O))} transfer`,"success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0})}catch(z){if(g(z?.message||"Failed recording transfer","error"),l)l.disabled=!1}}),d})};s()}async function A0(i,n={}){let{state:u}=i,I=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")I.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")I.set("type",u.ledgerTypeFilter);if(I.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())I.set("search",u.ledgerSearch.trim());I.set("page",String(u.ledgerPage||1)),I.set("limit","25");let s=await C(`/api/admin/ledger?${I.toString()}`,n);if(u.ledgerEntries=Array.isArray(s.entries)?s.entries:[],u.ledgerPagination=s.pagination||{page:1,limit:25,total:0,totalPages:1},s.rates)u.ledgerRates=s.rates;return s}function Cu(i,{readOnly:n=!1}={}){if(!i||i.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return i.map((u)=>{let I=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),s=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,y=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),f=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),d=u.fxCurrency==="TRY"&&s!==0,p=u.fxCurrency==="BRL"&&s!==0,o=lu[u.type]||{label:u.type,cls:"badge-muted"},r=!n&&$n.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${o.cls}">${c(o.label)}</span>
                    ${r?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${c(u.orderId)}</strong>`:""}
                    ${d?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${p?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${c(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${c(_(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${c(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${I>0?"var(--success)":I<0?"var(--danger)":"var(--text-muted)"};">
                  ${c(xn(I,A))}
                </td>
                <td class="num-right mono" style="color:${p?"var(--success)":"var(--text-muted)"};">
                  ${s===0?"-":`${s>0?"+":"-"}${c(V(Math.abs(s)))} ${c(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${y>0?"var(--accent-text)":y<0?"var(--warning)":"var(--text-muted)"};">
                  ${c(xn(y,V))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${f>0?"var(--success)":f<0?"var(--danger)":"var(--text-muted)"};">
                  ${c(xn(f,V))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${c(u.accountName||"-")}</div>
                  ${u.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${c(u.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${n?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${c(u.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${c(u.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function Ii(i,n){let u=(n.ledgerSearch||"").trim().toLowerCase(),I=n.ledgerTypeFilter||"ALL",s=I==="ALL"?null:new Set(I.split(",")),y=i.filter((k)=>{if(s&&!s.has(k.type))return!1;if(u){if(![k.description,k.orderId,k.accountName,k.recipient,k.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),f=25,d=y.length,p=Math.max(1,Math.ceil(d/25)),o=Math.min(p,Math.max(1,Number(n.ledgerPage)||1)),r=(o-1)*25;return{entries:y.slice(r,r+25),pagination:{page:o,limit:25,total:d,totalPages:p}}}function Vn(i){let{state:n}=i,u=B0(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),I=n.ledgerRates||n.financeSummary?.weightedRates,s=n.ledgerEntries||[],y=v0(s,I),f=D0(n.financeSummary,n.accounts,s),d=n.ledgerMethodTab||"BRAZIL",p=ni(n.orders||[]),o=[{value:"BRAZIL",label:`Brazil Method (Live · ${V(n.ledgerPagination?.total??s.length)})`},{value:"WINDOWS",label:`Windows Bundle (${V(p.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${V(hn.length)})`}],r=s,k=n.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},O=d==="WINDOWS"||d==="TURKEY";if(d==="WINDOWS"){let x=Ii(p,n);r=x.entries,k=x.pagination}else if(d==="TURKEY"){let x=Ii(hn,n);r=x.entries,k=x.pagination}return`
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
              ${m.refresh}<span>${n.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${m.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${V(f.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${A(f.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${c(Number(f.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${A(f.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${V(f.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${A(f.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${V(f.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${A(f.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${V(f.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${y?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${A(y.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${c(Number(y.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${c(Number(y.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${X({options:o,value:d,action:"ledger-method-tab"})}
          </div>

          ${d==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:d==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${H({id:"ledger-account",options:u,value:n.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${W({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${X({options:ru,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${c(n.ledgerSearch||"")}"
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
                ${Cu(r,{readOnly:O})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${k.page} of ${k.totalPages} &middot; ${V(k.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${k.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${k.page>=k.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function An(i,n){let u=i.querySelector("#ledger-view-root");if(!u)return()=>{};let I=null,s=async()=>{let d=typeof document!=="undefined"?document.activeElement:null,p=d?.id==="ledger-search-input",o=p?d.selectionStart:null,r=p?d.selectionEnd:null;n.state.ledgerLoading=!0;try{await A0(n)}catch(k){g(k?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),p){let k=i.querySelector("#ledger-search-input");if(k){if(k.focus(),o!==null&&r!==null)k.setSelectionRange(o,r)}}}},y=U(u,(d,p)=>{if(d==="set-ledger-account")n.state.ledgerAccountFilter=p,n.state.ledgerPage=1,s()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{K0(n,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{vn(n,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{L({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let d of an)await E("/api/admin/ledger",d);if(g("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await s()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{s()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,s()}),D(u,"ledger-method-tab",(d)=>{n.state.ledgerMethodTab=d||"BRAZIL",n.state.ledgerPage=1,n.render()}),D(u,"ledger-type",(d)=>{if(n.state.ledgerTypeFilter=d,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")s();else n.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(d)=>{if(n.state.ledgerSearch=d.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let p=d.target.selectionStart,o=d.target.selectionEnd;n.render();let r=i.querySelector("#ledger-search-input");if(r){if(r.focus(),p!==null&&o!==null)r.setSelectionRange(p,o)}return}clearTimeout(I),I=setTimeout(()=>{s()},280)}),u.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((n.state.ledgerPage||1)>1)if(n.state.ledgerPage-=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")s();else n.render()}),u.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let p=n.state.ledgerPagination?.totalPages||1;if((n.state.ledgerPage||1)<p)n.state.ledgerPage=(n.state.ledgerPage||1)+1,s()}else n.state.ledgerPage=(n.state.ledgerPage||1)+1,n.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((d)=>{d.addEventListener("click",()=>{let p=d.getAttribute("data-ledger-edit"),o=(n.state.ledgerEntries||[]).find((r)=>r.id===p);if(!o)return;mu(n,o,{onDeletedOrSaved:s})})}),u.querySelectorAll("[data-ledger-del]").forEach((d)=>{d.addEventListener("click",()=>{let p=d.getAttribute("data-ledger-del"),o=(n.state.ledgerEntries||[]).find((r)=>r.id===p);if(!o)return;oi(n,o,s)})}),()=>{clearTimeout(I),y()}}var S0=S;function x0(i){return Number(i||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Ku(i=[]){let n=(Array.isArray(i)?i:[]).slice(-12).map((d)=>Math.max(0,Number(d.revenue)||0));if(n.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let u=Math.max(1,...n),I=n.map((d,p)=>{let o=8+p/(n.length-1)*244,r=52-d/u*40;return{x:Math.round(o*10)/10,y:Math.round(r*10)/10}}),s=I.map((d,p)=>`${p===0?"M":"L"}${d.x},${d.y}`).join(" "),y=`${s} L252,58 L8,58 Z`,f=I[I.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${y}" fill="url(#zwSparkArea)"/>
        <path d="${s}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${f.x}" cy="${f.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function Nn(i,n,u,I){let s=Math.max(1,Math.min(500,Math.round(Number(i)||5))),y=Math.max(1000,Math.round(Number(u)||F0.baseTokenPriceIdr)),f=I===""||I===null||I===void 0?F0.discountPercent:Number(I),d=Number.isFinite(f)?Math.max(0,Math.min(90,Math.round(f*10)/10)):F0.discountPercent,p=Math.round(y*(1-d/100)),o=Number(n)||S0.tokenRateIdr,r=s*y,k=s*p,O=Math.round(k*0.9),x=Math.round(s*o),h=k-x,l=k>0?Math.round(h/k*100):0;return{cleanQty:s,cleanBasePrice:y,cleanDiscount:d,unitSellPrice:p,effectiveRate:o,baseTotal:r,finalPrice:k,specialPrice:O,capitalCost:x,estProfit:h,estMargin:l}}function ci(i){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Harga Normal Hive (${A(i.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${A(i.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Harga Jual (-${i.cleanDiscount}%)</span><strong>${A(i.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Harga Spesial (-10% ekstra)</span><strong style="color:var(--accent-text);">${A(i.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Modal Token (Rp ${c(x0(i.effectiveRate))}/tok)</span><span>${A(i.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Estimasi Laba Bersih</span><strong style="color:${i.estProfit>=0?"var(--success)":"var(--danger)"};">${A(i.estProfit)} (${i.estMargin}%)</strong></div>
    `}function di(i,n){let u=(i||[]).find((f)=>f.month===n)||(i||[])[0]||{month:"Belum Ada Data",netProfit:0},I=Number(u.netProfit)||0,s=I>0?Math.round(I*0.7):0,y=I-s;return{month:u.month,net:I,prive70:s,retained30:y}}function Oi(i){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Boleh Ditarik (Prive)</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${A(i.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Kas Ditahan</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${A(i.retained30)}</div>
      </div>
    `}function b0(i,n,u={}){let I=n?.channels||{QRIS:0,BANK:0},s=[{name:"BANK",tag:"m-Banking",amount:I.BANK||0,color:"var(--text-primary)"},{name:"QRIS",tag:"GoPay Merchant",amount:I.QRIS||0,color:"var(--success)"},{name:"Modal Disetor",tag:"Ekuitas",amount:n?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Ditarik",amount:n?.totalWithdrawn||0,color:"var(--warning)"}],y=Boolean(n)&&Math.round(Number(n.bankBalance)||0)===0,f=Boolean(u.showFullFinanceBtn),d=u.refreshBtnId||"";return`
      <div class="surface hero-vault-glow" style="padding:18px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;gap:20px;align-items:flex-end;">
            <div>
              <div style="font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Saldo Bank / Kas</div>
              <div class="mono" style="font-size:29px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${A(n?.bankBalance||0)}</div>
            </div>
            <div>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Kekayaan Bersih</div>
              <div class="mono" style="font-size:20px;font-weight:900;color:var(--success);margin-top:2px;">${A(n?.netWorth||0)}</div>
            </div>
            <div>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Nilai Aset Stok</div>
              <div class="mono" style="font-size:17px;font-weight:800;color:var(--warning);margin-top:2px;">${A(n?.assetValuation?.totalIdr||0)}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
            ${Ku(n?.chartBuckets)}
            <span class="mono" style="font-size:11.5px;color:var(--text-muted);">
              Cashback &amp; Bunga: <strong style="color:var(--success);">+${A(n?.cashbackInterest||0)}</strong>
            </span>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
          ${s.map((p)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:11px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                        <span>${c(p.name)}</span>
                        <span>${c(p.tag)}</span>
                      </div>
                      <div class="mono" style="font-size:14px;font-weight:800;color:${p.color};margin-top:3px;">${A(p.amount)}</div>
                    </div>
                  `).join("")}
        </div>

        ${y?`<div class="recessed" style="padding:10px 12px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
                     <span style="color:var(--text-secondary);">
                       <strong>Saldo bank masih Rp 0</strong> karena saldo awal m-Banking &amp; GoPay Merchant belum disinkronkan. Atur sekali agar penjualan &amp; restok otomatis tercatat.
                     </span>
                     <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sinkronkan Saldo</button>
                   </div>`:""}

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;border-top:1px solid var(--border);">
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">+ Jual Koin</button>
            <button type="button" data-open-quicklog="FX_DEPOSIT" class="btn btn-sm btn-secondary btn-pill">+ Deposit BRL</button>
            <button type="button" data-open-quicklog="TOKEN_CONVERT" class="btn btn-sm btn-secondary btn-pill">+ Beli Token</button>
            <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary btn-pill">+ OP / Prive</button>
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-secondary btn-pill" style="border-color:var(--accent);color:var(--accent-text);">+ Rekonsiliasi Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay &rarr; Bank</button>
          </div>
          ${d||f?`<div style="display:flex;gap:8px;align-items:center;">
                       ${d?`<button type="button" id="${c(d)}" class="btn btn-sm btn-secondary btn-pill">
                                    ${m.refresh}<span>${i.financeLoading?"Menyinkronkan...":"Muat Ulang"}</span>
                                  </button>`:""}
                       ${f?'<button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Buka Keuangan &rarr;</button>':""}
                     </div>`:""}
        </div>
      </div>
    `}function pi(i,n){let u=n?.accountWallets||(i.accounts||[]).filter((f)=>f.status!=="RETIRED"&&f.status!=="BANNED").map((f)=>({id:f.id,gamertag:f.gamertag,status:f.status,brl:0,tryHist:0,minecoins:0,tokens:f.tokenBalance||0,costumeTokens:f.costumeTokens||0})),I=n?.weightedRates||S0,s=n?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},y=D0(u);return`
      <div class="grid-2">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;">Dompet Akun Gift</h3>
              <div style="font-size:12px;color:var(--text-muted);">Akun aktif disinkronkan dari pool Zwush Core</div>
            </div>
            <button type="button" data-nav="store" data-nav-sub="catalog" class="btn btn-sm btn-ghost">Kelola &rarr;</button>
          </div>

          <div class="recessed" style="padding:10px 12px;border-color:var(--accent-border);">
            <div style="font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent-text);margin-bottom:6px;">
              Total Stok Gabungan Global (${V(y.activeAccountCount)} akun)
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px;">
              <div>
                <div style="font-size:11px;color:var(--text-muted);">Gift Token</div>
                <div class="mono" style="font-size:14px;font-weight:900;color:var(--accent-text);">${V(y.totalTokens)} tok</div>
              </div>
              <div>
                <div style="font-size:11px;color:var(--text-muted);">Costume</div>
                <div class="mono" style="font-size:14px;font-weight:900;">${V(y.totalCostumeTokens)} tok</div>
              </div>
              <div>
                <div style="font-size:11px;color:var(--text-muted);">Minecoins</div>
                <div class="mono" style="font-size:14px;font-weight:900;">${V(y.totalMinecoins)} MC</div>
              </div>
              <div>
                <div style="font-size:11px;color:var(--text-muted);">BRL</div>
                <div class="mono" style="font-size:14px;font-weight:900;color:var(--success);">R$ ${c(x0(y.totalBrl))}</div>
              </div>
            </div>
          </div>

          ${u.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:13px;">Belum ada akun gift aktif.</div>':u.map((f)=>`
                              <div class="recessed" style="padding:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                    <span style="font-weight:800;font-size:13.5px;">${c(f.gamertag)}</span>
                                    ${t(f.status)}
                                  </div>
                                  <div class="mono" style="font-size:12px;color:var(--text-muted);margin-top:4px;">
                                    BRL: R$ ${c(x0(f.brl))} &middot; MC: ${V(f.minecoins)}
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-subtle);margin-top:2px;">
                                    ${f.costumeTokens>0?`${V(f.costumeTokens)} costume &middot; `:""}TRY Hist: ${V(f.tryHist)}
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:12px;">
                                  <div style="text-align:right;">
                                    <div class="mono" style="font-size:18px;font-weight:900;color:var(--accent-text);">${V(f.tokens)}</div>
                                    <div style="font-size:11.5px;color:var(--text-muted);">Gift Token</div>
                                  </div>
                                </div>
                              </div>
                            `).join("")}
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Valuasi Aset Live</h3>
            <div style="font-size:12px;color:var(--text-muted);">Nilai stok dihitung berdasarkan kurs restok terbaru</div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;gap:10px;align-items:center;">
              <span style="font-size:12.5px;">Minecoins <span class="mono" style="color:var(--text-muted);">(${V(s.minecoinsCount)} &times; Rp ${c(x0(I.minecoinRateIdr))})</span></span>
              <strong class="mono">${A(s.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;gap:10px;align-items:center;">
              <span style="font-size:12.5px;">Gift Token <span class="mono" style="color:var(--text-muted);">(${V(s.tokensCount)} &times; Rp ${c(x0(I.tokenRateIdr))})</span></span>
              <strong class="mono">${A(s.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;gap:10px;align-items:center;">
              <span style="font-size:12.5px;">Saldo BRL <span class="mono" style="color:var(--text-muted);">(R$ ${c(x0(s.brlCount))} &times; Rp ${c(x0(I.brlRateIdr))})</span></span>
              <strong class="mono">${A(s.brlIdr)}</strong>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);margin-top:auto;">
            <span style="font-weight:700;">Total Nilai Aset Live</span>
            <strong class="mono" style="font-size:17px;color:var(--warning);">${A(s.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function En(i){let n=i?.monthlyMatrix||[];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Matriks Performa Bulanan</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Bulan</th>
                <th class="num-right">Omzet</th>
                <th class="num-right">Biaya OP</th>
                <th class="num-right">Laba Bersih</th>
                <th class="num-right">Margin</th>
              </tr>
            </thead>
            <tbody class="mono">
              ${n.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">Belum ada riwayat penjualan bulanan.</td></tr>':n.map((u)=>`
                                  <tr>
                                    <td style="font-family:var(--font-sans);font-weight:700;">${c(u.month)} (${V(u.sales)})</td>
                                    <td class="num-right">${A(u.grossRevenue)}</td>
                                    <td class="num-right" style="color:var(--danger);">${A(u.opCost)}</td>
                                    <td class="num-right" style="color:${u.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${A(u.netProfit)}</td>
                                    <td class="num-right"><strong>${u.marginPercent}%</strong></td>
                                  </tr>
                                `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function hi(i,n){let u=n?.monthlyMatrix||[],I=n?.weightedRates?.tokenRateIdr||S0.tokenRateIdr,s=Nn(i.calcTokenQty,I,i.calcBaseTokenPrice,i.calcDiscountPercent),y=di(u,i.priveMonth),f=u.length>0?u.map((d)=>({value:d.month,label:`${d.month} · Laba ${A(d.netProfit)}`})):[{value:"",label:"Belum ada data bulanan"}];return`
      <div class="grid-2">
        <div class="surface" style="padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Kalkulator Harga Token</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${A(s.unitSellPrice)} / tok (-${s.cleanDiscount}%)</span>
          </div>
          <div class="grid-2" style="gap:8px;margin-bottom:10px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Harga Normal Hive (Rp / 160 MC)</span>
              <input id="calc-base-price" type="number" min="1000" step="500" value="${s.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Diskon Toko (%)</span>
              <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${s.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
            </label>
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
            <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Kurangi jumlah token">-</button>
            <input id="calc-token-qty" type="number" min="1" max="500" value="${s.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
            <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Tambah jumlah token">+</button>
          </div>
          <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
            ${ci(s)}
          </div>
        </div>

        <div class="surface" style="padding:16px;">
          <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Kalkulator Prive (70% / 30%)</h3>
          ${H({id:"prive-month",options:f,value:y.month,action:"set-prive-month"})}
          <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
            ${Oi(y)}
          </div>
        </div>
      </div>
    `}function t0(i,n,u){let I=U(i,(p,o)=>{if(p==="set-prive-month"){n.state.priveMonth=o;let r=di(u(n.state)?.monthlyMatrix||[],o),k=i.querySelector("#prive-calc-results");if(k)k.innerHTML=Oi(r)}});i.querySelectorAll("[data-open-quicklog]").forEach((p)=>{p.addEventListener("click",()=>{K0(n,p.getAttribute("data-open-quicklog"))})}),i.querySelectorAll("[data-open-balance-sync]").forEach((p)=>{p.addEventListener("click",()=>{vn(n,p.getAttribute("data-open-balance-sync")||"sync")})});let s=(p,o,r)=>{let k=u(n.state)?.weightedRates?.tokenRateIdr||S0.tokenRateIdr,O=Nn(p??n.state.calcTokenQty,k,o??n.state.calcBaseTokenPrice,r??n.state.calcDiscountPercent);n.state.calcTokenQty=O.cleanQty,n.state.calcBaseTokenPrice=O.cleanBasePrice,n.state.calcDiscountPercent=O.cleanDiscount;let x=i.querySelector("#calc-token-qty");if(x&&Number(x.value)!==O.cleanQty)x.value=String(O.cleanQty);let h=i.querySelector("#calc-rate-badge");if(h)h.textContent=`${A(O.unitSellPrice)} / tok (-${O.cleanDiscount}%)`;let l=i.querySelector("#price-calc-results");if(l)l.innerHTML=ci(O)};i.querySelectorAll("[data-qty-step]").forEach((p)=>{p.addEventListener("click",()=>{let o=Number(p.getAttribute("data-qty-step"))||0;s((Number(n.state.calcTokenQty)||5)+o)})});let y=i.querySelector("#calc-token-qty");return y?.addEventListener("input",(p)=>{let o=Number(p.target.value);if(!Number.isFinite(o)||o<1)return;s(o)}),y?.addEventListener("blur",()=>{s(n.state.calcTokenQty)}),i.querySelector("#calc-base-price")?.addEventListener("input",(p)=>{let o=Number(p.target.value);if(!Number.isFinite(o)||o<1000)return;s(n.state.calcTokenQty,o,n.state.calcDiscountPercent)}),i.querySelector("#calc-discount-pct")?.addEventListener("input",(p)=>{let o=Number(p.target.value);if(!Number.isFinite(o)||o<0||o>90)return;s(n.state.calcTokenQty,n.state.calcBaseTokenPrice,o)}),I}function k0(i){return ii(i?.financeSummary||null,i?.orders||[],i?.financeRange||"all",{brazilEraOnly:Boolean(i?.brazilEraOnly),ledgerEntries:i?.ledgerEntries||[]})}var Tu=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],qu=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],ju=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function _u(i="all"){return{range:i,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function xi(i){if(i>=1e6)return`${(i/1e6).toFixed(1)}M`;if(i>=1000)return`${Math.round(i/1000)}k`;return String(Math.round(i))}function Wu(i,n){if(!i||i.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&i[n])return{...i[n],idx:n};let u=0;for(let I=1;I<i.length;I++)if((i[I].revenue||0)>=(i[u].revenue||0))u=I;return{...i[u],idx:u}}function ki(i){let n=Number(i.revenue)||0,u=Number(i.netProfit)||0,I=n>0?Math.round(u/n*100):0;return`
      <span><strong>${c(i.label)}</strong> &middot; ${V(i.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${A(n)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${A(u)}</strong> (${I}%)</span>
      </span>
    `}function Ju(i,n){let u=Array.isArray(i)&&i.length>0?i:[{label:"-",revenue:0,netProfit:0,sales:0}],I=Math.max(1e5,...u.map((h)=>Math.max(0,Number(h.revenue)||0))),s=u.length>14?30:48,y=Math.max(520,62+u.length*s),f=198,d=48,p=30,o=152,r=(y-48-12)/u.length,k=Math.max(6,Math.min(15,Math.floor(r*0.34))),O=Math.max(24,Math.floor(r*0.92)),x=Wu(u,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${y} 198" style="width:100%;min-width:${Math.min(y,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${y-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${y-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${y-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${c(xi(I))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${c(xi(I/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((h,l)=>{let z=48+r*l+r/2,v=Math.max(0,Number(h.revenue)||0),N=Number(h.netProfit)||0,Y=v>0?Math.max(6,Math.round(v/I*152)):3,Q=N>0?Math.max(6,Math.round(N/I*152)):3,w=x.idx===l&&n!==null&&n!==void 0,J0=N<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${l}" style="cursor:pointer;">
                        <rect data-chart-bg="${l}" x="${z-O/2}" y="10" width="${O}" height="162" rx="8" fill="${w?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${z-k-1.5}" y="${166-Y}" width="${k}" height="${Y}" rx="3" fill="var(--accent)" opacity="${v>0?0.92:0.24}"/>
                        <rect x="${z+1.5}" y="${166-Q}" width="${k}" height="${Q}" rx="3" fill="${J0}" opacity="${N!==0?0.92:0.24}"/>
                        <text x="${z}" y="190" text-anchor="middle" fill="${w?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${c(h.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${ki(x)}
        </div>
      </div>
    `}async function N0(i,n={}){let{state:u}=i,I=u.financeRange||"all",s=await C(`/api/admin/finance/summary?range=${encodeURIComponent(I)}`,n);if(s.summary){u.financeSummary=s.summary,u.ledgerRates=s.summary.weightedRates||u.ledgerRates;let y=s.summary.monthlyMatrix||[];if(y.length>0&&(!u.priveMonth||!y.some((f)=>f.month===u.priveMonth)))u.priveMonth=y[0].month}return s}async function T0(i,n={}){let{state:u}=i,I=new URLSearchParams;if(I.set("range",u.financeRange||"all"),I.set("category",u.txCategoryFilter||"ALL"),I.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())I.set("search",u.txSearch.trim());I.set("page",String(u.txPage||1)),I.set("limit","25");let s=await C(`/api/admin/finance/transactions?${I.toString()}`,n);return u.txItems=Array.isArray(s.items)?s.items:[],u.txPagination=s.pagination||{page:1,limit:25,total:0,totalPages:1},s}function Hn(i){let{state:n}=i,u=n.financeRange||"all",I=Boolean(n.brazilEraOnly),s=k0(n),y=s?.performance||_u(u),f=s?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${I?"btn-primary":"btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${I?"Brazil Method Only (Dec 12+) · Show All":"All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${c(y.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${Tu.map((d)=>{let p=u===d.key;return`<button type="button" data-set-range="${d.key}" aria-pressed="${p?"true":"false"}" class="btn btn-sm btn-pill ${p?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${d.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${A(y.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${A(y.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${A(y.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${y.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${A(y.netProfit)} <span style="font-size:12px;">(${y.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${V(y.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${A(y.aov)})</span>
            </div>
          </div>
        </div>

        ${Ju(f,n.activeChartIdx)}
      </div>
    `}function mn(i,n,u){i.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),i.querySelectorAll("[data-set-range]").forEach((s)=>{s.addEventListener("click",async()=>{let y=s.getAttribute("data-set-range");if(!y||y===n.state.financeRange)return;n.state.financeRange=y,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let f=[N0(n)];if(typeof u==="function")f.push(u());await Promise.all(f)}catch(f){g(f?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let I=(s)=>{let y=k0(n.state)?.chartBuckets||[];if(!y[s])return;n.state.activeChartIdx=s;let f=i.querySelector("#chart-readout-bar");if(f)f.innerHTML=ki({...y[s],idx:s});i.querySelectorAll("[data-chart-bg]").forEach((d)=>{let p=Number(d.getAttribute("data-chart-bg"));d.setAttribute("fill",p===s?"var(--accent-soft)":"transparent")})};i.querySelectorAll("[data-chart-idx]").forEach((s)=>{let y=Number(s.getAttribute("data-chart-idx"));s.addEventListener("click",()=>I(y)),s.addEventListener("mouseenter",()=>I(y))})}function Qu(i){let n=i?.eraBreakdown?.eras||[{...P.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...P.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...P.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[n[2],n[1],n[0]].filter(Boolean),I=i?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(I?.salesCount>0)&&I?`<span class="badge badge-success mono">All Time: ${V(I.salesCount)} orders &middot; ${A(I.grossRevenue)} &middot; ${I.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((y)=>`
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${y.archived?"opacity:0.84;":"border-color:var(--success);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${y.badgeCls}">${c(y.shortLabel)}</span>
                        <span class="badge ${y.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${y.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${c(y.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${c(y.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${V(y.salesCount)} &middot; ${V(y.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${A(y.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${A(y.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${y.grossProfit>=0?"var(--success)":"var(--danger)"};">${A(y.grossProfit)} (${y.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${s0.rowsCount} rows &middot; ${s0.startDate} to ${s0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${A(s0.closingCashIdr)}</strong> &middot;
            Prive ${A(s0.priveIdr)} &middot;
            OP ${A(s0.opCostIdr)} &middot;
            Cashback ${A(s0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function Xu(i){let n=i?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(i?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${n.roi}%`:"INFINITE",sub:u>0?`On ${A(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${n.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:A(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((s)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${c(s.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${s.color};margin-top:3px;">${c(s.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${c(s.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function Gu(i){let n=(i?.categories||[]).filter((I)=>I.code==="HIVE"||I.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((I)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${I.code==="HIVE"?"badge-accent":"badge-success"}">${c(I.code)}</span>
                        <strong style="font-size:14px;">${c(I.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${V(I.salesCount)} sales &middot; ${I.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${A(I.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${A(I.capitalCost)}</span>
                      <strong style="color:var(--success);">+${A(I.grossProfit)} (${I.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function Zu(i){let n=i?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${A(n.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${V(n.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${A(n.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${V(n.tokenWriteOffTokens)} tok (${n.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${A(i?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!n.items||n.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${n.items.map((u)=>`
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${u.type==="OP_COST"?"badge-danger":"badge-warning"}">${u.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${c(u.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${c(_(u.occurredAt))}
                                    ${u.accountName?` &middot; ${c(u.accountName)}`:""}
                                    ${u.recipient?` &middot; &rarr; ${c(u.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${A(u.costIdr)}</strong>
                                  ${u.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${V(u.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function wu(i,n){let u=i.txItems||[],I=i.txPagination||{page:1,limit:25,total:0,totalPages:1},s=n?.weightedRates,y=s&&!i0(s)?Number(s.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${X({options:qu,value:i.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${H({id:"tx-method",options:ju,value:i.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${c(i.txSearch||"")}"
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((f)=>{let p=f.category==="HIVE"?I0({id:f.orderId,createdAt:f.occurredAt,tokenCost:f.tokenCost,totalNominal:f.grossRevenue},y):null,o=p?p.cogsIdr:f.capitalCostIdr,r=p?p.profitIdr:f.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${c(f.orderId)}</strong>
                                        <span class="badge ${f.category==="HIVE"?"badge-accent":"badge-success"}">${c(f.category)}</span>
                                        ${p?`<span class="badge ${p.era.badgeCls}">${c(p.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${c(_(f.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${c(f.buyer)}</strong>
                                      ${f.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${c(f.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${c(f.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${f.accountName?c(f.accountName):"-"}
                                        ${f.tokenCost>0?` &middot; ${V(f.tokenCost)} tok`:""}
                                        ${f.minecoinsOut>0?` &middot; ${V(f.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${c(f.paymentChannel)}</td>
                                    <td class="num-right mono">${A(f.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${A(o)}</td>
                                    <td class="num-right mono" style="color:${r>=0?"var(--success)":"var(--danger)"};font-weight:800;">${A(r)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${I.page} of ${I.totalPages} &middot; ${V(I.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${I.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${I.page>=I.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function ri(i){let{state:n}=i,u=k0(n),I=n.financeSubTab==="ledger"?"ledger":n.financeSubTab==="calculators"?"calculators":"overview",s=[{key:"overview",label:"Ringkasan & P&L"},{key:"ledger",label:"Buku Kas & Stok"},{key:"calculators",label:"Kalkulator"}],y="";if(I==="ledger")y=`
          ${pi(n,u)}
          ${Vn(i)}
        `;else if(I==="calculators")y=`
          ${hi(n,u)}
          ${En(u)}
        `;else y=`
          ${Hn(i)}
          ${Qu(u)}
          ${Xu(u)}
          ${Gu(u)}
          ${Zu(u)}
          ${En(u)}
          ${wu(n,u)}
        `;return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Keuangan &amp; Kas</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Saldo bank, GoPay QRIS, laba bersih, buku kas, stok aset &amp; kalkulator dalam satu tempat</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${m.refresh}<span>${n.financeLoading?"Menyinkronkan...":"Muat Ulang"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${m.plus}<span>Catat Koin</span>
            </button>
          </div>
        </div>

        <div class="vault-subnav no-scrollbar" role="tablist" aria-label="Bagian Keuangan">
          ${s.map((f)=>`
                    <button
                      type="button"
                      role="tab"
                      aria-selected="${I===f.key?"true":"false"}"
                      data-finance-subtab="${f.key}"
                      class="btn btn-sm ${I===f.key?"btn-primary":"btn-ghost"}"
                      style="min-height:32px;padding:0 13px;border-radius:10px;"
                    >${c(f.label)}</button>
                  `).join("")}
        </div>

        ${b0(n,u,{showFullFinanceBtn:!1})}

        ${y}
      </div>
    `}function li(i,n){let u=i.querySelector("#finance-view-root");if(!u)return()=>{};let I=null,s=async()=>{let p=typeof document!=="undefined"?document.activeElement:null,o=p?.id==="tx-search-input",r=o?p.selectionStart:null,k=o?p.selectionEnd:null;n.state.txLoading=!0;try{await T0(n)}catch(O){g(O?.message||"Gagal memuat transaksi","error")}finally{if(n.state.txLoading=!1,n.render(),o){let O=i.querySelector("#tx-search-input");if(O){if(O.focus(),r!==null&&k!==null)O.setSelectionRange(r,k)}}}};u.querySelectorAll("[data-finance-subtab]").forEach((p)=>{p.addEventListener("click",async()=>{let o=p.getAttribute("data-finance-subtab")||"overview";if(n.state.financeSubTab!==o){if(n.state.financeSubTab=o,n.render(),o==="ledger"&&(!n.state.ledgerEntries||n.state.ledgerEntries.length===0))try{await A0(n),n.render()}catch{}}})});let y=t0(u,n,k0),f=n.state.financeSubTab==="ledger"?An(u,n):()=>{};mn(u,n,()=>T0(n));let d=U(u,(p,o)=>{if(p==="set-tx-method")n.state.txMethodFilter=o,n.state.txPage=1,s()});return D(u,"tx-category",(p)=>{n.state.txCategoryFilter=p,n.state.txPage=1,s()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([N0(n),T0(n),A0(n)]),g("Data keuangan disinkronkan","success")}catch(p){g(p?.message||"Gagal menyinkronkan keuangan","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelector("#tx-search-input")?.addEventListener("input",(p)=>{n.state.txSearch=p.target.value,n.state.txPage=1,clearTimeout(I),I=setTimeout(()=>{s()},280)}),u.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((n.state.txPage||1)>1)n.state.txPage-=1,s()}),u.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let p=n.state.txPagination?.totalPages||1;if((n.state.txPage||1)<p)n.state.txPage=(n.state.txPage||1)+1,s()}),()=>{clearTimeout(I),d(),y(),f()}}var y0=50;function Uu(i,n=[]){if(!i||!Array.isArray(n))return!1;return n.some((u)=>u?.type==="PRIVE"&&(u.orderId===i||String(u.description||"").includes(i)))}function $i(i,n,u){let I=String(n||"").trim();if(!I)return u;if(!i||I.includes(i))return I;return`${I} (${i})`}var Lu=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function E0(i){if(!i)return!1;return i.status==="REFUND_REQUESTED"||Boolean(i.refundRequestedAt)&&i.status!=="REFUNDED"&&i.status!=="SUCCESS"}function zi(i){if(!i)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(i.status)||E0(i)}function q0(i=[]){return i.filter(zi).length}var gi={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function vi(i){let n=[t(i.status)];if(E0(i)&&i.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function Fu(i){let n=i.orderFilter||"ALL",u=(i.orderSearch||"").trim().toLowerCase(),I=i.orderSort||"NEEDS_FIRST";return[...i.orders.filter((y)=>{if(n==="NEEDS_ACTION"){if(!zi(y))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(y.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(y.status))return!1}else if(n==="REFUND_REQUESTED"){if(!E0(y))return!1}else if(n!=="ALL"&&y.status!==n)return!1;if(u){if(![y.id,y.gamertag,y.itemName,y.platformUserId,y.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((y,f)=>{let d=new Date(y.createdAt||0).getTime()||0,p=new Date(f.createdAt||0).getTime()||0;if(I==="HIGHEST")return(Number(f.totalNominal)||0)-(Number(y.totalNominal)||0)||p-d;if(I==="NEEDS_FIRST"){let o=E0(y)&&y.status!=="REFUND_REQUESTED"?2:gi[y.status]||9,r=E0(f)&&f.status!=="REFUND_REQUESTED"?2:gi[f.status]||9;return o-r||p-d}return p-d})}function Du(i,n={}){let u=[],I=i.status,s=Uu(i.id,n.ledgerEntries);if(I==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${c(i.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${c(i.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${c(i.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(I))u.push(`<button type="button" data-order-act="retry" data-order-id="${c(i.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${c(i.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${c(i.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((E0(i)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(I))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(I))u.push(`<button type="button" data-order-act="refund" data-order-id="${c(i.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(I))u.push(`<button type="button" data-order-act="cancel" data-order-id="${c(i.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(I==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),s)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(i.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${c(i.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function Vi(i){let n=i?.ledgerEntries||[],u=i?.ledgerRates||i?.financeSummary?.weightedRates;if(n.length>0)return v0(n,u).tokenRateIdr;if(!u||i0(u))return null;return Number(u.tokenRateIdr)||null}function Ai(i,n){if(!i)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(n.orderActionSilent),I=I0(i,Vi(n));return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${c(i.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${c(i.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          <span class="badge ${I.era.badgeCls}">${c(I.era.shortLabel)}</span>
          ${vi(i)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${c(i.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${c(i.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${c(i.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${c(i.uniqueCode)})</span>
          <strong class="mono">${A(i.totalNominal)}</strong>
        </div>
        ${i.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${c(i.voucherCode)} (-${A(i.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(i.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${c(I.sourceLabel)})</span>
          <span class="mono">${A(I.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${I.profitIdr>=0?"var(--success)":"var(--danger)"};">${A(I.profitIdr)} (${I.marginPercent}%)</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${c(_(i.createdAt))}</span>
        </div>
      </div>

      ${i.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${c(i.failureReason)}</div>`:""}
      ${i.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${c(_(i.refundRequestedAt))}): ${c(i.refundRequestedReason)}</div>`:""}
      ${i.refundNote||i.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${i.refundNote?`Refund Note: ${c(i.refundNote)}`:`Cancel Reason: ${c(i.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${W({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${Du(i,n)}
      </div>
    `}function Ni(i){let n=Fu(i),u=Math.max(y0,Number(i.orderVisibleCount)||y0),I=n.slice(0,u),s=n.find((d)=>d.id===i.selectedOrderId)||I[0]||null;if(s&&i.selectedOrderId!==s.id)i.selectedOrderId=s.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let y=Vi(i),f=Math.max(0,n.length-I.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${V(I.length)} of ${V(n.length)} matching orders</span>
            <span class="mono">Total loaded: ${V((i.orders||[]).length)}</span>
          </div>
          ${I.map((d)=>{let p=s&&s.id===d.id,o=I0(d,y);return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${p?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${c(d.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${c(d.id)}</strong>
                            ${vi(d)}
                            <span class="badge ${o.era.badgeCls}">${c(o.era.shortLabel)}</span>
                            <span class="badge badge-muted">${c(d.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${c(d.itemName)} &rarr; <span style="color:var(--accent-text);">${c(d.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${c(_(d.createdAt))} &middot; ${c(d.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${A(d.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(d.tokenCost||0)} tok &middot; COGS ${A(o.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${o.profitIdr>=0?"var(--success)":"var(--danger)"};">${o.profitIdr>=0?"+":""}${A(o.profitIdr)} (${o.marginPercent}%)</div>
                        </div>
                      </div>
                      ${d.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${c(d.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${c(d.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${f>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,f)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${V(n.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${Ai(s,i)}
        </div>
      </div>
    `}function Pu(i){let n=String(i?.orderId||i?.id||"").trim(),u=n.startsWith("HIVE-");return{id:n,platform:u?"manual_excel":"whatsapp",platformUserId:i.buyer||"-",gamertag:i.recipient||i.buyer||"-",itemName:i.itemName||"Hive Gift",tokenCost:Number(i.tokenCost)||0,uniqueCode:0,totalNominal:Number(i.grossRevenue)||0,capitalCostIdr:Number(i.capitalCostIdr)||0,fulfilledAccountGamertag:i.accountName||null,status:"SUCCESS",createdAt:i.occurredAt}}async function e(i,n={}){let[u,I]=await Promise.all([C("/api/orders?limit=50",n),C("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),s=[],y=new Set;for(let f of Array.isArray(u?.orders)?u.orders:[]){if(!f?.id||y.has(f.id))continue;y.add(f.id),s.push(f)}if(I&&Array.isArray(I.items)){let f=[...I.items],d=Math.min(20,Math.max(1,Number(I.pagination?.totalPages)||1));if(d>1){let p=[];for(let r=2;r<=d;r+=1)p.push(C(`/api/admin/finance/transactions?range=all&category=HIVE&page=${r}&limit=200`,n).catch(()=>null));let o=await Promise.all(p);for(let r of o)if(Array.isArray(r?.items))f.push(...r.items)}for(let p of f){let o=String(p?.orderId||p?.id||"").trim();if(!o||y.has(o))continue;y.add(o),s.push(Pu(p))}}return i.state.orders=s,i.state.orders}function Ei(i){let{state:n}=i,u=q0(n.orders),I=[{value:"ALL",label:`Semua (${n.orders.length})`},{value:"NEEDS_ACTION",label:`Butuh Tindakan (${u})`},{value:"PENDING_PAYMENT",label:"Menunggu Bayar"},{value:"PROCESSING",label:"Diproses"},{value:"FAILED",label:"Gagal"},{value:"REFUND_REQUESTED",label:"Minta Refund"},{value:"SUCCESS",label:"Selesai"}],s=[{value:"NEEDS_FIRST",label:"Urutkan: Butuh Tindakan Dulu"},{value:"NEWEST",label:"Urutkan: Terbaru"},{value:"HIGHEST",label:"Urutkan: Nominal Tertinggi"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Antrean Pesanan</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Pantau status pesanan live, perbaiki Gamertag, kirim ulang &amp; proses refund</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${m.refresh}<span>${n.ordersLoading?"Menyinkronkan...":"Muat Ulang"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${X({options:I,value:n.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${c(n.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${H({id:"order-sort",options:s,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${Ni(n)}
        </div>
      </div>
    `}function Mu(i,n){let u=Boolean(n.state.orderActionSilent),I=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${c(i.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${c(i.itemName)}</strong> &middot; Current: <strong class="mono">${c(i.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${c(i.gamertag)}"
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
          ${W({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;G(I,(s)=>{let y=s.querySelector("#edit-gamertag-input");y?.focus(),y?.select();let f=s.querySelector("#switch-fixtag-silent");f?.addEventListener("click",()=>{u=!u,f.setAttribute("aria-checked",u?"true":"false")});let d=s.querySelector("#edit-gamertag-form"),p=s.querySelector("#btn-save-gamertag");d?.addEventListener("submit",async(o)=>{o.preventDefault();let r=(y?.value||"").trim();if(!Lu.test(r)){g("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}p.disabled=!0;try{await E(`/api/orders/${encodeURIComponent(i.id)}/update-gamertag`,{gamertag:r,silent:u}),K(),g(`Updated gamertag for ${i.id} to ${r}`,"success"),await e(n),n.render()}catch(k){g(k?.message||"Failed updating gamertag","error"),p.disabled=!1}})})}function Bu(i,n){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${Ai(i,n.state)}
      </div>
    `;G(u,(I)=>{I.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(s)=>{n.state.orderActionSilent=!n.state.orderActionSilent,s.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),I.querySelectorAll("[data-order-act]").forEach((s)=>{s.addEventListener("click",()=>{let y=s.getAttribute("data-order-act"),f=s.getAttribute("data-order-id");K(),Hi(f,y,n)})})})}async function Hi(i,n,u){let I=u.state.orders.find((y)=>y.id===i);if(!I)return;let s=Boolean(u.state.orderActionSilent);if(n==="fixtag"){Mu(I,u);return}if(n==="retry"){try{await E(`/api/orders/${encodeURIComponent(I.id)}/retry`,{silent:s}),g(`Order ${I.id} re-enqueued for gifting`,"success"),await e(u),u.render()}catch(y){g(y?.message||"Retry failed","error")}return}if(n==="paid"){L({title:`Mark ${I.id} Paid?`,message:`This records manual payment for ${I.itemName} (${A(I.totalNominal)}) and queues gifting to ${I.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:s,onConfirm:async({silent:y})=>{if(await E(`/api/orders/${encodeURIComponent(I.id)}/paid`,{silent:y}),g(`Order ${I.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await e(u),u.render()}});return}if(n==="paid_prive"){L({title:`Mark ${I.id} Paid as Prive?`,message:`Marks ${I.id} (${A(I.totalNominal)}) as paid & queues gifting to ${I.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${I.id})`,showSilentToggle:!0,defaultSilent:s,onConfirm:async({note:y,silent:f})=>{await E(`/api/orders/${encodeURIComponent(I.id)}/paid`,{silent:f});let d=Math.max(0,Math.round(Number(I.totalNominal)||0));if(d>0)await E("/api/admin/ledger",{type:"PRIVE",description:$i(I.id,y,`Prive (Skipped Payment · ${I.id})`),accountName:null,paymentChannel:"QRIS",cashOut:d});if(g(`Order ${I.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await e(u),u.render()}});return}if(n==="mark_prive"){L({title:`Mark ${I.id} as Prive?`,message:`Logs a Prive offset of ${A(I.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${I.id} · skipped payment)`,onConfirm:async({note:y})=>{let f=Math.max(0,Math.round(Number(I.totalNominal)||0));if(f>0)await E("/api/admin/ledger",{type:"PRIVE",description:$i(I.id,y,`Prive (Order ${I.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:f});if(g(`Logged ${I.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(n==="complete"){L({title:`Complete ${I.id} Manually?`,message:`Marks ${I.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:s,onConfirm:async({silent:y})=>{await E(`/api/orders/${encodeURIComponent(I.id)}/manual-complete`,{silent:y}),g(`Order ${I.id} marked SUCCESS`,"success"),await e(u),u.render()}});return}if(n==="refund"){L({title:`Mark ${I.id} Refunded?`,message:`Marks ${I.id} (${A(I.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:s,onConfirm:async({note:y,silent:f})=>{await E(`/api/orders/${encodeURIComponent(I.id)}/refund`,{note:y||void 0,silent:f}),g(`Order ${I.id} marked REFUNDED`,"info"),await e(u),u.render()}});return}if(n==="cancel")L({title:`Cancel ${I.id}?`,message:`Cancels order ${I.id} (${I.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:s,onConfirm:async({note:y,silent:f})=>{await E(`/api/orders/${encodeURIComponent(I.id)}/cancel`,{reason:y||"Cancelled by admin",force:!0,silent:f}),g(`Order ${I.id} cancelled`,"info"),await e(u),u.render()}})}function mi(i,n){let u=i.querySelector("#orders-view-root");if(!u)return()=>{};let I=u.querySelector("#orders-results"),s=()=>{if(I)I.innerHTML=Ni(n.state)},y=U(u,(o,r)=>{if(o==="set-order-sort")n.state.orderSort=r,n.state.orderVisibleCount=y0,s()});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await e(n),g("Orders synced","success")}catch(o){g(o?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((o)=>{o.addEventListener("click",()=>{n.state.orderFilter=o.getAttribute("data-pill-val"),n.state.orderVisibleCount=y0,n.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(o)=>{n.state.orderSearch=o.target.value,n.state.orderVisibleCount=y0,s()});let p=(o)=>{let r=o.target.closest("[data-orders-more]");if(r){let l=r.getAttribute("data-orders-more");if(l==="ALL")n.state.orderVisibleCount=Math.max(y0,(n.state.orders||[]).length);else{let z=Math.max(y0,Number(n.state.orderVisibleCount)||y0);n.state.orderVisibleCount=z+(Number(l)||50)}s();return}let k=o.target.closest("[data-inspect-order]");if(k){let l=k.getAttribute("data-inspect-order");n.state.selectedOrderId=l;let z=n.state.orders.find((v)=>v.id===l);if(z)Bu(z,n);return}let O=o.target.closest("[data-order-act]");if(O){let l=O.getAttribute("data-order-act"),z=O.getAttribute("data-order-id");Hi(z,l,n);return}let x=o.target.closest("[data-zw-switch='toggle-order-silent']");if(x){n.state.orderActionSilent=!n.state.orderActionSilent,x.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let h=o.target.closest("[data-select-order]");if(h&&!o.target.closest("button"))n.state.selectedOrderId=h.getAttribute("data-select-order"),s()};return I?.addEventListener("click",p),()=>{y(),I?.removeEventListener("click",p)}}function Su(i,n){let u=i.presence?.totalOnline||0,I=(i.presence?.byStage?.checkout||0)+(i.presence?.byStage?.qris||0),s=i.accountsSummary?.totalTokens??0,y=i.accountsSummary?.totalCostumeTokens??0,f=String(i.storefrontTheme?.event||"default"),p={default:"Normal Charcoal",natal:"Natal (Salju)",summer:"Summer",halloween:"Halloween"}[f]||f,o=Number(i.globalDiscount)||0;return`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <button type="button" data-nav="live" class="surface" style="padding:13px 14px;text-align:left;">
          <div style="font-size:11px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">PENGUNJUNG LIVE</div>
          <div class="mono" style="font-size:22px;font-weight:900;margin-top:3px;color:${u>0?"var(--success)":"var(--text-primary)"};">${V(u)} online</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${V(I)} di checkout / QRIS</div>
        </button>

        <button type="button" data-nav="orders" class="surface" style="padding:13px 14px;text-align:left;${n>0?"border-color:var(--warning);":""}">
          <div style="font-size:11px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">BUTUH TINDAKAN</div>
          <div class="mono" style="font-size:22px;font-weight:900;margin-top:3px;color:${n>0?"var(--warning)":"var(--success)"};">${V(n)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${n>0?"Gagal / Refund / Antre":"Semua pesanan aman"}</div>
        </button>

        <button type="button" data-nav="store" data-nav-sub="catalog" class="surface" style="padding:13px 14px;text-align:left;">
          <div style="font-size:11px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">STOK TOKEN GIFT</div>
          <div class="mono" style="font-size:22px;font-weight:900;margin-top:3px;color:var(--accent-text);">${V(s)} tok</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${y>0?`${V(y)} costume tok`:"Pool akun aktif"}</div>
        </button>

        <button type="button" data-nav="store" data-nav-sub="promos" class="surface" style="padding:13px 14px;text-align:left;">
          <div style="font-size:11px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">STATUS TOKO</div>
          <div style="font-size:15px;font-weight:900;margin-top:6px;color:${i.maintenance?.active?"var(--danger)":"var(--text-primary)"};" class="truncate">${i.maintenance?.active?"Maintenance":c(p)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Diskon ${V(o)}%${i.hiveEventSale?.enabled?" &middot; Event Sale":""}</div>
        </button>
      </div>
    `}function bu(i){let n=(i.orders||[]).slice(0,5);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Pesanan Terbaru</h3>
            <div style="font-size:12px;color:var(--text-muted);">5 pesanan terakhir di toko &middot; ketuk untuk buka di tab Pesanan</div>
          </div>
          <button type="button" data-nav="orders" class="btn btn-sm btn-ghost">Semua Pesanan &rarr;</button>
        </div>
        ${n.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">Belum ada pesanan masuk.</div>':`<div style="display:grid;gap:8px;">
                    ${n.map((u)=>`
                              <button
                                type="button"
                                data-open-home-order="${c(u.id)}"
                                class="recessed"
                                style="width:100%;padding:11px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;flex-wrap:wrap;"
                              >
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${c(u.itemName||"-")}</span>
                                    ${t(u.status)}
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                    ${c(u.gamertag||"-")} &middot; ${c(u.id)} &middot; ${c(_(u.createdAt))}
                                  </div>
                                </div>
                                <div class="mono" style="font-size:13.5px;font-weight:900;color:var(--text-primary);flex-shrink:0;">
                                  ${A(u.totalNominal||0)}
                                </div>
                              </button>
                            `).join("")}
                  </div>`}
      </div>
    `}function Yi(i){let{state:n}=i,u=k0(n),I=q0(n.orders||[]);return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${I>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${m.bell}
                       <span>${I} pesanan butuh tindakan (Gagal, Minta Refund, atau Menunggu)</span>
                     </div>
                     <button type="button" data-nav="orders" class="btn btn-sm btn-primary btn-pill">Buka Pesanan</button>
                   </div>`:""}

        ${b0(n,u,{showFullFinanceBtn:!0,refreshBtnId:"btn-refresh-home"})}
        ${Su(n,I)}
        ${Hn(i)}
        ${bu(n)}
      </div>
    `}function Ci(i,n){let u=i.querySelector("#home-view-root");if(!u)return()=>{};mn(u,n);let I=t0(u,n,k0);return u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await N0(n),g("Ringkasan kas diperbarui","success")}catch(s){g(s?.message||"Gagal memperbarui ringkasan","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelectorAll("[data-open-home-order]").forEach((s)=>{s.addEventListener("click",()=>{let y=s.getAttribute("data-open-home-order");if(y)n.state.selectedOrderId=y,n.state.activeTab="orders",n.render()})}),()=>{I()}}var Ki=5242880,tu=new Set(["image/jpeg","image/png","image/webp"]),Yn="https://zwush.store",Ti=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],Ru=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function Qi(i){return String(i||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function j0(i={},n=Yn){let u=String(n||Yn).trim().replace(/\/+$/,"")||Yn,I=String(i?.targetMode||"ITEM").toUpperCase(),s=new URLSearchParams;if(I==="ITEM"){let d=String(i?.itemName||"").trim();if(d)s.set("item",d)}else if(I==="BANNER"){let d=String(i?.bannerId||"1").trim()||"1";s.set("banner",d)}else if(I==="CATEGORY"){let d=String(i?.category||"").trim(),p=String(i?.searchQuery||"").trim(),o=String(i?.sort||"").trim();if(d&&d!=="all")s.set("category",d);if(p)s.set("q",p);if(o)s.set("sort",o)}let y=Qi(i?.voucherCode);if(y)s.set("voucher",y);if(i?.openCheckout&&I==="ITEM")s.set("checkout","1");let f=s.toString();return f?`${u}/?${f}`:`${u}/`}function Xi(i={}){let n=Array.isArray(i.catalogItems)?i.catalogItems:[],u=Array.isArray(i.banners)?i.banners:[],I=u.find((s)=>s?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:I?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function a(i){let n=Xi(i);if(!i.linkGen||typeof i.linkGen!=="object")i.linkGen=n;let u=i.linkGen;if(!u.itemName&&!u._itemEdited&&n.itemName)u.itemName=n.itemName;if(!u.bannerId&&n.bannerId)u.bannerId=n.bannerId;return u}async function qi(i,n="Copied to clipboard"){try{await navigator.clipboard.writeText(i),g(n,"success")}catch{g("Copy failed; select URL manually","warning")}}function eu(i){let n="=".repeat((4-i.length%4)%4),u=(i+n).replace(/-/g,"+").replace(/_/g,"/"),I=window.atob(u),s=new Uint8Array(I.length);for(let y=0;y<I.length;++y)s[y]=I.charCodeAt(y);return s}function ji(i){if(!i)return"";let n=new Uint8Array(i),u="";for(let I=0;I<n.byteLength;I++)u+=String.fromCharCode(n[I]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function au(i){return new Promise((n,u)=>{let I=new FileReader;I.onload=()=>{let s=String(I.result||""),y=s.indexOf(","),f=y>=0?s.slice(y+1):s;n({imageBase64:f,imageMimetype:i.type,previewUrl:s})},I.onerror=()=>u(new Error("Failed reading image file")),I.readAsDataURL(i)})}async function Cn(i,n={}){if(!i)throw new Error("No file selected");if(!tu.has(i.type))throw new Error("Image must be JPEG, PNG, or WebP");if(i.size>Ki)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(n.maxDimension)||1280),I=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let s="";try{s=URL.createObjectURL(i);let y=await new Promise((p,o)=>{let r=new Image;r.onload=()=>p(r),r.onerror=()=>o(new Error("Image decode failed")),r.src=s}),f=y.naturalWidth||y.width||0,d=y.naturalHeight||y.height||0;if(f>0&&d>0){let p=Math.min(1,u/Math.max(f,d)),o=Math.max(1,Math.round(f*p)),r=Math.max(1,Math.round(d*p)),k=p<1,O=document.createElement("canvas");O.width=o,O.height=r;let x=O.getContext("2d");if(x){x.imageSmoothingEnabled=!0,x.imageSmoothingQuality="high",x.drawImage(y,0,0,o,r);let h=O.toDataURL("image/webp",I);if(h.startsWith("data:image/webp;base64,")){let l=h.slice(23),z=Math.floor(l.length*3/4);if((k||z<i.size*0.95)&&z<=Ki)return{imageBase64:l,imageMimetype:"image/webp",previewUrl:h}}}}}catch{}finally{if(s)URL.revokeObjectURL(s)}}return au(i)}function nI(){if(typeof navigator==="undefined")return"Admin Browser";let i=navigator.userAgent||"";if(/Android/i.test(i))return"Android PWA";if(/iPhone|iPad/i.test(i))return"iOS Device";if(/Linux/i.test(i))return"Linux Desktop";if(/Windows/i.test(i))return"Windows Desktop";if(/Mac/i.test(i))return"Mac Desktop";return"Admin Browser"}async function iI(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let i=await navigator.serviceWorker.getRegistration();if(!i)return null;let n=await i.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function j(i){let[n,u,I,s,y,f,d,p,o,r,k,O,x]=await Promise.allSettled([C("/api/accounts?includeArchived=true"),C("/api/admin/maintenance"),C("/api/vouchers/status"),C("/api/vouchers"),C("/api/banners/admin"),C("/api/catalog"),C("/api/admin/push/vapid-public-key"),C("/api/admin/push/subscriptions"),iI(),C("/api/admin/theme"),C("/api/admin/catalog/minecoins"),C("/api/admin/catalog/hive"),C("/api/admin/hive-sale")]),{state:h}=i;if(n.status==="fulfilled")h.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],h.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(u.status==="fulfilled")h.maintenance=u.value.maintenance||{active:!1,reason:null};if(I.status==="fulfilled")h.globalDiscount=Number(I.value.discountPercent)||0;if(s.status==="fulfilled")h.vouchers=Array.isArray(s.value.vouchers)?s.value.vouchers:[];if(y.status==="fulfilled")h.banners=Array.isArray(y.value.banners)?y.value.banners:[];if(f.status==="fulfilled")h.catalogItems=Array.isArray(f.value.items)?f.value.items:[];if(d.status==="fulfilled")h.vapid={publicKey:d.value.publicKey||"",configured:Boolean(d.value.configured)};if(p.status==="fulfilled")h.pushSubscriptions=Array.isArray(p.value.subscriptions)?p.value.subscriptions:[];if(o.status==="fulfilled")h.localPushEndpoint=o.value;if(r.status==="fulfilled")h.storefrontTheme=r.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(k.status==="fulfilled")h.minecoinProducts=Array.isArray(k.value.products)?k.value.products:[],h.minecoinsError=null;else h.minecoinsError=k.reason?.message||"Failed loading Minecoins catalog";if(O.status==="fulfilled")h.adminHiveItems=Array.isArray(O.value.items)?O.value.items:[],h.adminHiveSummary=O.value.summary||null,h.adminHiveError=null;else h.adminHiveError=O.reason?.message||"Failed loading Hive catalog";if(x.status==="fulfilled"&&x.value?.hiveSale)h.hiveEventSale=x.value.hiveSale}function uI(i){let n=Boolean(i.showArchivedAccounts),u=i.accounts.filter((y)=>n?!0:y.status!=="RETIRED"&&y.status!=="BANNED"),I=i.accountsSummary?.totalTokens??0,s=i.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${V(I)} tok</strong>
              &middot; ${s} archived
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-accounts" class="btn btn-sm btn-secondary" ${i.accountsRefreshing?"disabled":""}>
              ${i.accountsRefreshing?"Syncing...":"Refresh All"}
            </button>
            <button type="button" id="btn-add-account" class="btn btn-sm btn-primary">+ Add MS Account</button>
          </div>
        </div>

        <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Show Archived (Retired / Banned)</span>
          ${W({id:"switch-show-archived",checked:n,label:"Show Archived Accounts"})}
        </div>

        ${u.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${u.map((y)=>{let f=y.status==="RETIRED"||y.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${f?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${c(y.gamertag)}</strong>
                                      ${t(y.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${c(U0(y.lastSyncedAt))}
                                      ${y.costumeTokens>0?` &middot; ${V(y.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${y.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${c(y.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${V(y.tokenBalance)} tok</strong>
                                </div>
                                ${!f?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${c(y.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${c(y.id)}" class="btn btn-sm btn-secondary">${y.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${c(y.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${c(y.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${c(_(y.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function II(i){let n=i.maintenance||{active:!1,reason:null},I=[0,5,10,15,20,25,30].map((s)=>({value:String(s),label:`${s}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${n.active?`Active (${c(n.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${W({id:"switch-maintenance",checked:Boolean(n.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${c(n.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${n.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${c(_(n.nextScheduledSyncAt))} (${c(n.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(i.globalDiscount)||0}%</strong>
          </div>
          ${X({options:I,value:String(i.globalDiscount||0),action:"set-discount"})}
          <form id="form-custom-discount" style="display:flex;gap:8px;align-items:center;">
            <input id="input-custom-discount" type="number" min="0" max="90" value="${Number(i.globalDiscount)||0}" class="field-input mono" style="max-width:120px;" />
            <button type="submit" class="btn btn-sm btn-secondary">Apply % (0–90)</button>
          </form>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" id="btn-sync-catalog" class="btn btn-secondary" style="flex:1;">Sync Hive Catalog</button>
          <button type="button" id="btn-sync-marketplace" class="btn btn-secondary" style="flex:1;">Sync Marketplace Images</button>
        </div>
      </div>
    `}function sI(i){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${i.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${i.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${i.vouchers.map((n)=>{let u=n.discountType==="PERCENT"?`${n.discountValue}%`:A(n.discountValue),I=n.maxUses?`${n.usedCount}/${n.maxUses}`:`${n.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${c(n.code)}</strong>
                                      <span class="badge badge-accent mono">${c(u)}</span>
                                      <span class="badge ${n.active?"badge-success":"badge-muted"}">${n.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${c(I)}
                                      ${n.expiresAt?` &middot; Expires ${c(_(n.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${W({checked:Boolean(n.active),label:`Toggle voucher ${n.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${c(n.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${c(j0({targetMode:"VOUCHER_ONLY",voucherCode:n.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${c(n.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${c(n.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function yI(i){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Banners</h3>
            <div style="font-size:12px;color:var(--text-muted);">${i.banners.length} promo banner(s) on storefront carousel</div>
          </div>
          <button type="button" id="btn-new-banner" class="btn btn-sm btn-primary">+ New Banner</button>
        </div>

        <!-- Banners List -->
        ${i.banners.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No carousel banners configured yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${i.banners.map((n)=>`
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
                                  ${W({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${c(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${c(j0({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${c(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${c(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function fI(i){let n=a(i),u=Ti.some((v)=>v.value===n.targetMode)?n.targetMode:"ITEM",I=Array.isArray(i.catalogItems)?i.catalogItems:[],s=Array.isArray(i.banners)?i.banners:[],y=Array.isArray(i.vouchers)?i.vouchers:[],f=String(n.itemSearch||"").trim().toLowerCase(),d=f?I.filter((v)=>String(v?.name||"").toLowerCase().includes(f)):I,p=d.length>0?d.slice(0,60).map((v)=>({value:v.name,label:`${v.name} (${v.tokenCost} tok)`})):[{value:"",label:I.length===0?"Catalog not loaded yet":"No matching catalog items"}],o=[{value:"1",label:"First Active Banner (1)"},...s.map((v)=>({value:v.id,label:`#${v.sortOrder} · ${v.title}${v.enabled?"":" (DISABLED)"}`}))],r=new Set;for(let v of I){let N=String(v?.categoryId||v?.category||"").trim().toLowerCase();if(N)r.add(N)}let k=[{value:"",label:"All Categories"},...Array.from(r).sort().map((v)=>({value:v,label:v.charAt(0).toUpperCase()+v.slice(1)}))],O=[...y].sort((v,N)=>Number(Boolean(N?.active))-Number(Boolean(v?.active))),x=[{value:"",label:"No voucher"},...O.map((v)=>{let N=v.discountType==="PERCENT"?`${v.discountValue}%`:A(v.discountValue);return{value:v.code,label:`${v.code} (${N})${v.active?"":" · INACTIVE"}`}})],h=Qi(n.voucherCode);if(h&&!x.some((v)=>v.value===h))x.push({value:h,label:`${h} (Custom)`});let l=j0(n),z="";if(u==="ITEM")z=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${c(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${H({id:"lg-item-select",options:p,value:n.itemName||p[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${c(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")z=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${H({id:"lg-banner-select",options:o,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")z=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${H({id:"lg-category-select",options:k,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${c(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${H({id:"lg-sort-select",options:Ru,value:n.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else z=`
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
          ${X({options:Ti,value:u,action:"lg-mode"})}
        </div>

        ${z}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${H({id:"lg-voucher-select",options:x,value:h,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${c(n.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${u==="ITEM"?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${W({id:"lg-switch-checkout",checked:Boolean(n.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${c(l)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${c(l)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function oI(i){let n=O0(),u=i.vapid||{configured:!1,publicKey:""},I=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,s=Boolean(i.localPushEndpoint);return`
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
            ${W({id:"switch-store-theme",checked:n==="light",label:"Light Theme"})}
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
                ${!u.configured?"Server VAPID keys not configured":!I?"Browser PushManager unavailable":s?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${W({id:"switch-push-device",checked:s,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!I||Boolean(i.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${i.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':i.pushSubscriptions.map((y)=>{let f=i.localPushEndpoint&&y.endpoint===i.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${c(y.deviceLabel)}</strong>
                                      ${f?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${c(y.lastUsedAt?U0(y.lastUsedAt):U0(y.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${c(y.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var cI=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function Gi(i){let n=String(i||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function dI(i){let n=i.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(n.event||"default").toLowerCase(),I=n.fxEnabled!==!1;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${c(u.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${cI.map((s)=>{let y=u===s.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${c(s.value)}"
                  class="theme-option-card ${y?"is-selected":""}"
                  aria-pressed="${y?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${s.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${s.icon} ${c(s.label)}</strong>
                    ${y?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${c(s.desc)}</div>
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
          ${W({id:"switch-sf-theme-fx",checked:I,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function OI(i){let n=Array.isArray(i.minecoinProducts)?i.minecoinProducts:[],u=n.filter((I)=>I.active&&I.availabilityStatus==="AVAILABLE").length;return`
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

        ${i.minecoinsError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${c(i.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:n.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.map((I)=>{let s=I.originalPrice>I.rupiahPrice&&I.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${I.resolvedImageUrl?`<img src="${c(I.resolvedImageUrl)}" alt="${c(I.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${c(I.name)}</strong>
                                        ${I.badge?`<span class="badge badge-accent">${c(I.badge)}</span>`:""}
                                        ${Gi(I.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${I.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${V(I.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${A(I.rupiahPrice)}</strong>
                                        ${s?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${A(I.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${W({checked:Boolean(I.active&&I.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${I.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${c(I.id)}"`})}
                                    <button type="button" data-mc-edit="${c(I.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${c(I.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function pI(i){let n=Array.isArray(i.adminHiveItems)?i.adminHiveItems:[],u=i.adminHiveSummary||{total:n.length,active:n.filter((o)=>o.active&&o.availabilityStatus==="AVAILABLE").length,expired:n.filter((o)=>o.availabilityStatus==="EXPIRED").length,soldOut:n.filter((o)=>o.availabilityStatus==="SOLD_OUT").length,hidden:n.filter((o)=>o.availabilityStatus==="HIDDEN").length,customized:n.filter((o)=>o.hasCustomImage||o.customName||o.customCategory||o.customNote).length},I=i.hiveCatalogFilter||"ALL",s=String(i.hiveCatalogSearch||"").trim().toLowerCase(),y=Number(i.hiveCatalogLimit)||24,f=n.filter((o)=>{if(I==="AVAILABLE"&&!(o.active&&o.availabilityStatus==="AVAILABLE"))return!1;if(I==="EXPIRED"&&o.availabilityStatus!=="EXPIRED")return!1;if(I==="SOLD_OUT"&&o.availabilityStatus!=="SOLD_OUT")return!1;if(I==="HIDDEN"&&o.availabilityStatus!=="HIDDEN")return!1;if(I==="CUSTOMIZED"&&!(o.hasCustomImage||o.customName||o.customCategory||o.customNote))return!1;if(s){if(!`${o.name} ${o.displayName||""} ${o.category} ${o.effectiveCategory||""} ${o.customNote||""}`.toLowerCase().includes(s))return!1}return!0}),d=f.slice(0,y),p=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${f.length} shown</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input
            id="input-hive-catalog-search"
            type="search"
            class="field-input"
            value="${c(i.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${X({options:p,value:I,action:"hive-cat-filter"})}
        </div>

        ${i.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${c(i.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:d.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${d.map((o)=>{let r=Boolean(o.hasCustomImage||o.customName||o.customCategory||o.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!o.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${o.resolvedImageUrl?`<img src="${c(o.resolvedImageUrl)}" alt="${c(o.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${c(o.displayName)}</strong>
                                      ${Gi(o.availabilityStatus)}
                                      ${r?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${o.customName?`<span class="mono">Hive: ${c(o.name)}</span> &middot; `:""}
                                      <span>${c(o.effectiveCategory)}</span> &middot;
                                      <span class="mono">${V(o.tokenCost)} tok</span> &middot;
                                      <span class="mono">${A(o.rupiahPrice)}</span>
                                      ${o.soldCount>0?` &middot; ${V(o.soldCount)} sold`:""}
                                    </div>
                                    ${o.deactivatedAt&&o.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${c(_(o.deactivatedAt))}</div>`:""}
                                    ${o.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${c(o.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${c(o.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                   </div>`}

        ${f.length>d.length?`<button type="button" id="btn-hive-catalog-more" class="btn btn-sm btn-secondary">
                     Show more (${f.length-d.length} remaining)
                   </button>`:""}
      </div>
    `}function Zi(i){let n=Math.max(0,Math.floor(Number(i)||0)),u=Math.floor(n/86400),I=Math.floor(n%86400/3600),s=Math.floor(n%3600/60);if(u>0)return`${u}d ${I}h`;if(I>0)return`${I}h ${s}m`;return`${s}m ${n%60}s`}function wi(i){let n=String(i.level||"info").toLowerCase(),u=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",I=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",s=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",y="";try{y=new Date(i.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{y=String(i.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${c(y)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${I};color:${s};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${c(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${c(i.message||"")}</span>
    </div>`}function hI(i){let n=Array.isArray(i.serverLogs)?i.serverLogs:[],u=i.serverLogsLevel||"all",I=(i.serverLogsQuery||"").trim().toLowerCase(),s=Boolean(i.serverLogsLive),y=i.serverLogsMeta||null,f=n.filter((p)=>{if(u!=="all"&&String(p.level||"info").toLowerCase()!==u)return!1;if(I&&!String(p.message||"").toLowerCase().includes(I))return!1;return!0}),d=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${s?"badge-success":"badge-muted"}">${s?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${y?`Uptime ${c(Zi(y.uptimeSec))} · RAM ${c(String(y.memoryMb??"-"))} MB · ${c(String(y.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" id="btn-logs-toggle-live" class="btn btn-sm ${s?"btn-danger":"btn-primary"}">${s?"Pause Live":"Start Live"}</button>
            <button type="button" id="btn-logs-refresh" class="btn btn-sm btn-secondary">Refresh</button>
            <button type="button" id="btn-logs-copy" class="btn btn-sm btn-secondary">Copy</button>
            <button type="button" id="btn-logs-clear" class="btn btn-sm btn-ghost">Clear</button>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${X({options:d,value:u,action:"logs-level"})}
          </div>
          <input
            id="input-logs-search"
            type="search"
            class="field-input mono"
            value="${c(i.serverLogsQuery||"")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${i.serverLogsError?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${c(i.serverLogsError)}</div>`:""}

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${f.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${i.serverLogsLoading?"Loading server logs...":n.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:f.map(wi).join("")}
        </div>
      </div>
    `}function xI(i){let n=i.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},u=Array.isArray(n.itemNames)?n.itemNames:[],I=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},s=new Set(u.map((O)=>String(O).toLowerCase())),y=Array.isArray(i.adminHiveItems)&&i.adminHiveItems.length>0?i.adminHiveItems.filter((O)=>O.active):Array.isArray(i.catalogItems)?i.catalogItems:[],f=new Map(y.map((O)=>[String(O.name||"").toLowerCase(),O])),d=String(i.hiveSaleSearch||"").trim().toLowerCase(),p=d?y.filter((O)=>String(O.name||"").toLowerCase().includes(d)):y,o=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],r=[20,25,33,50],k=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0)));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Sale (Display Harga Normal &amp; Diskon Event)</h3>
              <span class="badge ${n.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${n.enabled&&u.length>0?`LIVE · -${k}% (${u.length} item)`:"OFF"}
              </span>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Khusus tampilan frontend saja (harga asli backend/QRIS tetap 100% dari token hasil sync gibot, mis. 7 tok / 15 tok).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${W({id:"switch-hive-sale-showcase",checked:n.showShowcase!==!1,label:"Etalase Promo"})}
            ${W({id:"switch-hive-sale-enabled",checked:Boolean(n.enabled),label:"Enable Hive Event Sale"})}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${c(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${o.map((O)=>`<button type="button" data-hive-sale-preset-name="${c(O)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${c(O)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${k}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${r.map((O)=>`<button type="button" data-hive-sale-preset-pct="${O}" class="btn btn-sm ${k===O?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${O}%</button>`).join("")}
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
              value="${c(n.showcaseSubtitle||"")}"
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
                       ${u.map((O)=>{let x=f.get(String(O).toLowerCase())||null,h=x?.tokenCost??null,l=Number(x?.originalPrice)||0,z=Number(x?.rupiahPrice)||0,v=l>0&&k>0&&k<80?Math.round(l/(1-k/100)/1000)*1000:l,N=I[O]??I[Object.keys(I).find((Y)=>Y.toLowerCase()===O.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${c(O)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${h!==null?`Synced: ${h} tok · `:""}${z>0?`Real Zwush: ${A(z)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${c(O)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${N!==""&&Number(N)>0?Number(N):""}"
                                         placeholder="${v>0?`Auto ${v}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${c(O)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item dipilih. Klik "+ Semua Rank" atau pilih item dari daftar di bawah.</div>'}

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${c(i.hiveSaleSearch||"")}"
            placeholder="Cari item Hive untuk ditambahkan (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:160px;overflow-y:auto;padding-top:2px;">
            ${p.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':p.slice(0,60).map((O)=>{let x=s.has(String(O.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${c(O.name)}" class="btn btn-sm ${x?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${x?"✓ ":"+ "}${c(O.displayName||O.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Kosongkan Harga Normal untuk hitung otomatis dari % event. Harga jual asli QRIS tetap dari backend (tidak pernah diubah).
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Diskon Event</button>
        </div>
      </div>
    `}function Ui(i){let{state:n}=i,u=n.storeSubTab,I=u==="catalog"||u==="promos"||u==="system"||u==="all"?u:"all",s=[{key:"catalog",label:"Katalog & Akun"},{key:"promos",label:"Promo & Tema"},{key:"system",label:"Log & Sistem"},{key:"all",label:"Semua"}],y=I==="catalog"||I==="all",f=I==="promos"||I==="all",d=I==="system"||I==="all";return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Toko &amp; Pengaturan</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Kelola katalog Hive &amp; Minecoins, akun gift, tema musiman, promo, voucher, dan log server</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${m.refresh}<span>Muat Ulang</span>
          </button>
        </div>

        <div class="vault-subnav no-scrollbar" role="tablist" aria-label="Bagian Toko">
          ${s.map((p)=>`
                    <button
                      type="button"
                      role="tab"
                      aria-selected="${I===p.key?"true":"false"}"
                      data-store-subtab="${p.key}"
                      class="btn btn-sm ${I===p.key?"btn-primary":"btn-ghost"}"
                      style="min-height:32px;padding:0 13px;border-radius:10px;"
                    >${c(p.label)}</button>
                  `).join("")}
        </div>

        ${y?`
                  ${uI(n)}
                  ${OI(n)}
                  ${pI(n)}
                `:""}

        ${f?`
                  ${dI(n)}
                  ${xI(n)}
                  <div class="grid-2">
                    ${sI(n)}
                    ${yI(n)}
                  </div>
                  ${fI(n)}
                `:""}

        ${d?`
                  ${II(n)}
                  ${hI(n)}
                  ${oI(n)}
                `:""}
      </div>
    `}function kI(i){G(`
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
        `,async(n)=>{let u=n.querySelector("#ms-login-status");try{let I=await E("/api/accounts/login",{});if(!n.isConnected)return;let s=I.fullUrl||I.verificationUri||"https://www.microsoft.com/link",y=typeof I.loginBrowserUrl==="string"&&I.loginBrowserUrl?I.loginBrowserUrl:"";u.innerHTML=`
                  ${y?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${c(y)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${c(I.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${c(s)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${y?"btn-secondary":"btn-primary"}">${y?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(y),g("Proxied login link copied","success")}catch{g("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(I.userCode||""),g("Device code copied","success")}catch{g("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await j(i),i.render(),K(),g("Accounts refreshed","success")})}catch(I){if(!n.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${c(I?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function _i(i,n){let u=Boolean(i),I=i?.discountType||"PERCENT",s=i?Boolean(i.active):!0,y=d0(i?.expiresAt),f=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?`Edit Voucher ${c(i.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${c(i?.code||"")}" ${u?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${X({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:I,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${I==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${c(i?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${i?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${c(y)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${W({id:"v-active-switch",checked:s,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;G(f,(d)=>{let p=d.querySelector("#v-val-label");D(d,"v-type",(o)=>{if(I=o,p)p.textContent=I==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),d.querySelector("#v-active-switch")?.addEventListener("click",(o)=>{s=!s,o.currentTarget.setAttribute("aria-checked",s?"true":"false")}),d.querySelector("#voucher-modal-form")?.addEventListener("submit",async(o)=>{o.preventDefault();let r=d.querySelector("#v-code").value.trim().toUpperCase(),k=Number(d.querySelector("#v-val").value),O=d.querySelector("#v-max").value.trim(),x=d.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(r)){g("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(I==="PERCENT"&&(k<1||k>90)){g("Percentage discount must be 1–90%","error");return}if(I==="FLAT"&&k<1000){g("Flat discount must be at least Rp 1.000","error");return}let h={discountType:I,discountValue:k,maxUses:O?Number(O):null,expiresAt:x?new Date(x).toISOString():null},l=d.querySelector("#v-submit");l.disabled=!0;try{if(u)await M(`/api/vouchers/${encodeURIComponent(r)}`,{...h,active:s}),g(`Updated voucher ${r}`,"success");else await E("/api/vouchers",{code:r,...h}),g(`Created voucher ${r}`,"success");K(),await j(n),n.render()}catch(z){g(z?.message||"Failed saving voucher","error"),l.disabled=!1}})})}function Wi(i,n){let u=Boolean(i),I=i?.actionType||"NONE",s=i?Boolean(i.enabled):!0,y=i?.imageUrl?"url":"upload",f=null,d=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],p=(n.state.catalogItems||[]).map((r)=>({value:r.name,label:`${r.name} (${r.tokenCost} tok)`})),o=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${c(i?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${c(i?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${c(i?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${c(i?.ctaLabel||"")}" placeholder="Lihat Item Promo" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${i?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${H({id:"b-action-type",options:d,value:I,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${c(i?.actionValue||"")}" placeholder="${I==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${I==="EVENT_SALE"||I==="NONE"?"disabled":""} />
            ${p.length>0?`<div id="b-item-picker-wrap" style="display:${I==="ITEM"?"block":"none"};margin-top:4px;">
                         ${H({id:"b-item-picker",options:p,value:i?.actionValue||p[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${X({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:y,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${y==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${y==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${c(i?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${W({id:"b-enabled-switch",checked:s,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;G(o,(r)=>{let k=r.querySelector("#b-item-picker-wrap"),O=r.querySelector("#b-action-val"),x=r.querySelector("#b-img-upload-box"),h=r.querySelector("#b-img-url-box"),l=U(r,(z,v)=>{if(z==="set-banner-act"){if(I=v,k)k.style.display=I==="ITEM"?"block":"none";if(O){let N=I==="NONE"||I==="EVENT_SALE";if(O.disabled=N,O.placeholder=I==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",N)O.value=""}}else if(z==="pick-banner-item"&&O)O.value=v});return D(r,"b-img-mode",(z)=>{if(y=z,x)x.style.display=y==="upload"?"block":"none";if(h)h.style.display=y==="url"?"block":"none"}),r.querySelector("#b-img-file")?.addEventListener("change",async(z)=>{let v=z.target.files?.[0];if(!v){f=null;return}try{f=await Cn(v),g(`Image ready (${Math.round(v.size/1024)} KB)`,"info")}catch(N){f=null,z.target.value="",g(N?.message||"Invalid image","error")}}),r.querySelector("#b-enabled-switch")?.addEventListener("click",(z)=>{s=!s,z.currentTarget.setAttribute("aria-checked",s?"true":"false")}),r.querySelector("#banner-modal-form")?.addEventListener("submit",async(z)=>{z.preventDefault();let v={title:r.querySelector("#b-title").value.trim(),subtitle:r.querySelector("#b-subtitle").value.trim()||null,badge:r.querySelector("#b-badge").value.trim()||null,ctaLabel:r.querySelector("#b-cta").value.trim()||null,actionType:I,actionValue:I==="NONE"||I==="EVENT_SALE"?null:O.value.trim()||null,sortOrder:Number(r.querySelector("#b-sort").value)||0,enabled:s};if(y==="upload"){if(f)v.imageBase64=f.imageBase64,v.imageMimetype=f.imageMimetype;else if(!u){g("Please upload a banner image or switch to HTTPS URL","error");return}}else{let Y=r.querySelector("#b-img-url").value.trim();if(Y)v.imageUrl=Y;else if(!u){g("Please enter an https:// image URL","error");return}}let N=r.querySelector("#b-submit");N.disabled=!0;try{if(u)await M(`/api/banners/${encodeURIComponent(i.id)}`,v),g("Banner updated","success");else await E("/api/banners",v),g("Banner created","success");K(),await j(n),n.render()}catch(Y){g(Y?.message||"Failed saving banner","error"),N.disabled=!1}}),l})}async function rI(i){let{state:n}=i;if(!("serviceWorker"in navigator)||!("PushManager"in window)){g("Web Push is not supported in this browser","error");return}n.pushBusy=!0,i.render();try{let u=await navigator.serviceWorker.ready,I=await u.pushManager.getSubscription();if(I){let s=I.endpoint;await I.unsubscribe();let y=n.pushSubscriptions.find((f)=>f.endpoint===s);if(y)await u0(`/api/admin/push/subscriptions/${encodeURIComponent(y.id)}`);n.localPushEndpoint=null,g("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){g("Notification permission denied by browser","warning");return}let y=n.vapid?.publicKey;if(!y){g("VAPID public key is not configured on backend","error");return}let f=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:eu(y)}),d=ji(f.getKey("p256dh")),p=ji(f.getKey("auth"));await E("/api/admin/push/subscribe",{endpoint:f.endpoint,keys:{p256dh:d,auth:p},deviceLabel:nI(),userAgent:navigator.userAgent}),n.localPushEndpoint=f.endpoint,g("Web Push enabled on this device","success")}await j(i)}catch(u){g(u?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,i.render()}}async function lI(i,n,u){let I=u.state.accounts.find((s)=>s.id===i);if(!I)return;if(n==="refresh"){try{await E(`/api/accounts/${encodeURIComponent(i)}/refresh`,{}),g(`Refreshed ${I.gamertag}`,"success"),await j(u),u.render()}catch(s){g(s?.message||`Failed refreshing ${I.gamertag}`,"error")}return}if(n==="toggle"){let s=I.status==="DISABLED"?"ACTIVE":"DISABLED";try{await M(`/api/accounts/${encodeURIComponent(i)}`,{status:s}),g(`${I.gamertag} set to ${s}`,"success"),await j(u),u.render()}catch(y){g(y?.message||"Failed updating account status","error")}return}if(n==="retire"){L({title:`Archive ${I.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:s})=>{await E(`/api/accounts/${encodeURIComponent(i)}/retire`,s?{note:s}:{}),g(`${I.gamertag} archived (RETIRED)`,"info"),await j(u),u.render()}});return}if(n==="ban")L({title:`Ban ${I.gamertag} (BANNED)?`,message:`Marks ${I.gamertag} BANNED, zeros its token balance (${I.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:s})=>{await E(`/api/accounts/${encodeURIComponent(i)}/ban`,s?{note:s}:{}),g(`${I.gamertag} marked BANNED`,"info"),await j(u),u.render()}})}function Li(i,n){let u=i.querySelector("#store-view-root");if(!u)return()=>{};u.querySelectorAll("[data-store-subtab]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-store-subtab")||"catalog";if(n.state.storeSubTab!==x)n.state.storeSubTab=x,n.render()})});let I=()=>{let O=a(n.state),x=j0(O),h=u.querySelector("#lg-url-preview");if(h)h.textContent=x;let l=u.querySelector("#btn-lg-open");if(l)l.setAttribute("href",x)},s=U(u,(O,x)=>{let h=a(n.state);if(O==="lg-set-item"){h.itemName=x||"",h._itemEdited=!0;let l=u.querySelector("#lg-item-input");if(l)l.value=h.itemName;I()}else if(O==="lg-set-banner")h.bannerId=x||"1",I();else if(O==="lg-set-category")h.category=x||"",I();else if(O==="lg-set-sort")h.sort=x||"",I();else if(O==="lg-set-voucher"){h.voucherCode=x||"";let l=u.querySelector("#lg-voucher-input");if(l)l.value=h.voucherCode;I()}});D(u,"lg-mode",(O)=>{let x=a(n.state);x.targetMode=O||"ITEM",n.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(O)=>{let x=a(n.state),h=O.target.selectionStart,l=O.target.selectionEnd;x.itemSearch=O.target.value,n.render();let z=i.querySelector("#lg-item-search");if(z){if(z.focus(),h!==null&&l!==null)z.setSelectionRange(h,l)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(O)=>{let x=a(n.state);x.itemName=O.target.value,x._itemEdited=!0,I()}),u.querySelector("#lg-search-input")?.addEventListener("input",(O)=>{let x=a(n.state);x.searchQuery=O.target.value,I()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(O)=>{let x=a(n.state);x.voucherCode=O.target.value,I()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let O=a(n.state);O.openCheckout=!O.openCheckout,n.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let O=j0(a(n.state));qi(O,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=Xi(n.state),n.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-copy-store-url");if(x)qi(x,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await j(n),n.render(),g("Store settings synced","success")}catch(O){g(O?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let O=await E("/api/accounts/refresh-all?includeArchived=true",{});g(`Refreshed ${O.refreshed??0} account(s)${O.failed?` (${O.failed} failed)`:""}`,"success"),await j(n)}catch(O){g(O?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{kI(n)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),u.querySelectorAll("[data-acc-act]").forEach((O)=>{O.addEventListener("click",()=>{lI(O.getAttribute("data-acc-id"),O.getAttribute("data-acc-act"),n)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let O=!n.state.maintenance?.active,x=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let h=await E("/api/admin/maintenance",{active:O,reason:x});n.state.maintenance=h.maintenance,n.render(),g(`Maintenance mode ${O?"ON":"OFF"}`,O?"warning":"success")}catch(h){g(h?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let O=Boolean(n.state.maintenance?.active),x=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let h=await E("/api/admin/maintenance",{active:O,reason:x});n.state.maintenance=h.maintenance,n.render(),g("Maintenance reason saved","success")}catch(h){g(h?.message||"Failed saving reason","error")}});let y=async(O)=>{let x=Math.trunc(Number(O));if(!Number.isFinite(x)||x<0||x>90){g("Discount must be 0% to 90%","error");return}try{let h=await E("/api/vouchers/discount",{percent:x});n.state.globalDiscount=Number(h.discountPercent??x),n.render(),g(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(h){g(h?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((O)=>{O.addEventListener("click",()=>{y(O.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(O)=>{O.preventDefault();let x=u.querySelector("#input-custom-discount")?.value;y(x)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(O)=>{let x=O.currentTarget;x.disabled=!0;try{let h=await C("/api/catalog/sync");g(h.message||"Catalog sync started","success")}catch(h){g(h?.message||"Catalog sync failed","error")}finally{x.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(O)=>{let x=O.currentTarget;x.disabled=!0;try{await E("/api/catalog/sync-marketplace",{}),g("Marketplace images enriched","success"),await j(n),n.render()}catch(h){g(h?.message||"Marketplace sync failed","error")}finally{x.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>_i(null,n)),u.querySelectorAll("[data-voucher-edit]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-voucher-edit"),h=n.state.vouchers.find((l)=>l.code===x);if(h)_i(h,n)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((O)=>{O.addEventListener("click",async()=>{let x=O.getAttribute("data-voucher-code"),h=n.state.vouchers.find((l)=>l.code===x);if(!h)return;try{await M(`/api/vouchers/${encodeURIComponent(x)}`,{active:!h.active}),g(`Voucher ${x} ${!h.active?"activated":"deactivated"}`,"success"),await j(n),n.render()}catch(l){g(l?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-voucher-del");L({title:`Delete Voucher ${x}?`,message:`Permanently deletes voucher ${x} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await u0(`/api/vouchers/${encodeURIComponent(x)}`),g(`Voucher ${x} deleted`,"info"),await j(n),n.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>Wi(null,n)),u.querySelectorAll("[data-banner-edit]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-banner-edit"),h=n.state.banners.find((l)=>l.id===x);if(h)Wi(h,n)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((O)=>{O.addEventListener("click",async()=>{let x=O.getAttribute("data-banner-id"),h=n.state.banners.find((l)=>l.id===x);if(!h)return;try{await M(`/api/banners/${encodeURIComponent(x)}`,{enabled:!h.enabled}),g(`Banner "${h.title}" ${!h.enabled?"enabled":"disabled"}`,"success"),await j(n),n.render()}catch(l){g(l?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-banner-del"),h=n.state.banners.find((l)=>l.id===x);L({title:`Delete Banner "${h?.title||x}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await u0(`/api/banners/${encodeURIComponent(x)}`),g("Banner deleted","info"),await j(n),n.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{cn(O0()==="light"?"dark":"light"),n.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(O)=>{O.preventDefault();let x=u.querySelector("#pin-current").value.trim(),h=u.querySelector("#pin-next").value.trim(),l=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(x)||!/^\d{4,8}$/.test(h)){g("PIN must be 4 to 8 digits","error");return}if(h!==l){g("New PIN and confirmation do not match","error");return}let z=u.querySelector("#btn-change-pin");z.disabled=!0;try{await E("/api/admin/auth/change-pin",{currentPin:x,newPin:h}),g("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(v){g(v?.message||"Failed changing PIN","error")}finally{z.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{rI(n)}),u.querySelectorAll("[data-push-del]").forEach((O)=>{O.addEventListener("click",async()=>{let x=O.getAttribute("data-push-del");try{await u0(`/api/admin/push/subscriptions/${encodeURIComponent(x)}`),g("Removed push subscription","info"),await j(n),n.render()}catch(h){g(h?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(O)=>{let x=O.currentTarget;x.disabled=!0;try{let h=await E("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});g(`Test push dispatched (${h.sent??0} sent, ${h.failed??0} failed)`,"success")}catch(h){g(h?.message||"Failed sending test push","error")}finally{x.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((O)=>{O.addEventListener("click",async()=>{let x=O.getAttribute("data-sf-theme-event")||"default",h=n.state.storefrontTheme?.fxEnabled!==!1;try{let l=await E("/api/admin/theme",{event:x,fxEnabled:h});n.state.storefrontTheme=l.theme||{event:x,fxEnabled:h},n.render(),g(`Storefront theme set to ${x.toUpperCase()}`,"success")}catch(l){g(l?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let O=n.state.storefrontTheme?.event||"default",x=n.state.storefrontTheme?.fxEnabled===!1;try{let h=await E("/api/admin/theme",{event:O,fxEnabled:x});n.state.storefrontTheme=h.theme||{event:O,fxEnabled:x},n.render(),g(`Storefront particle FX ${x?"enabled":"disabled"}`,"success")}catch(h){g(h?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>Ji(null,n)),u.querySelectorAll("[data-mc-edit]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-mc-edit"),h=(n.state.minecoinProducts||[]).find((l)=>l.id===x);if(h)Ji(h,n)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((O)=>{O.addEventListener("click",async()=>{let x=O.getAttribute("data-mc-id"),h=(n.state.minecoinProducts||[]).find((z)=>z.id===x);if(!h)return;let l=!(h.active&&h.availabilityStatus==="AVAILABLE");try{await M(`/api/admin/catalog/minecoins/${encodeURIComponent(x)}`,{active:l,availabilityStatus:l?"AVAILABLE":"HIDDEN"}),g(`Minecoins "${h.name}" ${l?"published":"hidden"}`,"success"),await j(n),n.render()}catch(z){g(z?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-mc-del"),h=(n.state.minecoinProducts||[]).find((l)=>l.id===x);L({title:`Delete Minecoins "${h?.name||x}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await u0(`/api/admin/catalog/minecoins/${encodeURIComponent(x)}`),g("Minecoins product deleted","info"),await j(n),n.render()}})})}),D(u,"hive-cat-filter",(O)=>{n.state.hiveCatalogFilter=O||"ALL",n.state.hiveCatalogLimit=24,n.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(O)=>{let x=O.target.selectionStart,h=O.target.selectionEnd;n.state.hiveCatalogSearch=O.target.value,n.state.hiveCatalogLimit=24,n.render();let l=i.querySelector("#input-hive-catalog-search");if(l){if(l.focus(),x!==null&&h!==null)l.setSelectionRange(x,h)}}),u.querySelector("#btn-hive-catalog-more")?.addEventListener("click",()=>{n.state.hiveCatalogLimit=(Number(n.state.hiveCatalogLimit)||24)+36,n.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-hive-item-edit"),h=(n.state.adminHiveItems||[]).find((l)=>l.id===x);if(h)$I(h,n)})});let f=null,d=!1,p=!1,o=()=>{let O=u.querySelector("#server-logs-terminal"),x=u.querySelector("#logs-meta-line"),h=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],l=n.state.serverLogsLevel||"all",z=(n.state.serverLogsQuery||"").trim().toLowerCase(),v=h.filter((N)=>{if(l!=="all"&&String(N.level||"info").toLowerCase()!==l)return!1;if(z&&!String(N.message||"").toLowerCase().includes(z))return!1;return!0});if(x&&n.state.serverLogsMeta){let N=n.state.serverLogsMeta;x.textContent=`Uptime ${Zi(N.uptimeSec)} · RAM ${N.memoryMb??"-"} MB · ${N.totalBuffered??h.length} lines buffered (secrets redacted)`}if(O){let N=O.scrollHeight-O.scrollTop-O.clientHeight<48;if(O.innerHTML=v.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${h.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:v.map(wi).join(""),N)O.scrollTop=O.scrollHeight}},r=async({incremental:O=!1}={})=>{if(d||p)return;p=!0;try{let x=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],h=O&&x.length>0?x[x.length-1].id||0:0,l=new URLSearchParams({limit:"300"});if(h>0)l.set("after",String(h));let z=await C(`/api/admin/logs?${l.toString()}`);if(d)return;let v=Array.isArray(z.logs)?z.logs:[];if(O&&h>0){if(v.length>0){let N=[...x,...v];n.state.serverLogs=N.length>600?N.slice(N.length-600):N}}else n.state.serverLogs=v;n.state.serverLogsMeta={latestId:z.latestId||0,totalBuffered:z.totalBuffered??n.state.serverLogs.length,uptimeSec:z.uptimeSec??0,memoryMb:z.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,o()}catch(x){if(!d){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=x?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,f)clearInterval(f),f=null;n.render()}}finally{p=!1}};if(n.state.serverLogsLive)r({incremental:n.state.serverLogs.length>0}),f=setInterval(()=>{if(document.visibilityState==="visible")r({incremental:!0})},2500);D(u,"logs-level",(O)=>{n.state.serverLogsLevel=O||"all",n.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(O)=>{n.state.serverLogsQuery=O.target.value,o()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await r({incremental:!1}),!d)n.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let O=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(O.length===0){g("No logs to copy","info");return}let x=O.map((l)=>`[${l.timestamp}] [${String(l.level||"info").toUpperCase()}] ${l.message}`).join(`
`),h=await copyText(x);g(h?`Copied ${O.length} log line(s)`:"Clipboard blocked",h?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await E("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;g("Server log buffer cleared","info"),n.render()}catch(O){g(O?.message||"Failed clearing server logs","error")}});let k=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};return n.state.hiveEventSale};return u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let O=k();O.enabled=!O.enabled,n.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let O=k();O.showShowcase=O.showShowcase===!1,n.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(O)=>{k().eventName=O.target.value}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(O)=>{k().showcaseSubtitle=O.target.value}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{k().showcaseSubtitle="",n.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(O)=>{let x=Math.max(0,Math.min(80,Math.round(Number(O.target.value)||0)));k().discountPercent=x}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((O)=>{O.addEventListener("click",()=>{k().eventName=O.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",n.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((O)=>{O.addEventListener("click",()=>{k().discountPercent=Number(O.getAttribute("data-hive-sale-preset-pct"))||33,n.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(O)=>{let x=O.target.selectionStart,h=O.target.selectionEnd;n.state.hiveSaleSearch=O.target.value,n.render();let l=i.querySelector("#input-hive-sale-search");if(l){if(l.focus(),x!==null&&h!==null)l.setSelectionRange(x,h)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((O)=>{O.addEventListener("input",(x)=>{let h=O.getAttribute("data-hive-sale-item-price")||"";if(!h)return;let l=k(),z=Math.round(Number(x.target.value)||0);if(z>=1000)l.itemDisplayPrices[h]=z;else delete l.itemDisplayPrices[h]})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let O=k(),h=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((v)=>v.active):n.state.catalogItems||[]).filter((v)=>/\b(rank|upgrade)\b/i.test(String(v.name||""))||String(v.categoryId||"").toLowerCase()==="rank").map((v)=>v.name),l=new Set((O.itemNames||[]).map((v)=>v.toLowerCase())),z=[...O.itemNames||[]];for(let v of h)if(!l.has(v.toLowerCase()))z.push(v),l.add(v.toLowerCase());O.itemNames=z,n.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let O=k();O.itemNames=[],O.itemDisplayPrices={},n.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-hive-sale-toggle-item")||"";if(!x)return;let h=k(),l=Array.isArray(h.itemNames)?[...h.itemNames]:[],z=l.findIndex((v)=>v.toLowerCase()===x.toLowerCase());if(z>=0)l.splice(z,1),delete h.itemDisplayPrices[x];else l.push(x);h.itemNames=l,n.render()})}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(O)=>{let x=O.currentTarget,h=k(),l=(u.querySelector("#input-hive-sale-name")?.value||h.eventName||"Hive Event Sale").trim(),z=String(u.querySelector("#input-hive-sale-subtitle")?.value??h.showcaseSubtitle??"").trim().slice(0,180),v=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??h.discountPercent)||0))),N={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((Y)=>{let Q=Y.getAttribute("data-hive-sale-item-price")||"",w=Math.round(Number(Y.value)||0);if(Q&&w>=1000)N[Q]=w}),x.disabled=!0;try{let Y=await E("/api/admin/hive-sale",{enabled:Boolean(h.enabled),showShowcase:h.showShowcase!==!1,eventName:l||"Hive Event Sale",showcaseSubtitle:z,discountPercent:v,itemNames:Array.isArray(h.itemNames)?h.itemNames:[],itemDisplayPrices:N});n.state.hiveEventSale=Y.hiveSale||{...h,showShowcase:h.showShowcase!==!1,eventName:l,showcaseSubtitle:z,discountPercent:v,itemDisplayPrices:N},g(n.state.hiveEventSale.enabled?`Hive Event Sale aktif: ${l} (-${v}%)`:"Hive Event Sale dinonaktifkan","success"),await j(n),n.render()}catch(Y){g(Y?.message||"Gagal menyimpan Hive Event Sale","error"),x.disabled=!1}}),()=>{if(d=!0,f)clearInterval(f),f=null;s()}}function Ji(i,n){let u=Boolean(i),I=i?.availabilityStatus||"AVAILABLE",s=i?.imageUrl?"url":"upload",y=null,f=!1,d=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],p=`
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Minecoins Product":"Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${c(i?.name||"")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Minecoins Amount</span>
            <input id="mc-amount" type="number" min="1" max="1000000" class="field-input mono" value="${i?.minecoinAmount??1720}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Zwush Price (Rp)</span>
            <input id="mc-price" type="number" min="1000" class="field-input mono" value="${i?.rupiahPrice??125000}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Official Retail (Rp)</span>
            <input id="mc-orig" type="number" min="0" class="field-input mono" value="${i?.originalPrice??0}" placeholder="Optional" />
          </label>
        </div>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge (optional)</span>
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${c(i?.badge||"")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${i?.sortOrder??0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${H({id:"mc-status-select",options:d,value:I,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${c(i?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${X({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:s,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${s==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${s==="url"?"block":"none"};">
            <input id="mc-img-url" type="url" class="field-input" value="${c(i?.imageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${i?.resolvedImageUrl?`<img src="${c(i.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`:'<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>'}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${u?"Save Product":"Create Product"}</button>
        </div>
      </form>
    `;G(p,(o)=>{let r=U(o,(k,O)=>{if(k==="mc-set-status")I=O||"AVAILABLE"});D(o,"mc-img-mode",(k)=>{s=k,o.querySelector("#mc-img-upload-box").style.display=k==="upload"?"flex":"none",o.querySelector("#mc-img-url-box").style.display=k==="url"?"block":"none"}),o.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{f=!0,y=null;let k=o.querySelector("#mc-img-url");if(k)k.value="";o.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),o.querySelector("#mc-img-file")?.addEventListener("change",async(k)=>{let O=k.target.files?.[0];if(!O)return;try{y=await Cn(O),f=!1,o.querySelector("#mc-img-preview").innerHTML=`<img src="${y.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(x){y=null,g(x?.message||"Invalid image file","error")}}),o.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(k)=>{k.preventDefault();let O=o.querySelector("#mc-name").value.trim(),x=Math.trunc(Number(o.querySelector("#mc-amount").value)),h=Math.trunc(Number(o.querySelector("#mc-price").value)),l=Math.max(0,Math.trunc(Number(o.querySelector("#mc-orig").value)||0)),z=o.querySelector("#mc-badge").value.trim()||null,v=Math.max(0,Math.trunc(Number(o.querySelector("#mc-sort").value)||0)),N=o.querySelector("#mc-desc").value.trim()||null;if(!O||x<1||h<1000){g("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let Y={name:O,minecoinAmount:x,originalPrice:l,rupiahPrice:h,badge:z,description:N,sortOrder:v,availabilityStatus:I,active:I==="AVAILABLE"};if(f)Y.clearImage=!0;else if(s==="upload"&&y)Y.imageBase64=y.imageBase64,Y.imageMimetype=y.imageMimetype;else if(s==="url"){let w=o.querySelector("#mc-img-url").value.trim();if(w)Y.imageUrl=w}let Q=o.querySelector("#mc-submit");Q.disabled=!0;try{if(u)await M(`/api/admin/catalog/minecoins/${encodeURIComponent(i.id)}`,Y),g(`Updated Minecoins "${O}"`,"success");else await E("/api/admin/catalog/minecoins",Y),g(`Created Minecoins "${O}"`,"success");r(),K(),await j(n),n.render()}catch(w){g(w?.message||"Failed saving Minecoins product","error"),Q.disabled=!1}})})}function $I(i,n){let u=i.availabilityStatus||(i.active?"AVAILABLE":"EXPIRED"),I=i.customImageUrl?"url":"upload",s=null,y=!1,f=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],d=`
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${c(i.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${c(i.customName||"")}" placeholder="${c(i.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${c(i.customCategory||"")}" placeholder="${c(i.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${H({id:"hi-status-select",options:f,value:u,action:"hi-set-status"})}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${c(i.customNote||"")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${X({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:I,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${I==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${I==="url"?"block":"none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${c(i.customImageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${i.resolvedImageUrl?`<img src="${c(i.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>'}
            ${i.hasCustomImage?'<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>':""}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;G(d,(p)=>{let o=U(p,(r,k)=>{if(r==="hi-set-status")u=k||"AVAILABLE"});D(p,"hi-img-mode",(r)=>{I=r,p.querySelector("#hi-img-upload-box").style.display=r==="upload"?"flex":"none",p.querySelector("#hi-img-url-box").style.display=r==="url"?"block":"none"}),p.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{y=!0,s=null;let r=p.querySelector("#hi-img-url");if(r)r.value="";p.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),p.querySelector("#hi-img-file")?.addEventListener("change",async(r)=>{let k=r.target.files?.[0];if(!k)return;try{s=await Cn(k),y=!1,p.querySelector("#hi-img-preview").innerHTML=`<img src="${s.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(O){s=null,g(O?.message||"Invalid image file","error")}}),p.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(r)=>{r.preventDefault();let k={customName:p.querySelector("#hi-custom-name").value.trim()||null,customCategory:p.querySelector("#hi-custom-cat").value.trim()||null,customNote:p.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(y)k.clearCustomImage=!0;else if(I==="upload"&&s)k.imageBase64=s.imageBase64,k.imageMimetype=s.imageMimetype;else if(I==="url"){let x=p.querySelector("#hi-img-url").value.trim();if(x)k.customImageUrl=x;else if(i.customImageUrl)k.customImageUrl=null}let O=p.querySelector("#hi-submit");O.disabled=!0;try{await M(`/api/admin/catalog/hive/${encodeURIComponent(i.id)}`,k),g(`Saved customization for "${i.name}"`,"success"),o(),K(),await j(n),n.render()}catch(x){g(x?.message||"Failed saving Hive item customization","error"),O.disabled=!1}})})}var R0=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function gI(i){let n=Math.max(0,Math.floor(Number(i||0)/1000));if(n<60)return`${n}s`;let u=Math.floor(n/60),I=n%60;if(u<60)return I>0?`${u}m ${I}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function e0(i,n){let u=Math.max(0,Math.floor((n-Number(i||n))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;let I=Math.floor(u/60);if(I<60)return`${I}m ago`;let s=Math.floor(I/60);if(s<24)return`${s}h ago`;return`${Math.floor(s/24)}d ago`}function Kn(i){if(!i)return"-";let n=new Date(i);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return i.slice(0,10)}}function zI(i){let n=String(i.action||"").toLowerCase(),u=String(i.section||"").toLowerCase(),I=String(i.stage||"browsing").toLowerCase();if(I==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:i.itemName?`Waiting QRIS payment: ${i.itemName}`:"Waiting for QRIS payment"};if(I==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:i.itemName?`Checkout form: ${i.itemName}`:"Filling checkout form"};if(I==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:i.itemName?`Order completed: ${i.itemName}`:"Viewing completed receipt"};if(I==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&i.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${i.detail}"`};if(n==="filtering_category"&&i.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${i.detail}`};if(u==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:i.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:i.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function r0(i){let{state:n}=i;n.presenceLoading=!0;try{let u=await C("/api/admin/presence");if(u&&u.success)n.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||120,serverTime:u.serverTime||new Date().toISOString()},n.presenceError=null}catch(u){n.presenceError=u?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function _0(i,n){let{state:u}=i,I=n||u.visitorStatsRange||"24h";u.visitorStatsRange=I,u.visitorStatsLoading=!0;try{let s=await C(`/api/admin/presence/stats?range=${encodeURIComponent(I)}`);if(s&&s.success)u.visitorStats={range:s.range||I,uniqueVisitors:Number(s.uniqueVisitors)||0,newVisitors:Number(s.newVisitors)||0,returningVisitors:Number(s.returningVisitors)||0,frequentVisitors:Number(s.frequentVisitors)||0,returnRatePercent:Number(s.returnRatePercent)||0,todayWibUnique:Number(s.todayWibUnique)||0,byDevice:s.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(s.topRegions)?s.topRegions:[],windows:s.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(s.trend)?s.trend:[],frequentList:Array.isArray(s.frequentList)?s.frequentList:[],serverTime:s.serverTime||new Date().toISOString()},u.visitorStatsError=null}catch(s){u.visitorStatsError=s?.message||"Failed loading visitor analytics"}finally{u.visitorStatsLoading=!1}}async function H0(i){let{state:n}=i,u=n.visitorProfileFilter||"all",I=n.visitorProfileSearch||"";n.visitorProfilesLoading=!0;try{let s=new URLSearchParams({filter:u,limit:"80"});if(I.trim())s.set("search",I.trim());let y=await C(`/api/admin/presence/profiles?${s.toString()}`);if(y&&y.success)n.visitorProfiles={knownCount:Number(y.knownCount)||0,guest24hCount:Number(y.guest24hCount)||0,profiles:Array.isArray(y.profiles)?y.profiles:[],serverTime:y.serverTime||new Date().toISOString()},n.visitorProfilesError=null}catch(s){n.visitorProfilesError=s?.message||"Failed loading Last Seen profiles"}finally{n.visitorProfilesLoading=!1}}function Fi(i,n){if(!i||i.length===0)return'<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>';return`
      <div style="display:grid;gap:7px;">
        ${i.map((u)=>`
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${c(u.itemName)}</span>
                        ${t(u.status)}
                        ${n?`<span class="badge badge-warning mono">To: ${c(u.gamertag)}</span>`:""}
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${c(u.id)} &middot; ${c(_(u.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${A(u.totalNominal)}
                    </div>
                  </div>
                `).join("")}
      </div>
    `}async function vI(i){G(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);try{let n=await C(`/api/admin/presence/profiles/${encodeURIComponent(i)}`);if(!n||!n.success||!n.profile){K(),g("Visitor profile not found","error");return}let u=n.profile,I=Array.isArray(n.selfOrders)?n.selfOrders:[],s=Array.isArray(n.giftedOrders)?n.giftedOrders:[],y=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),f=String(u.visitorIds?.[0]||u.profileKey||"").slice(-6).toUpperCase(),d=u.gamertag?u.gamertag:`Guest #${f}`,p=e0(new Date(u.lastSeenAt).getTime(),y);G(`
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${c(d)}</h2>
                      <span class="badge ${u.isPermanent?"badge-success":"badge-neutral"}">
                        ${u.isPermanent?"Permanent Gamertag":"24h Web Guest"}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${c(p)} (${c(_(u.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" id="btn-close-profile-modal" class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${V(u.visitCount)}x</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${c(Kn(u.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR SELF</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${V(u.selfPaidCount)}/${V(u.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${A(u.selfSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${u.giftOrderCount>0?"var(--warning)":"var(--text-primary)"};">${V(u.giftPaidCount)}/${V(u.giftOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${A(u.giftSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">DEVICE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${u.device==="desktop"?"Desktop":"Mobile"} &middot; ${c(u.country||u.region||"ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${V(u.visitorIds?.length||1)} browser${(u.visitorIds?.length||1)>1?"s":""}</div>
                  </div>
                </div>

                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                    <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${V(s.length)})</span>
                    ${u.giftedRecipients?.length?`<span class="badge badge-warning mono">${c(u.giftedRecipients.join(", "))}</span>`:""}
                  </div>
                  ${Fi(s,!0)}
                </div>

                <div>
                  <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                    Purchased for Self (${V(I.length)})
                  </div>
                  ${Fi(I,!1)}
                </div>
              </div>
            `,(o)=>{let r=o.querySelector("#btn-close-profile-modal");if(r)r.addEventListener("click",K)})}catch(n){K(),g(n?.message||"Failed loading profile details","error")}}function VI(i,n){let u=i.liveFilter||"ALL",I=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),s=n.visitors.filter((d)=>{if(u==="CHECKOUT")return d.stage==="checkout"||d.stage==="qris"||d.stage==="done";if(u==="BROWSING")return d.stage==="browsing"||d.stage==="history";if(u==="MOBILE")return d.device==="mobile";if(u==="DESKTOP")return d.device==="desktop";return!0}),y=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],f=s.length===0?`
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
                ${s.map((d)=>{let p=zI(d),o=String(d.sessionId||"").slice(-6).toUpperCase(),r=d.gamertag?d.gamertag:`Visitor #${o}`,k=gI(I-(d.firstSeenAt||I)),O=e0(d.lastSeenAt,I),x=d.device==="desktop"?"Desktop":"Mobile",h=d.storeMode==="minecoins"?"Minecoins":"The Hive",l=`${d.region||"ID"} • ${d.currency||"IDR"}`,z=d.country&&d.country!==d.region?`<span class="badge badge-neutral mono">${c(d.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${p.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${c(r)}</span>
                                  <span class="badge ${p.badgeCls}">${c(p.badge)}</span>
                                  ${d.orderId?`<span class="badge badge-neutral mono">#${c(d.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${c(p.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${c(O)}</div>
                                <div>On site ${c(k)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${c(h)}</span>
                              <span class="badge badge-neutral mono">${c(l)}</span>
                              ${z}
                              <span class="badge badge-neutral">${c(x)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${c(o)}</span>
                            </div>
                          </div>
                        `}).join("")}
              </div>
            `;return`
      ${i.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${c(i.presenceError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${n.totalOnline>0?"var(--success)":"var(--text-primary)"};">${V(n.totalOnline)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${V(n.byDevice?.mobile||0)} mobile &middot; ${V(n.byDevice?.desktop||0)} desktop</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${V((n.byStage?.browsing||0)+(n.byStage?.history||0))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${V(n.byStoreMode?.hive||0)} Hive &middot; ${V(n.byStoreMode?.minecoins||0)} Minecoins</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.checkout||0)>0?"var(--warning)":"var(--text-primary)"};">${V(n.byStage?.checkout||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.qris||0)>0?"var(--success)":"var(--text-primary)"};">${V(n.byStage?.qris||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${V(n.byStage?.done||0)} just completed</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${y.map((d)=>`
                  <button
                    type="button"
                    data-live-filter="${d.key}"
                    class="btn btn-sm btn-pill ${u===d.key?"btn-primary":"btn-secondary"}"
                  >${c(d.label)}</button>
                `).join("")}
      </div>

      ${f}
    `}function AI(i){let n=i.visitorStatsRange||"24h",u=R0.find((l)=>l.key===n)||R0[1],I=i.visitorStats;if(!I&&i.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let s=I||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},y=s.serverTime?new Date(s.serverTime).getTime()||Date.now():Date.now(),f=Array.isArray(s.trend)?s.trend:[],d=Math.max(1,...f.map((l)=>Number(l.uniqueVisitors)||0)),p=f.length>20?5:f.length>12?3:f.length>8?2:1,o=(s.byDevice?.mobile||0)+(s.byDevice?.desktop||0),r=o>0?Math.round((s.byDevice?.mobile||0)/o*100):0,k=o>0?100-r:0,O=Math.max(0,s.uniqueVisitors-s.returningVisitors),x=f.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${f.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${f.map((l,z)=>{let v=Number(l.uniqueVisitors)||0,N=v>0?Math.max(8,Math.round(v/d*100)):3,Y=z===0||z===f.length-1||z%p===0,Q=v>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${c(l.label)}: ${v} unique visitor${v===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${v>0&&f.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${v}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${N}%;border-radius:4px 4px 2px 2px;background:${Q};opacity:${v>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${Y?c(l.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,h=s.frequentList.length===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div style="display:grid;gap:8px;">
                ${s.frequentList.map((l)=>{let z=String(l.visitorId||"").slice(-6).toUpperCase(),v=l.gamertag?l.gamertag:`Guest #${z}`,N=Number(l.visitCount)>=3,Y=e0(new Date(l.lastSeenAt).getTime(),y),Q=Kn(l.firstSeenAt),w=l.country||l.region||"ID",J0=l.device==="desktop"?"Desktop":"Mobile",g0=l.profileKey||l.visitorId;return`
                          <button
                            type="button"
                            data-open-profile="${c(g0)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${c(v)}</span>
                                <span class="badge ${N?"badge-warning":"badge-accent"} mono">${N?"Frequent":"Returning"} &middot; ${V(l.visitCount)}x</span>
                                ${l.qrisCount>0?`<span class="badge badge-success mono">${V(l.qrisCount)} QRIS</span>`:""}
                                ${l.checkoutCount>0?`<span class="badge badge-neutral mono">${V(l.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${c(w)}</span>
                                <span class="badge badge-neutral">${c(J0)}</span>
                                <span class="mono">First seen ${c(Q)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${c(Y)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `}).join("")}
              </div>
            `;return`
      ${i.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${c(i.visitorStatsError)}</div>`:""}

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${R0.map((l)=>`
                <button
                  type="button"
                  data-stats-range="${l.key}"
                  class="btn btn-sm btn-pill ${n===l.key?"btn-primary":"btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${l.label}</button>
              `).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${V(s.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${R0.map((l)=>{let z=Number(s.windows?.[l.key])||0,v=n===l.key;return`
              <button
                type="button"
                data-stats-range="${l.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${v?"var(--accent)":"var(--border-subtle)"};background:${v?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${v?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${l.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${V(z)}</div>
              </button>
            `}).join("")}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${c(u.label)})</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--accent-text);">${V(s.uniqueVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Today WIB: ${V(s.todayWibUnique)}</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">RETURNING (2+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${s.returningVisitors>0?"var(--success)":"var(--text-primary)"};">${V(s.returningVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${s.returnRatePercent}% return rate</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">FREQUENT (3+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${s.frequentVisitors>0?"var(--warning)":"var(--text-primary)"};">${V(s.frequentVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Regular visitors</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${n==="all"?"ONE-TIME (1x)":"NEW VISITORS"}</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${V(n==="all"?O:s.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${r}% mobile &middot; ${k}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${c(u.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${V(f.length?Math.max(...f.map((l)=>l.uniqueVisitors||0)):0)}</span>
        </div>
        ${x}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${c(u.label)})</div>
          ${s.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${s.topRegions.map((l)=>`<span class="badge badge-neutral mono">${c(l.region)} &middot; ${V(l.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${c(u.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${V(s.byDevice?.mobile||0)}</strong> (${r}%)</span>
            <span>Desktop <strong class="mono">${V(s.byDevice?.desktop||0)}</strong> (${k}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${r}%;background:var(--accent);"></div>
            <div style="width:${k}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs Gifted purchases (${c(u.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${V(s.frequentList.length)} shown</span>
        </div>
        ${h}
      </div>
    `}function NI(i){let n=i.visitorProfiles,u=i.visitorProfileFilter||"all",I=i.visitorProfileSearch||"";if(!n&&i.visitorProfilesLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;let s=n||{knownCount:0,guest24hCount:0,profiles:[],serverTime:new Date().toISOString()},y=s.serverTime?new Date(s.serverTime).getTime()||Date.now():Date.now(),f=[{key:"all",label:`All (${V(s.knownCount+s.guest24hCount)})`},{key:"known",label:`Gamertags Permanent (${V(s.knownCount)})`},{key:"guests",label:`Web Guests 24h (${V(s.guest24hCount)})`}],d=s.profiles.length===0?`
              <div class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Players who save their Gamertag are kept permanently with full Self vs Gifted-to-Others order history. Web guests without a Gamertag are kept for 24 hours.
                </div>
              </div>
            `:`
              <div style="display:grid;gap:10px;">
                ${s.profiles.map((p)=>{let o=String(p.visitorIds?.[0]||p.profileKey||"").slice(-6).toUpperCase(),r=p.gamertag?p.gamertag:`Guest #${o}`,k=e0(new Date(p.lastSeenAt).getTime(),y),O=_(p.lastSeenAt),x=Kn(p.firstSeenAt),h=p.country||p.region||"ID",l=p.device==="desktop"?"Desktop":"Mobile",z=p.visitCount>=3?"badge-warning":p.visitCount>=2?"badge-accent":"badge-neutral",v=p.giftedRecipients&&p.giftedRecipients.length>0?p.giftedRecipients.slice(0,3).join(", ")+(p.giftedRecipients.length>3?` +${p.giftedRecipients.length-3}`:""):"";return`
                          <button
                            type="button"
                            data-open-profile="${c(p.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${p.isPermanent?"var(--success)":"var(--border-strong)"};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${c(r)}</span>
                                  <span class="badge ${p.isPermanent?"badge-success":"badge-neutral"}">
                                    ${p.isPermanent?"Permanent":"24h Guest"}
                                  </span>
                                  <span class="badge ${z} mono">${V(p.visitCount)}x visits</span>
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${p.selfOrderCount>0?`<span class="badge badge-success mono">Self: ${V(p.selfPaidCount)}/${V(p.selfOrderCount)} (${A(p.selfSpendIdr)})</span>`:""}
                                  ${p.giftOrderCount>0?`<span class="badge badge-warning mono">For Others: ${V(p.giftOrderCount)} &rarr; ${c(v)}</span>`:""}
                                  ${p.totalOrderCount===0?'<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>':""}
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${c(k)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${c(O)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${c(h)}</span>
                              <span class="badge badge-neutral">${c(l)}</span>
                              <span class="mono">First seen ${c(x)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `}).join("")}
              </div>
            `;return`
      ${i.visitorProfilesError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${c(i.visitorProfilesError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAG PROFILES (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${V(s.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved forever with Self &amp; Gifted orders</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (LAST 24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${V(s.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Auto-cleared after 24h (stats preserved)</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${f.map((p)=>`
                    <button
                      type="button"
                      data-profile-filter="${p.key}"
                      class="btn btn-sm btn-pill ${u===p.key?"btn-primary":"btn-secondary"}"
                    >${c(p.label)}</button>
                  `).join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="input"
          value="${c(I)}"
          placeholder="Search gamertag or guest ID..."
          style="max-width:240px;height:34px;font-size:12.5px;"
        />
      </div>

      ${d}
    `}function Di(i){let{state:n}=i,u=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},I=n.liveSubTab==="stats"?"stats":n.liveSubTab==="profiles"?"profiles":"live",s=n.liveRefreshMs??5000,y=[{ms:5000,label:"5d"},{ms:1e4,label:"10d"},{ms:0,label:"Jeda"}],f=I==="stats"?n.visitorStatsLoading:I==="profiles"?n.visitorProfilesLoading:n.presenceLoading,d=I==="stats"?"Pengunjung unik, total harian WIB, serta deteksi pengunjung balik & langganan":I==="profiles"?"Terakhir dilihat permanen untuk pemain ber-Gamertag (beli sendiri vs untuk orang lain) & tamu 24 jam":`Detak otomatis tiap 60 detik + update aksi instan dari zwush.store (kedaluwarsa ${u.ttlSeconds}d)`;return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
                <h1 style="margin:0;font-size:17px;font-weight:900;letter-spacing:-0.01em;">Pengunjung Live &amp; Traffic</h1>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">
                ${c(d)}
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${I==="live"?`
                        <div style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                          ${y.map((p)=>`
                                    <button
                                      type="button"
                                      data-live-refresh="${p.ms}"
                                      class="btn btn-sm btn-pill ${s===p.ms?"btn-primary":"btn-ghost"}"
                                      style="height:28px;padding:0 10px;font-size:11.5px;"
                                    >${p.label}</button>
                                  `).join("")}
                        </div>
                      `:""}
              <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary" ${f?"disabled":""}>
                ${m.refresh}<span>${f?"Menyinkronkan...":"Muat Ulang"}</span>
              </button>
            </div>
          </div>

          <div class="vault-subnav no-scrollbar" role="tablist" aria-label="Bagian Pengunjung Live">
            <button
              type="button"
              role="tab"
              aria-selected="${I==="live"?"true":"false"}"
              data-live-subtab="live"
              class="btn btn-sm ${I==="live"?"btn-primary":"btn-ghost"}"
              style="min-height:32px;padding:0 13px;border-radius:10px;font-size:12px;"
            >Live Sekarang (${V(u.totalOnline)})</button>
            <button
              type="button"
              role="tab"
              aria-selected="${I==="stats"?"true":"false"}"
              data-live-subtab="stats"
              class="btn btn-sm ${I==="stats"?"btn-primary":"btn-ghost"}"
              style="min-height:32px;padding:0 13px;border-radius:10px;font-size:12px;"
            >Statistik Traffic</button>
            <button
              type="button"
              role="tab"
              aria-selected="${I==="profiles"?"true":"false"}"
              data-live-subtab="profiles"
              class="btn btn-sm ${I==="profiles"?"btn-primary":"btn-ghost"}"
              style="min-height:32px;padding:0 13px;border-radius:10px;font-size:12px;"
            >Terakhir Dilihat</button>
          </div>
        </div>

        ${I==="stats"?AI(n):I==="profiles"?NI(n):VI(n,u)}
      </div>
    `}function Pi(i,n){let{state:u,render:I}=n,s=null,y=async(o)=>{let r=o.target.closest("[data-open-profile]");if(r){let z=r.getAttribute("data-open-profile");if(z)vI(z);return}let k=o.target.closest("[data-live-subtab]");if(k){let z=k.getAttribute("data-live-subtab"),v=z==="stats"?"stats":z==="profiles"?"profiles":"live";if(u.liveSubTab!==v){if(u.liveSubTab=v,I(),v==="stats")await _0(n);else if(v==="profiles")await H0(n);else await r0(n);if(u.authenticated&&u.activeTab==="live")I()}return}let O=o.target.closest("[data-stats-range]");if(O){let z=O.getAttribute("data-stats-range")||"24h";if(u.visitorStatsRange!==z||!u.visitorStats){if(u.visitorStatsRange=z,I(),await _0(n,z),u.authenticated&&u.activeTab==="live")I()}return}let x=o.target.closest("[data-profile-filter]");if(x){let z=x.getAttribute("data-profile-filter")||"all";if(u.visitorProfileFilter!==z){if(u.visitorProfileFilter=z,I(),await H0(n),u.authenticated&&u.activeTab==="live")I()}return}let h=o.target.closest("[data-live-filter]");if(h){u.liveFilter=h.getAttribute("data-live-filter")||"ALL",I();return}let l=o.target.closest("[data-live-refresh]");if(l){u.liveRefreshMs=Number(l.getAttribute("data-live-refresh"))||0,I();return}if(o.target.closest("#btn-live-refresh-now")){if(u.liveSubTab==="stats"){if(await Promise.all([_0(n),r0(n)]),I(),u.visitorStatsError)g(u.visitorStatsError,"error")}else if(u.liveSubTab==="profiles"){if(await Promise.all([H0(n),r0(n)]),I(),u.visitorProfilesError)g(u.visitorProfilesError,"error")}else if(await r0(n),I(),u.presenceError)g(u.presenceError,"error")}},f=(o)=>{if(o.target&&o.target.id==="last-seen-search"){if(u.visitorProfileSearch=o.target.value||"",s)clearTimeout(s);s=setTimeout(async()=>{if(await H0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="profiles"){I();let r=document.getElementById("last-seen-search");if(r)r.focus(),r.setSelectionRange(r.value.length,r.value.length)}},320)}};i.addEventListener("click",y),i.addEventListener("input",f);let d=null,p=u.liveRefreshMs??5000;if(p>0&&u.liveSubTab==="live")d=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live"||u.liveSubTab!=="live")return;if(await r0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="live")I()},p);return()=>{if(i.removeEventListener("click",y),i.removeEventListener("input",f),s)clearTimeout(s);if(d)clearInterval(d)}}var EI=15000,HI=1e4,$={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,visitorProfiles:null,visitorProfileFilter:"all",visitorProfileSearch:"",visitorProfilesLoading:!1,visitorProfilesError:null,mobileMenuOpen:!1,financeSubTab:"overview",storeSubTab:"catalog",orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},hiveSaleSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},f0=null,Bi=0,W0=null;function jn(i){try{let n=new URL(i,window.location.origin),u=n.pathname.replace(/\/+$/,"")||"/",I=n.searchParams.get("id"),s="home",y=null;if(u.startsWith("/orders"))s="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))s="live";else if(u.startsWith("/finance"))s="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))s="finance",y="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))s="store";return{tab:s,orderId:I,sub:y}}catch{return{tab:"home",orderId:null,sub:null}}}function mI(i){if(typeof window==="undefined"||!window.history?.replaceState)return;let n=i==="home"?"/":`/${i}`;if(window.location.pathname!==n)window.history.replaceState(null,"",n)}async function $0({quiet:i=!1}={}){if(!$.authenticated)return;if(W0)return W0;return W0=(async()=>{try{let n=[e(J)];if($.activeTab==="live"||$.activeTab==="home")n.push(r0(J));if($.activeTab==="live"){if(n.push(_0(J)),$.liveSubTab==="profiles")n.push(H0(J))}if($.activeTab==="store"||$.activeTab==="home"||$.accounts.length===0)n.push(j(J));if($.activeTab==="home"||$.activeTab==="finance")n.push(N0(J));if($.activeTab==="finance")n.push(T0(J));if($.activeTab==="finance"||$.activeTab==="ledger"||$.ledgerEntries.length===0)n.push(A0(J));await Promise.allSettled(n),Bi=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,I=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),s=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if($.authenticated&&!(i&&(I||s)))Z()}catch(n){if(!i)g(n?.message||"Failed syncing data","error")}finally{W0=null}})(),W0}async function Si(){K();try{await E("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}$.authenticated=!1,$.pinDigits="",$.pinError="",Z(),g("Vault locked","info")}function bi(){if(!$.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${m.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${c($.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${c($.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var YI='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function ti(i){let n=Math.max(4,Math.min(8,Number(i)||0));return Array.from({length:n},(u,I)=>{let s=I<i;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${s?"var(--accent)":"var(--border-strong)"};background:${s?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function Ri(i){if(!i)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${c(i)}</div>`}function CI(){let i=$.pinDigits.length,n=i>=4&&i<=8&&!$.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${bi()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${L0(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${ti(i)}
            </div>

            <div id="pin-error-slot" style="${$.pinError?"":"display:none;"}">${Ri($.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let I=$.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${I}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${I}>${YI}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${I}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${$.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function l0(){if(typeof document==="undefined")return;let i=document.getElementById("pin-lock-view");if(!i){Z();return}let n=$.pinDigits.length,u=n>=4&&n<=8&&!$.pinSubmitting,I=i.querySelector("#pin-dots");if(I)I.innerHTML=ti(n);let s=i.querySelector("#pin-error-slot");if(s)s.style.display=$.pinError?"":"none",s.innerHTML=Ri($.pinError);i.querySelectorAll("[data-pin-key]").forEach((f)=>{f.disabled=Boolean($.pinSubmitting)});let y=i.querySelector("#btn-pin-submit");if(y)y.disabled=!u,y.textContent=$.pinSubmitting?"Verifying...":"Unlock Vault"}function KI(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${L0(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function Mi(){if($.pinSubmitting)return;if(!/^\d{4,8}$/.test($.pinDigits)){$.pinError="PIN must be 4 to 8 digits",l0();return}$.pinSubmitting=!0,$.pinError="",l0();try{await E("/api/admin/auth/login",{pin:$.pinDigits},{skipAuthRedirect:!0}),$.authenticated=!0,$.pinDigits="",$.pinError="",$.pinSubmitting=!1,Z(),await $0({quiet:!0}),Z(),g("Zwush Vault unlocked","success")}catch(i){$.pinSubmitting=!1,$.pinDigits="",$.pinError=i?.message||"Invalid PIN",l0()}}var Tn=0,Y0=!1,qn=0;function a0(i){if(Y0=Boolean(i),typeof document==="undefined")return;let n=document.getElementById("vault-topbar-wrap");if(n)n.classList.toggle("is-nav-hidden",Y0)}function TI(){if(typeof window==="undefined")return;Tn=window.scrollY||0,window.addEventListener("scroll",()=>{if(qn)return;qn=window.requestAnimationFrame(()=>{qn=0;let i=Math.max(0,window.scrollY||0),n=i-Tn;if(i<=44){if(Y0)a0(!1)}else if(n>8&&i>64){if(!Y0)a0(!0);if($.mobileMenuOpen){$.mobileMenuOpen=!1;let u=document.getElementById("vault-float-menu");if(u)u.remove()}}else if(n<-6){if(Y0)a0(!1)}Tn=i})},{passive:!0})}function qI({liveOnlineBadge:i,totalTokens:n,isLight:u}){if(!$.mobileMenuOpen)return"";return`
      <div id="vault-float-menu" class="vault-float-menu mobile-only" role="menu" aria-label="Menu Tambahan">
        <div class="vault-float-menu-grid">
          ${[{go:"live:live",label:"Live Sekarang",meta:`${V(i)} online`,active:$.activeTab==="live"&&$.liveSubTab==="live",color:"var(--success)"},{go:"live:stats",label:"Statistik Traffic",meta:"1J – Semua",active:$.activeTab==="live"&&$.liveSubTab==="stats",color:"var(--accent-text)"},{go:"live:profiles",label:"Terakhir Dilihat",meta:"Gamertag",active:$.activeTab==="live"&&$.liveSubTab==="profiles",color:"var(--warning)"},{go:"finance:ledger",label:"Buku Kas & Stok",meta:"Ledger",active:$.activeTab==="finance"&&$.financeSubTab==="ledger",color:"var(--accent-text)"},{go:"store:catalog",label:"Katalog & Akun",meta:`${V(n)} tok`,active:$.activeTab==="store"&&$.storeSubTab==="catalog",color:"var(--success)"},{go:"store:promos",label:"Tema & Promo",meta:"Banner / Event",active:$.activeTab==="store"&&$.storeSubTab==="promos",color:"var(--warning)"},{go:"store:system",label:"Log & Sistem",meta:"Server Live",active:$.activeTab==="store"&&$.storeSubTab==="system",color:"var(--text-secondary)"},{go:"finance:calculators",label:"Kalkulator",meta:"Harga / Prive",active:$.activeTab==="finance"&&$.financeSubTab==="calculators",color:"var(--warning)"}].map((s)=>`
                    <button
                      type="button"
                      data-menu-go="${s.go}"
                      class="vault-float-menu-item ${s.active?"is-active":""}"
                    >
                      <span class="truncate" style="font-size:12px;font-weight:800;color:${s.color};">${c(s.label)}</span>
                      <span class="mono" style="font-size:10.5px;color:var(--text-muted);flex-shrink:0;">${c(s.meta)}</span>
                    </button>
                  `).join("")}
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;padding-top:9px;border-top:1px solid var(--border);font-size:11.5px;">
          <button type="button" id="btn-float-theme-toggle" class="btn btn-sm btn-secondary" style="flex:1;min-height:32px;">
            ${u?m.moon:m.sun}
            <span>${u?"Mode Gelap":"Mode Terang"}</span>
          </button>
          <button type="button" id="btn-float-lock-session" class="btn btn-sm btn-danger" style="min-height:32px;">
            ${m.lock}
            <span>Kunci</span>
          </button>
        </div>
      </div>
    `}function jI(i){let n=q0($.orders),u=$.presence?.totalOnline||0,I=$.accountsSummary?.totalTokens??0,s=O0()==="light",y=[{key:"home",label:"Beranda",icon:m.home},{key:"orders",label:"Pesanan",icon:m.orders,badge:n,badgeTone:"danger"},{key:"finance",label:"Keuangan",icon:m.finance},{key:"live",label:"Live",icon:m.live,badge:u,badgeTone:"success"},{key:"store",label:"Toko",icon:m.store}],f=$.activeTab==="live"||$.activeTab==="store"||$.activeTab==="finance"&&$.financeSubTab!=="overview",d=[{key:"home",label:"Beranda",icon:m.home},{key:"orders",label:"Pesanan",icon:m.orders,badge:n,badgeTone:"danger"},{key:"finance",label:"Keuangan",icon:m.finance},{key:"menu",label:$.mobileMenuOpen?"Tutup":"Menu",icon:$.mobileMenuOpen?m.close:m.menu,badge:$.mobileMenuOpen?0:u,badgeTone:"success"}],p=$.activeTab==="home"?Yi(J):$.activeTab==="orders"?Ei(J):$.activeTab==="live"?Di(J):$.activeTab==="finance"||$.activeTab==="ledger"?ri(J):Ui(J);if(i.innerHTML=`
      <div class="vault-shell-bg">
        ${bi()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap ${Y0?"is-nav-hidden":""}">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${L0(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${V(I)} tok &middot; ${$.maintenance?.active?"MAINTENANCE":"AKTIF"}
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Navigasi desktop">
              ${y.map((o)=>{let r=$.activeTab===o.key||o.key==="finance"&&$.activeTab==="ledger",k=o.badgeTone==="success"?"badge-success":"badge-danger";return`
                        <button type="button" data-nav="${o.key}" class="btn btn-sm btn-pill ${r?"btn-primary":"btn-ghost"}">
                          ${o.icon}<span>${o.label}</span>
                          ${o.badge?`<span class="badge ${k}" style="padding:1px 6px;">${o.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="live" class="mobile-only badge badge-success mono" style="padding:5px 9px;font-size:11px;display:inline-flex;align-items:center;gap:5px;">
                <span style="width:6px;height:6px;border-radius:99px;background:var(--success);display:inline-block;"></span>
                <span>${V(u)} live</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Ganti tema" aria-label="Ganti tema">
                ${s?m.moon:m.sun}
              </button>
              <button type="button" id="btn-lock-session" class="desktop-only btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;align-items:center;justify-content:center;" title="Kunci Vault" aria-label="Kunci Vault">
                ${m.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${p}</main>

        <div id="mobile-float-stack" class="mobile-only">
          ${qI({liveOnlineBadge:u,totalTokens:I,isLight:s})}

          <nav class="vault-floating-dock mobile-only" aria-label="Navigasi utama">
            ${d.map((o)=>{let r=o.key==="menu"?$.mobileMenuOpen||f:!$.mobileMenuOpen&&($.activeTab===o.key||o.key==="finance"&&$.activeTab==="ledger"),k=o.badgeTone==="success"?"var(--cta-bg)":"var(--danger)";return`
                      <button
                        type="button"
                        ${o.key==="menu"?'id="btn-mobile-float-menu"':`data-nav="${o.key}"`}
                        style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:7px 2px;border-radius:14px;font-size:11px;font-weight:800;position:relative;${r?"background:var(--accent-soft);color:var(--accent-text);":"color:var(--text-muted);"}"
                        ${o.key==="menu"?`aria-expanded="${$.mobileMenuOpen?"true":"false"}"`:""}
                      >
                        ${o.icon}<span>${o.label}</span>
                        ${o.badge?`<span class="mono" style="position:absolute;top:2px;right:10px;background:${k};color:#FFF;border-radius:99px;padding:0 5px;font-size:10px;font-weight:800;">${o.badge}</span>`:""}
                      </button>
                    `}).join("")}
          </nav>
        </div>
      </div>
    `,$.activeTab==="home")f0=Ci(i,J);else if($.activeTab==="orders")f0=mi(i,J);else if($.activeTab==="live")f0=Pi(i,J);else if($.activeTab==="finance"||$.activeTab==="ledger")f0=li(i,J);else if($.activeTab==="store")f0=Li(i,J)}function Z(){let i=document.getElementById("app-root");if(!i)return;if(f0)f0(),f0=null;if($.checkingAuth){i.innerHTML=KI();return}if(!$.authenticated){i.innerHTML=CI();return}jI(i)}var J={state:$,render:Z,lockVault:Si,refreshDashboardData:$0};function m0(i,n=null,u=null){if($.mobileMenuOpen=!1,i==="ledger")$.activeTab="finance",$.financeSubTab="ledger";else{if($.activeTab=i,i==="finance"&&u)$.financeSubTab=u;if(i==="live"&&u)$.liveSubTab=u;if(i==="store"&&u)$.storeSubTab=u}if(n)$.selectedOrderId=n;if(a0(!1),mI($.activeTab),Z(),window.scrollTo({top:0,behavior:"smooth"}),$.authenticated)$0({quiet:!0})}function _I(){document.addEventListener("click",(i)=>{let n=i.target,u=n.closest("[data-pin-key]");if(u&&!$.authenticated){if($.pinSubmitting)return;let y=u.getAttribute("data-pin-key");if($.pinError="",y==="Clear")$.pinDigits="";else if(y==="Back")$.pinDigits=$.pinDigits.slice(0,-1);else if(/^\d$/.test(y)&&$.pinDigits.length<8)$.pinDigits+=y;l0();return}if(n.closest("#btn-pin-submit")&&!$.authenticated){Mi();return}if(n.closest("#btn-push-banner-close")){$.pushBanner=null,Z();return}if(n.closest("#btn-push-banner-open")){let y=$.pushBanner;if($.pushBanner=null,y?.url){let{tab:f,orderId:d,sub:p}=jn(y.url);m0(f,d||y.orderId||null,p)}else if(y?.orderId)m0("orders",y.orderId);else m0("orders");return}if(n.closest("#btn-theme-toggle")||n.closest("#btn-float-theme-toggle")){en(),Z();return}if(n.closest("#btn-lock-session")||n.closest("#btn-float-lock-session")){$.mobileMenuOpen=!1,Si();return}if(n.closest("#btn-mobile-float-menu")&&$.authenticated){$.mobileMenuOpen=!$.mobileMenuOpen,Z();return}let I=n.closest("[data-menu-go]");if(I&&$.authenticated){let y=I.getAttribute("data-menu-go")||"",[f,d]=y.split(":");if(f)m0(f,null,d||null);return}let s=n.closest("[data-nav]");if(s&&$.authenticated){let y=s.getAttribute("data-nav"),f=s.getAttribute("data-nav-sub")||null;if(y)m0(y,null,f);return}if($.mobileMenuOpen&&!n.closest("#mobile-float-stack"))$.mobileMenuOpen=!1,Z()}),document.addEventListener("keydown",(i)=>{if(i.key==="Escape"&&$.authenticated&&$.mobileMenuOpen){$.mobileMenuOpen=!1,Z();return}if(!$.checkingAuth&&!$.authenticated){if(i.ctrlKey||i.metaKey||i.altKey||$.pinSubmitting)return;if(/^\d$/.test(i.key)&&$.pinDigits.length<8)$.pinDigits+=i.key,$.pinError="",l0();else if(i.key==="Backspace")i.preventDefault(),$.pinDigits=$.pinDigits.slice(0,-1),l0();else if(i.key==="Escape")$.pinDigits="",l0();else if(i.key==="Enter"&&$.pinDigits.length>=4)i.preventDefault(),Mi()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&$.authenticated&&Date.now()-Bi>HI)$0({quiet:!0})})}function WI(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(i)=>{if(i.data?.type==="ZWUSH_NAVIGATE"&&i.data.url){let{tab:n,orderId:u,sub:I}=jn(i.data.url);m0(n,u,I)}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if($.pushBanner={title:n.data.title||"Notifikasi Zwush Vault",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},$.authenticated)$0({quiet:!0});else Z()})}catch{}}async function JI(){Rn();let i=jn(window.location.href);if($.activeTab=i.tab,i.sub&&i.tab==="finance")$.financeSubTab=i.sub;if(i.orderId)$.selectedOrderId=i.orderId;bn(()=>{if(K(),$.authenticated)$.authenticated=!1,$.mobileMenuOpen=!1,$.pinDigits="",$.pinError="Sesi berakhir atau terkunci. Masukkan PIN untuk lanjut.",Z()}),_I(),TI(),WI(),Z();try{let n=await C("/api/admin/auth/session",{skipAuthRedirect:!0});$.authenticated=Boolean(n?.authenticated)}catch{$.authenticated=!1}finally{$.checkingAuth=!1}if(Z(),$.authenticated)await $0({quiet:!0}),Z();setInterval(()=>{if(document.visibilityState==="visible"&&$.authenticated)$0({quiet:!0})},EI)}if(typeof window!=="undefined"&&typeof document!=="undefined")JI();export{CI as renderPinLockView,ti as renderPinDotsHtml};
