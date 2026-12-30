var Zn=null;function N2(I){Zn=typeof I==="function"?I:null}async function $n(I,n={}){let{method:u="GET",headers:O={},body:i,skipAuthRedirect:h=!1,fetcher:$=globalThis.fetch}=n,N=new Headers(O);if(!N.has("Accept"))N.set("Accept","application/json");let Y=i;if(i!==void 0&&i!==null&&typeof i==="object"&&!(i instanceof FormData)&&!(i instanceof ArrayBuffer)&&!ArrayBuffer.isView(i)&&!(i instanceof Blob)){if(!N.has("Content-Type"))N.set("Content-Type","application/json");Y=JSON.stringify(i)}let V=await $(I,{method:u,headers:N,body:Y,credentials:"same-origin"}),A=await V.json().catch(()=>null);if(V.status===401&&!h&&Zn)Zn(A);if(!V.ok){let W=A&&typeof A.message==="string"&&A.message||`Request failed (${V.status})`,y=new Error(W);throw y.status=V.status,y.code=A&&A.code||"HTTP_ERROR",y.data=A,y}return A??{}}function M(I,n={}){return $n(I,{...n,method:"GET"})}function F(I,n,u={}){return $n(I,{...u,method:"POST",body:n})}function $0(I,n,u={}){return $n(I,{...u,method:"PATCH",body:n})}function q0(I,n={}){return $n(I,{...n,method:"DELETE"})}function f(I){return String(I??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Z(I){let n=Math.round(Number(I)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function q(I){return Number(I||0).toLocaleString("id-ID")}function B(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function T0(I){if(!I)return"";let n=new Date(I);if(Number.isNaN(n.getTime()))return"";let u=(O)=>String(O).padStart(2,"0");return`${n.getFullYear()}-${u(n.getMonth()+1)}-${u(n.getDate())}T${u(n.getHours())}:${u(n.getMinutes())}`}function W0(I){if(!I)return"Never";let n=new Date(I).getTime();if(Number.isNaN(n))return String(I);let u=Math.max(0,Math.floor((Date.now()-n)/1000));if(u<60)return"just now";let O=Math.floor(u/60);if(O<60)return`${O}m ago`;let i=Math.floor(O/60);if(i<24)return`${i}h ago`;return`${Math.floor(i/24)}d ago`}var x={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>',menu:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>'};function zn(I=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${I}" height="${I}" style="width:${I}px;height:${I}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var D1={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function O0(I){let n=String(I||"").toUpperCase(),u=D1[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${f(u.label)}</span>`}function T(I,n,u,O,i=null){let h=typeof I==="object"&&I!==null?I:{id:I,options:n||[],value:u,action:O,openSelectId:i},{id:$,options:N=[],value:Y,action:z="",placeholder:V="Select...",openSelectId:A=null}=h,W=N.find((j)=>String(j.value)===String(Y))||N[0]||null,y=A===$;return`
      <div class="zw-select" data-zw-select="${f($)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${f($)}" aria-haspopup="listbox" aria-expanded="${y?"true":"false"}">
          <span class="truncate" data-zw-label>${f(W?W.label:V)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${y?"is-open":""} zwush-popover">
          ${N.map((j)=>{let G=String(j.value)===String(Y);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${G?"true":"false"}"
                      class="zw-option ${G?"is-selected":""}"
                      data-zw-action="${f(z)}"
                      data-zw-val="${f(j.value)}"
                    >
                      <span class="truncate">${f(j.label)}</span>
                      ${G?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function R(I,n,u=""){let O=typeof I==="object"&&I!==null?I:{id:I,checked:n,label:u},{id:i="",checked:h=!1,label:$="",action:N="",disabled:Y=!1,extraAttr:z=""}=O,V=Boolean(h);return`
      <button
        type="button"
        ${i?`id="${f(i)}"`:""}
        role="switch"
        aria-checked="${V?"true":"false"}"
        aria-label="${f($)}"
        class="zw-switch"
        ${N?`data-zw-switch="${f(N)}"`:""}
        ${Y?"disabled":""}
        ${z}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function m(I,n,u){let O=Array.isArray(I)?{options:I,value:n,action:u}:I||{},{options:i=[],value:h,action:$="pill",size:N="sm",className:Y=""}=O,z=N==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${f(Y)}" role="group">
        ${i.map((V)=>{let A=String(V.value)===String(h);return`
                  <button
                    type="button"
                    aria-pressed="${A?"true":"false"}"
                    class="btn ${z} btn-pill ${A?"btn-primary":"btn-secondary"}"
                    data-pill-action="${f($)}"
                    data-pill-val="${f(V.value)}"
                  >
                    ${f(V.label)}
                  </button>
                `}).join("")}
      </div>
    `}function t(I,n,u){if(!I)return;let O=`[data-pill-action="${n}"]`;I.querySelectorAll(O).forEach((i)=>{i.addEventListener("click",()=>{let h=i.getAttribute("data-pill-val");if(I.querySelectorAll(O).forEach(($)=>{let N=$===i;$.classList.toggle("btn-primary",N),$.classList.toggle("btn-secondary",!N),$.setAttribute("aria-pressed",N?"true":"false")}),typeof u==="function")u(h,i)})})}function b(I,n=1,u=10){let O=Array.isArray(I)?I:[],i=Math.max(1,Number(u)||10),h=O.length,$=Math.max(1,Math.ceil(h/i)),N=Math.min($,Math.max(1,Math.floor(Number(n)||1))),Y=(N-1)*i,z=Math.min(h,Y+i);return{items:O.slice(Y,z),page:N,pageSize:i,total:h,totalPages:$,startIdx:Y,endIdx:z}}function M1(I,n){if(n<=5)return Array.from({length:n},(h,$)=>$+1);let u=[1],O=Math.max(2,Math.min(I-1,n-3)),i=Math.min(n-1,Math.max(I+1,4));if(O>2)u.push("...");for(let h=O;h<=i;h+=1)u.push(h);if(i<n-1)u.push("...");return u.push(n),u}function c({page:I=1,totalPages:n=1,total:u=0,pageSize:O=10,action:i="page",label:h="items",prevId:$="",nextId:N="",hideIfSingle:Y=!1}={}){let z=Math.max(0,Number(u)||0),V=Math.max(1,Number(n)||1),A=Math.min(V,Math.max(1,Math.floor(Number(I)||1))),W=Math.max(1,Number(O)||10);if(Y&&V<=1)return"";let y=z===0?0:(A-1)*W+1,j=z===0?0:Math.min(z,A*W),G=M1(A,V);return`
      <nav class="zw-pagination" aria-label="${f(h)} pagination">
        <span class="zw-pagination-meta mono">
          ${z===0?`0 ${f(h)}`:`Showing ${q(y)}&ndash;${q(j)} of ${q(z)} ${f(h)}`}
        </span>
        <div class="zw-pagination-controls">
          <button
            type="button"
            ${$?`id="${f($)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${f(i)}"
            data-page="${Math.max(1,A-1)}"
            ${A<=1?"disabled":""}
            aria-label="Previous page"
          >&lsaquo; Prev</button>
          ${G.map((X)=>X==="..."?'<span class="zw-page-ellipsis" aria-hidden="true">&hellip;</span>':`<button
                           type="button"
                           class="zw-page-btn mono ${X===A?"is-active":""}"
                           data-page-action="${f(i)}"
                           data-page="${X}"
                           ${X===A?'aria-current="page"':""}
                         >${X}</button>`).join("")}
          <button
            type="button"
            ${N?`id="${f(N)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${f(i)}"
            data-page="${Math.min(V,A+1)}"
            ${A>=V?"disabled":""}
            aria-label="Next page"
          >Next &rsaquo;</button>
        </div>
      </nav>
    `}function _0(I,n,u){if(!I||typeof u!=="function")return;I.querySelectorAll(`[data-page-action="${n}"]`).forEach((O)=>{O.addEventListener("click",()=>{if(O.disabled)return;let i=Math.max(1,Number(O.getAttribute("data-page"))||1);u(i,O)})})}function e(I,n){if(!I)return()=>{};let u=(i=null)=>{I.querySelectorAll("[data-zw-select]").forEach((h)=>{if(i&&h.getAttribute("data-zw-select")===i)return;h.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),h.querySelector(".zw-popover")?.classList.remove("is-open")})},O=(i)=>{let h=i.target.closest("[data-zw-trigger]");if(h&&I.contains(h)){i.stopPropagation();let N=h.getAttribute("data-zw-trigger"),z=h.closest("[data-zw-select]")?.querySelector(".zw-popover"),V=!z?.classList.contains("is-open");u(V?N:null),h.setAttribute("aria-expanded",V?"true":"false"),z?.classList.toggle("is-open",V);return}let $=i.target.closest("[data-zw-action]");if($&&I.contains($)){let N=$.getAttribute("data-zw-action"),Y=$.getAttribute("data-zw-val"),z=$.closest("[data-zw-select]");if(z){let V=z.querySelector("[data-zw-label]"),A=$.querySelector("span")?.textContent||Y;if(V)V.textContent=A;z.querySelectorAll(".zw-option").forEach((W)=>{let y=W===$;W.classList.toggle("is-selected",y),W.setAttribute("aria-selected",y?"true":"false")}),z.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),z.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n(N,Y,$);return}if(!i.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",O),()=>document.removeEventListener("click",O)}var hn=null,fn=null,Gn={onModalOpen:null,onModalClose:null};function k2(I={}){Gn={onModalOpen:typeof I.onModalOpen==="function"?I.onModalOpen:null,onModalClose:typeof I.onModalClose==="function"?I.onModalClose:null}}function v0(){if(typeof document==="undefined")return!1;let I=document.getElementById("modal-root");return Boolean(I&&I.classList.contains("is-open"))}function Y2(){if(!v0())return!1;let I=fn;if(typeof I==="function")return fn=null,I(),!0;return L({fromPopstate:!0}),!0}function L({fromPopstate:I=!1}={}){if(typeof document==="undefined")return;let n=v0();if(fn=null,hn)hn(),hn=null;let u=document.getElementById("modal-root");if(u)u.classList.remove("is-open"),u.innerHTML="";if(document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked"),n&&!I)Gn.onModalClose?.()}function v(I,n,{skipHistory:u=!1,pushEvenIfOpen:O=!1,onBack:i=null}={}){if(typeof document==="undefined")return;let h=v0();L({fromPopstate:!0});let $=document.getElementById("modal-root");if(!$)return;if($.innerHTML=`<div class="modal-panel">${I}</div>`,$.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked"),fn=typeof i==="function"?i:null,(!h||O)&&!u)Gn.onModalOpen?.();let N=$.querySelector(".modal-panel"),Y=(A)=>{if(A.target===$||A.target.closest("[data-modal-close]"))L()},z=(A)=>{if(A.key==="Escape")L()};$.addEventListener("click",Y),document.addEventListener("keydown",z);let V=typeof n==="function"?n(N,L):null;hn=()=>{if($.removeEventListener("click",Y),document.removeEventListener("keydown",z),typeof V==="function")V()}}function o({title:I,message:n,confirmLabel:u="Confirm",confirmTone:O="btn-primary",noteLabel:i="",notePlaceholder:h="",noteRequired:$=!1,defaultNote:N="",showSilentToggle:Y=!1,defaultSilent:z=!1,onConfirm:V}){let A=Boolean(z),W=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${f(I)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${f(n)}</p>`:""}
        ${i?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${f(i)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${f(N)}" placeholder="${f(h)}" ${$?"required":""} />
                   </label>`:""}
        ${Y?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${R({id:"zw-confirm-silent",checked:A,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${f(O)}">${f(u)}</button>
        </div>
      </form>
    `;v(W,(y)=>{let j=y.querySelector("#zw-confirm-silent");if(j)j.addEventListener("click",()=>{A=!A,j.setAttribute("aria-checked",A?"true":"false")});let G=y.querySelector("#zw-confirm-form"),X=y.querySelector("#zw-confirm-submit");G?.addEventListener("submit",async(k)=>{k.preventDefault();let H=y.querySelector("#zw-confirm-note"),E=H?H.value.trim():"";X.disabled=!0;try{await V({note:E,silent:A}),L()}catch(_){K(_?.message||"Action failed","error"),X.disabled=!1}})})}function K(I,n="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let O=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",i=document.createElement("div");i.className="surface",i.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",i.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${O};flex-shrink:0;"></span><span>${f(I)}</span>`,u.appendChild(i),setTimeout(()=>{i.style.opacity="0",setTimeout(()=>i.remove(),200)},3200)}var g1={dark:"#121315",light:"#F2F3F7"};function L0(){if(typeof window==="undefined")return"dark";try{let I=window.localStorage?.getItem("zwush_admin_theme");if(I==="light"||I==="dark")return I}catch{}return"dark"}function A2(I){let n=I==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",n),u.style.colorScheme=n;let O=document.querySelector('meta[name="theme-color"]');if(O)O.setAttribute("content",g1[n])}return n}function Cn(I){let n=A2(I);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function H2(){return A2(L0())}function E2(){let I=L0()==="light"?"dark":"light";return Cn(I)}var Qn=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var f0=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67,costumeTokenRateIdr:Math.round(1141420)/100}),w1=Date.parse("2026-11-13T00:00:00+07:00"),P1=Date.parse("2026-12-12T00:00:00+07:00"),n0=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),Z0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),Vn=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),W2=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function N0(I){if(I===null||I===void 0||I==="")return Number.NaN;if(I instanceof Date)return I.getTime();if(typeof I==="number"){if(!Number.isFinite(I))return Number.NaN;return I<100000000000?I*1000:I}let n=String(I).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let u=Number(n);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(n)}function D0(I){let n=new Date(I+25200000),u=n.getUTCFullYear(),O=String(n.getUTCMonth()+1).padStart(2,"0"),i=String(n.getUTCDate()).padStart(2,"0"),h=String(n.getUTCHours()).padStart(2,"0");return{year:u,month:O,day:i,hour:h,ym:`${u}-${O}`,ymd:`${u}-${O}-${i}`}}function h0(I,n){if(!n||n<=0)return 0;return Math.round(I/n*1000)/10}function V0(I){if(!I||typeof I!=="object")return!0;let n=Number(I.tokenRateIdr)||0,u=Number(I.brlRateIdr)||0;if(n<=0)return!0;let O=Math.abs(n-1773.05)<0.05,i=u<=0||Math.abs(u-3120)<0.05;return O&&i}function y2(I){if(!I)return!1;if(String(I.description||"").toLowerCase().includes("costume"))return!0;let n=Number(I.tokensIn)||0,u=Number(I.minecoinsOut)||0;return n>0&&u/n>=250}function Un(I){if(!I||V0(I))return{...f0,tryRateIdr:I?.tryRateIdr!==void 0&&I?.tryRateIdr!==null?Number(I.tryRateIdr):f0.tryRateIdr};let n=Number(I.minecoinRateIdr)||f0.minecoinRateIdr;return{brlRateIdr:Number(I.brlRateIdr)||f0.brlRateIdr,tryRateIdr:I.tryRateIdr!==void 0&&I.tryRateIdr!==null?Number(I.tryRateIdr):f0.tryRateIdr,minecoinRateIdr:n,tokenRateIdr:Number(I.tokenRateIdr)||f0.tokenRateIdr,costumeTokenRateIdr:Number(I.costumeTokenRateIdr)||Math.round(310*n*100)/100}}function d0(I=[],n=null){let u=Un(n),O=Array.isArray(I)?I:[];if(O.length===0)return{...u,basis:"latest_default"};let i=O.map((y)=>({...y,_ts:N0(y?.occurredAt)})).filter((y)=>Number.isFinite(y._ts)).sort((y,j)=>j._ts-y._ts),h=i.find((y)=>y.type==="FX_DEPOSIT"&&String(y.fxCurrency||"").toUpperCase()==="BRL"&&Number(y.fxIn)>0&&(Number(y.cashOut)>0||Number(y.capitalCostIdr)>0)),$=h?Math.round((Number(h.cashOut)||Number(h.capitalCostIdr))/Number(h.fxIn)*100)/100:u.brlRateIdr,N=i.find((y)=>y.type==="MINECOIN_BUY"&&Number(y.minecoinsIn)>0),Y=u.minecoinRateIdr;if(N){let j=i.filter((k)=>k.type==="MINECOIN_BUY"&&Number(k.minecoinsIn)>0&&N._ts-k._ts<=86400000&&N._ts-k._ts>=0),G=0,X=0;for(let k of j){let E=String(k.fxCurrency||"").toUpperCase()==="BRL"&&Number(k.fxOut)>0?Number(k.fxOut)*$:Number(k.cashOut)>0?Number(k.cashOut):Number(k.capitalCostIdr)||0;if(E>0)G+=E,X+=Number(k.minecoinsIn)}if(X>0&&G>0)Y=Math.round(G/X*100)/100}let z=i.find((y)=>y.type==="TOKEN_CONVERT"&&Number(y.tokensIn)>0&&Number(y.minecoinsOut)>0&&!y2(y)),V=z?Math.round(Number(z.minecoinsOut)*Y/Number(z.tokensIn)*100)/100:Math.round(5990*Y/50*100)/100,A=i.find((y)=>y.type==="TOKEN_CONVERT"&&Number(y.tokensIn)>0&&Number(y.minecoinsOut)>0&&y2(y)),W=A?Math.round(Number(A.minecoinsOut)*Y/Number(A.tokensIn)*100)/100:Math.round(310*Y*100)/100;return{brlRateIdr:$,tryRateIdr:u.tryRateIdr,minecoinRateIdr:Y,tokenRateIdr:V,costumeTokenRateIdr:W,basis:h||N||z||A?"latest_restock":"latest_default"}}function Fn(I){if(!I)return n0.ERA3;let n=String(I.id||"").trim();if(I.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(Qn,n))return n0.ERA1;let u=N0(I.createdAt);if(!Number.isFinite(u))return n0.ERA3;if(u<w1)return n0.ERA1;if(u<P1)return n0.ERA2;return n0.ERA3}function K0(I,n=null){let u=Fn(I),O=String(I?.id||"").trim(),i=Math.max(0,Number(I?.tokenCost)||0),h=Math.max(0,Math.round(Number(I?.totalNominal)||0)),$=0,N="era3_brazil",Y="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(Qn,O))$=Qn[O],N="excel",Y="Excel exact";else if(u.id==="ERA1")$=Math.round(i*1773.05),N="era1_turkey",Y="Era 1 TRY rate";else if(u.id==="ERA2")$=Math.round(i*5950),N="era2_bundle",Y="Rp 5.950/tok";else{let A=Number(n),W=Number.isFinite(A)&&A>0&&Math.abs(A-1773.05)>=0.05;$=Math.round(i*(W?A:4410.67)),N=W?"live_ledger":"era3_brazil",Y=W?"Live ledger":"Rp 4.411/tok"}let z=h-$,V=h0(z,h);return{era:u,tokens:i,revenueIdr:h,cogsIdr:$,profitIdr:z,marginPercent:V,source:N,sourceLabel:Y}}function B1(I=[],n=null){let u={ERA1:{...n0.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...n0.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...n0.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let Y of Array.isArray(I)?I:[]){if(Y?.status!=="SUCCESS")continue;let z=K0(Y,n),V=u[z.era.id];if(!V)continue;V.salesCount+=1,V.tokensSold+=z.tokens,V.grossRevenue+=z.revenueIdr,V.capitalCost+=z.cogsIdr,V.grossProfit+=z.profitIdr}let O=[u.ERA1,u.ERA2,u.ERA3].map((Y)=>({...Y,marginPercent:h0(Y.grossProfit,Y.grossRevenue)})),i=(Y)=>{let z=Y.reduce((V,A)=>({salesCount:V.salesCount+A.salesCount,tokensSold:V.tokensSold+A.tokensSold,grossRevenue:V.grossRevenue+A.grossRevenue,capitalCost:V.capitalCost+A.capitalCost,grossProfit:V.grossProfit+A.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...z,marginPercent:h0(z.grossProfit,z.grossRevenue)}},h=i([O[2]]),$=i([O[0],O[1]]),N=i(O);return{eras:O,activeTotal:h,archiveTotal:$,allTime:N}}function S1(I,n,u){let O=D0(u);if(n==="all")return I;if(n==="year")return I.filter((i)=>{let h=N0(i.createdAt);return Number.isFinite(h)&&D0(h).year===O.year});if(n==="month")return I.filter((i)=>{let h=N0(i.createdAt);return Number.isFinite(h)&&D0(h).ym===O.ym});if(n==="week"){let i=Date.parse(`${O.ymd}T00:00:00+07:00`)-518400000;return I.filter((h)=>{let $=N0(h.createdAt);return Number.isFinite($)&&$>=i})}if(n==="day")return I.filter((i)=>{let h=N0(i.createdAt);return Number.isFinite(h)&&D0(h).ymd===O.ymd});return I}function v1(I,n,u=!1){let O=D0(n),i=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(I==="day")return`Today (${O.ymd})`;if(I==="week")return"Last 7 Days";if(I==="month")return`Month (${O.ym})`;if(I==="year")return`Year (${O.year}) · ${i}`;return i}function M0(I,n=[],u=[]){let O=Array.isArray(I?.accountWallets)?I.accountWallets:[],i=O.length>0?O.filter((k)=>k.status!=="RETIRED"&&k.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((k)=>k.status!=="RETIRED"&&k.status!=="BANNED"),h=Array.isArray(u)&&u.length>0?d0(u,I?.weightedRates):Un(I?.weightedRates),$=I?.assetValuation,N=$&&Number.isFinite(Number($.brlCount))?Math.round(Number($.brlCount)*100)/100:Math.round(i.reduce((k,H)=>k+(Number(H.brl)||0),0)*100)/100,Y=$&&Number.isFinite(Number($.minecoinsCount))?Math.round(Number($.minecoinsCount)):Math.round(i.reduce((k,H)=>k+(Number(H.minecoins)||0),0)),z=$&&Number.isFinite(Number($.tokensCount))?Math.round(Number($.tokensCount)):Math.round(i.reduce((k,H)=>k+(Number(H.tokens??H.tokenBalance)||0),0)),V=$&&Number.isFinite(Number($.costumeTokensCount))?Math.round(Number($.costumeTokensCount)):Math.round(i.reduce((k,H)=>k+(Number(H.costumeTokens)||0),0)),A=Math.round(N*h.brlRateIdr),W=Math.round(Y*h.minecoinRateIdr),y=Math.round(z*h.tokenRateIdr),j=Math.round(V*h.costumeTokenRateIdr),G=z+V,X=y+j;return{activeAccountsCount:i.length,totalBrl:N,brlIdr:A,totalMinecoins:Y,minecoinsIdr:W,totalTokens:z,tokensIdr:y,totalCostumeTokens:V,costumeTokensIdr:j,totalAllTokens:G,totalAllTokensIdr:X,totalValueIdr:A+W+y+j,rates:h}}function _2(I=[]){let n=(Array.isArray(I)?I:[]).filter((h)=>h?.status==="SUCCESS"&&Fn(h).id==="ERA2").sort((h,$)=>(N0($.createdAt)||0)-(N0(h.createdAt)||0)),u=n.reduce((h,$)=>h+Math.max(0,Number($.tokenCost)||0),0),O=Math.ceil(u/20),i=n.map((h)=>{let $=Math.max(0,Number(h.tokenCost)||0),N=Math.round($*5950);return{id:`win-${h.id}`,occurredAt:h.createdAt,type:"HIVE_SALE",description:`${h.itemName||"Hive Gift"} (${$} tok · COGS Rp ${N.toLocaleString("id-ID")})`,orderId:h.id,recipient:h.gamertag||null,accountName:h.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(h.totalNominal)||0)),cashOut:N,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:$}});if(O>0)i.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${O} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${O} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:O*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:O*2740,minecoinsOut:O*2635,tokensIn:O*20,tokensOut:0});return i}function J2(I,n=[],u="all",O={}){let i=typeof O==="number"?{nowMs:O,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:O?.nowMs??Date.now(),brazilEraOnly:Boolean(O?.brazilEraOnly),ledgerEntries:Array.isArray(O?.ledgerEntries)?O.ledgerEntries:[]},{nowMs:h,brazilEraOnly:$,ledgerEntries:N}=i,Y=(Array.isArray(n)?n:[]).filter((D)=>D?.status==="SUCCESS");if(Y.length===0)return I;let z=I&&typeof I==="object"?I:{},V=N.length>0?d0(N,z.weightedRates):Un(z.weightedRates),A=N.length>0||!V0(z.weightedRates)?V.tokenRateIdr:null,W=B1(Y,A),y=Array.isArray(z.categories)?z.categories.find((D)=>D.code==="HIVE"):null,j=Number(y?.salesCount)||0;if(!$&&j>Y.length&&Number(z.performance?.capitalCost)>0)return{...z,weightedRates:V,eraBreakdown:W,brazilEraOnly:$,eraReconciled:!0};let X=$?Y.filter((D)=>Fn(D).id==="ERA3"):Y,k=S1(X,u,h),H=0,E=0,_=0,C=new Map;for(let D of k){let l=K0(D,A);H+=l.revenueIdr,E+=l.cogsIdr,_+=1;let F0=N0(D.createdAt);if(!Number.isFinite(F0))continue;let x0=D0(F0),y0=u==="day"?`${x0.hour}:00`:u==="week"||u==="month"?x0.ymd.slice(5):x0.ym,On=C.get(y0)||{label:y0,revenue:0,netProfit:0,sales:0};On.revenue+=l.revenueIdr,On.netProfit+=l.profitIdr,On.sales+=1,C.set(y0,On)}let U=(Array.isArray(z.categories)?z.categories:[]).find((D)=>D.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},S=Number(U.grossRevenue)||0,w=Number(U.capitalCost)||0,r=Number(U.salesCount)||0,I0=Number(z.performance?.opCost??z.opExpenses?.totalIdr)||0,z0=u==="all",E0=H+(z0?S:0),i0=E+(z0?w:0),s=_+(z0?r:0),u0=E0-i0,rn=u0-I0,C1=s>0?Math.round(E0/s):0,an=new Map;for(let D of Array.isArray(z.monthlyMatrix)?z.monthlyMatrix:[])if(D?.month)an.set(D.month,Number(D.opCost)||0);let qn=new Map;for(let D of X){let l=N0(D.createdAt);if(!Number.isFinite(l))continue;let F0=D0(l).ym,x0=K0(D,A),y0=qn.get(F0)||{month:F0,grossRevenue:0,capitalCost:0,opCost:an.get(F0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};y0.grossRevenue+=x0.revenueIdr,y0.capitalCost+=x0.cogsIdr,y0.grossProfit+=x0.profitIdr,y0.sales+=1,qn.set(F0,y0)}let Q1=Array.from(qn.values()).sort((D,l)=>l.month.localeCompare(D.month)).map((D)=>{let l=D.grossProfit-D.opCost;return{...D,netProfit:l,marginPercent:h0(l,D.grossRevenue)}}),tn=Array.from(C.values()).sort((D,l)=>D.label.localeCompare(l.label)),s0=$?W.activeTotal:W.allTime,un=s0.grossRevenue,en=s0.capitalCost,n2=s0.grossProfit,S0=un+S,U1=en+w,I2=s0.salesCount+r,u2=S0-U1,F1=Number(z.opExpenses?.totalIdr??I0)||0,x1=u2-F1,T1=[{code:"HIVE",label:"Hive Gifting",salesCount:s0.salesCount,grossRevenue:un,capitalCost:en,grossProfit:n2,marginPercent:h0(n2,un),revenueSharePercent:h0(un,S0)},{...U,revenueSharePercent:h0(S,S0)}],a=z.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,costumeTokensCount:0,costumeTokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},L1=(Array.isArray(z.accountWallets)?z.accountWallets:[]).filter((D)=>D.status!=="RETIRED"&&D.status!=="BANNED").reduce((D,l)=>D+(Number(l.costumeTokens)||0),0),O2=Number.isFinite(Number(a.costumeTokensCount))?Math.max(0,Math.round(Number(a.costumeTokensCount))):Math.max(0,Math.round(L1)),i2=a.tokensIdr>0&&!V0(z.weightedRates)?a.tokensIdr:Math.round((Number(a.tokensCount)||0)*V.tokenRateIdr),$2=a.costumeTokensIdr>0&&!V0(z.weightedRates)?a.costumeTokensIdr:Math.round(O2*V.costumeTokenRateIdr),h2=a.minecoinsIdr>0&&!V0(z.weightedRates)?a.minecoinsIdr:Math.round((Number(a.minecoinsCount)||0)*V.minecoinRateIdr),f2=a.brlIdr>0&&!V0(z.weightedRates)?a.brlIdr:Math.round((Number(a.brlCount)||0)*V.brlRateIdr),z2={...a,tokensIdr:i2,costumeTokensCount:O2,costumeTokensIdr:$2,minecoinsIdr:h2,brlIdr:f2,totalIdr:i2+$2+h2+f2},V2=Number(z.bankBalance)||0,Kn=V2+z2.totalIdr;return{...z,weightedRates:V,assetValuation:z2,netWorth:Kn,performance:{range:u,label:v1(u,h,$),grossRevenue:E0,capitalCost:i0,opCost:I0,grossProfit:u0,netProfit:rn,marginPercent:h0(rn,E0),salesCount:s,aov:C1},chartBuckets:tn.length>0?tn:z.chartBuckets||[],monthlyMatrix:Q1,categories:T1,ratios:{...z.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:I2>0?Math.round(S0/I2):0,grossMargin:h0(u2,S0),netMargin:h0(x1,S0),cashLiquidityRatio:Kn>0?h0(V2,Kn):z.ratios?.cashLiquidityRatio||0},eraBreakdown:W,brazilEraOnly:$,eraReconciled:!0}}var xn=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var gn=new Set(["HIVE_SALE","REFUND_REVERSAL"]),q2=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Dn=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],K2=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_costume_1",label:"1 costume tok / 310 MC",tokens:1,minecoinsOut:310,description:"1 costume gift token (310 MC)"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],d1={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},g0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],wn=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function p1(I={},n={},u=""){let O=[],i=String(u||"").trim();for(let h of wn){let $=n[h.key];if($===""||$===null||$===void 0)continue;let N=Math.round(Number(I?.[h.key])||0),Y=Math.max(0,Math.round(Number($)||0)),z=Y-N;if(z===0)continue;O.push({type:"BANK_ADJUSTMENT",description:i?`${i} (${h.label})`:`Balance Sync: ${h.label} -> ${Z(Y)}`,accountName:null,paymentChannel:h.key,cashIn:z>0?z:0,cashOut:z<0?Math.abs(z):0})}return O}function R1(I,n="QRIS",u="BANK",O=""){let i=Math.round(Number(I)||0);if(i<=0)throw new Error("Transfer amount must be greater than Rp 0");let h=String(n||"QRIS").toUpperCase(),$=String(u||"BANK").toUpperCase();if(h===$)throw new Error("Source and destination channels must be different");let N=(z)=>wn.find((V)=>V.key===z)?.label||z,Y=String(O||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${Y} Out (${N(h)} -> ${N($)})`,accountName:null,paymentChannel:h,cashIn:0,cashOut:i},{type:"BANK_ADJUSTMENT",description:`${Y} In (${N(h)} -> ${N($)})`,accountName:null,paymentChannel:$,cashIn:i,cashOut:0}]}var c1=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],m1=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],b1={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function g(I){let n=Math.round(Number(I)||0);return n>0?n:0}function kn(I){let n=Number(I)||0;return n>0?Math.round(n*100)/100:0}function Tn(I,n){if(!I)return"-";return`${I>0?"+":"-"}${n(Math.abs(I))}`}function p0(I){if(!I)return"COIN_SALE";if(q2.some((n)=>n.id===I))return I;return d1[String(I).toLowerCase()]||"COIN_SALE"}function Mn(I){let n=p0(I);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function j2(I,n){let u=p0(I);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function Yn(I=[],n=[],u="filter"){let O=new Map;for(let $ of[...I,...n]){let N=String($?.gamertag||"").trim();if(!N||O.has(N.toLowerCase()))continue;O.set(N.toLowerCase(),{gamertag:N,status:String($?.status||"ACTIVE").toUpperCase()})}let i=Array.from(O.values()).sort(($,N)=>{let Y=$.status==="RETIRED"||$.status==="BANNED"?1:0,z=N.status==="RETIRED"||N.status==="BANNED"?1:0;if(Y!==z)return Y-z;return $.gamertag.localeCompare(N.gamertag)}),h=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let $ of i){let N=$.status==="RETIRED"||$.status==="BANNED";h.push({value:$.gamertag,label:u==="filter"?`Account: ${$.gamertag}${N?` (${$.status})`:""}`:`${$.gamertag}${N?` (${$.status})`:""}`})}return h}function Z2(I){let n=String(I||"").trim();if(!n)return;let u=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))u=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))u=n.replace(/\s+/,"T");let O=new Date(u);if(Number.isNaN(O.getTime()))throw new Error("Invalid date/time selected");return O.toISOString()}function Pn(I){let n=String(I||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function s1(I,n={}){let u=p0(I),O=Z2(n.backdate),i=Pn(n.accountName),h=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,$=O?{occurredAt:O}:{};switch(u){case"COIN_SALE":{let N=String(n.itemName||"").trim()||"Minecoins",Y=String(n.buyer||"").trim()||null,z=String(n.recipient||"").trim()||Y,V=g(n.cashIn),A=g(n.cashOut),W=g(n.minecoinsIn),y=g(n.minecoinsOut),j=g(n.capitalCostIdr),G=String(n.description||"").trim()||`${N}${Y?` -> ${Y}`:""}`;return{...$,type:"COIN_SALE",description:G,buyer:Y,recipient:z,itemName:N,accountName:i,paymentChannel:h||"QRIS",cashIn:V,cashOut:A,minecoinsIn:W,minecoinsOut:y,...A===0&&j>0?{capitalCostIdr:j}:{}}}case"FX_DEPOSIT":{let N=kn(n.fxIn),Y=g(n.cashOut),z=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${N})`;return{...$,type:"FX_DEPOSIT",description:z,accountName:i,paymentChannel:h||"BANK",fxCurrency:"BRL",fxIn:N,cashOut:Y}}case"MINECOIN_BUY":{let N=g(n.minecoinsIn),Y=kn(n.fxOut),z=g(n.cashOut),V=String(n.description||"").trim()||`Buy ${q(N)} Minecoins`;return{...$,type:"MINECOIN_BUY",description:V,accountName:i,minecoinsIn:N,cashOut:z,fxCurrency:Y>0?"BRL":null,fxOut:Y}}case"TOKEN_CONVERT":{let N=g(n.tokensIn),Y=g(n.minecoinsOut),z=String(n.description||"").trim()||`${N} gift tokens`;return{...$,type:"TOKEN_CONVERT",description:z,accountName:i,tokensIn:N,minecoinsOut:Y}}case"GIVEAWAY":{let N=g(n.tokensOut),Y=g(n.cashOut),z=g(n.capitalCostIdr),V=String(n.recipient||"").trim()||null,A=String(n.description||"").trim()||"Giveaway / Promo";return{...$,type:"GIVEAWAY",description:A,accountName:i,recipient:V,tokensOut:N,cashOut:Y,...z>0?{capitalCostIdr:z}:{}}}case"OP_COST":{let N=g(n.cashOut),Y=g(n.minecoinsOut),z=String(n.description||"").trim()||"OP Cost";return{...$,type:"OP_COST",description:z,accountName:i,paymentChannel:h,cashOut:N,minecoinsOut:Y}}case"PRIVE":{let N=g(n.cashOut),Y=String(n.description||"").trim()||"Prive Withdrawal";return{...$,type:"PRIVE",description:Y,accountName:i,paymentChannel:h||"BANK",cashOut:N}}case"BANK_ADJUST":{let N=n.adjustKind||"CASHBACK_INTEREST",Y=g(n.amount),z=N==="BANK_OUT",V=N==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":N==="BANK_IN"||N==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",A=V==="CAPITAL_INJECTION"?"Capital Injection":V==="BANK_ADJUSTMENT"?z?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...$,type:V,description:String(n.description||"").trim()||A,accountName:i,paymentChannel:h||"BANK",cashIn:z?0:Y,cashOut:z?Y:0}}case"TOKEN_WRITE_OFF":{let N=g(n.tokensOut),Y=g(n.capitalCostIdr),z=String(n.description||"").trim()||"Token Write-Off";return{...$,type:"TOKEN_WRITE_OFF",description:z,accountName:i,tokensOut:N,...Y>0?{capitalCostIdr:Y}:{}}}}}function Ln(I,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${I.map((u)=>`<button type="button" data-${n}="${f(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${f(u.label)}</button>`).join("")}
      </div>
    `}function l1(I){let n=p0(I.mode),u=Yn(I.accounts||[],I.wallets||[],"picker"),O=I.accountName||u.find((N)=>N.value!=="__NONE__")?.value||"__NONE__",i=I.paymentChannel||Mn(n),h=Number(I.rates?.tokenRateIdr)||f0.tokenRateIdr,$="";if(n==="COIN_SALE")$=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${Ln(Dn,"mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${f(I.buyer??"")}" placeholder="e.g. uuchi2246" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${f(I.itemName??"1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${f(I.cashIn??80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${f(I.cashOut??49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${f(I.minecoinsIn??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${f(I.minecoinsOut??1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${f(I.capitalCostIdr??"")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${T({id:"ql-channel",options:g0,value:i,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${T({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="FX_DEPOSIT")$=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${f(I.fxIn??130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${f(I.cashOut??330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${f(I.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${T({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${T({id:"ql-channel",options:g0,value:i,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(n==="MINECOIN_BUY")$=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${Ln(Dn,"mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${f(I.minecoinsIn??1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${f(I.cashOut??49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Spent (R$)</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${f(I.fxOut??0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${f(I.description??"Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${T({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
          </div>
        `;else if(n==="TOKEN_CONVERT")$=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${Ln(K2,"tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${f(I.tokensIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${f(I.minecoinsOut??5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${f(I.description??"50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${T({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
          </div>
        `;else if(n==="GIVEAWAY")$=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${f(I.description??"Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${f(I.recipient??"")}" placeholder="Gamertag" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${f(I.tokensOut??5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${f(I.cashOut??0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${T({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${f(q(Math.round(h)))} / tok).
          </div>
        `;else if(n==="OP_COST")$=`
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${f(I.description??"OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${f(I.cashOut??65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${f(I.minecoinsOut??0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${T({id:"ql-channel",options:g0,value:i,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${T({id:"ql-account",options:u,value:I.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="PRIVE")$=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${f(I.description??"Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${f(I.cashOut??1e5)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${T({id:"ql-channel",options:g0,value:i,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let N=I.adjustKind||"CASHBACK_INTEREST";$=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${m({options:c1,value:N,action:"ql-adjust-kind"})}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${f(I.description??"Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${f(I.amount??2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${T({id:"ql-channel",options:g0,value:i,action:"ql-set-channel"})}
          </div>
        `}else if(n==="TOKEN_WRITE_OFF")$=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${f(I.description??"Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${f(I.tokensOut??1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${T({id:"ql-account",options:u,value:O,action:"ql-set-account"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${f(I.capitalCostIdr??"")}" placeholder="Auto at weighted rate" />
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
          ${q2.map((N)=>`<button type="button" data-ql-mode="${f(N.id)}" class="btn btn-sm btn-pill ${n===N.id?"btn-primary":"btn-secondary"}">${f(N.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${$}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${f(I.backdate??"")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `}function o1(I,n,u){let O=(i,h)=>{let $=I.querySelector(i);if($)$.value=String(h)};if(n==="COIN_SALE")if(O("#ql-item",u.itemName),O("#ql-cash-out",u.idrCost),u.fxOut>0)O("#ql-mc-in",0),O("#ql-mc-out",u.minecoins);else O("#ql-mc-in",u.minecoins),O("#ql-mc-out",u.minecoins),O("#ql-cap-cost","");else if(n==="MINECOIN_BUY")O("#ql-mc-in",u.minecoins),O("#ql-cash-out",u.idrCost),O("#ql-fx-out",u.fxOut),O("#ql-desc",u.fxOut>0?`Buy ${q(u.minecoins)} Minecoins (BRL)`:`Buy ${q(u.minecoins)} Minecoins`)}function r1(I,n){let u=(O,i)=>{let h=I.querySelector(O);if(h)h.value=String(i)};u("#ql-tok-in",n.tokens),u("#ql-mc-out",n.minecoinsOut),u("#ql-desc",n.description)}function G0(I,n="COIN_SALE"){let{state:u}=I,O=p0(n),h=Yn(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((Y)=>Y.value!=="__NONE__")?.value||"__NONE__",$={mode:O,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:j2(O,h),paymentChannel:Mn(O),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},N=()=>{let Y=l1($);v(Y,(z)=>{let V=e(z,(y,j)=>{if(y==="ql-set-account")$.accountName=j;if(y==="ql-set-channel")$.paymentChannel=j});t(z,"ql-adjust-kind",(y)=>{$.adjustKind=y;let j=z.querySelector("#ql-desc");if(j){let G={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};j.value=G[y]||j.value}}),z.querySelector("#ql-set-now")?.addEventListener("click",()=>{let y=T0(new Date().toISOString()),j=z.querySelector("#ql-backdate");if(j)j.value=y;$.backdate=y}),z.querySelectorAll("[data-ql-mode]").forEach((y)=>{y.addEventListener("click",()=>{$.mode=p0(y.getAttribute("data-ql-mode")),$.backdate=z.querySelector("#ql-backdate")?.value||"",$.paymentChannel=Mn($.mode),$.accountName=j2($.mode,h),N()})}),z.querySelectorAll("[data-mc-preset]").forEach((y)=>{y.addEventListener("click",()=>{let j=Dn.find((G)=>G.id===y.getAttribute("data-mc-preset"));if(!j)return;if(o1(z,$.mode,j),$.mode==="COIN_SALE"&&j.fxOut>0){let G=Number($.rates?.minecoinRateIdr)||f0.minecoinRateIdr,X=z.querySelector("#ql-cap-cost");if(X)X.value=String(Math.round(j.minecoins*G))}K(`Applied ${j.label}`,"info")})}),z.querySelectorAll("[data-tok-preset]").forEach((y)=>{y.addEventListener("click",()=>{let j=K2.find((G)=>G.id===y.getAttribute("data-tok-preset"));if(!j)return;r1(z,j),K(`Applied ${j.label}`,"info")})});let A=z.querySelector("#ql-form"),W=z.querySelector("#ql-submit");return A?.addEventListener("submit",async(y)=>{y.preventDefault();let j=(X)=>z.querySelector(X)?.value??"",G;try{G=s1($.mode,{accountName:$.accountName,paymentChannel:$.paymentChannel,adjustKind:$.adjustKind,backdate:j("#ql-backdate"),buyer:j("#ql-buyer"),itemName:j("#ql-item"),description:j("#ql-desc"),recipient:j("#ql-recipient"),cashIn:j("#ql-cash-in"),cashOut:j("#ql-cash-out"),fxIn:j("#ql-fx-in"),fxOut:j("#ql-fx-out"),minecoinsIn:j("#ql-mc-in"),minecoinsOut:j("#ql-mc-out"),tokensIn:j("#ql-tok-in"),tokensOut:j("#ql-tok-out"),capitalCostIdr:j("#ql-cap-cost"),amount:j("#ql-amount")})}catch(X){K(X?.message||"Invalid input","error");return}if(G.type==="GIVEAWAY"&&G.tokensOut<=0&&G.cashOut<=0){K("Enter tokens out or cash out for giveaway","error");return}if(G.type==="OP_COST"&&G.cashOut<=0&&G.minecoinsOut<=0){K("Enter cash out or minecoins out for OP cost","error");return}W.disabled=!0;try{let X=await F("/api/admin/ledger",G);L();let k=X?.entry?.orderId||X?.entry?.type||"Entry";if(K(`Saved ${k}`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(X){K(X?.message||"Failed saving ledger entry","error"),W.disabled=!1}}),V})};N()}var a1=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],t1=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],e1=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function Nn(I){let n=String(I??"").trim();if(!n||n==="__NONE__")return null;return n}function nI(I={}){let n=String(I.description??"").trim();if(!n)throw new Error("Description is required");let u=Z2(I.occurredAt),O=String(I.type??"").trim().toUpperCase(),i=String(I.paymentChannel??"").trim().toUpperCase(),h=String(I.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...O?{type:O}:{},description:n,orderId:Nn(I.orderId),accountName:Pn(I.accountName),paymentChannel:!i||i==="__NONE__"?null:i,cashIn:g(I.cashIn),cashOut:g(I.cashOut),fxCurrency:!h||h==="__NONE__"?null:h,fxIn:kn(I.fxIn),fxOut:kn(I.fxOut),minecoinsIn:g(I.minecoinsIn),minecoinsOut:g(I.minecoinsOut),tokensIn:g(I.tokensIn),tokensOut:g(I.tokensOut),capitalCostIdr:g(I.capitalCostIdr),buyer:Nn(I.buyer),recipient:Nn(I.recipient),itemName:Nn(I.itemName)}}function II(I={}){let n=Yn(I.accounts||[],I.wallets||[],"picker"),u=Pn(I.accountName);if(u&&!n.some((Y)=>Y.value===u))n.push({value:u,label:u});let O=u||"__NONE__",i=I.paymentChannel?String(I.paymentChannel).toUpperCase():"__NONE__",h=I.fxCurrency?String(I.fxCurrency).toUpperCase():"__NONE__",$=I.occurredAtLocal!==void 0?I.occurredAtLocal:T0(I.occurredAt),N=gn.has(I.type)&&Boolean(I.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${f(I.orderId||I.id||"")}</div>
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
              ${T({id:"el-type",options:a1,value:I.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${f($)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${f(I.description??"")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${f(I.cashIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${f(I.cashOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${T({id:"el-fx-currency",options:e1,value:h,action:"el-set-fx-currency"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${f(I.fxIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${f(I.fxOut??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${f(I.minecoinsIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${f(I.minecoinsOut??0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${f(I.tokensIn??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${f(I.tokensOut??0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${f(I.capitalCostIdr??0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${T({id:"el-account",options:n,value:O,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${T({id:"el-channel",options:t1,value:i,action:"el-set-channel"})}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${f(I.orderId??"")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${f(I.itemName??"")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${f(I.buyer??"")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${f(I.recipient??"")}" />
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
    `}function G2(I,n,u){let O=gn.has(n.type)&&Boolean(n.orderId);o({title:O?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:O?`Removes "${n.description}" (${B(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${B(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await q0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),K("Ledger entry deleted","info"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function uI(I,n,{onDeletedOrSaved:u}={}){if(!n)return;let{state:O}=I,i={...n,accounts:O.accounts||[],wallets:O.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:T0(n.occurredAt)},h=II(i);v(h,($)=>{let N=e($,(V,A)=>{if(V==="el-set-type")i.type=A;if(V==="el-set-account")i.accountName=A;if(V==="el-set-channel")i.paymentChannel=A;if(V==="el-set-fx-currency")i.fxCurrency=A});$.querySelector("#el-set-now")?.addEventListener("click",()=>{let V=T0(new Date().toISOString()),A=$.querySelector("#el-occurred-at");if(A)A.value=V;i.occurredAtLocal=V}),$.querySelector("#el-delete")?.addEventListener("click",()=>{L(),G2(I,n,u)});let Y=$.querySelector("#el-form"),z=$.querySelector("#el-submit");return Y?.addEventListener("submit",async(V)=>{V.preventDefault();let A=(y)=>$.querySelector(y)?.value??"",W;try{W=nI({occurredAt:A("#el-occurred-at"),type:i.type,description:A("#el-desc"),orderId:A("#el-order-id"),accountName:i.accountName,paymentChannel:i.paymentChannel,cashIn:A("#el-cash-in"),cashOut:A("#el-cash-out"),fxCurrency:i.fxCurrency,fxIn:A("#el-fx-in"),fxOut:A("#el-fx-out"),minecoinsIn:A("#el-mc-in"),minecoinsOut:A("#el-mc-out"),tokensIn:A("#el-tok-in"),tokensOut:A("#el-tok-out"),capitalCostIdr:A("#el-cap-cost"),buyer:A("#el-buyer"),recipient:A("#el-recipient"),itemName:A("#el-item")})}catch(y){K(y?.message||"Invalid input","error");return}if(z)z.disabled=!0;try{if(await $0(`/api/admin/ledger/${encodeURIComponent(n.id)}`,W),L(),K("Ledger entry updated","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(y){if(K(y?.message||"Failed updating ledger entry","error"),z)z.disabled=!1}}),N})}function OI({tab:I="sync",channels:n={},fromChannel:u="QRIS",toChannel:O="BANK"}={}){let i={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},h=i.BANK+i.QRIS,$=I==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${T({id:"bs-from",options:g0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${T({id:"bs-to",options:g0,value:O,action:"bs-set-to"})}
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
                  ${wn.map((N)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${f(N.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${Z(i[N.key])} &middot; ${f(N.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${f(N.key)}"
                            data-bs-channel="${f(N.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${i[N.key]}"
                            aria-label="${f(N.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${Z(h)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${Z(h)}</strong></span>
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
        ${$}
      </div>
    `}function l0(I,n="sync"){let u=I.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},O={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},i=()=>{let h=OI({tab:O.tab,channels:u,fromChannel:O.fromChannel,toChannel:O.toChannel});v(h,($)=>{let N=e($,(A,W)=>{if(A==="bs-set-from")O.fromChannel=W;if(A==="bs-set-to")O.toChannel=W});$.querySelectorAll("[data-bs-tab]").forEach((A)=>{A.addEventListener("click",()=>{O.tab=A.getAttribute("data-bs-tab")||"sync",i()})}),$.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{L(),G0(I,"BANK_ADJUST")});let Y=()=>{let A=0;$.querySelectorAll("[data-bs-channel]").forEach((y)=>{A+=Math.max(0,Math.round(Number(y.value)||0))});let W=$.querySelector("#bs-new-total");if(W)W.textContent=Z(A)};return $.querySelectorAll("[data-bs-channel]").forEach((A)=>{A.addEventListener("input",Y)}),$.querySelector("#bs-sync-form")?.addEventListener("submit",async(A)=>{A.preventDefault();let W={};$.querySelectorAll("[data-bs-channel]").forEach((X)=>{W[X.getAttribute("data-bs-channel")]=X.value});let y=$.querySelector("#bs-sync-note")?.value||"",j=p1(u,W,y);if(j.length===0){K("All balances already match","info"),L();return}let G=$.querySelector("#bs-sync-submit");if(G)G.disabled=!0;try{for(let X of j)await F("/api/admin/ledger",X);if(L(),K(`Synced ${j.length} channel balance(s)`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(X){if(K(X?.message||"Failed syncing balances","error"),G)G.disabled=!1}}),$.querySelector("#bs-transfer-form")?.addEventListener("submit",async(A)=>{A.preventDefault();let W=$.querySelector("#bs-transfer-amount")?.value,y=$.querySelector("#bs-transfer-note")?.value||"",j;try{j=R1(W,O.fromChannel,O.toChannel,y)}catch(X){K(X?.message||"Invalid transfer input","error");return}let G=$.querySelector("#bs-transfer-submit");if(G)G.disabled=!0;try{for(let X of j)await F("/api/admin/ledger",X);if(L(),K(`Recorded ${Z(Number(W))} transfer`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(X){if(K(X?.message||"Failed recording transfer","error"),G)G.disabled=!1}}),N})};i()}async function w0(I,n={}){let{state:u}=I,O=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")O.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")O.set("type",u.ledgerTypeFilter);if(O.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())O.set("search",u.ledgerSearch.trim());O.set("page",String(u.ledgerPage||1)),O.set("limit","10");let i=await M(`/api/admin/ledger?${O.toString()}`,n);if(u.ledgerEntries=Array.isArray(i.entries)?i.entries:[],u.ledgerPagination=i.pagination||{page:1,limit:10,total:0,totalPages:1},i.rates)u.ledgerRates=i.rates;return i}function iI(I,{readOnly:n=!1}={}){if(!I||I.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return I.map((u)=>{let O=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),i=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,h=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),$=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),N=u.fxCurrency==="TRY"&&i!==0,Y=u.fxCurrency==="BRL"&&i!==0,z=b1[u.type]||{label:u.type,cls:"badge-muted"},V=!n&&gn.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${z.cls}">${f(z.label)}</span>
                    ${V?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${f(u.orderId)}</strong>`:""}
                    ${N?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${Y?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${f(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${f(B(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${f(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${O>0?"var(--success)":O<0?"var(--danger)":"var(--text-muted)"};">
                  ${f(Tn(O,Z))}
                </td>
                <td class="num-right mono" style="color:${Y?"var(--success)":"var(--text-muted)"};">
                  ${i===0?"-":`${i>0?"+":"-"}${f(q(Math.abs(i)))} ${f(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${h>0?"var(--accent-text)":h<0?"var(--warning)":"var(--text-muted)"};">
                  ${f(Tn(h,q))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${$>0?"var(--success)":$<0?"var(--danger)":"var(--text-muted)"};">
                  ${f(Tn($,q))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${f(u.accountName||"-")}</div>
                  ${u.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${f(u.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${n?'<span style="font-size:11px;color:var(--text-muted);">Historic</span>':`<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${f(u.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${f(u.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`}
                </td>
              </tr>
            `}).join("")}function X2(I,n){let u=(n.ledgerSearch||"").trim().toLowerCase(),O=n.ledgerTypeFilter||"ALL",i=O==="ALL"?null:new Set(O.split(",")),h=I.filter((A)=>{if(i&&!i.has(A.type))return!1;if(u){if(![A.description,A.orderId,A.accountName,A.recipient,A.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),$=10,N=h.length,Y=Math.max(1,Math.ceil(N/10)),z=Math.min(Y,Math.max(1,Number(n.ledgerPage)||1)),V=(z-1)*10;return{entries:h.slice(V,V+10),pagination:{page:z,limit:10,total:N,totalPages:Y}}}function C2(I){let{state:n}=I,u=Yn(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),O=n.ledgerRates||n.financeSummary?.weightedRates,i=n.ledgerEntries||[],h=d0(i,O),$=M0(n.financeSummary,n.accounts,i),N=n.ledgerMethodTab||"BRAZIL",Y=_2(n.orders||[]),z=[{value:"BRAZIL",label:`Brazil Method (Live · ${q(n.ledgerPagination?.total??i.length)})`},{value:"WINDOWS",label:`Windows Bundle (${q(Y.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${q(xn.length)})`}],V=i,A=n.ledgerPagination||{page:1,limit:10,total:0,totalPages:1},W=N==="WINDOWS"||N==="TURKEY";if(N==="WINDOWS"){let y=X2(Y,n);V=y.entries,A=y.pagination}else if(N==="TURKEY"){let y=X2(xn,n);V=y.entries,A=y.pagination}return`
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
            <strong style="font-size:14px;">Global Combined Inventory (${q($.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${Z($.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${f(Number($.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z($.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${q($.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z($.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${q($.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z($.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${q($.totalCostumeTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${Z($.costumeTokensIdr)} &middot; 310 MC/tok</div>
            </div>
          </div>
        </div>

        ${h?`<div class="grid-4">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL</span>
                       <strong class="mono" style="color:var(--success);">${Z(h.brlRateIdr)}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest MC</span>
                       <strong class="mono">Rp ${f(Number(h.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Gift Token</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${f(Number(h.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Costume (310 MC)</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${f(Number(h.costumeTokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-method">
            ${m({options:z,value:N,action:"ledger-method-tab"})}
          </div>

          ${N==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:N==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${T({id:"ledger-account",options:u,value:n.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${R({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-type">
              ${m({options:m1,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${f(n.ledgerSearch||"")}"
              placeholder="Search description, Order ID, buyer, account..."
              class="field-input"
              style="flex:1;min-width:200px;max-width:320px;"
            />
          </div>

          <div data-anim-panel="ledger-list">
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
                ${iI(V,{readOnly:W})}
              </tbody>
            </table>
          </div>

          ${c({page:A.page,totalPages:A.totalPages,total:A.total,pageSize:A.limit||10,action:"ledger-page",label:"entries",prevId:"btn-ledger-prev",nextId:"btn-ledger-next"})}
          </div>
        </div>
      </div>
    `}function Q2(I,n){let u=I.querySelector("#ledger-view-root");if(!u)return()=>{};let O=null,i=async()=>{let N=typeof document!=="undefined"?document.activeElement:null,Y=N?.id==="ledger-search-input",z=Y?N.selectionStart:null,V=Y?N.selectionEnd:null;n.state.ledgerLoading=!0;try{await w0(n)}catch(A){K(A?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),Y){let A=I.querySelector("#ledger-search-input");if(A){if(A.focus(),z!==null&&V!==null)A.setSelectionRange(z,V)}}}},h=e(u,(N,Y)=>{if(N==="set-ledger-account")n.state.ledgerAccountFilter=Y,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),i()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{G0(n,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{l0(n,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{o({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let N of W2)await F("/api/admin/ledger",N);if(K("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await i()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{i()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),i()}),t(u,"ledger-method-tab",(N)=>{n.state.ledgerMethodTab=N||"BRAZIL",n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),n.render()}),t(u,"ledger-type",(N)=>{if(n.state.ledgerTypeFilter=N,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")i();else n.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(N)=>{if(n.state.ledgerSearch=N.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let Y=N.target.selectionStart,z=N.target.selectionEnd;n.render();let V=I.querySelector("#ledger-search-input");if(V){if(V.focus(),Y!==null&&z!==null)V.setSelectionRange(Y,z)}return}clearTimeout(O),O=setTimeout(()=>{i()},280)}),_0(u,"ledger-page",(N)=>{if(N===(n.state.ledgerPage||1))return;if(n.state.ledgerPage=N,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")i();else n.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((N)=>{N.addEventListener("click",()=>{let Y=N.getAttribute("data-ledger-edit"),z=(n.state.ledgerEntries||[]).find((V)=>V.id===Y);if(!z)return;uI(n,z,{onDeletedOrSaved:i})})}),u.querySelectorAll("[data-ledger-del]").forEach((N)=>{N.addEventListener("click",()=>{let Y=N.getAttribute("data-ledger-del"),z=(n.state.ledgerEntries||[]).find((V)=>V.id===Y);if(!z)return;G2(n,z,i)})}),()=>{clearTimeout(O),h()}}var r0=f0;function k0(I){return Number(I||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Bn(I,n,u,O){let i=Math.max(1,Math.min(500,Math.round(Number(I)||5))),h=Math.max(1000,Math.round(Number(u)||Vn.baseTokenPriceIdr)),$=O===""||O===null||O===void 0?Vn.discountPercent:Number(O),N=Number.isFinite($)?Math.max(0,Math.min(90,Math.round($*10)/10)):Vn.discountPercent,Y=Math.round(h*(1-N/100)),z=Number(n)||r0.tokenRateIdr,V=i*h,A=i*Y,W=Math.round(A*0.9),y=Math.round(i*z),j=A-y,G=A>0?Math.round(j/A*100):0;return{cleanQty:i,cleanBasePrice:h,cleanDiscount:N,unitSellPrice:Y,effectiveRate:z,baseTotal:V,finalPrice:A,specialPrice:W,capitalCost:y,estProfit:j,estMargin:G}}function F2(I){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${Z(I.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${Z(I.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${I.cleanDiscount}%)</span><strong>${Z(I.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${Z(I.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${f(k0(I.effectiveRate))}/tok)</span><span>${Z(I.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${I.estProfit>=0?"var(--success)":"var(--danger)"};">${Z(I.estProfit)} (${I.estMargin}%)</strong></div>
    `}function x2(I,n){let u=(I||[]).find(($)=>$.month===n)||(I||[])[0]||{month:"No Data",netProfit:0},O=Number(u.netProfit)||0,i=O>0?Math.round(O*0.7):0,h=O-i;return{month:u.month,net:O,prive70:i,retained30:h}}function T2(I){return`
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:3px;">${Z(I.prive70)}</div>
      </div>
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--info);margin-top:3px;">${Z(I.retained30)}</div>
      </div>
    `}function J0(I){return J2(I?.financeSummary||null,I?.orders||[],I?.financeRange||"all",{brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:I?.ledgerEntries||[]})}var L2=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],$I=[{key:"pnl",label:"P&L, Ratios & Matrix"},{key:"wallets",label:"Wallets & Stock"},{key:"ledger",label:"Cash Ledger"},{key:"calc",label:"Calculators"}],hI=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],fI=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function zI(I="all"){return{range:I,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function U2(I){if(I>=1e6)return`${(I/1e6).toFixed(1)}M`;if(I>=1000)return`${Math.round(I/1000)}k`;return String(Math.round(I))}function VI(I,n){if(!I||I.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&I[n])return{...I[n],idx:n};let u=0;for(let O=1;O<I.length;O++)if((I[O].revenue||0)>=(I[u].revenue||0))u=O;return{...I[u],idx:u}}function D2(I){let n=Number(I.revenue)||0,u=Number(I.netProfit)||0,O=n>0?Math.round(u/n*100):0;return`
      <span><strong>${f(I.label)}</strong> &middot; ${q(I.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${Z(n)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${Z(u)}</strong> (${O}%)</span>
      </span>
    `}function NI(I,n){let u=Array.isArray(I)&&I.length>0?I:[{label:"-",revenue:0,netProfit:0,sales:0}],O=Math.max(1e5,...u.map((j)=>Math.max(0,Number(j.revenue)||0))),i=u.length>14?30:48,h=Math.max(520,62+u.length*i),$=198,N=48,Y=30,z=152,V=(h-48-12)/u.length,A=Math.max(6,Math.min(15,Math.floor(V*0.34))),W=Math.max(24,Math.floor(V*0.92)),y=VI(u,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${h} 198" style="width:100%;min-width:${Math.min(h,500)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${h-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${h-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${h-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${f(U2(O))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${f(U2(O/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((j,G)=>{let X=48+V*G+V/2,k=Math.max(0,Number(j.revenue)||0),H=Number(j.netProfit)||0,E=k>0?Math.max(6,Math.round(k/O*152)):3,_=H>0?Math.max(6,Math.round(H/O*152)):3,C=y.idx===G&&n!==null&&n!==void 0,Q=H<0?"var(--danger)":"var(--accent)";return`
                      <g data-chart-idx="${G}" style="cursor:pointer;">
                        <rect data-chart-bg="${G}" x="${X-W/2}" y="10" width="${W}" height="162" rx="8" fill="${C?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${X-A-1.5}" y="${166-E}" width="${A}" height="${E}" rx="4" fill="var(--border-strong)" opacity="${k>0?0.95:0.25}"/>
                        <rect x="${X+1.5}" y="${166-_}" width="${A}" height="${_}" rx="4" fill="${Q}" opacity="${H!==0?0.95:0.25}"/>
                        <text x="${X}" y="190" text-anchor="middle" fill="${C?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${f(j.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${D2(y)}
        </div>
      </div>
    `}async function R0(I,n={}){let{state:u}=I,O=u.financeRange||"all",i=await M(`/api/admin/finance/summary?range=${encodeURIComponent(O)}`,n);if(i.summary){u.financeSummary=i.summary,u.ledgerRates=i.summary.weightedRates||u.ledgerRates;let h=i.summary.monthlyMatrix||[];if(h.length>0&&(!u.priveMonth||!h.some(($)=>$.month===u.priveMonth)))u.priveMonth=h[0].month}return i}async function o0(I,n={}){let{state:u}=I,O=new URLSearchParams;if(O.set("range",u.financeRange||"all"),O.set("category",u.txCategoryFilter||"ALL"),O.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())O.set("search",u.txSearch.trim());O.set("page",String(u.txPage||1)),O.set("limit","10");let i=await M(`/api/admin/finance/transactions?${O.toString()}`,n);return u.txItems=Array.isArray(i.items)?i.items:[],u.txPagination=i.pagination||{page:1,limit:10,total:0,totalPages:1},i}function M2(I){let{state:n}=I,u=n.financeRange||"all",O=Boolean(n.brazilEraOnly),i=J0(n),h=i?.performance||zI(u),$=i?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Revenue vs Net Profit</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${O?"btn-primary":"btn-secondary"}" style="min-height:26px;padding:2px 10px;font-size:11px;">
                ${O?"Brazil Era Only · Show All":"All Methods · Filter Brazil"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${f(h.label)} &middot; Grouped comparison</div>
          </div>
          <div class="recessed no-scrollbar" data-scroll-preserve="sales-perf-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${L2.map((N)=>{let Y=u===N.key;return`<button type="button" data-set-range="${N.key}" aria-pressed="${Y?"true":"false"}" class="btn btn-sm btn-pill ${Y?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${N.label}</button>`}).join("")}
          </div>
        </div>

        ${NI($,n.activeChartIdx)}
      </div>
    `}function Sn(I,n,u){I.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),I.querySelectorAll("[data-set-range]").forEach((i)=>{i.addEventListener("click",async()=>{let h=i.getAttribute("data-set-range");if(!h||h===n.state.financeRange)return;n.state.financeRange=h,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let $=[R0(n)];if(typeof u==="function")$.push(u());await Promise.all($)}catch($){K($?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let O=(i)=>{let h=J0(n.state)?.chartBuckets||[];if(!h[i])return;n.state.activeChartIdx=i;let $=I.querySelector("#chart-readout-bar");if($)$.innerHTML=D2({...h[i],idx:i});I.querySelectorAll("[data-chart-bg]").forEach((N)=>{let Y=Number(N.getAttribute("data-chart-bg"));N.setAttribute("fill",Y===i?"var(--accent-soft)":"transparent")})};I.querySelectorAll("[data-chart-idx]").forEach((i)=>{let h=Number(i.getAttribute("data-chart-idx"));i.addEventListener("click",()=>O(h)),i.addEventListener("mouseenter",()=>O(h))})}function kI(I,n){let u=n?.channels||{QRIS:0,BANK:0},O=Number(u.BANK)||0,i=Number(u.QRIS)||0,h=Number(n?.bankBalance)||0,$=h>0?Math.round(O/h*100):0,N=h>0?Math.round(i/h*100):0,Y=Number(n?.assetValuation?.totalIdr)||0,z=M0(n,I.accounts,I.ledgerEntries),V=Boolean(n)&&Math.round(h)===0;return`
      <div class="grid-3">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">m-Banking (Primary)</span>
            <span class="badge badge-muted mono">BANK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${Z(O)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${$}% of liquid cash</span>
            <span class="mono" style="color:var(--success);">Cashback +${Z(n?.cashbackInterest||0)}</span>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">GoPay Merchant</span>
            <span class="badge badge-accent mono">QRIS · Auto 07:05 WIB</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${Z(i)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${N}% of liquid cash</span>
            <button type="button" data-open-balance-sync="transfer" style="color:var(--accent-text);font-weight:700;">Manual Settle &rarr;</button>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Inventory Valuation</span>
            <span class="badge badge-muted mono">STOCK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;color:var(--warning);">${Z(Y||z.totalValueIdr)}</div>
          <div class="mono truncate" style="font-size:12px;color:var(--text-muted);">
            ${q(z.totalTokens)} tok${z.totalCostumeTokens>0?` + ${q(z.totalCostumeTokens)} cos`:""} &middot; ${q(z.totalMinecoins)} MC &middot; R$ ${f(k0(z.totalBrl))}
          </div>
        </div>
      </div>

      ${V?`<div class="surface" style="padding:12px 16px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                   <span style="color:var(--text-secondary);">
                     <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced yet.
                   </span>
                   <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                 </div>`:""}
    `}function YI(I){let n=I?.eraBreakdown?.eras||[{...n0.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...n0.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...n0.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[n[2],n[1],n[0]].filter(Boolean),O=I?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL &middot; QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(O?.salesCount>0)&&O?`<span class="badge badge-success mono">All Time: ${q(O.salesCount)} orders &middot; ${Z(O.grossRevenue)} &middot; ${O.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((h)=>`
                    <div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:6px;${h.archived?"opacity:0.84;":"border:1px solid var(--accent-border);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${h.badgeCls}">${f(h.shortLabel)}</span>
                        <span class="badge ${h.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${h.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${f(h.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${f(h.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${q(h.salesCount)} &middot; ${q(h.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${Z(h.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${Z(h.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${h.grossProfit>=0?"var(--success)":"var(--danger)"};">${Z(h.grossProfit)} (${h.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${Z0.rowsCount} rows &middot; ${Z0.startDate} to ${Z0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${Z(Z0.closingCashIdr)}</strong> &middot;
            Prive ${Z(Z0.priveIdr)} &middot;
            OP ${Z(Z0.opCostIdr)} &middot;
            Cashback ${Z(Z0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function AI(I){let n=I?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(I?.capitalInjected)||0;return`
      <div class="surface" style="padding:18px;">
        <h3 style="margin:0 0 12px;font-size:15px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${n.roi}%`:"INFINITE",sub:u>0?`On ${Z(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${n.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--info)"},{label:"Avg Order Value",val:Z(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((i)=>`
                    <div class="recessed" style="padding:12px 14px;">
                      <div style="font-size:12px;color:var(--text-muted);">${f(i.label)}</div>
                      <div class="mono" style="font-size:16px;font-weight:900;color:${i.color};margin-top:3px;">${f(i.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${f(i.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function HI(I){let n=(I?.categories||[]).filter((O)=>O.code==="HIVE"||O.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((O)=>`
                  <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${O.code==="HIVE"?"badge-accent":"badge-info"}">${f(O.code)}</span>
                        <strong style="font-size:14.5px;">${f(O.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${q(O.salesCount)} sales &middot; ${O.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:22px;font-weight:900;">${Z(O.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:8px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${Z(O.capitalCost)}</span>
                      <strong style="color:var(--success);">+${Z(O.grossProfit)} (${O.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function EI(I){let n=I?.monthlyMatrix||[];return`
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
                                    <td style="font-family:var(--font-sans);font-weight:700;">${f(u.month)} (${q(u.sales)})</td>
                                    <td class="num-right">${Z(u.grossRevenue)}</td>
                                    <td class="num-right" style="color:var(--danger);">${Z(u.opCost)}</td>
                                    <td class="num-right" style="color:${u.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${Z(u.netProfit)}</td>
                                    <td class="num-right"><strong>${u.marginPercent}%</strong></td>
                                  </tr>
                                `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function yI(I,n){let u=n?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]},O=b(u.items||[],I.opExpPage||1,10);return I.opExpPage=O.page,`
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
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--danger);margin-top:2px;">${Z(u.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${q(u.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${Z(u.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:15px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${q(u.tokenWriteOffTokens)} tok (${u.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${Z(n?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${O.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div data-anim-panel="op-exp-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:6px;">
                    ${O.items.map((i)=>`
                              <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${i.type==="OP_COST"?"badge-danger":"badge-warning"}">${i.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${f(i.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${f(B(i.occurredAt))}
                                    ${i.accountName?` &middot; ${f(i.accountName)}`:""}
                                    ${i.recipient?` &middot; &rarr; ${f(i.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${Z(i.costIdr)}</strong>
                                  ${i.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${q(i.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                     </div>
                     ${c({page:O.page,totalPages:O.totalPages,total:O.total,pageSize:10,action:"op-exp-page",label:"expenses",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function WI(I,n){let u=I.txItems||[],O=I.txPagination||{page:1,limit:25,total:0,totalPages:1},i=n?.weightedRates,h=i&&!V0(i)?Number(i.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${m({options:hI,value:I.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${T({id:"tx-method",options:fI,value:I.txMethodFilter||"ALL",action:"set-tx-method"})}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${f(I.txSearch||"")}"
          placeholder="Search Order ID, buyer, recipient, item, account..."
          class="field-input"
          style="max-width:380px;"
        />

        <div data-anim-panel="tx-list" style="display:flex;flex-direction:column;gap:12px;">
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map(($)=>{let Y=$.category==="HIVE"?K0({id:$.orderId,createdAt:$.occurredAt,tokenCost:$.tokenCost,totalNominal:$.grossRevenue},h):null,z=Y?Y.cogsIdr:$.capitalCostIdr,V=Y?Y.profitIdr:$.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${f($.orderId)}</strong>
                                        <span class="badge ${$.category==="HIVE"?"badge-accent":"badge-success"}">${f($.category)}</span>
                                        ${Y?`<span class="badge ${Y.era.badgeCls}">${f(Y.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${f(B($.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${f($.buyer)}</strong>
                                      ${$.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${f($.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${f($.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${$.accountName?f($.accountName):"-"}
                                        ${$.tokenCost>0?` &middot; ${q($.tokenCost)} tok`:""}
                                        ${$.minecoinsOut>0?` &middot; ${q($.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${f($.paymentChannel)}</td>
                                    <td class="num-right mono">${Z($.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${Z(z)}</td>
                                    <td class="num-right mono" style="color:${V>=0?"var(--success)":"var(--danger)"};font-weight:800;">${Z(V)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        ${c({page:O.page,totalPages:O.totalPages,total:O.total,pageSize:O.limit||10,action:"tx-page",label:"transactions",prevId:"btn-tx-prev",nextId:"btn-tx-next"})}
        </div>
      </div>
    `}function _I(I,n){let u=n?.accountWallets||(I.accounts||[]).filter((V)=>V.status!=="RETIRED"&&V.status!=="BANNED").map((V)=>({id:V.id,gamertag:V.gamertag,status:V.status,brl:0,tryHist:0,minecoins:0,tokens:V.tokenBalance||0,costumeTokens:V.costumeTokens||0})),O=n?.weightedRates||r0,i=M0(n,I.accounts,I.ledgerEntries),h=Number(O.costumeTokenRateIdr)||Number(i.rates?.costumeTokenRateIdr)||Math.round(310*(Number(O.minecoinRateIdr)||r0.minecoinRateIdr)*100)/100,$=n?.assetValuation||{minecoinsCount:i.totalMinecoins,minecoinsIdr:i.minecoinsIdr,tokensCount:i.totalTokens,tokensIdr:i.tokensIdr,costumeTokensCount:i.totalCostumeTokens,costumeTokensIdr:i.costumeTokensIdr,brlCount:i.totalBrl,brlIdr:i.brlIdr,totalIdr:i.totalValueIdr},N=Number.isFinite(Number($.costumeTokensCount))?Number($.costumeTokensCount):i.totalCostumeTokens,Y=Number.isFinite(Number($.costumeTokensIdr))?Number($.costumeTokensIdr):Math.round(N*h),z=Number($.minecoinsIdr||0)+Number($.tokensIdr||0)+Y+Number($.brlIdr||0);return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <h3 style="margin:0;font-size:15.5px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
              <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${q(i.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
            </div>
            <span class="badge badge-accent mono">Total Stock: ${Z(i.totalValueIdr)}</span>
          </div>
          <div class="grid-4">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${f(k0(i.totalBrl))}</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Z(i.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--warning);margin-top:2px;">${q(i.totalMinecoins)} MC</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Z(i.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${q(i.totalTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Z(i.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${q(i.totalCostumeTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Z(i.costumeTokensIdr)} &middot; 310 MC/tok</div>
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
            ${u.length===0?'<div class="surface" style="padding:18px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':u.map((V)=>`
                                <div class="surface" style="padding:16px;">
                                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:8px;">
                                      <strong class="mono" style="font-size:15px;">${f(V.gamertag)}</strong>
                                      ${O0(V.status)}
                                    </div>
                                    <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                      TRY Hist: ${q(V.tryHist)}
                                    </span>
                                  </div>
                                  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${f(k0(V.brl))}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${q(V.minecoins)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${q(V.tokens)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${q(V.costumeTokens)}</div>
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
                <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${q($.minecoinsCount)} &times; Rp ${f(k0(O.minecoinRateIdr))})</span></span>
                <strong class="mono">${Z($.minecoinsIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${q($.tokensCount)} &times; Rp ${f(k0(O.tokenRateIdr))})</span></span>
                <strong class="mono" style="color:var(--accent-text);">${Z($.tokensIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Costume Gift Tokens <span class="mono" style="color:var(--text-muted);">(${q(N)} &times; Rp ${f(k0(h))} &middot; 310 MC)</span></span>
                <strong class="mono" style="color:var(--accent-text);">${Z(Y)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${f(k0($.brlCount))} &times; Rp ${f(k0(O.brlRateIdr))})</span></span>
                <strong class="mono" style="color:var(--success);">${Z($.brlIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;color:var(--text-muted);">
                <span>TRY Rate (Archived History)</span>
                <strong class="mono">${O.tryRateIdr!==null&&O.tryRateIdr!==void 0?`Rp ${f(k0(O.tryRateIdr))}`:"Archived"}</strong>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
              <span style="font-weight:700;">Total Live Asset Value</span>
              <strong class="mono" style="font-size:17px;color:var(--warning);">${Z(z)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function JI(I,n){let u=n?.monthlyMatrix||[],O=n?.weightedRates?.tokenRateIdr||r0.tokenRateIdr,i=Bn(I.calcTokenQty,O,I.calcBaseTokenPrice,I.calcDiscountPercent),h=x2(u,I.priveMonth),$=u.length>0?u.map((N)=>({value:N.month,label:`${N.month} · Net ${Z(N.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
      <div class="grid-2">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Price Calculator</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${Z(i.unitSellPrice)} / tok (-${i.cleanDiscount}%)</span>
          </div>
          <div class="grid-2" style="gap:10px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Hive Base (Rp / 160 MC)</span>
              <input id="calc-base-price" type="number" min="1000" step="500" value="${i.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Store Discount (%)</span>
              <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${i.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
            </label>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:44px;padding:0;" aria-label="Decrease token quantity">-</button>
            <input id="calc-token-qty" type="number" min="1" max="500" value="${i.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
            <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:44px;padding:0;" aria-label="Increase token quantity">+</button>
          </div>
          <div id="price-calc-results" class="recessed mono" style="padding:14px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            ${F2(i)}
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Safe owner draw vs retained operating capital by month</div>
          </div>
          ${T({id:"prive-month",options:$,value:h.month,action:"set-prive-month"})}
          <div id="prive-calc-results" class="grid-2" style="gap:10px;">
            ${T2(h)}
          </div>
          <div class="recessed" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
            <span style="color:var(--text-muted);">Total Prive Drawn (All Time)</span>
            <strong class="mono" style="color:var(--warning);">${Z(n?.totalWithdrawn||0)}</strong>
          </div>
        </div>
      </div>
    `}function g2(I){let{state:n}=I,u=J0(n),O=n.financeSubTab||"pnl",i=n.financeRange||"all";return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Treasury Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Finance &amp; Treasury</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">
              Bank / Cash Balance <strong class="mono" style="color:var(--text-primary);">${Z(u?.bankBalance||0)}</strong> &middot;
              Business Net Worth <strong class="mono" style="color:var(--success);">${Z(u?.netWorth||0)}</strong> &middot;
              Capital Injected <strong class="mono">${Z(u?.capitalInjected||0)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Reconcile Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay</button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-secondary btn-pill">${x.plus}<span>Quick Log</span></button>
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${x.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <!-- Dedicated Wise Bank & Inventory Cards -->
        ${kI(n,u)}

        <!-- Finance Sub-Tabs -->
        <div class="subtab-strip no-scrollbar" data-scroll-preserve="finance-subtabs" role="tablist" aria-label="Finance sections">
          ${$I.map((h)=>{let $=O===h.key;return`<button type="button" role="tab" aria-selected="${$?"true":"false"}" data-finance-subtab="${h.key}" class="subtab-pill ${$?"is-active":""}">${f(h.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${O==="pnl"?`
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                    <div style="font-size:12.5px;color:var(--text-muted);">
                      Accounting range: <strong style="color:var(--text-primary);">${f(u?.performance?.label||i)}</strong>
                    </div>
                    <div class="surface no-scrollbar" data-scroll-preserve="finance-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
                      ${L2.map((h)=>{let $=i===h.key;return`<button type="button" data-set-range="${h.key}" aria-pressed="${$?"true":"false"}" class="btn btn-sm btn-pill ${$?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${h.label}</button>`}).join("")}
                    </div>
                  </div>
                  ${AI(u)}
                  ${HI(u)}
                  ${YI(u)}
                  ${EI(u)}
                  ${yI(n,u)}
                  ${WI(n,u)}
                `:O==="wallets"?_I(n,u):O==="ledger"?C2(I):JI(n,u)}
        </div>
      </div>
    `}function w2(I,n){let u=I.querySelector("#finance-view-root");if(!u)return()=>{};let O=null,i=()=>{},h=async()=>{let z=typeof document!=="undefined"?document.activeElement:null,V=z?.id==="tx-search-input",A=V?z.selectionStart:null,W=V?z.selectionEnd:null;n.state.txLoading=!0;try{await o0(n)}catch(y){K(y?.message||"Failed loading transactions","error")}finally{if(n.state.txLoading=!1,n.render(),V){let y=I.querySelector("#tx-search-input");if(y){if(y.focus(),A!==null&&W!==null)y.setSelectionRange(A,W)}}}};u.querySelectorAll("[data-finance-subtab]").forEach((z)=>{z.addEventListener("click",async()=>{let V=z.getAttribute("data-finance-subtab")||"pnl";if(V===(n.state.financeSubTab||"pnl"))return;if(n.state.financeSubTab=V,n.pushHistoryState?.(),n.render(),V==="ledger"&&(n.state.ledgerEntries||[]).length===0)try{await w0(n),n.render()}catch{}})}),Sn(u,n,()=>o0(n));let $=e(u,(z,V)=>{if(z==="set-tx-method")n.state.txMethodFilter=V,n.state.txPage=1,n.markPanelChange?.("tx-list"),h();else if(z==="set-prive-month"){n.state.priveMonth=V;let A=x2(J0(n.state)?.monthlyMatrix||[],V),W=u.querySelector("#prive-calc-results");if(W)W.innerHTML=T2(A)}});t(u,"tx-category",(z)=>{n.state.txCategoryFilter=z,n.state.txPage=1,n.markPanelChange?.("tx-list"),h()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([R0(n),o0(n),w0(n)]),K("Finance & Treasury synced","success")}catch(z){K(z?.message||"Failed syncing finance","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((z)=>{z.addEventListener("click",()=>{G0(n,z.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((z)=>{z.addEventListener("click",()=>{l0(n,z.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#tx-search-input")?.addEventListener("input",(z)=>{n.state.txSearch=z.target.value,n.state.txPage=1,clearTimeout(O),O=setTimeout(()=>{h()},280)}),_0(u,"tx-page",(z)=>{if(z===(n.state.txPage||1))return;n.state.txPage=z,n.markPanelChange?.("tx-list"),h()}),_0(u,"op-exp-page",(z)=>{if(z===(n.state.opExpPage||1))return;n.state.opExpPage=z,n.markPanelChange?.("op-exp-list"),n.render()});let N=(z,V,A)=>{let W=J0(n.state)?.weightedRates?.tokenRateIdr||r0.tokenRateIdr,y=Bn(z??n.state.calcTokenQty,W,V??n.state.calcBaseTokenPrice,A??n.state.calcDiscountPercent);n.state.calcTokenQty=y.cleanQty,n.state.calcBaseTokenPrice=y.cleanBasePrice,n.state.calcDiscountPercent=y.cleanDiscount;let j=u.querySelector("#calc-token-qty");if(j&&Number(j.value)!==y.cleanQty)j.value=String(y.cleanQty);let G=u.querySelector("#calc-rate-badge");if(G)G.textContent=`${Z(y.unitSellPrice)} / tok (-${y.cleanDiscount}%)`;let X=u.querySelector("#price-calc-results");if(X)X.innerHTML=F2(y)};u.querySelectorAll("[data-qty-step]").forEach((z)=>{z.addEventListener("click",()=>{let V=Number(z.getAttribute("data-qty-step"))||0;N((Number(n.state.calcTokenQty)||5)+V)})});let Y=u.querySelector("#calc-token-qty");if(Y?.addEventListener("input",(z)=>{let V=Number(z.target.value);if(!Number.isFinite(V)||V<1)return;N(V)}),Y?.addEventListener("blur",()=>{N(n.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",(z)=>{let V=Number(z.target.value);if(!Number.isFinite(V)||V<1000)return;N(n.state.calcTokenQty,V,n.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",(z)=>{let V=Number(z.target.value);if(!Number.isFinite(V)||V<0||V>90)return;N(n.state.calcTokenQty,n.state.calcBaseTokenPrice,V)}),(n.state.financeSubTab||"pnl")==="ledger")i=Q2(u,n)||(()=>{});return()=>{clearTimeout(O),$(),i()}}var P2=10;function jI(I,n=[]){if(!I||!Array.isArray(n))return!1;return n.some((u)=>u?.type==="PRIVE"&&(u.orderId===I||String(u.description||"").includes(I)))}function B2(I,n,u){let O=String(n||"").trim();if(!O)return u;if(!I||O.includes(I))return O;return`${O} (${I})`}var XI=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function c0(I){if(!I)return!1;return I.status==="REFUND_REQUESTED"||Boolean(I.refundRequestedAt)&&I.status!=="REFUNDED"&&I.status!=="SUCCESS"}function v2(I){if(!I)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(I.status)||c0(I)}function a0(I=[]){return I.filter(v2).length}var S2={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function d2(I){let n=[O0(I.status)];if(c0(I)&&I.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function qI(I){let n=I.orderFilter||"ALL",u=(I.orderSearch||"").trim().toLowerCase(),O=I.orderSort||"NEEDS_FIRST";return[...I.orders.filter((h)=>{if(n==="NEEDS_ACTION"){if(!v2(h))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(h.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(h.status))return!1}else if(n==="REFUND_REQUESTED"){if(!c0(h))return!1}else if(n!=="ALL"&&h.status!==n)return!1;if(u){if(![h.id,h.gamertag,h.itemName,h.platformUserId,h.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((h,$)=>{let N=new Date(h.createdAt||0).getTime()||0,Y=new Date($.createdAt||0).getTime()||0;if(O==="HIGHEST")return(Number($.totalNominal)||0)-(Number(h.totalNominal)||0)||Y-N;if(O==="NEEDS_FIRST"){let z=c0(h)&&h.status!=="REFUND_REQUESTED"?2:S2[h.status]||9,V=c0($)&&$.status!=="REFUND_REQUESTED"?2:S2[$.status]||9;return z-V||Y-N}return Y-N})}function KI(I,n={}){let u=[],O=I.status,i=jI(I.id,n.ledgerEntries);if(O==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${f(I.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${f(I.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${f(I.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(O))u.push(`<button type="button" data-order-act="retry" data-order-id="${f(I.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${f(I.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${f(I.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((c0(I)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(O))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(O))u.push(`<button type="button" data-order-act="refund" data-order-id="${f(I.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(O))u.push(`<button type="button" data-order-act="cancel" data-order-id="${f(I.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(O==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),i)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(I.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${f(I.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function p2(I){let n=I?.ledgerEntries||[],u=I?.ledgerRates||I?.financeSummary?.weightedRates;if(n.length>0)return d0(n,u).tokenRateIdr;if(!u||V0(u))return null;return Number(u.tokenRateIdr)||null}function vn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function An(I,n){if(!I||!n)return"";let u=new Date(I).getTime(),O=new Date(n).getTime();if(!Number.isFinite(u)||!Number.isFinite(O)||O<u)return"";let i=Math.round((O-u)/1000);if(i<60)return`+${i}s`;let h=Math.floor(i/60),$=i%60;if(h<60)return $>0?`+${h}m ${$}s`:`+${h}m`;return`+${Math.floor(h/60)}h ${h%60}m`}function R2(I){if(!I)return!1;if(I.initialFailureReason)return!0;return(Array.isArray(I.retryHistory)?I.retryHistory:[]).some((u)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(u?.type||"").toUpperCase()))}function ZI(I){let n=String(I?.type||"").toUpperCase(),u=I?.actor?` · ${I.actor}`:"";if(n==="PAID")return{label:`Paid${u}`,color:"var(--info)"};if(n==="GIFTING_STARTED")return{label:"Gifting Started",color:"var(--accent-text)"};if(n==="FAILED")return{label:`Failed${u}`,color:"var(--danger)"};if(n==="ADMIN_RETRY")return{label:"Admin Manual Retry",color:"var(--warning)"};if(n==="BUYER_RETRY")return{label:"Buyer Self-Retry",color:"var(--warning)"};if(n==="GAMERTAG_UPDATED")return{label:`Gamertag Updated${u}`,color:"var(--purple)"};if(n==="MANUAL_COMPLETE")return{label:"Completed Manually (Admin)",color:"var(--success)"};if(n==="COMPLETED")return{label:"Gifting Completed",color:"var(--success)"};return{label:n||"Event",color:"var(--text-secondary)"}}function GI(I){let n=I.paidAt||I.payments?.[0]?.receivedAt||null,u=I.giftingStartedAt||null,O=I.completedAt||null;return`
      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="font-weight:800;font-size:12px;color:var(--text-primary);">Order Lifecycle Timeline</div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${[{label:"Created",ts:I.createdAt,gap:"",done:Boolean(I.createdAt),tone:"var(--text-primary)",extra:I.buyerGamertag&&I.buyerGamertag.toLowerCase()!==String(I.gamertag||"").toLowerCase()?`Buyer: ${I.buyerGamertag}`:""},{label:"Paid At",ts:n,gap:An(I.createdAt,n),done:Boolean(n),tone:"var(--info)",extra:""},{label:"Gifting",ts:u,gap:An(n||I.createdAt,u),done:Boolean(u),tone:"var(--accent-text)",extra:I.fulfilledAccountGamertag?`Bot: ${I.fulfilledAccountGamertag}`:""},{label:I.status==="REFUNDED"?"Refunded At":I.status==="CANCELLED"?"Cancelled At":"Completed At",ts:I.status==="REFUNDED"?I.refundedAt:I.status==="CANCELLED"?I.cancelledAt:O,gap:O&&n?`${An(n,O)} total`:O&&u?An(u,O):"",done:Boolean(O||I.refundedAt||I.cancelledAt),tone:I.status==="REFUNDED"||I.status==="CANCELLED"?"var(--danger)":"var(--success)",extra:""}].map((h)=>`
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                        <span style="width:8px;height:8px;border-radius:99px;flex-shrink:0;background:${h.done?h.tone:"var(--border-strong)"};"></span>
                        <span style="font-weight:700;color:${h.done?"var(--text-primary)":"var(--text-muted)"};">${f(h.label)}</span>
                        ${h.extra?`<span class="mono" style="font-size:11px;color:var(--text-muted);">(${f(h.extra)})</span>`:""}
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                        ${h.gap?`<span class="badge badge-muted mono" style="font-size:10px;padding:1px 6px;">${f(h.gap)}</span>`:""}
                        <span class="mono" style="color:${h.done?"var(--text-secondary)":"var(--text-muted)"};">${h.ts?f(vn(h.ts)):"Pending"}</span>
                      </div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function CI(I){let n=Array.isArray(I.retryHistory)?I.retryHistory:[],u=Boolean(I.initialFailureReason),O=n.some((h)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(h?.type||"").toUpperCase()));if(!u&&!O)return"";return`
      <div style="padding:12px;border-radius:14px;background:var(--warning-soft);border:1px solid rgba(251,191,36,0.3);display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong style="color:var(--warning);font-size:12.5px;">
            ${I.status==="SUCCESS"?"Initial Failure Preserved (Recovered After Retry)":"Failure &amp; Retry Audit"}
          </strong>
          ${I.initialFailedAt?`<span class="mono" style="font-size:11px;color:var(--text-secondary);">First failed: ${f(vn(I.initialFailedAt))}</span>`:""}
        </div>
        ${u?`<div style="padding:8px 10px;border-radius:10px;background:var(--bg-surface);color:var(--text-primary);font-size:12px;">
                     <span style="color:var(--danger);font-weight:700;">Initial Failure:</span> ${f(I.initialFailureReason)}
                   </div>`:""}
        ${n.length>0?`<div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px solid rgba(251,191,36,0.2);">
                     ${n.map((h)=>{let $=ZI(h),N=h.fromGamertag&&h.toGamertag&&h.fromGamertag!==h.toGamertag?` (${h.fromGamertag} → ${h.toGamertag})`:"",Y=h.accountGamertag?` via ${h.accountGamertag}`:"";return`
                               <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                                 <div style="min-width:0;">
                                   <strong style="color:${$.color};">${f($.label)}${f(N)}${f(Y)}</strong>
                                   ${h.reason?`<div style="color:var(--text-secondary);font-size:11.5px;margin-top:1px;">${f(h.reason)}</div>`:""}
                                 </div>
                                 <span class="mono" style="font-size:11px;color:var(--text-muted);flex-shrink:0;">${f(vn(h.at))}</span>
                               </div>
                             `}).join("")}
                   </div>`:""}
      </div>
    `}function c2(I,n){if(!I)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(n.orderActionSilent),O=K0(I,p2(n)),i=R2(I)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(I.status||"").toUpperCase());return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${f(I.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${f(I.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          ${i?'<span class="badge badge-warning">RETRIED</span>':""}
          <span class="badge ${O.era.badgeCls}">${f(O.era.shortLabel)}</span>
          ${d2(I)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${f(I.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${f(I.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${f(I.buyerGamertag||I.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${f(I.uniqueCode)})</span>
          <strong class="mono">${Z(I.totalNominal)}</strong>
        </div>
        ${I.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${f(I.voucherCode)} (-${Z(I.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(I.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${f(O.sourceLabel)})</span>
          <span class="mono">${Z(O.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${O.profitIdr>=0?"var(--success)":"var(--danger)"};">${Z(O.profitIdr)} (${O.marginPercent}%)</strong>
        </div>
      </div>

      ${GI(I)}
      ${CI(I)}

      ${I.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Current Failure: ${f(I.failureReason)}</div>`:""}
      ${I.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${f(B(I.refundRequestedAt))}): ${f(I.refundRequestedReason)}</div>`:""}
      ${I.refundNote||I.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${I.refundNote?`Refund Note: ${f(I.refundNote)}`:`Cancel Reason: ${f(I.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${R({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${KI(I,n)}
      </div>
    `}function m2(I){let n=qI(I),u=b(n,I.orderPage||1,P2);I.orderPage=u.page;let O=u.items,i=O.find(($)=>$.id===I.selectedOrderId)||n.find(($)=>$.id===I.selectedOrderId)||O[0]||null;if(i&&I.selectedOrderId!==i.id)I.selectedOrderId=i.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let h=p2(I);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${q(u.startIdx+1)}&ndash;${q(u.endIdx)} of ${q(n.length)} matching orders</span>
            <span class="mono">Page ${u.page}/${u.totalPages} &middot; Total: ${q((I.orders||[]).length)}</span>
          </div>
          ${O.map(($)=>{let N=i&&i.id===$.id,Y=K0($,h),z=R2($)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String($.status||"").toUpperCase());return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${N?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${f($.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${f($.id)}</strong>
                            ${d2($)}
                            ${z?'<span class="badge badge-warning">RETRIED</span>':""}
                            <span class="badge ${Y.era.badgeCls}">${f(Y.era.shortLabel)}</span>
                            <span class="badge badge-muted">${f($.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${f($.itemName)} &rarr; <span style="color:var(--accent-text);">${f($.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${f(B($.createdAt))} &middot; ${f($.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${Z($.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number($.tokenCost||0)} tok &middot; COGS ${Z(Y.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${Y.profitIdr>=0?"var(--success)":"var(--danger)"};">${Y.profitIdr>=0?"+":""}${Z(Y.profitIdr)} (${Y.marginPercent}%)</div>
                        </div>
                      </div>
                      ${$.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${f($.failureReason)}</div>`:z&&$.initialFailureReason?`<div style="margin-top:8px;font-size:11.5px;color:var(--warning);font-weight:600;" class="truncate">Initial fail: ${f($.initialFailureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${f($.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${c({page:u.page,totalPages:u.totalPages,total:u.total,pageSize:P2,action:"orders-page",label:"orders",hideIfSingle:!0})}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${c2(i,I)}
        </div>
      </div>
    `}function QI(I){let n=String(I?.orderId||I?.id||"").trim(),u=n.startsWith("HIVE-");return{id:n,platform:u?"manual_excel":"whatsapp",platformUserId:I.buyer||"-",gamertag:I.recipient||I.buyer||"-",itemName:I.itemName||"Hive Gift",tokenCost:Number(I.tokenCost)||0,uniqueCode:0,totalNominal:Number(I.grossRevenue)||0,capitalCostIdr:Number(I.capitalCostIdr)||0,fulfilledAccountGamertag:I.accountName||null,status:"SUCCESS",createdAt:I.occurredAt}}async function Y0(I,n={}){let[u,O]=await Promise.all([M("/api/orders?limit=50",n),M("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),i=[],h=new Set;for(let $ of Array.isArray(u?.orders)?u.orders:[]){if(!$?.id||h.has($.id))continue;h.add($.id),i.push($)}if(O&&Array.isArray(O.items)){let $=[...O.items],N=Math.min(20,Math.max(1,Number(O.pagination?.totalPages)||1));if(N>1){let Y=[];for(let V=2;V<=N;V+=1)Y.push(M(`/api/admin/finance/transactions?range=all&category=HIVE&page=${V}&limit=200`,n).catch(()=>null));let z=await Promise.all(Y);for(let V of z)if(Array.isArray(V?.items))$.push(...V.items)}for(let Y of $){let z=String(Y?.orderId||Y?.id||"").trim();if(!z||h.has(z))continue;h.add(z),i.push(QI(Y))}}return I.state.orders=i,I.state.orders}function b2(I){let{state:n}=I,u=Array.isArray(n.orders)?n.orders:[],O=a0(u),i=u.filter((A)=>String(A.status||"").toUpperCase()==="SUCCESS"),h=u.filter((A)=>["SUCCESS","FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(String(A.status||"").toUpperCase())).length,$=h>0?Math.round(i.length/h*1000)/10:0,N=i.length>0?Math.round(i.reduce((A,W)=>A+(Number(W.totalNominal)||0),0)/i.length):0,Y=u.filter((A)=>A.buyerGamertag&&A.gamertag&&String(A.buyerGamertag).toLowerCase()!==String(A.gamertag).toLowerCase()&&!["CANCELLED","EXPIRED"].includes(String(A.status||"").toUpperCase())).length,z=[{value:"ALL",label:`All (${u.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${O})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],V=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Orders Queue</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Live fulfillment health, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${x.refresh}<span>${n.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div class="grid-4">
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Success Rate</div>
            <div class="mono kpi-val" style="color:var(--success);">${$}%</div>
            <div class="mono kpi-sub">${q(i.length)} fulfilled</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Needs Action</div>
            <div class="mono kpi-val" style="color:${O>0?"var(--warning)":"var(--success)"};">${q(O)}</div>
            <div class="kpi-sub">${O>0?"Failed / Pending / Refund":"Queue healthy"}</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Avg Order Value</div>
            <div class="mono kpi-val">${Z(N)}</div>
            <div class="kpi-sub">Across completed orders</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Gifted Orders</div>
            <div class="mono kpi-val" style="color:var(--purple);">${q(Y)}</div>
            <div class="mono kpi-sub">Of ${q(u.length)} loaded</div>
          </div>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="orders-filter">
          ${m({options:z,value:n.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${f(n.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${T({id:"order-sort",options:V,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results" data-anim-panel="orders-list">
          ${m2(n)}
        </div>
      </div>
    `}function UI(I,n){let u=Boolean(n.state.orderActionSilent),O=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${f(I.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${f(I.itemName)}</strong> &middot; Current: <strong class="mono">${f(I.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${f(I.gamertag)}"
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
          ${R({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;v(O,(i)=>{let h=i.querySelector("#edit-gamertag-input");h?.focus(),h?.select();let $=i.querySelector("#switch-fixtag-silent");$?.addEventListener("click",()=>{u=!u,$.setAttribute("aria-checked",u?"true":"false")});let N=i.querySelector("#edit-gamertag-form"),Y=i.querySelector("#btn-save-gamertag");N?.addEventListener("submit",async(z)=>{z.preventDefault();let V=(h?.value||"").trim();if(!XI.test(V)){K("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}Y.disabled=!0;try{await F(`/api/orders/${encodeURIComponent(I.id)}/update-gamertag`,{gamertag:V,silent:u}),L(),K(`Updated gamertag for ${I.id} to ${V}`,"success"),await Y0(n),n.render()}catch(A){K(A?.message||"Failed updating gamertag","error"),Y.disabled=!1}})})}function FI(I,n){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${c2(I,n.state)}
      </div>
    `;v(u,(O)=>{O.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(i)=>{n.state.orderActionSilent=!n.state.orderActionSilent,i.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),O.querySelectorAll("[data-order-act]").forEach((i)=>{i.addEventListener("click",()=>{let h=i.getAttribute("data-order-act"),$=i.getAttribute("data-order-id");L(),s2($,h,n)})})})}async function s2(I,n,u){let O=u.state.orders.find((h)=>h.id===I);if(!O)return;let i=Boolean(u.state.orderActionSilent);if(n==="fixtag"){UI(O,u);return}if(n==="retry"){try{await F(`/api/orders/${encodeURIComponent(O.id)}/retry`,{silent:i}),K(`Order ${O.id} re-enqueued for gifting`,"success"),await Y0(u),u.render()}catch(h){K(h?.message||"Retry failed","error")}return}if(n==="paid"){o({title:`Mark ${O.id} Paid?`,message:`This records manual payment for ${O.itemName} (${Z(O.totalNominal)}) and queues gifting to ${O.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:i,onConfirm:async({silent:h})=>{if(await F(`/api/orders/${encodeURIComponent(O.id)}/paid`,{silent:h}),K(`Order ${O.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await Y0(u),u.render()}});return}if(n==="paid_prive"){o({title:`Mark ${O.id} Paid as Prive?`,message:`Marks ${O.id} (${Z(O.totalNominal)}) as paid & queues gifting to ${O.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${O.id})`,showSilentToggle:!0,defaultSilent:i,onConfirm:async({note:h,silent:$})=>{await F(`/api/orders/${encodeURIComponent(O.id)}/paid`,{silent:$});let N=Math.max(0,Math.round(Number(O.totalNominal)||0));if(N>0)await F("/api/admin/ledger",{type:"PRIVE",description:B2(O.id,h,`Prive (Skipped Payment · ${O.id})`),accountName:null,paymentChannel:"QRIS",cashOut:N});if(K(`Order ${O.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await Y0(u),u.render()}});return}if(n==="mark_prive"){o({title:`Mark ${O.id} as Prive?`,message:`Logs a Prive offset of ${Z(O.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${O.id} · skipped payment)`,onConfirm:async({note:h})=>{let $=Math.max(0,Math.round(Number(O.totalNominal)||0));if($>0)await F("/api/admin/ledger",{type:"PRIVE",description:B2(O.id,h,`Prive (Order ${O.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:$});if(K(`Logged ${O.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(n==="complete"){o({title:`Complete ${O.id} Manually?`,message:`Marks ${O.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:i,onConfirm:async({silent:h})=>{await F(`/api/orders/${encodeURIComponent(O.id)}/manual-complete`,{silent:h}),K(`Order ${O.id} marked SUCCESS`,"success"),await Y0(u),u.render()}});return}if(n==="refund"){o({title:`Mark ${O.id} Refunded?`,message:`Marks ${O.id} (${Z(O.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:i,onConfirm:async({note:h,silent:$})=>{await F(`/api/orders/${encodeURIComponent(O.id)}/refund`,{note:h||void 0,silent:$}),K(`Order ${O.id} marked REFUNDED`,"info"),await Y0(u),u.render()}});return}if(n==="cancel")o({title:`Cancel ${O.id}?`,message:`Cancels order ${O.id} (${O.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:i,onConfirm:async({note:h,silent:$})=>{await F(`/api/orders/${encodeURIComponent(O.id)}/cancel`,{reason:h||"Cancelled by admin",force:!0,silent:$}),K(`Order ${O.id} cancelled`,"info"),await Y0(u),u.render()}})}function l2(I,n){let u=I.querySelector("#orders-view-root");if(!u)return()=>{};let O=u.querySelector("#orders-results"),i=({animate:z=!1}={})=>{if(!O)return;if(O.innerHTML=m2(n.state),z)O.classList.remove("zw-panel-enter"),O.offsetWidth,O.classList.add("zw-panel-enter")},h=e(u,(z,V)=>{if(z==="set-order-sort")n.state.orderSort=V,n.state.orderPage=1,i({animate:!0})});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await Y0(n),K("Orders synced","success")}catch(z){K(z?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((z)=>{z.addEventListener("click",()=>{n.state.orderFilter=z.getAttribute("data-pill-val"),n.state.orderPage=1,n.markPanelChange?.("orders-list"),n.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(z)=>{n.state.orderSearch=z.target.value,n.state.orderPage=1,i()});let Y=(z)=>{let V=z.target.closest("[data-page-action='orders-page']");if(V&&!V.disabled){let G=Math.max(1,Number(V.getAttribute("data-page"))||1);if(G!==(n.state.orderPage||1))n.state.orderPage=G,i({animate:!0}),O?.scrollIntoView?.({behavior:"smooth",block:"nearest"});return}let A=z.target.closest("[data-inspect-order]");if(A){let G=A.getAttribute("data-inspect-order");n.state.selectedOrderId=G;let X=n.state.orders.find((k)=>k.id===G);if(X)FI(X,n);return}let W=z.target.closest("[data-order-act]");if(W){let G=W.getAttribute("data-order-act"),X=W.getAttribute("data-order-id");s2(X,G,n);return}let y=z.target.closest("[data-zw-switch='toggle-order-silent']");if(y){n.state.orderActionSilent=!n.state.orderActionSilent,y.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let j=z.target.closest("[data-select-order]");if(j&&!z.target.closest("button"))n.state.selectedOrderId=j.getAttribute("data-select-order"),i()};return O?.addEventListener("click",Y),()=>{h(),O?.removeEventListener("click",Y)}}var Hn=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function xI(I){let n=Math.max(0,Math.floor(Number(I||0)/1000));if(n<60)return`${n}s`;let u=Math.floor(n/60),O=n%60;if(u<60)return O>0?`${u}m ${O}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function En(I,n){let u=Math.max(0,Math.floor((n-Number(I||n))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;let O=Math.floor(u/60);if(O<60)return`${O}m ago`;let i=Math.floor(O/60);if(i<24)return`${i}h ago`;return`${Math.floor(i/24)}d ago`}function pn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return I.slice(0,10)}}function TI(I){let n=String(I.action||"").toLowerCase(),u=String(I.section||"").toLowerCase(),O=String(I.stage||"browsing").toLowerCase();if(O==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Waiting QRIS payment: ${I.itemName}`:"Waiting for QRIS payment"};if(O==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:I.itemName?`Checkout form: ${I.itemName}`:"Filling checkout form"};if(O==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Order completed: ${I.itemName}`:"Viewing completed receipt"};if(O==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&I.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${I.detail}"`};if(n==="filtering_category"&&I.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${I.detail}`};if(u==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:I.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:I.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function j0(I){let{state:n}=I;n.presenceLoading=!0;try{let u=await M("/api/admin/presence");if(u&&u.success)n.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||120,serverTime:u.serverTime||new Date().toISOString()},n.presenceError=null}catch(u){n.presenceError=u?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function P0(I,n){let{state:u}=I,O=n||u.visitorStatsRange||"24h";u.visitorStatsRange=O,u.visitorStatsLoading=!0;try{let i=await M(`/api/admin/presence/stats?range=${encodeURIComponent(O)}`);if(i&&i.success)u.visitorStats={range:i.range||O,uniqueVisitors:Number(i.uniqueVisitors)||0,newVisitors:Number(i.newVisitors)||0,returningVisitors:Number(i.returningVisitors)||0,frequentVisitors:Number(i.frequentVisitors)||0,returnRatePercent:Number(i.returnRatePercent)||0,todayWibUnique:Number(i.todayWibUnique)||0,byDevice:i.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(i.topRegions)?i.topRegions:[],windows:i.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(i.trend)?i.trend:[],frequentList:Array.isArray(i.frequentList)?i.frequentList:[],serverTime:i.serverTime||new Date().toISOString()},u.visitorStatsError=null}catch(i){u.visitorStatsError=i?.message||"Failed loading visitor analytics"}finally{u.visitorStatsLoading=!1}}async function X0(I){let{state:n}=I,u=n.visitorProfileFilter||"all",O=n.visitorProfileSearch||"";n.visitorProfilesLoading=!0;try{let i=new URLSearchParams({filter:u,limit:"500"});if(O.trim())i.set("search",O.trim());let h=await M(`/api/admin/presence/profiles?${i.toString()}`);if(h&&h.success)n.visitorProfiles={knownCount:Number(h.knownCount)||0,guestBuyerCount:Number(h.guestBuyerCount)||0,guest24hCount:Number(h.guest24hCount)||0,profiles:Array.isArray(h.profiles)?h.profiles:[],serverTime:h.serverTime||new Date().toISOString()},n.visitorProfilesError=null}catch(i){n.visitorProfilesError=i?.message||"Failed loading Last Seen profiles"}finally{n.visitorProfilesLoading=!1}}function o2(I){let n=I?.profileType||(I?.isPermanent?"saved":"guest_24h");if(n==="inferred")return{label:"Inferred",longLabel:"Inferred from Order",cls:"badge-accent",border:"var(--accent)"};if(n==="order_history")return{label:"Order History",longLabel:"From Order History",cls:"badge-info",border:"var(--info)"};if(n==="guest_buyer")return{label:"Guest Buyer",longLabel:"Permanent Guest Buyer",cls:"badge-purple",border:"var(--purple)"};if(n==="saved"||I?.isPermanent)return{label:"Permanent",longLabel:"Permanent Gamertag",cls:"badge-success",border:"var(--success)"};return{label:"24h Guest",longLabel:"24h Web Guest",cls:"badge-neutral",border:"var(--border-strong)"}}function r2(I){if(I==="desktop")return"Desktop";if(I==="mobile")return"Mobile";if(I==="whatsapp")return"WhatsApp";return"Orders"}function dn(I,n){if(!I||I.length===0)return'<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>';return`
      <div style="display:grid;gap:7px;">
        ${I.map((u)=>`
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${f(u.itemName)}</span>
                        ${O0(u.status)}
                        ${n?`<span class="badge badge-warning mono">To: ${f(u.gamertag)}</span>`:""}
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${f(u.id)} &middot; ${f(B(u.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${Z(u.totalNominal)}
                    </div>
                  </div>
                `).join("")}
      </div>
    `}async function LI(I){v(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);try{let n=await M(`/api/admin/presence/profiles/${encodeURIComponent(I)}`);if(!n||!n.success||!n.profile){L(),K("Visitor profile not found","error");return}let u=n.profile,O=Array.isArray(n.selfOrders)?n.selfOrders:[],i=Array.isArray(n.giftedOrders)?n.giftedOrders:[],h=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),$=String(u.visitorIds?.[0]||u.profileKey||"").slice(-6).toUpperCase(),N=u.gamertag?u.gamertag:`Guest #${$}`,Y=En(new Date(u.lastSeenAt).getTime(),h),z=o2(u),V=!u.gamertag,A=u.visitorIds?.length||0;v(`
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${f(N)}</h2>
                      <span class="badge ${z.cls}">
                        ${f(z.longLabel)}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${f(Y)} (${f(B(u.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" data-modal-close class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">WEB VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${u.visitCount>0?`${q(u.visitCount)}x`:"Orders only"}</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${f(pn(u.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">${V?"ORDERS PLACED":"BOUGHT FOR SELF"}</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${q(u.selfPaidCount)}/${q(u.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${Z(u.selfSpendIdr)}</div>
                  </div>
                  ${!V?`
                            <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                              <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                              <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${u.giftOrderCount>0?"var(--warning)":"var(--text-primary)"};">${q(u.giftPaidCount)}/${q(u.giftOrderCount)}</div>
                              <div class="mono" style="font-size:11px;color:var(--text-secondary);">${Z(u.giftSpendIdr)}</div>
                            </div>
                          `:""}
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">SOURCE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${f(r2(u.device))} &middot; ${f(u.country||u.region||"ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${A>0?`${q(A)} browser${A>1?"s":""}`:"Historical order"}</div>
                  </div>
                </div>

                ${V?`
                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--purple);">Guest Orders (${q(O.length)})</span>
                              ${u.orderedTargets?.length?`<span class="badge badge-purple mono">Targets: ${f(u.orderedTargets.join(", "))}</span>`:""}
                            </div>
                            ${dn(O,!0)}
                          </div>
                        `:`
                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${q(i.length)})</span>
                              ${u.giftedRecipients?.length?`<span class="badge badge-warning mono">${f(u.giftedRecipients.join(", "))}</span>`:""}
                            </div>
                            ${dn(i,!0)}
                          </div>

                          <div>
                            <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                              Purchased for Self (${q(O.length)})
                            </div>
                            ${dn(O,!1)}
                          </div>
                        `}
              </div>
            `)}catch(n){L(),K(n?.message||"Failed loading profile details","error")}}function DI(I,n){let u=I.liveFilter||"ALL",O=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),i=n.visitors.filter((Y)=>{if(u==="CHECKOUT")return Y.stage==="checkout"||Y.stage==="qris"||Y.stage==="done";if(u==="BROWSING")return Y.stage==="browsing"||Y.stage==="history";if(u==="MOBILE")return Y.device==="mobile";if(u==="DESKTOP")return Y.device==="desktop";return!0}),h=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],$=b(i,I.liveNowPage||1,10);I.liveNowPage=$.page;let N=$.total===0?`
              <div class="surface" style="padding:36px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">
                  ${n.totalOnline===0?"No active visitors right now":"No visitors match this filter"}
                </div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:420px;margin:0 auto;line-height:1.5;">
                  ${n.totalOnline===0?"Visitors appear here automatically within seconds of opening zwush.store and disappear as soon as they close the tab.":"Switch back to All to see everyone currently active on zwush.store."}
                </div>
              </div>
            `:`
              <div data-anim-panel="live-now-list" style="display:grid;gap:10px;">
                ${$.items.map((Y)=>{let z=TI(Y),V=String(Y.sessionId||"").slice(-6).toUpperCase(),A=Y.gamertag?Y.gamertag:`Visitor #${V}`,W=xI(O-(Y.firstSeenAt||O)),y=En(Y.lastSeenAt,O),j=Y.device==="desktop"?"Desktop":"Mobile",G=Y.storeMode==="minecoins"?"Minecoins":"The Hive",X=`${Y.region||"ID"} • ${Y.currency||"IDR"}`,k=Y.country&&Y.country!==Y.region?`<span class="badge badge-neutral mono">${f(Y.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${z.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${f(A)}</span>
                                  <span class="badge ${z.badgeCls}">${f(z.badge)}</span>
                                  ${Y.orderId?`<span class="badge badge-neutral mono">#${f(Y.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${f(z.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${f(y)}</div>
                                <div>On site ${f(W)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${f(G)}</span>
                              <span class="badge badge-neutral mono">${f(X)}</span>
                              ${k}
                              <span class="badge badge-neutral">${f(j)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${f(V)}</span>
                            </div>
                          </div>
                        `}).join("")}
                ${c({page:$.page,totalPages:$.totalPages,total:$.total,pageSize:10,action:"live-now-page",label:"active visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${f(I.presenceError)}</div>`:""}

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
        ${h.map((Y)=>`
                  <button
                    type="button"
                    data-live-filter="${Y.key}"
                    class="btn btn-sm btn-pill ${u===Y.key?"btn-primary":"btn-secondary"}"
                  >${f(Y.label)}</button>
                `).join("")}
      </div>

      ${N}
    `}function MI(I){let n=I.visitorStatsRange||"24h",u=Hn.find((X)=>X.key===n)||Hn[1],O=I.visitorStats;if(!O&&I.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let i=O||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},h=i.serverTime?new Date(i.serverTime).getTime()||Date.now():Date.now(),$=Array.isArray(i.trend)?i.trend:[],N=Math.max(1,...$.map((X)=>Number(X.uniqueVisitors)||0)),Y=$.length>20?5:$.length>12?3:$.length>8?2:1,z=(i.byDevice?.mobile||0)+(i.byDevice?.desktop||0),V=z>0?Math.round((i.byDevice?.mobile||0)/z*100):0,A=z>0?100-V:0,W=Math.max(0,i.uniqueVisitors-i.returningVisitors),y=$.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${$.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${$.map((X,k)=>{let H=Number(X.uniqueVisitors)||0,E=H>0?Math.max(8,Math.round(H/N*100)):3,_=k===0||k===$.length-1||k%Y===0,C=H>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${f(X.label)}: ${H} unique visitor${H===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${H>0&&$.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${H}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${E}%;border-radius:4px 4px 2px 2px;background:${C};opacity:${H>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${_?f(X.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,j=b(i.frequentList||[],I.liveFrequentPage||1,10);I.liveFrequentPage=j.page;let G=j.total===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div data-anim-panel="live-freq-list" style="display:grid;gap:8px;">
                ${j.items.map((X)=>{let k=String(X.visitorId||"").slice(-6).toUpperCase(),H=X.gamertag?X.gamertag:`Guest #${k}`,E=Number(X.visitCount)>=3,_=En(new Date(X.lastSeenAt).getTime(),h),C=pn(X.firstSeenAt),Q=X.country||X.region||"ID",U=X.device==="desktop"?"Desktop":"Mobile",S=X.profileKey||X.visitorId;return`
                          <button
                            type="button"
                            data-open-profile="${f(S)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${f(H)}</span>
                                <span class="badge ${E?"badge-warning":"badge-accent"} mono">${E?"Frequent":"Returning"} &middot; ${q(X.visitCount)}x</span>
                                ${X.qrisCount>0?`<span class="badge badge-success mono">${q(X.qrisCount)} QRIS</span>`:""}
                                ${X.checkoutCount>0?`<span class="badge badge-neutral mono">${q(X.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${f(Q)}</span>
                                <span class="badge badge-neutral">${f(U)}</span>
                                <span class="mono">First seen ${f(C)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${f(_)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `}).join("")}
                ${c({page:j.page,totalPages:j.totalPages,total:j.total,pageSize:10,action:"live-frequent-page",label:"visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${f(I.visitorStatsError)}</div>`:""}

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${Hn.map((X)=>`
                <button
                  type="button"
                  data-stats-range="${X.key}"
                  class="btn btn-sm btn-pill ${n===X.key?"btn-primary":"btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${X.label}</button>
              `).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${q(i.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${Hn.map((X)=>{let k=Number(i.windows?.[X.key])||0,H=n===X.key;return`
              <button
                type="button"
                data-stats-range="${X.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${H?"var(--accent)":"var(--border-subtle)"};background:${H?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${H?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${X.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${q(k)}</div>
              </button>
            `}).join("")}
      </div>

      <div data-anim-panel="live-stats-body" style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${f(u.label)})</div>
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
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${q(n==="all"?W:i.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${V}% mobile &middot; ${A}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${f(u.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${q($.length?Math.max(...$.map((X)=>X.uniqueVisitors||0)):0)}</span>
        </div>
        ${y}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${f(u.label)})</div>
          ${i.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${i.topRegions.map((X)=>`<span class="badge badge-neutral mono">${f(X.region)} &middot; ${q(X.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${f(u.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${q(i.byDevice?.mobile||0)}</strong> (${V}%)</span>
            <span>Desktop <strong class="mono">${q(i.byDevice?.desktop||0)}</strong> (${A}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${V}%;background:var(--accent);"></div>
            <div style="width:${A}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs Gifted purchases (${f(u.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${q(i.frequentList.length)} shown</span>
        </div>
        ${G}
      </div>
      </div>
    `}function gI(I){let n=I.visitorProfiles,u=I.visitorProfileFilter||"all",O=I.visitorProfileSearch||"";if(!n&&I.visitorProfilesLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;let i=n||{knownCount:0,guestBuyerCount:0,guest24hCount:0,profiles:[],serverTime:new Date().toISOString()},h=Number(i.guestBuyerCount)||0,$=h+(Number(i.guest24hCount)||0),N=i.serverTime?new Date(i.serverTime).getTime()||Date.now():Date.now(),Y=[{key:"all",label:`All (${q((Number(i.knownCount)||0)+$)})`},{key:"known",label:`Gamertags (${q(i.knownCount)})`},{key:"guests",label:h>0?`Guests (${q($)} · ${q(h)} buyers)`:`Web Guests (${q($)})`}],z=b(i.profiles||[],I.visitorProfilePage||1,10);I.visitorProfilePage=z.page;let V=z.total===0?`
              <div data-anim-panel="live-profiles-list" class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Saved gamertags, inferred single-target buyers, historical orders, and multi-target guest buyers are kept permanently. Un-ordered web guests are kept for 24 hours.
                </div>
              </div>
            `:`
              <div data-anim-panel="live-profiles-list" style="display:grid;gap:10px;">
                ${z.items.map((A)=>{let W=String(A.visitorIds?.[0]||A.profileKey||"").slice(-6).toUpperCase(),y=A.gamertag?A.gamertag:`Guest #${W}`,j=En(new Date(A.lastSeenAt).getTime(),N),G=B(A.lastSeenAt),X=pn(A.firstSeenAt),k=A.country||A.region||"ID",H=r2(A.device),E=o2(A),_=!A.gamertag,C=A.visitCount>=3?"badge-warning":A.visitCount>=2?"badge-accent":"badge-neutral",Q=A.giftedRecipients&&A.giftedRecipients.length>0?A.giftedRecipients.slice(0,3).join(", ")+(A.giftedRecipients.length>3?` +${A.giftedRecipients.length-3}`:""):"",U=A.orderedTargets&&A.orderedTargets.length>0?A.orderedTargets.slice(0,3).join(", ")+(A.orderedTargets.length>3?` +${A.orderedTargets.length-3}`:""):"";return`
                          <button
                            type="button"
                            data-open-profile="${f(A.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${E.border};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${f(y)}</span>
                                  <span class="badge ${E.cls}">
                                    ${f(E.label)}
                                  </span>
                                  ${A.visitCount>0?`<span class="badge ${C} mono">${q(A.visitCount)}x visits</span>`:'<span class="badge badge-neutral">From orders</span>'}
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${_?`
                                            ${A.totalOrderCount>0?`<span class="badge badge-success mono">Orders: ${q(A.selfPaidCount)}/${q(A.selfOrderCount)} (${Z(A.selfSpendIdr)})</span>`:""}
                                            ${U?`<span class="badge badge-purple mono">For: ${f(U)}</span>`:""}
                                          `:`
                                            ${A.selfOrderCount>0?`<span class="badge badge-success mono">Self: ${q(A.selfPaidCount)}/${q(A.selfOrderCount)} (${Z(A.selfSpendIdr)})</span>`:""}
                                            ${A.giftOrderCount>0?`<span class="badge badge-warning mono">For Others: ${q(A.giftOrderCount)} &rarr; ${f(Q)}</span>`:""}
                                          `}
                                  ${A.totalOrderCount===0?'<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>':""}
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${f(j)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${f(G)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${f(k)}</span>
                              <span class="badge badge-neutral">${f(H)}</span>
                              <span class="mono">First seen ${f(X)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `}).join("")}
                ${c({page:z.page,totalPages:z.totalPages,total:z.total,pageSize:10,action:"live-profiles-page",label:"profiles",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.visitorProfilesError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${f(I.visitorProfilesError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAGS (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${q(i.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved, inferred &amp; all order history</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GUEST BUYERS (KEPT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${h>0?"var(--purple)":"var(--text-primary)"};">${q(h)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Multi-target anonymous buyers</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${q(i.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Browse-only cleared after 24h</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${Y.map((A)=>`
                    <button
                      type="button"
                      data-profile-filter="${A.key}"
                      class="btn btn-sm btn-pill ${u===A.key?"btn-primary":"btn-secondary"}"
                    >${f(A.label)}</button>
                  `).join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="field-input"
          value="${f(O)}"
          placeholder="Search gamertag, target, or guest ID..."
          style="flex:1;min-width:210px;max-width:340px;"
        />
      </div>

      ${V}
    `}function a2(I){let{state:n}=I,u=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},O=n.liveSubTab==="stats"?"stats":n.liveSubTab==="profiles"?"profiles":"live",i=n.liveRefreshMs??5000,h=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],$=O==="stats"?n.visitorStatsLoading:O==="profiles"?n.visitorProfilesLoading:n.presenceLoading,N=O==="stats"?"First-party unique visitors, WIB daily totals, and returning repeat visitor analytics":O==="profiles"?"Permanent Last Seen for Gamertag players (Self vs Gifted purchases) & 24h recent web guests":`Real-time 60s heartbeats + instant action updates from zwush.store (auto-expires after ${u.ttlSeconds}s)`;return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="${u.totalOnline>0?"live-pulse-dot":""}" style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
              <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Live Storefront &amp; Traffic</h1>
            </div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${f(N)}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${O==="live"?`
                      <div class="surface" style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;">
                        ${h.map((Y)=>`
                                  <button
                                    type="button"
                                    data-live-refresh="${Y.ms}"
                                    class="btn btn-sm btn-pill ${i===Y.ms?"btn-primary":"btn-ghost"}"
                                    style="min-height:28px;padding:3px 10px;font-size:11.5px;"
                                  >${Y.label}</button>
                                `).join("")}
                      </div>
                    `:""}
            <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary btn-pill" ${$?"disabled":""}>
              ${x.refresh}<span>${$?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="live-subtabs" role="tablist" aria-label="Live traffic sections">
          <button
            type="button"
            role="tab"
            aria-selected="${O==="live"?"true":"false"}"
            data-live-subtab="live"
            class="subtab-pill ${O==="live"?"is-active":""}"
          >Live Now (${q(u.totalOnline)})</button>
          <button
            type="button"
            role="tab"
            aria-selected="${O==="stats"?"true":"false"}"
            data-live-subtab="stats"
            class="subtab-pill ${O==="stats"?"is-active":""}"
          >Traffic &amp; Returning</button>
          <button
            type="button"
            role="tab"
            aria-selected="${O==="profiles"?"true":"false"}"
            data-live-subtab="profiles"
            class="subtab-pill ${O==="profiles"?"is-active":""}"
          >Last Seen</button>
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${O==="stats"?MI(n):O==="profiles"?gI(n):DI(n,u)}
        </div>
      </div>
    `}function t2(I,n){let{state:u,render:O}=n,i=null,h=async(z)=>{let V=z.target.closest("[data-page-action]");if(V&&!V.disabled){let k=V.getAttribute("data-page-action"),H=Math.max(1,Number(V.getAttribute("data-page"))||1);if(k==="live-now-page"){u.liveNowPage=H,n.markPanelChange?.("live-now-list"),O();return}if(k==="live-frequent-page"){u.liveFrequentPage=H,n.markPanelChange?.("live-freq-list"),O();return}if(k==="live-profiles-page"){u.visitorProfilePage=H,n.markPanelChange?.("live-profiles-list"),O();return}}let A=z.target.closest("[data-open-profile]");if(A){let k=A.getAttribute("data-open-profile");if(k)LI(k);return}let W=z.target.closest("[data-live-subtab]");if(W){let k=W.getAttribute("data-live-subtab"),H=k==="stats"?"stats":k==="profiles"?"profiles":"live";if(u.liveSubTab!==H){if(u.liveSubTab=H,n.pushHistoryState?.(),O(),H==="stats")await P0(n);else if(H==="profiles")await X0(n);else await j0(n);if(u.authenticated&&u.activeTab==="live")O()}return}let y=z.target.closest("[data-stats-range]");if(y){let k=y.getAttribute("data-stats-range")||"24h";if(u.visitorStatsRange!==k||!u.visitorStats){if(u.visitorStatsRange=k,u.liveFrequentPage=1,O(),await P0(n,k),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-stats-body"),O()}return}let j=z.target.closest("[data-profile-filter]");if(j){let k=j.getAttribute("data-profile-filter")||"all";if(u.visitorProfileFilter!==k){if(u.visitorProfileFilter=k,u.visitorProfilePage=1,O(),await X0(n),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-profiles-list"),O()}return}let G=z.target.closest("[data-live-filter]");if(G){u.liveFilter=G.getAttribute("data-live-filter")||"ALL",u.liveNowPage=1,n.markPanelChange?.("live-now-list"),O();return}let X=z.target.closest("[data-live-refresh]");if(X){u.liveRefreshMs=Number(X.getAttribute("data-live-refresh"))||0,O();return}if(z.target.closest("#btn-live-refresh-now")){if(u.liveSubTab==="stats"){if(await Promise.all([P0(n),j0(n)]),O(),u.visitorStatsError)K(u.visitorStatsError,"error")}else if(u.liveSubTab==="profiles"){if(await Promise.all([X0(n),j0(n)]),O(),u.visitorProfilesError)K(u.visitorProfilesError,"error")}else if(await j0(n),O(),u.presenceError)K(u.presenceError,"error")}},$=(z)=>{if(z.target&&z.target.id==="last-seen-search"){if(u.visitorProfileSearch=z.target.value||"",u.visitorProfilePage=1,i)clearTimeout(i);i=setTimeout(async()=>{if(await X0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="profiles"){O();let V=document.getElementById("last-seen-search");if(V)V.focus(),V.setSelectionRange(V.value.length,V.value.length)}},320)}};I.addEventListener("click",h),I.addEventListener("input",$);let N=null,Y=u.liveRefreshMs??5000;if(Y>0&&u.liveSubTab==="live")N=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live"||u.liveSubTab!=="live")return;if(await j0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="live")O()},Y);return()=>{if(I.removeEventListener("click",h),I.removeEventListener("input",$),i)clearTimeout(i);if(N)clearInterval(N)}}function e2(I=[]){let n=Array.isArray(I)?I:[],u=n.length;if(u===0)return{total:0,successCount:0,failedOrRefunded:0,successRate:0,refundFailRate:0,giftedCount:0,giftedRate:0,repeatRate:0,topProducts:[],allProducts:[],topBuyers:[],allOrderBuyers:[],avgDailyTokens:0};let O=0,i=0,h=0,$=0,N=0,z=Date.now()-2592000000,V=new Map,A=new Map;for(let E of n){let _=String(E?.status||"").toUpperCase(),C=_==="SUCCESS",Q=["FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(_),U=["CANCELLED","EXPIRED","REFUNDED"].includes(_);if(C)O+=1;if(Q)h+=1;if(C||Q)i+=1;let S=String(E?.gamertag||"").trim(),w=String(E?.buyerGamertag||"").trim(),r=Boolean(w&&S&&w.toLowerCase()!==S.toLowerCase());if(r&&!U)$+=1;let I0=new Date(E?.createdAt||0).getTime()||0,z0=Number(E?.totalNominal)||0,E0=Number(E?.tokenCost)||0;if(C&&I0>=z&&E0>0)N+=E0;if(!U&&z0>0){let i0=String(E?.itemName||"Unknown Item").trim(),s=V.get(i0)||{itemName:i0,qty:0,revenue:0,lastAt:E?.createdAt||null,orders:[]};if(s.qty+=1,s.revenue+=z0,s.orders.push(E),I0>(new Date(s.lastAt||0).getTime()||0))s.lastAt=E?.createdAt||s.lastAt;V.set(i0,s)}if(C){let i0=(w||S||String(E?.platformUserId||"Guest")).trim(),s=i0.toLowerCase(),u0=A.get(s)||{gamertag:i0,selfCount:0,giftCount:0,totalSpend:0,lastAt:E?.createdAt||null,recipients:new Set,orders:[]};if(r){if(u0.giftCount+=1,S)u0.recipients.add(S)}else u0.selfCount+=1;if(u0.totalSpend+=z0,u0.orders.push(E),I0>(new Date(u0.lastAt||0).getTime()||0))u0.lastAt=E?.createdAt||u0.lastAt;A.set(s,u0)}}let W=Array.from(V.values()).reduce((E,_)=>E+_.revenue,0),y=Array.from(V.values()).sort((E,_)=>_.revenue-E.revenue||_.qty-E.qty).map((E)=>({...E,avgPrice:E.qty>0?Math.round(E.revenue/E.qty):0,share:W>0?Math.max(4,Math.round(E.revenue/W*100)):0,orders:[...E.orders].sort((_,C)=>(new Date(C.createdAt||0).getTime()||0)-(new Date(_.createdAt||0).getTime()||0))})),j=y.slice(0,5),G=Array.from(A.values()).map((E)=>({...E,recipients:Array.from(E.recipients),orders:[...E.orders].sort((_,C)=>(new Date(C.createdAt||0).getTime()||0)-(new Date(_.createdAt||0).getTime()||0))})).sort((E,_)=>_.totalSpend-E.totalSpend||_.selfCount+_.giftCount-(E.selfCount+E.giftCount)),X=G.filter((E)=>E.selfCount+E.giftCount>=2).length,k=G.slice(0,5),H=n.filter((E)=>!["CANCELLED","EXPIRED","REFUNDED"].includes(String(E?.status||"").toUpperCase())).length;return{total:u,successCount:O,failedOrRefunded:h,successRate:i>0?Math.round(O/i*1000)/10:0,refundFailRate:i>0?Math.round(h/i*1000)/10:0,giftedCount:$,giftedRate:H>0?Math.round($/H*1000)/10:0,repeatRate:G.length>0?Math.round(X/G.length*1000)/10:0,topProducts:j,allProducts:y,topBuyers:k,allOrderBuyers:G,avgDailyTokens:N/30}}function wI(I,n,u){let O=I?.windows||{},i={day:{key:"24h",label:"24H Unique",val:Number(I?.todayWibUnique??O["24h"])||0},week:{key:"7d",label:"7D Unique",val:Number(O["7d"])||0},month:{key:"30d",label:"30D Unique",val:Number(O["30d"])||0},year:{key:"1y",label:"1Y Unique",val:Number(O["1y"])||0},all:{key:"all",label:"All-Time Unique",val:Number(O.all)||0}},h=i[n]||i.all,$=h.val,N=$>0&&u>0?Math.min(100,Math.round(u/$*1000)/10):0;return{label:h.label,unique:$,cvr:N,returnRate:Number(I?.returnRatePercent)||0}}function n1(I,n=[]){let u=new Map;for(let i of n){let h=String(i.gamertag||"").trim().toLowerCase();if(!h)continue;u.set(h,{gamertag:i.gamertag,online:!1,selfCount:Number(i.selfCount)||0,giftCount:Number(i.giftCount)||0,totalSpend:Number(i.totalSpend)||0,visits:0,lastAt:i.lastAt||null,recipients:Array.isArray(i.recipients)?i.recipients:[],orders:Array.isArray(i.orders)?i.orders:[]})}let O=(I.visitorProfiles?.profiles||[]).filter((i)=>(i?.isKnown||i?.isPermanent)&&i?.gamertag);for(let i of O){let h=String(i.gamertag||"").trim().toLowerCase();if(!h)continue;let $=u.get(h),N=Number(i.selfOrderCount)||0,Y=Number(i.giftOrderCount??i.giftedOrderCount)||0,z=(Number(i.selfSpendIdr??i.selfTotalNominal)||0)+(Number(i.giftSpendIdr??i.giftedTotalNominal)||0),V=Array.isArray(i.giftedRecipients)?i.giftedRecipients:[];if($){$.online=Boolean(i.isOnline),$.visits=Math.max($.visits,Number(i.visitCount)||0),$.selfCount=Math.max($.selfCount,N),$.giftCount=Math.max($.giftCount,Y),$.totalSpend=Math.max($.totalSpend,z);let A=new Set([...$.recipients,...V]);if($.recipients=Array.from(A),i.lastSeenAt){let W=new Date(i.lastSeenAt).getTime()||0,y=new Date($.lastAt||0).getTime()||0;if(W>y)$.lastAt=i.lastSeenAt}}else u.set(h,{gamertag:i.gamertag,online:Boolean(i.isOnline),selfCount:N,giftCount:Y,totalSpend:z,visits:Number(i.visitCount)||0,lastAt:i.lastSeenAt||null,recipients:V,orders:[]})}return Array.from(u.values()).sort((i,h)=>h.totalSpend-i.totalSpend||h.selfCount+h.giftCount-(i.selfCount+i.giftCount)||h.visits-i.visits)}function PI(I,n,u){if(u)return"Brazil Era";return{day:"Today",week:"7 Days",month:"30 Days",year:"1 Year",all:"All Time"}[n]||String(I||"All Time").split("(")[0].trim()}function I1(I,n,{onBackToList:u=null}={}){if(!I)return;let O=1,i=()=>{let $=b(I.orders||[],O,10);return O=$.page,`
          <div id="home-product-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${u?'<button type="button" id="btn-prod-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Products</button>':""}
                  <span class="badge badge-accent mono">${I.share}% share</span>
                </div>
                <h3 style="margin:6px 0 0;font-size:17px;font-weight:900;word-break:break-word;">${f(I.itemName)}</h3>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Units Sold</div>
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${q(I.qty)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Revenue</div>
                <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${Z(I.revenue)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Avg Price</div>
                <div class="mono" style="font-size:15px;font-weight:900;margin-top:2px;">${Z(I.avgPrice)}</div>
              </div>
            </div>

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Orders (${q($.total)})</div>
              ${$.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No matching order rows loaded.</div>':$.items.map((N)=>`
                                  <button type="button" data-jump-order="${f(N.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono" style="font-size:12.5px;">${f(N.gamertag||"-")}</strong>
                                        ${O0(N.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${f(N.id)} &middot; ${f(B(N.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${Z(N.totalNominal)}</strong>
                                  </button>
                                `).join("")}
              ${c({page:$.page,totalPages:$.totalPages,total:$.total,pageSize:10,action:"prod-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},h=($,{animateList:N=!1}={})=>{if($.innerHTML=i(),N)$.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");$.querySelector("#btn-prod-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),$.querySelectorAll("[data-jump-order]").forEach((Y)=>{Y.addEventListener("click",()=>{let z=Y.getAttribute("data-jump-order");L({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:z})})}),$.querySelectorAll("[data-page-action='prod-detail-page']").forEach((Y)=>{Y.addEventListener("click",()=>{if(Y.disabled)return;O=Math.max(1,Number(Y.getAttribute("data-page"))||1),h($,{animateList:!0})})})};v(i(),h,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function Rn(I,n,{skipHistory:u=!1}={}){let O="",i="revenue",h=1,$=()=>{let Y=O.trim().toLowerCase(),z=(I||[]).filter((A)=>!Y||String(A.itemName||"").toLowerCase().includes(Y)).sort((A,W)=>i==="qty"?W.qty-A.qty||W.revenue-A.revenue:W.revenue-A.revenue||W.qty-A.qty),V=b(z,h,10);return h=V.page,`
          <div id="home-all-products" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Selling Products</h3>
                <div style="font-size:12px;color:var(--text-muted);">${q(I.length)} unique items &middot; Tap any item for order breakdown</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-products-search"
                type="search"
                class="field-input"
                value="${f(O)}"
                placeholder="Search item name..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-prod-sort="revenue" class="btn btn-sm btn-pill ${i==="revenue"?"btn-primary":"btn-secondary"}">Revenue</button>
                <button type="button" data-prod-sort="qty" class="btn btn-sm btn-pill ${i==="qty"?"btn-primary":"btn-secondary"}">Units</button>
              </div>
            </div>

            ${V.total===0?`<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No products match "${f(O)}".</div>`:`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${V.items.map((A,W)=>`
                                   <button type="button" data-pick-product="${f(A.itemName)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;">
                                       <div class="truncate" style="min-width:0;font-size:13px;">
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;">#${V.startIdx+W+1}</span>
                                         <strong style="margin-left:4px;">${f(A.itemName)}</strong>
                                       </div>
                                       <span class="mono" style="font-weight:800;font-size:13px;color:var(--accent-text);flex-shrink:0;">${Z(A.revenue)}</span>
                                     </div>
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:11.5px;color:var(--text-muted);">
                                       <span class="mono">${q(A.qty)} sold &middot; Avg ${Z(A.avgPrice)}</span>
                                       <span class="mono">${A.share}% share &rarr;</span>
                                     </div>
                                     <div style="width:100%;height:5px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${A.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${c({page:V.page,totalPages:V.totalPages,total:V.total,pageSize:10,action:"all-products-page",label:"products",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},N=(Y,z=!1,V=null,A=!1)=>{if(Y.innerHTML=$(),A&&!z)Y.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let W=Y.querySelector("#modal-products-search");if(z&&W){if(W.focus(),V!==null)W.setSelectionRange(V,V)}W?.addEventListener("input",(y)=>{O=y.target.value||"",h=1,N(Y,!0,y.target.selectionStart,!1)}),Y.querySelectorAll("[data-prod-sort]").forEach((y)=>{y.addEventListener("click",()=>{i=y.getAttribute("data-prod-sort")||"revenue",h=1,N(Y,!1,null,!0)})}),Y.querySelectorAll("[data-pick-product]").forEach((y)=>{y.addEventListener("click",()=>{let j=y.getAttribute("data-pick-product"),G=(I||[]).find((X)=>X.itemName===j);if(G)I1(G,n,{onBackToList:(X)=>Rn(I,n,X)})})}),Y.querySelectorAll("[data-page-action='all-products-page']").forEach((y)=>{y.addEventListener("click",()=>{if(y.disabled)return;h=Math.max(1,Number(y.getAttribute("data-page"))||1),N(Y,!1,null,!0)})})};v($(),N,{skipHistory:u})}function u1(I,n,{onBackToList:u=null}={}){if(!I)return;let O=1,i=(Number(I.selfCount)||0)+(Number(I.giftCount)||0),h=I.orders&&I.orders.length>0?I.orders:(n.state.orders||[]).filter((Y)=>{let z=String(I.gamertag||"").toLowerCase();return String(Y?.buyerGamertag||"").toLowerCase()===z||String(Y?.gamertag||"").toLowerCase()===z}),$=()=>{let Y=b(h,O,10);return O=Y.page,`
          <div id="home-buyer-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${u?'<button type="button" id="btn-buyer-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Buyers</button>':""}
                  ${I.online?'<span class="badge badge-success">ONLINE NOW</span>':""}
                  ${I.visits>0?`<span class="badge badge-neutral mono">${q(I.visits)} visits</span>`:""}
                </div>
                <h3 class="mono" style="margin:6px 0 0;font-size:18px;font-weight:900;word-break:break-word;">${f(I.gamertag)}</h3>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                  Last activity: ${f(W0(I.lastAt))}${I.lastAt?` (${f(B(I.lastAt))})`:""}
                </div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Total Spend</div>
                <div class="mono" style="font-size:14.5px;font-weight:900;color:var(--accent-text);margin-top:2px;">${Z(I.totalSpend)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Self Orders</div>
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${q(I.selfCount)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Gifted Others</div>
                <div class="mono" style="font-size:16px;font-weight:900;color:var(--purple);margin-top:2px;">${q(I.giftCount)}x</div>
              </div>
            </div>

            ${I.recipients&&I.recipients.length>0?`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                         <span style="color:var(--text-muted);font-weight:700;">Gifted to:</span>
                         ${I.recipients.map((z)=>`<span class="badge badge-purple mono">${f(z)}</span>`).join("")}
                       </div>`:""}

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Order History (${q(Math.max(i,Y.total))})</div>
              ${Y.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No loaded order rows for this buyer yet.</div>':Y.items.map((z)=>{let V=Boolean(z.buyerGamertag&&z.gamertag&&String(z.buyerGamertag).toLowerCase()!==String(z.gamertag).toLowerCase());return`
                                  <button type="button" data-jump-order="${f(z.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="truncate" style="font-size:13px;">${f(z.itemName)}</strong>
                                        ${V?`<span class="badge badge-purple">GIFT &rarr; ${f(z.gamertag)}</span>`:""}
                                        ${O0(z.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${f(z.id)} &middot; ${f(B(z.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${Z(z.totalNominal)}</strong>
                                  </button>
                                `}).join("")}
              ${c({page:Y.page,totalPages:Y.totalPages,total:Y.total,pageSize:10,action:"buyer-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},N=(Y,{animateList:z=!1}={})=>{if(Y.innerHTML=$(),z)Y.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");Y.querySelector("#btn-buyer-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),Y.querySelectorAll("[data-jump-order]").forEach((V)=>{V.addEventListener("click",()=>{let A=V.getAttribute("data-jump-order");L({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:A})})}),Y.querySelectorAll("[data-page-action='buyer-detail-page']").forEach((V)=>{V.addEventListener("click",()=>{if(V.disabled)return;O=Math.max(1,Number(V.getAttribute("data-page"))||1),N(Y,{animateList:!0})})})};v($(),N,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function cn(I,n,{skipHistory:u=!1}={}){let O="",i="ALL",h="spend",$=1,N=()=>{let z=O.trim().toLowerCase(),V=(I||[]).filter((W)=>{if(i==="REPEAT"&&W.selfCount+W.giftCount<2)return!1;if(i==="GIFTED"&&W.giftCount<=0)return!1;if(z&&!String(W.gamertag||"").toLowerCase().includes(z))return!1;return!0}).sort((W,y)=>h==="orders"?y.selfCount+y.giftCount-(W.selfCount+W.giftCount)||y.totalSpend-W.totalSpend:y.totalSpend-W.totalSpend||y.selfCount+y.giftCount-(W.selfCount+W.giftCount)),A=b(V,$,10);return $=A.page,`
          <div id="home-all-buyers" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Buyers &amp; LTV Directory</h3>
                <div style="font-size:12px;color:var(--text-muted);">${q(I.length)} total buyers &middot; Tap any buyer to view full history</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-buyers-search"
                type="search"
                class="field-input"
                value="${f(O)}"
                placeholder="Search buyer gamertag..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-buyer-sort="spend" class="btn btn-sm btn-pill ${h==="spend"?"btn-primary":"btn-secondary"}">Spend</button>
                <button type="button" data-buyer-sort="orders" class="btn btn-sm btn-pill ${h==="orders"?"btn-primary":"btn-secondary"}">Orders</button>
              </div>
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" data-buyer-filter="ALL" class="btn btn-sm btn-pill ${i==="ALL"?"btn-primary":"btn-secondary"}">All (${q(I.length)})</button>
              <button type="button" data-buyer-filter="REPEAT" class="btn btn-sm btn-pill ${i==="REPEAT"?"btn-primary":"btn-secondary"}">Repeat 2+ (${q(I.filter((W)=>W.selfCount+W.giftCount>=2).length)})</button>
              <button type="button" data-buyer-filter="GIFTED" class="btn btn-sm btn-pill ${i==="GIFTED"?"btn-primary":"btn-secondary"}">Gifted Others (${q(I.filter((W)=>W.giftCount>0).length)})</button>
            </div>

            ${A.total===0?'<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No buyers match this filter.</div>':`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${A.items.map((W,y)=>`
                                   <button type="button" data-pick-buyer="${f(W.gamertag)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <span class="mono" style="font-size:11px;color:var(--text-muted);">#${A.startIdx+y+1}</span>
                                         ${W.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${f(W.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${q(W.selfCount)}x &middot; Gifted ${q(W.giftCount)}x${W.visits>0?` &middot; ${q(W.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13px;color:var(--accent-text);">${Z(W.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${f(W0(W.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${c({page:A.page,totalPages:A.totalPages,total:A.total,pageSize:10,action:"all-buyers-page",label:"buyers",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},Y=(z,V=!1,A=null,W=!1)=>{if(z.innerHTML=N(),W&&!V)z.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let y=z.querySelector("#modal-buyers-search");if(V&&y){if(y.focus(),A!==null)y.setSelectionRange(A,A)}y?.addEventListener("input",(j)=>{O=j.target.value||"",$=1,Y(z,!0,j.target.selectionStart,!1)}),z.querySelectorAll("[data-buyer-filter]").forEach((j)=>{j.addEventListener("click",()=>{i=j.getAttribute("data-buyer-filter")||"ALL",$=1,Y(z,!1,null,!0)})}),z.querySelectorAll("[data-buyer-sort]").forEach((j)=>{j.addEventListener("click",()=>{h=j.getAttribute("data-buyer-sort")||"spend",$=1,Y(z,!1,null,!0)})}),z.querySelectorAll("[data-pick-buyer]").forEach((j)=>{j.addEventListener("click",()=>{let G=j.getAttribute("data-pick-buyer"),X=(I||[]).find((k)=>k.gamertag===G);if(X)u1(X,n,{onBackToList:(k)=>cn(I,n,k)})})}),z.querySelectorAll("[data-page-action='all-buyers-page']").forEach((j)=>{j.addEventListener("click",()=>{if(j.disabled)return;$=Math.max(1,Number(j.getAttribute("data-page"))||1),Y(z,!1,null,!0)})})};v(N(),Y,{skipHistory:u})}function O1(I){let{state:n}=I,u=J0(n),O=u?.performance||{label:"All Time",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0},i=a0(n.orders||[]),h=Number(u?.channels?.QRIS)||0,$=M0(u,n.accounts,n.ledgerEntries),N=e2(n.orders||[]),Y=Number(n.presence?.totalOnline)||0,z=(Number(n.presence?.byStage?.checkout)||0)+(Number(n.presence?.byStage?.qris)||0),V=wI(n.visitorStats,n.financeRange||"all",Number(O.salesCount)||0),A=N.avgDailyTokens>0&&$.totalTokens>0?Math.round($.totalTokens/N.avgDailyTokens):null,W=$.totalCostumeTokens>0?` + ${q($.totalCostumeTokens)} cos`:"",y=$.totalAllTokens<=0?"0 tok":A!==null?`~${A}d runway (${q($.totalTokens)} tok${W})`:`${q($.totalTokens)} tok${W} ready`,j=[...n.orders||[]].sort((_,C)=>(new Date(C.createdAt||0).getTime()||0)-(new Date(_.createdAt||0).getTime()||0)).slice(0,5),G=n1(n,N.allOrderBuyers),X=G.slice(0,5),k=(u?.categories||[]).filter((_)=>_.code==="HIVE"||_.code==="COIN"),H=n.hiveEventSale||null,E=PI(O.label,n.financeRange||"all",Boolean(n.brazilEraOnly));return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Executive Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Business Overview</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${f(O.label)} &middot; ${n.maintenance?.active?"Maintenance Mode":"Storefront Live"} &middot;
              <span class="mono" style="color:var(--accent-text);font-weight:700;">${q(Y)} online</span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
              ${x.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${x.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <!-- Operational Alerts Strip -->
        <div class="no-scrollbar" data-scroll-preserve="home-alerts" style="display:flex;align-items:center;gap:8px;overflow-x:auto;padding-bottom:2px;">
          ${i>0?`<button type="button" data-nav="orders" data-nav-order-filter="NEEDS_ACTION" class="badge badge-warning" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--warning);flex-shrink:0;"></span>
                       <span>${q(i)} Order(s) Need Action</span>
                     </button>`:`<button type="button" data-nav="orders" class="badge badge-success" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>
                       <span>All Orders Clear</span>
                     </button>`}
          ${h>0?`<button type="button" data-open-balance-sync="transfer" class="badge badge-accent mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       GoPay QRIS ${Z(h)} ready to settle
                     </button>`:`<button type="button" data-nav="finance" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Treasury: ${Z(u?.bankBalance||0)}
                     </button>`}
          <button type="button" data-nav-finance-subtab="wallets" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            Stock: ${f(y)}
          </button>
          <button type="button" data-nav="live" class="badge badge-info" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            <span class="${Y>0?"live-pulse-dot":""}" style="width:7px;height:7px;border-radius:99px;background:var(--info);flex-shrink:0;"></span>
            <span>${q(Y)} Live${z>0?` · ${z} Checkout`:""}</span>
          </button>
          ${H?.enabled?`<button type="button" data-nav-store-subtab="promos" class="badge badge-purple" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Event: ${f(H.eventName||"Hive Sale")} (-${Number(H.discountPercent)||0}%)
                     </button>`:""}
        </div>

        <!-- Core Business KPI Strip -->
        <div class="grid-4">
          <div class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Gross Revenue</span>
              <span class="badge badge-muted" style="font-size:10.5px;">${f(E)}</span>
            </div>
            <div class="mono kpi-val">${Z(O.grossRevenue)}</div>
            <div class="mono kpi-sub">AOV <strong style="color:var(--text-secondary);">${Z(O.aov)}</strong></div>
          </div>

          <button type="button" data-nav="finance" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Net Profit</span>
              <span class="badge ${O.netProfit>=0?"badge-success":"badge-danger"} mono" style="font-size:10.5px;">${O.marginPercent}%</span>
            </div>
            <div class="mono kpi-val" style="color:${O.netProfit>=0?"var(--success)":"var(--danger)"};">${Z(O.netProfit)}</div>
            <div class="mono kpi-sub">COGS ${Z(O.capitalCost)}</div>
          </button>

          <button type="button" data-nav="orders" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Completed Sales</span>
              <span class="badge badge-info mono" style="font-size:10.5px;">${N.successRate}% ok</span>
            </div>
            <div class="mono kpi-val">${q(O.salesCount)}</div>
            <div class="mono kpi-sub">Repeat ${N.repeatRate}% &middot; Gifted ${N.giftedRate}%</div>
          </button>

          <button type="button" data-nav="live" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${f(V.label)}</span>
              <span class="badge badge-purple mono" style="font-size:10.5px;">${V.cvr}% CVR</span>
            </div>
            <div class="mono kpi-val">${q(V.unique)}</div>
            <div class="mono kpi-sub">${V.returnRate}% returning &middot; ${q(Y)} live</div>
          </button>
        </div>

        <!-- Business Intelligence Row: Sales Performance + Top Products & Mix -->
        <div class="grid-split">
          <div style="display:flex;flex-direction:column;gap:14px;min-width:0;">
            ${M2(I)}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Selling Products</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap any item or view all (${q(N.allProducts.length)})</div>
              </div>
              <button type="button" id="btn-home-all-products" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${q(N.allProducts.length)}) &rarr;</button>
            </div>

            ${N.topProducts.length===0?'<div class="recessed" style="padding:16px;font-size:12.5px;color:var(--text-muted);text-align:center;">No completed orders yet to rank products.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${N.topProducts.map((_)=>`
                                   <button type="button" data-home-product="${f(_.itemName)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:12.5px;">
                                       <div class="truncate" style="min-width:0;">
                                         <strong>${f(_.itemName)}</strong>
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;"> &middot; ${q(_.qty)}x</span>
                                       </div>
                                       <span class="mono" style="font-weight:800;flex-shrink:0;">${Z(_.revenue)}</span>
                                     </div>
                                     <div style="width:100%;height:6px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${_.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}

            ${k.length>0?`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--border);">
                         ${k.map((_)=>`
                                   <div class="recessed" style="padding:10px 12px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11.5px;color:var(--text-muted);">
                                       <span class="truncate">${f(_.label)}</span>
                                       <strong class="mono">${_.revenueSharePercent}%</strong>
                                     </div>
                                     <div class="mono" style="font-size:14px;font-weight:800;margin-top:3px;">${Z(_.grossRevenue)}</div>
                                   </div>
                                 `).join("")}
                       </div>`:""}
          </div>
        </div>

        <!-- Operations & Customer Intelligence Row -->
        <div class="grid-split">
          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Recent Orders</h2>
                <div style="font-size:12px;color:var(--text-muted);">
                  Fulfillment <strong class="mono" style="color:var(--success);">${N.successRate}%</strong> &middot;
                  Refund/Fail <strong class="mono" style="color:var(--danger);">${N.refundFailRate}%</strong>
                </div>
              </div>
              <button type="button" data-nav="orders" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">Open Queue &rarr;</button>
            </div>

            ${j.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No orders loaded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${j.map((_)=>{let C=Boolean(_.buyerGamertag&&_.gamertag&&String(_.buyerGamertag).toLowerCase()!==String(_.gamertag).toLowerCase());return`
                                   <button type="button" data-nav-order-id="${f(_.id)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <strong class="truncate" style="font-size:13.5px;">${f(_.itemName)}</strong>
                                         ${C?'<span class="badge badge-purple" style="font-size:10px;padding:1px 7px;">GIFT</span>':""}
                                       </div>
                                       <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         ${f(_.gamertag)} &middot; ${f(_.id)} &middot; ${f(W0(_.createdAt))}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                                       <strong class="mono" style="font-size:13.5px;">${Z(_.totalNominal)}</strong>
                                       ${O0(_.status)}
                                     </div>
                                   </button>
                                 `}).join("")}
                       </div>`}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Repeat Buyers</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap a buyer or view all (${q(G.length)})</div>
              </div>
              <button type="button" id="btn-home-all-buyers" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${q(G.length)}) &rarr;</button>
            </div>

            ${X.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No buyer profiles recorded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${X.map((_)=>`
                                   <button type="button" data-home-buyer="${f(_.gamertag)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;">
                                         ${_.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${f(_.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${q(_.selfCount)}x &middot; Gifted ${q(_.giftCount)}x${_.visits>0?` &middot; ${q(_.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13.5px;color:var(--accent-text);">${Z(_.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${f(W0(_.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}
          </div>
        </div>
      </div>
    `}function i1(I,n){let u=I.querySelector("#home-view-root");if(!u)return()=>{};Sn(u,n);let O=()=>{let i=e2(n.state.orders||[]),h=n1(n.state,i.allOrderBuyers);return{orderStats:i,allBuyers:h}};return u.querySelector("#btn-home-all-products")?.addEventListener("click",()=>{let{orderStats:i}=O();Rn(i.allProducts,n)}),u.querySelectorAll("[data-home-product]").forEach((i)=>{i.addEventListener("click",()=>{let h=i.getAttribute("data-home-product"),{orderStats:$}=O(),N=$.allProducts.find((Y)=>Y.itemName===h);if(N)I1(N,n,{onBackToList:()=>Rn($.allProducts,n)})})}),u.querySelector("#btn-home-all-buyers")?.addEventListener("click",()=>{let{allBuyers:i}=O();cn(i,n)}),u.querySelectorAll("[data-home-buyer]").forEach((i)=>{i.addEventListener("click",()=>{let h=i.getAttribute("data-home-buyer"),{allBuyers:$}=O(),N=$.find((Y)=>Y.gamertag===h);if(N)u1(N,n,{onBackToList:()=>cn($,n)})})}),u.querySelectorAll("[data-open-quicklog]").forEach((i)=>{i.addEventListener("click",()=>{G0(n,i.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((i)=>{i.addEventListener("click",()=>{l0(n,i.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.allSettled([R0(n),j0(n),P0(n),X0(n)]),K("Business overview synced","success")}catch(i){K(i?.message||"Failed syncing business overview","error")}finally{n.state.financeLoading=!1,n.render()}}),()=>{}}var $1=5242880,BI=new Set(["image/jpeg","image/png","image/webp"]),mn="https://zwush.store",h1=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],SI=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function A1(I){return String(I||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function e0(I={},n=mn){let u=String(n||mn).trim().replace(/\/+$/,"")||mn,O=String(I?.targetMode||"ITEM").toUpperCase(),i=new URLSearchParams;if(O==="ITEM"){let N=String(I?.itemName||"").trim();if(N)i.set("item",N)}else if(O==="BANNER"){let N=String(I?.bannerId||"1").trim()||"1";i.set("banner",N)}else if(O==="CATEGORY"){let N=String(I?.category||"").trim(),Y=String(I?.searchQuery||"").trim(),z=String(I?.sort||"").trim();if(N&&N!=="all")i.set("category",N);if(Y)i.set("q",Y);if(z)i.set("sort",z)}let h=A1(I?.voucherCode);if(h)i.set("voucher",h);if(I?.openCheckout&&O==="ITEM")i.set("checkout","1");let $=i.toString();return $?`${u}/?${$}`:`${u}/`}function H1(I={}){let n=Array.isArray(I.catalogItems)?I.catalogItems:[],u=Array.isArray(I.banners)?I.banners:[],O=u.find((i)=>i?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:O?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function A0(I){let n=H1(I);if(!I.linkGen||typeof I.linkGen!=="object")I.linkGen=n;let u=I.linkGen;if(!u.itemName&&!u._itemEdited&&n.itemName)u.itemName=n.itemName;if(!u.bannerId&&n.bannerId)u.bannerId=n.bannerId;return u}async function f1(I,n="Copied to clipboard"){try{await navigator.clipboard.writeText(I),K(n,"success")}catch{K("Copy failed; select URL manually","warning")}}function vI(I){let n="=".repeat((4-I.length%4)%4),u=(I+n).replace(/-/g,"+").replace(/_/g,"/"),O=window.atob(u),i=new Uint8Array(O.length);for(let h=0;h<O.length;++h)i[h]=O.charCodeAt(h);return i}function z1(I){if(!I)return"";let n=new Uint8Array(I),u="";for(let O=0;O<n.byteLength;O++)u+=String.fromCharCode(n[O]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function dI(I){return new Promise((n,u)=>{let O=new FileReader;O.onload=()=>{let i=String(O.result||""),h=i.indexOf(","),$=h>=0?i.slice(h+1):i;n({imageBase64:$,imageMimetype:I.type,previewUrl:i})},O.onerror=()=>u(new Error("Failed reading image file")),O.readAsDataURL(I)})}async function sn(I,n={}){if(!I)throw new Error("No file selected");if(!BI.has(I.type))throw new Error("Image must be JPEG, PNG, or WebP");if(I.size>$1)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(n.maxDimension)||1280),O=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let i="";try{i=URL.createObjectURL(I);let h=await new Promise((Y,z)=>{let V=new Image;V.onload=()=>Y(V),V.onerror=()=>z(new Error("Image decode failed")),V.src=i}),$=h.naturalWidth||h.width||0,N=h.naturalHeight||h.height||0;if($>0&&N>0){let Y=Math.min(1,u/Math.max($,N)),z=Math.max(1,Math.round($*Y)),V=Math.max(1,Math.round(N*Y)),A=Y<1,W=document.createElement("canvas");W.width=z,W.height=V;let y=W.getContext("2d");if(y){y.imageSmoothingEnabled=!0,y.imageSmoothingQuality="high",y.drawImage(h,0,0,z,V);let j=W.toDataURL("image/webp",O);if(j.startsWith("data:image/webp;base64,")){let G=j.slice(23),X=Math.floor(G.length*3/4);if((A||X<I.size*0.95)&&X<=$1)return{imageBase64:G,imageMimetype:"image/webp",previewUrl:j}}}}}catch{}finally{if(i)URL.revokeObjectURL(i)}}return dI(I)}function pI(){if(typeof navigator==="undefined")return"Admin Browser";let I=navigator.userAgent||"";if(/Android/i.test(I))return"Android PWA";if(/iPhone|iPad/i.test(I))return"iOS Device";if(/Linux/i.test(I))return"Linux Desktop";if(/Windows/i.test(I))return"Windows Desktop";if(/Mac/i.test(I))return"Mac Desktop";return"Admin Browser"}async function RI(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let I=await navigator.serviceWorker.getRegistration();if(!I)return null;let n=await I.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function P(I){let[n,u,O,i,h,$,N,Y,z,V,A,W,y]=await Promise.allSettled([M("/api/accounts?includeArchived=true"),M("/api/admin/maintenance"),M("/api/vouchers/status"),M("/api/vouchers"),M("/api/banners/admin"),M("/api/catalog"),M("/api/admin/push/vapid-public-key"),M("/api/admin/push/subscriptions"),RI(),M("/api/admin/theme"),M("/api/admin/catalog/minecoins"),M("/api/admin/catalog/hive"),M("/api/admin/hive-sale")]),{state:j}=I;if(n.status==="fulfilled")j.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],j.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(u.status==="fulfilled")j.maintenance=u.value.maintenance||{active:!1,reason:null};if(O.status==="fulfilled")j.globalDiscount=Number(O.value.discountPercent)||0;if(i.status==="fulfilled")j.vouchers=Array.isArray(i.value.vouchers)?i.value.vouchers:[];if(h.status==="fulfilled")j.banners=Array.isArray(h.value.banners)?h.value.banners:[];if($.status==="fulfilled")j.catalogItems=Array.isArray($.value.items)?$.value.items:[];if(N.status==="fulfilled")j.vapid={publicKey:N.value.publicKey||"",configured:Boolean(N.value.configured)};if(Y.status==="fulfilled")j.pushSubscriptions=Array.isArray(Y.value.subscriptions)?Y.value.subscriptions:[];if(z.status==="fulfilled")j.localPushEndpoint=z.value;if(V.status==="fulfilled")j.storefrontTheme=V.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(A.status==="fulfilled")j.minecoinProducts=Array.isArray(A.value.products)?A.value.products:[],j.minecoinsError=null;else j.minecoinsError=A.reason?.message||"Failed loading Minecoins catalog";if(W.status==="fulfilled")j.adminHiveItems=Array.isArray(W.value.items)?W.value.items:[],j.adminHiveSummary=W.value.summary||null,j.adminHiveError=null;else j.adminHiveError=W.reason?.message||"Failed loading Hive catalog";if(y.status==="fulfilled"&&y.value?.hiveSale&&!j.hiveEventSaleDirty)j.hiveEventSale=y.value.hiveSale}function cI(I){let n=Boolean(I.showArchivedAccounts),u=I.accounts.filter((N)=>n?!0:N.status!=="RETIRED"&&N.status!=="BANNED"),O=b(u,I.accountsPage||1,10);I.accountsPage=O.page;let i=I.accountsSummary?.totalTokens??0,h=I.accountsSummary?.totalCostumeTokens??(I.accounts||[]).filter((N)=>N.status!=="RETIRED"&&N.status!=="BANNED").reduce((N,Y)=>N+(Number(Y.costumeTokens)||0),0),$=I.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${q(i)} tok</strong>
              ${h>0?`&middot; <strong class="mono" style="color:var(--accent-text);">${q(h)} costume tok</strong>`:""}
              &middot; ${$} archived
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
          ${R({id:"switch-show-archived",checked:n,label:"Show Archived Accounts"})}
        </div>

        ${O.total===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div data-anim-panel="accounts-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${O.items.map((N)=>{let Y=N.status==="RETIRED"||N.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${Y?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${f(N.gamertag)}</strong>
                                      ${O0(N.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${f(W0(N.lastSyncedAt))}
                                    </div>
                                    ${N.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${f(N.statusNote)}</div>`:""}
                                  </div>
                                  <div style="text-align:right;flex-shrink:0;">
                                    <strong class="mono" style="font-size:16px;color:var(--accent-text);">${q(N.tokenBalance)} tok</strong>
                                    ${N.costumeTokens>0?`<div class="mono" style="font-size:12px;font-weight:700;color:var(--accent-text);margin-top:2px;">+${q(N.costumeTokens)} costume tok</div>`:""}
                                  </div>
                                </div>
                                ${!Y?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${f(N.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${f(N.id)}" class="btn btn-sm btn-secondary">${N.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${f(N.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${f(N.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${f(B(N.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                     </div>
                     ${c({page:O.page,totalPages:O.totalPages,total:O.total,pageSize:10,action:"accounts-page",label:"accounts",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function mI(I){let n=I.maintenance||{active:!1,reason:null},O=[0,5,10,15,20,25,30].map((i)=>({value:String(i),label:`${i}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${n.active?`Active (${f(n.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${R({id:"switch-maintenance",checked:Boolean(n.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${f(n.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${n.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${f(B(n.nextScheduledSyncAt))} (${f(n.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(I.globalDiscount)||0}%</strong>
          </div>
          ${m({options:O,value:String(I.globalDiscount||0),action:"set-discount"})}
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
    `}function bI(I){let n=b(I.vouchers||[],I.vouchersPage||1,10);return I.vouchersPage=n.page,`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${n.total} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${n.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div data-anim-panel="vouchers-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.items.map((u)=>{let O=u.discountType==="PERCENT"?`${u.discountValue}%`:Z(u.discountValue),i=u.maxUses?`${u.usedCount}/${u.maxUses}`:`${u.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${f(u.code)}</strong>
                                      <span class="badge badge-accent mono">${f(O)}</span>
                                      <span class="badge ${u.active?"badge-success":"badge-muted"}">${u.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${f(i)}
                                      ${u.expiresAt?` &middot; Expires ${f(B(u.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${R({checked:Boolean(u.active),label:`Toggle voucher ${u.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${f(u.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${f(e0({targetMode:"VOUCHER_ONLY",voucherCode:u.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${f(u.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${f(u.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                     </div>
                     ${c({page:n.page,totalPages:n.totalPages,total:n.total,pageSize:10,action:"vouchers-page",label:"vouchers",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function sI(I){return`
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
                                  ${n.resolvedImageUrl?`<img src="${f(n.resolvedImageUrl)}" alt="${f(n.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${f(n.title)}</strong>
                                      ${n.badge?`<span class="badge badge-accent">${f(n.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${f(n.actionType)}${n.actionValue?`: ${f(n.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${R({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${f(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${f(e0({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${f(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${f(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function lI(I){let n=A0(I),u=h1.some((k)=>k.value===n.targetMode)?n.targetMode:"ITEM",O=Array.isArray(I.catalogItems)?I.catalogItems:[],i=Array.isArray(I.banners)?I.banners:[],h=Array.isArray(I.vouchers)?I.vouchers:[],$=String(n.itemSearch||"").trim().toLowerCase(),N=$?O.filter((k)=>String(k?.name||"").toLowerCase().includes($)):O,Y=N.length>0?N.slice(0,60).map((k)=>({value:k.name,label:`${k.name} (${k.tokenCost} tok)`})):[{value:"",label:O.length===0?"Catalog not loaded yet":"No matching catalog items"}],z=[{value:"1",label:"First Active Banner (1)"},...i.map((k)=>({value:k.id,label:`#${k.sortOrder} · ${k.title}${k.enabled?"":" (DISABLED)"}`}))],V=new Set;for(let k of O){let H=String(k?.categoryId||k?.category||"").trim().toLowerCase();if(H)V.add(H)}let A=[{value:"",label:"All Categories"},...Array.from(V).sort().map((k)=>({value:k,label:k.charAt(0).toUpperCase()+k.slice(1)}))],W=[...h].sort((k,H)=>Number(Boolean(H?.active))-Number(Boolean(k?.active))),y=[{value:"",label:"No voucher"},...W.map((k)=>{let H=k.discountType==="PERCENT"?`${k.discountValue}%`:Z(k.discountValue);return{value:k.code,label:`${k.code} (${H})${k.active?"":" · INACTIVE"}`}})],j=A1(n.voucherCode);if(j&&!y.some((k)=>k.value===j))y.push({value:j,label:`${j} (Custom)`});let G=e0(n),X="";if(u==="ITEM")X=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${f(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${T({id:"lg-item-select",options:Y,value:n.itemName||Y[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${f(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")X=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${T({id:"lg-banner-select",options:z,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")X=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${T({id:"lg-category-select",options:A,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${f(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${T({id:"lg-sort-select",options:SI,value:n.sort||"",action:"lg-set-sort"})}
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

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-linkgen-mode">
          ${m({options:h1,value:u,action:"lg-mode"})}
        </div>

        ${X}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${T({id:"lg-voucher-select",options:y,value:j,action:"lg-set-voucher"})}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${f(n.voucherCode||"")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${u==="ITEM"?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${R({id:"lg-switch-checkout",checked:Boolean(n.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${f(G)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${f(G)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function oI(I){let n=L0(),u=I.vapid||{configured:!1,publicKey:""},O=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,i=Boolean(I.localPushEndpoint);return`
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
            ${R({id:"switch-store-theme",checked:n==="light",label:"Light Theme"})}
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
            ${R({id:"switch-push-device",checked:i,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!O||Boolean(I.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${I.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':I.pushSubscriptions.map((h)=>{let $=I.localPushEndpoint&&h.endpoint===I.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${f(h.deviceLabel)}</strong>
                                      ${$?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${f(h.lastUsedAt?W0(h.lastUsedAt):W0(h.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${f(h.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var rI=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function E1(I){let n=String(I||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function aI(I){let n=I.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(n.event||"default").toLowerCase(),O=n.fxEnabled!==!1;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${f(u.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${rI.map((i)=>{let h=u===i.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${f(i.value)}"
                  class="theme-option-card ${h?"is-selected":""}"
                  aria-pressed="${h?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${i.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${i.icon} ${f(i.label)}</strong>
                    ${h?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${f(i.desc)}</div>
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
          ${R({id:"switch-sf-theme-fx",checked:O,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function tI(I){let n=Array.isArray(I.minecoinProducts)?I.minecoinProducts:[],u=n.filter((O)=>O.active&&O.availabilityStatus==="AVAILABLE").length;return`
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
                     ${f(I.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:n.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.map((O)=>{let i=O.originalPrice>O.rupiahPrice&&O.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${O.resolvedImageUrl?`<img src="${f(O.resolvedImageUrl)}" alt="${f(O.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${f(O.name)}</strong>
                                        ${O.badge?`<span class="badge badge-accent">${f(O.badge)}</span>`:""}
                                        ${E1(O.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${O.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${q(O.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${Z(O.rupiahPrice)}</strong>
                                        ${i?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${Z(O.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${R({checked:Boolean(O.active&&O.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${O.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${f(O.id)}"`})}
                                    <button type="button" data-mc-edit="${f(O.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${f(O.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function eI(I){let n=Array.isArray(I.adminHiveItems)?I.adminHiveItems:[],u=I.adminHiveSummary||{total:n.length,active:n.filter((V)=>V.active&&V.availabilityStatus==="AVAILABLE").length,expired:n.filter((V)=>V.availabilityStatus==="EXPIRED").length,soldOut:n.filter((V)=>V.availabilityStatus==="SOLD_OUT").length,hidden:n.filter((V)=>V.availabilityStatus==="HIDDEN").length,customized:n.filter((V)=>V.hasCustomImage||V.customName||V.customCategory||V.customNote).length},O=I.hiveCatalogFilter||"ALL",i=String(I.hiveCatalogSearch||"").trim().toLowerCase(),h=Number(I.hiveCatalogLimit)||24,$=n.filter((V)=>{if(O==="AVAILABLE"&&!(V.active&&V.availabilityStatus==="AVAILABLE"))return!1;if(O==="EXPIRED"&&V.availabilityStatus!=="EXPIRED")return!1;if(O==="SOLD_OUT"&&V.availabilityStatus!=="SOLD_OUT")return!1;if(O==="HIDDEN"&&V.availabilityStatus!=="HIDDEN")return!1;if(O==="CUSTOMIZED"&&!(V.hasCustomImage||V.customName||V.customCategory||V.customNote))return!1;if(i){if(!`${V.name} ${V.displayName||""} ${V.category} ${V.effectiveCategory||""} ${V.customNote||""}`.toLowerCase().includes(i))return!1}return!0}),N=b($,I.hiveCatalogPage||1,10);I.hiveCatalogPage=N.page;let Y=N.items,z=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${$.length} matching</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input
            id="input-hive-catalog-search"
            type="search"
            class="field-input"
            value="${f(I.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-archive-status">
          ${m({options:z,value:O,action:"hive-cat-filter"})}
        </div>

        ${I.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${f(I.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:Y.length===0?`<div data-anim-panel="hive-archive-list" class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div data-anim-panel="hive-archive-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${Y.map((V)=>{let A=Boolean(V.hasCustomImage||V.customName||V.customCategory||V.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!V.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${V.resolvedImageUrl?`<img src="${f(V.resolvedImageUrl)}" alt="${f(V.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${f(V.displayName)}</strong>
                                      ${E1(V.availabilityStatus)}
                                      ${A?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${V.customName?`<span class="mono">Hive: ${f(V.name)}</span> &middot; `:""}
                                      <span>${f(V.effectiveCategory)}</span> &middot;
                                      <span class="mono">${q(V.tokenCost)} tok</span> &middot;
                                      <span class="mono">${Z(V.rupiahPrice)}</span>
                                      ${V.soldCount>0?` &middot; ${q(V.soldCount)} sold`:""}
                                    </div>
                                    ${V.deactivatedAt&&V.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${f(B(V.deactivatedAt))}</div>`:""}
                                    ${V.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${f(V.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${f(V.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                     </div>
                     ${c({page:N.page,totalPages:N.totalPages,total:N.total,pageSize:10,action:"hive-cat-page",label:"items",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function y1(I){let n=Math.max(0,Math.floor(Number(I)||0)),u=Math.floor(n/86400),O=Math.floor(n%86400/3600),i=Math.floor(n%3600/60);if(u>0)return`${u}d ${O}h`;if(O>0)return`${O}h ${i}m`;return`${i}m ${n%60}s`}function W1(I){let n=String(I.level||"info").toLowerCase(),u=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",O=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",i=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",h="";try{h=new Date(I.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{h=String(I.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${f(h)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${O};color:${i};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${f(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${f(I.message||"")}</span>
    </div>`}function nu(I){let n=Array.isArray(I.serverLogs)?I.serverLogs:[],u=I.serverLogsLevel||"all",O=(I.serverLogsQuery||"").trim().toLowerCase(),i=Boolean(I.serverLogsLive),h=I.serverLogsMeta||null,$=n.filter((Y)=>{if(u!=="all"&&String(Y.level||"info").toLowerCase()!==u)return!1;if(O&&!String(Y.message||"").toLowerCase().includes(O))return!1;return!0}),N=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${i?"badge-success":"badge-muted"}">${i?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${h?`Uptime ${f(y1(h.uptimeSec))} · RAM ${f(String(h.memoryMb??"-"))} MB · ${f(String(h.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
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
          <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-logs-level">
            ${m({options:N,value:u,action:"logs-level"})}
          </div>
          <input
            id="input-logs-search"
            type="search"
            class="field-input mono"
            value="${f(I.serverLogsQuery||"")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${I.serverLogsError?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${f(I.serverLogsError)}</div>`:""}

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${$.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${I.serverLogsLoading?"Loading server logs...":n.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:$.map(W1).join("")}
        </div>
      </div>
    `}function V1(I){if(!I)return{date:"",time:""};let n=new Date(I);if(!Number.isFinite(n.getTime()))return{date:"",time:""};let u=(O)=>String(O).padStart(2,"0");return{date:`${n.getUTCFullYear()}-${u(n.getUTCMonth()+1)}-${u(n.getUTCDate())}`,time:`${u(n.getUTCHours())}:${u(n.getUTCMinutes())}`}}function t0(I,n){let u=String(I||"").trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(u))return null;let O=/^\d{2}:\d{2}$/.test(String(n||"").trim())?String(n).trim():"23:59",[i,h,$]=u.split("-").map(Number),[N,Y]=O.split(":").map(Number),z=new Date(Date.UTC(i,h-1,$,N,Y,59,0));return Number.isFinite(z.getTime())?z.toISOString():null}function bn(I){let n=new Date;return new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+I,23,59,59,0)).toISOString()}function yn(I){if(!I)return"Tidak ada timer (manual)";let n=new Date(I);if(!Number.isFinite(n.getTime()))return"Format tanggal tidak valid";let u=new Intl.DateTimeFormat("en-GB",{timeZone:"UTC",day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(n),O=new Intl.DateTimeFormat("id-ID",{timeZone:"Asia/Jakarta",day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(n),i=n.getTime()<=Date.now();return`${u} UTC · ${O} WIB${i?" (Sudah lewat)":""}`}function Iu(I){let n=I.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,endsAt:null,itemNames:[],itemDisplayPrices:{},seasonalItems:[],updatedAt:null},u=Array.isArray(n.itemNames)?n.itemNames:[],O=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},i=new Set(u.map((H)=>String(H).toLowerCase())),h=Array.isArray(n.seasonalItems)?n.seasonalItems:[],$=new Set(h.map((H)=>String(H?.itemName||"").toLowerCase())),N=Array.isArray(I.adminHiveItems)&&I.adminHiveItems.length>0?I.adminHiveItems.filter((H)=>H.active):Array.isArray(I.catalogItems)?I.catalogItems:[],Y=new Map(N.map((H)=>[String(H.name||"").toLowerCase(),H])),z=String(I.hiveSaleSearch||"").trim().toLowerCase(),V=z?N.filter((H)=>String(H.name||"").toLowerCase().includes(z)):N,A=String(I.hiveSeasonalSearch||"").trim().toLowerCase(),W=A?N.filter((H)=>String(H.name||"").toLowerCase().includes(A)):N,y=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],j=[20,25,33,50],G=["Seasonal","Limited","Charity"],X=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0))),k=V1(n.endsAt);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Discount &amp; Seasonal Items</h3>
              <span class="badge ${n.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${n.enabled&&u.length>0?`SALE LIVE · -${X}% (${u.length} item)`:"SALE OFF"}
              </span>
              ${h.length>0?`<span class="badge badge-info">SEASONAL · ${h.length} item</span>`:""}
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Satu menu untuk atur Diskon Event (auto-off &amp; auto-sync saat habis) dan Item Seasonal/Limited (penghapusan ikut auto-sync).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${R({id:"switch-hive-sale-showcase",checked:n.showShowcase!==!1,label:"Etalase Promo"})}
            ${R({id:"switch-hive-sale-enabled",checked:Boolean(n.enabled),label:"Enable Hive Event Sale"})}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${f(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${y.map((H)=>`<button type="button" data-hive-sale-preset-name="${f(H)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${f(H)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${X}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${j.map((H)=>`<button type="button" data-hive-sale-preset-pct="${H}" class="btn btn-sm ${X===H?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${H}%</button>`).join("")}
            </div>
          </div>
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:12.5px;">⏱ Waktu Berakhir Diskon Event (Countdown &amp; Auto-Sync)</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" id="btn-hive-sale-end-utc2359" class="btn btn-sm btn-secondary" style="font-size:11px;">Set 23:59 UTC (Hive)</button>
              <button type="button" data-hive-sale-end-days="3" class="btn btn-sm btn-ghost" style="font-size:11px;">+3 Hari</button>
              <button type="button" data-hive-sale-end-days="7" class="btn btn-sm btn-ghost" style="font-size:11px;">+7 Hari</button>
              ${n.endsAt?'<button type="button" id="btn-hive-sale-end-clear" class="btn btn-sm btn-ghost" style="font-size:11px;color:var(--danger);">Hapus Timer</button>':""}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <input id="input-hive-sale-end-date" type="date" class="field-input mono" style="width:165px;font-size:12px;" value="${f(k.date)}" />
            <input id="input-hive-sale-end-time" type="time" class="field-input mono" style="width:115px;font-size:12px;" value="${f(k.time||(k.date?"23:59":""))}" />
            <span class="badge badge-muted mono" style="font-size:10.5px;">UTC</span>
            <span id="hive-sale-end-preview" class="mono" style="font-size:11.5px;color:var(--text-muted);">${f(yn(n.endsAt))}</span>
          </div>
          <div style="font-size:11px;color:var(--text-muted);">
            The Hive selalu memakai 23:59 UTC (06:59 WIB hari berikutnya). Saat habis, promo otomatis nonaktif &amp; katalog otomatis di-sync (+2 menit) agar harga token langsung kembali normal.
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
              value="${f(n.showcaseSubtitle||"")}"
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
            <strong style="font-size:12.5px;">Item Diskon Event &amp; Custom Harga Normal Display (${u.length} item)</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" id="btn-hive-sale-select-ranks" class="btn btn-sm btn-secondary" style="font-size:11px;">+ Semua Rank</button>
              <button type="button" id="btn-hive-sale-clear-items" class="btn btn-sm btn-ghost" style="font-size:11px;">Hapus Pilihan</button>
            </div>
          </div>

          ${u.length>0?`<div style="display:flex;flex-direction:column;gap:8px;">
                       ${u.map((H)=>{let E=Y.get(String(H).toLowerCase())||null,_=E?.tokenCost??null,C=Number(E?.originalPrice)||0,Q=Number(E?.rupiahPrice)||0,U=C>0&&X>0&&X<80?Math.round(C/(1-X/100)/1000)*1000:C,S=O[H]??O[Object.keys(O).find((w)=>w.toLowerCase()===H.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${f(H)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${_!==null?`Synced: ${_} tok · `:""}${Q>0?`Real Zwush: ${Z(Q)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${f(H)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${S!==""&&Number(S)>0?Number(S):""}"
                                         placeholder="${U>0?`Auto ${U}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${f(H)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item diskon event dipilih. Klik "+ Semua Rank" atau pilih dari daftar di bawah.</div>'}

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${f(I.hiveSaleSearch||"")}"
            placeholder="Cari item Hive untuk diskon event (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow-y:auto;padding-top:2px;">
            ${V.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':V.slice(0,60).map((H)=>{let E=i.has(String(H.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${f(H.name)}" class="btn btn-sm ${E?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${E?"✓ ":"+ "}${f(H.displayName||H.name)}</button>`}).join("")}
          </div>
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;border:1px solid rgba(56,189,248,0.22);">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <strong style="font-size:12.5px;">❄️ Seasonal / Limited Items (${h.length} item)</strong>
              <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                Tandai item terbatas (misal Bundle of Hope, December Daily Pass). Saat countdown habis, item tetap aman &amp; baru dihapus otomatis oleh auto-sync (+5m &amp; +1j) jika The Hive sudah menariknya.
              </div>
            </div>
            ${h.length>0?'<button type="button" id="btn-hive-seasonal-clear" class="btn btn-sm btn-ghost" style="font-size:11px;">Hapus Semua</button>':""}
          </div>

          ${h.length>0?`<div style="display:flex;flex-direction:column;gap:8px;">
                       ${h.map((H)=>{let E=V1(H.endsAt),_=Y.get(String(H.itemName||"").toLowerCase())||null;return`
                                 <div style="display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                                     <div style="min-width:150px;flex:1;">
                                       <div style="font-size:12.5px;font-weight:800;">❄️ ${f(H.itemName)}</div>
                                       <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                         ${_?`${_.tokenCost} tok · Aktif di katalog`:"Tidak aktif / belum di katalog"}
                                       </div>
                                     </div>
                                     <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                       <input
                                         type="text"
                                         maxlength="40"
                                         data-seasonal-label="${f(H.itemName)}"
                                         class="field-input"
                                         style="width:115px;padding:4px 8px;font-size:11.5px;"
                                         value="${f(H.label||"Seasonal")}"
                                         placeholder="Seasonal"
                                       />
                                       ${G.map((C)=>`<button type="button" data-seasonal-preset-label="${f(H.itemName)}" data-preset-val="${f(C)}" class="btn btn-sm ${H.label===C?"btn-primary":"btn-ghost"}" style="font-size:10.5px;padding:3px 7px;">${f(C)}</button>`).join("")}
                                       <button type="button" data-seasonal-toggle-item="${f(H.itemName)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                     </div>
                                   </div>
                                   <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                                     <input type="date" data-seasonal-end-date="${f(H.itemName)}" class="field-input mono" style="width:155px;padding:4px 8px;font-size:11.5px;" value="${f(E.date)}" />
                                     <input type="time" data-seasonal-end-time="${f(H.itemName)}" class="field-input mono" style="width:105px;padding:4px 8px;font-size:11.5px;" value="${f(E.time||(E.date?"23:59":""))}" />
                                     <span class="badge badge-muted mono" style="font-size:10px;">UTC</span>
                                     <button type="button" data-seasonal-utc2359="${f(H.itemName)}" class="btn btn-sm btn-secondary" style="font-size:10.5px;padding:3px 8px;">23:59 UTC</button>
                                     ${n.endsAt?`<button type="button" data-seasonal-copy-event-end="${f(H.itemName)}" class="btn btn-sm btn-ghost" style="font-size:10.5px;padding:3px 8px;">Ikut Event</button>`:""}
                                     ${H.endsAt?`<button type="button" data-seasonal-clear-end="${f(H.itemName)}" class="btn btn-sm btn-ghost" style="font-size:10.5px;padding:3px 7px;color:var(--danger);">× Timer</button>`:""}
                                   </div>
                                   <div class="mono" data-seasonal-preview="${f(H.itemName)}" style="font-size:11px;color:var(--text-muted);">
                                     ${f(yn(H.endsAt))}
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item seasonal ditandai. Cari item di bawah untuk menandai sebagai Seasonal / Limited.</div>'}

          <input
            id="input-hive-seasonal-search"
            type="search"
            class="field-input"
            value="${f(I.hiveSeasonalSearch||"")}"
            placeholder="Cari item seasonal (misal: Bundle of Hope, Daily Pass, Winterfest)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow-y:auto;padding-top:2px;">
            ${W.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':W.slice(0,60).map((H)=>{let E=$.has(String(H.name||"").toLowerCase());return`<button type="button" data-seasonal-toggle-item="${f(H.name)}" class="btn btn-sm ${E?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${E?"❄️ ":"+ "}${f(H.displayName||H.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Banner yang mengarah ke Etalase Promo atau item di atas otomatis menampilkan countdown di zwush.store.
          </span>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${I.hiveEventSaleDirty?`<span class="badge badge-warning" style="font-size:10.5px;">Belum disimpan</span>
                       <button type="button" id="btn-discard-hive-sale" class="btn btn-sm btn-ghost">Batal</button>`:""}
            <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Event &amp; Seasonal</button>
          </div>
        </div>
      </div>
    `}var uu=[{key:"catalog",label:"Catalog & Accounts"},{key:"promos",label:"Theme & Promos"},{key:"controls",label:"Store Controls"},{key:"system",label:"Logs & Security"}];function _1(I){let{state:n}=I,u=n.storeSubTab||"catalog",O=u==="promos"?`
              ${aI(n)}
              ${Iu(n)}
              <div class="grid-2">
                ${bI(n)}
                ${sI(n)}
              </div>
              ${lI(n)}
            `:u==="controls"?mI(n):u==="system"?`
              ${nu(n)}
              ${oI(n)}
            `:`
              ${cI(n)}
              ${tI(n)}
              ${eI(n)}
            `;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Store &amp; Settings</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Catalog, gift accounts, seasonal themes, promos, live Docker logs &amp; security</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${x.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="store-subtabs" role="tablist" aria-label="Store sections">
          ${uu.map((i)=>{let h=u===i.key;return`<button type="button" role="tab" aria-selected="${h?"true":"false"}" data-store-subtab="${i.key}" class="subtab-pill ${h?"is-active":""}">${f(i.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
          ${O}
        </div>
      </div>
    `}function Ou(I){v(`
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
        `,async(n)=>{let u=n.querySelector("#ms-login-status");try{let O=await F("/api/accounts/login",{});if(!n.isConnected)return;let i=O.fullUrl||O.verificationUri||"https://www.microsoft.com/link",h=typeof O.loginBrowserUrl==="string"&&O.loginBrowserUrl?O.loginBrowserUrl:"";u.innerHTML=`
                  ${h?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${f(h)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${f(O.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${f(i)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${h?"btn-secondary":"btn-primary"}">${h?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(h),K("Proxied login link copied","success")}catch{K("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(O.userCode||""),K("Device code copied","success")}catch{K("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await P(I),I.render(),L(),K("Accounts refreshed","success")})}catch(O){if(!n.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${f(O?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function N1(I,n){let u=Boolean(I),O=I?.discountType||"PERCENT",i=I?Boolean(I.active):!0,h=T0(I?.expiresAt),$=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?`Edit Voucher ${f(I.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${f(I?.code||"")}" ${u?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${m({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:O,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${O==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${f(I?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${I?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${f(h)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${R({id:"v-active-switch",checked:i,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;v($,(N)=>{let Y=N.querySelector("#v-val-label");t(N,"v-type",(z)=>{if(O=z,Y)Y.textContent=O==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),N.querySelector("#v-active-switch")?.addEventListener("click",(z)=>{i=!i,z.currentTarget.setAttribute("aria-checked",i?"true":"false")}),N.querySelector("#voucher-modal-form")?.addEventListener("submit",async(z)=>{z.preventDefault();let V=N.querySelector("#v-code").value.trim().toUpperCase(),A=Number(N.querySelector("#v-val").value),W=N.querySelector("#v-max").value.trim(),y=N.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(V)){K("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(O==="PERCENT"&&(A<1||A>90)){K("Percentage discount must be 1–90%","error");return}if(O==="FLAT"&&A<1000){K("Flat discount must be at least Rp 1.000","error");return}let j={discountType:O,discountValue:A,maxUses:W?Number(W):null,expiresAt:y?new Date(y).toISOString():null},G=N.querySelector("#v-submit");G.disabled=!0;try{if(u)await $0(`/api/vouchers/${encodeURIComponent(V)}`,{...j,active:i}),K(`Updated voucher ${V}`,"success");else await F("/api/vouchers",{code:V,...j}),K(`Created voucher ${V}`,"success");L(),await P(n),n.render()}catch(X){K(X?.message||"Failed saving voucher","error"),G.disabled=!1}})})}function k1(I,n){let u=Boolean(I),O=I?.actionType||"NONE",i=I?Boolean(I.enabled):!0,h=I?.imageUrl?"url":"upload",$=null,N=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],Y=(n.state.catalogItems||[]).map((V)=>({value:V.name,label:`${V.name} (${V.tokenCost} tok)`})),z=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${f(I?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${f(I?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${f(I?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${f(I?.ctaLabel||"")}" placeholder="Lihat Item Promo" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${I?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${T({id:"b-action-type",options:N,value:O,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${f(I?.actionValue||"")}" placeholder="${O==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${O==="EVENT_SALE"||O==="NONE"?"disabled":""} />
            ${Y.length>0?`<div id="b-item-picker-wrap" style="display:${O==="ITEM"?"block":"none"};margin-top:4px;">
                         ${T({id:"b-item-picker",options:Y,value:I?.actionValue||Y[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${m({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:h,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${h==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${h==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${f(I?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${R({id:"b-enabled-switch",checked:i,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;v(z,(V)=>{let A=V.querySelector("#b-item-picker-wrap"),W=V.querySelector("#b-action-val"),y=V.querySelector("#b-img-upload-box"),j=V.querySelector("#b-img-url-box"),G=e(V,(X,k)=>{if(X==="set-banner-act"){if(O=k,A)A.style.display=O==="ITEM"?"block":"none";if(W){let H=O==="NONE"||O==="EVENT_SALE";if(W.disabled=H,W.placeholder=O==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",H)W.value=""}}else if(X==="pick-banner-item"&&W)W.value=k});return t(V,"b-img-mode",(X)=>{if(h=X,y)y.style.display=h==="upload"?"block":"none";if(j)j.style.display=h==="url"?"block":"none"}),V.querySelector("#b-img-file")?.addEventListener("change",async(X)=>{let k=X.target.files?.[0];if(!k){$=null;return}try{$=await sn(k),K(`Image ready (${Math.round(k.size/1024)} KB)`,"info")}catch(H){$=null,X.target.value="",K(H?.message||"Invalid image","error")}}),V.querySelector("#b-enabled-switch")?.addEventListener("click",(X)=>{i=!i,X.currentTarget.setAttribute("aria-checked",i?"true":"false")}),V.querySelector("#banner-modal-form")?.addEventListener("submit",async(X)=>{X.preventDefault();let k={title:V.querySelector("#b-title").value.trim(),subtitle:V.querySelector("#b-subtitle").value.trim()||null,badge:V.querySelector("#b-badge").value.trim()||null,ctaLabel:V.querySelector("#b-cta").value.trim()||null,actionType:O,actionValue:O==="NONE"||O==="EVENT_SALE"?null:W.value.trim()||null,sortOrder:Number(V.querySelector("#b-sort").value)||0,enabled:i};if(h==="upload"){if($)k.imageBase64=$.imageBase64,k.imageMimetype=$.imageMimetype;else if(!u){K("Please upload a banner image or switch to HTTPS URL","error");return}}else{let E=V.querySelector("#b-img-url").value.trim();if(E)k.imageUrl=E;else if(!u){K("Please enter an https:// image URL","error");return}}let H=V.querySelector("#b-submit");H.disabled=!0;try{if(u)await $0(`/api/banners/${encodeURIComponent(I.id)}`,k),K("Banner updated","success");else await F("/api/banners",k),K("Banner created","success");L(),await P(n),n.render()}catch(E){K(E?.message||"Failed saving banner","error"),H.disabled=!1}}),G})}async function iu(I){let{state:n}=I;if(!("serviceWorker"in navigator)||!("PushManager"in window)){K("Web Push is not supported in this browser","error");return}n.pushBusy=!0,I.render();try{let u=await navigator.serviceWorker.ready,O=await u.pushManager.getSubscription();if(O){let i=O.endpoint;await O.unsubscribe();let h=n.pushSubscriptions.find(($)=>$.endpoint===i);if(h)await q0(`/api/admin/push/subscriptions/${encodeURIComponent(h.id)}`);n.localPushEndpoint=null,K("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){K("Notification permission denied by browser","warning");return}let h=n.vapid?.publicKey;if(!h){K("VAPID public key is not configured on backend","error");return}let $=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:vI(h)}),N=z1($.getKey("p256dh")),Y=z1($.getKey("auth"));await F("/api/admin/push/subscribe",{endpoint:$.endpoint,keys:{p256dh:N,auth:Y},deviceLabel:pI(),userAgent:navigator.userAgent}),n.localPushEndpoint=$.endpoint,K("Web Push enabled on this device","success")}await P(I)}catch(u){K(u?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,I.render()}}async function $u(I,n,u){let O=u.state.accounts.find((i)=>i.id===I);if(!O)return;if(n==="refresh"){try{await F(`/api/accounts/${encodeURIComponent(I)}/refresh`,{}),K(`Refreshed ${O.gamertag}`,"success"),await P(u),u.render()}catch(i){K(i?.message||`Failed refreshing ${O.gamertag}`,"error")}return}if(n==="toggle"){let i=O.status==="DISABLED"?"ACTIVE":"DISABLED";try{await $0(`/api/accounts/${encodeURIComponent(I)}`,{status:i}),K(`${O.gamertag} set to ${i}`,"success"),await P(u),u.render()}catch(h){K(h?.message||"Failed updating account status","error")}return}if(n==="retire"){o({title:`Archive ${O.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:i})=>{await F(`/api/accounts/${encodeURIComponent(I)}/retire`,i?{note:i}:{}),K(`${O.gamertag} archived (RETIRED)`,"info"),await P(u),u.render()}});return}if(n==="ban")o({title:`Ban ${O.gamertag} (BANNED)?`,message:`Marks ${O.gamertag} BANNED, zeros its token balance (${O.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:i})=>{await F(`/api/accounts/${encodeURIComponent(I)}/ban`,i?{note:i}:{}),K(`${O.gamertag} marked BANNED`,"info"),await P(u),u.render()}})}function J1(I,n){let u=I.querySelector("#store-view-root");if(!u)return()=>{};u.querySelectorAll("[data-store-subtab]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-store-subtab")||"catalog";if(H===(n.state.storeSubTab||"catalog"))return;n.state.storeSubTab=H,n.pushHistoryState?.(),n.render()})});let O=()=>{let k=A0(n.state),H=e0(k),E=u.querySelector("#lg-url-preview");if(E)E.textContent=H;let _=u.querySelector("#btn-lg-open");if(_)_.setAttribute("href",H)},i=e(u,(k,H)=>{let E=A0(n.state);if(k==="lg-set-item"){E.itemName=H||"",E._itemEdited=!0;let _=u.querySelector("#lg-item-input");if(_)_.value=E.itemName;O()}else if(k==="lg-set-banner")E.bannerId=H||"1",O();else if(k==="lg-set-category")E.category=H||"",O();else if(k==="lg-set-sort")E.sort=H||"",O();else if(k==="lg-set-voucher"){E.voucherCode=H||"";let _=u.querySelector("#lg-voucher-input");if(_)_.value=E.voucherCode;O()}});t(u,"lg-mode",(k)=>{let H=A0(n.state);H.targetMode=k||"ITEM",n.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(k)=>{let H=A0(n.state),E=k.target.selectionStart,_=k.target.selectionEnd;H.itemSearch=k.target.value,n.render();let C=I.querySelector("#lg-item-search");if(C){if(C.focus(),E!==null&&_!==null)C.setSelectionRange(E,_)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(k)=>{let H=A0(n.state);H.itemName=k.target.value,H._itemEdited=!0,O()}),u.querySelector("#lg-search-input")?.addEventListener("input",(k)=>{let H=A0(n.state);H.searchQuery=k.target.value,O()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(k)=>{let H=A0(n.state);H.voucherCode=k.target.value,O()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let k=A0(n.state);k.openCheckout=!k.openCheckout,n.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let k=e0(A0(n.state));f1(k,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=H1(n.state),n.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-copy-store-url");if(H)f1(H,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await P(n),n.render(),K("Store settings synced","success")}catch(k){K(k?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let k=await F("/api/accounts/refresh-all?includeArchived=true",{});K(`Refreshed ${k.refreshed??0} account(s)${k.failed?` (${k.failed} failed)`:""}`,"success"),await P(n)}catch(k){K(k?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{Ou(n)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),u.querySelectorAll("[data-acc-act]").forEach((k)=>{k.addEventListener("click",()=>{$u(k.getAttribute("data-acc-id"),k.getAttribute("data-acc-act"),n)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let k=!n.state.maintenance?.active,H=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let E=await F("/api/admin/maintenance",{active:k,reason:H});n.state.maintenance=E.maintenance,n.render(),K(`Maintenance mode ${k?"ON":"OFF"}`,k?"warning":"success")}catch(E){K(E?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let k=Boolean(n.state.maintenance?.active),H=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let E=await F("/api/admin/maintenance",{active:k,reason:H});n.state.maintenance=E.maintenance,n.render(),K("Maintenance reason saved","success")}catch(E){K(E?.message||"Failed saving reason","error")}});let h=async(k)=>{let H=Math.trunc(Number(k));if(!Number.isFinite(H)||H<0||H>90){K("Discount must be 0% to 90%","error");return}try{let E=await F("/api/vouchers/discount",{percent:H});n.state.globalDiscount=Number(E.discountPercent??H),n.render(),K(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(E){K(E?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((k)=>{k.addEventListener("click",()=>{h(k.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(k)=>{k.preventDefault();let H=u.querySelector("#input-custom-discount")?.value;h(H)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(k)=>{let H=k.currentTarget;H.disabled=!0;try{let E=await M("/api/catalog/sync");K(E.message||"Catalog sync started","success")}catch(E){K(E?.message||"Catalog sync failed","error")}finally{H.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(k)=>{let H=k.currentTarget;H.disabled=!0;try{await F("/api/catalog/sync-marketplace",{}),K("Marketplace images enriched","success"),await P(n),n.render()}catch(E){K(E?.message||"Marketplace sync failed","error")}finally{H.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>N1(null,n)),u.querySelectorAll("[data-voucher-edit]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-voucher-edit"),E=n.state.vouchers.find((_)=>_.code===H);if(E)N1(E,n)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((k)=>{k.addEventListener("click",async()=>{let H=k.getAttribute("data-voucher-code"),E=n.state.vouchers.find((_)=>_.code===H);if(!E)return;try{await $0(`/api/vouchers/${encodeURIComponent(H)}`,{active:!E.active}),K(`Voucher ${H} ${!E.active?"activated":"deactivated"}`,"success"),await P(n),n.render()}catch(_){K(_?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-voucher-del");o({title:`Delete Voucher ${H}?`,message:`Permanently deletes voucher ${H} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await q0(`/api/vouchers/${encodeURIComponent(H)}`),K(`Voucher ${H} deleted`,"info"),await P(n),n.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>k1(null,n)),u.querySelectorAll("[data-banner-edit]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-banner-edit"),E=n.state.banners.find((_)=>_.id===H);if(E)k1(E,n)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((k)=>{k.addEventListener("click",async()=>{let H=k.getAttribute("data-banner-id"),E=n.state.banners.find((_)=>_.id===H);if(!E)return;try{await $0(`/api/banners/${encodeURIComponent(H)}`,{enabled:!E.enabled}),K(`Banner "${E.title}" ${!E.enabled?"enabled":"disabled"}`,"success"),await P(n),n.render()}catch(_){K(_?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-banner-del"),E=n.state.banners.find((_)=>_.id===H);o({title:`Delete Banner "${E?.title||H}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await q0(`/api/banners/${encodeURIComponent(H)}`),K("Banner deleted","info"),await P(n),n.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{Cn(L0()==="light"?"dark":"light"),n.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(k)=>{k.preventDefault();let H=u.querySelector("#pin-current").value.trim(),E=u.querySelector("#pin-next").value.trim(),_=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(H)||!/^\d{4,8}$/.test(E)){K("PIN must be 4 to 8 digits","error");return}if(E!==_){K("New PIN and confirmation do not match","error");return}let C=u.querySelector("#btn-change-pin");C.disabled=!0;try{await F("/api/admin/auth/change-pin",{currentPin:H,newPin:E}),K("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(Q){K(Q?.message||"Failed changing PIN","error")}finally{C.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{iu(n)}),u.querySelectorAll("[data-push-del]").forEach((k)=>{k.addEventListener("click",async()=>{let H=k.getAttribute("data-push-del");try{await q0(`/api/admin/push/subscriptions/${encodeURIComponent(H)}`),K("Removed push subscription","info"),await P(n),n.render()}catch(E){K(E?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(k)=>{let H=k.currentTarget;H.disabled=!0;try{let E=await F("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});K(`Test push dispatched (${E.sent??0} sent, ${E.failed??0} failed)`,"success")}catch(E){K(E?.message||"Failed sending test push","error")}finally{H.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((k)=>{k.addEventListener("click",async()=>{let H=k.getAttribute("data-sf-theme-event")||"default",E=n.state.storefrontTheme?.fxEnabled!==!1;try{let _=await F("/api/admin/theme",{event:H,fxEnabled:E});n.state.storefrontTheme=_.theme||{event:H,fxEnabled:E},n.render(),K(`Storefront theme set to ${H.toUpperCase()}`,"success")}catch(_){K(_?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let k=n.state.storefrontTheme?.event||"default",H=n.state.storefrontTheme?.fxEnabled===!1;try{let E=await F("/api/admin/theme",{event:k,fxEnabled:H});n.state.storefrontTheme=E.theme||{event:k,fxEnabled:H},n.render(),K(`Storefront particle FX ${H?"enabled":"disabled"}`,"success")}catch(E){K(E?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>Y1(null,n)),u.querySelectorAll("[data-mc-edit]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-mc-edit"),E=(n.state.minecoinProducts||[]).find((_)=>_.id===H);if(E)Y1(E,n)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((k)=>{k.addEventListener("click",async()=>{let H=k.getAttribute("data-mc-id"),E=(n.state.minecoinProducts||[]).find((C)=>C.id===H);if(!E)return;let _=!(E.active&&E.availabilityStatus==="AVAILABLE");try{await $0(`/api/admin/catalog/minecoins/${encodeURIComponent(H)}`,{active:_,availabilityStatus:_?"AVAILABLE":"HIDDEN"}),K(`Minecoins "${E.name}" ${_?"published":"hidden"}`,"success"),await P(n),n.render()}catch(C){K(C?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-mc-del"),E=(n.state.minecoinProducts||[]).find((_)=>_.id===H);o({title:`Delete Minecoins "${E?.name||H}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await q0(`/api/admin/catalog/minecoins/${encodeURIComponent(H)}`),K("Minecoins product deleted","info"),await P(n),n.render()}})})}),t(u,"hive-cat-filter",(k)=>{n.state.hiveCatalogFilter=k||"ALL",n.state.hiveCatalogPage=1,n.markPanelChange?.("hive-archive-list"),n.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(k)=>{let H=k.target.selectionStart,E=k.target.selectionEnd;n.state.hiveCatalogSearch=k.target.value,n.state.hiveCatalogPage=1,n.render();let _=I.querySelector("#input-hive-catalog-search");if(_){if(_.focus(),H!==null&&E!==null)_.setSelectionRange(H,E)}}),_0(u,"hive-cat-page",(k)=>{n.state.hiveCatalogPage=k,n.markPanelChange?.("hive-archive-list"),n.render()}),_0(u,"vouchers-page",(k)=>{n.state.vouchersPage=k,n.markPanelChange?.("vouchers-list"),n.render()}),_0(u,"accounts-page",(k)=>{n.state.accountsPage=k,n.markPanelChange?.("accounts-list"),n.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-hive-item-edit"),E=(n.state.adminHiveItems||[]).find((_)=>_.id===H);if(E)hu(E,n)})});let $=null,N=!1,Y=!1,z=()=>{let k=u.querySelector("#server-logs-terminal"),H=u.querySelector("#logs-meta-line"),E=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],_=n.state.serverLogsLevel||"all",C=(n.state.serverLogsQuery||"").trim().toLowerCase(),Q=E.filter((U)=>{if(_!=="all"&&String(U.level||"info").toLowerCase()!==_)return!1;if(C&&!String(U.message||"").toLowerCase().includes(C))return!1;return!0});if(H&&n.state.serverLogsMeta){let U=n.state.serverLogsMeta;H.textContent=`Uptime ${y1(U.uptimeSec)} · RAM ${U.memoryMb??"-"} MB · ${U.totalBuffered??E.length} lines buffered (secrets redacted)`}if(k){let U=k.scrollHeight-k.scrollTop-k.clientHeight<48;if(k.innerHTML=Q.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${E.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:Q.map(W1).join(""),U)k.scrollTop=k.scrollHeight}},V=async({incremental:k=!1}={})=>{if(N||Y)return;Y=!0;try{let H=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],E=k&&H.length>0?H[H.length-1].id||0:0,_=new URLSearchParams({limit:"300"});if(E>0)_.set("after",String(E));let C=await M(`/api/admin/logs?${_.toString()}`);if(N)return;let Q=Array.isArray(C.logs)?C.logs:[];if(k&&E>0){if(Q.length>0){let U=[...H,...Q];n.state.serverLogs=U.length>600?U.slice(U.length-600):U}}else n.state.serverLogs=Q;n.state.serverLogsMeta={latestId:C.latestId||0,totalBuffered:C.totalBuffered??n.state.serverLogs.length,uptimeSec:C.uptimeSec??0,memoryMb:C.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,z()}catch(H){if(!N){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=H?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,$)clearInterval($),$=null;n.render()}}finally{Y=!1}};if(n.state.serverLogsLive)V({incremental:n.state.serverLogs.length>0}),$=setInterval(()=>{if(document.visibilityState==="visible")V({incremental:!0})},2500);t(u,"logs-level",(k)=>{n.state.serverLogsLevel=k||"all",n.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(k)=>{n.state.serverLogsQuery=k.target.value,z()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await V({incremental:!1}),!N)n.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let k=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(k.length===0){K("No logs to copy","info");return}let H=k.map((_)=>`[${_.timestamp}] [${String(_.level||"info").toUpperCase()}] ${_.message}`).join(`
`),E=await copyText(H);K(E?`Copied ${k.length} log line(s)`:"Clipboard blocked",E?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await F("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;K("Server log buffer cleared","info"),n.render()}catch(k){K(k?.message||"Failed clearing server logs","error")}});let A=(k,H)=>{let E=u.querySelectorAll(`[${k}]`);for(let _ of E)if(_.getAttribute(k)===H)return _;return null},W=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,endsAt:null,itemNames:[],itemDisplayPrices:{},seasonalItems:[],updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(n.state.hiveEventSale.endsAt===void 0)n.state.hiveEventSale.endsAt=null;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};if(!Array.isArray(n.state.hiveEventSale.seasonalItems))n.state.hiveEventSale.seasonalItems=[];return n.state.hiveEventSale},y=()=>{n.state.hiveEventSaleDirty=!0},j=(k=!1)=>{let H=W(),E=u.querySelector("#input-hive-sale-end-date"),_=u.querySelector("#input-hive-sale-end-time"),C=u.querySelector("#hive-sale-end-preview"),Q=String(E?.value||"").trim(),U=String(_?.value||"").trim();if(Q&&!U&&_)U="23:59",_.value=U;if(H.endsAt=t0(Q,U),k)y();if(C)C.textContent=yn(H.endsAt)};u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let k=W();k.enabled=!k.enabled,y(),n.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let k=W();k.showShowcase=k.showShowcase===!1,y(),n.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(k)=>{W().eventName=k.target.value,y()}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(k)=>{W().showcaseSubtitle=k.target.value,y()}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{W().showcaseSubtitle="",y(),n.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(k)=>{let H=Math.max(0,Math.min(80,Math.round(Number(k.target.value)||0)));W().discountPercent=H,y()});for(let k of["input","change"])u.querySelector("#input-hive-sale-end-date")?.addEventListener(k,()=>j(!0)),u.querySelector("#input-hive-sale-end-time")?.addEventListener(k,()=>j(!0));u.querySelector("#btn-hive-sale-end-utc2359")?.addEventListener("click",()=>{let k=W(),H=String(u.querySelector("#input-hive-sale-end-date")?.value||"").trim();if(H)k.endsAt=t0(H,"23:59");else k.endsAt=bn(1);y(),n.render()}),u.querySelectorAll("[data-hive-sale-end-days]").forEach((k)=>{k.addEventListener("click",()=>{let H=Number(k.getAttribute("data-hive-sale-end-days"))||7;W().endsAt=bn(H),y(),n.render()})}),u.querySelector("#btn-hive-sale-end-clear")?.addEventListener("click",()=>{W().endsAt=null,y(),n.render()}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((k)=>{k.addEventListener("click",()=>{W().eventName=k.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",y(),n.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((k)=>{k.addEventListener("click",()=>{W().discountPercent=Number(k.getAttribute("data-hive-sale-preset-pct"))||33,y(),n.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(k)=>{let H=k.target.selectionStart,E=k.target.selectionEnd;n.state.hiveSaleSearch=k.target.value,n.render();let _=I.querySelector("#input-hive-sale-search");if(_){if(_.focus(),H!==null&&E!==null)_.setSelectionRange(H,E)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((k)=>{k.addEventListener("input",(H)=>{let E=k.getAttribute("data-hive-sale-item-price")||"";if(!E)return;let _=W(),C=Math.round(Number(H.target.value)||0);if(C>=1000)_.itemDisplayPrices[E]=C;else delete _.itemDisplayPrices[E];y()})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let k=W(),E=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((Q)=>Q.active):n.state.catalogItems||[]).filter((Q)=>/\b(rank|upgrade)\b/i.test(String(Q.name||""))||String(Q.categoryId||"").toLowerCase()==="rank").map((Q)=>Q.name),_=new Set((k.itemNames||[]).map((Q)=>Q.toLowerCase())),C=[...k.itemNames||[]];for(let Q of E)if(!_.has(Q.toLowerCase()))C.push(Q),_.add(Q.toLowerCase());k.itemNames=C,y(),n.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let k=W();k.itemNames=[],k.itemDisplayPrices={},y(),n.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-hive-sale-toggle-item")||"";if(!H)return;let E=W(),_=Array.isArray(E.itemNames)?[...E.itemNames]:[],C=_.findIndex((Q)=>Q.toLowerCase()===H.toLowerCase());if(C>=0)_.splice(C,1),delete E.itemDisplayPrices[H];else _.push(H);E.itemNames=_,y(),n.render()})});let G=(k,H)=>(k.seasonalItems||[]).find((E)=>String(E?.itemName||"").toLowerCase()===String(H).toLowerCase()),X=(k,H=!1)=>{let E=W(),_=G(E,k);if(!_)return;let C=A("data-seasonal-end-date",k),Q=A("data-seasonal-end-time",k),U=A("data-seasonal-preview",k),S=String(C?.value||"").trim(),w=String(Q?.value||"").trim();if(S&&!w&&Q)w="23:59",Q.value=w;if(_.endsAt=t0(S,w),H)y();if(U)U.textContent=yn(_.endsAt)};return u.querySelector("#input-hive-seasonal-search")?.addEventListener("input",(k)=>{let H=k.target.selectionStart,E=k.target.selectionEnd;n.state.hiveSeasonalSearch=k.target.value,n.render();let _=I.querySelector("#input-hive-seasonal-search");if(_){if(_.focus(),H!==null&&E!==null)_.setSelectionRange(H,E)}}),u.querySelector("#btn-hive-seasonal-clear")?.addEventListener("click",()=>{W().seasonalItems=[],y(),n.render()}),u.querySelectorAll("[data-seasonal-toggle-item]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-seasonal-toggle-item")||"";if(!H)return;let E=W(),_=[...E.seasonalItems],C=_.findIndex((Q)=>String(Q?.itemName||"").toLowerCase()===H.toLowerCase());if(C>=0)_.splice(C,1);else _.push({itemName:H,label:"Seasonal",endsAt:E.endsAt||null});E.seasonalItems=_,y(),n.render()})}),u.querySelectorAll("[data-seasonal-label]").forEach((k)=>{k.addEventListener("input",(H)=>{let E=k.getAttribute("data-seasonal-label")||"",_=G(W(),E);if(_)_.label=H.target.value,y()})}),u.querySelectorAll("[data-seasonal-preset-label]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-seasonal-preset-label")||"",E=k.getAttribute("data-preset-val")||"Seasonal",_=G(W(),H);if(_)_.label=E,y(),n.render()})}),u.querySelectorAll("[data-seasonal-end-date]").forEach((k)=>{for(let H of["input","change"])k.addEventListener(H,()=>{X(k.getAttribute("data-seasonal-end-date")||"",!0)})}),u.querySelectorAll("[data-seasonal-end-time]").forEach((k)=>{for(let H of["input","change"])k.addEventListener(H,()=>{X(k.getAttribute("data-seasonal-end-time")||"",!0)})}),u.querySelectorAll("[data-seasonal-utc2359]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-seasonal-utc2359")||"",E=W(),_=G(E,H);if(!_)return;let C=String(A("data-seasonal-end-date",H)?.value||"").trim();_.endsAt=C?t0(C,"23:59"):bn(1),y(),n.render()})}),u.querySelectorAll("[data-seasonal-copy-event-end]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-seasonal-copy-event-end")||"",E=W(),_=G(E,H);if(_&&E.endsAt)_.endsAt=E.endsAt,y(),n.render()})}),u.querySelectorAll("[data-seasonal-clear-end]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-seasonal-clear-end")||"",E=G(W(),H);if(E)E.endsAt=null,y(),n.render()})}),u.querySelector("#btn-discard-hive-sale")?.addEventListener("click",async()=>{n.state.hiveEventSaleDirty=!1,await P(n),n.render(),K("Perubahan dibatalkan","info")}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(k)=>{let H=k.currentTarget,E=W();j(!1);let _=(u.querySelector("#input-hive-sale-name")?.value||E.eventName||"Hive Event Sale").trim(),C=String(u.querySelector("#input-hive-sale-subtitle")?.value??E.showcaseSubtitle??"").trim().slice(0,180),Q=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??E.discountPercent)||0))),U={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((w)=>{let r=w.getAttribute("data-hive-sale-item-price")||"",I0=Math.round(Number(w.value)||0);if(r&&I0>=1000)U[r]=I0});let S=(E.seasonalItems||[]).map((w)=>{let r=String(w?.itemName||"").trim();if(!r)return null;let I0=A("data-seasonal-label",r),z0=A("data-seasonal-end-date",r),E0=A("data-seasonal-end-time",r),i0=String(I0?.value??w.label??"Seasonal").trim().slice(0,40)||"Seasonal",s=z0?t0(z0.value,E0?.value||"23:59"):w.endsAt||null;return{itemName:r,label:i0,endsAt:s}}).filter(Boolean);H.disabled=!0;try{let w=await F("/api/admin/hive-sale",{enabled:Boolean(E.enabled),showShowcase:E.showShowcase!==!1,eventName:_||"Hive Event Sale",showcaseSubtitle:C,discountPercent:Q,endsAt:E.endsAt||null,itemNames:Array.isArray(E.itemNames)?E.itemNames:[],itemDisplayPrices:U,seasonalItems:S});n.state.hiveEventSaleDirty=!1,n.state.hiveEventSale=w.hiveSale||{...E,showShowcase:E.showShowcase!==!1,eventName:_,showcaseSubtitle:C,discountPercent:Q,endsAt:E.endsAt||null,itemDisplayPrices:U,seasonalItems:S},K(`Tersimpan · Sale ${n.state.hiveEventSale.enabled?`LIVE (-${Q}%)`:"OFF"} · ${S.length} seasonal item`,"success"),await P(n),n.render()}catch(w){K(w?.message||"Gagal menyimpan Event & Seasonal","error"),H.disabled=!1}}),()=>{if(N=!0,$)clearInterval($),$=null;i()}}function Y1(I,n){let u=Boolean(I),O=I?.availabilityStatus||"AVAILABLE",i=I?.imageUrl?"url":"upload",h=null,$=!1,N=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],Y=`
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${u?"Edit Minecoins Product":"Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${f(I?.name||"")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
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
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${f(I?.badge||"")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${I?.sortOrder??0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${T({id:"mc-status-select",options:N,value:O,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${f(I?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${m({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:i,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${i==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${i==="url"?"block":"none"};">
            <input id="mc-img-url" type="url" class="field-input" value="${f(I?.imageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${I?.resolvedImageUrl?`<img src="${f(I.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`:'<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>'}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${u?"Save Product":"Create Product"}</button>
        </div>
      </form>
    `;v(Y,(z)=>{let V=e(z,(A,W)=>{if(A==="mc-set-status")O=W||"AVAILABLE"});t(z,"mc-img-mode",(A)=>{i=A,z.querySelector("#mc-img-upload-box").style.display=A==="upload"?"flex":"none",z.querySelector("#mc-img-url-box").style.display=A==="url"?"block":"none"}),z.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{$=!0,h=null;let A=z.querySelector("#mc-img-url");if(A)A.value="";z.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),z.querySelector("#mc-img-file")?.addEventListener("change",async(A)=>{let W=A.target.files?.[0];if(!W)return;try{h=await sn(W),$=!1,z.querySelector("#mc-img-preview").innerHTML=`<img src="${h.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(y){h=null,K(y?.message||"Invalid image file","error")}}),z.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(A)=>{A.preventDefault();let W=z.querySelector("#mc-name").value.trim(),y=Math.trunc(Number(z.querySelector("#mc-amount").value)),j=Math.trunc(Number(z.querySelector("#mc-price").value)),G=Math.max(0,Math.trunc(Number(z.querySelector("#mc-orig").value)||0)),X=z.querySelector("#mc-badge").value.trim()||null,k=Math.max(0,Math.trunc(Number(z.querySelector("#mc-sort").value)||0)),H=z.querySelector("#mc-desc").value.trim()||null;if(!W||y<1||j<1000){K("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let E={name:W,minecoinAmount:y,originalPrice:G,rupiahPrice:j,badge:X,description:H,sortOrder:k,availabilityStatus:O,active:O==="AVAILABLE"};if($)E.clearImage=!0;else if(i==="upload"&&h)E.imageBase64=h.imageBase64,E.imageMimetype=h.imageMimetype;else if(i==="url"){let C=z.querySelector("#mc-img-url").value.trim();if(C)E.imageUrl=C}let _=z.querySelector("#mc-submit");_.disabled=!0;try{if(u)await $0(`/api/admin/catalog/minecoins/${encodeURIComponent(I.id)}`,E),K(`Updated Minecoins "${W}"`,"success");else await F("/api/admin/catalog/minecoins",E),K(`Created Minecoins "${W}"`,"success");V(),L(),await P(n),n.render()}catch(C){K(C?.message||"Failed saving Minecoins product","error"),_.disabled=!1}})})}function hu(I,n){let u=I.availabilityStatus||(I.active?"AVAILABLE":"EXPIRED"),O=I.customImageUrl?"url":"upload",i=null,h=!1,$=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],N=`
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${f(I.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${f(I.customName||"")}" placeholder="${f(I.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${f(I.customCategory||"")}" placeholder="${f(I.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${T({id:"hi-status-select",options:$,value:u,action:"hi-set-status"})}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${f(I.customNote||"")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${m({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:O,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${O==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${O==="url"?"block":"none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${f(I.customImageUrl||"")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${I.resolvedImageUrl?`<img src="${f(I.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`:'<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>'}
            ${I.hasCustomImage?'<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>':""}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;v(N,(Y)=>{let z=e(Y,(V,A)=>{if(V==="hi-set-status")u=A||"AVAILABLE"});t(Y,"hi-img-mode",(V)=>{O=V,Y.querySelector("#hi-img-upload-box").style.display=V==="upload"?"flex":"none",Y.querySelector("#hi-img-url-box").style.display=V==="url"?"block":"none"}),Y.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{h=!0,i=null;let V=Y.querySelector("#hi-img-url");if(V)V.value="";Y.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),Y.querySelector("#hi-img-file")?.addEventListener("change",async(V)=>{let A=V.target.files?.[0];if(!A)return;try{i=await sn(A),h=!1,Y.querySelector("#hi-img-preview").innerHTML=`<img src="${i.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(W){i=null,K(W?.message||"Invalid image file","error")}}),Y.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(V)=>{V.preventDefault();let A={customName:Y.querySelector("#hi-custom-name").value.trim()||null,customCategory:Y.querySelector("#hi-custom-cat").value.trim()||null,customNote:Y.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(h)A.clearCustomImage=!0;else if(O==="upload"&&i)A.imageBase64=i.imageBase64,A.imageMimetype=i.imageMimetype;else if(O==="url"){let y=Y.querySelector("#hi-img-url").value.trim();if(y)A.customImageUrl=y;else if(I.customImageUrl)A.customImageUrl=null}let W=Y.querySelector("#hi-submit");W.disabled=!0;try{await $0(`/api/admin/catalog/hive/${encodeURIComponent(I.id)}`,A),K(`Saved customization for "${I.name}"`,"success"),z(),L(),await P(n),n.render()}catch(y){K(y?.message||"Failed saving Hive item customization","error"),W.disabled=!1}})})}var fu=15000,zu=1e4,J={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",mobileMenuOpen:!1,financeSubTab:"pnl",storeSubTab:"catalog",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,visitorProfiles:null,visitorProfileFilter:"all",visitorProfileSearch:"",visitorProfilesLoading:!1,visitorProfilesError:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,endsAt:null,itemNames:[],itemDisplayPrices:{},seasonalItems:[],updatedAt:null},hiveEventSaleDirty:!1,hiveSaleSearch:"",hiveSeasonalSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:10,total:0,totalPages:1},txLoading:!1,opExpPage:1,ledgerEntries:[],ledgerPagination:{page:1,limit:10,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1,orderPage:1,liveNowPage:1,liveFrequentPage:1,visitorProfilePage:1,hiveCatalogPage:1,vouchersPage:1,accountsPage:1},C0=null,X1=0,nn=null;function jn(I){try{let n=new URL(I,window.location.origin),u=n.pathname.replace(/\/+$/,"")||"/",O=n.searchParams.get("id"),i="home",h=null;if(u.startsWith("/orders"))i="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))i="live";else if(u.startsWith("/finance"))i="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))i="finance",h="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))i="store";return{tab:i,orderId:O,financeSubTab:h}}catch{return{tab:"home",orderId:null,financeSubTab:null}}}var Xn=!1,Q0=0;function Vu(I){return I==="home"?"/":`/${I}`}function Nu(I=null){return{zwushVault:!0,tab:J.activeTab||"home",financeSubTab:J.financeSubTab||"pnl",liveSubTab:J.liveSubTab||"live",storeSubTab:J.storeSubTab||"catalog",orderFilter:J.orderFilter||"ALL",selectedOrderId:J.selectedOrderId||null,overlay:I}}function ku(I,n){if(!I||!n||!I.zwushVault||!n.zwushVault)return!1;return I.tab===n.tab&&I.financeSubTab===n.financeSubTab&&I.liveSubTab===n.liveSubTab&&I.storeSubTab===n.storeSubTab&&I.orderFilter===n.orderFilter&&I.selectedOrderId===n.selectedOrderId&&I.overlay===n.overlay}function In(I=null,{replace:n=!1}={}){if(typeof window==="undefined"||!window.history?.pushState)return;let u=Nu(I),O=Vu(u.tab),i=window.history.state;if(n||I===null&&i?.zwushVault&&i.overlay){if(I===null&&i?.overlay==="modal")Q0=0;window.history.replaceState(u,"",O);return}if(I==="modal"&&i?.zwushVault&&i.overlay==="menu"){Q0=1,window.history.replaceState(u,"",O);return}if(I===null&&ku(i,u))return;if(I==="modal")Q0+=1;window.history.pushState(u,"",O)}function m0(I){if(typeof window==="undefined"||!window.history?.back)return;let n=window.history.state;if(!n?.zwushVault||n.overlay!==I){if(I==="modal")Q0=0;return}if(I==="modal"){let u=Math.max(1,Q0);if(Q0=0,Xn=!0,u>1&&typeof window.history.go==="function")window.history.go(-u);else window.history.back();return}Xn=!0,window.history.back()}async function U0({quiet:I=!1}={}){if(!J.authenticated)return;if(nn)return nn;return nn=(async()=>{try{let n=[Y0(d)];if(J.activeTab==="live"||J.activeTab==="home")n.push(j0(d)),n.push(P0(d));if(J.activeTab==="home"&&!J.visitorProfiles)n.push(X0(d));if(J.activeTab==="live"&&J.liveSubTab==="profiles")n.push(X0(d));if(J.activeTab==="store"||J.activeTab==="home"||J.accounts.length===0)n.push(P(d));if(J.activeTab==="home"||J.activeTab==="finance")n.push(R0(d));if(J.activeTab==="finance")n.push(o0(d)),n.push(w0(d));else if(J.ledgerEntries.length===0)n.push(w0(d));await Promise.allSettled(n),X1=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,O=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),i=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open"),h=J.activeTab==="store"&&(J.storeSubTab||"catalog")==="promos"&&Boolean(J.hiveEventSaleDirty);if(J.authenticated&&!(I&&(O||i||h)))p()}catch(n){if(!I)K(n?.message||"Failed syncing data","error")}finally{nn=null}})(),nn}async function q1(){L();try{await F("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}J.authenticated=!1,J.pinDigits="",J.pinError="",p(),K("Vault locked","info")}function K1(){if(!J.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${x.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${f(J.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${f(J.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var Yu='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function Z1(I){let n=Math.max(4,Math.min(8,Number(I)||0));return Array.from({length:n},(u,O)=>{let i=O<I;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${i?"var(--accent)":"var(--border-strong)"};background:${i?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function G1(I){if(!I)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${f(I)}</div>`}function Au(){let I=J.pinDigits.length,n=I>=4&&I<=8&&!J.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${K1()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${zn(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${Z1(I)}
            </div>

            <div id="pin-error-slot" style="${J.pinError?"":"display:none;"}">${G1(J.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let O=J.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${O}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${O}>${Yu}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${O}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${J.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function B0(){if(typeof document==="undefined")return;let I=document.getElementById("pin-lock-view");if(!I){p();return}let n=J.pinDigits.length,u=n>=4&&n<=8&&!J.pinSubmitting,O=I.querySelector("#pin-dots");if(O)O.innerHTML=Z1(n);let i=I.querySelector("#pin-error-slot");if(i)i.style.display=J.pinError?"":"none",i.innerHTML=G1(J.pinError);I.querySelectorAll("[data-pin-key]").forEach(($)=>{$.disabled=Boolean(J.pinSubmitting)});let h=I.querySelector("#btn-pin-submit");if(h)h.disabled=!u,h.textContent=J.pinSubmitting?"Verifying...":"Unlock Vault"}function Hu(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${zn(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function j1(){if(J.pinSubmitting)return;if(!/^\d{4,8}$/.test(J.pinDigits)){J.pinError="PIN must be 4 to 8 digits",B0();return}J.pinSubmitting=!0,J.pinError="",B0();try{await F("/api/admin/auth/login",{pin:J.pinDigits},{skipAuthRedirect:!0}),J.authenticated=!0,J.pinDigits="",J.pinError="",J.pinSubmitting=!1,p(),await U0({quiet:!0}),p(),K("Zwush Vault unlocked","success")}catch(I){J.pinSubmitting=!1,J.pinDigits="",J.pinError=I?.message||"Invalid PIN",B0()}}function Eu(I){let n=Number(I)||0;if(Math.abs(n)>=1e6)return`${n<0?"-":""}Rp ${(Math.abs(n)/1e6).toFixed(2)}M`;if(Math.abs(n)>=1000)return`${n<0?"-":""}Rp ${Math.round(Math.abs(n)/1000)}k`;return Z(n)}var ln=new Map,Wn="",_n="",Jn="",on=!1,b0=null;function yu(I){if(!I)return;I.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(u)ln.set(u,n.scrollLeft||0)})}function Wu(I){if(!I)return;I.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(!u)return;let O=ln.get(u);if(typeof O==="number"&&O>0)n.scrollLeft=O;let i=n.querySelector('.is-active, [aria-selected="true"], [aria-pressed="true"]');if(i&&typeof n.getBoundingClientRect==="function"&&typeof i.getBoundingClientRect==="function"){let h=n.getBoundingClientRect(),$=i.getBoundingClientRect();if(h.width>0&&$.width>0){let N=$.left<h.left+8,Y=$.right>h.right-8;if(N||Y){let z=n.scrollLeft+($.left-h.left)-(h.width-$.width)/2;n.scrollLeft=Math.max(0,z),ln.set(u,n.scrollLeft)}}}})}function _u(I){let n=a0(J.orders),u=J.presence?.totalOnline||0,O=J.accountsSummary?.totalTokens??0,i=L0()==="light",$=J0(J)?.bankBalance||0,N=J.activeTab,Y=`${J.activeTab}:${J.financeSubTab}:${J.storeSubTab}:${J.liveSubTab}`,z=J.activeTab==="store",V=J.mobileMenuOpen||z?"menu":J.activeTab,A=Boolean(Wn&&Wn!==N),W=Boolean(!A&&_n&&_n!==Y),y=Boolean(Jn&&Jn!==V),j=Boolean(!on&&J.mobileMenuOpen);Wn=N,_n=Y,Jn=V,on=Boolean(J.mobileMenuOpen);let G=[{key:"home",label:"Home",icon:x.home},{key:"orders",label:"Orders",icon:x.orders,badge:n,badgeTone:"warning"},{key:"finance",label:"Finance",icon:x.finance},{key:"live",label:"Live",icon:x.live,badge:u,badgeTone:"success",pulse:u>0},{key:"store",label:"Store",icon:x.store}],X=[{key:"home",label:"Home",icon:x.home},{key:"orders",label:"Orders",icon:x.orders,badge:n},{key:"finance",label:"Finance",icon:x.finance},{key:"live",label:"Live",icon:x.live,pulse:u>0},{key:"menu",label:"Menu",icon:J.mobileMenuOpen?x.close:x.menu}],k=J.activeTab==="home"?O1(d):J.activeTab==="orders"?b2(d):J.activeTab==="live"?a2(d):J.activeTab==="finance"?g2(d):_1(d);if(I.innerHTML=`
      <div class="vault-shell-bg">
        ${K1()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${zn(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.15;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11px;color:var(--text-muted);">
                  ${q(O)} tok &middot; <span style="color:${J.maintenance?.active?"var(--danger)":"var(--accent-text)"};font-weight:700;">${J.maintenance?.active?"MAINTENANCE":"LIVE"}</span>
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Desktop navigation">
              ${G.map((H)=>{let E=J.activeTab===H.key;return`
                        <button type="button" data-nav="${H.key}" class="btn btn-sm btn-pill ${E?"btn-primary":"btn-ghost"}" style="gap:6px;">
                          ${H.icon}<span>${H.label}</span>
                          ${H.badge?`<span class="mono" style="padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:800;${E?"background:rgba(0,0,0,0.18);color:inherit;":H.badgeTone==="success"?"background:var(--success-soft);color:var(--success);":"background:var(--warning-soft);color:var(--warning);"}">${H.badge}</span>`:H.pulse?`<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:999px;background:${E?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div class="desktop-only" style="align-items:center;gap:6px;">
              <button type="button" data-global-quicklog class="btn btn-sm btn-pill" style="background:var(--accent-soft);color:var(--accent-text);">
                ${x.plus}<span>Log</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${i?x.moon:x.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;color:var(--danger);" title="Lock Vault" aria-label="Lock Vault">
                ${x.lock}
              </button>
            </div>

            <div class="mobile-only" style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="finance" class="badge badge-accent mono" style="padding:5px 10px;font-size:11.5px;">
                ${f(Eu($))}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main${A?" is-entering":""}">${k}</main>

        <div id="mobile-nav-root" class="mobile-only">
          ${J.mobileMenuOpen?`<div class="vault-mobile-menu${j?" is-opening":""}" role="menu" aria-label="More options">
                       <button type="button" data-nav="store" class="vault-mobile-menu-item ${z?"is-active":""}" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${x.store}<span>Store &amp; Settings</span></span>
                         <span class="mono" style="font-size:11px;color:var(--text-muted);">${q(O)} tok</span>
                       </button>
                       <button type="button" data-global-quicklog class="vault-mobile-menu-item" style="color:var(--accent-text);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${x.plus}<span>Quick Log Entry</span></span>
                         <span style="font-size:11px;color:var(--text-muted);">Cash / Stock</span>
                       </button>
                       <div style="height:1px;background:var(--border);margin:4px 6px;"></div>
                       <button type="button" id="btn-mobile-theme-toggle" class="vault-mobile-menu-item" style="color:var(--text-secondary);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${i?x.moon:x.sun}<span>${i?"Dark Mode":"Light Mode"}</span></span>
                       </button>
                       <button type="button" id="btn-mobile-lock-session" class="vault-mobile-menu-item" style="color:var(--danger);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${x.lock}<span>Lock Vault (PIN)</span></span>
                       </button>
                     </div>`:""}

          <nav class="vault-floating-dock" aria-label="Primary navigation">
            ${X.map((H)=>{let E=H.key==="menu",_=E?J.mobileMenuOpen||z:!J.mobileMenuOpen&&J.activeTab===H.key;return`
                      <button
                        type="button"
                        class="vault-dock-btn${_?" is-active":""}${_&&y?" is-popping":""}"
                        ${E?`data-dock-menu="1" aria-expanded="${J.mobileMenuOpen?"true":"false"}"`:`data-nav="${H.key}"`}
                      >
                        <span class="vault-dock-icon" style="position:relative;display:inline-flex;line-height:1;">
                          ${H.icon}
                          ${H.badge?`<span style="position:absolute;top:-5px;right:-10px;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:var(--warning);color:#111;font-size:9.5px;font-weight:900;display:flex;align-items:center;justify-content:center;">${H.badge}</span>`:""}
                          ${H.pulse?`<span class="live-pulse-dot" style="position:absolute;top:-2px;right:-6px;width:7px;height:7px;border-radius:999px;background:${_?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </span>
                        <span style="line-height:1;">${H.label}</span>
                      </button>
                    `}).join("")}
          </nav>
        </div>
      </div>
    `,Wu(I),W)I.querySelector('[data-anim-panel="subtab"]')?.classList.add("zw-panel-enter"),b0=null;else if(b0)I.querySelector(`[data-anim-panel="${b0}"]`)?.classList.add("zw-panel-enter"),b0=null;if(J.activeTab==="home")C0=i1(I,d);else if(J.activeTab==="orders")C0=l2(I,d);else if(J.activeTab==="live")C0=t2(I,d);else if(J.activeTab==="finance")C0=w2(I,d);else if(J.activeTab==="store")C0=J1(I,d)}function p(){let I=document.getElementById("app-root");if(!I)return;if(yu(I),C0)C0(),C0=null;if(J.checkingAuth){I.innerHTML=Hu();return}if(!J.authenticated){Wn="",_n="",Jn="",on=!1,b0=null,I.innerHTML=Au();return}_u(I)}function H0(I,n=null){let u=typeof n==="string"?{orderId:n}:n&&typeof n==="object"?n:{};L({fromPopstate:!0});let O=I==="ledger"?"finance":I;if(J.activeTab=O,J.mobileMenuOpen=!1,I==="ledger")J.financeSubTab="ledger";if(u.financeSubTab)J.financeSubTab=u.financeSubTab;if(u.storeSubTab)J.storeSubTab=u.storeSubTab;if(u.liveSubTab)J.liveSubTab=u.liveSubTab;if(u.orderFilter)J.orderFilter=u.orderFilter;if(u.orderId)J.selectedOrderId=u.orderId;if(!u.fromPopstate)In(null,{replace:Boolean(u.replace)});if(p(),window.scrollTo({top:0,behavior:"smooth"}),J.authenticated)U0({quiet:!0})}var d={state:J,render:p,lockVault:q1,navigateTo:H0,pushHistoryState:()=>In(null),markPanelChange:(I)=>{b0=I||null},refreshDashboardData:U0};function Ju(){let I=typeof window!=="undefined"?window.scrollY||0:0;if(typeof window!=="undefined")window.addEventListener("popstate",(n)=>{if(Xn){Xn=!1;return}if(v0()){if(Q0=Math.max(0,Q0-1),Y2(),!v0()&&n.state?.zwushVault&&n.state.overlay==="menu")J.mobileMenuOpen=!0,p();return}if(J.mobileMenuOpen){J.mobileMenuOpen=!1,p();return}if(!J.authenticated)return;let u=n.state?.zwushVault?n.state:null;if(u)J.activeTab=u.tab||"home",J.financeSubTab=u.financeSubTab||"pnl",J.liveSubTab=u.liveSubTab||"live",J.storeSubTab=u.storeSubTab||"catalog",J.orderFilter=u.orderFilter||"ALL",J.selectedOrderId=u.selectedOrderId||null,J.mobileMenuOpen=u.overlay==="menu";else{let O=jn(window.location.href);if(J.activeTab=O.tab||"home",O.financeSubTab)J.financeSubTab=O.financeSubTab;if(O.orderId)J.selectedOrderId=O.orderId;J.mobileMenuOpen=!1}p(),U0({quiet:!0})}),window.addEventListener("scroll",()=>{let n=document.getElementById("vault-topbar-wrap");if(!n)return;let u=window.scrollY||0,O=u-I;if(J.mobileMenuOpen||u<=32||O<-4)n.classList.remove("is-hidden");else if(O>6&&u>64)n.classList.add("is-hidden");I=u},{passive:!0});document.addEventListener("click",(n)=>{let u=n.target,O=u.closest("[data-pin-key]");if(O&&!J.authenticated){if(J.pinSubmitting)return;let z=O.getAttribute("data-pin-key");if(J.pinError="",z==="Clear")J.pinDigits="";else if(z==="Back")J.pinDigits=J.pinDigits.slice(0,-1);else if(/^\d$/.test(z)&&J.pinDigits.length<8)J.pinDigits+=z;B0();return}if(u.closest("#btn-pin-submit")&&!J.authenticated){j1();return}if(u.closest("#btn-push-banner-close")){J.pushBanner=null,p();return}if(u.closest("#btn-push-banner-open")){let z=J.pushBanner;if(J.pushBanner=null,z?.url){let{tab:V,orderId:A,financeSubTab:W}=jn(z.url);H0(V,{orderId:A||z.orderId||null,financeSubTab:W})}else if(z?.orderId)H0("orders",{orderId:z.orderId});else H0("orders");return}if(u.closest("[data-dock-menu]")&&J.authenticated){let z=!J.mobileMenuOpen;if(J.mobileMenuOpen=z,z)In("menu");else m0("menu");p();return}if(u.closest("[data-global-quicklog]")&&J.authenticated){J.mobileMenuOpen=!1,p(),G0(d,"COIN_SALE");return}if(u.closest("#btn-theme-toggle")||u.closest("#btn-mobile-theme-toggle")){let z=J.mobileMenuOpen;if(J.mobileMenuOpen=!1,z)m0("menu");E2(),p();return}if(u.closest("#btn-lock-session")||u.closest("#btn-mobile-lock-session")){let z=J.mobileMenuOpen;if(J.mobileMenuOpen=!1,z)m0("menu");q1();return}let i=u.closest("[data-nav-finance-subtab]");if(i&&J.authenticated){H0("finance",{financeSubTab:i.getAttribute("data-nav-finance-subtab")});return}let h=u.closest("[data-nav-store-subtab]");if(h&&J.authenticated){H0("store",{storeSubTab:h.getAttribute("data-nav-store-subtab")});return}let $=u.closest("[data-nav-live-subtab]");if($&&J.authenticated){H0("live",{liveSubTab:$.getAttribute("data-nav-live-subtab")});return}let N=u.closest("[data-nav-order-id]");if(N&&J.authenticated){H0("orders",{orderId:N.getAttribute("data-nav-order-id")});return}let Y=u.closest("[data-nav]");if(Y&&J.authenticated){let z=Y.getAttribute("data-nav"),V=Y.getAttribute("data-nav-order-filter")||null;if(z)H0(z,{orderFilter:V});return}if(J.mobileMenuOpen&&!u.closest("#mobile-nav-root"))J.mobileMenuOpen=!1,m0("menu"),p()}),document.addEventListener("keydown",(n)=>{if(!J.checkingAuth&&!J.authenticated){if(n.ctrlKey||n.metaKey||n.altKey||J.pinSubmitting)return;if(/^\d$/.test(n.key)&&J.pinDigits.length<8)J.pinDigits+=n.key,J.pinError="",B0();else if(n.key==="Backspace")n.preventDefault(),J.pinDigits=J.pinDigits.slice(0,-1),B0();else if(n.key==="Escape")J.pinDigits="",B0();else if(n.key==="Enter"&&J.pinDigits.length>=4)n.preventDefault(),j1()}else if(n.key==="Escape"&&J.mobileMenuOpen)J.mobileMenuOpen=!1,m0("menu"),p()}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&J.authenticated&&Date.now()-X1>zu)U0({quiet:!0})})}function ju(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_NAVIGATE"&&I.data.url){let{tab:n,orderId:u,financeSubTab:O}=jn(I.data.url);H0(n,{orderId:u,financeSubTab:O})}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if(J.pushBanner={title:n.data.title||"Zwush Vault Notification",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},J.authenticated)U0({quiet:!0});else p()})}catch{}}async function Xu(){H2();let I=jn(window.location.href);if(J.activeTab=I.tab,I.financeSubTab)J.financeSubTab=I.financeSubTab;if(I.orderId)J.selectedOrderId=I.orderId;In(null,{replace:!0}),k2({onModalOpen:()=>In("modal"),onModalClose:()=>m0("modal")}),N2(()=>{if(L({fromPopstate:!0}),J.authenticated)J.authenticated=!1,J.mobileMenuOpen=!1,J.pinDigits="",J.pinError="Session expired or locked. Enter PIN to continue.",p()}),Ju(),ju(),p();try{let n=await M("/api/admin/auth/session",{skipAuthRedirect:!0});J.authenticated=Boolean(n?.authenticated)}catch{J.authenticated=!1}finally{J.checkingAuth=!1}if(p(),J.authenticated)await U0({quiet:!0}),p();setInterval(()=>{if(document.visibilityState==="visible"&&J.authenticated)U0({quiet:!0})},fu)}if(typeof window!=="undefined"&&typeof document!=="undefined")Xu();export{Au as renderPinLockView,Z1 as renderPinDotsHtml};
