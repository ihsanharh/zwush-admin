var $n=null;function Bn(I){$n=typeof I==="function"?I:null}async function o0(I,n={}){let{method:u="GET",headers:i={},body:O,skipAuthRedirect:f=!1,fetcher:y=globalThis.fetch}=n,k=new Headers(i);if(!k.has("Accept"))k.set("Accept","application/json");let V=O;if(O!==void 0&&O!==null&&typeof O==="object"&&!(O instanceof FormData)&&!(O instanceof ArrayBuffer)&&!ArrayBuffer.isView(O)&&!(O instanceof Blob)){if(!k.has("Content-Type"))k.set("Content-Type","application/json");V=JSON.stringify(O)}let N=await y(I,{method:u,headers:k,body:V,credentials:"same-origin"}),H=await N.json().catch(()=>null);if(N.status===401&&!f&&$n)$n(H);if(!N.ok){let z=H&&typeof H.message==="string"&&H.message||`Request failed (${N.status})`,A=new Error(z);throw A.status=N.status,A.code=H&&H.code||"HTTP_ERROR",A.data=H,A}return H??{}}function g(I,n={}){return o0(I,{...n,method:"GET"})}function q(I,n,u={}){return o0(I,{...u,method:"POST",body:n})}function o(I,n,u={}){return o0(I,{...u,method:"PATCH",body:n})}function V0(I,n={}){return o0(I,{...n,method:"DELETE"})}function h(I){return String(I??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function X(I){let n=Math.round(Number(I)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function J(I){return Number(I||0).toLocaleString("id-ID")}function M(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function X0(I){if(!I)return"";let n=new Date(I);if(Number.isNaN(n.getTime()))return"";let u=(i)=>String(i).padStart(2,"0");return`${n.getFullYear()}-${u(n.getMonth()+1)}-${u(n.getDate())}T${u(n.getHours())}:${u(n.getMinutes())}`}function j0(I){if(!I)return"Never";let n=new Date(I).getTime();if(Number.isNaN(n))return String(I);let u=Math.max(0,Math.floor((Date.now()-n)/1000));if(u<60)return"just now";let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}var Z={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>',menu:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>'};function r0(I=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${I}" height="${I}" style="width:${I}px;height:${I}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var eI={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function e(I){let n=String(I||"").toUpperCase(),u=eI[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${h(u.label)}</span>`}function G(I,n,u,i,O=null){let f=typeof I==="object"&&I!==null?I:{id:I,options:n||[],value:u,action:i,openSelectId:O},{id:y,options:k=[],value:V,action:$="",placeholder:N="Select...",openSelectId:H=null}=f,z=k.find((E)=>String(E.value)===String(V))||k[0]||null,A=H===y;return`
      <div class="zw-select" data-zw-select="${h(y)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${h(y)}" aria-haspopup="listbox" aria-expanded="${A?"true":"false"}">
          <span class="truncate" data-zw-label>${h(z?z.label:N)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${A?"is-open":""} zwush-popover">
          ${k.map((E)=>{let x=String(E.value)===String(V);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${x?"true":"false"}"
                      class="zw-option ${x?"is-selected":""}"
                      data-zw-action="${h($)}"
                      data-zw-val="${h(E.value)}"
                    >
                      <span class="truncate">${h(E.label)}</span>
                      ${x?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function D(I,n,u=""){let i=typeof I==="object"&&I!==null?I:{id:I,checked:n,label:u},{id:O="",checked:f=!1,label:y="",action:k="",disabled:V=!1,extraAttr:$=""}=i,N=Boolean(f);return`
      <button
        type="button"
        ${O?`id="${h(O)}"`:""}
        role="switch"
        aria-checked="${N?"true":"false"}"
        aria-label="${h(y)}"
        class="zw-switch"
        ${k?`data-zw-switch="${h(k)}"`:""}
        ${V?"disabled":""}
        ${$}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function w(I,n,u){let i=Array.isArray(I)?{options:I,value:n,action:u}:I||{},{options:O=[],value:f,action:y="pill",size:k="sm",className:V=""}=i,$=k==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${h(V)}" role="group">
        ${O.map((N)=>{let H=String(N.value)===String(f);return`
                  <button
                    type="button"
                    aria-pressed="${H?"true":"false"}"
                    class="btn ${$} btn-pill ${H?"btn-primary":"btn-secondary"}"
                    data-pill-action="${h(y)}"
                    data-pill-val="${h(N.value)}"
                  >
                    ${h(N.label)}
                  </button>
                `}).join("")}
      </div>
    `}function c(I,n,u){if(!I)return;let i=`[data-pill-action="${n}"]`;I.querySelectorAll(i).forEach((O)=>{O.addEventListener("click",()=>{let f=O.getAttribute("data-pill-val");if(I.querySelectorAll(i).forEach((y)=>{let k=y===O;y.classList.toggle("btn-primary",k),y.classList.toggle("btn-secondary",!k),y.setAttribute("aria-pressed",k?"true":"false")}),typeof u==="function")u(f,O)})})}function s(I,n){if(!I)return()=>{};let u=(O=null)=>{I.querySelectorAll("[data-zw-select]").forEach((f)=>{if(O&&f.getAttribute("data-zw-select")===O)return;f.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),f.querySelector(".zw-popover")?.classList.remove("is-open")})},i=(O)=>{let f=O.target.closest("[data-zw-trigger]");if(f&&I.contains(f)){O.stopPropagation();let k=f.getAttribute("data-zw-trigger"),$=f.closest("[data-zw-select]")?.querySelector(".zw-popover"),N=!$?.classList.contains("is-open");u(N?k:null),f.setAttribute("aria-expanded",N?"true":"false"),$?.classList.toggle("is-open",N);return}let y=O.target.closest("[data-zw-action]");if(y&&I.contains(y)){let k=y.getAttribute("data-zw-action"),V=y.getAttribute("data-zw-val"),$=y.closest("[data-zw-select]");if($){let N=$.querySelector("[data-zw-label]"),H=y.querySelector("span")?.textContent||V;if(N)N.textContent=H;$.querySelectorAll(".zw-option").forEach((z)=>{let A=z===y;z.classList.toggle("is-selected",A),z.setAttribute("aria-selected",A?"true":"false")}),$.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),$.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n(k,V,y);return}if(!O.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",i),()=>document.removeEventListener("click",i)}var l0=null;function Q(){if(typeof document==="undefined")return;if(l0)l0(),l0=null;let I=document.getElementById("modal-root");if(I)I.classList.remove("is-open"),I.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function v(I,n){if(typeof document==="undefined")return;Q();let u=document.getElementById("modal-root");if(!u)return;u.innerHTML=`<div class="modal-panel">${I}</div>`,u.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let i=u.querySelector(".modal-panel"),O=(k)=>{if(k.target===u)Q()},f=(k)=>{if(k.key==="Escape")Q()};u.addEventListener("click",O),document.addEventListener("keydown",f),u.querySelectorAll("[data-modal-close]").forEach((k)=>{k.addEventListener("click",()=>Q())});let y=typeof n==="function"?n(i,Q):null;l0=()=>{if(u.removeEventListener("click",O),document.removeEventListener("keydown",f),typeof y==="function")y()}}function B({title:I,message:n,confirmLabel:u="Confirm",confirmTone:i="btn-primary",noteLabel:O="",notePlaceholder:f="",noteRequired:y=!1,defaultNote:k="",showSilentToggle:V=!1,defaultSilent:$=!1,onConfirm:N}){let H=Boolean($),z=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${h(I)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${h(n)}</p>`:""}
        ${O?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${h(O)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${h(k)}" placeholder="${h(f)}" ${y?"required":""} />
                   </label>`:""}
        ${V?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${D({id:"zw-confirm-silent",checked:H,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${h(i)}">${h(u)}</button>
        </div>
      </form>
    `;v(z,(A)=>{let E=A.querySelector("#zw-confirm-silent");if(E)E.addEventListener("click",()=>{H=!H,E.setAttribute("aria-checked",H?"true":"false")});let x=A.querySelector("#zw-confirm-form"),W=A.querySelector("#zw-confirm-submit");x?.addEventListener("submit",async(Y)=>{Y.preventDefault();let j=A.querySelector("#zw-confirm-note"),C=j?j.value.trim():"";W.disabled=!0;try{await N({note:C,silent:H}),Q()}catch(L){_(L?.message||"Action failed","error"),W.disabled=!1}})})}function _(I,n="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let i=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",O=document.createElement("div");O.className="surface",O.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",O.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${i};flex-shrink:0;"></span><span>${h(I)}</span>`,u.appendChild(O),setTimeout(()=>{O.style.opacity="0",setTimeout(()=>O.remove(),200)},3200)}var n2={dark:"#121315",light:"#F2F3F7"};function C0(){if(typeof window==="undefined")return"dark";try{let I=window.localStorage?.getItem("zwush_admin_theme");if(I==="light"||I==="dark")return I}catch{}return"dark"}function Sn(I){let n=I==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",n),u.style.colorScheme=n;let i=document.querySelector('meta[name="theme-color"]');if(i)i.setAttribute("content",n2[n])}return n}function kn(I){let n=Sn(I);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function cn(){return Sn(C0())}function sn(){let I=C0()==="light"?"dark":"light";return kn(I)}var zn=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var r=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67}),I2=Date.parse("2026-11-13T00:00:00+07:00"),u2=Date.parse("2026-12-12T00:00:00+07:00"),m=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),H0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),a0=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),mn=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function n0(I){if(I===null||I===void 0||I==="")return Number.NaN;if(I instanceof Date)return I.getTime();if(typeof I==="number"){if(!Number.isFinite(I))return Number.NaN;return I<100000000000?I*1000:I}let n=String(I).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let u=Number(n);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(n)}function q0(I){let n=new Date(I+25200000),u=n.getUTCFullYear(),i=String(n.getUTCMonth()+1).padStart(2,"0"),O=String(n.getUTCDate()).padStart(2,"0"),f=String(n.getUTCHours()).padStart(2,"0");return{year:u,month:i,day:O,hour:f,ym:`${u}-${i}`,ymd:`${u}-${i}-${O}`}}function l(I,n){if(!n||n<=0)return 0;return Math.round(I/n*1000)/10}function y0(I){if(!I||typeof I!=="object")return!0;let n=Number(I.tokenRateIdr)||0,u=Number(I.brlRateIdr)||0;if(n<=0)return!0;let i=Math.abs(n-1773.05)<0.05,O=u<=0||Math.abs(u-3120)<0.05;return i&&O}function Vn(I){if(!I||y0(I))return{...r,tryRateIdr:I?.tryRateIdr!==void 0&&I?.tryRateIdr!==null?Number(I.tryRateIdr):r.tryRateIdr};return{brlRateIdr:Number(I.brlRateIdr)||r.brlRateIdr,tryRateIdr:I.tryRateIdr!==void 0&&I.tryRateIdr!==null?Number(I.tryRateIdr):r.tryRateIdr,minecoinRateIdr:Number(I.minecoinRateIdr)||r.minecoinRateIdr,tokenRateIdr:Number(I.tokenRateIdr)||r.tokenRateIdr}}function d0(I=[],n=null){let u=Vn(n),i=Array.isArray(I)?I:[];if(i.length===0)return{...u,basis:"latest_default"};let O=i.map((H)=>({...H,_ts:n0(H?.occurredAt)})).filter((H)=>Number.isFinite(H._ts)).sort((H,z)=>z._ts-H._ts),f=O.find((H)=>H.type==="FX_DEPOSIT"&&String(H.fxCurrency||"").toUpperCase()==="BRL"&&Number(H.fxIn)>0&&(Number(H.cashOut)>0||Number(H.capitalCostIdr)>0)),y=f?Math.round((Number(f.cashOut)||Number(f.capitalCostIdr))/Number(f.fxIn)*100)/100:u.brlRateIdr,k=O.find((H)=>H.type==="MINECOIN_BUY"&&Number(H.minecoinsIn)>0),V=u.minecoinRateIdr;if(k){let z=O.filter((x)=>x.type==="MINECOIN_BUY"&&Number(x.minecoinsIn)>0&&k._ts-x._ts<=86400000&&k._ts-x._ts>=0),A=0,E=0;for(let x of z){let Y=String(x.fxCurrency||"").toUpperCase()==="BRL"&&Number(x.fxOut)>0?Number(x.fxOut)*y:Number(x.cashOut)>0?Number(x.cashOut):Number(x.capitalCostIdr)||0;if(Y>0)A+=Y,E+=Number(x.minecoinsIn)}if(E>0&&A>0)V=Math.round(A/E*100)/100}let $=O.find((H)=>H.type==="TOKEN_CONVERT"&&Number(H.tokensIn)>0&&Number(H.minecoinsOut)>0),N=$?Math.round(Number($.minecoinsOut)*V/Number($.tokensIn)*100)/100:Math.round(5990*V/50*100)/100;return{brlRateIdr:y,tryRateIdr:u.tryRateIdr,minecoinRateIdr:V,tokenRateIdr:N,basis:f||k||$?"latest_restock":"latest_default"}}function En(I){if(!I)return m.ERA3;let n=String(I.id||"").trim();if(I.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(zn,n))return m.ERA1;let u=n0(I.createdAt);if(!Number.isFinite(u))return m.ERA3;if(u<I2)return m.ERA1;if(u<u2)return m.ERA2;return m.ERA3}function E0(I,n=null){let u=En(I),i=String(I?.id||"").trim(),O=Math.max(0,Number(I?.tokenCost)||0),f=Math.max(0,Math.round(Number(I?.totalNominal)||0)),y=0,k="era3_brazil",V="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(zn,i))y=zn[i],k="excel",V="Excel exact";else if(u.id==="ERA1")y=Math.round(O*1773.05),k="era1_turkey",V="Era 1 TRY rate";else if(u.id==="ERA2")y=Math.round(O*5950),k="era2_bundle",V="Rp 5.950/tok";else{let H=Number(n),z=Number.isFinite(H)&&H>0&&Math.abs(H-1773.05)>=0.05;y=Math.round(O*(z?H:4410.67)),k=z?"live_ledger":"era3_brazil",V=z?"Live ledger":"Rp 4.411/tok"}let $=f-y,N=l($,f);return{era:u,tokens:O,revenueIdr:f,cogsIdr:y,profitIdr:$,marginPercent:N,source:k,sourceLabel:V}}function i2(I=[],n=null){let u={ERA1:{...m.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...m.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...m.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let V of Array.isArray(I)?I:[]){if(V?.status!=="SUCCESS")continue;let $=E0(V,n),N=u[$.era.id];if(!N)continue;N.salesCount+=1,N.tokensSold+=$.tokens,N.grossRevenue+=$.revenueIdr,N.capitalCost+=$.cogsIdr,N.grossProfit+=$.profitIdr}let i=[u.ERA1,u.ERA2,u.ERA3].map((V)=>({...V,marginPercent:l(V.grossProfit,V.grossRevenue)})),O=(V)=>{let $=V.reduce((N,H)=>({salesCount:N.salesCount+H.salesCount,tokensSold:N.tokensSold+H.tokensSold,grossRevenue:N.grossRevenue+H.grossRevenue,capitalCost:N.capitalCost+H.capitalCost,grossProfit:N.grossProfit+H.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...$,marginPercent:l($.grossProfit,$.grossRevenue)}},f=O([i[2]]),y=O([i[0],i[1]]),k=O(i);return{eras:i,activeTotal:f,archiveTotal:y,allTime:k}}function O2(I,n,u){let i=q0(u);if(n==="all")return I;if(n==="year")return I.filter((O)=>{let f=n0(O.createdAt);return Number.isFinite(f)&&q0(f).year===i.year});if(n==="month")return I.filter((O)=>{let f=n0(O.createdAt);return Number.isFinite(f)&&q0(f).ym===i.ym});if(n==="week"){let O=Date.parse(`${i.ymd}T00:00:00+07:00`)-518400000;return I.filter((f)=>{let y=n0(f.createdAt);return Number.isFinite(y)&&y>=O})}if(n==="day")return I.filter((O)=>{let f=n0(O.createdAt);return Number.isFinite(f)&&q0(f).ymd===i.ymd});return I}function f2(I,n,u=!1){let i=q0(n),O=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(I==="day")return`Today (${i.ymd})`;if(I==="week")return"Last 7 Days";if(I==="month")return`Month (${i.ym})`;if(I==="year")return`Year (${i.year}) · ${O}`;return O}function Z0(I,n=[],u=[]){let i=Array.isArray(I?.accountWallets)?I.accountWallets:[],O=i.length>0?i.filter((E)=>E.status!=="RETIRED"&&E.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((E)=>E.status!=="RETIRED"&&E.status!=="BANNED"),f=Array.isArray(u)&&u.length>0?d0(u,I?.weightedRates):Vn(I?.weightedRates),y=I?.assetValuation,k=y&&Number.isFinite(Number(y.brlCount))?Math.round(Number(y.brlCount)*100)/100:Math.round(O.reduce((E,x)=>E+(Number(x.brl)||0),0)*100)/100,V=y&&Number.isFinite(Number(y.minecoinsCount))?Math.round(Number(y.minecoinsCount)):Math.round(O.reduce((E,x)=>E+(Number(x.minecoins)||0),0)),$=y&&Number.isFinite(Number(y.tokensCount))?Math.round(Number(y.tokensCount)):Math.round(O.reduce((E,x)=>E+(Number(x.tokens??x.tokenBalance)||0),0)),N=Math.round(O.reduce((E,x)=>E+(Number(x.costumeTokens)||0),0)),H=Math.round(k*f.brlRateIdr),z=Math.round(V*f.minecoinRateIdr),A=Math.round($*f.tokenRateIdr);return{activeAccountsCount:O.length,totalBrl:k,brlIdr:H,totalMinecoins:V,minecoinsIdr:z,totalTokens:$,tokensIdr:A,totalCostumeTokens:N,totalValueIdr:H+z+A,rates:f}}function bn(I=[]){let n=(Array.isArray(I)?I:[]).filter((f)=>f?.status==="SUCCESS"&&En(f).id==="ERA2").sort((f,y)=>(n0(y.createdAt)||0)-(n0(f.createdAt)||0)),u=n.reduce((f,y)=>f+Math.max(0,Number(y.tokenCost)||0),0),i=Math.ceil(u/20),O=n.map((f)=>{let y=Math.max(0,Number(f.tokenCost)||0),k=Math.round(y*5950);return{id:`win-${f.id}`,occurredAt:f.createdAt,type:"HIVE_SALE",description:`${f.itemName||"Hive Gift"} (${y} tok · COGS Rp ${k.toLocaleString("id-ID")})`,orderId:f.id,recipient:f.gamertag||null,accountName:f.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(f.totalNominal)||0)),cashOut:k,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:y}});if(i>0)O.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${i} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${i} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:i*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:i*2740,minecoinsOut:i*2635,tokensIn:i*20,tokensOut:0});return O}function Rn(I,n=[],u="all",i={}){let O=typeof i==="number"?{nowMs:i,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:i?.nowMs??Date.now(),brazilEraOnly:Boolean(i?.brazilEraOnly),ledgerEntries:Array.isArray(i?.ledgerEntries)?i.ledgerEntries:[]},{nowMs:f,brazilEraOnly:y,ledgerEntries:k}=O,V=(Array.isArray(n)?n:[]).filter((T)=>T?.status==="SUCCESS");if(V.length===0)return I;let $=I&&typeof I==="object"?I:{},N=k.length>0?d0(k,$.weightedRates):Vn($.weightedRates),H=k.length>0||!y0($.weightedRates)?N.tokenRateIdr:null,z=i2(V,H),A=Array.isArray($.categories)?$.categories.find((T)=>T.code==="HIVE"):null,E=Number(A?.salesCount)||0;if(!y&&E>V.length&&Number($.performance?.capitalCost)>0)return{...$,weightedRates:N,eraBreakdown:z,brazilEraOnly:y,eraReconciled:!0};let W=y?V.filter((T)=>En(T).id==="ERA3"):V,Y=O2(W,u,f),j=0,C=0,L=0,p=new Map;for(let T of Y){let S=E0(T,H);j+=S.revenueIdr,C+=S.cogsIdr,L+=1;let K0=n0(T.createdAt);if(!Number.isFinite(K0))continue;let J0=q0(K0),f0=u==="day"?`${J0.hour}:00`:u==="week"||u==="month"?J0.ymd.slice(5):J0.ym,R0=p.get(f0)||{label:f0,revenue:0,netProfit:0,sales:0};R0.revenue+=S.revenueIdr,R0.netProfit+=S.profitIdr,R0.sales+=1,p.set(f0,R0)}let a=(Array.isArray($.categories)?$.categories:[]).find((T)=>T.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},W0=Number(a.grossRevenue)||0,P0=Number(a.capitalCost)||0,w0=Number(a.salesCount)||0,_0=Number($.performance?.opCost??$.opExpenses?.totalIdr)||0,F0=u==="all",b=j+(F0?W0:0),O0=C+(F0?P0:0),R=L+(F0?w0:0),gn=b-O0,Qn=gn-_0,RI=R>0?Math.round(b/R):0,Tn=new Map;for(let T of Array.isArray($.monthlyMatrix)?$.monthlyMatrix:[])if(T?.month)Tn.set(T.month,Number(T.opCost)||0);let yn=new Map;for(let T of W){let S=n0(T.createdAt);if(!Number.isFinite(S))continue;let K0=q0(S).ym,J0=E0(T,H),f0=yn.get(K0)||{month:K0,grossRevenue:0,capitalCost:0,opCost:Tn.get(K0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};f0.grossRevenue+=J0.revenueIdr,f0.capitalCost+=J0.cogsIdr,f0.grossProfit+=J0.profitIdr,f0.sales+=1,yn.set(K0,f0)}let oI=Array.from(yn.values()).sort((T,S)=>S.month.localeCompare(T.month)).map((T)=>{let S=T.grossProfit-T.opCost;return{...T,netProfit:S,marginPercent:l(S,T.grossRevenue)}}),Un=Array.from(p.values()).sort((T,S)=>T.label.localeCompare(S.label)),v0=y?z.activeTotal:z.allTime,b0=v0.grossRevenue,Fn=v0.capitalCost,Ln=v0.grossProfit,L0=b0+W0,lI=Fn+P0,dn=v0.salesCount+w0,Dn=L0-lI,rI=Number($.opExpenses?.totalIdr??_0)||0,aI=Dn-rI,tI=[{code:"HIVE",label:"Hive Gifting",salesCount:v0.salesCount,grossRevenue:b0,capitalCost:Fn,grossProfit:Ln,marginPercent:l(Ln,b0),revenueSharePercent:l(b0,L0)},{...a,revenueSharePercent:l(W0,L0)}],t=$.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},pn=t.tokensIdr>0&&!y0($.weightedRates)?t.tokensIdr:Math.round((Number(t.tokensCount)||0)*N.tokenRateIdr),Mn=t.minecoinsIdr>0&&!y0($.weightedRates)?t.minecoinsIdr:Math.round((Number(t.minecoinsCount)||0)*N.minecoinRateIdr),Pn=t.brlIdr>0&&!y0($.weightedRates)?t.brlIdr:Math.round((Number(t.brlCount)||0)*N.brlRateIdr),wn={...t,tokensIdr:pn,minecoinsIdr:Mn,brlIdr:Pn,totalIdr:pn+Mn+Pn},vn=Number($.bankBalance)||0,hn=vn+wn.totalIdr;return{...$,weightedRates:N,assetValuation:wn,netWorth:hn,performance:{range:u,label:f2(u,f,y),grossRevenue:b,capitalCost:O0,opCost:_0,grossProfit:gn,netProfit:Qn,marginPercent:l(Qn,b),salesCount:R,aov:RI},chartBuckets:Un.length>0?Un:$.chartBuckets||[],monthlyMatrix:oI,categories:tI,ratios:{...$.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:dn>0?Math.round(L0/dn):0,grossMargin:l(Dn,L0),netMargin:l(aI,L0),cashLiquidityRatio:hn>0?l(vn,hn):$.ratios?.cashLiquidityRatio||0},eraBreakdown:z,brazilEraOnly:y,eraReconciled:!0}}var Hn=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var Wn=new Set(["HIVE_SALE","REFUND_REVERSAL"]),rn=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],xn=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],an=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],y2={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},G0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],_n=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function h2(I={},n={},u=""){let i=[],O=String(u||"").trim();for(let f of _n){let y=n[f.key];if(y===""||y===null||y===void 0)continue;let k=Math.round(Number(I?.[f.key])||0),V=Math.max(0,Math.round(Number(y)||0)),$=V-k;if($===0)continue;i.push({type:"BANK_ADJUSTMENT",description:O?`${O} (${f.label})`:`Balance Sync: ${f.label} -> ${X(V)}`,accountName:null,paymentChannel:f.key,cashIn:$>0?$:0,cashOut:$<0?Math.abs($):0})}return i}function $2(I,n="QRIS",u="BANK",i=""){let O=Math.round(Number(I)||0);if(O<=0)throw new Error("Transfer amount must be greater than Rp 0");let f=String(n||"QRIS").toUpperCase(),y=String(u||"BANK").toUpperCase();if(f===y)throw new Error("Source and destination channels must be different");let k=($)=>_n.find((N)=>N.key===$)?.label||$,V=String(i||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${V} Out (${k(f)} -> ${k(y)})`,accountName:null,paymentChannel:f,cashIn:0,cashOut:O},{type:"BANK_ADJUSTMENT",description:`${V} In (${k(f)} -> ${k(y)})`,accountName:null,paymentChannel:y,cashIn:O,cashOut:0}]}var k2=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],z2=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],V2={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function U(I){let n=Math.round(Number(I)||0);return n>0?n:0}function e0(I){let n=Number(I)||0;return n>0?Math.round(n*100)/100:0}function An(I,n){if(!I)return"-";return`${I>0?"+":"-"}${n(Math.abs(I))}`}function D0(I){if(!I)return"COIN_SALE";if(rn.some((n)=>n.id===I))return I;return y2[String(I).toLowerCase()]||"COIN_SALE"}function Yn(I){let n=D0(I);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function on(I,n){let u=D0(I);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function nn(I=[],n=[],u="filter"){let i=new Map;for(let y of[...I,...n]){let k=String(y?.gamertag||"").trim();if(!k||i.has(k.toLowerCase()))continue;i.set(k.toLowerCase(),{gamertag:k,status:String(y?.status||"ACTIVE").toUpperCase()})}let O=Array.from(i.values()).sort((y,k)=>{let V=y.status==="RETIRED"||y.status==="BANNED"?1:0,$=k.status==="RETIRED"||k.status==="BANNED"?1:0;if(V!==$)return V-$;return y.gamertag.localeCompare(k.gamertag)}),f=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let y of O){let k=y.status==="RETIRED"||y.status==="BANNED";f.push({value:y.gamertag,label:u==="filter"?`Account: ${y.gamertag}${k?` (${y.status})`:""}`:`${y.gamertag}${k?` (${y.status})`:""}`})}return f}function tn(I){let n=String(I||"").trim();if(!n)return;let u=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))u=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))u=n.replace(/\s+/,"T");let i=new Date(u);if(Number.isNaN(i.getTime()))throw new Error("Invalid date/time selected");return i.toISOString()}function Kn(I){let n=String(I||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function E2(I,n={}){let u=D0(I),i=tn(n.backdate),O=Kn(n.accountName),f=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,y=i?{occurredAt:i}:{};switch(u){case"COIN_SALE":{let k=String(n.itemName||"").trim()||"Minecoins",V=String(n.buyer||"").trim()||null,$=String(n.recipient||"").trim()||V,N=U(n.cashIn),H=U(n.cashOut),z=U(n.minecoinsIn),A=U(n.minecoinsOut),E=U(n.capitalCostIdr),x=String(n.description||"").trim()||`${k}${V?` -> ${V}`:""}`;return{...y,type:"COIN_SALE",description:x,buyer:V,recipient:$,itemName:k,accountName:O,paymentChannel:f||"QRIS",cashIn:N,cashOut:H,minecoinsIn:z,minecoinsOut:A,...H===0&&E>0?{capitalCostIdr:E}:{}}}case"FX_DEPOSIT":{let k=e0(n.fxIn),V=U(n.cashOut),$=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${k})`;return{...y,type:"FX_DEPOSIT",description:$,accountName:O,paymentChannel:f||"BANK",fxCurrency:"BRL",fxIn:k,cashOut:V}}case"MINECOIN_BUY":{let k=U(n.minecoinsIn),V=e0(n.fxOut),$=U(n.cashOut),N=String(n.description||"").trim()||`Buy ${J(k)} Minecoins`;return{...y,type:"MINECOIN_BUY",description:N,accountName:O,minecoinsIn:k,cashOut:$,fxCurrency:V>0?"BRL":null,fxOut:V}}case"TOKEN_CONVERT":{let k=U(n.tokensIn),V=U(n.minecoinsOut),$=String(n.description||"").trim()||`${k} gift tokens`;return{...y,type:"TOKEN_CONVERT",description:$,accountName:O,tokensIn:k,minecoinsOut:V}}case"GIVEAWAY":{let k=U(n.tokensOut),V=U(n.cashOut),$=U(n.capitalCostIdr),N=String(n.recipient||"").trim()||null,H=String(n.description||"").trim()||"Giveaway / Promo";return{...y,type:"GIVEAWAY",description:H,accountName:O,recipient:N,tokensOut:k,cashOut:V,...$>0?{capitalCostIdr:$}:{}}}case"OP_COST":{let k=U(n.cashOut),V=U(n.minecoinsOut),$=String(n.description||"").trim()||"OP Cost";return{...y,type:"OP_COST",description:$,accountName:O,paymentChannel:f,cashOut:k,minecoinsOut:V}}case"PRIVE":{let k=U(n.cashOut),V=String(n.description||"").trim()||"Prive Withdrawal";return{...y,type:"PRIVE",description:V,accountName:O,paymentChannel:f||"BANK",cashOut:k}}case"BANK_ADJUST":{let k=n.adjustKind||"CASHBACK_INTEREST",V=U(n.amount),$=k==="BANK_OUT",N=k==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":k==="BANK_IN"||k==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",H=N==="CAPITAL_INJECTION"?"Capital Injection":N==="BANK_ADJUSTMENT"?$?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...y,type:N,description:String(n.description||"").trim()||H,accountName:O,paymentChannel:f||"BANK",cashIn:$?0:V,cashOut:$?V:0}}case"TOKEN_WRITE_OFF":{let k=U(n.tokensOut),V=U(n.capitalCostIdr),$=String(n.description||"").trim()||"Token Write-Off";return{...y,type:"TOKEN_WRITE_OFF",description:$,accountName:O,tokensOut:k,...V>0?{capitalCostIdr:V}:{}}}}}function Nn(I,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${I.map((u)=>`<button type="button" data-${n}="${h(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${h(u.label)}</button>`).join("")}
      </div>
    `}function H2(I){let n=D0(I.mode),u=nn(I.accounts||[],I.wallets||[],"picker"),i=I.accountName||u.find((k)=>k.value!=="__NONE__")?.value||"__NONE__",O=I.paymentChannel||Yn(n),f=Number(I.rates?.tokenRateIdr)||r.tokenRateIdr,y="";if(n==="COIN_SALE")y=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${Nn(xn,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${h(I.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${h(I.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${h(I.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${h(I.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${h(I.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${h(I.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${h(I.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${G({id:"ql-channel",options:G0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${G({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="FX_DEPOSIT")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${h(I.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${h(I.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${h(I.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${G({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${G({id:"ql-channel",options:G0,value:O,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(n==="MINECOIN_BUY")y=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${Nn(xn,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${h(I.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${h(I.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${h(I.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${h(I.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${G({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
        `;else if(n==="TOKEN_CONVERT")y=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${Nn(an,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${h(I.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${h(I.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${h(I.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${G({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
        `;else if(n==="GIVEAWAY")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${h(I.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${h(I.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${h(I.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${h(I.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${G({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${h(J(Math.round(f)))} / tok).
          </div>
        `;else if(n==="OP_COST")y=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${h(I.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${h(I.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${h(I.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${G({id:"ql-channel",options:G0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${G({id:"ql-account",options:u,value:I.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="PRIVE")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${h(I.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${h(I.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${G({id:"ql-channel",options:G0,value:O,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let k=I.adjustKind||"CASHBACK_INTEREST";y=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${w({options:k2,value:k,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${h(I.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${h(I.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${G({id:"ql-channel",options:G0,value:O,action:"ql-set-channel"})}
          </div>
        `}else if(n==="TOKEN_WRITE_OFF")y=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${h(I.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${h(I.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${G({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${h(I.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${rn.map((k)=>`<button type="button" data-ql-mode="${h(k.id)}" class="btn btn-sm btn-pill ${n===k.id?"btn-primary":"btn-secondary"}">${h(k.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${y}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${h(I.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function A2(I,n,u){let i=(O,f)=>{let y=I.querySelector(O);if(y)y.value=String(f)};if(n==="COIN_SALE")if(i("#ql-item",u.itemName),i("#ql-cash-out",u.idrCost),u.fxOut>0)i("#ql-mc-in",0),i("#ql-mc-out",u.minecoins);else i("#ql-mc-in",u.minecoins),i("#ql-mc-out",u.minecoins),i("#ql-cap-cost","");else if(n==="MINECOIN_BUY")i("#ql-mc-in",u.minecoins),i("#ql-cash-out",u.idrCost),i("#ql-fx-out",u.fxOut),i("#ql-desc",u.fxOut>0?`Buy ${J(u.minecoins)} Minecoins (BRL)`:`Buy ${J(u.minecoins)} Minecoins`)}function N2(I,n){let u=(i,O)=>{let f=I.querySelector(i);if(f)f.value=String(O)};u("#ql-tok-in",n.tokens),u("#ql-mc-out",n.minecoinsOut),u("#ql-desc",n.description)}function A0(I,n="COIN_SALE"){let{state:u}=I,i=D0(n),f=nn(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((V)=>V.value!=="__NONE__")?.value||"__NONE__",y={mode:i,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:on(i,f),paymentChannel:Yn(i),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},k=()=>{let V=H2(y);v(V,($)=>{let N=s($,(A,E)=>{if(A==="ql-set-account")y.accountName=E;if(A==="ql-set-channel")y.paymentChannel=E});c($,"ql-adjust-kind",(A)=>{y.adjustKind=A;let E=$.querySelector("#ql-desc");if(E){let x={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};E.value=x[A]||E.value}}),$.querySelector("#ql-set-now")?.addEventListener("click",()=>{let A=X0(new Date().toISOString()),E=$.querySelector("#ql-backdate");if(E)E.value=A;y.backdate=A}),$.querySelectorAll("[data-ql-mode]").forEach((A)=>{A.addEventListener("click",()=>{y.mode=D0(A.getAttribute("data-ql-mode")),y.backdate=$.querySelector("#ql-backdate")?.value||"",y.paymentChannel=Yn(y.mode),y.accountName=on(y.mode,f),k()})}),$.querySelectorAll("[data-mc-preset]").forEach((A)=>{A.addEventListener("click",()=>{let E=xn.find((x)=>x.id===A.getAttribute("data-mc-preset"));if(!E)return;if(A2($,y.mode,E),y.mode==="COIN_SALE"&&E.fxOut>0){let x=Number(y.rates?.minecoinRateIdr)||r.minecoinRateIdr,W=$.querySelector("#ql-cap-cost");if(W)W.value=String(Math.round(E.minecoins*x))}_(`Applied ${E.label}`,"info")})}),$.querySelectorAll("[data-tok-preset]").forEach((A)=>{A.addEventListener("click",()=>{let E=an.find((x)=>x.id===A.getAttribute("data-tok-preset"));if(!E)return;N2($,E),_(`Applied ${E.label}`,"info")})});let H=$.querySelector("#ql-form"),z=$.querySelector("#ql-submit");return H?.addEventListener("submit",async(A)=>{A.preventDefault();let E=(W)=>$.querySelector(W)?.value??"",x;try{x=E2(y.mode,{accountName:y.accountName,paymentChannel:y.paymentChannel,adjustKind:y.adjustKind,backdate:E("#ql-backdate"),buyer:E("#ql-buyer"),itemName:E("#ql-item"),description:E("#ql-desc"),recipient:E("#ql-recipient"),cashIn:E("#ql-cash-in"),cashOut:E("#ql-cash-out"),fxIn:E("#ql-fx-in"),fxOut:E("#ql-fx-out"),minecoinsIn:E("#ql-mc-in"),minecoinsOut:E("#ql-mc-out"),tokensIn:E("#ql-tok-in"),tokensOut:E("#ql-tok-out"),capitalCostIdr:E("#ql-cap-cost"),amount:E("#ql-amount")})}catch(W){_(W?.message||"Invalid input","error");return}if(x.type==="GIVEAWAY"&&x.tokensOut<=0&&x.cashOut<=0){_("Enter tokens out or cash out for giveaway","error");return}if(x.type==="OP_COST"&&x.cashOut<=0&&x.minecoinsOut<=0){_("Enter cash out or minecoins out for OP cost","error");return}z.disabled=!0;try{let W=await q("/api/admin/ledger",x);Q();let Y=W?.entry?.orderId||W?.entry?.type||"Entry";if(_(`Saved ${Y}`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){_(W?.message||"Failed saving ledger entry","error"),z.disabled=!1}}),N})};k()}var x2=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Y2=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],W2=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function t0(I){let n=String(I??"").trim();if(!n||n==="__NONE__")return null;return n}function _2(I={}){let n=String(I.description??"").trim();if(!n)throw new Error("Description is required");let u=tn(I.occurredAt),i=String(I.type??"").trim().toUpperCase(),O=String(I.paymentChannel??"").trim().toUpperCase(),f=String(I.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...i?{type:i}:{},description:n,orderId:t0(I.orderId),accountName:Kn(I.accountName),paymentChannel:!O||O==="__NONE__"?null:O,cashIn:U(I.cashIn),cashOut:U(I.cashOut),fxCurrency:!f||f==="__NONE__"?null:f,fxIn:e0(I.fxIn),fxOut:e0(I.fxOut),minecoinsIn:U(I.minecoinsIn),minecoinsOut:U(I.minecoinsOut),tokensIn:U(I.tokensIn),tokensOut:U(I.tokensOut),capitalCostIdr:U(I.capitalCostIdr),buyer:t0(I.buyer),recipient:t0(I.recipient),itemName:t0(I.itemName)}}function K2(I={}){let n=nn(I.accounts||[],I.wallets||[],"picker"),u=Kn(I.accountName);if(u&&!n.some((V)=>V.value===u))n.push({value:u,label:u});let i=u||"__NONE__",O=I.paymentChannel?String(I.paymentChannel).toUpperCase():"__NONE__",f=I.fxCurrency?String(I.fxCurrency).toUpperCase():"__NONE__",y=I.occurredAtLocal!==void 0?I.occurredAtLocal:X0(I.occurredAt),k=Wn.has(I.type)&&Boolean(I.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${h(I.orderId||I.id||"")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${k?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`:""}

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${G({id:"el-type",options:x2,value:I.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${h(y)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${h(I.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${h(I.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${h(I.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${G({id:"el-fx-currency",options:W2,value:f,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${h(I.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${h(I.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${h(I.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${h(I.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${h(I.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${h(I.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${h(I.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${G({id:"el-account",options:n,value:i,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${G({id:"el-channel",options:Y2,value:O,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${h(I.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${h(I.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${h(I.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${h(I.recipient??"")}" />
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
    `}function en(I,n,u){let i=Wn.has(n.type)&&Boolean(n.orderId);B({title:i?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:i?`Removes "${n.description}" (${M(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${M(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await V0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),_("Ledger entry deleted","info"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function J2(I,n,{onDeletedOrSaved:u}={}){if(!n)return;let{state:i}=I,O={...n,accounts:i.accounts||[],wallets:i.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:X0(n.occurredAt)},f=K2(O);v(f,(y)=>{let k=s(y,(N,H)=>{if(N==="el-set-type")O.type=H;if(N==="el-set-account")O.accountName=H;if(N==="el-set-channel")O.paymentChannel=H;if(N==="el-set-fx-currency")O.fxCurrency=H});y.querySelector("#el-set-now")?.addEventListener("click",()=>{let N=X0(new Date().toISOString()),H=y.querySelector("#el-occurred-at");if(H)H.value=N;O.occurredAtLocal=N}),y.querySelector("#el-delete")?.addEventListener("click",()=>{Q(),en(I,n,u)});let V=y.querySelector("#el-form"),$=y.querySelector("#el-submit");return V?.addEventListener("submit",async(N)=>{N.preventDefault();let H=(A)=>y.querySelector(A)?.value??"",z;try{z=_2({occurredAt:H("#el-occurred-at"),type:O.type,description:H("#el-desc"),orderId:H("#el-order-id"),accountName:O.accountName,paymentChannel:O.paymentChannel,cashIn:H("#el-cash-in"),cashOut:H("#el-cash-out"),fxCurrency:O.fxCurrency,fxIn:H("#el-fx-in"),fxOut:H("#el-fx-out"),minecoinsIn:H("#el-mc-in"),minecoinsOut:H("#el-mc-out"),tokensIn:H("#el-tok-in"),tokensOut:H("#el-tok-out"),capitalCostIdr:H("#el-cap-cost"),buyer:H("#el-buyer"),recipient:H("#el-recipient"),itemName:H("#el-item")})}catch(A){_(A?.message||"Invalid input","error");return}if($)$.disabled=!0;try{if(await o(`/api/admin/ledger/${encodeURIComponent(n.id)}`,z),Q(),_("Ledger entry updated","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(A){if(_(A?.message||"Failed updating ledger entry","error"),$)$.disabled=!1}}),k})}function X2({tab:I="sync",channels:n={},fromChannel:u="QRIS",toChannel:i="BANK"}={}){let O={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},f=O.BANK+O.QRIS,y=I==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${G({id:"bs-from",options:G0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${G({id:"bs-to",options:G0,value:i,action:"bs-set-to"})}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${O[u]>0?O[u]:""}" placeholder="e.g. 250000" required />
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
                  ${_n.map((k)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${h(k.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${X(O[k.key])} &middot; ${h(k.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${h(k.key)}"
                            data-bs-channel="${h(k.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${O[k.key]}"
                            aria-label="${h(k.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${X(f)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${X(f)}</strong></span>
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
    `}function B0(I,n="sync"){let u=I.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},i={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},O=()=>{let f=X2({tab:i.tab,channels:u,fromChannel:i.fromChannel,toChannel:i.toChannel});v(f,(y)=>{let k=s(y,(H,z)=>{if(H==="bs-set-from")i.fromChannel=z;if(H==="bs-set-to")i.toChannel=z});y.querySelectorAll("[data-bs-tab]").forEach((H)=>{H.addEventListener("click",()=>{i.tab=H.getAttribute("data-bs-tab")||"sync",O()})}),y.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{Q(),A0(I,"BANK_ADJUST")});let V=()=>{let H=0;y.querySelectorAll("[data-bs-channel]").forEach((A)=>{H+=Math.max(0,Math.round(Number(A.value)||0))});let z=y.querySelector("#bs-new-total");if(z)z.textContent=X(H)};return y.querySelectorAll("[data-bs-channel]").forEach((H)=>{H.addEventListener("input",V)}),y.querySelector("#bs-sync-form")?.addEventListener("submit",async(H)=>{H.preventDefault();let z={};y.querySelectorAll("[data-bs-channel]").forEach((W)=>{z[W.getAttribute("data-bs-channel")]=W.value});let A=y.querySelector("#bs-sync-note")?.value||"",E=h2(u,z,A);if(E.length===0){_("All balances already match","info"),Q();return}let x=y.querySelector("#bs-sync-submit");if(x)x.disabled=!0;try{for(let W of E)await q("/api/admin/ledger",W);if(Q(),_(`Synced ${E.length} channel balance(s)`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){if(_(W?.message||"Failed syncing balances","error"),x)x.disabled=!1}}),y.querySelector("#bs-transfer-form")?.addEventListener("submit",async(H)=>{H.preventDefault();let z=y.querySelector("#bs-transfer-amount")?.value,A=y.querySelector("#bs-transfer-note")?.value||"",E;try{E=$2(z,i.fromChannel,i.toChannel,A)}catch(W){_(W?.message||"Invalid transfer input","error");return}let x=y.querySelector("#bs-transfer-submit");if(x)x.disabled=!0;try{for(let W of E)await q("/api/admin/ledger",W);if(Q(),_(`Recorded ${X(Number(z))} transfer`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){if(_(W?.message||"Failed recording transfer","error"),x)x.disabled=!1}}),k})};O()}async function g0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")i.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")i.set("type",u.ledgerTypeFilter);if(i.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())i.set("search",u.ledgerSearch.trim());i.set("page",String(u.ledgerPage||1)),i.set("limit","25");let O=await g(`/api/admin/ledger?${i.toString()}`,n);if(u.ledgerEntries=Array.isArray(O.entries)?O.entries:[],u.ledgerPagination=O.pagination||{page:1,limit:25,total:0,totalPages:1},O.rates)u.ledgerRates=O.rates;return O}function j2(I,{readOnly:n=!1}={}){if(!I||I.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return I.map((u)=>{let i=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),O=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,f=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),y=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),k=u.fxCurrency==="TRY"&&O!==0,V=u.fxCurrency==="BRL"&&O!==0,$=V2[u.type]||{label:u.type,cls:"badge-muted"},N=!n&&Wn.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${$.cls}">${h($.label)}</span>
                    ${N?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${h(u.orderId)}</strong>`:""}
                    ${k?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${V?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${h(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${h(M(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${h(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${i>0?"var(--success)":i<0?"var(--danger)":"var(--text-muted)"};">
                  ${h(An(i,X))}
                </td>
                <td class="num-right mono" style="color:${V?"var(--success)":"var(--text-muted)"};">
                  ${O===0?"-":`${O>0?"+":"-"}${h(J(Math.abs(O)))} ${h(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${f>0?"var(--accent-text)":f<0?"var(--warning)":"var(--text-muted)"};">
                  ${h(An(f,J))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${y>0?"var(--success)":y<0?"var(--danger)":"var(--text-muted)"};">
                  ${h(An(y,J))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${h(u.accountName||"-")}</div>
                  ${u.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${h(u.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${n?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${h(u.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${h(u.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function ln(I,n){let u=(n.ledgerSearch||"").trim().toLowerCase(),i=n.ledgerTypeFilter||"ALL",O=i==="ALL"?null:new Set(i.split(",")),f=I.filter((H)=>{if(O&&!O.has(H.type))return!1;if(u){if(![H.description,H.orderId,H.accountName,H.recipient,H.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),y=25,k=f.length,V=Math.max(1,Math.ceil(k/25)),$=Math.min(V,Math.max(1,Number(n.ledgerPage)||1)),N=($-1)*25;return{entries:f.slice(N,N+25),pagination:{page:$,limit:25,total:k,totalPages:V}}}function nI(I){let{state:n}=I,u=nn(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),i=n.ledgerRates||n.financeSummary?.weightedRates,O=n.ledgerEntries||[],f=d0(O,i),y=Z0(n.financeSummary,n.accounts,O),k=n.ledgerMethodTab||"BRAZIL",V=bn(n.orders||[]),$=[{value:"BRAZIL",label:`Brazil Method (Live · ${J(n.ledgerPagination?.total??O.length)})`},{value:"WINDOWS",label:`Windows Bundle (${J(V.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${J(Hn.length)})`}],N=O,H=n.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},z=k==="WINDOWS"||k==="TURKEY";if(k==="WINDOWS"){let A=ln(V,n);N=A.entries,H=A.pagination}else if(k==="TURKEY"){let A=ln(Hn,n);N=A.entries,H=A.pagination}return`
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
              ${Z.refresh}<span>${n.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${Z.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${J(y.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${X(y.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${h(Number(y.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${X(y.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${J(y.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${X(y.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${J(y.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${X(y.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
              <strong class="mono" style="font-size:14.5px;">${J(y.totalCostumeTokens)} costume</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">All accounts</div>
            </div>
          </div>
        </div>

        ${f?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${X(f.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Minecoin Rate</span>
                       <strong class="mono">Rp ${h(Number(f.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${h(Number(f.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar">
            ${w({options:$,value:k,action:"ledger-method-tab"})}
          </div>

          ${k==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:k==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${G({id:"ledger-account",options:u,value:n.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${D({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${w({options:z2,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${h(n.ledgerSearch||"")}"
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
                ${j2(N,{readOnly:z})}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${H.page} of ${H.totalPages} &middot; ${J(H.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${H.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${H.page>=H.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function II(I,n){let u=I.querySelector("#ledger-view-root");if(!u)return()=>{};let i=null,O=async()=>{let k=typeof document!=="undefined"?document.activeElement:null,V=k?.id==="ledger-search-input",$=V?k.selectionStart:null,N=V?k.selectionEnd:null;n.state.ledgerLoading=!0;try{await g0(n)}catch(H){_(H?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),V){let H=I.querySelector("#ledger-search-input");if(H){if(H.focus(),$!==null&&N!==null)H.setSelectionRange($,N)}}}},f=s(u,(k,V)=>{if(k==="set-ledger-account")n.state.ledgerAccountFilter=V,n.state.ledgerPage=1,O()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{A0(n,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{B0(n,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{B({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let k of mn)await q("/api/admin/ledger",k);if(_("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await O()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{O()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,O()}),c(u,"ledger-method-tab",(k)=>{n.state.ledgerMethodTab=k||"BRAZIL",n.state.ledgerPage=1,n.render()}),c(u,"ledger-type",(k)=>{if(n.state.ledgerTypeFilter=k,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(k)=>{if(n.state.ledgerSearch=k.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let V=k.target.selectionStart,$=k.target.selectionEnd;n.render();let N=I.querySelector("#ledger-search-input");if(N){if(N.focus(),V!==null&&$!==null)N.setSelectionRange(V,$)}return}clearTimeout(i),i=setTimeout(()=>{O()},280)}),u.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((n.state.ledgerPage||1)>1)if(n.state.ledgerPage-=1,(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{if((n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL"){let V=n.state.ledgerPagination?.totalPages||1;if((n.state.ledgerPage||1)<V)n.state.ledgerPage=(n.state.ledgerPage||1)+1,O()}else n.state.ledgerPage=(n.state.ledgerPage||1)+1,n.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((k)=>{k.addEventListener("click",()=>{let V=k.getAttribute("data-ledger-edit"),$=(n.state.ledgerEntries||[]).find((N)=>N.id===V);if(!$)return;J2(n,$,{onDeletedOrSaved:O})})}),u.querySelectorAll("[data-ledger-del]").forEach((k)=>{k.addEventListener("click",()=>{let V=k.getAttribute("data-ledger-del"),$=(n.state.ledgerEntries||[]).find((N)=>N.id===V);if(!$)return;en(n,$,O)})}),()=>{clearTimeout(i),f()}}var In=r;function h0(I){return Number(I||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Jn(I,n,u,i){let O=Math.max(1,Math.min(500,Math.round(Number(I)||5))),f=Math.max(1000,Math.round(Number(u)||a0.baseTokenPriceIdr)),y=i===""||i===null||i===void 0?a0.discountPercent:Number(i),k=Number.isFinite(y)?Math.max(0,Math.min(90,Math.round(y*10)/10)):a0.discountPercent,V=Math.round(f*(1-k/100)),$=Number(n)||In.tokenRateIdr,N=O*f,H=O*V,z=Math.round(H*0.9),A=Math.round(O*$),E=H-A,x=H>0?Math.round(E/H*100):0;return{cleanQty:O,cleanBasePrice:f,cleanDiscount:k,unitSellPrice:V,effectiveRate:$,baseTotal:N,finalPrice:H,specialPrice:z,capitalCost:A,estProfit:E,estMargin:x}}function iI(I){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${X(I.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${X(I.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${I.cleanDiscount}%)</span><strong>${X(I.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${X(I.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${h(h0(I.effectiveRate))}/tok)</span><span>${X(I.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${I.estProfit>=0?"var(--success)":"var(--danger)"};">${X(I.estProfit)} (${I.estMargin}%)</strong></div>
    `}function OI(I,n){let u=(I||[]).find((y)=>y.month===n)||(I||[])[0]||{month:"No Data",netProfit:0},i=Number(u.netProfit)||0,O=i>0?Math.round(i*0.7):0,f=i-O;return{month:u.month,net:i,prive70:O,retained30:f}}function fI(I){return`
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:3px;">${X(I.prive70)}</div>
      </div>
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--info);margin-top:3px;">${X(I.retained30)}</div>
      </div>
    `}function $0(I){return Rn(I?.financeSummary||null,I?.orders||[],I?.financeRange||"all",{brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:I?.ledgerEntries||[]})}var yI=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],C2=[{key:"pnl",label:"P&L, Ratios & Matrix"},{key:"wallets",label:"Wallets & Stock"},{key:"ledger",label:"Cash Ledger"},{key:"calc",label:"Calculators"}],q2=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],Z2=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function G2(I="all"){return{range:I,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function uI(I){if(I>=1e6)return`${(I/1e6).toFixed(1)}M`;if(I>=1000)return`${Math.round(I/1000)}k`;return String(Math.round(I))}function g2(I,n){if(!I||I.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&I[n])return{...I[n],idx:n};let u=0;for(let i=1;i<I.length;i++)if((I[i].revenue||0)>=(I[u].revenue||0))u=i;return{...I[u],idx:u}}function hI(I){let n=Number(I.revenue)||0,u=Number(I.netProfit)||0,i=n>0?Math.round(u/n*100):0;return`
      <span><strong>${h(I.label)}</strong> &middot; ${J(I.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${X(n)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${X(u)}</strong> (${i}%)</span>
      </span>
    `}function Q2(I,n){let u=Array.isArray(I)&&I.length>0?I:[{label:"-",revenue:0,netProfit:0,sales:0}],i=Math.max(1e5,...u.map((E)=>Math.max(0,Number(E.revenue)||0))),O=u.length>14?30:48,f=Math.max(520,62+u.length*O),y=198,k=48,V=30,$=152,N=(f-48-12)/u.length,H=Math.max(6,Math.min(15,Math.floor(N*0.34))),z=Math.max(24,Math.floor(N*0.92)),A=g2(u,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${f} 198" style="width:100%;min-width:${Math.min(f,500)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${f-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${f-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${f-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${h(uI(i))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${h(uI(i/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((E,x)=>{let W=48+N*x+N/2,Y=Math.max(0,Number(E.revenue)||0),j=Number(E.netProfit)||0,C=Y>0?Math.max(6,Math.round(Y/i*152)):3,L=j>0?Math.max(6,Math.round(j/i*152)):3,p=A.idx===x&&n!==null&&n!==void 0,Y0=j<0?"var(--danger)":"var(--accent)";return`
                      <g data-chart-idx="${x}" style="cursor:pointer;">
                        <rect data-chart-bg="${x}" x="${W-z/2}" y="10" width="${z}" height="162" rx="8" fill="${p?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${W-H-1.5}" y="${166-C}" width="${H}" height="${C}" rx="4" fill="var(--border-strong)" opacity="${Y>0?0.95:0.25}"/>
                        <rect x="${W+1.5}" y="${166-L}" width="${H}" height="${L}" rx="4" fill="${Y0}" opacity="${j!==0?0.95:0.25}"/>
                        <text x="${W}" y="190" text-anchor="middle" fill="${p?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${h(E.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${hI(A)}
        </div>
      </div>
    `}async function p0(I,n={}){let{state:u}=I,i=u.financeRange||"all",O=await g(`/api/admin/finance/summary?range=${encodeURIComponent(i)}`,n);if(O.summary){u.financeSummary=O.summary,u.ledgerRates=O.summary.weightedRates||u.ledgerRates;let f=O.summary.monthlyMatrix||[];if(f.length>0&&(!u.priveMonth||!f.some((y)=>y.month===u.priveMonth)))u.priveMonth=f[0].month}return O}async function S0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(i.set("range",u.financeRange||"all"),i.set("category",u.txCategoryFilter||"ALL"),i.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())i.set("search",u.txSearch.trim());i.set("page",String(u.txPage||1)),i.set("limit","25");let O=await g(`/api/admin/finance/transactions?${i.toString()}`,n);return u.txItems=Array.isArray(O.items)?O.items:[],u.txPagination=O.pagination||{page:1,limit:25,total:0,totalPages:1},O}function $I(I){let{state:n}=I,u=n.financeRange||"all",i=Boolean(n.brazilEraOnly),O=$0(n),f=O?.performance||G2(u),y=O?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Revenue vs Net Profit</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${i?"btn-primary":"btn-secondary"}" style="min-height:26px;padding:2px 10px;font-size:11px;">
                ${i?"Brazil Era Only · Show All":"All Methods · Filter Brazil"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${h(f.label)} &middot; Grouped comparison</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${yI.map((k)=>{let V=u===k.key;return`<button type="button" data-set-range="${k.key}" aria-pressed="${V?"true":"false"}" class="btn btn-sm btn-pill ${V?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${k.label}</button>`}).join("")}
          </div>
        </div>

        ${Q2(y,n.activeChartIdx)}
      </div>
    `}function Xn(I,n,u){I.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),I.querySelectorAll("[data-set-range]").forEach((O)=>{O.addEventListener("click",async()=>{let f=O.getAttribute("data-set-range");if(!f||f===n.state.financeRange)return;n.state.financeRange=f,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let y=[p0(n)];if(typeof u==="function")y.push(u());await Promise.all(y)}catch(y){_(y?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let i=(O)=>{let f=$0(n.state)?.chartBuckets||[];if(!f[O])return;n.state.activeChartIdx=O;let y=I.querySelector("#chart-readout-bar");if(y)y.innerHTML=hI({...f[O],idx:O});I.querySelectorAll("[data-chart-bg]").forEach((k)=>{let V=Number(k.getAttribute("data-chart-bg"));k.setAttribute("fill",V===O?"var(--accent-soft)":"transparent")})};I.querySelectorAll("[data-chart-idx]").forEach((O)=>{let f=Number(O.getAttribute("data-chart-idx"));O.addEventListener("click",()=>i(f)),O.addEventListener("mouseenter",()=>i(f))})}function T2(I,n){let u=n?.channels||{QRIS:0,BANK:0},i=Number(u.BANK)||0,O=Number(u.QRIS)||0,f=Number(n?.bankBalance)||0,y=f>0?Math.round(i/f*100):0,k=f>0?Math.round(O/f*100):0,V=Number(n?.assetValuation?.totalIdr)||0,$=Z0(n,I.accounts,I.ledgerEntries),N=Boolean(n)&&Math.round(f)===0;return`
      <div class="grid-3">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">m-Banking (Primary)</span>
            <span class="badge badge-muted mono">BANK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${X(i)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${y}% of liquid cash</span>
            <span class="mono" style="color:var(--success);">Cashback +${X(n?.cashbackInterest||0)}</span>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">GoPay Merchant</span>
            <span class="badge badge-accent mono">QRIS · Auto 07:05 WIB</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${X(O)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${k}% of liquid cash</span>
            <button type="button" data-open-balance-sync="transfer" style="color:var(--accent-text);font-weight:700;">Manual Settle &rarr;</button>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Inventory Valuation</span>
            <span class="badge badge-muted mono">STOCK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;color:var(--warning);">${X(V)}</div>
          <div class="mono truncate" style="font-size:12px;color:var(--text-muted);">
            ${J($.totalTokens)} tok &middot; ${J($.totalMinecoins)} MC &middot; R$ ${h(h0($.totalBrl))}
          </div>
        </div>
      </div>

      ${N?`<div class="surface" style="padding:12px 16px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                   <span style="color:var(--text-secondary);">
                     <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced yet.
                   </span>
                   <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                 </div>`:""}
    `}function U2(I){let n=I?.eraBreakdown?.eras||[{...m.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...m.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...m.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[n[2],n[1],n[0]].filter(Boolean),i=I?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL &middot; QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(i?.salesCount>0)&&i?`<span class="badge badge-success mono">All Time: ${J(i.salesCount)} orders &middot; ${X(i.grossRevenue)} &middot; ${i.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((f)=>`
                    <div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:6px;${f.archived?"opacity:0.84;":"border:1px solid var(--accent-border);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${f.badgeCls}">${h(f.shortLabel)}</span>
                        <span class="badge ${f.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${f.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${h(f.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${h(f.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${J(f.salesCount)} &middot; ${J(f.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${X(f.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${X(f.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${f.grossProfit>=0?"var(--success)":"var(--danger)"};">${X(f.grossProfit)} (${f.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${H0.rowsCount} rows &middot; ${H0.startDate} to ${H0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${X(H0.closingCashIdr)}</strong> &middot;
            Prive ${X(H0.priveIdr)} &middot;
            OP ${X(H0.opCostIdr)} &middot;
            Cashback ${X(H0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function F2(I){let n=I?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(I?.capitalInjected)||0;return`
      <div class="surface" style="padding:18px;">
        <h3 style="margin:0 0 12px;font-size:15px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${n.roi}%`:"INFINITE",sub:u>0?`On ${X(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${n.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--info)"},{label:"Avg Order Value",val:X(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((O)=>`
                    <div class="recessed" style="padding:12px 14px;">
                      <div style="font-size:12px;color:var(--text-muted);">${h(O.label)}</div>
                      <div class="mono" style="font-size:16px;font-weight:900;color:${O.color};margin-top:3px;">${h(O.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${h(O.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function L2(I){let n=(I?.categories||[]).filter((i)=>i.code==="HIVE"||i.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((i)=>`
                  <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${i.code==="HIVE"?"badge-accent":"badge-info"}">${h(i.code)}</span>
                        <strong style="font-size:14.5px;">${h(i.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${J(i.salesCount)} sales &middot; ${i.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:22px;font-weight:900;">${X(i.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:8px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${X(i.capitalCost)}</span>
                      <strong style="color:var(--success);">+${X(i.grossProfit)} (${i.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function d2(I){let n=I?.monthlyMatrix||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <h3 style="margin:0;font-size:15px;font-weight:800;">Monthly Performance Matrix</h3>
          <span style="font-size:12px;color:var(--text-muted);">Sales &middot; Revenue &middot; OP Cost &middot; Net Profit &middot; Margin</span>
        </div>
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
              ${n.length===0?'<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>':n.map((u)=>`
                                  <tr>
                                    <td style="font-family:var(--font-sans);font-weight:700;">${h(u.month)} (${J(u.sales)})</td>
                                    <td class="num-right">${X(u.grossRevenue)}</td>
                                    <td class="num-right" style="color:var(--danger);">${X(u.opCost)}</td>
                                    <td class="num-right" style="color:${u.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${X(u.netProfit)}</td>
                                    <td class="num-right"><strong>${u.marginPercent}%</strong></td>
                                  </tr>
                                `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function D2(I){let n=I?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">OP Costs, Giveaways &amp; Write-Offs</h3>
            <div style="font-size:12px;color:var(--text-muted);">Operational expenses, promotional token burn, Prive &amp; banned account write-offs</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary btn-pill">+ Log OP</button>
            <button type="button" data-open-quicklog="GIVEAWAY" class="btn btn-sm btn-secondary btn-pill">+ Giveaway</button>
            <button type="button" data-open-quicklog="PRIVE" class="btn btn-sm btn-secondary btn-pill">+ Prive</button>
          </div>
        </div>

        <div class="grid-3">
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Costs (Range)</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--danger);margin-top:2px;">${X(n.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${J(n.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${X(n.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:15px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${J(n.tokenWriteOffTokens)} tok (${n.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${X(I?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${!n.items||n.items.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${n.items.map((u)=>`
                              <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${u.type==="OP_COST"?"badge-danger":"badge-warning"}">${u.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${h(u.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${h(M(u.occurredAt))}
                                    ${u.accountName?` &middot; ${h(u.accountName)}`:""}
                                    ${u.recipient?` &middot; &rarr; ${h(u.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${X(u.costIdr)}</strong>
                                  ${u.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${J(u.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function p2(I,n){let u=I.txItems||[],i=I.txPagination||{page:1,limit:25,total:0,totalPages:1},O=n?.weightedRates,f=O&&!y0(O)?Number(O.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${w({options:q2,value:I.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${G({id:"tx-method",options:Z2,value:I.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${h(I.txSearch||"")}"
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((y)=>{let V=y.category==="HIVE"?E0({id:y.orderId,createdAt:y.occurredAt,tokenCost:y.tokenCost,totalNominal:y.grossRevenue},f):null,$=V?V.cogsIdr:y.capitalCostIdr,N=V?V.profitIdr:y.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${h(y.orderId)}</strong>
                                        <span class="badge ${y.category==="HIVE"?"badge-accent":"badge-success"}">${h(y.category)}</span>
                                        ${V?`<span class="badge ${V.era.badgeCls}">${h(V.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${h(M(y.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${h(y.buyer)}</strong>
                                      ${y.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${h(y.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${h(y.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${y.accountName?h(y.accountName):"-"}
                                        ${y.tokenCost>0?` &middot; ${J(y.tokenCost)} tok`:""}
                                        ${y.minecoinsOut>0?` &middot; ${J(y.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${h(y.paymentChannel)}</td>
                                    <td class="num-right mono">${X(y.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${X($)}</td>
                                    <td class="num-right mono" style="color:${N>=0?"var(--success)":"var(--danger)"};font-weight:800;">${X(N)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${i.page} of ${i.totalPages} &middot; ${J(i.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary btn-pill" ${i.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary btn-pill" ${i.page>=i.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function M2(I,n){let u=n?.accountWallets||(I.accounts||[]).filter((y)=>y.status!=="RETIRED"&&y.status!=="BANNED").map((y)=>({id:y.id,gamertag:y.gamertag,status:y.status,brl:0,tryHist:0,minecoins:0,tokens:y.tokenBalance||0,costumeTokens:y.costumeTokens||0})),i=n?.weightedRates||In,O=n?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:u.reduce((y,k)=>y+(Number(k.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},f=Z0(n,I.accounts,I.ledgerEntries);return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <h3 style="margin:0;font-size:15.5px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
              <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${J(f.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
            </div>
            <span class="badge badge-accent mono">Total Stock: ${X(f.totalValueIdr)}</span>
          </div>
          <div class="grid-4">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${h(h0(f.totalBrl))}</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${X(f.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--warning);margin-top:2px;">${J(f.totalMinecoins)} MC</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${X(f.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${J(f.totalTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${X(f.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
              <div class="mono" style="font-size:17px;font-weight:900;margin-top:2px;">${J(f.totalCostumeTokens)} costume</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${J(f.activeAccountsCount)} active accounts</div>
            </div>
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
              <div style="display:flex;gap:6px;">
                <button type="button" data-open-quicklog="FX_DEPOSIT" class="btn btn-sm btn-secondary btn-pill">+ BRL</button>
                <button type="button" data-open-quicklog="TOKEN_CONVERT" class="btn btn-sm btn-secondary btn-pill">+ Tokens</button>
                <button type="button" data-nav-store-subtab="catalog" class="btn btn-sm btn-secondary btn-pill">Manage</button>
              </div>
            </div>
            ${u.length===0?'<div class="surface" style="padding:18px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':u.map((y)=>`
                                <div class="surface" style="padding:16px;">
                                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:8px;">
                                      <strong class="mono" style="font-size:15px;">${h(y.gamertag)}</strong>
                                      ${e(y.status)}
                                    </div>
                                    <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                      ${y.costumeTokens>0?`${J(y.costumeTokens)} costume &middot; `:""}TRY Hist: ${J(y.tryHist)}
                                    </span>
                                  </div>
                                  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${h(h0(y.brl))}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${J(y.minecoins)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${J(y.tokens)}</div>
                                    </div>
                                  </div>
                                </div>
                              `).join("")}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;">Asset Valuation &amp; Latest Restock Rates</h3>
              <div style="font-size:12px;color:var(--text-muted);">Live inventory value calculated from your latest restock batch</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${J(O.minecoinsCount)} &times; Rp ${h(h0(i.minecoinRateIdr))})</span></span>
                <strong class="mono">${X(O.minecoinsIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${J(O.tokensCount)} &times; Rp ${h(h0(i.tokenRateIdr))})</span></span>
                <strong class="mono" style="color:var(--accent-text);">${X(O.tokensIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${h(h0(O.brlCount))} &times; Rp ${h(h0(i.brlRateIdr))})</span></span>
                <strong class="mono" style="color:var(--success);">${X(O.brlIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;color:var(--text-muted);">
                <span>TRY Rate (Archived History)</span>
                <strong class="mono">${i.tryRateIdr!==null&&i.tryRateIdr!==void 0?`Rp ${h(h0(i.tryRateIdr))}`:"Archived"}</strong>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
              <span style="font-weight:700;">Total Live Asset Value</span>
              <strong class="mono" style="font-size:17px;color:var(--warning);">${X(O.totalIdr)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function P2(I,n){let u=n?.monthlyMatrix||[],i=n?.weightedRates?.tokenRateIdr||In.tokenRateIdr,O=Jn(I.calcTokenQty,i,I.calcBaseTokenPrice,I.calcDiscountPercent),f=OI(u,I.priveMonth),y=u.length>0?u.map((k)=>({value:k.month,label:`${k.month} · Net ${X(k.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
      <div class="grid-2">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Price Calculator</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${X(O.unitSellPrice)} / tok (-${O.cleanDiscount}%)</span>
          </div>
          <div class="grid-2" style="gap:10px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Hive Base (Rp / 160 MC)</span>
              <input id="calc-base-price" type="number" min="1000" step="500" value="${O.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Store Discount (%)</span>
              <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${O.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
            </label>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:44px;padding:0;" aria-label="Decrease token quantity">-</button>
            <input id="calc-token-qty" type="number" min="1" max="500" value="${O.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
            <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:44px;padding:0;" aria-label="Increase token quantity">+</button>
          </div>
          <div id="price-calc-results" class="recessed mono" style="padding:14px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            ${iI(O)}
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Safe owner draw vs retained operating capital by month</div>
          </div>
          ${G({id:"prive-month",options:y,value:f.month,action:"set-prive-month"})}
          <div id="prive-calc-results" class="grid-2" style="gap:10px;">
            ${fI(f)}
          </div>
          <div class="recessed" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
            <span style="color:var(--text-muted);">Total Prive Drawn (All Time)</span>
            <strong class="mono" style="color:var(--warning);">${X(n?.totalWithdrawn||0)}</strong>
          </div>
        </div>
      </div>
    `}function kI(I){let{state:n}=I,u=$0(n),i=n.financeSubTab||"pnl",O=n.financeRange||"all";return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Treasury Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Finance &amp; Treasury</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">
              Bank / Cash Balance <strong class="mono" style="color:var(--text-primary);">${X(u?.bankBalance||0)}</strong> &middot;
              Business Net Worth <strong class="mono" style="color:var(--success);">${X(u?.netWorth||0)}</strong> &middot;
              Capital Injected <strong class="mono">${X(u?.capitalInjected||0)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Reconcile Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay</button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-secondary btn-pill">${Z.plus}<span>Quick Log</span></button>
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${Z.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <!-- Dedicated Wise Bank & Inventory Cards -->
        ${T2(n,u)}

        <!-- Finance Sub-Tabs -->
        <div class="subtab-strip no-scrollbar" role="tablist" aria-label="Finance sections">
          ${C2.map((f)=>{let y=i===f.key;return`<button type="button" role="tab" aria-selected="${y?"true":"false"}" data-finance-subtab="${f.key}" class="subtab-pill ${y?"is-active":""}">${h(f.label)}</button>`}).join("")}
        </div>

        ${i==="pnl"?`
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                    <div style="font-size:12.5px;color:var(--text-muted);">
                      Accounting range: <strong style="color:var(--text-primary);">${h(u?.performance?.label||O)}</strong>
                    </div>
                    <div class="surface no-scrollbar" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
                      ${yI.map((f)=>{let y=O===f.key;return`<button type="button" data-set-range="${f.key}" aria-pressed="${y?"true":"false"}" class="btn btn-sm btn-pill ${y?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${f.label}</button>`}).join("")}
                    </div>
                  </div>
                  ${F2(u)}
                  ${L2(u)}
                  ${U2(u)}
                  ${d2(u)}
                  ${D2(u)}
                  ${p2(n,u)}
                `:i==="wallets"?M2(n,u):i==="ledger"?nI(I):P2(n,u)}
      </div>
    `}function zI(I,n){let u=I.querySelector("#finance-view-root");if(!u)return()=>{};let i=null,O=()=>{},f=async()=>{let $=typeof document!=="undefined"?document.activeElement:null,N=$?.id==="tx-search-input",H=N?$.selectionStart:null,z=N?$.selectionEnd:null;n.state.txLoading=!0;try{await S0(n)}catch(A){_(A?.message||"Failed loading transactions","error")}finally{if(n.state.txLoading=!1,n.render(),N){let A=I.querySelector("#tx-search-input");if(A){if(A.focus(),H!==null&&z!==null)A.setSelectionRange(H,z)}}}};u.querySelectorAll("[data-finance-subtab]").forEach(($)=>{$.addEventListener("click",async()=>{let N=$.getAttribute("data-finance-subtab")||"pnl";if(N===(n.state.financeSubTab||"pnl"))return;if(n.state.financeSubTab=N,n.render(),N==="ledger"&&(n.state.ledgerEntries||[]).length===0)try{await g0(n),n.render()}catch{}})}),Xn(u,n,()=>S0(n));let y=s(u,($,N)=>{if($==="set-tx-method")n.state.txMethodFilter=N,n.state.txPage=1,f();else if($==="set-prive-month"){n.state.priveMonth=N;let H=OI($0(n.state)?.monthlyMatrix||[],N),z=u.querySelector("#prive-calc-results");if(z)z.innerHTML=fI(H)}});c(u,"tx-category",($)=>{n.state.txCategoryFilter=$,n.state.txPage=1,f()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([p0(n),S0(n),g0(n)]),_("Finance & Treasury synced","success")}catch($){_($?.message||"Failed syncing finance","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach(($)=>{$.addEventListener("click",()=>{A0(n,$.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach(($)=>{$.addEventListener("click",()=>{B0(n,$.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#tx-search-input")?.addEventListener("input",($)=>{n.state.txSearch=$.target.value,n.state.txPage=1,clearTimeout(i),i=setTimeout(()=>{f()},280)}),u.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((n.state.txPage||1)>1)n.state.txPage-=1,f()}),u.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let $=n.state.txPagination?.totalPages||1;if((n.state.txPage||1)<$)n.state.txPage=(n.state.txPage||1)+1,f()});let k=($,N,H)=>{let z=$0(n.state)?.weightedRates?.tokenRateIdr||In.tokenRateIdr,A=Jn($??n.state.calcTokenQty,z,N??n.state.calcBaseTokenPrice,H??n.state.calcDiscountPercent);n.state.calcTokenQty=A.cleanQty,n.state.calcBaseTokenPrice=A.cleanBasePrice,n.state.calcDiscountPercent=A.cleanDiscount;let E=u.querySelector("#calc-token-qty");if(E&&Number(E.value)!==A.cleanQty)E.value=String(A.cleanQty);let x=u.querySelector("#calc-rate-badge");if(x)x.textContent=`${X(A.unitSellPrice)} / tok (-${A.cleanDiscount}%)`;let W=u.querySelector("#price-calc-results");if(W)W.innerHTML=iI(A)};u.querySelectorAll("[data-qty-step]").forEach(($)=>{$.addEventListener("click",()=>{let N=Number($.getAttribute("data-qty-step"))||0;k((Number(n.state.calcTokenQty)||5)+N)})});let V=u.querySelector("#calc-token-qty");if(V?.addEventListener("input",($)=>{let N=Number($.target.value);if(!Number.isFinite(N)||N<1)return;k(N)}),V?.addEventListener("blur",()=>{k(n.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",($)=>{let N=Number($.target.value);if(!Number.isFinite(N)||N<1000)return;k(n.state.calcTokenQty,N,n.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",($)=>{let N=Number($.target.value);if(!Number.isFinite(N)||N<0||N>90)return;k(n.state.calcTokenQty,n.state.calcBaseTokenPrice,N)}),(n.state.financeSubTab||"pnl")==="ledger")O=II(u,n)||(()=>{});return()=>{clearTimeout(i),y(),O()}}var N0=50;function w2(I,n=[]){if(!I||!Array.isArray(n))return!1;return n.some((u)=>u?.type==="PRIVE"&&(u.orderId===I||String(u.description||"").includes(I)))}function VI(I,n,u){let i=String(n||"").trim();if(!i)return u;if(!I||i.includes(I))return i;return`${i} (${I})`}var v2=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function M0(I){if(!I)return!1;return I.status==="REFUND_REQUESTED"||Boolean(I.refundRequestedAt)&&I.status!=="REFUNDED"&&I.status!=="SUCCESS"}function HI(I){if(!I)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(I.status)||M0(I)}function c0(I=[]){return I.filter(HI).length}var EI={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function AI(I){let n=[e(I.status)];if(M0(I)&&I.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function B2(I){let n=I.orderFilter||"ALL",u=(I.orderSearch||"").trim().toLowerCase(),i=I.orderSort||"NEEDS_FIRST";return[...I.orders.filter((f)=>{if(n==="NEEDS_ACTION"){if(!HI(f))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(f.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(f.status))return!1}else if(n==="REFUND_REQUESTED"){if(!M0(f))return!1}else if(n!=="ALL"&&f.status!==n)return!1;if(u){if(![f.id,f.gamertag,f.itemName,f.platformUserId,f.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((f,y)=>{let k=new Date(f.createdAt||0).getTime()||0,V=new Date(y.createdAt||0).getTime()||0;if(i==="HIGHEST")return(Number(y.totalNominal)||0)-(Number(f.totalNominal)||0)||V-k;if(i==="NEEDS_FIRST"){let $=M0(f)&&f.status!=="REFUND_REQUESTED"?2:EI[f.status]||9,N=M0(y)&&y.status!=="REFUND_REQUESTED"?2:EI[y.status]||9;return $-N||V-k}return V-k})}function S2(I,n={}){let u=[],i=I.status,O=w2(I.id,n.ledgerEntries);if(i==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${h(I.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${h(I.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${h(I.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="retry" data-order-id="${h(I.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${h(I.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${h(I.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((M0(I)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(i))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(i))u.push(`<button type="button" data-order-act="refund" data-order-id="${h(I.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="cancel" data-order-id="${h(I.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(i==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),O)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(I.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${h(I.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function NI(I){let n=I?.ledgerEntries||[],u=I?.ledgerRates||I?.financeSummary?.weightedRates;if(n.length>0)return d0(n,u).tokenRateIdr;if(!u||y0(u))return null;return Number(u.tokenRateIdr)||null}function jn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function un(I,n){if(!I||!n)return"";let u=new Date(I).getTime(),i=new Date(n).getTime();if(!Number.isFinite(u)||!Number.isFinite(i)||i<u)return"";let O=Math.round((i-u)/1000);if(O<60)return`+${O}s`;let f=Math.floor(O/60),y=O%60;if(f<60)return y>0?`+${f}m ${y}s`:`+${f}m`;return`+${Math.floor(f/60)}h ${f%60}m`}function xI(I){if(!I)return!1;if(I.initialFailureReason)return!0;return(Array.isArray(I.retryHistory)?I.retryHistory:[]).some((u)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(u?.type||"").toUpperCase()))}function c2(I){let n=String(I?.type||"").toUpperCase(),u=I?.actor?` · ${I.actor}`:"";if(n==="PAID")return{label:`Paid${u}`,color:"var(--info)"};if(n==="GIFTING_STARTED")return{label:"Gifting Started",color:"var(--accent-text)"};if(n==="FAILED")return{label:`Failed${u}`,color:"var(--danger)"};if(n==="ADMIN_RETRY")return{label:"Admin Manual Retry",color:"var(--warning)"};if(n==="BUYER_RETRY")return{label:"Buyer Self-Retry",color:"var(--warning)"};if(n==="GAMERTAG_UPDATED")return{label:`Gamertag Updated${u}`,color:"var(--purple)"};if(n==="MANUAL_COMPLETE")return{label:"Completed Manually (Admin)",color:"var(--success)"};if(n==="COMPLETED")return{label:"Gifting Completed",color:"var(--success)"};return{label:n||"Event",color:"var(--text-secondary)"}}function s2(I){let n=I.paidAt||I.payments?.[0]?.receivedAt||null,u=I.giftingStartedAt||null,i=I.completedAt||null;return`
      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="font-weight:800;font-size:12px;color:var(--text-primary);">Order Lifecycle Timeline</div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${[{label:"Created",ts:I.createdAt,gap:"",done:Boolean(I.createdAt),tone:"var(--text-primary)",extra:I.buyerGamertag&&I.buyerGamertag.toLowerCase()!==String(I.gamertag||"").toLowerCase()?`Buyer: ${I.buyerGamertag}`:""},{label:"Paid At",ts:n,gap:un(I.createdAt,n),done:Boolean(n),tone:"var(--info)",extra:""},{label:"Gifting",ts:u,gap:un(n||I.createdAt,u),done:Boolean(u),tone:"var(--accent-text)",extra:I.fulfilledAccountGamertag?`Bot: ${I.fulfilledAccountGamertag}`:""},{label:I.status==="REFUNDED"?"Refunded At":I.status==="CANCELLED"?"Cancelled At":"Completed At",ts:I.status==="REFUNDED"?I.refundedAt:I.status==="CANCELLED"?I.cancelledAt:i,gap:i&&n?`${un(n,i)} total`:i&&u?un(u,i):"",done:Boolean(i||I.refundedAt||I.cancelledAt),tone:I.status==="REFUNDED"||I.status==="CANCELLED"?"var(--danger)":"var(--success)",extra:""}].map((f)=>`
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                        <span style="width:8px;height:8px;border-radius:99px;flex-shrink:0;background:${f.done?f.tone:"var(--border-strong)"};"></span>
                        <span style="font-weight:700;color:${f.done?"var(--text-primary)":"var(--text-muted)"};">${h(f.label)}</span>
                        ${f.extra?`<span class="mono" style="font-size:11px;color:var(--text-muted);">(${h(f.extra)})</span>`:""}
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                        ${f.gap?`<span class="badge badge-muted mono" style="font-size:10px;padding:1px 6px;">${h(f.gap)}</span>`:""}
                        <span class="mono" style="color:${f.done?"var(--text-secondary)":"var(--text-muted)"};">${f.ts?h(jn(f.ts)):"Pending"}</span>
                      </div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function m2(I){let n=Array.isArray(I.retryHistory)?I.retryHistory:[],u=Boolean(I.initialFailureReason),i=n.some((f)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(f?.type||"").toUpperCase()));if(!u&&!i)return"";return`
      <div style="padding:12px;border-radius:14px;background:var(--warning-soft);border:1px solid rgba(251,191,36,0.3);display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong style="color:var(--warning);font-size:12.5px;">
            ${I.status==="SUCCESS"?"Initial Failure Preserved (Recovered After Retry)":"Failure &amp; Retry Audit"}
          </strong>
          ${I.initialFailedAt?`<span class="mono" style="font-size:11px;color:var(--text-secondary);">First failed: ${h(jn(I.initialFailedAt))}</span>`:""}
        </div>
        ${u?`<div style="padding:8px 10px;border-radius:10px;background:var(--bg-surface);color:var(--text-primary);font-size:12px;">
                     <span style="color:var(--danger);font-weight:700;">Initial Failure:</span> ${h(I.initialFailureReason)}
                   </div>`:""}
        ${n.length>0?`<div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px solid rgba(251,191,36,0.2);">
                     ${n.map((f)=>{let y=c2(f),k=f.fromGamertag&&f.toGamertag&&f.fromGamertag!==f.toGamertag?` (${f.fromGamertag} → ${f.toGamertag})`:"",V=f.accountGamertag?` via ${f.accountGamertag}`:"";return`
                               <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                                 <div style="min-width:0;">
                                   <strong style="color:${y.color};">${h(y.label)}${h(k)}${h(V)}</strong>
                                   ${f.reason?`<div style="color:var(--text-secondary);font-size:11.5px;margin-top:1px;">${h(f.reason)}</div>`:""}
                                 </div>
                                 <span class="mono" style="font-size:11px;color:var(--text-muted);flex-shrink:0;">${h(jn(f.at))}</span>
                               </div>
                             `}).join("")}
                   </div>`:""}
      </div>
    `}function YI(I,n){if(!I)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(n.orderActionSilent),i=E0(I,NI(n)),O=xI(I)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(I.status||"").toUpperCase());return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${h(I.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${h(I.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          ${O?'<span class="badge badge-warning">RETRIED</span>':""}
          <span class="badge ${i.era.badgeCls}">${h(i.era.shortLabel)}</span>
          ${AI(I)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${h(I.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${h(I.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${h(I.buyerGamertag||I.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${h(I.uniqueCode)})</span>
          <strong class="mono">${X(I.totalNominal)}</strong>
        </div>
        ${I.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${h(I.voucherCode)} (-${X(I.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(I.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${h(i.sourceLabel)})</span>
          <span class="mono">${X(i.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${i.profitIdr>=0?"var(--success)":"var(--danger)"};">${X(i.profitIdr)} (${i.marginPercent}%)</strong>
        </div>
      </div>

      ${s2(I)}
      ${m2(I)}

      ${I.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Current Failure: ${h(I.failureReason)}</div>`:""}
      ${I.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${h(M(I.refundRequestedAt))}): ${h(I.refundRequestedReason)}</div>`:""}
      ${I.refundNote||I.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${I.refundNote?`Refund Note: ${h(I.refundNote)}`:`Cancel Reason: ${h(I.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${D({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${S2(I,n)}
      </div>
    `}function WI(I){let n=B2(I),u=Math.max(N0,Number(I.orderVisibleCount)||N0),i=n.slice(0,u),O=n.find((k)=>k.id===I.selectedOrderId)||i[0]||null;if(O&&I.selectedOrderId!==O.id)I.selectedOrderId=O.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let f=NI(I),y=Math.max(0,n.length-i.length);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${J(i.length)} of ${J(n.length)} matching orders</span>
            <span class="mono">Total loaded: ${J((I.orders||[]).length)}</span>
          </div>
          ${i.map((k)=>{let V=O&&O.id===k.id,$=E0(k,f),N=xI(k)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(k.status||"").toUpperCase());return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${V?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${h(k.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${h(k.id)}</strong>
                            ${AI(k)}
                            ${N?'<span class="badge badge-warning">RETRIED</span>':""}
                            <span class="badge ${$.era.badgeCls}">${h($.era.shortLabel)}</span>
                            <span class="badge badge-muted">${h(k.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${h(k.itemName)} &rarr; <span style="color:var(--accent-text);">${h(k.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${h(M(k.createdAt))} &middot; ${h(k.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${X(k.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(k.tokenCost||0)} tok &middot; COGS ${X($.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${$.profitIdr>=0?"var(--success)":"var(--danger)"};">${$.profitIdr>=0?"+":""}${X($.profitIdr)} (${$.marginPercent}%)</div>
                        </div>
                      </div>
                      ${k.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${h(k.failureReason)}</div>`:N&&k.initialFailureReason?`<div style="margin-top:8px;font-size:11.5px;color:var(--warning);font-weight:600;" class="truncate">Initial fail: ${h(k.initialFailureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${h(k.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${y>0?`<div style="display:flex;justify-content:center;gap:8px;padding:6px 0;">
                       <button type="button" data-orders-more="50" class="btn btn-sm btn-secondary btn-pill">
                         Load More (+${Math.min(50,y)})
                       </button>
                       <button type="button" data-orders-more="ALL" class="btn btn-sm btn-ghost btn-pill">
                         Show All (${J(n.length)})
                       </button>
                     </div>`:""}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${YI(O,I)}
        </div>
      </div>
    `}function b2(I){let n=String(I?.orderId||I?.id||"").trim(),u=n.startsWith("HIVE-");return{id:n,platform:u?"manual_excel":"whatsapp",platformUserId:I.buyer||"-",gamertag:I.recipient||I.buyer||"-",itemName:I.itemName||"Hive Gift",tokenCost:Number(I.tokenCost)||0,uniqueCode:0,totalNominal:Number(I.grossRevenue)||0,capitalCostIdr:Number(I.capitalCostIdr)||0,fulfilledAccountGamertag:I.accountName||null,status:"SUCCESS",createdAt:I.occurredAt}}async function I0(I,n={}){let[u,i]=await Promise.all([g("/api/orders?limit=50",n),g("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),O=[],f=new Set;for(let y of Array.isArray(u?.orders)?u.orders:[]){if(!y?.id||f.has(y.id))continue;f.add(y.id),O.push(y)}if(i&&Array.isArray(i.items)){let y=[...i.items],k=Math.min(20,Math.max(1,Number(i.pagination?.totalPages)||1));if(k>1){let V=[];for(let N=2;N<=k;N+=1)V.push(g(`/api/admin/finance/transactions?range=all&category=HIVE&page=${N}&limit=200`,n).catch(()=>null));let $=await Promise.all(V);for(let N of $)if(Array.isArray(N?.items))y.push(...N.items)}for(let V of y){let $=String(V?.orderId||V?.id||"").trim();if(!$||f.has($))continue;f.add($),O.push(b2(V))}}return I.state.orders=O,I.state.orders}function _I(I){let{state:n}=I,u=Array.isArray(n.orders)?n.orders:[],i=c0(u),O=u.filter((H)=>String(H.status||"").toUpperCase()==="SUCCESS"),f=u.filter((H)=>["SUCCESS","FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(String(H.status||"").toUpperCase())).length,y=f>0?Math.round(O.length/f*1000)/10:0,k=O.length>0?Math.round(O.reduce((H,z)=>H+(Number(z.totalNominal)||0),0)/O.length):0,V=u.filter((H)=>H.buyerGamertag&&H.gamertag&&String(H.buyerGamertag).toLowerCase()!==String(H.gamertag).toLowerCase()&&!["CANCELLED","EXPIRED"].includes(String(H.status||"").toUpperCase())).length,$=[{value:"ALL",label:`All (${u.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${i})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],N=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Orders Queue</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Live fulfillment health, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${Z.refresh}<span>${n.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div class="grid-4">
          <div class="surface" style="padding:14px 16px;">
            <div style="font-size:12px;color:var(--text-muted);">Success Rate</div>
            <div class="mono" style="font-size:19px;font-weight:900;color:var(--success);margin-top:3px;">${y}%</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${J(O.length)} fulfilled</div>
          </div>
          <div class="surface" style="padding:14px 16px;">
            <div style="font-size:12px;color:var(--text-muted);">Needs Action</div>
            <div class="mono" style="font-size:19px;font-weight:900;color:${i>0?"var(--warning)":"var(--success)"};margin-top:3px;">${J(i)}</div>
            <div style="font-size:11px;color:var(--text-muted);">${i>0?"Failed / Pending / Refund":"Queue healthy"}</div>
          </div>
          <div class="surface" style="padding:14px 16px;">
            <div style="font-size:12px;color:var(--text-muted);">Avg Order Value</div>
            <div class="mono" style="font-size:19px;font-weight:900;margin-top:3px;">${X(k)}</div>
            <div style="font-size:11px;color:var(--text-muted);">Across completed orders</div>
          </div>
          <div class="surface" style="padding:14px 16px;">
            <div style="font-size:12px;color:var(--text-muted);">Gifted Orders</div>
            <div class="mono" style="font-size:19px;font-weight:900;color:var(--purple);margin-top:3px;">${J(V)}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">Of ${J(u.length)} loaded</div>
          </div>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${w({options:$,value:n.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${h(n.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${G({id:"order-sort",options:N,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${WI(n)}
        </div>
      </div>
    `}function R2(I,n){let u=Boolean(n.state.orderActionSilent),i=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${h(I.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${h(I.itemName)}</strong> &middot; Current: <strong class="mono">${h(I.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${h(I.gamertag)}"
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
    `;v(i,(O)=>{let f=O.querySelector("#edit-gamertag-input");f?.focus(),f?.select();let y=O.querySelector("#switch-fixtag-silent");y?.addEventListener("click",()=>{u=!u,y.setAttribute("aria-checked",u?"true":"false")});let k=O.querySelector("#edit-gamertag-form"),V=O.querySelector("#btn-save-gamertag");k?.addEventListener("submit",async($)=>{$.preventDefault();let N=(f?.value||"").trim();if(!v2.test(N)){_("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}V.disabled=!0;try{await q(`/api/orders/${encodeURIComponent(I.id)}/update-gamertag`,{gamertag:N,silent:u}),Q(),_(`Updated gamertag for ${I.id} to ${N}`,"success"),await I0(n),n.render()}catch(H){_(H?.message||"Failed updating gamertag","error"),V.disabled=!1}})})}function o2(I,n){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${YI(I,n.state)}
      </div>
    `;v(u,(i)=>{i.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(O)=>{n.state.orderActionSilent=!n.state.orderActionSilent,O.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),i.querySelectorAll("[data-order-act]").forEach((O)=>{O.addEventListener("click",()=>{let f=O.getAttribute("data-order-act"),y=O.getAttribute("data-order-id");Q(),KI(y,f,n)})})})}async function KI(I,n,u){let i=u.state.orders.find((f)=>f.id===I);if(!i)return;let O=Boolean(u.state.orderActionSilent);if(n==="fixtag"){R2(i,u);return}if(n==="retry"){try{await q(`/api/orders/${encodeURIComponent(i.id)}/retry`,{silent:O}),_(`Order ${i.id} re-enqueued for gifting`,"success"),await I0(u),u.render()}catch(f){_(f?.message||"Retry failed","error")}return}if(n==="paid"){B({title:`Mark ${i.id} Paid?`,message:`This records manual payment for ${i.itemName} (${X(i.totalNominal)}) and queues gifting to ${i.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:f})=>{if(await q(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:f}),_(`Order ${i.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await I0(u),u.render()}});return}if(n==="paid_prive"){B({title:`Mark ${i.id} Paid as Prive?`,message:`Marks ${i.id} (${X(i.totalNominal)}) as paid & queues gifting to ${i.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${i.id})`,showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:f,silent:y})=>{await q(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:y});let k=Math.max(0,Math.round(Number(i.totalNominal)||0));if(k>0)await q("/api/admin/ledger",{type:"PRIVE",description:VI(i.id,f,`Prive (Skipped Payment · ${i.id})`),accountName:null,paymentChannel:"QRIS",cashOut:k});if(_(`Order ${i.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await I0(u),u.render()}});return}if(n==="mark_prive"){B({title:`Mark ${i.id} as Prive?`,message:`Logs a Prive offset of ${X(i.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${i.id} · skipped payment)`,onConfirm:async({note:f})=>{let y=Math.max(0,Math.round(Number(i.totalNominal)||0));if(y>0)await q("/api/admin/ledger",{type:"PRIVE",description:VI(i.id,f,`Prive (Order ${i.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:y});if(_(`Logged ${i.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(n==="complete"){B({title:`Complete ${i.id} Manually?`,message:`Marks ${i.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:f})=>{await q(`/api/orders/${encodeURIComponent(i.id)}/manual-complete`,{silent:f}),_(`Order ${i.id} marked SUCCESS`,"success"),await I0(u),u.render()}});return}if(n==="refund"){B({title:`Mark ${i.id} Refunded?`,message:`Marks ${i.id} (${X(i.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:f,silent:y})=>{await q(`/api/orders/${encodeURIComponent(i.id)}/refund`,{note:f||void 0,silent:y}),_(`Order ${i.id} marked REFUNDED`,"info"),await I0(u),u.render()}});return}if(n==="cancel")B({title:`Cancel ${i.id}?`,message:`Cancels order ${i.id} (${i.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:f,silent:y})=>{await q(`/api/orders/${encodeURIComponent(i.id)}/cancel`,{reason:f||"Cancelled by admin",force:!0,silent:y}),_(`Order ${i.id} cancelled`,"info"),await I0(u),u.render()}})}function JI(I,n){let u=I.querySelector("#orders-view-root");if(!u)return()=>{};let i=u.querySelector("#orders-results"),O=()=>{if(i)i.innerHTML=WI(n.state)},f=s(u,($,N)=>{if($==="set-order-sort")n.state.orderSort=N,n.state.orderVisibleCount=N0,O()});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await I0(n),_("Orders synced","success")}catch($){_($?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach(($)=>{$.addEventListener("click",()=>{n.state.orderFilter=$.getAttribute("data-pill-val"),n.state.orderVisibleCount=N0,n.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",($)=>{n.state.orderSearch=$.target.value,n.state.orderVisibleCount=N0,O()});let V=($)=>{let N=$.target.closest("[data-orders-more]");if(N){let x=N.getAttribute("data-orders-more");if(x==="ALL")n.state.orderVisibleCount=Math.max(N0,(n.state.orders||[]).length);else{let W=Math.max(N0,Number(n.state.orderVisibleCount)||N0);n.state.orderVisibleCount=W+(Number(x)||50)}O();return}let H=$.target.closest("[data-inspect-order]");if(H){let x=H.getAttribute("data-inspect-order");n.state.selectedOrderId=x;let W=n.state.orders.find((Y)=>Y.id===x);if(W)o2(W,n);return}let z=$.target.closest("[data-order-act]");if(z){let x=z.getAttribute("data-order-act"),W=z.getAttribute("data-order-id");KI(W,x,n);return}let A=$.target.closest("[data-zw-switch='toggle-order-silent']");if(A){n.state.orderActionSilent=!n.state.orderActionSilent,A.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let E=$.target.closest("[data-select-order]");if(E&&!$.target.closest("button"))n.state.selectedOrderId=E.getAttribute("data-select-order"),O()};return i?.addEventListener("click",V),()=>{f(),i?.removeEventListener("click",V)}}var On=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function l2(I){let n=Math.max(0,Math.floor(Number(I||0)/1000));if(n<60)return`${n}s`;let u=Math.floor(n/60),i=n%60;if(u<60)return i>0?`${u}m ${i}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function fn(I,n){let u=Math.max(0,Math.floor((n-Number(I||n))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}function Cn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return I.slice(0,10)}}function r2(I){let n=String(I.action||"").toLowerCase(),u=String(I.section||"").toLowerCase(),i=String(I.stage||"browsing").toLowerCase();if(i==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Waiting QRIS payment: ${I.itemName}`:"Waiting for QRIS payment"};if(i==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:I.itemName?`Checkout form: ${I.itemName}`:"Filling checkout form"};if(i==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Order completed: ${I.itemName}`:"Viewing completed receipt"};if(i==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&I.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${I.detail}"`};if(n==="filtering_category"&&I.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${I.detail}`};if(u==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:I.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:I.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function k0(I){let{state:n}=I;n.presenceLoading=!0;try{let u=await g("/api/admin/presence");if(u&&u.success)n.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||120,serverTime:u.serverTime||new Date().toISOString()},n.presenceError=null}catch(u){n.presenceError=u?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function Q0(I,n){let{state:u}=I,i=n||u.visitorStatsRange||"24h";u.visitorStatsRange=i,u.visitorStatsLoading=!0;try{let O=await g(`/api/admin/presence/stats?range=${encodeURIComponent(i)}`);if(O&&O.success)u.visitorStats={range:O.range||i,uniqueVisitors:Number(O.uniqueVisitors)||0,newVisitors:Number(O.newVisitors)||0,returningVisitors:Number(O.returningVisitors)||0,frequentVisitors:Number(O.frequentVisitors)||0,returnRatePercent:Number(O.returnRatePercent)||0,todayWibUnique:Number(O.todayWibUnique)||0,byDevice:O.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(O.topRegions)?O.topRegions:[],windows:O.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(O.trend)?O.trend:[],frequentList:Array.isArray(O.frequentList)?O.frequentList:[],serverTime:O.serverTime||new Date().toISOString()},u.visitorStatsError=null}catch(O){u.visitorStatsError=O?.message||"Failed loading visitor analytics"}finally{u.visitorStatsLoading=!1}}async function z0(I){let{state:n}=I,u=n.visitorProfileFilter||"all",i=n.visitorProfileSearch||"";n.visitorProfilesLoading=!0;try{let O=new URLSearchParams({filter:u,limit:"80"});if(i.trim())O.set("search",i.trim());let f=await g(`/api/admin/presence/profiles?${O.toString()}`);if(f&&f.success)n.visitorProfiles={knownCount:Number(f.knownCount)||0,guest24hCount:Number(f.guest24hCount)||0,profiles:Array.isArray(f.profiles)?f.profiles:[],serverTime:f.serverTime||new Date().toISOString()},n.visitorProfilesError=null}catch(O){n.visitorProfilesError=O?.message||"Failed loading Last Seen profiles"}finally{n.visitorProfilesLoading=!1}}function XI(I,n){if(!I||I.length===0)return'<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>';return`
      <div style="display:grid;gap:7px;">
        ${I.map((u)=>`
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${h(u.itemName)}</span>
                        ${e(u.status)}
                        ${n?`<span class="badge badge-warning mono">To: ${h(u.gamertag)}</span>`:""}
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${h(u.id)} &middot; ${h(M(u.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${X(u.totalNominal)}
                    </div>
                  </div>
                `).join("")}
      </div>
    `}async function a2(I){v(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);try{let n=await g(`/api/admin/presence/profiles/${encodeURIComponent(I)}`);if(!n||!n.success||!n.profile){Q(),_("Visitor profile not found","error");return}let u=n.profile,i=Array.isArray(n.selfOrders)?n.selfOrders:[],O=Array.isArray(n.giftedOrders)?n.giftedOrders:[],f=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),y=String(u.visitorIds?.[0]||u.profileKey||"").slice(-6).toUpperCase(),k=u.gamertag?u.gamertag:`Guest #${y}`,V=fn(new Date(u.lastSeenAt).getTime(),f);v(`
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${h(k)}</h2>
                      <span class="badge ${u.isPermanent?"badge-success":"badge-neutral"}">
                        ${u.isPermanent?"Permanent Gamertag":"24h Web Guest"}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${h(V)} (${h(M(u.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" id="btn-close-profile-modal" class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${J(u.visitCount)}x</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${h(Cn(u.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR SELF</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${J(u.selfPaidCount)}/${J(u.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${X(u.selfSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${u.giftOrderCount>0?"var(--warning)":"var(--text-primary)"};">${J(u.giftPaidCount)}/${J(u.giftOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${X(u.giftSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">DEVICE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${u.device==="desktop"?"Desktop":"Mobile"} &middot; ${h(u.country||u.region||"ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${J(u.visitorIds?.length||1)} browser${(u.visitorIds?.length||1)>1?"s":""}</div>
                  </div>
                </div>

                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                    <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${J(O.length)})</span>
                    ${u.giftedRecipients?.length?`<span class="badge badge-warning mono">${h(u.giftedRecipients.join(", "))}</span>`:""}
                  </div>
                  ${XI(O,!0)}
                </div>

                <div>
                  <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                    Purchased for Self (${J(i.length)})
                  </div>
                  ${XI(i,!1)}
                </div>
              </div>
            `,($)=>{let N=$.querySelector("#btn-close-profile-modal");if(N)N.addEventListener("click",Q)})}catch(n){Q(),_(n?.message||"Failed loading profile details","error")}}function t2(I,n){let u=I.liveFilter||"ALL",i=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),O=n.visitors.filter((k)=>{if(u==="CHECKOUT")return k.stage==="checkout"||k.stage==="qris"||k.stage==="done";if(u==="BROWSING")return k.stage==="browsing"||k.stage==="history";if(u==="MOBILE")return k.device==="mobile";if(u==="DESKTOP")return k.device==="desktop";return!0}),f=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],y=O.length===0?`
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
                ${O.map((k)=>{let V=r2(k),$=String(k.sessionId||"").slice(-6).toUpperCase(),N=k.gamertag?k.gamertag:`Visitor #${$}`,H=l2(i-(k.firstSeenAt||i)),z=fn(k.lastSeenAt,i),A=k.device==="desktop"?"Desktop":"Mobile",E=k.storeMode==="minecoins"?"Minecoins":"The Hive",x=`${k.region||"ID"} • ${k.currency||"IDR"}`,W=k.country&&k.country!==k.region?`<span class="badge badge-neutral mono">${h(k.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${V.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${h(N)}</span>
                                  <span class="badge ${V.badgeCls}">${h(V.badge)}</span>
                                  ${k.orderId?`<span class="badge badge-neutral mono">#${h(k.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${h(V.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${h(z)}</div>
                                <div>On site ${h(H)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${h(E)}</span>
                              <span class="badge badge-neutral mono">${h(x)}</span>
                              ${W}
                              <span class="badge badge-neutral">${h(A)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${h($)}</span>
                            </div>
                          </div>
                        `}).join("")}
              </div>
            `;return`
      ${I.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${h(I.presenceError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${n.totalOnline>0?"var(--success)":"var(--text-primary)"};">${J(n.totalOnline)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${J(n.byDevice?.mobile||0)} mobile &middot; ${J(n.byDevice?.desktop||0)} desktop</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${J((n.byStage?.browsing||0)+(n.byStage?.history||0))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${J(n.byStoreMode?.hive||0)} Hive &middot; ${J(n.byStoreMode?.minecoins||0)} Minecoins</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.checkout||0)>0?"var(--warning)":"var(--text-primary)"};">${J(n.byStage?.checkout||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.qris||0)>0?"var(--success)":"var(--text-primary)"};">${J(n.byStage?.qris||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${J(n.byStage?.done||0)} just completed</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${f.map((k)=>`
                  <button
                    type="button"
                    data-live-filter="${k.key}"
                    class="btn btn-sm btn-pill ${u===k.key?"btn-primary":"btn-secondary"}"
                  >${h(k.label)}</button>
                `).join("")}
      </div>

      ${y}
    `}function e2(I){let n=I.visitorStatsRange||"24h",u=On.find((x)=>x.key===n)||On[1],i=I.visitorStats;if(!i&&I.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let O=i||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},f=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),y=Array.isArray(O.trend)?O.trend:[],k=Math.max(1,...y.map((x)=>Number(x.uniqueVisitors)||0)),V=y.length>20?5:y.length>12?3:y.length>8?2:1,$=(O.byDevice?.mobile||0)+(O.byDevice?.desktop||0),N=$>0?Math.round((O.byDevice?.mobile||0)/$*100):0,H=$>0?100-N:0,z=Math.max(0,O.uniqueVisitors-O.returningVisitors),A=y.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${y.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${y.map((x,W)=>{let Y=Number(x.uniqueVisitors)||0,j=Y>0?Math.max(8,Math.round(Y/k*100)):3,C=W===0||W===y.length-1||W%V===0,L=Y>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${h(x.label)}: ${Y} unique visitor${Y===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${Y>0&&y.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${Y}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${j}%;border-radius:4px 4px 2px 2px;background:${L};opacity:${Y>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${C?h(x.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,E=O.frequentList.length===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div style="display:grid;gap:8px;">
                ${O.frequentList.map((x)=>{let W=String(x.visitorId||"").slice(-6).toUpperCase(),Y=x.gamertag?x.gamertag:`Guest #${W}`,j=Number(x.visitCount)>=3,C=fn(new Date(x.lastSeenAt).getTime(),f),L=Cn(x.firstSeenAt),p=x.country||x.region||"ID",Y0=x.device==="desktop"?"Desktop":"Mobile",a=x.profileKey||x.visitorId;return`
                          <button
                            type="button"
                            data-open-profile="${h(a)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${h(Y)}</span>
                                <span class="badge ${j?"badge-warning":"badge-accent"} mono">${j?"Frequent":"Returning"} &middot; ${J(x.visitCount)}x</span>
                                ${x.qrisCount>0?`<span class="badge badge-success mono">${J(x.qrisCount)} QRIS</span>`:""}
                                ${x.checkoutCount>0?`<span class="badge badge-neutral mono">${J(x.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${h(p)}</span>
                                <span class="badge badge-neutral">${h(Y0)}</span>
                                <span class="mono">First seen ${h(L)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${h(C)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `}).join("")}
              </div>
            `;return`
      ${I.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${h(I.visitorStatsError)}</div>`:""}

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${On.map((x)=>`
                <button
                  type="button"
                  data-stats-range="${x.key}"
                  class="btn btn-sm btn-pill ${n===x.key?"btn-primary":"btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${x.label}</button>
              `).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${J(O.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${On.map((x)=>{let W=Number(O.windows?.[x.key])||0,Y=n===x.key;return`
              <button
                type="button"
                data-stats-range="${x.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${Y?"var(--accent)":"var(--border-subtle)"};background:${Y?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${Y?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${x.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${J(W)}</div>
              </button>
            `}).join("")}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${h(u.label)})</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--accent-text);">${J(O.uniqueVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Today WIB: ${J(O.todayWibUnique)}</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">RETURNING (2+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.returningVisitors>0?"var(--success)":"var(--text-primary)"};">${J(O.returningVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${O.returnRatePercent}% return rate</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">FREQUENT (3+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.frequentVisitors>0?"var(--warning)":"var(--text-primary)"};">${J(O.frequentVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Regular visitors</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${n==="all"?"ONE-TIME (1x)":"NEW VISITORS"}</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${J(n==="all"?z:O.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${N}% mobile &middot; ${H}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${h(u.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${J(y.length?Math.max(...y.map((x)=>x.uniqueVisitors||0)):0)}</span>
        </div>
        ${A}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${h(u.label)})</div>
          ${O.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${O.topRegions.map((x)=>`<span class="badge badge-neutral mono">${h(x.region)} &middot; ${J(x.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${h(u.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${J(O.byDevice?.mobile||0)}</strong> (${N}%)</span>
            <span>Desktop <strong class="mono">${J(O.byDevice?.desktop||0)}</strong> (${H}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${N}%;background:var(--accent);"></div>
            <div style="width:${H}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs Gifted purchases (${h(u.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${J(O.frequentList.length)} shown</span>
        </div>
        ${E}
      </div>
    `}function nu(I){let n=I.visitorProfiles,u=I.visitorProfileFilter||"all",i=I.visitorProfileSearch||"";if(!n&&I.visitorProfilesLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;let O=n||{knownCount:0,guest24hCount:0,profiles:[],serverTime:new Date().toISOString()},f=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),y=[{key:"all",label:`All (${J(O.knownCount+O.guest24hCount)})`},{key:"known",label:`Gamertags Permanent (${J(O.knownCount)})`},{key:"guests",label:`Web Guests 24h (${J(O.guest24hCount)})`}],k=O.profiles.length===0?`
              <div class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Players who save their Gamertag are kept permanently with full Self vs Gifted-to-Others order history. Web guests without a Gamertag are kept for 24 hours.
                </div>
              </div>
            `:`
              <div style="display:grid;gap:10px;">
                ${O.profiles.map((V)=>{let $=String(V.visitorIds?.[0]||V.profileKey||"").slice(-6).toUpperCase(),N=V.gamertag?V.gamertag:`Guest #${$}`,H=fn(new Date(V.lastSeenAt).getTime(),f),z=M(V.lastSeenAt),A=Cn(V.firstSeenAt),E=V.country||V.region||"ID",x=V.device==="desktop"?"Desktop":"Mobile",W=V.visitCount>=3?"badge-warning":V.visitCount>=2?"badge-accent":"badge-neutral",Y=V.giftedRecipients&&V.giftedRecipients.length>0?V.giftedRecipients.slice(0,3).join(", ")+(V.giftedRecipients.length>3?` +${V.giftedRecipients.length-3}`:""):"";return`
                          <button
                            type="button"
                            data-open-profile="${h(V.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${V.isPermanent?"var(--success)":"var(--border-strong)"};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${h(N)}</span>
                                  <span class="badge ${V.isPermanent?"badge-success":"badge-neutral"}">
                                    ${V.isPermanent?"Permanent":"24h Guest"}
                                  </span>
                                  <span class="badge ${W} mono">${J(V.visitCount)}x visits</span>
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${V.selfOrderCount>0?`<span class="badge badge-success mono">Self: ${J(V.selfPaidCount)}/${J(V.selfOrderCount)} (${X(V.selfSpendIdr)})</span>`:""}
                                  ${V.giftOrderCount>0?`<span class="badge badge-warning mono">For Others: ${J(V.giftOrderCount)} &rarr; ${h(Y)}</span>`:""}
                                  ${V.totalOrderCount===0?'<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>':""}
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${h(H)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${h(z)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${h(E)}</span>
                              <span class="badge badge-neutral">${h(x)}</span>
                              <span class="mono">First seen ${h(A)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `}).join("")}
              </div>
            `;return`
      ${I.visitorProfilesError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${h(I.visitorProfilesError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAG PROFILES (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${J(O.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved forever with Self &amp; Gifted orders</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (LAST 24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${J(O.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Auto-cleared after 24h (stats preserved)</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${y.map((V)=>`
                    <button
                      type="button"
                      data-profile-filter="${V.key}"
                      class="btn btn-sm btn-pill ${u===V.key?"btn-primary":"btn-secondary"}"
                    >${h(V.label)}</button>
                  `).join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="input"
          value="${h(i)}"
          placeholder="Search gamertag or guest ID..."
          style="max-width:240px;height:34px;font-size:12.5px;"
        />
      </div>

      ${k}
    `}function jI(I){let{state:n}=I,u=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},i=n.liveSubTab==="stats"?"stats":n.liveSubTab==="profiles"?"profiles":"live",O=n.liveRefreshMs??5000,f=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],y=i==="stats"?n.visitorStatsLoading:i==="profiles"?n.visitorProfilesLoading:n.presenceLoading,k=i==="stats"?"First-party unique visitors, WIB daily totals, and returning repeat visitor analytics":i==="profiles"?"Permanent Last Seen for Gamertag players (Self vs Gifted purchases) & 24h recent web guests":`Real-time 60s heartbeats + instant action updates from zwush.store (auto-expires after ${u.ttlSeconds}s)`;return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
                <h1 style="margin:0;font-size:17px;font-weight:900;letter-spacing:-0.01em;">Live Storefront &amp; Traffic</h1>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">
                ${h(k)}
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${i==="live"?`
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
                ${Z.refresh}<span>${y?"Syncing...":"Refresh"}</span>
              </button>
            </div>
          </div>

          <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);align-self:flex-start;flex-wrap:wrap;">
            <button
              type="button"
              data-live-subtab="live"
              class="btn btn-sm btn-pill ${i==="live"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 13px;font-size:12px;"
            >Live Now (${J(u.totalOnline)})</button>
            <button
              type="button"
              data-live-subtab="stats"
              class="btn btn-sm btn-pill ${i==="stats"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 13px;font-size:12px;"
            >Traffic &amp; Returning</button>
            <button
              type="button"
              data-live-subtab="profiles"
              class="btn btn-sm btn-pill ${i==="profiles"?"btn-primary":"btn-ghost"}"
              style="height:30px;padding:0 13px;font-size:12px;"
            >Last Seen</button>
          </div>
        </div>

        ${i==="stats"?e2(n):i==="profiles"?nu(n):t2(n,u)}
      </div>
    `}function CI(I,n){let{state:u,render:i}=n,O=null,f=async($)=>{let N=$.target.closest("[data-open-profile]");if(N){let W=N.getAttribute("data-open-profile");if(W)a2(W);return}let H=$.target.closest("[data-live-subtab]");if(H){let W=H.getAttribute("data-live-subtab"),Y=W==="stats"?"stats":W==="profiles"?"profiles":"live";if(u.liveSubTab!==Y){if(u.liveSubTab=Y,i(),Y==="stats")await Q0(n);else if(Y==="profiles")await z0(n);else await k0(n);if(u.authenticated&&u.activeTab==="live")i()}return}let z=$.target.closest("[data-stats-range]");if(z){let W=z.getAttribute("data-stats-range")||"24h";if(u.visitorStatsRange!==W||!u.visitorStats){if(u.visitorStatsRange=W,i(),await Q0(n,W),u.authenticated&&u.activeTab==="live")i()}return}let A=$.target.closest("[data-profile-filter]");if(A){let W=A.getAttribute("data-profile-filter")||"all";if(u.visitorProfileFilter!==W){if(u.visitorProfileFilter=W,i(),await z0(n),u.authenticated&&u.activeTab==="live")i()}return}let E=$.target.closest("[data-live-filter]");if(E){u.liveFilter=E.getAttribute("data-live-filter")||"ALL",i();return}let x=$.target.closest("[data-live-refresh]");if(x){u.liveRefreshMs=Number(x.getAttribute("data-live-refresh"))||0,i();return}if($.target.closest("#btn-live-refresh-now")){if(u.liveSubTab==="stats"){if(await Promise.all([Q0(n),k0(n)]),i(),u.visitorStatsError)_(u.visitorStatsError,"error")}else if(u.liveSubTab==="profiles"){if(await Promise.all([z0(n),k0(n)]),i(),u.visitorProfilesError)_(u.visitorProfilesError,"error")}else if(await k0(n),i(),u.presenceError)_(u.presenceError,"error")}},y=($)=>{if($.target&&$.target.id==="last-seen-search"){if(u.visitorProfileSearch=$.target.value||"",O)clearTimeout(O);O=setTimeout(async()=>{if(await z0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="profiles"){i();let N=document.getElementById("last-seen-search");if(N)N.focus(),N.setSelectionRange(N.value.length,N.value.length)}},320)}};I.addEventListener("click",f),I.addEventListener("input",y);let k=null,V=u.liveRefreshMs??5000;if(V>0&&u.liveSubTab==="live")k=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live"||u.liveSubTab!=="live")return;if(await k0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="live")i()},V);return()=>{if(I.removeEventListener("click",f),I.removeEventListener("input",y),O)clearTimeout(O);if(k)clearInterval(k)}}function Iu(I=[]){let n=Array.isArray(I)?I:[],u=n.length;if(u===0)return{total:0,successCount:0,failedOrRefunded:0,successRate:0,refundFailRate:0,giftedCount:0,giftedRate:0,repeatRate:0,topProducts:[],topBuyers:[],avgDailyTokens:0};let i=0,O=0,f=0,y=0,k=0,$=Date.now()-2592000000,N=new Map,H=new Map;for(let j of n){let C=String(j?.status||"").toUpperCase(),L=C==="SUCCESS",p=["FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(C),Y0=["CANCELLED","EXPIRED","REFUNDED"].includes(C);if(L)i+=1;if(p)f+=1;if(L||p)O+=1;let a=String(j?.gamertag||"").trim(),W0=String(j?.buyerGamertag||"").trim(),P0=Boolean(W0&&a&&W0.toLowerCase()!==a.toLowerCase());if(P0&&!Y0)y+=1;let w0=new Date(j?.createdAt||0).getTime()||0,_0=Number(j?.totalNominal)||0,F0=Number(j?.tokenCost)||0;if(L&&w0>=$&&F0>0)k+=F0;if(!Y0&&_0>0){let b=String(j?.itemName||"Unknown Item").trim(),O0=N.get(b)||{itemName:b,qty:0,revenue:0};O0.qty+=1,O0.revenue+=_0,N.set(b,O0)}if(L){let b=(W0||a||String(j?.platformUserId||"Guest")).trim(),O0=b.toLowerCase(),R=H.get(O0)||{gamertag:b,selfCount:0,giftCount:0,totalSpend:0,lastAt:j?.createdAt||null};if(P0)R.giftCount+=1;else R.selfCount+=1;if(R.totalSpend+=_0,w0>(new Date(R.lastAt||0).getTime()||0))R.lastAt=j?.createdAt||R.lastAt;H.set(O0,R)}}let z=Array.from(N.values()).reduce((j,C)=>j+C.revenue,0),A=Array.from(N.values()).sort((j,C)=>C.revenue-j.revenue||C.qty-j.qty).slice(0,5).map((j)=>({...j,share:z>0?Math.max(4,Math.round(j.revenue/z*100)):0})),E=Array.from(H.values()),x=E.filter((j)=>j.selfCount+j.giftCount>=2).length,W=E.sort((j,C)=>C.totalSpend-j.totalSpend||C.selfCount+C.giftCount-(j.selfCount+j.giftCount)).slice(0,5),Y=n.filter((j)=>!["CANCELLED","EXPIRED","REFUNDED"].includes(String(j?.status||"").toUpperCase())).length;return{total:u,successCount:i,failedOrRefunded:f,successRate:O>0?Math.round(i/O*1000)/10:0,refundFailRate:O>0?Math.round(f/O*1000)/10:0,giftedCount:y,giftedRate:Y>0?Math.round(y/Y*1000)/10:0,repeatRate:E.length>0?Math.round(x/E.length*1000)/10:0,topProducts:A,topBuyers:W,avgDailyTokens:k/30}}function uu(I,n,u){let i=I?.windows||{},O={day:{key:"24h",label:"24H Unique",val:Number(I?.todayWibUnique??i["24h"])||0},week:{key:"7d",label:"7D Unique",val:Number(i["7d"])||0},month:{key:"30d",label:"30D Unique",val:Number(i["30d"])||0},year:{key:"1y",label:"1Y Unique",val:Number(i["1y"])||0},all:{key:"all",label:"All-Time Unique",val:Number(i.all)||0}},f=O[n]||O.all,y=f.val,k=y>0&&u>0?Math.min(100,Math.round(u/y*1000)/10):0;return{label:f.label,unique:y,cvr:k,returnRate:Number(I?.returnRatePercent)||0}}function iu(I,n){let u=(I.visitorProfiles?.profiles||[]).filter((i)=>i?.isKnown&&i?.gamertag);if(u.length>0)return u.map((i)=>({gamertag:i.gamertag,online:Boolean(i.isOnline),selfCount:Number(i.selfOrderCount)||0,giftCount:Number(i.giftedOrderCount)||0,totalSpend:(Number(i.selfTotalNominal)||0)+(Number(i.giftedTotalNominal)||0),visits:Number(i.visitCount)||0,lastAt:i.lastSeenAt||null})).sort((i,O)=>O.totalSpend-i.totalSpend||O.visits-i.visits).slice(0,5);return n.map((i)=>({...i,online:!1,visits:0}))}function qI(I){let{state:n}=I,u=$0(n),i=u?.performance||{label:"All Time",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0},O=c0(n.orders||[]),f=Number(u?.channels?.QRIS)||0,y=Z0(u,n.accounts,n.ledgerEntries),k=Iu(n.orders||[]),V=Number(n.presence?.totalOnline)||0,$=(Number(n.presence?.byStage?.checkout)||0)+(Number(n.presence?.byStage?.qris)||0),N=uu(n.visitorStats,n.financeRange||"all",Number(i.salesCount)||0),H=k.avgDailyTokens>0&&y.totalTokens>0?Math.round(y.totalTokens/k.avgDailyTokens):null,z=y.totalTokens<=0?"0 tok":H!==null?`~${H}d runway (${J(y.totalTokens)} tok)`:`${J(y.totalTokens)} tok ready`,A=[...n.orders||[]].sort((Y,j)=>(new Date(j.createdAt||0).getTime()||0)-(new Date(Y.createdAt||0).getTime()||0)).slice(0,5),E=iu(n,k.topBuyers),x=(u?.categories||[]).filter((Y)=>Y.code==="HIVE"||Y.code==="COIN"),W=n.hiveEventSale||null;return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Executive Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Business Overview</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${h(i.label)} &middot; ${n.maintenance?.active?"Maintenance Mode":"Storefront Live"} &middot;
              <span class="mono" style="color:var(--accent-text);font-weight:700;">${J(V)} online</span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
              ${Z.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${Z.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <!-- Operational Alerts Strip -->
        <div class="no-scrollbar" style="display:flex;align-items:center;gap:8px;overflow-x:auto;padding-bottom:2px;">
          ${O>0?`<button type="button" data-nav="orders" data-nav-order-filter="NEEDS_ACTION" class="badge badge-warning" style="padding:7px 13px;font-size:12px;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--warning);"></span>
                       <span>${J(O)} Order(s) Need Action</span>
                     </button>`:`<button type="button" data-nav="orders" class="badge badge-success" style="padding:7px 13px;font-size:12px;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--success);"></span>
                       <span>All Orders Clear</span>
                     </button>`}
          ${f>0?`<button type="button" data-open-balance-sync="transfer" class="badge badge-accent mono" style="padding:7px 13px;font-size:12px;">
                       GoPay QRIS ${X(f)} ready to settle
                     </button>`:`<button type="button" data-nav="finance" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;">
                       Treasury: ${X(u?.bankBalance||0)}
                     </button>`}
          <button type="button" data-nav-finance-subtab="wallets" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;">
            Stock: ${h(z)}
          </button>
          <button type="button" data-nav="live" class="badge badge-info" style="padding:7px 13px;font-size:12px;">
            <span class="${V>0?"live-pulse-dot":""}" style="width:7px;height:7px;border-radius:99px;background:var(--info);"></span>
            <span>${J(V)} Live${$>0?` · ${$} Checkout`:""}</span>
          </button>
          ${W?.enabled?`<button type="button" data-nav-store-subtab="promos" class="badge badge-purple" style="padding:7px 13px;font-size:12px;">
                       Event: ${h(W.eventName||"Hive Sale")} (-${Number(W.discountPercent)||0}%)
                     </button>`:""}
        </div>

        <!-- Core Business KPI Strip -->
        <div class="grid-4">
          <div class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Gross Revenue</span>
              <span class="badge badge-muted" style="font-size:10.5px;">${h(i.label)}</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;">${X(i.grossRevenue)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">AOV <strong style="color:var(--text-secondary);">${X(i.aov)}</strong></div>
          </div>

          <button type="button" data-nav="finance" class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;text-align:left;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Net Profit</span>
              <span class="badge ${i.netProfit>=0?"badge-success":"badge-danger"} mono" style="font-size:10.5px;">${i.marginPercent}%</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;color:${i.netProfit>=0?"var(--success)":"var(--danger)"};">${X(i.netProfit)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">COGS ${X(i.capitalCost)}</div>
          </button>

          <button type="button" data-nav="orders" class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;text-align:left;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Completed Sales</span>
              <span class="badge badge-info mono" style="font-size:10.5px;">${k.successRate}% ok</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;">${J(i.salesCount)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Repeat ${k.repeatRate}% &middot; Gifted ${k.giftedRate}%</div>
          </button>

          <button type="button" data-nav="live" class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;text-align:left;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${h(N.label)}</span>
              <span class="badge badge-purple mono" style="font-size:10.5px;">${N.cvr}% CVR</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;">${J(N.unique)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${N.returnRate}% returning &middot; ${J(V)} live</div>
          </button>
        </div>

        <!-- Business Intelligence Row: Sales Performance + Top Products & Mix -->
        <div class="grid-split">
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${$I(I)}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div>
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Selling Products</h2>
                <div style="font-size:12px;color:var(--text-muted);">Ranked by revenue from loaded orders</div>
              </div>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">P&amp;L &rarr;</button>
            </div>

            ${k.topProducts.length===0?'<div class="recessed" style="padding:16px;font-size:12.5px;color:var(--text-muted);text-align:center;">No completed orders yet to rank products.</div>':`<div style="display:flex;flex-direction:column;gap:11px;">
                         ${k.topProducts.map((Y)=>`
                                   <div style="display:flex;flex-direction:column;gap:5px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;">
                                       <div class="truncate">
                                         <strong>${h(Y.itemName)}</strong>
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;"> &middot; ${J(Y.qty)}x</span>
                                       </div>
                                       <span class="mono" style="font-weight:800;flex-shrink:0;">${X(Y.revenue)}</span>
                                     </div>
                                     <div style="width:100%;height:7px;border-radius:999px;background:var(--bg-recessed);overflow:hidden;">
                                       <div style="width:${Y.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </div>
                                 `).join("")}
                       </div>`}

            ${x.length>0?`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--border);">
                         ${x.map((Y)=>`
                                   <div class="recessed" style="padding:10px 12px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11.5px;color:var(--text-muted);">
                                       <span>${h(Y.label)}</span>
                                       <strong class="mono">${Y.revenueSharePercent}%</strong>
                                     </div>
                                     <div class="mono" style="font-size:14px;font-weight:800;margin-top:3px;">${X(Y.grossRevenue)}</div>
                                   </div>
                                 `).join("")}
                       </div>`:""}
          </div>
        </div>

        <!-- Operations & Customer Intelligence Row -->
        <div class="grid-split">
          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div>
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Recent Orders</h2>
                <div style="font-size:12px;color:var(--text-muted);">
                  Fulfillment <strong class="mono" style="color:var(--success);">${k.successRate}%</strong> &middot;
                  Refund/Fail <strong class="mono" style="color:var(--danger);">${k.refundFailRate}%</strong>
                </div>
              </div>
              <button type="button" data-nav="orders" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">Open Queue &rarr;</button>
            </div>

            ${A.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No orders loaded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${A.map((Y)=>{let j=Boolean(Y.buyerGamertag&&Y.gamertag&&String(Y.buyerGamertag).toLowerCase()!==String(Y.gamertag).toLowerCase());return`
                                   <button type="button" data-nav-order-id="${h(Y.id)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <strong class="truncate" style="font-size:13.5px;">${h(Y.itemName)}</strong>
                                         ${j?'<span class="badge badge-purple" style="font-size:10px;padding:1px 7px;">GIFT</span>':""}
                                       </div>
                                       <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         ${h(Y.gamertag)} &middot; ${h(Y.id)} &middot; ${h(j0(Y.createdAt))}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                                       <strong class="mono" style="font-size:13.5px;">${X(Y.totalNominal)}</strong>
                                       ${e(Y.status)}
                                     </div>
                                   </button>
                                 `}).join("")}
                       </div>`}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div>
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Repeat Buyers</h2>
                <div style="font-size:12px;color:var(--text-muted);">Self vs gifted purchases &amp; LTV</div>
              </div>
              <button type="button" data-nav-live-subtab="profiles" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">Last Seen &rarr;</button>
            </div>

            ${E.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No buyer profiles recorded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${E.map((Y)=>`
                                   <button type="button" data-nav-live-subtab="profiles" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;">
                                         ${Y.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${h(Y.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${J(Y.selfCount)}x &middot; Gifted ${J(Y.giftCount)}x${Y.visits>0?` &middot; ${J(Y.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13.5px;color:var(--accent-text);">${X(Y.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${h(j0(Y.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}
          </div>
        </div>
      </div>
    `}function ZI(I,n){let u=I.querySelector("#home-view-root");if(!u)return()=>{};return Xn(u,n),u.querySelectorAll("[data-open-quicklog]").forEach((i)=>{i.addEventListener("click",()=>{A0(n,i.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((i)=>{i.addEventListener("click",()=>{B0(n,i.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.allSettled([p0(n),k0(n),Q0(n),z0(n)]),_("Business overview synced","success")}catch(i){_(i?.message||"Failed syncing business overview","error")}finally{n.state.financeLoading=!1,n.render()}}),()=>{}}var GI=5242880,Ou=new Set(["image/jpeg","image/png","image/webp"]),qn="https://zwush.store",gI=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],fu=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function dI(I){return String(I||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function s0(I={},n=qn){let u=String(n||qn).trim().replace(/\/+$/,"")||qn,i=String(I?.targetMode||"ITEM").toUpperCase(),O=new URLSearchParams;if(i==="ITEM"){let k=String(I?.itemName||"").trim();if(k)O.set("item",k)}else if(i==="BANNER"){let k=String(I?.bannerId||"1").trim()||"1";O.set("banner",k)}else if(i==="CATEGORY"){let k=String(I?.category||"").trim(),V=String(I?.searchQuery||"").trim(),$=String(I?.sort||"").trim();if(k&&k!=="all")O.set("category",k);if(V)O.set("q",V);if($)O.set("sort",$)}let f=dI(I?.voucherCode);if(f)O.set("voucher",f);if(I?.openCheckout&&i==="ITEM")O.set("checkout","1");let y=O.toString();return y?`${u}/?${y}`:`${u}/`}function DI(I={}){let n=Array.isArray(I.catalogItems)?I.catalogItems:[],u=Array.isArray(I.banners)?I.banners:[],i=u.find((O)=>O?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:i?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function u0(I){let n=DI(I);if(!I.linkGen||typeof I.linkGen!=="object")I.linkGen=n;let u=I.linkGen;if(!u.itemName&&!u._itemEdited&&n.itemName)u.itemName=n.itemName;if(!u.bannerId&&n.bannerId)u.bannerId=n.bannerId;return u}async function QI(I,n="Copied to clipboard"){try{await navigator.clipboard.writeText(I),_(n,"success")}catch{_("Copy failed; select URL manually","warning")}}function yu(I){let n="=".repeat((4-I.length%4)%4),u=(I+n).replace(/-/g,"+").replace(/_/g,"/"),i=window.atob(u),O=new Uint8Array(i.length);for(let f=0;f<i.length;++f)O[f]=i.charCodeAt(f);return O}function TI(I){if(!I)return"";let n=new Uint8Array(I),u="";for(let i=0;i<n.byteLength;i++)u+=String.fromCharCode(n[i]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function hu(I){return new Promise((n,u)=>{let i=new FileReader;i.onload=()=>{let O=String(i.result||""),f=O.indexOf(","),y=f>=0?O.slice(f+1):O;n({imageBase64:y,imageMimetype:I.type,previewUrl:O})},i.onerror=()=>u(new Error("Failed reading image file")),i.readAsDataURL(I)})}async function Zn(I,n={}){if(!I)throw new Error("No file selected");if(!Ou.has(I.type))throw new Error("Image must be JPEG, PNG, or WebP");if(I.size>GI)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(n.maxDimension)||1280),i=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let O="";try{O=URL.createObjectURL(I);let f=await new Promise((V,$)=>{let N=new Image;N.onload=()=>V(N),N.onerror=()=>$(new Error("Image decode failed")),N.src=O}),y=f.naturalWidth||f.width||0,k=f.naturalHeight||f.height||0;if(y>0&&k>0){let V=Math.min(1,u/Math.max(y,k)),$=Math.max(1,Math.round(y*V)),N=Math.max(1,Math.round(k*V)),H=V<1,z=document.createElement("canvas");z.width=$,z.height=N;let A=z.getContext("2d");if(A){A.imageSmoothingEnabled=!0,A.imageSmoothingQuality="high",A.drawImage(f,0,0,$,N);let E=z.toDataURL("image/webp",i);if(E.startsWith("data:image/webp;base64,")){let x=E.slice(23),W=Math.floor(x.length*3/4);if((H||W<I.size*0.95)&&W<=GI)return{imageBase64:x,imageMimetype:"image/webp",previewUrl:E}}}}}catch{}finally{if(O)URL.revokeObjectURL(O)}}return hu(I)}function $u(){if(typeof navigator==="undefined")return"Admin Browser";let I=navigator.userAgent||"";if(/Android/i.test(I))return"Android PWA";if(/iPhone|iPad/i.test(I))return"iOS Device";if(/Linux/i.test(I))return"Linux Desktop";if(/Windows/i.test(I))return"Windows Desktop";if(/Mac/i.test(I))return"Mac Desktop";return"Admin Browser"}async function ku(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let I=await navigator.serviceWorker.getRegistration();if(!I)return null;let n=await I.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function F(I){let[n,u,i,O,f,y,k,V,$,N,H,z,A]=await Promise.allSettled([g("/api/accounts?includeArchived=true"),g("/api/admin/maintenance"),g("/api/vouchers/status"),g("/api/vouchers"),g("/api/banners/admin"),g("/api/catalog"),g("/api/admin/push/vapid-public-key"),g("/api/admin/push/subscriptions"),ku(),g("/api/admin/theme"),g("/api/admin/catalog/minecoins"),g("/api/admin/catalog/hive"),g("/api/admin/hive-sale")]),{state:E}=I;if(n.status==="fulfilled")E.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],E.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(u.status==="fulfilled")E.maintenance=u.value.maintenance||{active:!1,reason:null};if(i.status==="fulfilled")E.globalDiscount=Number(i.value.discountPercent)||0;if(O.status==="fulfilled")E.vouchers=Array.isArray(O.value.vouchers)?O.value.vouchers:[];if(f.status==="fulfilled")E.banners=Array.isArray(f.value.banners)?f.value.banners:[];if(y.status==="fulfilled")E.catalogItems=Array.isArray(y.value.items)?y.value.items:[];if(k.status==="fulfilled")E.vapid={publicKey:k.value.publicKey||"",configured:Boolean(k.value.configured)};if(V.status==="fulfilled")E.pushSubscriptions=Array.isArray(V.value.subscriptions)?V.value.subscriptions:[];if($.status==="fulfilled")E.localPushEndpoint=$.value;if(N.status==="fulfilled")E.storefrontTheme=N.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(H.status==="fulfilled")E.minecoinProducts=Array.isArray(H.value.products)?H.value.products:[],E.minecoinsError=null;else E.minecoinsError=H.reason?.message||"Failed loading Minecoins catalog";if(z.status==="fulfilled")E.adminHiveItems=Array.isArray(z.value.items)?z.value.items:[],E.adminHiveSummary=z.value.summary||null,E.adminHiveError=null;else E.adminHiveError=z.reason?.message||"Failed loading Hive catalog";if(A.status==="fulfilled"&&A.value?.hiveSale)E.hiveEventSale=A.value.hiveSale}function zu(I){let n=Boolean(I.showArchivedAccounts),u=I.accounts.filter((f)=>n?!0:f.status!=="RETIRED"&&f.status!=="BANNED"),i=I.accountsSummary?.totalTokens??0,O=I.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${J(i)} tok</strong>
              &middot; ${O} archived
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
                    ${u.map((f)=>{let y=f.status==="RETIRED"||f.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${y?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${h(f.gamertag)}</strong>
                                      ${e(f.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${h(j0(f.lastSyncedAt))}
                                      ${f.costumeTokens>0?` &middot; ${J(f.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${f.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${h(f.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${J(f.tokenBalance)} tok</strong>
                                </div>
                                ${!y?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${h(f.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${h(f.id)}" class="btn btn-sm btn-secondary">${f.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${h(f.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${h(f.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${h(M(f.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function Vu(I){let n=I.maintenance||{active:!1,reason:null},i=[0,5,10,15,20,25,30].map((O)=>({value:String(O),label:`${O}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${n.active?`Active (${h(n.source||"manual")})`:"Checkout live on zwush.store"}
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
              value="${h(n.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${n.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${h(M(n.nextScheduledSyncAt))} (${h(n.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(I.globalDiscount)||0}%</strong>
          </div>
          ${w({options:i,value:String(I.globalDiscount||0),action:"set-discount"})}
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
    `}function Eu(I){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${I.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${I.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${I.vouchers.map((n)=>{let u=n.discountType==="PERCENT"?`${n.discountValue}%`:X(n.discountValue),i=n.maxUses?`${n.usedCount}/${n.maxUses}`:`${n.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${h(n.code)}</strong>
                                      <span class="badge badge-accent mono">${h(u)}</span>
                                      <span class="badge ${n.active?"badge-success":"badge-muted"}">${n.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${h(i)}
                                      ${n.expiresAt?` &middot; Expires ${h(M(n.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${D({checked:Boolean(n.active),label:`Toggle voucher ${n.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${h(n.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${h(s0({targetMode:"VOUCHER_ONLY",voucherCode:n.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${h(n.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${h(n.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function Hu(I){return`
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
                                  ${n.resolvedImageUrl?`<img src="${h(n.resolvedImageUrl)}" alt="${h(n.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${h(n.title)}</strong>
                                      ${n.badge?`<span class="badge badge-accent">${h(n.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${h(n.actionType)}${n.actionValue?`: ${h(n.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${D({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${h(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${h(s0({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${h(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${h(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Au(I){let n=u0(I),u=gI.some((Y)=>Y.value===n.targetMode)?n.targetMode:"ITEM",i=Array.isArray(I.catalogItems)?I.catalogItems:[],O=Array.isArray(I.banners)?I.banners:[],f=Array.isArray(I.vouchers)?I.vouchers:[],y=String(n.itemSearch||"").trim().toLowerCase(),k=y?i.filter((Y)=>String(Y?.name||"").toLowerCase().includes(y)):i,V=k.length>0?k.slice(0,60).map((Y)=>({value:Y.name,label:`${Y.name} (${Y.tokenCost} tok)`})):[{value:"",label:i.length===0?"Catalog not loaded yet":"No matching catalog items"}],$=[{value:"1",label:"First Active Banner (1)"},...O.map((Y)=>({value:Y.id,label:`#${Y.sortOrder} · ${Y.title}${Y.enabled?"":" (DISABLED)"}`}))],N=new Set;for(let Y of i){let j=String(Y?.categoryId||Y?.category||"").trim().toLowerCase();if(j)N.add(j)}let H=[{value:"",label:"All Categories"},...Array.from(N).sort().map((Y)=>({value:Y,label:Y.charAt(0).toUpperCase()+Y.slice(1)}))],z=[...f].sort((Y,j)=>Number(Boolean(j?.active))-Number(Boolean(Y?.active))),A=[{value:"",label:"No voucher"},...z.map((Y)=>{let j=Y.discountType==="PERCENT"?`${Y.discountValue}%`:X(Y.discountValue);return{value:Y.code,label:`${Y.code} (${j})${Y.active?"":" · INACTIVE"}`}})],E=dI(n.voucherCode);if(E&&!A.some((Y)=>Y.value===E))A.push({value:E,label:`${E} (Custom)`});let x=s0(n),W="";if(u==="ITEM")W=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${h(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${G({id:"lg-item-select",options:V,value:n.itemName||V[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${h(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")W=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${G({id:"lg-banner-select",options:$,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")W=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${G({id:"lg-category-select",options:H,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${h(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${G({id:"lg-sort-select",options:fu,value:n.sort||"",action:"lg-set-sort"})}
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
          ${w({options:gI,value:u,action:"lg-mode"})}
        </div>

        ${W}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${G({id:"lg-voucher-select",options:A,value:E,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${h(n.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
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
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${h(x)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${h(x)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function Nu(I){let n=C0(),u=I.vapid||{configured:!1,publicKey:""},i=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,O=Boolean(I.localPushEndpoint);return`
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
                ${!u.configured?"Server VAPID keys not configured":!i?"Browser PushManager unavailable":O?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${D({id:"switch-push-device",checked:O,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!i||Boolean(I.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${I.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':I.pushSubscriptions.map((f)=>{let y=I.localPushEndpoint&&f.endpoint===I.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${h(f.deviceLabel)}</strong>
                                      ${y?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${h(f.lastUsedAt?j0(f.lastUsedAt):j0(f.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${h(f.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var xu=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function pI(I){let n=String(I||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function Yu(I){let n=I.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(n.event||"default").toLowerCase(),i=n.fxEnabled!==!1;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${h(u.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${xu.map((O)=>{let f=u===O.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${h(O.value)}"
                  class="theme-option-card ${f?"is-selected":""}"
                  aria-pressed="${f?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${O.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${O.icon} ${h(O.label)}</strong>
                    ${f?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${h(O.desc)}</div>
                </button>
              `}).join("")}
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:13px;font-weight:700;">Seasonal Particle FX (Adaptive 1GB RAM)</div>
            <div style="font-size:11.5px;color:var(--text-muted);">
              ${i?"Enabled — automatically scales down on low-RAM phones":"Disabled — static seasonal decor only"}
            </div>
          </div>
          ${D({id:"switch-sf-theme-fx",checked:i,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function Wu(I){let n=Array.isArray(I.minecoinProducts)?I.minecoinProducts:[],u=n.filter((i)=>i.active&&i.availabilityStatus==="AVAILABLE").length;return`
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
                     ${h(I.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:n.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.map((i)=>{let O=i.originalPrice>i.rupiahPrice&&i.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${i.resolvedImageUrl?`<img src="${h(i.resolvedImageUrl)}" alt="${h(i.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${h(i.name)}</strong>
                                        ${i.badge?`<span class="badge badge-accent">${h(i.badge)}</span>`:""}
                                        ${pI(i.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${i.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${J(i.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${X(i.rupiahPrice)}</strong>
                                        ${O?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${X(i.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${D({checked:Boolean(i.active&&i.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${i.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${h(i.id)}"`})}
                                    <button type="button" data-mc-edit="${h(i.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${h(i.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function _u(I){let n=Array.isArray(I.adminHiveItems)?I.adminHiveItems:[],u=I.adminHiveSummary||{total:n.length,active:n.filter(($)=>$.active&&$.availabilityStatus==="AVAILABLE").length,expired:n.filter(($)=>$.availabilityStatus==="EXPIRED").length,soldOut:n.filter(($)=>$.availabilityStatus==="SOLD_OUT").length,hidden:n.filter(($)=>$.availabilityStatus==="HIDDEN").length,customized:n.filter(($)=>$.hasCustomImage||$.customName||$.customCategory||$.customNote).length},i=I.hiveCatalogFilter||"ALL",O=String(I.hiveCatalogSearch||"").trim().toLowerCase(),f=Number(I.hiveCatalogLimit)||24,y=n.filter(($)=>{if(i==="AVAILABLE"&&!($.active&&$.availabilityStatus==="AVAILABLE"))return!1;if(i==="EXPIRED"&&$.availabilityStatus!=="EXPIRED")return!1;if(i==="SOLD_OUT"&&$.availabilityStatus!=="SOLD_OUT")return!1;if(i==="HIDDEN"&&$.availabilityStatus!=="HIDDEN")return!1;if(i==="CUSTOMIZED"&&!($.hasCustomImage||$.customName||$.customCategory||$.customNote))return!1;if(O){if(!`${$.name} ${$.displayName||""} ${$.category} ${$.effectiveCategory||""} ${$.customNote||""}`.toLowerCase().includes(O))return!1}return!0}),k=y.slice(0,f),V=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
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
            value="${h(I.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${w({options:V,value:i,action:"hive-cat-filter"})}
        </div>

        ${I.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${h(I.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:k.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${k.map(($)=>{let N=Boolean($.hasCustomImage||$.customName||$.customCategory||$.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!$.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${$.resolvedImageUrl?`<img src="${h($.resolvedImageUrl)}" alt="${h($.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${h($.displayName)}</strong>
                                      ${pI($.availabilityStatus)}
                                      ${N?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${$.customName?`<span class="mono">Hive: ${h($.name)}</span> &middot; `:""}
                                      <span>${h($.effectiveCategory)}</span> &middot;
                                      <span class="mono">${J($.tokenCost)} tok</span> &middot;
                                      <span class="mono">${X($.rupiahPrice)}</span>
                                      ${$.soldCount>0?` &middot; ${J($.soldCount)} sold`:""}
                                    </div>
                                    ${$.deactivatedAt&&$.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${h(M($.deactivatedAt))}</div>`:""}
                                    ${$.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${h($.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${h($.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                   </div>`}

        ${y.length>k.length?`<button type="button" id="btn-hive-catalog-more" class="btn btn-sm btn-secondary">
                     Show more (${y.length-k.length} remaining)
                   </button>`:""}
      </div>
    `}function MI(I){let n=Math.max(0,Math.floor(Number(I)||0)),u=Math.floor(n/86400),i=Math.floor(n%86400/3600),O=Math.floor(n%3600/60);if(u>0)return`${u}d ${i}h`;if(i>0)return`${i}h ${O}m`;return`${O}m ${n%60}s`}function PI(I){let n=String(I.level||"info").toLowerCase(),u=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",i=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",O=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",f="";try{f=new Date(I.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{f=String(I.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${h(f)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${i};color:${O};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${h(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${h(I.message||"")}</span>
    </div>`}function Ku(I){let n=Array.isArray(I.serverLogs)?I.serverLogs:[],u=I.serverLogsLevel||"all",i=(I.serverLogsQuery||"").trim().toLowerCase(),O=Boolean(I.serverLogsLive),f=I.serverLogsMeta||null,y=n.filter((V)=>{if(u!=="all"&&String(V.level||"info").toLowerCase()!==u)return!1;if(i&&!String(V.message||"").toLowerCase().includes(i))return!1;return!0}),k=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${O?"badge-success":"badge-muted"}">${O?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${f?`Uptime ${h(MI(f.uptimeSec))} · RAM ${h(String(f.memoryMb??"-"))} MB · ${h(String(f.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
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
            ${w({options:k,value:u,action:"logs-level"})}
          </div>
          <input
            id="input-logs-search"
            type="search"
            class="field-input mono"
            value="${h(I.serverLogsQuery||"")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${I.serverLogsError?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${h(I.serverLogsError)}</div>`:""}

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${y.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${I.serverLogsLoading?"Loading server logs...":n.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:y.map(PI).join("")}
        </div>
      </div>
    `}function Ju(I){let n=I.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},u=Array.isArray(n.itemNames)?n.itemNames:[],i=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},O=new Set(u.map((z)=>String(z).toLowerCase())),f=Array.isArray(I.adminHiveItems)&&I.adminHiveItems.length>0?I.adminHiveItems.filter((z)=>z.active):Array.isArray(I.catalogItems)?I.catalogItems:[],y=new Map(f.map((z)=>[String(z.name||"").toLowerCase(),z])),k=String(I.hiveSaleSearch||"").trim().toLowerCase(),V=k?f.filter((z)=>String(z.name||"").toLowerCase().includes(k)):f,$=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],N=[20,25,33,50],H=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0)));return`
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
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${h(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${$.map((z)=>`<button type="button" data-hive-sale-preset-name="${h(z)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${h(z)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${H}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${N.map((z)=>`<button type="button" data-hive-sale-preset-pct="${z}" class="btn btn-sm ${H===z?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${z}%</button>`).join("")}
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
              value="${h(n.showcaseSubtitle||"")}"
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
                       ${u.map((z)=>{let A=y.get(String(z).toLowerCase())||null,E=A?.tokenCost??null,x=Number(A?.originalPrice)||0,W=Number(A?.rupiahPrice)||0,Y=x>0&&H>0&&H<80?Math.round(x/(1-H/100)/1000)*1000:x,j=i[z]??i[Object.keys(i).find((C)=>C.toLowerCase()===z.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${h(z)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${E!==null?`Synced: ${E} tok · `:""}${W>0?`Real Zwush: ${X(W)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${h(z)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${j!==""&&Number(j)>0?Number(j):""}"
                                         placeholder="${Y>0?`Auto ${Y}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${h(z)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item dipilih. Klik "+ Semua Rank" atau pilih item dari daftar di bawah.</div>'}

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${h(I.hiveSaleSearch||"")}"
            placeholder="Cari item Hive untuk ditambahkan (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:160px;overflow-y:auto;padding-top:2px;">
            ${V.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':V.slice(0,60).map((z)=>{let A=O.has(String(z.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${h(z.name)}" class="btn btn-sm ${A?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${A?"✓ ":"+ "}${h(z.displayName||z.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Kosongkan Harga Normal untuk hitung otomatis dari % event. Harga jual asli QRIS tetap dari backend (tidak pernah diubah).
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Diskon Event</button>
        </div>
      </div>
    `}var Xu=[{key:"catalog",label:"Catalog & Accounts"},{key:"promos",label:"Theme & Promos"},{key:"controls",label:"Store Controls"},{key:"system",label:"Logs & Security"}];function wI(I){let{state:n}=I,u=n.storeSubTab||"catalog",i=u==="promos"?`
              ${Yu(n)}
              ${Ju(n)}
              <div class="grid-2">
                ${Eu(n)}
                ${Hu(n)}
              </div>
              ${Au(n)}
            `:u==="controls"?Vu(n):u==="system"?`
              ${Ku(n)}
              ${Nu(n)}
            `:`
              ${zu(n)}
              ${Wu(n)}
              ${_u(n)}
            `;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Store &amp; Settings</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Catalog, gift accounts, seasonal themes, promos, live Docker logs &amp; security</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${Z.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="subtab-strip no-scrollbar" role="tablist" aria-label="Store sections">
          ${Xu.map((O)=>{let f=u===O.key;return`<button type="button" role="tab" aria-selected="${f?"true":"false"}" data-store-subtab="${O.key}" class="subtab-pill ${f?"is-active":""}">${h(O.label)}</button>`}).join("")}
        </div>

        ${i}
      </div>
    `}function ju(I){v(`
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
        `,async(n)=>{let u=n.querySelector("#ms-login-status");try{let i=await q("/api/accounts/login",{});if(!n.isConnected)return;let O=i.fullUrl||i.verificationUri||"https://www.microsoft.com/link",f=typeof i.loginBrowserUrl==="string"&&i.loginBrowserUrl?i.loginBrowserUrl:"";u.innerHTML=`
                  ${f?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${h(f)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${h(i.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${h(O)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${f?"btn-secondary":"btn-primary"}">${f?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(f),_("Proxied login link copied","success")}catch{_("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.userCode||""),_("Device code copied","success")}catch{_("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await F(I),I.render(),Q(),_("Accounts refreshed","success")})}catch(i){if(!n.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${h(i?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function UI(I,n){let u=Boolean(I),i=I?.discountType||"PERCENT",O=I?Boolean(I.active):!0,f=X0(I?.expiresAt),y=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?`Edit Voucher ${h(I.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${h(I?.code||"")}" ${u?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${w({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:i,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${h(I?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${I?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${h(f)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${D({id:"v-active-switch",checked:O,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;v(y,(k)=>{let V=k.querySelector("#v-val-label");c(k,"v-type",($)=>{if(i=$,V)V.textContent=i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),k.querySelector("#v-active-switch")?.addEventListener("click",($)=>{O=!O,$.currentTarget.setAttribute("aria-checked",O?"true":"false")}),k.querySelector("#voucher-modal-form")?.addEventListener("submit",async($)=>{$.preventDefault();let N=k.querySelector("#v-code").value.trim().toUpperCase(),H=Number(k.querySelector("#v-val").value),z=k.querySelector("#v-max").value.trim(),A=k.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(N)){_("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(i==="PERCENT"&&(H<1||H>90)){_("Percentage discount must be 1–90%","error");return}if(i==="FLAT"&&H<1000){_("Flat discount must be at least Rp 1.000","error");return}let E={discountType:i,discountValue:H,maxUses:z?Number(z):null,expiresAt:A?new Date(A).toISOString():null},x=k.querySelector("#v-submit");x.disabled=!0;try{if(u)await o(`/api/vouchers/${encodeURIComponent(N)}`,{...E,active:O}),_(`Updated voucher ${N}`,"success");else await q("/api/vouchers",{code:N,...E}),_(`Created voucher ${N}`,"success");Q(),await F(n),n.render()}catch(W){_(W?.message||"Failed saving voucher","error"),x.disabled=!1}})})}function FI(I,n){let u=Boolean(I),i=I?.actionType||"NONE",O=I?Boolean(I.enabled):!0,f=I?.imageUrl?"url":"upload",y=null,k=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],V=(n.state.catalogItems||[]).map((N)=>({value:N.name,label:`${N.name} (${N.tokenCost} tok)`})),$=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${h(I?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${h(I?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${h(I?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${h(I?.ctaLabel||"")}" placeholder="Lihat Item Promo" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${I?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${G({id:"b-action-type",options:k,value:i,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${h(I?.actionValue||"")}" placeholder="${i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${i==="EVENT_SALE"||i==="NONE"?"disabled":""} />
            ${V.length>0?`<div id="b-item-picker-wrap" style="display:${i==="ITEM"?"block":"none"};margin-top:4px;">
                         ${G({id:"b-item-picker",options:V,value:I?.actionValue||V[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${w({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:f,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${f==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${f==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${h(I?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${D({id:"b-enabled-switch",checked:O,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;v($,(N)=>{let H=N.querySelector("#b-item-picker-wrap"),z=N.querySelector("#b-action-val"),A=N.querySelector("#b-img-upload-box"),E=N.querySelector("#b-img-url-box"),x=s(N,(W,Y)=>{if(W==="set-banner-act"){if(i=Y,H)H.style.display=i==="ITEM"?"block":"none";if(z){let j=i==="NONE"||i==="EVENT_SALE";if(z.disabled=j,z.placeholder=i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",j)z.value=""}}else if(W==="pick-banner-item"&&z)z.value=Y});return c(N,"b-img-mode",(W)=>{if(f=W,A)A.style.display=f==="upload"?"block":"none";if(E)E.style.display=f==="url"?"block":"none"}),N.querySelector("#b-img-file")?.addEventListener("change",async(W)=>{let Y=W.target.files?.[0];if(!Y){y=null;return}try{y=await Zn(Y),_(`Image ready (${Math.round(Y.size/1024)} KB)`,"info")}catch(j){y=null,W.target.value="",_(j?.message||"Invalid image","error")}}),N.querySelector("#b-enabled-switch")?.addEventListener("click",(W)=>{O=!O,W.currentTarget.setAttribute("aria-checked",O?"true":"false")}),N.querySelector("#banner-modal-form")?.addEventListener("submit",async(W)=>{W.preventDefault();let Y={title:N.querySelector("#b-title").value.trim(),subtitle:N.querySelector("#b-subtitle").value.trim()||null,badge:N.querySelector("#b-badge").value.trim()||null,ctaLabel:N.querySelector("#b-cta").value.trim()||null,actionType:i,actionValue:i==="NONE"||i==="EVENT_SALE"?null:z.value.trim()||null,sortOrder:Number(N.querySelector("#b-sort").value)||0,enabled:O};if(f==="upload"){if(y)Y.imageBase64=y.imageBase64,Y.imageMimetype=y.imageMimetype;else if(!u){_("Please upload a banner image or switch to HTTPS URL","error");return}}else{let C=N.querySelector("#b-img-url").value.trim();if(C)Y.imageUrl=C;else if(!u){_("Please enter an https:// image URL","error");return}}let j=N.querySelector("#b-submit");j.disabled=!0;try{if(u)await o(`/api/banners/${encodeURIComponent(I.id)}`,Y),_("Banner updated","success");else await q("/api/banners",Y),_("Banner created","success");Q(),await F(n),n.render()}catch(C){_(C?.message||"Failed saving banner","error"),j.disabled=!1}}),x})}async function Cu(I){let{state:n}=I;if(!("serviceWorker"in navigator)||!("PushManager"in window)){_("Web Push is not supported in this browser","error");return}n.pushBusy=!0,I.render();try{let u=await navigator.serviceWorker.ready,i=await u.pushManager.getSubscription();if(i){let O=i.endpoint;await i.unsubscribe();let f=n.pushSubscriptions.find((y)=>y.endpoint===O);if(f)await V0(`/api/admin/push/subscriptions/${encodeURIComponent(f.id)}`);n.localPushEndpoint=null,_("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){_("Notification permission denied by browser","warning");return}let f=n.vapid?.publicKey;if(!f){_("VAPID public key is not configured on backend","error");return}let y=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:yu(f)}),k=TI(y.getKey("p256dh")),V=TI(y.getKey("auth"));await q("/api/admin/push/subscribe",{endpoint:y.endpoint,keys:{p256dh:k,auth:V},deviceLabel:$u(),userAgent:navigator.userAgent}),n.localPushEndpoint=y.endpoint,_("Web Push enabled on this device","success")}await F(I)}catch(u){_(u?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,I.render()}}async function qu(I,n,u){let i=u.state.accounts.find((O)=>O.id===I);if(!i)return;if(n==="refresh"){try{await q(`/api/accounts/${encodeURIComponent(I)}/refresh`,{}),_(`Refreshed ${i.gamertag}`,"success"),await F(u),u.render()}catch(O){_(O?.message||`Failed refreshing ${i.gamertag}`,"error")}return}if(n==="toggle"){let O=i.status==="DISABLED"?"ACTIVE":"DISABLED";try{await o(`/api/accounts/${encodeURIComponent(I)}`,{status:O}),_(`${i.gamertag} set to ${O}`,"success"),await F(u),u.render()}catch(f){_(f?.message||"Failed updating account status","error")}return}if(n==="retire"){B({title:`Archive ${i.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:O})=>{await q(`/api/accounts/${encodeURIComponent(I)}/retire`,O?{note:O}:{}),_(`${i.gamertag} archived (RETIRED)`,"info"),await F(u),u.render()}});return}if(n==="ban")B({title:`Ban ${i.gamertag} (BANNED)?`,message:`Marks ${i.gamertag} BANNED, zeros its token balance (${i.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:O})=>{await q(`/api/accounts/${encodeURIComponent(I)}/ban`,O?{note:O}:{}),_(`${i.gamertag} marked BANNED`,"info"),await F(u),u.render()}})}function vI(I,n){let u=I.querySelector("#store-view-root");if(!u)return()=>{};u.querySelectorAll("[data-store-subtab]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-store-subtab")||"catalog";if(A===(n.state.storeSubTab||"catalog"))return;n.state.storeSubTab=A,n.render()})});let i=()=>{let z=u0(n.state),A=s0(z),E=u.querySelector("#lg-url-preview");if(E)E.textContent=A;let x=u.querySelector("#btn-lg-open");if(x)x.setAttribute("href",A)},O=s(u,(z,A)=>{let E=u0(n.state);if(z==="lg-set-item"){E.itemName=A||"",E._itemEdited=!0;let x=u.querySelector("#lg-item-input");if(x)x.value=E.itemName;i()}else if(z==="lg-set-banner")E.bannerId=A||"1",i();else if(z==="lg-set-category")E.category=A||"",i();else if(z==="lg-set-sort")E.sort=A||"",i();else if(z==="lg-set-voucher"){E.voucherCode=A||"";let x=u.querySelector("#lg-voucher-input");if(x)x.value=E.voucherCode;i()}});c(u,"lg-mode",(z)=>{let A=u0(n.state);A.targetMode=z||"ITEM",n.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(z)=>{let A=u0(n.state),E=z.target.selectionStart,x=z.target.selectionEnd;A.itemSearch=z.target.value,n.render();let W=I.querySelector("#lg-item-search");if(W){if(W.focus(),E!==null&&x!==null)W.setSelectionRange(E,x)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(z)=>{let A=u0(n.state);A.itemName=z.target.value,A._itemEdited=!0,i()}),u.querySelector("#lg-search-input")?.addEventListener("input",(z)=>{let A=u0(n.state);A.searchQuery=z.target.value,i()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(z)=>{let A=u0(n.state);A.voucherCode=z.target.value,i()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let z=u0(n.state);z.openCheckout=!z.openCheckout,n.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let z=s0(u0(n.state));QI(z,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=DI(n.state),n.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-copy-store-url");if(A)QI(A,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await F(n),n.render(),_("Store settings synced","success")}catch(z){_(z?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let z=await q("/api/accounts/refresh-all?includeArchived=true",{});_(`Refreshed ${z.refreshed??0} account(s)${z.failed?` (${z.failed} failed)`:""}`,"success"),await F(n)}catch(z){_(z?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{ju(n)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),u.querySelectorAll("[data-acc-act]").forEach((z)=>{z.addEventListener("click",()=>{qu(z.getAttribute("data-acc-id"),z.getAttribute("data-acc-act"),n)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let z=!n.state.maintenance?.active,A=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let E=await q("/api/admin/maintenance",{active:z,reason:A});n.state.maintenance=E.maintenance,n.render(),_(`Maintenance mode ${z?"ON":"OFF"}`,z?"warning":"success")}catch(E){_(E?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let z=Boolean(n.state.maintenance?.active),A=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let E=await q("/api/admin/maintenance",{active:z,reason:A});n.state.maintenance=E.maintenance,n.render(),_("Maintenance reason saved","success")}catch(E){_(E?.message||"Failed saving reason","error")}});let f=async(z)=>{let A=Math.trunc(Number(z));if(!Number.isFinite(A)||A<0||A>90){_("Discount must be 0% to 90%","error");return}try{let E=await q("/api/vouchers/discount",{percent:A});n.state.globalDiscount=Number(E.discountPercent??A),n.render(),_(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(E){_(E?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((z)=>{z.addEventListener("click",()=>{f(z.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(z)=>{z.preventDefault();let A=u.querySelector("#input-custom-discount")?.value;f(A)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(z)=>{let A=z.currentTarget;A.disabled=!0;try{let E=await g("/api/catalog/sync");_(E.message||"Catalog sync started","success")}catch(E){_(E?.message||"Catalog sync failed","error")}finally{A.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(z)=>{let A=z.currentTarget;A.disabled=!0;try{await q("/api/catalog/sync-marketplace",{}),_("Marketplace images enriched","success"),await F(n),n.render()}catch(E){_(E?.message||"Marketplace sync failed","error")}finally{A.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>UI(null,n)),u.querySelectorAll("[data-voucher-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-voucher-edit"),E=n.state.vouchers.find((x)=>x.code===A);if(E)UI(E,n)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-voucher-code"),E=n.state.vouchers.find((x)=>x.code===A);if(!E)return;try{await o(`/api/vouchers/${encodeURIComponent(A)}`,{active:!E.active}),_(`Voucher ${A} ${!E.active?"activated":"deactivated"}`,"success"),await F(n),n.render()}catch(x){_(x?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-voucher-del");B({title:`Delete Voucher ${A}?`,message:`Permanently deletes voucher ${A} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await V0(`/api/vouchers/${encodeURIComponent(A)}`),_(`Voucher ${A} deleted`,"info"),await F(n),n.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>FI(null,n)),u.querySelectorAll("[data-banner-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-banner-edit"),E=n.state.banners.find((x)=>x.id===A);if(E)FI(E,n)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-banner-id"),E=n.state.banners.find((x)=>x.id===A);if(!E)return;try{await o(`/api/banners/${encodeURIComponent(A)}`,{enabled:!E.enabled}),_(`Banner "${E.title}" ${!E.enabled?"enabled":"disabled"}`,"success"),await F(n),n.render()}catch(x){_(x?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-banner-del"),E=n.state.banners.find((x)=>x.id===A);B({title:`Delete Banner "${E?.title||A}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await V0(`/api/banners/${encodeURIComponent(A)}`),_("Banner deleted","info"),await F(n),n.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{kn(C0()==="light"?"dark":"light"),n.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(z)=>{z.preventDefault();let A=u.querySelector("#pin-current").value.trim(),E=u.querySelector("#pin-next").value.trim(),x=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(A)||!/^\d{4,8}$/.test(E)){_("PIN must be 4 to 8 digits","error");return}if(E!==x){_("New PIN and confirmation do not match","error");return}let W=u.querySelector("#btn-change-pin");W.disabled=!0;try{await q("/api/admin/auth/change-pin",{currentPin:A,newPin:E}),_("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(Y){_(Y?.message||"Failed changing PIN","error")}finally{W.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{Cu(n)}),u.querySelectorAll("[data-push-del]").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-push-del");try{await V0(`/api/admin/push/subscriptions/${encodeURIComponent(A)}`),_("Removed push subscription","info"),await F(n),n.render()}catch(E){_(E?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(z)=>{let A=z.currentTarget;A.disabled=!0;try{let E=await q("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});_(`Test push dispatched (${E.sent??0} sent, ${E.failed??0} failed)`,"success")}catch(E){_(E?.message||"Failed sending test push","error")}finally{A.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-sf-theme-event")||"default",E=n.state.storefrontTheme?.fxEnabled!==!1;try{let x=await q("/api/admin/theme",{event:A,fxEnabled:E});n.state.storefrontTheme=x.theme||{event:A,fxEnabled:E},n.render(),_(`Storefront theme set to ${A.toUpperCase()}`,"success")}catch(x){_(x?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let z=n.state.storefrontTheme?.event||"default",A=n.state.storefrontTheme?.fxEnabled===!1;try{let E=await q("/api/admin/theme",{event:z,fxEnabled:A});n.state.storefrontTheme=E.theme||{event:z,fxEnabled:A},n.render(),_(`Storefront particle FX ${A?"enabled":"disabled"}`,"success")}catch(E){_(E?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>LI(null,n)),u.querySelectorAll("[data-mc-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-mc-edit"),E=(n.state.minecoinProducts||[]).find((x)=>x.id===A);if(E)LI(E,n)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((z)=>{z.addEventListener("click",async()=>{let A=z.getAttribute("data-mc-id"),E=(n.state.minecoinProducts||[]).find((W)=>W.id===A);if(!E)return;let x=!(E.active&&E.availabilityStatus==="AVAILABLE");try{await o(`/api/admin/catalog/minecoins/${encodeURIComponent(A)}`,{active:x,availabilityStatus:x?"AVAILABLE":"HIDDEN"}),_(`Minecoins "${E.name}" ${x?"published":"hidden"}`,"success"),await F(n),n.render()}catch(W){_(W?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-mc-del"),E=(n.state.minecoinProducts||[]).find((x)=>x.id===A);B({title:`Delete Minecoins "${E?.name||A}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await V0(`/api/admin/catalog/minecoins/${encodeURIComponent(A)}`),_("Minecoins product deleted","info"),await F(n),n.render()}})})}),c(u,"hive-cat-filter",(z)=>{n.state.hiveCatalogFilter=z||"ALL",n.state.hiveCatalogLimit=24,n.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(z)=>{let A=z.target.selectionStart,E=z.target.selectionEnd;n.state.hiveCatalogSearch=z.target.value,n.state.hiveCatalogLimit=24,n.render();let x=I.querySelector("#input-hive-catalog-search");if(x){if(x.focus(),A!==null&&E!==null)x.setSelectionRange(A,E)}}),u.querySelector("#btn-hive-catalog-more")?.addEventListener("click",()=>{n.state.hiveCatalogLimit=(Number(n.state.hiveCatalogLimit)||24)+36,n.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-hive-item-edit"),E=(n.state.adminHiveItems||[]).find((x)=>x.id===A);if(E)Zu(E,n)})});let y=null,k=!1,V=!1,$=()=>{let z=u.querySelector("#server-logs-terminal"),A=u.querySelector("#logs-meta-line"),E=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],x=n.state.serverLogsLevel||"all",W=(n.state.serverLogsQuery||"").trim().toLowerCase(),Y=E.filter((j)=>{if(x!=="all"&&String(j.level||"info").toLowerCase()!==x)return!1;if(W&&!String(j.message||"").toLowerCase().includes(W))return!1;return!0});if(A&&n.state.serverLogsMeta){let j=n.state.serverLogsMeta;A.textContent=`Uptime ${MI(j.uptimeSec)} · RAM ${j.memoryMb??"-"} MB · ${j.totalBuffered??E.length} lines buffered (secrets redacted)`}if(z){let j=z.scrollHeight-z.scrollTop-z.clientHeight<48;if(z.innerHTML=Y.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${E.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:Y.map(PI).join(""),j)z.scrollTop=z.scrollHeight}},N=async({incremental:z=!1}={})=>{if(k||V)return;V=!0;try{let A=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],E=z&&A.length>0?A[A.length-1].id||0:0,x=new URLSearchParams({limit:"300"});if(E>0)x.set("after",String(E));let W=await g(`/api/admin/logs?${x.toString()}`);if(k)return;let Y=Array.isArray(W.logs)?W.logs:[];if(z&&E>0){if(Y.length>0){let j=[...A,...Y];n.state.serverLogs=j.length>600?j.slice(j.length-600):j}}else n.state.serverLogs=Y;n.state.serverLogsMeta={latestId:W.latestId||0,totalBuffered:W.totalBuffered??n.state.serverLogs.length,uptimeSec:W.uptimeSec??0,memoryMb:W.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,$()}catch(A){if(!k){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=A?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,y)clearInterval(y),y=null;n.render()}}finally{V=!1}};if(n.state.serverLogsLive)N({incremental:n.state.serverLogs.length>0}),y=setInterval(()=>{if(document.visibilityState==="visible")N({incremental:!0})},2500);c(u,"logs-level",(z)=>{n.state.serverLogsLevel=z||"all",n.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(z)=>{n.state.serverLogsQuery=z.target.value,$()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await N({incremental:!1}),!k)n.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let z=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(z.length===0){_("No logs to copy","info");return}let A=z.map((x)=>`[${x.timestamp}] [${String(x.level||"info").toUpperCase()}] ${x.message}`).join(`
`),E=await copyText(A);_(E?`Copied ${z.length} log line(s)`:"Clipboard blocked",E?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await q("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;_("Server log buffer cleared","info"),n.render()}catch(z){_(z?.message||"Failed clearing server logs","error")}});let H=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};return n.state.hiveEventSale};return u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let z=H();z.enabled=!z.enabled,n.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let z=H();z.showShowcase=z.showShowcase===!1,n.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(z)=>{H().eventName=z.target.value}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(z)=>{H().showcaseSubtitle=z.target.value}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{H().showcaseSubtitle="",n.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(z)=>{let A=Math.max(0,Math.min(80,Math.round(Number(z.target.value)||0)));H().discountPercent=A}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((z)=>{z.addEventListener("click",()=>{H().eventName=z.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",n.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((z)=>{z.addEventListener("click",()=>{H().discountPercent=Number(z.getAttribute("data-hive-sale-preset-pct"))||33,n.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(z)=>{let A=z.target.selectionStart,E=z.target.selectionEnd;n.state.hiveSaleSearch=z.target.value,n.render();let x=I.querySelector("#input-hive-sale-search");if(x){if(x.focus(),A!==null&&E!==null)x.setSelectionRange(A,E)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((z)=>{z.addEventListener("input",(A)=>{let E=z.getAttribute("data-hive-sale-item-price")||"";if(!E)return;let x=H(),W=Math.round(Number(A.target.value)||0);if(W>=1000)x.itemDisplayPrices[E]=W;else delete x.itemDisplayPrices[E]})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let z=H(),E=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((Y)=>Y.active):n.state.catalogItems||[]).filter((Y)=>/\b(rank|upgrade)\b/i.test(String(Y.name||""))||String(Y.categoryId||"").toLowerCase()==="rank").map((Y)=>Y.name),x=new Set((z.itemNames||[]).map((Y)=>Y.toLowerCase())),W=[...z.itemNames||[]];for(let Y of E)if(!x.has(Y.toLowerCase()))W.push(Y),x.add(Y.toLowerCase());z.itemNames=W,n.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let z=H();z.itemNames=[],z.itemDisplayPrices={},n.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((z)=>{z.addEventListener("click",()=>{let A=z.getAttribute("data-hive-sale-toggle-item")||"";if(!A)return;let E=H(),x=Array.isArray(E.itemNames)?[...E.itemNames]:[],W=x.findIndex((Y)=>Y.toLowerCase()===A.toLowerCase());if(W>=0)x.splice(W,1),delete E.itemDisplayPrices[A];else x.push(A);E.itemNames=x,n.render()})}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(z)=>{let A=z.currentTarget,E=H(),x=(u.querySelector("#input-hive-sale-name")?.value||E.eventName||"Hive Event Sale").trim(),W=String(u.querySelector("#input-hive-sale-subtitle")?.value??E.showcaseSubtitle??"").trim().slice(0,180),Y=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??E.discountPercent)||0))),j={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((C)=>{let L=C.getAttribute("data-hive-sale-item-price")||"",p=Math.round(Number(C.value)||0);if(L&&p>=1000)j[L]=p}),A.disabled=!0;try{let C=await q("/api/admin/hive-sale",{enabled:Boolean(E.enabled),showShowcase:E.showShowcase!==!1,eventName:x||"Hive Event Sale",showcaseSubtitle:W,discountPercent:Y,itemNames:Array.isArray(E.itemNames)?E.itemNames:[],itemDisplayPrices:j});n.state.hiveEventSale=C.hiveSale||{...E,showShowcase:E.showShowcase!==!1,eventName:x,showcaseSubtitle:W,discountPercent:Y,itemDisplayPrices:j},_(n.state.hiveEventSale.enabled?`Hive Event Sale aktif: ${x} (-${Y}%)`:"Hive Event Sale dinonaktifkan","success"),await F(n),n.render()}catch(C){_(C?.message||"Gagal menyimpan Hive Event Sale","error"),A.disabled=!1}}),()=>{if(k=!0,y)clearInterval(y),y=null;O()}}function LI(I,n){let u=Boolean(I),i=I?.availabilityStatus||"AVAILABLE",O=I?.imageUrl?"url":"upload",f=null,y=!1,k=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],V=`
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Minecoins Product":"Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${h(I?.name||"")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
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
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${h(I?.badge||"")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${I?.sortOrder??0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${G({id:"mc-status-select",options:k,value:i,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${h(I?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${w({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:O,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${O==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${O==="url"?"block":"none"};">
            <input id="mc-img-url" type="url" class="field-input" value="${h(I?.imageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${I?.resolvedImageUrl?`<img src="${h(I.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`:'<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>'}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${u?"Save Product":"Create Product"}</button>
        </div>
      </form>
    `;v(V,($)=>{let N=s($,(H,z)=>{if(H==="mc-set-status")i=z||"AVAILABLE"});c($,"mc-img-mode",(H)=>{O=H,$.querySelector("#mc-img-upload-box").style.display=H==="upload"?"flex":"none",$.querySelector("#mc-img-url-box").style.display=H==="url"?"block":"none"}),$.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{y=!0,f=null;let H=$.querySelector("#mc-img-url");if(H)H.value="";$.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),$.querySelector("#mc-img-file")?.addEventListener("change",async(H)=>{let z=H.target.files?.[0];if(!z)return;try{f=await Zn(z),y=!1,$.querySelector("#mc-img-preview").innerHTML=`<img src="${f.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(A){f=null,_(A?.message||"Invalid image file","error")}}),$.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(H)=>{H.preventDefault();let z=$.querySelector("#mc-name").value.trim(),A=Math.trunc(Number($.querySelector("#mc-amount").value)),E=Math.trunc(Number($.querySelector("#mc-price").value)),x=Math.max(0,Math.trunc(Number($.querySelector("#mc-orig").value)||0)),W=$.querySelector("#mc-badge").value.trim()||null,Y=Math.max(0,Math.trunc(Number($.querySelector("#mc-sort").value)||0)),j=$.querySelector("#mc-desc").value.trim()||null;if(!z||A<1||E<1000){_("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let C={name:z,minecoinAmount:A,originalPrice:x,rupiahPrice:E,badge:W,description:j,sortOrder:Y,availabilityStatus:i,active:i==="AVAILABLE"};if(y)C.clearImage=!0;else if(O==="upload"&&f)C.imageBase64=f.imageBase64,C.imageMimetype=f.imageMimetype;else if(O==="url"){let p=$.querySelector("#mc-img-url").value.trim();if(p)C.imageUrl=p}let L=$.querySelector("#mc-submit");L.disabled=!0;try{if(u)await o(`/api/admin/catalog/minecoins/${encodeURIComponent(I.id)}`,C),_(`Updated Minecoins "${z}"`,"success");else await q("/api/admin/catalog/minecoins",C),_(`Created Minecoins "${z}"`,"success");N(),Q(),await F(n),n.render()}catch(p){_(p?.message||"Failed saving Minecoins product","error"),L.disabled=!1}})})}function Zu(I,n){let u=I.availabilityStatus||(I.active?"AVAILABLE":"EXPIRED"),i=I.customImageUrl?"url":"upload",O=null,f=!1,y=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],k=`
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${h(I.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${h(I.customName||"")}" placeholder="${h(I.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${h(I.customCategory||"")}" placeholder="${h(I.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${G({id:"hi-status-select",options:y,value:u,action:"hi-set-status"})}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${h(I.customNote||"")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${w({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:i,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${i==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${i==="url"?"block":"none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${h(I.customImageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${I.resolvedImageUrl?`<img src="${h(I.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>'}
            ${I.hasCustomImage?'<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>':""}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;v(k,(V)=>{let $=s(V,(N,H)=>{if(N==="hi-set-status")u=H||"AVAILABLE"});c(V,"hi-img-mode",(N)=>{i=N,V.querySelector("#hi-img-upload-box").style.display=N==="upload"?"flex":"none",V.querySelector("#hi-img-url-box").style.display=N==="url"?"block":"none"}),V.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{f=!0,O=null;let N=V.querySelector("#hi-img-url");if(N)N.value="";V.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),V.querySelector("#hi-img-file")?.addEventListener("change",async(N)=>{let H=N.target.files?.[0];if(!H)return;try{O=await Zn(H),f=!1,V.querySelector("#hi-img-preview").innerHTML=`<img src="${O.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(z){O=null,_(z?.message||"Invalid image file","error")}}),V.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(N)=>{N.preventDefault();let H={customName:V.querySelector("#hi-custom-name").value.trim()||null,customCategory:V.querySelector("#hi-custom-cat").value.trim()||null,customNote:V.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(f)H.clearCustomImage=!0;else if(i==="upload"&&O)H.imageBase64=O.imageBase64,H.imageMimetype=O.imageMimetype;else if(i==="url"){let A=V.querySelector("#hi-img-url").value.trim();if(A)H.customImageUrl=A;else if(I.customImageUrl)H.customImageUrl=null}let z=V.querySelector("#hi-submit");z.disabled=!0;try{await o(`/api/admin/catalog/hive/${encodeURIComponent(I.id)}`,H),_(`Saved customization for "${I.name}"`,"success"),$(),Q(),await F(n),n.render()}catch(A){_(A?.message||"Failed saving Hive item customization","error"),z.disabled=!1}})})}var Gu=15000,gu=1e4,K={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",mobileMenuOpen:!1,financeSubTab:"pnl",storeSubTab:"catalog",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,visitorProfiles:null,visitorProfileFilter:"all",visitorProfileSearch:"",visitorProfilesLoading:!1,visitorProfilesError:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},hiveSaleSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},x0=null,SI=0,m0=null;function Gn(I){try{let n=new URL(I,window.location.origin),u=n.pathname.replace(/\/+$/,"")||"/",i=n.searchParams.get("id"),O="home",f=null;if(u.startsWith("/orders"))O="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))O="live";else if(u.startsWith("/finance"))O="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))O="finance",f="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))O="store";return{tab:O,orderId:i,financeSubTab:f}}catch{return{tab:"home",orderId:null,financeSubTab:null}}}function Qu(I){if(typeof window==="undefined"||!window.history?.replaceState)return;let n=I==="home"?"/":`/${I}`;if(window.location.pathname!==n)window.history.replaceState(null,"",n)}async function U0({quiet:I=!1}={}){if(!K.authenticated)return;if(m0)return m0;return m0=(async()=>{try{let n=[I0(d)];if(K.activeTab==="live"||K.activeTab==="home")n.push(k0(d)),n.push(Q0(d));if(K.activeTab==="home"&&!K.visitorProfiles)n.push(z0(d));if(K.activeTab==="live"&&K.liveSubTab==="profiles")n.push(z0(d));if(K.activeTab==="store"||K.activeTab==="home"||K.accounts.length===0)n.push(F(d));if(K.activeTab==="home"||K.activeTab==="finance")n.push(p0(d));if(K.activeTab==="finance")n.push(S0(d)),n.push(g0(d));else if(K.ledgerEntries.length===0)n.push(g0(d));await Promise.allSettled(n),SI=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,i=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),O=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(K.authenticated&&!(I&&(i||O)))P()}catch(n){if(!I)_(n?.message||"Failed syncing data","error")}finally{m0=null}})(),m0}async function cI(){Q();try{await q("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}K.authenticated=!1,K.pinDigits="",K.pinError="",P(),_("Vault locked","info")}function sI(){if(!K.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${Z.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${h(K.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${h(K.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var Tu='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function mI(I){let n=Math.max(4,Math.min(8,Number(I)||0));return Array.from({length:n},(u,i)=>{let O=i<I;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${O?"var(--accent)":"var(--border-strong)"};background:${O?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function bI(I){if(!I)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${h(I)}</div>`}function Uu(){let I=K.pinDigits.length,n=I>=4&&I<=8&&!K.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${sI()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${r0(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${mI(I)}
            </div>

            <div id="pin-error-slot" style="${K.pinError?"":"display:none;"}">${bI(K.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let i=K.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${i}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${i}>${Tu}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${i}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${K.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function T0(){if(typeof document==="undefined")return;let I=document.getElementById("pin-lock-view");if(!I){P();return}let n=K.pinDigits.length,u=n>=4&&n<=8&&!K.pinSubmitting,i=I.querySelector("#pin-dots");if(i)i.innerHTML=mI(n);let O=I.querySelector("#pin-error-slot");if(O)O.style.display=K.pinError?"":"none",O.innerHTML=bI(K.pinError);I.querySelectorAll("[data-pin-key]").forEach((y)=>{y.disabled=Boolean(K.pinSubmitting)});let f=I.querySelector("#btn-pin-submit");if(f)f.disabled=!u,f.textContent=K.pinSubmitting?"Verifying...":"Unlock Vault"}function Fu(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${r0(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function BI(){if(K.pinSubmitting)return;if(!/^\d{4,8}$/.test(K.pinDigits)){K.pinError="PIN must be 4 to 8 digits",T0();return}K.pinSubmitting=!0,K.pinError="",T0();try{await q("/api/admin/auth/login",{pin:K.pinDigits},{skipAuthRedirect:!0}),K.authenticated=!0,K.pinDigits="",K.pinError="",K.pinSubmitting=!1,P(),await U0({quiet:!0}),P(),_("Zwush Vault unlocked","success")}catch(I){K.pinSubmitting=!1,K.pinDigits="",K.pinError=I?.message||"Invalid PIN",T0()}}function Lu(I){let n=Number(I)||0;if(Math.abs(n)>=1e6)return`${n<0?"-":""}Rp ${(Math.abs(n)/1e6).toFixed(2)}M`;if(Math.abs(n)>=1000)return`${n<0?"-":""}Rp ${Math.round(Math.abs(n)/1000)}k`;return X(n)}function du(I){let n=c0(K.orders),u=K.presence?.totalOnline||0,i=K.accountsSummary?.totalTokens??0,O=C0()==="light",y=$0(K)?.bankBalance||0,k=[{key:"home",label:"Home",icon:Z.home},{key:"orders",label:"Orders",icon:Z.orders,badge:n,badgeTone:"warning"},{key:"finance",label:"Finance",icon:Z.finance},{key:"live",label:"Live",icon:Z.live,badge:u,badgeTone:"success",pulse:u>0},{key:"store",label:"Store",icon:Z.store}],V=[{key:"home",label:"Home",icon:Z.home},{key:"orders",label:"Orders",icon:Z.orders,badge:n},{key:"finance",label:"Finance",icon:Z.finance},{key:"live",label:"Live",icon:Z.live,pulse:u>0},{key:"menu",label:"Menu",icon:K.mobileMenuOpen?Z.close:Z.menu}],$=K.activeTab==="home"?qI(d):K.activeTab==="orders"?_I(d):K.activeTab==="live"?jI(d):K.activeTab==="finance"?kI(d):wI(d),N=K.activeTab==="store";if(I.innerHTML=`
      <div class="vault-shell-bg">
        ${sI()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${r0(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.15;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11px;color:var(--text-muted);">
                  ${J(i)} tok &middot; <span style="color:${K.maintenance?.active?"var(--danger)":"var(--accent-text)"};font-weight:700;">${K.maintenance?.active?"MAINTENANCE":"LIVE"}</span>
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Desktop navigation">
              ${k.map((H)=>{let z=K.activeTab===H.key;return`
                        <button type="button" data-nav="${H.key}" class="btn btn-sm btn-pill ${z?"btn-primary":"btn-ghost"}" style="gap:6px;">
                          ${H.icon}<span>${H.label}</span>
                          ${H.badge?`<span class="mono" style="padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:800;${z?"background:rgba(0,0,0,0.18);color:inherit;":H.badgeTone==="success"?"background:var(--success-soft);color:var(--success);":"background:var(--warning-soft);color:var(--warning);"}">${H.badge}</span>`:H.pulse?`<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:999px;background:${z?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div class="desktop-only" style="align-items:center;gap:6px;">
              <button type="button" data-global-quicklog class="btn btn-sm btn-pill" style="background:var(--accent-soft);color:var(--accent-text);">
                ${Z.plus}<span>Log</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${O?Z.moon:Z.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;color:var(--danger);" title="Lock Vault" aria-label="Lock Vault">
                ${Z.lock}
              </button>
            </div>

            <div class="mobile-only" style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="finance" class="badge badge-accent mono" style="padding:5px 10px;font-size:11.5px;">
                ${h(Lu(y))}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${$}</main>

        <div id="mobile-nav-root" class="mobile-only">
          ${K.mobileMenuOpen?`<div class="vault-mobile-menu" role="menu" aria-label="More options">
                       <button type="button" data-nav="store" class="vault-mobile-menu-item ${N?"is-active":""}" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${Z.store}<span>Store &amp; Settings</span></span>
                         <span class="mono" style="font-size:11px;color:var(--text-muted);">${J(i)} tok</span>
                       </button>
                       <button type="button" data-global-quicklog class="vault-mobile-menu-item" style="color:var(--accent-text);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${Z.plus}<span>Quick Log Entry</span></span>
                         <span style="font-size:11px;color:var(--text-muted);">Cash / Stock</span>
                       </button>
                       <div style="height:1px;background:var(--border);margin:4px 6px;"></div>
                       <button type="button" id="btn-mobile-theme-toggle" class="vault-mobile-menu-item" style="color:var(--text-secondary);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${O?Z.moon:Z.sun}<span>${O?"Dark Mode":"Light Mode"}</span></span>
                       </button>
                       <button type="button" id="btn-mobile-lock-session" class="vault-mobile-menu-item" style="color:var(--danger);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${Z.lock}<span>Lock Vault (PIN)</span></span>
                       </button>
                     </div>`:""}

          <nav class="vault-floating-dock" aria-label="Primary navigation">
            ${V.map((H)=>{let z=H.key==="menu",A=z?K.mobileMenuOpen||N:!K.mobileMenuOpen&&K.activeTab===H.key;return`
                      <button
                        type="button"
                        ${z?`data-dock-menu="1" aria-expanded="${K.mobileMenuOpen?"true":"false"}"`:`data-nav="${H.key}"`}
                        style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:7px 2px;border-radius:16px;font-size:10.5px;font-weight:700;position:relative;${A?"background:var(--accent);color:var(--accent-fg);":"color:var(--text-muted);"}"
                      >
                        <span style="position:relative;display:inline-flex;line-height:1;">
                          ${H.icon}
                          ${H.badge?`<span style="position:absolute;top:-5px;right:-10px;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:var(--warning);color:#111;font-size:9.5px;font-weight:900;display:flex;align-items:center;justify-content:center;">${H.badge}</span>`:""}
                          ${H.pulse?`<span class="live-pulse-dot" style="position:absolute;top:-2px;right:-6px;width:7px;height:7px;border-radius:999px;background:${A?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </span>
                        <span style="line-height:1;">${H.label}</span>
                      </button>
                    `}).join("")}
          </nav>
        </div>
      </div>
    `,K.activeTab==="home")x0=ZI(I,d);else if(K.activeTab==="orders")x0=JI(I,d);else if(K.activeTab==="live")x0=CI(I,d);else if(K.activeTab==="finance")x0=zI(I,d);else if(K.activeTab==="store")x0=vI(I,d)}function P(){let I=document.getElementById("app-root");if(!I)return;if(x0)x0(),x0=null;if(K.checkingAuth){I.innerHTML=Fu();return}if(!K.authenticated){I.innerHTML=Uu();return}du(I)}function i0(I,n=null){let u=typeof n==="string"?{orderId:n}:n&&typeof n==="object"?n:{},i=I==="ledger"?"finance":I;if(K.activeTab=i,K.mobileMenuOpen=!1,I==="ledger")K.financeSubTab="ledger";if(u.financeSubTab)K.financeSubTab=u.financeSubTab;if(u.storeSubTab)K.storeSubTab=u.storeSubTab;if(u.liveSubTab)K.liveSubTab=u.liveSubTab;if(u.orderFilter)K.orderFilter=u.orderFilter;if(u.orderId)K.selectedOrderId=u.orderId;if(Qu(i),P(),window.scrollTo({top:0,behavior:"smooth"}),K.authenticated)U0({quiet:!0})}var d={state:K,render:P,lockVault:cI,navigateTo:i0,refreshDashboardData:U0};function Du(){let I=typeof window!=="undefined"?window.scrollY||0:0;if(typeof window!=="undefined")window.addEventListener("scroll",()=>{let n=document.getElementById("vault-topbar-wrap");if(!n)return;let u=window.scrollY||0,i=u-I;if(K.mobileMenuOpen||u<=32||i<-4)n.classList.remove("is-hidden");else if(i>6&&u>64)n.classList.add("is-hidden");I=u},{passive:!0});document.addEventListener("click",(n)=>{let u=n.target,i=u.closest("[data-pin-key]");if(i&&!K.authenticated){if(K.pinSubmitting)return;let $=i.getAttribute("data-pin-key");if(K.pinError="",$==="Clear")K.pinDigits="";else if($==="Back")K.pinDigits=K.pinDigits.slice(0,-1);else if(/^\d$/.test($)&&K.pinDigits.length<8)K.pinDigits+=$;T0();return}if(u.closest("#btn-pin-submit")&&!K.authenticated){BI();return}if(u.closest("#btn-push-banner-close")){K.pushBanner=null,P();return}if(u.closest("#btn-push-banner-open")){let $=K.pushBanner;if(K.pushBanner=null,$?.url){let{tab:N,orderId:H,financeSubTab:z}=Gn($.url);i0(N,{orderId:H||$.orderId||null,financeSubTab:z})}else if($?.orderId)i0("orders",{orderId:$.orderId});else i0("orders");return}if(u.closest("[data-dock-menu]")&&K.authenticated){K.mobileMenuOpen=!K.mobileMenuOpen,P();return}if(u.closest("[data-global-quicklog]")&&K.authenticated){K.mobileMenuOpen=!1,P(),A0(d,"COIN_SALE");return}if(u.closest("#btn-theme-toggle")||u.closest("#btn-mobile-theme-toggle")){K.mobileMenuOpen=!1,sn(),P();return}if(u.closest("#btn-lock-session")||u.closest("#btn-mobile-lock-session")){K.mobileMenuOpen=!1,cI();return}let O=u.closest("[data-nav-finance-subtab]");if(O&&K.authenticated){i0("finance",{financeSubTab:O.getAttribute("data-nav-finance-subtab")});return}let f=u.closest("[data-nav-store-subtab]");if(f&&K.authenticated){i0("store",{storeSubTab:f.getAttribute("data-nav-store-subtab")});return}let y=u.closest("[data-nav-live-subtab]");if(y&&K.authenticated){i0("live",{liveSubTab:y.getAttribute("data-nav-live-subtab")});return}let k=u.closest("[data-nav-order-id]");if(k&&K.authenticated){i0("orders",{orderId:k.getAttribute("data-nav-order-id")});return}let V=u.closest("[data-nav]");if(V&&K.authenticated){let $=V.getAttribute("data-nav"),N=V.getAttribute("data-nav-order-filter")||null;if($)i0($,{orderFilter:N});return}if(K.mobileMenuOpen&&!u.closest("#mobile-nav-root"))K.mobileMenuOpen=!1,P()}),document.addEventListener("keydown",(n)=>{if(!K.checkingAuth&&!K.authenticated){if(n.ctrlKey||n.metaKey||n.altKey||K.pinSubmitting)return;if(/^\d$/.test(n.key)&&K.pinDigits.length<8)K.pinDigits+=n.key,K.pinError="",T0();else if(n.key==="Backspace")n.preventDefault(),K.pinDigits=K.pinDigits.slice(0,-1),T0();else if(n.key==="Escape")K.pinDigits="",T0();else if(n.key==="Enter"&&K.pinDigits.length>=4)n.preventDefault(),BI()}else if(n.key==="Escape"&&K.mobileMenuOpen)K.mobileMenuOpen=!1,P()}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&K.authenticated&&Date.now()-SI>gu)U0({quiet:!0})})}function pu(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_NAVIGATE"&&I.data.url){let{tab:n,orderId:u,financeSubTab:i}=Gn(I.data.url);i0(n,{orderId:u,financeSubTab:i})}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if(K.pushBanner={title:n.data.title||"Zwush Vault Notification",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},K.authenticated)U0({quiet:!0});else P()})}catch{}}async function Mu(){cn();let I=Gn(window.location.href);if(K.activeTab=I.tab,I.financeSubTab)K.financeSubTab=I.financeSubTab;if(I.orderId)K.selectedOrderId=I.orderId;Bn(()=>{if(Q(),K.authenticated)K.authenticated=!1,K.mobileMenuOpen=!1,K.pinDigits="",K.pinError="Session expired or locked. Enter PIN to continue.",P()}),Du(),pu(),P();try{let n=await g("/api/admin/auth/session",{skipAuthRedirect:!0});K.authenticated=Boolean(n?.authenticated)}catch{K.authenticated=!1}finally{K.checkingAuth=!1}if(P(),K.authenticated)await U0({quiet:!0}),P();setInterval(()=>{if(document.visibilityState==="visible"&&K.authenticated)U0({quiet:!0})},Gu)}if(typeof window!=="undefined"&&typeof document!=="undefined")Mu();export{Uu as renderPinLockView,mI as renderPinDotsHtml};
