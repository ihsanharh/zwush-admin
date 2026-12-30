var Zn=null;function k2(I){Zn=typeof I==="function"?I:null}async function $n(I,n={}){let{method:u="GET",headers:i={},body:O,skipAuthRedirect:h=!1,fetcher:$=globalThis.fetch}=n,k=new Headers(i);if(!k.has("Accept"))k.set("Accept","application/json");let H=O;if(O!==void 0&&O!==null&&typeof O==="object"&&!(O instanceof FormData)&&!(O instanceof ArrayBuffer)&&!ArrayBuffer.isView(O)&&!(O instanceof Blob)){if(!k.has("Content-Type"))k.set("Content-Type","application/json");H=JSON.stringify(O)}let V=await $(I,{method:u,headers:k,body:H,credentials:"same-origin"}),y=await V.json().catch(()=>null);if(V.status===401&&!h&&Zn)Zn(y);if(!V.ok){let _=y&&typeof y.message==="string"&&y.message||`Request failed (${V.status})`,W=new Error(_);throw W.status=V.status,W.code=y&&y.code||"HTTP_ERROR",W.data=y,W}return y??{}}function D(I,n={}){return $n(I,{...n,method:"GET"})}function Q(I,n,u={}){return $n(I,{...u,method:"POST",body:n})}function i0(I,n,u={}){return $n(I,{...u,method:"PATCH",body:n})}function X0(I,n={}){return $n(I,{...n,method:"DELETE"})}function f(I){return String(I??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function G(I){let n=Math.round(Number(I)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function X(I){return Number(I||0).toLocaleString("id-ID")}function w(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function T0(I){if(!I)return"";let n=new Date(I);if(Number.isNaN(n.getTime()))return"";let u=(i)=>String(i).padStart(2,"0");return`${n.getFullYear()}-${u(n.getMonth()+1)}-${u(n.getDate())}T${u(n.getHours())}:${u(n.getMinutes())}`}function E0(I){if(!I)return"Never";let n=new Date(I).getTime();if(Number.isNaN(n))return String(I);let u=Math.max(0,Math.floor((Date.now()-n)/1000));if(u<60)return"just now";let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}var U={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>',menu:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>'};function zn(I=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${I}" height="${I}" style="width:${I}px;height:${I}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var D1={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function I0(I){let n=String(I||"").toUpperCase(),u=D1[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${f(u.label)}</span>`}function x(I,n,u,i,O=null){let h=typeof I==="object"&&I!==null?I:{id:I,options:n||[],value:u,action:i,openSelectId:O},{id:$,options:k=[],value:H,action:z="",placeholder:V="Select...",openSelectId:y=null}=h,_=k.find((j)=>String(j.value)===String(H))||k[0]||null,W=y===$;return`
      <div class="zw-select" data-zw-select="${f($)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${f($)}" aria-haspopup="listbox" aria-expanded="${W?"true":"false"}">
          <span class="truncate" data-zw-label>${f(_?_.label:V)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${W?"is-open":""} zwush-popover">
          ${k.map((j)=>{let N=String(j.value)===String(H);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${N?"true":"false"}"
                      class="zw-option ${N?"is-selected":""}"
                      data-zw-action="${f(z)}"
                      data-zw-val="${f(j.value)}"
                    >
                      <span class="truncate">${f(j.label)}</span>
                      ${N?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function d(I,n,u=""){let i=typeof I==="object"&&I!==null?I:{id:I,checked:n,label:u},{id:O="",checked:h=!1,label:$="",action:k="",disabled:H=!1,extraAttr:z=""}=i,V=Boolean(h);return`
      <button
        type="button"
        ${O?`id="${f(O)}"`:""}
        role="switch"
        aria-checked="${V?"true":"false"}"
        aria-label="${f($)}"
        class="zw-switch"
        ${k?`data-zw-switch="${f(k)}"`:""}
        ${H?"disabled":""}
        ${z}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function c(I,n,u){let i=Array.isArray(I)?{options:I,value:n,action:u}:I||{},{options:O=[],value:h,action:$="pill",size:k="sm",className:H=""}=i,z=k==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${f(H)}" role="group">
        ${O.map((V)=>{let y=String(V.value)===String(h);return`
                  <button
                    type="button"
                    aria-pressed="${y?"true":"false"}"
                    class="btn ${z} btn-pill ${y?"btn-primary":"btn-secondary"}"
                    data-pill-action="${f($)}"
                    data-pill-val="${f(V.value)}"
                  >
                    ${f(V.label)}
                  </button>
                `}).join("")}
      </div>
    `}function a(I,n,u){if(!I)return;let i=`[data-pill-action="${n}"]`;I.querySelectorAll(i).forEach((O)=>{O.addEventListener("click",()=>{let h=O.getAttribute("data-pill-val");if(I.querySelectorAll(i).forEach(($)=>{let k=$===O;$.classList.toggle("btn-primary",k),$.classList.toggle("btn-secondary",!k),$.setAttribute("aria-pressed",k?"true":"false")}),typeof u==="function")u(h,O)})})}function m(I,n=1,u=10){let i=Array.isArray(I)?I:[],O=Math.max(1,Number(u)||10),h=i.length,$=Math.max(1,Math.ceil(h/O)),k=Math.min($,Math.max(1,Math.floor(Number(n)||1))),H=(k-1)*O,z=Math.min(h,H+O);return{items:i.slice(H,z),page:k,pageSize:O,total:h,totalPages:$,startIdx:H,endIdx:z}}function M1(I,n){if(n<=5)return Array.from({length:n},(h,$)=>$+1);let u=[1],i=Math.max(2,Math.min(I-1,n-3)),O=Math.min(n-1,Math.max(I+1,4));if(i>2)u.push("...");for(let h=i;h<=O;h+=1)u.push(h);if(O<n-1)u.push("...");return u.push(n),u}function p({page:I=1,totalPages:n=1,total:u=0,pageSize:i=10,action:O="page",label:h="items",prevId:$="",nextId:k="",hideIfSingle:H=!1}={}){let z=Math.max(0,Number(u)||0),V=Math.max(1,Number(n)||1),y=Math.min(V,Math.max(1,Math.floor(Number(I)||1))),_=Math.max(1,Number(i)||10);if(H&&V<=1)return"";let W=z===0?0:(y-1)*_+1,j=z===0?0:Math.min(z,y*_),N=M1(y,V);return`
      <nav class="zw-pagination" aria-label="${f(h)} pagination">
        <span class="zw-pagination-meta mono">
          ${z===0?`0 ${f(h)}`:`Showing ${X(W)}&ndash;${X(j)} of ${X(z)} ${f(h)}`}
        </span>
        <div class="zw-pagination-controls">
          <button
            type="button"
            ${$?`id="${f($)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${f(O)}"
            data-page="${Math.max(1,y-1)}"
            ${y<=1?"disabled":""}
            aria-label="Previous page"
          >&lsaquo; Prev</button>
          ${N.map((A)=>A==="..."?'<span class="zw-page-ellipsis" aria-hidden="true">&hellip;</span>':`<button
                           type="button"
                           class="zw-page-btn mono ${A===y?"is-active":""}"
                           data-page-action="${f(O)}"
                           data-page="${A}"
                           ${A===y?'aria-current="page"':""}
                         >${A}</button>`).join("")}
          <button
            type="button"
            ${k?`id="${f(k)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${f(O)}"
            data-page="${Math.min(V,y+1)}"
            ${y>=V?"disabled":""}
            aria-label="Next page"
          >Next &rsaquo;</button>
        </div>
      </nav>
    `}function W0(I,n,u){if(!I||typeof u!=="function")return;I.querySelectorAll(`[data-page-action="${n}"]`).forEach((i)=>{i.addEventListener("click",()=>{if(i.disabled)return;let O=Math.max(1,Number(i.getAttribute("data-page"))||1);u(O,i)})})}function t(I,n){if(!I)return()=>{};let u=(O=null)=>{I.querySelectorAll("[data-zw-select]").forEach((h)=>{if(O&&h.getAttribute("data-zw-select")===O)return;h.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),h.querySelector(".zw-popover")?.classList.remove("is-open")})},i=(O)=>{let h=O.target.closest("[data-zw-trigger]");if(h&&I.contains(h)){O.stopPropagation();let k=h.getAttribute("data-zw-trigger"),z=h.closest("[data-zw-select]")?.querySelector(".zw-popover"),V=!z?.classList.contains("is-open");u(V?k:null),h.setAttribute("aria-expanded",V?"true":"false"),z?.classList.toggle("is-open",V);return}let $=O.target.closest("[data-zw-action]");if($&&I.contains($)){let k=$.getAttribute("data-zw-action"),H=$.getAttribute("data-zw-val"),z=$.closest("[data-zw-select]");if(z){let V=z.querySelector("[data-zw-label]"),y=$.querySelector("span")?.textContent||H;if(V)V.textContent=y;z.querySelectorAll(".zw-option").forEach((_)=>{let W=_===$;_.classList.toggle("is-selected",W),_.setAttribute("aria-selected",W?"true":"false")}),z.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),z.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n(k,H,$);return}if(!O.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",i),()=>document.removeEventListener("click",i)}var hn=null,fn=null,Gn={onModalOpen:null,onModalClose:null};function H2(I={}){Gn={onModalOpen:typeof I.onModalOpen==="function"?I.onModalOpen:null,onModalClose:typeof I.onModalClose==="function"?I.onModalClose:null}}function B0(){if(typeof document==="undefined")return!1;let I=document.getElementById("modal-root");return Boolean(I&&I.classList.contains("is-open"))}function y2(){if(!B0())return!1;let I=fn;if(typeof I==="function")return fn=null,I(),!0;return F({fromPopstate:!0}),!0}function F({fromPopstate:I=!1}={}){if(typeof document==="undefined")return;let n=B0();if(fn=null,hn)hn(),hn=null;let u=document.getElementById("modal-root");if(u)u.classList.remove("is-open"),u.innerHTML="";if(document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked"),n&&!I)Gn.onModalClose?.()}function P(I,n,{skipHistory:u=!1,pushEvenIfOpen:i=!1,onBack:O=null}={}){if(typeof document==="undefined")return;let h=B0();F({fromPopstate:!0});let $=document.getElementById("modal-root");if(!$)return;if($.innerHTML=`<div class="modal-panel">${I}</div>`,$.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked"),fn=typeof O==="function"?O:null,(!h||i)&&!u)Gn.onModalOpen?.();let k=$.querySelector(".modal-panel"),H=(y)=>{if(y.target===$||y.target.closest("[data-modal-close]"))F()},z=(y)=>{if(y.key==="Escape")F()};$.addEventListener("click",H),document.addEventListener("keydown",z);let V=typeof n==="function"?n(k,F):null;hn=()=>{if($.removeEventListener("click",H),document.removeEventListener("keydown",z),typeof V==="function")V()}}function s({title:I,message:n,confirmLabel:u="Confirm",confirmTone:i="btn-primary",noteLabel:O="",notePlaceholder:h="",noteRequired:$=!1,defaultNote:k="",showSilentToggle:H=!1,defaultSilent:z=!1,onConfirm:V}){let y=Boolean(z),_=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${f(I)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${f(n)}</p>`:""}
        ${O?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${f(O)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${f(k)}" placeholder="${f(h)}" ${$?"required":""} />
                   </label>`:""}
        ${H?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${d({id:"zw-confirm-silent",checked:y,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${f(i)}">${f(u)}</button>
        </div>
      </form>
    `;P(_,(W)=>{let j=W.querySelector("#zw-confirm-silent");if(j)j.addEventListener("click",()=>{y=!y,j.setAttribute("aria-checked",y?"true":"false")});let N=W.querySelector("#zw-confirm-form"),A=W.querySelector("#zw-confirm-submit");N?.addEventListener("submit",async(Y)=>{Y.preventDefault();let E=W.querySelector("#zw-confirm-note"),q=E?E.value.trim():"";A.disabled=!0;try{await V({note:q,silent:y}),F()}catch(Z){K(Z?.message||"Action failed","error"),A.disabled=!1}})})}function K(I,n="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let i=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",O=document.createElement("div");O.className="surface",O.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",O.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${i};flex-shrink:0;"></span><span>${f(I)}</span>`,u.appendChild(O),setTimeout(()=>{O.style.opacity="0",setTimeout(()=>O.remove(),200)},3200)}var g1={dark:"#121315",light:"#F2F3F7"};function L0(){if(typeof window==="undefined")return"dark";try{let I=window.localStorage?.getItem("zwush_admin_theme");if(I==="light"||I==="dark")return I}catch{}return"dark"}function N2(I){let n=I==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",n),u.style.colorScheme=n;let i=document.querySelector('meta[name="theme-color"]');if(i)i.setAttribute("content",g1[n])}return n}function Cn(I){let n=N2(I);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function A2(){return N2(L0())}function Y2(){let I=L0()==="light"?"dark":"light";return Cn(I)}var Qn=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var $0=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67,costumeTokenRateIdr:Math.round(1141420)/100}),w1=Date.parse("2026-11-13T00:00:00+07:00"),S1=Date.parse("2026-12-12T00:00:00+07:00"),e=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),K0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),Vn=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),W2=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function z0(I){if(I===null||I===void 0||I==="")return Number.NaN;if(I instanceof Date)return I.getTime();if(typeof I==="number"){if(!Number.isFinite(I))return Number.NaN;return I<100000000000?I*1000:I}let n=String(I).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let u=Number(n);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(n)}function D0(I){let n=new Date(I+25200000),u=n.getUTCFullYear(),i=String(n.getUTCMonth()+1).padStart(2,"0"),O=String(n.getUTCDate()).padStart(2,"0"),h=String(n.getUTCHours()).padStart(2,"0");return{year:u,month:i,day:O,hour:h,ym:`${u}-${i}`,ymd:`${u}-${i}-${O}`}}function O0(I,n){if(!n||n<=0)return 0;return Math.round(I/n*1000)/10}function f0(I){if(!I||typeof I!=="object")return!0;let n=Number(I.tokenRateIdr)||0,u=Number(I.brlRateIdr)||0;if(n<=0)return!0;let i=Math.abs(n-1773.05)<0.05,O=u<=0||Math.abs(u-3120)<0.05;return i&&O}function E2(I){if(!I)return!1;if(String(I.description||"").toLowerCase().includes("costume"))return!0;let n=Number(I.tokensIn)||0,u=Number(I.minecoinsOut)||0;return n>0&&u/n>=250}function Un(I){if(!I||f0(I))return{...$0,tryRateIdr:I?.tryRateIdr!==void 0&&I?.tryRateIdr!==null?Number(I.tryRateIdr):$0.tryRateIdr};let n=Number(I.minecoinRateIdr)||$0.minecoinRateIdr;return{brlRateIdr:Number(I.brlRateIdr)||$0.brlRateIdr,tryRateIdr:I.tryRateIdr!==void 0&&I.tryRateIdr!==null?Number(I.tryRateIdr):$0.tryRateIdr,minecoinRateIdr:n,tokenRateIdr:Number(I.tokenRateIdr)||$0.tokenRateIdr,costumeTokenRateIdr:Number(I.costumeTokenRateIdr)||Math.round(310*n*100)/100}}function d0(I=[],n=null){let u=Un(n),i=Array.isArray(I)?I:[];if(i.length===0)return{...u,basis:"latest_default"};let O=i.map((W)=>({...W,_ts:z0(W?.occurredAt)})).filter((W)=>Number.isFinite(W._ts)).sort((W,j)=>j._ts-W._ts),h=O.find((W)=>W.type==="FX_DEPOSIT"&&String(W.fxCurrency||"").toUpperCase()==="BRL"&&Number(W.fxIn)>0&&(Number(W.cashOut)>0||Number(W.capitalCostIdr)>0)),$=h?Math.round((Number(h.cashOut)||Number(h.capitalCostIdr))/Number(h.fxIn)*100)/100:u.brlRateIdr,k=O.find((W)=>W.type==="MINECOIN_BUY"&&Number(W.minecoinsIn)>0),H=u.minecoinRateIdr;if(k){let j=O.filter((Y)=>Y.type==="MINECOIN_BUY"&&Number(Y.minecoinsIn)>0&&k._ts-Y._ts<=86400000&&k._ts-Y._ts>=0),N=0,A=0;for(let Y of j){let q=String(Y.fxCurrency||"").toUpperCase()==="BRL"&&Number(Y.fxOut)>0?Number(Y.fxOut)*$:Number(Y.cashOut)>0?Number(Y.cashOut):Number(Y.capitalCostIdr)||0;if(q>0)N+=q,A+=Number(Y.minecoinsIn)}if(A>0&&N>0)H=Math.round(N/A*100)/100}let z=O.find((W)=>W.type==="TOKEN_CONVERT"&&Number(W.tokensIn)>0&&Number(W.minecoinsOut)>0&&!E2(W)),V=z?Math.round(Number(z.minecoinsOut)*H/Number(z.tokensIn)*100)/100:Math.round(5990*H/50*100)/100,y=O.find((W)=>W.type==="TOKEN_CONVERT"&&Number(W.tokensIn)>0&&Number(W.minecoinsOut)>0&&E2(W)),_=y?Math.round(Number(y.minecoinsOut)*H/Number(y.tokensIn)*100)/100:Math.round(310*H*100)/100;return{brlRateIdr:$,tryRateIdr:u.tryRateIdr,minecoinRateIdr:H,tokenRateIdr:V,costumeTokenRateIdr:_,basis:h||k||z||y?"latest_restock":"latest_default"}}function xn(I){if(!I)return e.ERA3;let n=String(I.id||"").trim();if(I.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(Qn,n))return e.ERA1;let u=z0(I.createdAt);if(!Number.isFinite(u))return e.ERA3;if(u<w1)return e.ERA1;if(u<S1)return e.ERA2;return e.ERA3}function q0(I,n=null){let u=xn(I),i=String(I?.id||"").trim(),O=Math.max(0,Number(I?.tokenCost)||0),h=Math.max(0,Math.round(Number(I?.totalNominal)||0)),$=0,k="era3_brazil",H="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(Qn,i))$=Qn[i],k="excel",H="Excel exact";else if(u.id==="ERA1")$=Math.round(O*1773.05),k="era1_turkey",H="Era 1 TRY rate";else if(u.id==="ERA2")$=Math.round(O*5950),k="era2_bundle",H="Rp 5.950/tok";else{let y=Number(n),_=Number.isFinite(y)&&y>0&&Math.abs(y-1773.05)>=0.05;$=Math.round(O*(_?y:4410.67)),k=_?"live_ledger":"era3_brazil",H=_?"Live ledger":"Rp 4.411/tok"}let z=h-$,V=O0(z,h);return{era:u,tokens:O,revenueIdr:h,cogsIdr:$,profitIdr:z,marginPercent:V,source:k,sourceLabel:H}}function P1(I=[],n=null){let u={ERA1:{...e.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...e.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...e.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let H of Array.isArray(I)?I:[]){if(H?.status!=="SUCCESS")continue;let z=q0(H,n),V=u[z.era.id];if(!V)continue;V.salesCount+=1,V.tokensSold+=z.tokens,V.grossRevenue+=z.revenueIdr,V.capitalCost+=z.cogsIdr,V.grossProfit+=z.profitIdr}let i=[u.ERA1,u.ERA2,u.ERA3].map((H)=>({...H,marginPercent:O0(H.grossProfit,H.grossRevenue)})),O=(H)=>{let z=H.reduce((V,y)=>({salesCount:V.salesCount+y.salesCount,tokensSold:V.tokensSold+y.tokensSold,grossRevenue:V.grossRevenue+y.grossRevenue,capitalCost:V.capitalCost+y.capitalCost,grossProfit:V.grossProfit+y.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...z,marginPercent:O0(z.grossProfit,z.grossRevenue)}},h=O([i[2]]),$=O([i[0],i[1]]),k=O(i);return{eras:i,activeTotal:h,archiveTotal:$,allTime:k}}function v1(I,n,u){let i=D0(u);if(n==="all")return I;if(n==="year")return I.filter((O)=>{let h=z0(O.createdAt);return Number.isFinite(h)&&D0(h).year===i.year});if(n==="month")return I.filter((O)=>{let h=z0(O.createdAt);return Number.isFinite(h)&&D0(h).ym===i.ym});if(n==="week"){let O=Date.parse(`${i.ymd}T00:00:00+07:00`)-518400000;return I.filter((h)=>{let $=z0(h.createdAt);return Number.isFinite($)&&$>=O})}if(n==="day")return I.filter((O)=>{let h=z0(O.createdAt);return Number.isFinite(h)&&D0(h).ymd===i.ymd});return I}function B1(I,n,u=!1){let i=D0(n),O=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(I==="day")return`Today (${i.ymd})`;if(I==="week")return"Last 7 Days";if(I==="month")return`Month (${i.ym})`;if(I==="year")return`Year (${i.year}) · ${O}`;return O}function M0(I,n=[],u=[]){let i=Array.isArray(I?.accountWallets)?I.accountWallets:[],O=i.length>0?i.filter((Y)=>Y.status!=="RETIRED"&&Y.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((Y)=>Y.status!=="RETIRED"&&Y.status!=="BANNED"),h=Array.isArray(u)&&u.length>0?d0(u,I?.weightedRates):Un(I?.weightedRates),$=I?.assetValuation,k=$&&Number.isFinite(Number($.brlCount))?Math.round(Number($.brlCount)*100)/100:Math.round(O.reduce((Y,E)=>Y+(Number(E.brl)||0),0)*100)/100,H=$&&Number.isFinite(Number($.minecoinsCount))?Math.round(Number($.minecoinsCount)):Math.round(O.reduce((Y,E)=>Y+(Number(E.minecoins)||0),0)),z=$&&Number.isFinite(Number($.tokensCount))?Math.round(Number($.tokensCount)):Math.round(O.reduce((Y,E)=>Y+(Number(E.tokens??E.tokenBalance)||0),0)),V=$&&Number.isFinite(Number($.costumeTokensCount))?Math.round(Number($.costumeTokensCount)):Math.round(O.reduce((Y,E)=>Y+(Number(E.costumeTokens)||0),0)),y=Math.round(k*h.brlRateIdr),_=Math.round(H*h.minecoinRateIdr),W=Math.round(z*h.tokenRateIdr),j=Math.round(V*h.costumeTokenRateIdr),N=z+V,A=W+j;return{activeAccountsCount:O.length,totalBrl:k,brlIdr:y,totalMinecoins:H,minecoinsIdr:_,totalTokens:z,tokensIdr:W,totalCostumeTokens:V,costumeTokensIdr:j,totalAllTokens:N,totalAllTokensIdr:A,totalValueIdr:y+_+W+j,rates:h}}function _2(I=[]){let n=(Array.isArray(I)?I:[]).filter((h)=>h?.status==="SUCCESS"&&xn(h).id==="ERA2").sort((h,$)=>(z0($.createdAt)||0)-(z0(h.createdAt)||0)),u=n.reduce((h,$)=>h+Math.max(0,Number($.tokenCost)||0),0),i=Math.ceil(u/20),O=n.map((h)=>{let $=Math.max(0,Number(h.tokenCost)||0),k=Math.round($*5950);return{id:`win-${h.id}`,occurredAt:h.createdAt,type:"HIVE_SALE",description:`${h.itemName||"Hive Gift"} (${$} tok · COGS Rp ${k.toLocaleString("id-ID")})`,orderId:h.id,recipient:h.gamertag||null,accountName:h.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(h.totalNominal)||0)),cashOut:k,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:$}});if(i>0)O.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${i} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${i} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:i*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:i*2740,minecoinsOut:i*2635,tokensIn:i*20,tokensOut:0});return O}function J2(I,n=[],u="all",i={}){let O=typeof i==="number"?{nowMs:i,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:i?.nowMs??Date.now(),brazilEraOnly:Boolean(i?.brazilEraOnly),ledgerEntries:Array.isArray(i?.ledgerEntries)?i.ledgerEntries:[]},{nowMs:h,brazilEraOnly:$,ledgerEntries:k}=O,H=(Array.isArray(n)?n:[]).filter((L)=>L?.status==="SUCCESS");if(H.length===0)return I;let z=I&&typeof I==="object"?I:{},V=k.length>0?d0(k,z.weightedRates):Un(z.weightedRates),y=k.length>0||!f0(z.weightedRates)?V.tokenRateIdr:null,_=P1(H,y),W=Array.isArray(z.categories)?z.categories.find((L)=>L.code==="HIVE"):null,j=Number(W?.salesCount)||0;if(!$&&j>H.length&&Number(z.performance?.capitalCost)>0)return{...z,weightedRates:V,eraBreakdown:_,brazilEraOnly:$,eraReconciled:!0};let A=$?H.filter((L)=>xn(L).id==="ERA3"):H,Y=v1(A,u,h),E=0,q=0,Z=0,C=new Map;for(let L of Y){let b=q0(L,y);E+=b.revenueIdr,q+=b.cogsIdr,Z+=1;let x0=z0(L.createdAt);if(!Number.isFinite(x0))continue;let F0=D0(x0),Y0=u==="day"?`${F0.hour}:00`:u==="week"||u==="month"?F0.ymd.slice(5):F0.ym,On=C.get(Y0)||{label:Y0,revenue:0,netProfit:0,sales:0};On.revenue+=b.revenueIdr,On.netProfit+=b.profitIdr,On.sales+=1,C.set(Y0,On)}let T=(Array.isArray(z.categories)?z.categories:[]).find((L)=>L.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},g=Number(T.grossRevenue)||0,l=Number(T.capitalCost)||0,U0=Number(T.salesCount)||0,h0=Number(z.performance?.opCost??z.opExpenses?.totalIdr)||0,N0=u==="all",A0=E+(N0?g:0),u0=q+(N0?l:0),o=Z+(N0?U0:0),n0=A0-u0,rn=n0-h0,C1=o>0?Math.round(A0/o):0,an=new Map;for(let L of Array.isArray(z.monthlyMatrix)?z.monthlyMatrix:[])if(L?.month)an.set(L.month,Number(L.opCost)||0);let qn=new Map;for(let L of A){let b=z0(L.createdAt);if(!Number.isFinite(b))continue;let x0=D0(b).ym,F0=q0(L,y),Y0=qn.get(x0)||{month:x0,grossRevenue:0,capitalCost:0,opCost:an.get(x0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};Y0.grossRevenue+=F0.revenueIdr,Y0.capitalCost+=F0.cogsIdr,Y0.grossProfit+=F0.profitIdr,Y0.sales+=1,qn.set(x0,Y0)}let Q1=Array.from(qn.values()).sort((L,b)=>b.month.localeCompare(L.month)).map((L)=>{let b=L.grossProfit-L.opCost;return{...L,netProfit:b,marginPercent:O0(b,L.grossRevenue)}}),tn=Array.from(C.values()).sort((L,b)=>L.label.localeCompare(b.label)),s0=$?_.activeTotal:_.allTime,un=s0.grossRevenue,en=s0.capitalCost,n2=s0.grossProfit,v0=un+g,U1=en+l,I2=s0.salesCount+U0,u2=v0-U1,x1=Number(z.opExpenses?.totalIdr??h0)||0,F1=u2-x1,T1=[{code:"HIVE",label:"Hive Gifting",salesCount:s0.salesCount,grossRevenue:un,capitalCost:en,grossProfit:n2,marginPercent:O0(n2,un),revenueSharePercent:O0(un,v0)},{...T,revenueSharePercent:O0(g,v0)}],r=z.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,costumeTokensCount:0,costumeTokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},L1=(Array.isArray(z.accountWallets)?z.accountWallets:[]).filter((L)=>L.status!=="RETIRED"&&L.status!=="BANNED").reduce((L,b)=>L+(Number(b.costumeTokens)||0),0),i2=Number.isFinite(Number(r.costumeTokensCount))?Math.max(0,Math.round(Number(r.costumeTokensCount))):Math.max(0,Math.round(L1)),O2=r.tokensIdr>0&&!f0(z.weightedRates)?r.tokensIdr:Math.round((Number(r.tokensCount)||0)*V.tokenRateIdr),$2=r.costumeTokensIdr>0&&!f0(z.weightedRates)?r.costumeTokensIdr:Math.round(i2*V.costumeTokenRateIdr),h2=r.minecoinsIdr>0&&!f0(z.weightedRates)?r.minecoinsIdr:Math.round((Number(r.minecoinsCount)||0)*V.minecoinRateIdr),f2=r.brlIdr>0&&!f0(z.weightedRates)?r.brlIdr:Math.round((Number(r.brlCount)||0)*V.brlRateIdr),z2={...r,tokensIdr:O2,costumeTokensCount:i2,costumeTokensIdr:$2,minecoinsIdr:h2,brlIdr:f2,totalIdr:O2+$2+h2+f2},V2=Number(z.bankBalance)||0,Kn=V2+z2.totalIdr;return{...z,weightedRates:V,assetValuation:z2,netWorth:Kn,performance:{range:u,label:B1(u,h,$),grossRevenue:A0,capitalCost:u0,opCost:h0,grossProfit:n0,netProfit:rn,marginPercent:O0(rn,A0),salesCount:o,aov:C1},chartBuckets:tn.length>0?tn:z.chartBuckets||[],monthlyMatrix:Q1,categories:T1,ratios:{...z.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:I2>0?Math.round(v0/I2):0,grossMargin:O0(u2,v0),netMargin:O0(F1,v0),cashLiquidityRatio:Kn>0?O0(V2,Kn):z.ratios?.cashLiquidityRatio||0},eraBreakdown:_,brazilEraOnly:$,eraReconciled:!0}}var Fn=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var gn=new Set(["HIVE_SALE","REFUND_REVERSAL"]),q2=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Dn=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],K2=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_costume_1",label:"1 costume tok / 310 MC",tokens:1,minecoinsOut:310,description:"1 costume gift token (310 MC)"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],d1={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},g0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],wn=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function p1(I={},n={},u=""){let i=[],O=String(u||"").trim();for(let h of wn){let $=n[h.key];if($===""||$===null||$===void 0)continue;let k=Math.round(Number(I?.[h.key])||0),H=Math.max(0,Math.round(Number($)||0)),z=H-k;if(z===0)continue;i.push({type:"BANK_ADJUSTMENT",description:O?`${O} (${h.label})`:`Balance Sync: ${h.label} -> ${G(H)}`,accountName:null,paymentChannel:h.key,cashIn:z>0?z:0,cashOut:z<0?Math.abs(z):0})}return i}function R1(I,n="QRIS",u="BANK",i=""){let O=Math.round(Number(I)||0);if(O<=0)throw new Error("Transfer amount must be greater than Rp 0");let h=String(n||"QRIS").toUpperCase(),$=String(u||"BANK").toUpperCase();if(h===$)throw new Error("Source and destination channels must be different");let k=(z)=>wn.find((V)=>V.key===z)?.label||z,H=String(i||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${H} Out (${k(h)} -> ${k($)})`,accountName:null,paymentChannel:h,cashIn:0,cashOut:O},{type:"BANK_ADJUSTMENT",description:`${H} In (${k(h)} -> ${k($)})`,accountName:null,paymentChannel:$,cashIn:O,cashOut:0}]}var c1=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],m1=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],b1={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function M(I){let n=Math.round(Number(I)||0);return n>0?n:0}function Hn(I){let n=Number(I)||0;return n>0?Math.round(n*100)/100:0}function Tn(I,n){if(!I)return"-";return`${I>0?"+":"-"}${n(Math.abs(I))}`}function p0(I){if(!I)return"COIN_SALE";if(q2.some((n)=>n.id===I))return I;return d1[String(I).toLowerCase()]||"COIN_SALE"}function Mn(I){let n=p0(I);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function j2(I,n){let u=p0(I);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function yn(I=[],n=[],u="filter"){let i=new Map;for(let $ of[...I,...n]){let k=String($?.gamertag||"").trim();if(!k||i.has(k.toLowerCase()))continue;i.set(k.toLowerCase(),{gamertag:k,status:String($?.status||"ACTIVE").toUpperCase()})}let O=Array.from(i.values()).sort(($,k)=>{let H=$.status==="RETIRED"||$.status==="BANNED"?1:0,z=k.status==="RETIRED"||k.status==="BANNED"?1:0;if(H!==z)return H-z;return $.gamertag.localeCompare(k.gamertag)}),h=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let $ of O){let k=$.status==="RETIRED"||$.status==="BANNED";h.push({value:$.gamertag,label:u==="filter"?`Account: ${$.gamertag}${k?` (${$.status})`:""}`:`${$.gamertag}${k?` (${$.status})`:""}`})}return h}function Z2(I){let n=String(I||"").trim();if(!n)return;let u=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))u=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))u=n.replace(/\s+/,"T");let i=new Date(u);if(Number.isNaN(i.getTime()))throw new Error("Invalid date/time selected");return i.toISOString()}function Sn(I){let n=String(I||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function s1(I,n={}){let u=p0(I),i=Z2(n.backdate),O=Sn(n.accountName),h=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,$=i?{occurredAt:i}:{};switch(u){case"COIN_SALE":{let k=String(n.itemName||"").trim()||"Minecoins",H=String(n.buyer||"").trim()||null,z=String(n.recipient||"").trim()||H,V=M(n.cashIn),y=M(n.cashOut),_=M(n.minecoinsIn),W=M(n.minecoinsOut),j=M(n.capitalCostIdr),N=String(n.description||"").trim()||`${k}${H?` -> ${H}`:""}`;return{...$,type:"COIN_SALE",description:N,buyer:H,recipient:z,itemName:k,accountName:O,paymentChannel:h||"QRIS",cashIn:V,cashOut:y,minecoinsIn:_,minecoinsOut:W,...y===0&&j>0?{capitalCostIdr:j}:{}}}case"FX_DEPOSIT":{let k=Hn(n.fxIn),H=M(n.cashOut),z=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${k})`;return{...$,type:"FX_DEPOSIT",description:z,accountName:O,paymentChannel:h||"BANK",fxCurrency:"BRL",fxIn:k,cashOut:H}}case"MINECOIN_BUY":{let k=M(n.minecoinsIn),H=Hn(n.fxOut),z=M(n.cashOut),V=String(n.description||"").trim()||`Buy ${X(k)} Minecoins`;return{...$,type:"MINECOIN_BUY",description:V,accountName:O,minecoinsIn:k,cashOut:z,fxCurrency:H>0?"BRL":null,fxOut:H}}case"TOKEN_CONVERT":{let k=M(n.tokensIn),H=M(n.minecoinsOut),z=String(n.description||"").trim()||`${k} gift tokens`;return{...$,type:"TOKEN_CONVERT",description:z,accountName:O,tokensIn:k,minecoinsOut:H}}case"GIVEAWAY":{let k=M(n.tokensOut),H=M(n.cashOut),z=M(n.capitalCostIdr),V=String(n.recipient||"").trim()||null,y=String(n.description||"").trim()||"Giveaway / Promo";return{...$,type:"GIVEAWAY",description:y,accountName:O,recipient:V,tokensOut:k,cashOut:H,...z>0?{capitalCostIdr:z}:{}}}case"OP_COST":{let k=M(n.cashOut),H=M(n.minecoinsOut),z=String(n.description||"").trim()||"OP Cost";return{...$,type:"OP_COST",description:z,accountName:O,paymentChannel:h,cashOut:k,minecoinsOut:H}}case"PRIVE":{let k=M(n.cashOut),H=String(n.description||"").trim()||"Prive Withdrawal";return{...$,type:"PRIVE",description:H,accountName:O,paymentChannel:h||"BANK",cashOut:k}}case"BANK_ADJUST":{let k=n.adjustKind||"CASHBACK_INTEREST",H=M(n.amount),z=k==="BANK_OUT",V=k==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":k==="BANK_IN"||k==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",y=V==="CAPITAL_INJECTION"?"Capital Injection":V==="BANK_ADJUSTMENT"?z?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...$,type:V,description:String(n.description||"").trim()||y,accountName:O,paymentChannel:h||"BANK",cashIn:z?0:H,cashOut:z?H:0}}case"TOKEN_WRITE_OFF":{let k=M(n.tokensOut),H=M(n.capitalCostIdr),z=String(n.description||"").trim()||"Token Write-Off";return{...$,type:"TOKEN_WRITE_OFF",description:z,accountName:O,tokensOut:k,...H>0?{capitalCostIdr:H}:{}}}}}function Ln(I,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${I.map((u)=>`<button type="button" data-${n}="${f(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${f(u.label)}</button>`).join("")}
      </div>
    `}function l1(I){let n=p0(I.mode),u=yn(I.accounts||[],I.wallets||[],"picker"),i=I.accountName||u.find((k)=>k.value!=="__NONE__")?.value||"__NONE__",O=I.paymentChannel||Mn(n),h=Number(I.rates?.tokenRateIdr)||$0.tokenRateIdr,$="";if(n==="COIN_SALE")$=`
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
              ${x({id:"ql-channel",options:g0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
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
              ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${x({id:"ql-channel",options:g0,value:O,action:"ql-set-channel"})}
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
            ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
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
            ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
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
            ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${f(X(Math.round(h)))} / tok).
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
              ${x({id:"ql-channel",options:g0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${x({id:"ql-account",options:u,value:I.accountName||"__NONE__",action:"ql-set-account"})}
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
            ${x({id:"ql-channel",options:g0,value:O,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let k=I.adjustKind||"CASHBACK_INTEREST";$=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${c({options:c1,value:k,action:"ql-adjust-kind"})}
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
            ${x({id:"ql-channel",options:g0,value:O,action:"ql-set-channel"})}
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
              ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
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
          ${q2.map((k)=>`<button type="button" data-ql-mode="${f(k.id)}" class="btn btn-sm btn-pill ${n===k.id?"btn-primary":"btn-secondary"}">${f(k.label)}</button>`).join("")}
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
    `}function o1(I,n,u){let i=(O,h)=>{let $=I.querySelector(O);if($)$.value=String(h)};if(n==="COIN_SALE")if(i("#ql-item",u.itemName),i("#ql-cash-out",u.idrCost),u.fxOut>0)i("#ql-mc-in",0),i("#ql-mc-out",u.minecoins);else i("#ql-mc-in",u.minecoins),i("#ql-mc-out",u.minecoins),i("#ql-cap-cost","");else if(n==="MINECOIN_BUY")i("#ql-mc-in",u.minecoins),i("#ql-cash-out",u.idrCost),i("#ql-fx-out",u.fxOut),i("#ql-desc",u.fxOut>0?`Buy ${X(u.minecoins)} Minecoins (BRL)`:`Buy ${X(u.minecoins)} Minecoins`)}function r1(I,n){let u=(i,O)=>{let h=I.querySelector(i);if(h)h.value=String(O)};u("#ql-tok-in",n.tokens),u("#ql-mc-out",n.minecoinsOut),u("#ql-desc",n.description)}function Z0(I,n="COIN_SALE"){let{state:u}=I,i=p0(n),h=yn(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((H)=>H.value!=="__NONE__")?.value||"__NONE__",$={mode:i,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:j2(i,h),paymentChannel:Mn(i),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},k=()=>{let H=l1($);P(H,(z)=>{let V=t(z,(W,j)=>{if(W==="ql-set-account")$.accountName=j;if(W==="ql-set-channel")$.paymentChannel=j});a(z,"ql-adjust-kind",(W)=>{$.adjustKind=W;let j=z.querySelector("#ql-desc");if(j){let N={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};j.value=N[W]||j.value}}),z.querySelector("#ql-set-now")?.addEventListener("click",()=>{let W=T0(new Date().toISOString()),j=z.querySelector("#ql-backdate");if(j)j.value=W;$.backdate=W}),z.querySelectorAll("[data-ql-mode]").forEach((W)=>{W.addEventListener("click",()=>{$.mode=p0(W.getAttribute("data-ql-mode")),$.backdate=z.querySelector("#ql-backdate")?.value||"",$.paymentChannel=Mn($.mode),$.accountName=j2($.mode,h),k()})}),z.querySelectorAll("[data-mc-preset]").forEach((W)=>{W.addEventListener("click",()=>{let j=Dn.find((N)=>N.id===W.getAttribute("data-mc-preset"));if(!j)return;if(o1(z,$.mode,j),$.mode==="COIN_SALE"&&j.fxOut>0){let N=Number($.rates?.minecoinRateIdr)||$0.minecoinRateIdr,A=z.querySelector("#ql-cap-cost");if(A)A.value=String(Math.round(j.minecoins*N))}K(`Applied ${j.label}`,"info")})}),z.querySelectorAll("[data-tok-preset]").forEach((W)=>{W.addEventListener("click",()=>{let j=K2.find((N)=>N.id===W.getAttribute("data-tok-preset"));if(!j)return;r1(z,j),K(`Applied ${j.label}`,"info")})});let y=z.querySelector("#ql-form"),_=z.querySelector("#ql-submit");return y?.addEventListener("submit",async(W)=>{W.preventDefault();let j=(A)=>z.querySelector(A)?.value??"",N;try{N=s1($.mode,{accountName:$.accountName,paymentChannel:$.paymentChannel,adjustKind:$.adjustKind,backdate:j("#ql-backdate"),buyer:j("#ql-buyer"),itemName:j("#ql-item"),description:j("#ql-desc"),recipient:j("#ql-recipient"),cashIn:j("#ql-cash-in"),cashOut:j("#ql-cash-out"),fxIn:j("#ql-fx-in"),fxOut:j("#ql-fx-out"),minecoinsIn:j("#ql-mc-in"),minecoinsOut:j("#ql-mc-out"),tokensIn:j("#ql-tok-in"),tokensOut:j("#ql-tok-out"),capitalCostIdr:j("#ql-cap-cost"),amount:j("#ql-amount")})}catch(A){K(A?.message||"Invalid input","error");return}if(N.type==="GIVEAWAY"&&N.tokensOut<=0&&N.cashOut<=0){K("Enter tokens out or cash out for giveaway","error");return}if(N.type==="OP_COST"&&N.cashOut<=0&&N.minecoinsOut<=0){K("Enter cash out or minecoins out for OP cost","error");return}_.disabled=!0;try{let A=await Q("/api/admin/ledger",N);F();let Y=A?.entry?.orderId||A?.entry?.type||"Entry";if(K(`Saved ${Y}`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(A){K(A?.message||"Failed saving ledger entry","error"),_.disabled=!1}}),V})};k()}var a1=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],t1=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],e1=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function kn(I){let n=String(I??"").trim();if(!n||n==="__NONE__")return null;return n}function nI(I={}){let n=String(I.description??"").trim();if(!n)throw new Error("Description is required");let u=Z2(I.occurredAt),i=String(I.type??"").trim().toUpperCase(),O=String(I.paymentChannel??"").trim().toUpperCase(),h=String(I.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...i?{type:i}:{},description:n,orderId:kn(I.orderId),accountName:Sn(I.accountName),paymentChannel:!O||O==="__NONE__"?null:O,cashIn:M(I.cashIn),cashOut:M(I.cashOut),fxCurrency:!h||h==="__NONE__"?null:h,fxIn:Hn(I.fxIn),fxOut:Hn(I.fxOut),minecoinsIn:M(I.minecoinsIn),minecoinsOut:M(I.minecoinsOut),tokensIn:M(I.tokensIn),tokensOut:M(I.tokensOut),capitalCostIdr:M(I.capitalCostIdr),buyer:kn(I.buyer),recipient:kn(I.recipient),itemName:kn(I.itemName)}}function II(I={}){let n=yn(I.accounts||[],I.wallets||[],"picker"),u=Sn(I.accountName);if(u&&!n.some((H)=>H.value===u))n.push({value:u,label:u});let i=u||"__NONE__",O=I.paymentChannel?String(I.paymentChannel).toUpperCase():"__NONE__",h=I.fxCurrency?String(I.fxCurrency).toUpperCase():"__NONE__",$=I.occurredAtLocal!==void 0?I.occurredAtLocal:T0(I.occurredAt),k=gn.has(I.type)&&Boolean(I.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${f(I.orderId||I.id||"")}</div>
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
              ${x({id:"el-type",options:a1,value:I.type||"OP_COST",action:"el-set-type"})}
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
              ${x({id:"el-fx-currency",options:e1,value:h,action:"el-set-fx-currency"})}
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
              ${x({id:"el-account",options:n,value:i,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${x({id:"el-channel",options:t1,value:O,action:"el-set-channel"})}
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
    `}function G2(I,n,u){let i=gn.has(n.type)&&Boolean(n.orderId);s({title:i?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:i?`Removes "${n.description}" (${w(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${w(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await X0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),K("Ledger entry deleted","info"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function uI(I,n,{onDeletedOrSaved:u}={}){if(!n)return;let{state:i}=I,O={...n,accounts:i.accounts||[],wallets:i.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:T0(n.occurredAt)},h=II(O);P(h,($)=>{let k=t($,(V,y)=>{if(V==="el-set-type")O.type=y;if(V==="el-set-account")O.accountName=y;if(V==="el-set-channel")O.paymentChannel=y;if(V==="el-set-fx-currency")O.fxCurrency=y});$.querySelector("#el-set-now")?.addEventListener("click",()=>{let V=T0(new Date().toISOString()),y=$.querySelector("#el-occurred-at");if(y)y.value=V;O.occurredAtLocal=V}),$.querySelector("#el-delete")?.addEventListener("click",()=>{F(),G2(I,n,u)});let H=$.querySelector("#el-form"),z=$.querySelector("#el-submit");return H?.addEventListener("submit",async(V)=>{V.preventDefault();let y=(W)=>$.querySelector(W)?.value??"",_;try{_=nI({occurredAt:y("#el-occurred-at"),type:O.type,description:y("#el-desc"),orderId:y("#el-order-id"),accountName:O.accountName,paymentChannel:O.paymentChannel,cashIn:y("#el-cash-in"),cashOut:y("#el-cash-out"),fxCurrency:O.fxCurrency,fxIn:y("#el-fx-in"),fxOut:y("#el-fx-out"),minecoinsIn:y("#el-mc-in"),minecoinsOut:y("#el-mc-out"),tokensIn:y("#el-tok-in"),tokensOut:y("#el-tok-out"),capitalCostIdr:y("#el-cap-cost"),buyer:y("#el-buyer"),recipient:y("#el-recipient"),itemName:y("#el-item")})}catch(W){K(W?.message||"Invalid input","error");return}if(z)z.disabled=!0;try{if(await i0(`/api/admin/ledger/${encodeURIComponent(n.id)}`,_),F(),K("Ledger entry updated","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(W){if(K(W?.message||"Failed updating ledger entry","error"),z)z.disabled=!1}}),k})}function iI({tab:I="sync",channels:n={},fromChannel:u="QRIS",toChannel:i="BANK"}={}){let O={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},h=O.BANK+O.QRIS,$=I==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${x({id:"bs-from",options:g0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${x({id:"bs-to",options:g0,value:i,action:"bs-set-to"})}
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
                  ${wn.map((k)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${f(k.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${G(O[k.key])} &middot; ${f(k.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${f(k.key)}"
                            data-bs-channel="${f(k.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${O[k.key]}"
                            aria-label="${f(k.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${G(h)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${G(h)}</strong></span>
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
    `}function l0(I,n="sync"){let u=I.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},i={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},O=()=>{let h=iI({tab:i.tab,channels:u,fromChannel:i.fromChannel,toChannel:i.toChannel});P(h,($)=>{let k=t($,(y,_)=>{if(y==="bs-set-from")i.fromChannel=_;if(y==="bs-set-to")i.toChannel=_});$.querySelectorAll("[data-bs-tab]").forEach((y)=>{y.addEventListener("click",()=>{i.tab=y.getAttribute("data-bs-tab")||"sync",O()})}),$.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{F(),Z0(I,"BANK_ADJUST")});let H=()=>{let y=0;$.querySelectorAll("[data-bs-channel]").forEach((W)=>{y+=Math.max(0,Math.round(Number(W.value)||0))});let _=$.querySelector("#bs-new-total");if(_)_.textContent=G(y)};return $.querySelectorAll("[data-bs-channel]").forEach((y)=>{y.addEventListener("input",H)}),$.querySelector("#bs-sync-form")?.addEventListener("submit",async(y)=>{y.preventDefault();let _={};$.querySelectorAll("[data-bs-channel]").forEach((A)=>{_[A.getAttribute("data-bs-channel")]=A.value});let W=$.querySelector("#bs-sync-note")?.value||"",j=p1(u,_,W);if(j.length===0){K("All balances already match","info"),F();return}let N=$.querySelector("#bs-sync-submit");if(N)N.disabled=!0;try{for(let A of j)await Q("/api/admin/ledger",A);if(F(),K(`Synced ${j.length} channel balance(s)`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(A){if(K(A?.message||"Failed syncing balances","error"),N)N.disabled=!1}}),$.querySelector("#bs-transfer-form")?.addEventListener("submit",async(y)=>{y.preventDefault();let _=$.querySelector("#bs-transfer-amount")?.value,W=$.querySelector("#bs-transfer-note")?.value||"",j;try{j=R1(_,i.fromChannel,i.toChannel,W)}catch(A){K(A?.message||"Invalid transfer input","error");return}let N=$.querySelector("#bs-transfer-submit");if(N)N.disabled=!0;try{for(let A of j)await Q("/api/admin/ledger",A);if(F(),K(`Recorded ${G(Number(_))} transfer`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(A){if(K(A?.message||"Failed recording transfer","error"),N)N.disabled=!1}}),k})};O()}async function w0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")i.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")i.set("type",u.ledgerTypeFilter);if(i.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())i.set("search",u.ledgerSearch.trim());i.set("page",String(u.ledgerPage||1)),i.set("limit","10");let O=await D(`/api/admin/ledger?${i.toString()}`,n);if(u.ledgerEntries=Array.isArray(O.entries)?O.entries:[],u.ledgerPagination=O.pagination||{page:1,limit:10,total:0,totalPages:1},O.rates)u.ledgerRates=O.rates;return O}function OI(I,{readOnly:n=!1}={}){if(!I||I.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return I.map((u)=>{let i=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),O=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,h=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),$=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),k=u.fxCurrency==="TRY"&&O!==0,H=u.fxCurrency==="BRL"&&O!==0,z=b1[u.type]||{label:u.type,cls:"badge-muted"},V=!n&&gn.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${z.cls}">${f(z.label)}</span>
                    ${V?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${f(u.orderId)}</strong>`:""}
                    ${k?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${H?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${f(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${f(w(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${f(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${i>0?"var(--success)":i<0?"var(--danger)":"var(--text-muted)"};">
                  ${f(Tn(i,G))}
                </td>
                <td class="num-right mono" style="color:${H?"var(--success)":"var(--text-muted)"};">
                  ${O===0?"-":`${O>0?"+":"-"}${f(X(Math.abs(O)))} ${f(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${h>0?"var(--accent-text)":h<0?"var(--warning)":"var(--text-muted)"};">
                  ${f(Tn(h,X))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${$>0?"var(--success)":$<0?"var(--danger)":"var(--text-muted)"};">
                  ${f(Tn($,X))}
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
            `}).join("")}function X2(I,n){let u=(n.ledgerSearch||"").trim().toLowerCase(),i=n.ledgerTypeFilter||"ALL",O=i==="ALL"?null:new Set(i.split(",")),h=I.filter((y)=>{if(O&&!O.has(y.type))return!1;if(u){if(![y.description,y.orderId,y.accountName,y.recipient,y.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),$=10,k=h.length,H=Math.max(1,Math.ceil(k/10)),z=Math.min(H,Math.max(1,Number(n.ledgerPage)||1)),V=(z-1)*10;return{entries:h.slice(V,V+10),pagination:{page:z,limit:10,total:k,totalPages:H}}}function C2(I){let{state:n}=I,u=yn(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),i=n.ledgerRates||n.financeSummary?.weightedRates,O=n.ledgerEntries||[],h=d0(O,i),$=M0(n.financeSummary,n.accounts,O),k=n.ledgerMethodTab||"BRAZIL",H=_2(n.orders||[]),z=[{value:"BRAZIL",label:`Brazil Method (Live · ${X(n.ledgerPagination?.total??O.length)})`},{value:"WINDOWS",label:`Windows Bundle (${X(H.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${X(Fn.length)})`}],V=O,y=n.ledgerPagination||{page:1,limit:10,total:0,totalPages:1},_=k==="WINDOWS"||k==="TURKEY";if(k==="WINDOWS"){let W=X2(H,n);V=W.entries,y=W.pagination}else if(k==="TURKEY"){let W=X2(Fn,n);V=W.entries,y=W.pagination}return`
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
              ${U.refresh}<span>${n.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${U.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${X($.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${G($.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${f(Number($.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${G($.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${X($.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${G($.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${X($.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${G($.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${X($.totalCostumeTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${G($.costumeTokensIdr)} &middot; 310 MC/tok</div>
            </div>
          </div>
        </div>

        ${h?`<div class="grid-4">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL</span>
                       <strong class="mono" style="color:var(--success);">${G(h.brlRateIdr)}</strong>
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
            ${c({options:z,value:k,action:"ledger-method-tab"})}
          </div>

          ${k==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:k==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${x({id:"ledger-account",options:u,value:n.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${d({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-type">
              ${c({options:m1,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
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
                ${OI(V,{readOnly:_})}
              </tbody>
            </table>
          </div>

          ${p({page:y.page,totalPages:y.totalPages,total:y.total,pageSize:y.limit||10,action:"ledger-page",label:"entries",prevId:"btn-ledger-prev",nextId:"btn-ledger-next"})}
          </div>
        </div>
      </div>
    `}function Q2(I,n){let u=I.querySelector("#ledger-view-root");if(!u)return()=>{};let i=null,O=async()=>{let k=typeof document!=="undefined"?document.activeElement:null,H=k?.id==="ledger-search-input",z=H?k.selectionStart:null,V=H?k.selectionEnd:null;n.state.ledgerLoading=!0;try{await w0(n)}catch(y){K(y?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),H){let y=I.querySelector("#ledger-search-input");if(y){if(y.focus(),z!==null&&V!==null)y.setSelectionRange(z,V)}}}},h=t(u,(k,H)=>{if(k==="set-ledger-account")n.state.ledgerAccountFilter=H,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),O()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{Z0(n,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{l0(n,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{s({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let k of W2)await Q("/api/admin/ledger",k);if(K("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await O()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{O()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),O()}),a(u,"ledger-method-tab",(k)=>{n.state.ledgerMethodTab=k||"BRAZIL",n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),n.render()}),a(u,"ledger-type",(k)=>{if(n.state.ledgerTypeFilter=k,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(k)=>{if(n.state.ledgerSearch=k.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let H=k.target.selectionStart,z=k.target.selectionEnd;n.render();let V=I.querySelector("#ledger-search-input");if(V){if(V.focus(),H!==null&&z!==null)V.setSelectionRange(H,z)}return}clearTimeout(i),i=setTimeout(()=>{O()},280)}),W0(u,"ledger-page",(k)=>{if(k===(n.state.ledgerPage||1))return;if(n.state.ledgerPage=k,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-ledger-edit"),z=(n.state.ledgerEntries||[]).find((V)=>V.id===H);if(!z)return;uI(n,z,{onDeletedOrSaved:O})})}),u.querySelectorAll("[data-ledger-del]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-ledger-del"),z=(n.state.ledgerEntries||[]).find((V)=>V.id===H);if(!z)return;G2(n,z,O)})}),()=>{clearTimeout(i),h()}}var r0=$0;function V0(I){return Number(I||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Pn(I,n,u,i){let O=Math.max(1,Math.min(500,Math.round(Number(I)||5))),h=Math.max(1000,Math.round(Number(u)||Vn.baseTokenPriceIdr)),$=i===""||i===null||i===void 0?Vn.discountPercent:Number(i),k=Number.isFinite($)?Math.max(0,Math.min(90,Math.round($*10)/10)):Vn.discountPercent,H=Math.round(h*(1-k/100)),z=Number(n)||r0.tokenRateIdr,V=O*h,y=O*H,_=Math.round(y*0.9),W=Math.round(O*z),j=y-W,N=y>0?Math.round(j/y*100):0;return{cleanQty:O,cleanBasePrice:h,cleanDiscount:k,unitSellPrice:H,effectiveRate:z,baseTotal:V,finalPrice:y,specialPrice:_,capitalCost:W,estProfit:j,estMargin:N}}function x2(I){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${G(I.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${G(I.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${I.cleanDiscount}%)</span><strong>${G(I.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${G(I.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${f(V0(I.effectiveRate))}/tok)</span><span>${G(I.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${I.estProfit>=0?"var(--success)":"var(--danger)"};">${G(I.estProfit)} (${I.estMargin}%)</strong></div>
    `}function F2(I,n){let u=(I||[]).find(($)=>$.month===n)||(I||[])[0]||{month:"No Data",netProfit:0},i=Number(u.netProfit)||0,O=i>0?Math.round(i*0.7):0,h=i-O;return{month:u.month,net:i,prive70:O,retained30:h}}function T2(I){return`
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:3px;">${G(I.prive70)}</div>
      </div>
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--info);margin-top:3px;">${G(I.retained30)}</div>
      </div>
    `}function _0(I){return J2(I?.financeSummary||null,I?.orders||[],I?.financeRange||"all",{brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:I?.ledgerEntries||[]})}var L2=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],$I=[{key:"pnl",label:"P&L, Ratios & Matrix"},{key:"wallets",label:"Wallets & Stock"},{key:"ledger",label:"Cash Ledger"},{key:"calc",label:"Calculators"}],hI=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],fI=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function zI(I="all"){return{range:I,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function U2(I){if(I>=1e6)return`${(I/1e6).toFixed(1)}M`;if(I>=1000)return`${Math.round(I/1000)}k`;return String(Math.round(I))}function VI(I,n){if(!I||I.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&I[n])return{...I[n],idx:n};let u=0;for(let i=1;i<I.length;i++)if((I[i].revenue||0)>=(I[u].revenue||0))u=i;return{...I[u],idx:u}}function D2(I){let n=Number(I.revenue)||0,u=Number(I.netProfit)||0,i=n>0?Math.round(u/n*100):0;return`
      <span><strong>${f(I.label)}</strong> &middot; ${X(I.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${G(n)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${G(u)}</strong> (${i}%)</span>
      </span>
    `}function kI(I,n){let u=Array.isArray(I)&&I.length>0?I:[{label:"-",revenue:0,netProfit:0,sales:0}],i=Math.max(1e5,...u.map((j)=>Math.max(0,Number(j.revenue)||0))),O=u.length>14?30:48,h=Math.max(520,62+u.length*O),$=198,k=48,H=30,z=152,V=(h-48-12)/u.length,y=Math.max(6,Math.min(15,Math.floor(V*0.34))),_=Math.max(24,Math.floor(V*0.92)),W=VI(u,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${h} 198" style="width:100%;min-width:${Math.min(h,500)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${h-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${h-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${h-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${f(U2(i))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${f(U2(i/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((j,N)=>{let A=48+V*N+V/2,Y=Math.max(0,Number(j.revenue)||0),E=Number(j.netProfit)||0,q=Y>0?Math.max(6,Math.round(Y/i*152)):3,Z=E>0?Math.max(6,Math.round(E/i*152)):3,C=W.idx===N&&n!==null&&n!==void 0,R=E<0?"var(--danger)":"var(--accent)";return`
                      <g data-chart-idx="${N}" style="cursor:pointer;">
                        <rect data-chart-bg="${N}" x="${A-_/2}" y="10" width="${_}" height="162" rx="8" fill="${C?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${A-y-1.5}" y="${166-q}" width="${y}" height="${q}" rx="4" fill="var(--border-strong)" opacity="${Y>0?0.95:0.25}"/>
                        <rect x="${A+1.5}" y="${166-Z}" width="${y}" height="${Z}" rx="4" fill="${R}" opacity="${E!==0?0.95:0.25}"/>
                        <text x="${A}" y="190" text-anchor="middle" fill="${C?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${f(j.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${D2(W)}
        </div>
      </div>
    `}async function R0(I,n={}){let{state:u}=I,i=u.financeRange||"all",O=await D(`/api/admin/finance/summary?range=${encodeURIComponent(i)}`,n);if(O.summary){u.financeSummary=O.summary,u.ledgerRates=O.summary.weightedRates||u.ledgerRates;let h=O.summary.monthlyMatrix||[];if(h.length>0&&(!u.priveMonth||!h.some(($)=>$.month===u.priveMonth)))u.priveMonth=h[0].month}return O}async function o0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(i.set("range",u.financeRange||"all"),i.set("category",u.txCategoryFilter||"ALL"),i.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())i.set("search",u.txSearch.trim());i.set("page",String(u.txPage||1)),i.set("limit","10");let O=await D(`/api/admin/finance/transactions?${i.toString()}`,n);return u.txItems=Array.isArray(O.items)?O.items:[],u.txPagination=O.pagination||{page:1,limit:10,total:0,totalPages:1},O}function M2(I){let{state:n}=I,u=n.financeRange||"all",i=Boolean(n.brazilEraOnly),O=_0(n),h=O?.performance||zI(u),$=O?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Revenue vs Net Profit</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${i?"btn-primary":"btn-secondary"}" style="min-height:26px;padding:2px 10px;font-size:11px;">
                ${i?"Brazil Era Only · Show All":"All Methods · Filter Brazil"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${f(h.label)} &middot; Grouped comparison</div>
          </div>
          <div class="recessed no-scrollbar" data-scroll-preserve="sales-perf-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${L2.map((k)=>{let H=u===k.key;return`<button type="button" data-set-range="${k.key}" aria-pressed="${H?"true":"false"}" class="btn btn-sm btn-pill ${H?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${k.label}</button>`}).join("")}
          </div>
        </div>

        ${kI($,n.activeChartIdx)}
      </div>
    `}function vn(I,n,u){I.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),I.querySelectorAll("[data-set-range]").forEach((O)=>{O.addEventListener("click",async()=>{let h=O.getAttribute("data-set-range");if(!h||h===n.state.financeRange)return;n.state.financeRange=h,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let $=[R0(n)];if(typeof u==="function")$.push(u());await Promise.all($)}catch($){K($?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let i=(O)=>{let h=_0(n.state)?.chartBuckets||[];if(!h[O])return;n.state.activeChartIdx=O;let $=I.querySelector("#chart-readout-bar");if($)$.innerHTML=D2({...h[O],idx:O});I.querySelectorAll("[data-chart-bg]").forEach((k)=>{let H=Number(k.getAttribute("data-chart-bg"));k.setAttribute("fill",H===O?"var(--accent-soft)":"transparent")})};I.querySelectorAll("[data-chart-idx]").forEach((O)=>{let h=Number(O.getAttribute("data-chart-idx"));O.addEventListener("click",()=>i(h)),O.addEventListener("mouseenter",()=>i(h))})}function HI(I,n){let u=n?.channels||{QRIS:0,BANK:0},i=Number(u.BANK)||0,O=Number(u.QRIS)||0,h=Number(n?.bankBalance)||0,$=h>0?Math.round(i/h*100):0,k=h>0?Math.round(O/h*100):0,H=Number(n?.assetValuation?.totalIdr)||0,z=M0(n,I.accounts,I.ledgerEntries),V=Boolean(n)&&Math.round(h)===0;return`
      <div class="grid-3">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">m-Banking (Primary)</span>
            <span class="badge badge-muted mono">BANK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${G(i)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${$}% of liquid cash</span>
            <span class="mono" style="color:var(--success);">Cashback +${G(n?.cashbackInterest||0)}</span>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">GoPay Merchant</span>
            <span class="badge badge-accent mono">QRIS · Auto 07:05 WIB</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${G(O)}</div>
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
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;color:var(--warning);">${G(H||z.totalValueIdr)}</div>
          <div class="mono truncate" style="font-size:12px;color:var(--text-muted);">
            ${X(z.totalTokens)} tok${z.totalCostumeTokens>0?` + ${X(z.totalCostumeTokens)} cos`:""} &middot; ${X(z.totalMinecoins)} MC &middot; R$ ${f(V0(z.totalBrl))}
          </div>
        </div>
      </div>

      ${V?`<div class="surface" style="padding:12px 16px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                   <span style="color:var(--text-secondary);">
                     <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced yet.
                   </span>
                   <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                 </div>`:""}
    `}function yI(I){let n=I?.eraBreakdown?.eras||[{...e.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...e.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...e.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[n[2],n[1],n[0]].filter(Boolean),i=I?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL &middot; QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(i?.salesCount>0)&&i?`<span class="badge badge-success mono">All Time: ${X(i.salesCount)} orders &middot; ${G(i.grossRevenue)} &middot; ${i.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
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
                        <strong class="mono">${X(h.salesCount)} &middot; ${X(h.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${G(h.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${G(h.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${h.grossProfit>=0?"var(--success)":"var(--danger)"};">${G(h.grossProfit)} (${h.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${K0.rowsCount} rows &middot; ${K0.startDate} to ${K0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${G(K0.closingCashIdr)}</strong> &middot;
            Prive ${G(K0.priveIdr)} &middot;
            OP ${G(K0.opCostIdr)} &middot;
            Cashback ${G(K0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function NI(I){let n=I?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(I?.capitalInjected)||0;return`
      <div class="surface" style="padding:18px;">
        <h3 style="margin:0 0 12px;font-size:15px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${n.roi}%`:"INFINITE",sub:u>0?`On ${G(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${n.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--info)"},{label:"Avg Order Value",val:G(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((O)=>`
                    <div class="recessed" style="padding:12px 14px;">
                      <div style="font-size:12px;color:var(--text-muted);">${f(O.label)}</div>
                      <div class="mono" style="font-size:16px;font-weight:900;color:${O.color};margin-top:3px;">${f(O.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${f(O.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function AI(I){let n=(I?.categories||[]).filter((i)=>i.code==="HIVE"||i.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((i)=>`
                  <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${i.code==="HIVE"?"badge-accent":"badge-info"}">${f(i.code)}</span>
                        <strong style="font-size:14.5px;">${f(i.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${X(i.salesCount)} sales &middot; ${i.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:22px;font-weight:900;">${G(i.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:8px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${G(i.capitalCost)}</span>
                      <strong style="color:var(--success);">+${G(i.grossProfit)} (${i.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function YI(I){let n=I?.monthlyMatrix||[];return`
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
                                    <td style="font-family:var(--font-sans);font-weight:700;">${f(u.month)} (${X(u.sales)})</td>
                                    <td class="num-right">${G(u.grossRevenue)}</td>
                                    <td class="num-right" style="color:var(--danger);">${G(u.opCost)}</td>
                                    <td class="num-right" style="color:${u.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${G(u.netProfit)}</td>
                                    <td class="num-right"><strong>${u.marginPercent}%</strong></td>
                                  </tr>
                                `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function EI(I,n){let u=n?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]},i=m(u.items||[],I.opExpPage||1,10);return I.opExpPage=i.page,`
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
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--danger);margin-top:2px;">${G(u.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${X(u.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${G(u.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:15px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${X(u.tokenWriteOffTokens)} tok (${u.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${G(n?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${i.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div data-anim-panel="op-exp-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:6px;">
                    ${i.items.map((O)=>`
                              <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${O.type==="OP_COST"?"badge-danger":"badge-warning"}">${O.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${f(O.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${f(w(O.occurredAt))}
                                    ${O.accountName?` &middot; ${f(O.accountName)}`:""}
                                    ${O.recipient?` &middot; &rarr; ${f(O.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${G(O.costIdr)}</strong>
                                  ${O.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${X(O.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                     </div>
                     ${p({page:i.page,totalPages:i.totalPages,total:i.total,pageSize:10,action:"op-exp-page",label:"expenses",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function WI(I,n){let u=I.txItems||[],i=I.txPagination||{page:1,limit:25,total:0,totalPages:1},O=n?.weightedRates,h=O&&!f0(O)?Number(O.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${c({options:hI,value:I.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${x({id:"tx-method",options:fI,value:I.txMethodFilter||"ALL",action:"set-tx-method"})}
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map(($)=>{let H=$.category==="HIVE"?q0({id:$.orderId,createdAt:$.occurredAt,tokenCost:$.tokenCost,totalNominal:$.grossRevenue},h):null,z=H?H.cogsIdr:$.capitalCostIdr,V=H?H.profitIdr:$.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${f($.orderId)}</strong>
                                        <span class="badge ${$.category==="HIVE"?"badge-accent":"badge-success"}">${f($.category)}</span>
                                        ${H?`<span class="badge ${H.era.badgeCls}">${f(H.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${f(w($.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${f($.buyer)}</strong>
                                      ${$.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${f($.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${f($.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${$.accountName?f($.accountName):"-"}
                                        ${$.tokenCost>0?` &middot; ${X($.tokenCost)} tok`:""}
                                        ${$.minecoinsOut>0?` &middot; ${X($.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${f($.paymentChannel)}</td>
                                    <td class="num-right mono">${G($.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${G(z)}</td>
                                    <td class="num-right mono" style="color:${V>=0?"var(--success)":"var(--danger)"};font-weight:800;">${G(V)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        ${p({page:i.page,totalPages:i.totalPages,total:i.total,pageSize:i.limit||10,action:"tx-page",label:"transactions",prevId:"btn-tx-prev",nextId:"btn-tx-next"})}
        </div>
      </div>
    `}function _I(I,n){let u=n?.accountWallets||(I.accounts||[]).filter((V)=>V.status!=="RETIRED"&&V.status!=="BANNED").map((V)=>({id:V.id,gamertag:V.gamertag,status:V.status,brl:0,tryHist:0,minecoins:0,tokens:V.tokenBalance||0,costumeTokens:V.costumeTokens||0})),i=n?.weightedRates||r0,O=M0(n,I.accounts,I.ledgerEntries),h=Number(i.costumeTokenRateIdr)||Number(O.rates?.costumeTokenRateIdr)||Math.round(310*(Number(i.minecoinRateIdr)||r0.minecoinRateIdr)*100)/100,$=n?.assetValuation||{minecoinsCount:O.totalMinecoins,minecoinsIdr:O.minecoinsIdr,tokensCount:O.totalTokens,tokensIdr:O.tokensIdr,costumeTokensCount:O.totalCostumeTokens,costumeTokensIdr:O.costumeTokensIdr,brlCount:O.totalBrl,brlIdr:O.brlIdr,totalIdr:O.totalValueIdr},k=Number.isFinite(Number($.costumeTokensCount))?Number($.costumeTokensCount):O.totalCostumeTokens,H=Number.isFinite(Number($.costumeTokensIdr))?Number($.costumeTokensIdr):Math.round(k*h),z=Number($.minecoinsIdr||0)+Number($.tokensIdr||0)+H+Number($.brlIdr||0);return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <h3 style="margin:0;font-size:15.5px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
              <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${X(O.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
            </div>
            <span class="badge badge-accent mono">Total Stock: ${G(O.totalValueIdr)}</span>
          </div>
          <div class="grid-4">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${f(V0(O.totalBrl))}</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${G(O.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--warning);margin-top:2px;">${X(O.totalMinecoins)} MC</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${G(O.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${X(O.totalTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${G(O.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${X(O.totalCostumeTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${G(O.costumeTokensIdr)} &middot; 310 MC/tok</div>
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
                                      ${I0(V.status)}
                                    </div>
                                    <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                      TRY Hist: ${X(V.tryHist)}
                                    </span>
                                  </div>
                                  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${f(V0(V.brl))}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${X(V.minecoins)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${X(V.tokens)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${X(V.costumeTokens)}</div>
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
                <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${X($.minecoinsCount)} &times; Rp ${f(V0(i.minecoinRateIdr))})</span></span>
                <strong class="mono">${G($.minecoinsIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${X($.tokensCount)} &times; Rp ${f(V0(i.tokenRateIdr))})</span></span>
                <strong class="mono" style="color:var(--accent-text);">${G($.tokensIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Costume Gift Tokens <span class="mono" style="color:var(--text-muted);">(${X(k)} &times; Rp ${f(V0(h))} &middot; 310 MC)</span></span>
                <strong class="mono" style="color:var(--accent-text);">${G(H)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${f(V0($.brlCount))} &times; Rp ${f(V0(i.brlRateIdr))})</span></span>
                <strong class="mono" style="color:var(--success);">${G($.brlIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;color:var(--text-muted);">
                <span>TRY Rate (Archived History)</span>
                <strong class="mono">${i.tryRateIdr!==null&&i.tryRateIdr!==void 0?`Rp ${f(V0(i.tryRateIdr))}`:"Archived"}</strong>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
              <span style="font-weight:700;">Total Live Asset Value</span>
              <strong class="mono" style="font-size:17px;color:var(--warning);">${G(z)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function JI(I,n){let u=n?.monthlyMatrix||[],i=n?.weightedRates?.tokenRateIdr||r0.tokenRateIdr,O=Pn(I.calcTokenQty,i,I.calcBaseTokenPrice,I.calcDiscountPercent),h=F2(u,I.priveMonth),$=u.length>0?u.map((k)=>({value:k.month,label:`${k.month} · Net ${G(k.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
      <div class="grid-2">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Price Calculator</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${G(O.unitSellPrice)} / tok (-${O.cleanDiscount}%)</span>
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
            ${x2(O)}
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Safe owner draw vs retained operating capital by month</div>
          </div>
          ${x({id:"prive-month",options:$,value:h.month,action:"set-prive-month"})}
          <div id="prive-calc-results" class="grid-2" style="gap:10px;">
            ${T2(h)}
          </div>
          <div class="recessed" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
            <span style="color:var(--text-muted);">Total Prive Drawn (All Time)</span>
            <strong class="mono" style="color:var(--warning);">${G(n?.totalWithdrawn||0)}</strong>
          </div>
        </div>
      </div>
    `}function g2(I){let{state:n}=I,u=_0(n),i=n.financeSubTab||"pnl",O=n.financeRange||"all";return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Treasury Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Finance &amp; Treasury</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">
              Bank / Cash Balance <strong class="mono" style="color:var(--text-primary);">${G(u?.bankBalance||0)}</strong> &middot;
              Business Net Worth <strong class="mono" style="color:var(--success);">${G(u?.netWorth||0)}</strong> &middot;
              Capital Injected <strong class="mono">${G(u?.capitalInjected||0)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Reconcile Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay</button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-secondary btn-pill">${U.plus}<span>Quick Log</span></button>
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${U.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <!-- Dedicated Wise Bank & Inventory Cards -->
        ${HI(n,u)}

        <!-- Finance Sub-Tabs -->
        <div class="subtab-strip no-scrollbar" data-scroll-preserve="finance-subtabs" role="tablist" aria-label="Finance sections">
          ${$I.map((h)=>{let $=i===h.key;return`<button type="button" role="tab" aria-selected="${$?"true":"false"}" data-finance-subtab="${h.key}" class="subtab-pill ${$?"is-active":""}">${f(h.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${i==="pnl"?`
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                    <div style="font-size:12.5px;color:var(--text-muted);">
                      Accounting range: <strong style="color:var(--text-primary);">${f(u?.performance?.label||O)}</strong>
                    </div>
                    <div class="surface no-scrollbar" data-scroll-preserve="finance-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
                      ${L2.map((h)=>{let $=O===h.key;return`<button type="button" data-set-range="${h.key}" aria-pressed="${$?"true":"false"}" class="btn btn-sm btn-pill ${$?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${h.label}</button>`}).join("")}
                    </div>
                  </div>
                  ${NI(u)}
                  ${AI(u)}
                  ${yI(u)}
                  ${YI(u)}
                  ${EI(n,u)}
                  ${WI(n,u)}
                `:i==="wallets"?_I(n,u):i==="ledger"?C2(I):JI(n,u)}
        </div>
      </div>
    `}function w2(I,n){let u=I.querySelector("#finance-view-root");if(!u)return()=>{};let i=null,O=()=>{},h=async()=>{let z=typeof document!=="undefined"?document.activeElement:null,V=z?.id==="tx-search-input",y=V?z.selectionStart:null,_=V?z.selectionEnd:null;n.state.txLoading=!0;try{await o0(n)}catch(W){K(W?.message||"Failed loading transactions","error")}finally{if(n.state.txLoading=!1,n.render(),V){let W=I.querySelector("#tx-search-input");if(W){if(W.focus(),y!==null&&_!==null)W.setSelectionRange(y,_)}}}};u.querySelectorAll("[data-finance-subtab]").forEach((z)=>{z.addEventListener("click",async()=>{let V=z.getAttribute("data-finance-subtab")||"pnl";if(V===(n.state.financeSubTab||"pnl"))return;if(n.state.financeSubTab=V,n.pushHistoryState?.(),n.render(),V==="ledger"&&(n.state.ledgerEntries||[]).length===0)try{await w0(n),n.render()}catch{}})}),vn(u,n,()=>o0(n));let $=t(u,(z,V)=>{if(z==="set-tx-method")n.state.txMethodFilter=V,n.state.txPage=1,n.markPanelChange?.("tx-list"),h();else if(z==="set-prive-month"){n.state.priveMonth=V;let y=F2(_0(n.state)?.monthlyMatrix||[],V),_=u.querySelector("#prive-calc-results");if(_)_.innerHTML=T2(y)}});a(u,"tx-category",(z)=>{n.state.txCategoryFilter=z,n.state.txPage=1,n.markPanelChange?.("tx-list"),h()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([R0(n),o0(n),w0(n)]),K("Finance & Treasury synced","success")}catch(z){K(z?.message||"Failed syncing finance","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((z)=>{z.addEventListener("click",()=>{Z0(n,z.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((z)=>{z.addEventListener("click",()=>{l0(n,z.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#tx-search-input")?.addEventListener("input",(z)=>{n.state.txSearch=z.target.value,n.state.txPage=1,clearTimeout(i),i=setTimeout(()=>{h()},280)}),W0(u,"tx-page",(z)=>{if(z===(n.state.txPage||1))return;n.state.txPage=z,n.markPanelChange?.("tx-list"),h()}),W0(u,"op-exp-page",(z)=>{if(z===(n.state.opExpPage||1))return;n.state.opExpPage=z,n.markPanelChange?.("op-exp-list"),n.render()});let k=(z,V,y)=>{let _=_0(n.state)?.weightedRates?.tokenRateIdr||r0.tokenRateIdr,W=Pn(z??n.state.calcTokenQty,_,V??n.state.calcBaseTokenPrice,y??n.state.calcDiscountPercent);n.state.calcTokenQty=W.cleanQty,n.state.calcBaseTokenPrice=W.cleanBasePrice,n.state.calcDiscountPercent=W.cleanDiscount;let j=u.querySelector("#calc-token-qty");if(j&&Number(j.value)!==W.cleanQty)j.value=String(W.cleanQty);let N=u.querySelector("#calc-rate-badge");if(N)N.textContent=`${G(W.unitSellPrice)} / tok (-${W.cleanDiscount}%)`;let A=u.querySelector("#price-calc-results");if(A)A.innerHTML=x2(W)};u.querySelectorAll("[data-qty-step]").forEach((z)=>{z.addEventListener("click",()=>{let V=Number(z.getAttribute("data-qty-step"))||0;k((Number(n.state.calcTokenQty)||5)+V)})});let H=u.querySelector("#calc-token-qty");if(H?.addEventListener("input",(z)=>{let V=Number(z.target.value);if(!Number.isFinite(V)||V<1)return;k(V)}),H?.addEventListener("blur",()=>{k(n.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",(z)=>{let V=Number(z.target.value);if(!Number.isFinite(V)||V<1000)return;k(n.state.calcTokenQty,V,n.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",(z)=>{let V=Number(z.target.value);if(!Number.isFinite(V)||V<0||V>90)return;k(n.state.calcTokenQty,n.state.calcBaseTokenPrice,V)}),(n.state.financeSubTab||"pnl")==="ledger")O=Q2(u,n)||(()=>{});return()=>{clearTimeout(i),$(),O()}}var S2=10;function jI(I,n=[]){if(!I||!Array.isArray(n))return!1;return n.some((u)=>u?.type==="PRIVE"&&(u.orderId===I||String(u.description||"").includes(I)))}function P2(I,n,u){let i=String(n||"").trim();if(!i)return u;if(!I||i.includes(I))return i;return`${i} (${I})`}var XI=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function c0(I){if(!I)return!1;return I.status==="REFUND_REQUESTED"||Boolean(I.refundRequestedAt)&&I.status!=="REFUNDED"&&I.status!=="SUCCESS"}function B2(I){if(!I)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(I.status)||c0(I)}function a0(I=[]){return I.filter(B2).length}var v2={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function d2(I){let n=[I0(I.status)];if(c0(I)&&I.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function qI(I){let n=I.orderFilter||"ALL",u=(I.orderSearch||"").trim().toLowerCase(),i=I.orderSort||"NEEDS_FIRST";return[...I.orders.filter((h)=>{if(n==="NEEDS_ACTION"){if(!B2(h))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(h.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(h.status))return!1}else if(n==="REFUND_REQUESTED"){if(!c0(h))return!1}else if(n!=="ALL"&&h.status!==n)return!1;if(u){if(![h.id,h.gamertag,h.itemName,h.platformUserId,h.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((h,$)=>{let k=new Date(h.createdAt||0).getTime()||0,H=new Date($.createdAt||0).getTime()||0;if(i==="HIGHEST")return(Number($.totalNominal)||0)-(Number(h.totalNominal)||0)||H-k;if(i==="NEEDS_FIRST"){let z=c0(h)&&h.status!=="REFUND_REQUESTED"?2:v2[h.status]||9,V=c0($)&&$.status!=="REFUND_REQUESTED"?2:v2[$.status]||9;return z-V||H-k}return H-k})}function KI(I,n={}){let u=[],i=I.status,O=jI(I.id,n.ledgerEntries);if(i==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${f(I.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${f(I.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${f(I.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="retry" data-order-id="${f(I.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${f(I.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${f(I.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((c0(I)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(i))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(i))u.push(`<button type="button" data-order-act="refund" data-order-id="${f(I.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="cancel" data-order-id="${f(I.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(i==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),O)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(I.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${f(I.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function p2(I){let n=I?.ledgerEntries||[],u=I?.ledgerRates||I?.financeSummary?.weightedRates;if(n.length>0)return d0(n,u).tokenRateIdr;if(!u||f0(u))return null;return Number(u.tokenRateIdr)||null}function Bn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function Nn(I,n){if(!I||!n)return"";let u=new Date(I).getTime(),i=new Date(n).getTime();if(!Number.isFinite(u)||!Number.isFinite(i)||i<u)return"";let O=Math.round((i-u)/1000);if(O<60)return`+${O}s`;let h=Math.floor(O/60),$=O%60;if(h<60)return $>0?`+${h}m ${$}s`:`+${h}m`;return`+${Math.floor(h/60)}h ${h%60}m`}function R2(I){if(!I)return!1;if(I.initialFailureReason)return!0;return(Array.isArray(I.retryHistory)?I.retryHistory:[]).some((u)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(u?.type||"").toUpperCase()))}function ZI(I){let n=String(I?.type||"").toUpperCase(),u=I?.actor?` · ${I.actor}`:"";if(n==="PAID")return{label:`Paid${u}`,color:"var(--info)"};if(n==="GIFTING_STARTED")return{label:"Gifting Started",color:"var(--accent-text)"};if(n==="FAILED")return{label:`Failed${u}`,color:"var(--danger)"};if(n==="ADMIN_RETRY")return{label:"Admin Manual Retry",color:"var(--warning)"};if(n==="BUYER_RETRY")return{label:"Buyer Self-Retry",color:"var(--warning)"};if(n==="GAMERTAG_UPDATED")return{label:`Gamertag Updated${u}`,color:"var(--purple)"};if(n==="MANUAL_COMPLETE")return{label:"Completed Manually (Admin)",color:"var(--success)"};if(n==="COMPLETED")return{label:"Gifting Completed",color:"var(--success)"};return{label:n||"Event",color:"var(--text-secondary)"}}function GI(I){let n=I.paidAt||I.payments?.[0]?.receivedAt||null,u=I.giftingStartedAt||null,i=I.completedAt||null;return`
      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="font-weight:800;font-size:12px;color:var(--text-primary);">Order Lifecycle Timeline</div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${[{label:"Created",ts:I.createdAt,gap:"",done:Boolean(I.createdAt),tone:"var(--text-primary)",extra:I.buyerGamertag&&I.buyerGamertag.toLowerCase()!==String(I.gamertag||"").toLowerCase()?`Buyer: ${I.buyerGamertag}`:""},{label:"Paid At",ts:n,gap:Nn(I.createdAt,n),done:Boolean(n),tone:"var(--info)",extra:""},{label:"Gifting",ts:u,gap:Nn(n||I.createdAt,u),done:Boolean(u),tone:"var(--accent-text)",extra:I.fulfilledAccountGamertag?`Bot: ${I.fulfilledAccountGamertag}`:""},{label:I.status==="REFUNDED"?"Refunded At":I.status==="CANCELLED"?"Cancelled At":"Completed At",ts:I.status==="REFUNDED"?I.refundedAt:I.status==="CANCELLED"?I.cancelledAt:i,gap:i&&n?`${Nn(n,i)} total`:i&&u?Nn(u,i):"",done:Boolean(i||I.refundedAt||I.cancelledAt),tone:I.status==="REFUNDED"||I.status==="CANCELLED"?"var(--danger)":"var(--success)",extra:""}].map((h)=>`
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                        <span style="width:8px;height:8px;border-radius:99px;flex-shrink:0;background:${h.done?h.tone:"var(--border-strong)"};"></span>
                        <span style="font-weight:700;color:${h.done?"var(--text-primary)":"var(--text-muted)"};">${f(h.label)}</span>
                        ${h.extra?`<span class="mono" style="font-size:11px;color:var(--text-muted);">(${f(h.extra)})</span>`:""}
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                        ${h.gap?`<span class="badge badge-muted mono" style="font-size:10px;padding:1px 6px;">${f(h.gap)}</span>`:""}
                        <span class="mono" style="color:${h.done?"var(--text-secondary)":"var(--text-muted)"};">${h.ts?f(Bn(h.ts)):"Pending"}</span>
                      </div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function CI(I){let n=Array.isArray(I.retryHistory)?I.retryHistory:[],u=Boolean(I.initialFailureReason),i=n.some((h)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(h?.type||"").toUpperCase()));if(!u&&!i)return"";return`
      <div style="padding:12px;border-radius:14px;background:var(--warning-soft);border:1px solid rgba(251,191,36,0.3);display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong style="color:var(--warning);font-size:12.5px;">
            ${I.status==="SUCCESS"?"Initial Failure Preserved (Recovered After Retry)":"Failure &amp; Retry Audit"}
          </strong>
          ${I.initialFailedAt?`<span class="mono" style="font-size:11px;color:var(--text-secondary);">First failed: ${f(Bn(I.initialFailedAt))}</span>`:""}
        </div>
        ${u?`<div style="padding:8px 10px;border-radius:10px;background:var(--bg-surface);color:var(--text-primary);font-size:12px;">
                     <span style="color:var(--danger);font-weight:700;">Initial Failure:</span> ${f(I.initialFailureReason)}
                   </div>`:""}
        ${n.length>0?`<div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px solid rgba(251,191,36,0.2);">
                     ${n.map((h)=>{let $=ZI(h),k=h.fromGamertag&&h.toGamertag&&h.fromGamertag!==h.toGamertag?` (${h.fromGamertag} → ${h.toGamertag})`:"",H=h.accountGamertag?` via ${h.accountGamertag}`:"";return`
                               <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                                 <div style="min-width:0;">
                                   <strong style="color:${$.color};">${f($.label)}${f(k)}${f(H)}</strong>
                                   ${h.reason?`<div style="color:var(--text-secondary);font-size:11.5px;margin-top:1px;">${f(h.reason)}</div>`:""}
                                 </div>
                                 <span class="mono" style="font-size:11px;color:var(--text-muted);flex-shrink:0;">${f(Bn(h.at))}</span>
                               </div>
                             `}).join("")}
                   </div>`:""}
      </div>
    `}function c2(I,n){if(!I)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(n.orderActionSilent),i=q0(I,p2(n)),O=R2(I)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(I.status||"").toUpperCase());return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${f(I.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${f(I.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          ${O?'<span class="badge badge-warning">RETRIED</span>':""}
          <span class="badge ${i.era.badgeCls}">${f(i.era.shortLabel)}</span>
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
          <strong class="mono">${G(I.totalNominal)}</strong>
        </div>
        ${I.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${f(I.voucherCode)} (-${G(I.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(I.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${f(i.sourceLabel)})</span>
          <span class="mono">${G(i.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${i.profitIdr>=0?"var(--success)":"var(--danger)"};">${G(i.profitIdr)} (${i.marginPercent}%)</strong>
        </div>
      </div>

      ${GI(I)}
      ${CI(I)}

      ${I.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Current Failure: ${f(I.failureReason)}</div>`:""}
      ${I.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${f(w(I.refundRequestedAt))}): ${f(I.refundRequestedReason)}</div>`:""}
      ${I.refundNote||I.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${I.refundNote?`Refund Note: ${f(I.refundNote)}`:`Cancel Reason: ${f(I.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${d({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${KI(I,n)}
      </div>
    `}function m2(I){let n=qI(I),u=m(n,I.orderPage||1,S2);I.orderPage=u.page;let i=u.items,O=i.find(($)=>$.id===I.selectedOrderId)||n.find(($)=>$.id===I.selectedOrderId)||i[0]||null;if(O&&I.selectedOrderId!==O.id)I.selectedOrderId=O.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let h=p2(I);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${X(u.startIdx+1)}&ndash;${X(u.endIdx)} of ${X(n.length)} matching orders</span>
            <span class="mono">Page ${u.page}/${u.totalPages} &middot; Total: ${X((I.orders||[]).length)}</span>
          </div>
          ${i.map(($)=>{let k=O&&O.id===$.id,H=q0($,h),z=R2($)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String($.status||"").toUpperCase());return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${k?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${f($.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${f($.id)}</strong>
                            ${d2($)}
                            ${z?'<span class="badge badge-warning">RETRIED</span>':""}
                            <span class="badge ${H.era.badgeCls}">${f(H.era.shortLabel)}</span>
                            <span class="badge badge-muted">${f($.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${f($.itemName)} &rarr; <span style="color:var(--accent-text);">${f($.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${f(w($.createdAt))} &middot; ${f($.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${G($.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number($.tokenCost||0)} tok &middot; COGS ${G(H.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${H.profitIdr>=0?"var(--success)":"var(--danger)"};">${H.profitIdr>=0?"+":""}${G(H.profitIdr)} (${H.marginPercent}%)</div>
                        </div>
                      </div>
                      ${$.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${f($.failureReason)}</div>`:z&&$.initialFailureReason?`<div style="margin-top:8px;font-size:11.5px;color:var(--warning);font-weight:600;" class="truncate">Initial fail: ${f($.initialFailureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${f($.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${p({page:u.page,totalPages:u.totalPages,total:u.total,pageSize:S2,action:"orders-page",label:"orders",hideIfSingle:!0})}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${c2(O,I)}
        </div>
      </div>
    `}function QI(I){let n=String(I?.orderId||I?.id||"").trim(),u=n.startsWith("HIVE-");return{id:n,platform:u?"manual_excel":"whatsapp",platformUserId:I.buyer||"-",gamertag:I.recipient||I.buyer||"-",itemName:I.itemName||"Hive Gift",tokenCost:Number(I.tokenCost)||0,uniqueCode:0,totalNominal:Number(I.grossRevenue)||0,capitalCostIdr:Number(I.capitalCostIdr)||0,fulfilledAccountGamertag:I.accountName||null,status:"SUCCESS",createdAt:I.occurredAt}}async function k0(I,n={}){let[u,i]=await Promise.all([D("/api/orders?limit=50",n),D("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),O=[],h=new Set;for(let $ of Array.isArray(u?.orders)?u.orders:[]){if(!$?.id||h.has($.id))continue;h.add($.id),O.push($)}if(i&&Array.isArray(i.items)){let $=[...i.items],k=Math.min(20,Math.max(1,Number(i.pagination?.totalPages)||1));if(k>1){let H=[];for(let V=2;V<=k;V+=1)H.push(D(`/api/admin/finance/transactions?range=all&category=HIVE&page=${V}&limit=200`,n).catch(()=>null));let z=await Promise.all(H);for(let V of z)if(Array.isArray(V?.items))$.push(...V.items)}for(let H of $){let z=String(H?.orderId||H?.id||"").trim();if(!z||h.has(z))continue;h.add(z),O.push(QI(H))}}return I.state.orders=O,I.state.orders}function b2(I){let{state:n}=I,u=Array.isArray(n.orders)?n.orders:[],i=a0(u),O=u.filter((y)=>String(y.status||"").toUpperCase()==="SUCCESS"),h=u.filter((y)=>["SUCCESS","FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(String(y.status||"").toUpperCase())).length,$=h>0?Math.round(O.length/h*1000)/10:0,k=O.length>0?Math.round(O.reduce((y,_)=>y+(Number(_.totalNominal)||0),0)/O.length):0,H=u.filter((y)=>y.buyerGamertag&&y.gamertag&&String(y.buyerGamertag).toLowerCase()!==String(y.gamertag).toLowerCase()&&!["CANCELLED","EXPIRED"].includes(String(y.status||"").toUpperCase())).length,z=[{value:"ALL",label:`All (${u.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${i})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],V=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Orders Queue</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Live fulfillment health, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${U.refresh}<span>${n.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div class="grid-4">
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Success Rate</div>
            <div class="mono kpi-val" style="color:var(--success);">${$}%</div>
            <div class="mono kpi-sub">${X(O.length)} fulfilled</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Needs Action</div>
            <div class="mono kpi-val" style="color:${i>0?"var(--warning)":"var(--success)"};">${X(i)}</div>
            <div class="kpi-sub">${i>0?"Failed / Pending / Refund":"Queue healthy"}</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Avg Order Value</div>
            <div class="mono kpi-val">${G(k)}</div>
            <div class="kpi-sub">Across completed orders</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Gifted Orders</div>
            <div class="mono kpi-val" style="color:var(--purple);">${X(H)}</div>
            <div class="mono kpi-sub">Of ${X(u.length)} loaded</div>
          </div>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="orders-filter">
          ${c({options:z,value:n.orderFilter||"ALL",action:"order-filter"})}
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
            ${x({id:"order-sort",options:V,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results" data-anim-panel="orders-list">
          ${m2(n)}
        </div>
      </div>
    `}function UI(I,n){let u=Boolean(n.state.orderActionSilent),i=`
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
          ${d({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;P(i,(O)=>{let h=O.querySelector("#edit-gamertag-input");h?.focus(),h?.select();let $=O.querySelector("#switch-fixtag-silent");$?.addEventListener("click",()=>{u=!u,$.setAttribute("aria-checked",u?"true":"false")});let k=O.querySelector("#edit-gamertag-form"),H=O.querySelector("#btn-save-gamertag");k?.addEventListener("submit",async(z)=>{z.preventDefault();let V=(h?.value||"").trim();if(!XI.test(V)){K("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}H.disabled=!0;try{await Q(`/api/orders/${encodeURIComponent(I.id)}/update-gamertag`,{gamertag:V,silent:u}),F(),K(`Updated gamertag for ${I.id} to ${V}`,"success"),await k0(n),n.render()}catch(y){K(y?.message||"Failed updating gamertag","error"),H.disabled=!1}})})}function xI(I,n){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${c2(I,n.state)}
      </div>
    `;P(u,(i)=>{i.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(O)=>{n.state.orderActionSilent=!n.state.orderActionSilent,O.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),i.querySelectorAll("[data-order-act]").forEach((O)=>{O.addEventListener("click",()=>{let h=O.getAttribute("data-order-act"),$=O.getAttribute("data-order-id");F(),s2($,h,n)})})})}async function s2(I,n,u){let i=u.state.orders.find((h)=>h.id===I);if(!i)return;let O=Boolean(u.state.orderActionSilent);if(n==="fixtag"){UI(i,u);return}if(n==="retry"){try{await Q(`/api/orders/${encodeURIComponent(i.id)}/retry`,{silent:O}),K(`Order ${i.id} re-enqueued for gifting`,"success"),await k0(u),u.render()}catch(h){K(h?.message||"Retry failed","error")}return}if(n==="paid"){s({title:`Mark ${i.id} Paid?`,message:`This records manual payment for ${i.itemName} (${G(i.totalNominal)}) and queues gifting to ${i.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:h})=>{if(await Q(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:h}),K(`Order ${i.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await k0(u),u.render()}});return}if(n==="paid_prive"){s({title:`Mark ${i.id} Paid as Prive?`,message:`Marks ${i.id} (${G(i.totalNominal)}) as paid & queues gifting to ${i.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${i.id})`,showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:h,silent:$})=>{await Q(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:$});let k=Math.max(0,Math.round(Number(i.totalNominal)||0));if(k>0)await Q("/api/admin/ledger",{type:"PRIVE",description:P2(i.id,h,`Prive (Skipped Payment · ${i.id})`),accountName:null,paymentChannel:"QRIS",cashOut:k});if(K(`Order ${i.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await k0(u),u.render()}});return}if(n==="mark_prive"){s({title:`Mark ${i.id} as Prive?`,message:`Logs a Prive offset of ${G(i.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${i.id} · skipped payment)`,onConfirm:async({note:h})=>{let $=Math.max(0,Math.round(Number(i.totalNominal)||0));if($>0)await Q("/api/admin/ledger",{type:"PRIVE",description:P2(i.id,h,`Prive (Order ${i.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:$});if(K(`Logged ${i.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(n==="complete"){s({title:`Complete ${i.id} Manually?`,message:`Marks ${i.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:h})=>{await Q(`/api/orders/${encodeURIComponent(i.id)}/manual-complete`,{silent:h}),K(`Order ${i.id} marked SUCCESS`,"success"),await k0(u),u.render()}});return}if(n==="refund"){s({title:`Mark ${i.id} Refunded?`,message:`Marks ${i.id} (${G(i.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:h,silent:$})=>{await Q(`/api/orders/${encodeURIComponent(i.id)}/refund`,{note:h||void 0,silent:$}),K(`Order ${i.id} marked REFUNDED`,"info"),await k0(u),u.render()}});return}if(n==="cancel")s({title:`Cancel ${i.id}?`,message:`Cancels order ${i.id} (${i.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:h,silent:$})=>{await Q(`/api/orders/${encodeURIComponent(i.id)}/cancel`,{reason:h||"Cancelled by admin",force:!0,silent:$}),K(`Order ${i.id} cancelled`,"info"),await k0(u),u.render()}})}function l2(I,n){let u=I.querySelector("#orders-view-root");if(!u)return()=>{};let i=u.querySelector("#orders-results"),O=({animate:z=!1}={})=>{if(!i)return;if(i.innerHTML=m2(n.state),z)i.classList.remove("zw-panel-enter"),i.offsetWidth,i.classList.add("zw-panel-enter")},h=t(u,(z,V)=>{if(z==="set-order-sort")n.state.orderSort=V,n.state.orderPage=1,O({animate:!0})});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await k0(n),K("Orders synced","success")}catch(z){K(z?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((z)=>{z.addEventListener("click",()=>{n.state.orderFilter=z.getAttribute("data-pill-val"),n.state.orderPage=1,n.markPanelChange?.("orders-list"),n.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(z)=>{n.state.orderSearch=z.target.value,n.state.orderPage=1,O()});let H=(z)=>{let V=z.target.closest("[data-page-action='orders-page']");if(V&&!V.disabled){let N=Math.max(1,Number(V.getAttribute("data-page"))||1);if(N!==(n.state.orderPage||1))n.state.orderPage=N,O({animate:!0}),i?.scrollIntoView?.({behavior:"smooth",block:"nearest"});return}let y=z.target.closest("[data-inspect-order]");if(y){let N=y.getAttribute("data-inspect-order");n.state.selectedOrderId=N;let A=n.state.orders.find((Y)=>Y.id===N);if(A)xI(A,n);return}let _=z.target.closest("[data-order-act]");if(_){let N=_.getAttribute("data-order-act"),A=_.getAttribute("data-order-id");s2(A,N,n);return}let W=z.target.closest("[data-zw-switch='toggle-order-silent']");if(W){n.state.orderActionSilent=!n.state.orderActionSilent,W.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let j=z.target.closest("[data-select-order]");if(j&&!z.target.closest("button"))n.state.selectedOrderId=j.getAttribute("data-select-order"),O()};return i?.addEventListener("click",H),()=>{h(),i?.removeEventListener("click",H)}}var An=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function FI(I){let n=Math.max(0,Math.floor(Number(I||0)/1000));if(n<60)return`${n}s`;let u=Math.floor(n/60),i=n%60;if(u<60)return i>0?`${u}m ${i}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function Yn(I,n){let u=Math.max(0,Math.floor((n-Number(I||n))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}function pn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return I.slice(0,10)}}function TI(I){let n=String(I.action||"").toLowerCase(),u=String(I.section||"").toLowerCase(),i=String(I.stage||"browsing").toLowerCase();if(i==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Waiting QRIS payment: ${I.itemName}`:"Waiting for QRIS payment"};if(i==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:I.itemName?`Checkout form: ${I.itemName}`:"Filling checkout form"};if(i==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Order completed: ${I.itemName}`:"Viewing completed receipt"};if(i==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&I.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${I.detail}"`};if(n==="filtering_category"&&I.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${I.detail}`};if(u==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:I.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:I.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function J0(I){let{state:n}=I;n.presenceLoading=!0;try{let u=await D("/api/admin/presence");if(u&&u.success)n.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||120,serverTime:u.serverTime||new Date().toISOString()},n.presenceError=null}catch(u){n.presenceError=u?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function S0(I,n){let{state:u}=I,i=n||u.visitorStatsRange||"24h";u.visitorStatsRange=i,u.visitorStatsLoading=!0;try{let O=await D(`/api/admin/presence/stats?range=${encodeURIComponent(i)}`);if(O&&O.success)u.visitorStats={range:O.range||i,uniqueVisitors:Number(O.uniqueVisitors)||0,newVisitors:Number(O.newVisitors)||0,returningVisitors:Number(O.returningVisitors)||0,frequentVisitors:Number(O.frequentVisitors)||0,returnRatePercent:Number(O.returnRatePercent)||0,todayWibUnique:Number(O.todayWibUnique)||0,byDevice:O.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(O.topRegions)?O.topRegions:[],windows:O.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(O.trend)?O.trend:[],frequentList:Array.isArray(O.frequentList)?O.frequentList:[],serverTime:O.serverTime||new Date().toISOString()},u.visitorStatsError=null}catch(O){u.visitorStatsError=O?.message||"Failed loading visitor analytics"}finally{u.visitorStatsLoading=!1}}async function j0(I){let{state:n}=I,u=n.visitorProfileFilter||"all",i=n.visitorProfileSearch||"";n.visitorProfilesLoading=!0;try{let O=new URLSearchParams({filter:u,limit:"500"});if(i.trim())O.set("search",i.trim());let h=await D(`/api/admin/presence/profiles?${O.toString()}`);if(h&&h.success)n.visitorProfiles={knownCount:Number(h.knownCount)||0,guestBuyerCount:Number(h.guestBuyerCount)||0,guest24hCount:Number(h.guest24hCount)||0,profiles:Array.isArray(h.profiles)?h.profiles:[],serverTime:h.serverTime||new Date().toISOString()},n.visitorProfilesError=null}catch(O){n.visitorProfilesError=O?.message||"Failed loading Last Seen profiles"}finally{n.visitorProfilesLoading=!1}}function o2(I){let n=I?.profileType||(I?.isPermanent?"saved":"guest_24h");if(n==="inferred")return{label:"Inferred",longLabel:"Inferred from Order",cls:"badge-accent",border:"var(--accent)"};if(n==="order_history")return{label:"Order History",longLabel:"From Order History",cls:"badge-info",border:"var(--info)"};if(n==="guest_buyer")return{label:"Guest Buyer",longLabel:"Permanent Guest Buyer",cls:"badge-purple",border:"var(--purple)"};if(n==="saved"||I?.isPermanent)return{label:"Permanent",longLabel:"Permanent Gamertag",cls:"badge-success",border:"var(--success)"};return{label:"24h Guest",longLabel:"24h Web Guest",cls:"badge-neutral",border:"var(--border-strong)"}}function r2(I){if(I==="desktop")return"Desktop";if(I==="mobile")return"Mobile";if(I==="whatsapp")return"WhatsApp";return"Orders"}function dn(I,n){if(!I||I.length===0)return'<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>';return`
      <div style="display:grid;gap:7px;">
        ${I.map((u)=>`
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${f(u.itemName)}</span>
                        ${I0(u.status)}
                        ${n?`<span class="badge badge-warning mono">To: ${f(u.gamertag)}</span>`:""}
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${f(u.id)} &middot; ${f(w(u.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${G(u.totalNominal)}
                    </div>
                  </div>
                `).join("")}
      </div>
    `}async function LI(I){P(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);try{let n=await D(`/api/admin/presence/profiles/${encodeURIComponent(I)}`);if(!n||!n.success||!n.profile){F(),K("Visitor profile not found","error");return}let u=n.profile,i=Array.isArray(n.selfOrders)?n.selfOrders:[],O=Array.isArray(n.giftedOrders)?n.giftedOrders:[],h=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),$=String(u.visitorIds?.[0]||u.profileKey||"").slice(-6).toUpperCase(),k=u.gamertag?u.gamertag:`Guest #${$}`,H=Yn(new Date(u.lastSeenAt).getTime(),h),z=o2(u),V=!u.gamertag,y=u.visitorIds?.length||0;P(`
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${f(k)}</h2>
                      <span class="badge ${z.cls}">
                        ${f(z.longLabel)}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${f(H)} (${f(w(u.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" data-modal-close class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">WEB VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${u.visitCount>0?`${X(u.visitCount)}x`:"Orders only"}</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${f(pn(u.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">${V?"ORDERS PLACED":"BOUGHT FOR SELF"}</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${X(u.selfPaidCount)}/${X(u.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${G(u.selfSpendIdr)}</div>
                  </div>
                  ${!V?`
                            <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                              <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                              <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${u.giftOrderCount>0?"var(--warning)":"var(--text-primary)"};">${X(u.giftPaidCount)}/${X(u.giftOrderCount)}</div>
                              <div class="mono" style="font-size:11px;color:var(--text-secondary);">${G(u.giftSpendIdr)}</div>
                            </div>
                          `:""}
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">SOURCE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${f(r2(u.device))} &middot; ${f(u.country||u.region||"ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${y>0?`${X(y)} browser${y>1?"s":""}`:"Historical order"}</div>
                  </div>
                </div>

                ${V?`
                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--purple);">Guest Orders (${X(i.length)})</span>
                              ${u.orderedTargets?.length?`<span class="badge badge-purple mono">Targets: ${f(u.orderedTargets.join(", "))}</span>`:""}
                            </div>
                            ${dn(i,!0)}
                          </div>
                        `:`
                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${X(O.length)})</span>
                              ${u.giftedRecipients?.length?`<span class="badge badge-warning mono">${f(u.giftedRecipients.join(", "))}</span>`:""}
                            </div>
                            ${dn(O,!0)}
                          </div>

                          <div>
                            <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                              Purchased for Self (${X(i.length)})
                            </div>
                            ${dn(i,!1)}
                          </div>
                        `}
              </div>
            `)}catch(n){F(),K(n?.message||"Failed loading profile details","error")}}function DI(I,n){let u=I.liveFilter||"ALL",i=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),O=n.visitors.filter((H)=>{if(u==="CHECKOUT")return H.stage==="checkout"||H.stage==="qris"||H.stage==="done";if(u==="BROWSING")return H.stage==="browsing"||H.stage==="history";if(u==="MOBILE")return H.device==="mobile";if(u==="DESKTOP")return H.device==="desktop";return!0}),h=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],$=m(O,I.liveNowPage||1,10);I.liveNowPage=$.page;let k=$.total===0?`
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
                ${$.items.map((H)=>{let z=TI(H),V=String(H.sessionId||"").slice(-6).toUpperCase(),y=H.gamertag?H.gamertag:`Visitor #${V}`,_=FI(i-(H.firstSeenAt||i)),W=Yn(H.lastSeenAt,i),j=H.device==="desktop"?"Desktop":"Mobile",N=H.storeMode==="minecoins"?"Minecoins":"The Hive",A=`${H.region||"ID"} • ${H.currency||"IDR"}`,Y=H.country&&H.country!==H.region?`<span class="badge badge-neutral mono">${f(H.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${z.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${f(y)}</span>
                                  <span class="badge ${z.badgeCls}">${f(z.badge)}</span>
                                  ${H.orderId?`<span class="badge badge-neutral mono">#${f(H.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${f(z.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${f(W)}</div>
                                <div>On site ${f(_)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${f(N)}</span>
                              <span class="badge badge-neutral mono">${f(A)}</span>
                              ${Y}
                              <span class="badge badge-neutral">${f(j)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${f(V)}</span>
                            </div>
                          </div>
                        `}).join("")}
                ${p({page:$.page,totalPages:$.totalPages,total:$.total,pageSize:10,action:"live-now-page",label:"active visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${f(I.presenceError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${n.totalOnline>0?"var(--success)":"var(--text-primary)"};">${X(n.totalOnline)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${X(n.byDevice?.mobile||0)} mobile &middot; ${X(n.byDevice?.desktop||0)} desktop</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${X((n.byStage?.browsing||0)+(n.byStage?.history||0))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${X(n.byStoreMode?.hive||0)} Hive &middot; ${X(n.byStoreMode?.minecoins||0)} Minecoins</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.checkout||0)>0?"var(--warning)":"var(--text-primary)"};">${X(n.byStage?.checkout||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.qris||0)>0?"var(--success)":"var(--text-primary)"};">${X(n.byStage?.qris||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${X(n.byStage?.done||0)} just completed</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${h.map((H)=>`
                  <button
                    type="button"
                    data-live-filter="${H.key}"
                    class="btn btn-sm btn-pill ${u===H.key?"btn-primary":"btn-secondary"}"
                  >${f(H.label)}</button>
                `).join("")}
      </div>

      ${k}
    `}function MI(I){let n=I.visitorStatsRange||"24h",u=An.find((A)=>A.key===n)||An[1],i=I.visitorStats;if(!i&&I.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let O=i||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},h=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),$=Array.isArray(O.trend)?O.trend:[],k=Math.max(1,...$.map((A)=>Number(A.uniqueVisitors)||0)),H=$.length>20?5:$.length>12?3:$.length>8?2:1,z=(O.byDevice?.mobile||0)+(O.byDevice?.desktop||0),V=z>0?Math.round((O.byDevice?.mobile||0)/z*100):0,y=z>0?100-V:0,_=Math.max(0,O.uniqueVisitors-O.returningVisitors),W=$.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${$.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${$.map((A,Y)=>{let E=Number(A.uniqueVisitors)||0,q=E>0?Math.max(8,Math.round(E/k*100)):3,Z=Y===0||Y===$.length-1||Y%H===0,C=E>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${f(A.label)}: ${E} unique visitor${E===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${E>0&&$.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${E}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${q}%;border-radius:4px 4px 2px 2px;background:${C};opacity:${E>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${Z?f(A.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,j=m(O.frequentList||[],I.liveFrequentPage||1,10);I.liveFrequentPage=j.page;let N=j.total===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div data-anim-panel="live-freq-list" style="display:grid;gap:8px;">
                ${j.items.map((A)=>{let Y=String(A.visitorId||"").slice(-6).toUpperCase(),E=A.gamertag?A.gamertag:`Guest #${Y}`,q=Number(A.visitCount)>=3,Z=Yn(new Date(A.lastSeenAt).getTime(),h),C=pn(A.firstSeenAt),R=A.country||A.region||"ID",T=A.device==="desktop"?"Desktop":"Mobile",g=A.profileKey||A.visitorId;return`
                          <button
                            type="button"
                            data-open-profile="${f(g)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${f(E)}</span>
                                <span class="badge ${q?"badge-warning":"badge-accent"} mono">${q?"Frequent":"Returning"} &middot; ${X(A.visitCount)}x</span>
                                ${A.qrisCount>0?`<span class="badge badge-success mono">${X(A.qrisCount)} QRIS</span>`:""}
                                ${A.checkoutCount>0?`<span class="badge badge-neutral mono">${X(A.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${f(R)}</span>
                                <span class="badge badge-neutral">${f(T)}</span>
                                <span class="mono">First seen ${f(C)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${f(Z)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `}).join("")}
                ${p({page:j.page,totalPages:j.totalPages,total:j.total,pageSize:10,action:"live-frequent-page",label:"visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${f(I.visitorStatsError)}</div>`:""}

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${An.map((A)=>`
                <button
                  type="button"
                  data-stats-range="${A.key}"
                  class="btn btn-sm btn-pill ${n===A.key?"btn-primary":"btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${A.label}</button>
              `).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${X(O.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${An.map((A)=>{let Y=Number(O.windows?.[A.key])||0,E=n===A.key;return`
              <button
                type="button"
                data-stats-range="${A.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${E?"var(--accent)":"var(--border-subtle)"};background:${E?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${E?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${A.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${X(Y)}</div>
              </button>
            `}).join("")}
      </div>

      <div data-anim-panel="live-stats-body" style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${f(u.label)})</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--accent-text);">${X(O.uniqueVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Today WIB: ${X(O.todayWibUnique)}</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">RETURNING (2+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.returningVisitors>0?"var(--success)":"var(--text-primary)"};">${X(O.returningVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${O.returnRatePercent}% return rate</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">FREQUENT (3+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.frequentVisitors>0?"var(--warning)":"var(--text-primary)"};">${X(O.frequentVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Regular visitors</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${n==="all"?"ONE-TIME (1x)":"NEW VISITORS"}</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${X(n==="all"?_:O.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${V}% mobile &middot; ${y}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${f(u.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${X($.length?Math.max(...$.map((A)=>A.uniqueVisitors||0)):0)}</span>
        </div>
        ${W}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${f(u.label)})</div>
          ${O.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${O.topRegions.map((A)=>`<span class="badge badge-neutral mono">${f(A.region)} &middot; ${X(A.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${f(u.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${X(O.byDevice?.mobile||0)}</strong> (${V}%)</span>
            <span>Desktop <strong class="mono">${X(O.byDevice?.desktop||0)}</strong> (${y}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${V}%;background:var(--accent);"></div>
            <div style="width:${y}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs Gifted purchases (${f(u.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${X(O.frequentList.length)} shown</span>
        </div>
        ${N}
      </div>
      </div>
    `}function gI(I){let n=I.visitorProfiles,u=I.visitorProfileFilter||"all",i=I.visitorProfileSearch||"";if(!n&&I.visitorProfilesLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;let O=n||{knownCount:0,guestBuyerCount:0,guest24hCount:0,profiles:[],serverTime:new Date().toISOString()},h=Number(O.guestBuyerCount)||0,$=h+(Number(O.guest24hCount)||0),k=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),H=[{key:"all",label:`All (${X((Number(O.knownCount)||0)+$)})`},{key:"known",label:`Gamertags (${X(O.knownCount)})`},{key:"guests",label:h>0?`Guests (${X($)} · ${X(h)} buyers)`:`Web Guests (${X($)})`}],z=m(O.profiles||[],I.visitorProfilePage||1,10);I.visitorProfilePage=z.page;let V=z.total===0?`
              <div data-anim-panel="live-profiles-list" class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Saved gamertags, inferred single-target buyers, historical orders, and multi-target guest buyers are kept permanently. Un-ordered web guests are kept for 24 hours.
                </div>
              </div>
            `:`
              <div data-anim-panel="live-profiles-list" style="display:grid;gap:10px;">
                ${z.items.map((y)=>{let _=String(y.visitorIds?.[0]||y.profileKey||"").slice(-6).toUpperCase(),W=y.gamertag?y.gamertag:`Guest #${_}`,j=Yn(new Date(y.lastSeenAt).getTime(),k),N=w(y.lastSeenAt),A=pn(y.firstSeenAt),Y=y.country||y.region||"ID",E=r2(y.device),q=o2(y),Z=!y.gamertag,C=y.visitCount>=3?"badge-warning":y.visitCount>=2?"badge-accent":"badge-neutral",R=y.giftedRecipients&&y.giftedRecipients.length>0?y.giftedRecipients.slice(0,3).join(", ")+(y.giftedRecipients.length>3?` +${y.giftedRecipients.length-3}`:""):"",T=y.orderedTargets&&y.orderedTargets.length>0?y.orderedTargets.slice(0,3).join(", ")+(y.orderedTargets.length>3?` +${y.orderedTargets.length-3}`:""):"";return`
                          <button
                            type="button"
                            data-open-profile="${f(y.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${q.border};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${f(W)}</span>
                                  <span class="badge ${q.cls}">
                                    ${f(q.label)}
                                  </span>
                                  ${y.visitCount>0?`<span class="badge ${C} mono">${X(y.visitCount)}x visits</span>`:'<span class="badge badge-neutral">From orders</span>'}
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${Z?`
                                            ${y.totalOrderCount>0?`<span class="badge badge-success mono">Orders: ${X(y.selfPaidCount)}/${X(y.selfOrderCount)} (${G(y.selfSpendIdr)})</span>`:""}
                                            ${T?`<span class="badge badge-purple mono">For: ${f(T)}</span>`:""}
                                          `:`
                                            ${y.selfOrderCount>0?`<span class="badge badge-success mono">Self: ${X(y.selfPaidCount)}/${X(y.selfOrderCount)} (${G(y.selfSpendIdr)})</span>`:""}
                                            ${y.giftOrderCount>0?`<span class="badge badge-warning mono">For Others: ${X(y.giftOrderCount)} &rarr; ${f(R)}</span>`:""}
                                          `}
                                  ${y.totalOrderCount===0?'<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>':""}
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${f(j)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${f(N)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${f(Y)}</span>
                              <span class="badge badge-neutral">${f(E)}</span>
                              <span class="mono">First seen ${f(A)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `}).join("")}
                ${p({page:z.page,totalPages:z.totalPages,total:z.total,pageSize:10,action:"live-profiles-page",label:"profiles",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.visitorProfilesError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${f(I.visitorProfilesError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAGS (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${X(O.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved, inferred &amp; all order history</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GUEST BUYERS (KEPT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${h>0?"var(--purple)":"var(--text-primary)"};">${X(h)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Multi-target anonymous buyers</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${X(O.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Browse-only cleared after 24h</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${H.map((y)=>`
                    <button
                      type="button"
                      data-profile-filter="${y.key}"
                      class="btn btn-sm btn-pill ${u===y.key?"btn-primary":"btn-secondary"}"
                    >${f(y.label)}</button>
                  `).join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="field-input"
          value="${f(i)}"
          placeholder="Search gamertag, target, or guest ID..."
          style="flex:1;min-width:210px;max-width:340px;"
        />
      </div>

      ${V}
    `}function a2(I){let{state:n}=I,u=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},i=n.liveSubTab==="stats"?"stats":n.liveSubTab==="profiles"?"profiles":"live",O=n.liveRefreshMs??5000,h=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],$=i==="stats"?n.visitorStatsLoading:i==="profiles"?n.visitorProfilesLoading:n.presenceLoading,k=i==="stats"?"First-party unique visitors, WIB daily totals, and returning repeat visitor analytics":i==="profiles"?"Permanent Last Seen for Gamertag players (Self vs Gifted purchases) & 24h recent web guests":`Real-time 60s heartbeats + instant action updates from zwush.store (auto-expires after ${u.ttlSeconds}s)`;return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="${u.totalOnline>0?"live-pulse-dot":""}" style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
              <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Live Storefront &amp; Traffic</h1>
            </div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${f(k)}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${i==="live"?`
                      <div class="surface" style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;">
                        ${h.map((H)=>`
                                  <button
                                    type="button"
                                    data-live-refresh="${H.ms}"
                                    class="btn btn-sm btn-pill ${O===H.ms?"btn-primary":"btn-ghost"}"
                                    style="min-height:28px;padding:3px 10px;font-size:11.5px;"
                                  >${H.label}</button>
                                `).join("")}
                      </div>
                    `:""}
            <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary btn-pill" ${$?"disabled":""}>
              ${U.refresh}<span>${$?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="live-subtabs" role="tablist" aria-label="Live traffic sections">
          <button
            type="button"
            role="tab"
            aria-selected="${i==="live"?"true":"false"}"
            data-live-subtab="live"
            class="subtab-pill ${i==="live"?"is-active":""}"
          >Live Now (${X(u.totalOnline)})</button>
          <button
            type="button"
            role="tab"
            aria-selected="${i==="stats"?"true":"false"}"
            data-live-subtab="stats"
            class="subtab-pill ${i==="stats"?"is-active":""}"
          >Traffic &amp; Returning</button>
          <button
            type="button"
            role="tab"
            aria-selected="${i==="profiles"?"true":"false"}"
            data-live-subtab="profiles"
            class="subtab-pill ${i==="profiles"?"is-active":""}"
          >Last Seen</button>
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${i==="stats"?MI(n):i==="profiles"?gI(n):DI(n,u)}
        </div>
      </div>
    `}function t2(I,n){let{state:u,render:i}=n,O=null,h=async(z)=>{let V=z.target.closest("[data-page-action]");if(V&&!V.disabled){let Y=V.getAttribute("data-page-action"),E=Math.max(1,Number(V.getAttribute("data-page"))||1);if(Y==="live-now-page"){u.liveNowPage=E,n.markPanelChange?.("live-now-list"),i();return}if(Y==="live-frequent-page"){u.liveFrequentPage=E,n.markPanelChange?.("live-freq-list"),i();return}if(Y==="live-profiles-page"){u.visitorProfilePage=E,n.markPanelChange?.("live-profiles-list"),i();return}}let y=z.target.closest("[data-open-profile]");if(y){let Y=y.getAttribute("data-open-profile");if(Y)LI(Y);return}let _=z.target.closest("[data-live-subtab]");if(_){let Y=_.getAttribute("data-live-subtab"),E=Y==="stats"?"stats":Y==="profiles"?"profiles":"live";if(u.liveSubTab!==E){if(u.liveSubTab=E,n.pushHistoryState?.(),i(),E==="stats")await S0(n);else if(E==="profiles")await j0(n);else await J0(n);if(u.authenticated&&u.activeTab==="live")i()}return}let W=z.target.closest("[data-stats-range]");if(W){let Y=W.getAttribute("data-stats-range")||"24h";if(u.visitorStatsRange!==Y||!u.visitorStats){if(u.visitorStatsRange=Y,u.liveFrequentPage=1,i(),await S0(n,Y),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-stats-body"),i()}return}let j=z.target.closest("[data-profile-filter]");if(j){let Y=j.getAttribute("data-profile-filter")||"all";if(u.visitorProfileFilter!==Y){if(u.visitorProfileFilter=Y,u.visitorProfilePage=1,i(),await j0(n),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-profiles-list"),i()}return}let N=z.target.closest("[data-live-filter]");if(N){u.liveFilter=N.getAttribute("data-live-filter")||"ALL",u.liveNowPage=1,n.markPanelChange?.("live-now-list"),i();return}let A=z.target.closest("[data-live-refresh]");if(A){u.liveRefreshMs=Number(A.getAttribute("data-live-refresh"))||0,i();return}if(z.target.closest("#btn-live-refresh-now")){if(u.liveSubTab==="stats"){if(await Promise.all([S0(n),J0(n)]),i(),u.visitorStatsError)K(u.visitorStatsError,"error")}else if(u.liveSubTab==="profiles"){if(await Promise.all([j0(n),J0(n)]),i(),u.visitorProfilesError)K(u.visitorProfilesError,"error")}else if(await J0(n),i(),u.presenceError)K(u.presenceError,"error")}},$=(z)=>{if(z.target&&z.target.id==="last-seen-search"){if(u.visitorProfileSearch=z.target.value||"",u.visitorProfilePage=1,O)clearTimeout(O);O=setTimeout(async()=>{if(await j0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="profiles"){i();let V=document.getElementById("last-seen-search");if(V)V.focus(),V.setSelectionRange(V.value.length,V.value.length)}},320)}};I.addEventListener("click",h),I.addEventListener("input",$);let k=null,H=u.liveRefreshMs??5000;if(H>0&&u.liveSubTab==="live")k=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live"||u.liveSubTab!=="live")return;if(await J0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="live")i()},H);return()=>{if(I.removeEventListener("click",h),I.removeEventListener("input",$),O)clearTimeout(O);if(k)clearInterval(k)}}function e2(I=[]){let n=Array.isArray(I)?I:[],u=n.length;if(u===0)return{total:0,successCount:0,failedOrRefunded:0,successRate:0,refundFailRate:0,giftedCount:0,giftedRate:0,repeatRate:0,topProducts:[],allProducts:[],topBuyers:[],allOrderBuyers:[],avgDailyTokens:0};let i=0,O=0,h=0,$=0,k=0,z=Date.now()-2592000000,V=new Map,y=new Map;for(let q of n){let Z=String(q?.status||"").toUpperCase(),C=Z==="SUCCESS",R=["FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(Z),T=["CANCELLED","EXPIRED","REFUNDED"].includes(Z);if(C)i+=1;if(R)h+=1;if(C||R)O+=1;let g=String(q?.gamertag||"").trim(),l=String(q?.buyerGamertag||"").trim(),U0=Boolean(l&&g&&l.toLowerCase()!==g.toLowerCase());if(U0&&!T)$+=1;let h0=new Date(q?.createdAt||0).getTime()||0,N0=Number(q?.totalNominal)||0,A0=Number(q?.tokenCost)||0;if(C&&h0>=z&&A0>0)k+=A0;if(!T&&N0>0){let u0=String(q?.itemName||"Unknown Item").trim(),o=V.get(u0)||{itemName:u0,qty:0,revenue:0,lastAt:q?.createdAt||null,orders:[]};if(o.qty+=1,o.revenue+=N0,o.orders.push(q),h0>(new Date(o.lastAt||0).getTime()||0))o.lastAt=q?.createdAt||o.lastAt;V.set(u0,o)}if(C){let u0=(l||g||String(q?.platformUserId||"Guest")).trim(),o=u0.toLowerCase(),n0=y.get(o)||{gamertag:u0,selfCount:0,giftCount:0,totalSpend:0,lastAt:q?.createdAt||null,recipients:new Set,orders:[]};if(U0){if(n0.giftCount+=1,g)n0.recipients.add(g)}else n0.selfCount+=1;if(n0.totalSpend+=N0,n0.orders.push(q),h0>(new Date(n0.lastAt||0).getTime()||0))n0.lastAt=q?.createdAt||n0.lastAt;y.set(o,n0)}}let _=Array.from(V.values()).reduce((q,Z)=>q+Z.revenue,0),W=Array.from(V.values()).sort((q,Z)=>Z.revenue-q.revenue||Z.qty-q.qty).map((q)=>({...q,avgPrice:q.qty>0?Math.round(q.revenue/q.qty):0,share:_>0?Math.max(4,Math.round(q.revenue/_*100)):0,orders:[...q.orders].sort((Z,C)=>(new Date(C.createdAt||0).getTime()||0)-(new Date(Z.createdAt||0).getTime()||0))})),j=W.slice(0,5),N=Array.from(y.values()).map((q)=>({...q,recipients:Array.from(q.recipients),orders:[...q.orders].sort((Z,C)=>(new Date(C.createdAt||0).getTime()||0)-(new Date(Z.createdAt||0).getTime()||0))})).sort((q,Z)=>Z.totalSpend-q.totalSpend||Z.selfCount+Z.giftCount-(q.selfCount+q.giftCount)),A=N.filter((q)=>q.selfCount+q.giftCount>=2).length,Y=N.slice(0,5),E=n.filter((q)=>!["CANCELLED","EXPIRED","REFUNDED"].includes(String(q?.status||"").toUpperCase())).length;return{total:u,successCount:i,failedOrRefunded:h,successRate:O>0?Math.round(i/O*1000)/10:0,refundFailRate:O>0?Math.round(h/O*1000)/10:0,giftedCount:$,giftedRate:E>0?Math.round($/E*1000)/10:0,repeatRate:N.length>0?Math.round(A/N.length*1000)/10:0,topProducts:j,allProducts:W,topBuyers:Y,allOrderBuyers:N,avgDailyTokens:k/30}}function wI(I,n,u){let i=I?.windows||{},O={day:{key:"24h",label:"24H Unique",val:Number(I?.todayWibUnique??i["24h"])||0},week:{key:"7d",label:"7D Unique",val:Number(i["7d"])||0},month:{key:"30d",label:"30D Unique",val:Number(i["30d"])||0},year:{key:"1y",label:"1Y Unique",val:Number(i["1y"])||0},all:{key:"all",label:"All-Time Unique",val:Number(i.all)||0}},h=O[n]||O.all,$=h.val,k=$>0&&u>0?Math.min(100,Math.round(u/$*1000)/10):0;return{label:h.label,unique:$,cvr:k,returnRate:Number(I?.returnRatePercent)||0}}function n1(I,n=[]){let u=new Map;for(let O of n){let h=String(O.gamertag||"").trim().toLowerCase();if(!h)continue;u.set(h,{gamertag:O.gamertag,online:!1,selfCount:Number(O.selfCount)||0,giftCount:Number(O.giftCount)||0,totalSpend:Number(O.totalSpend)||0,visits:0,lastAt:O.lastAt||null,recipients:Array.isArray(O.recipients)?O.recipients:[],orders:Array.isArray(O.orders)?O.orders:[]})}let i=(I.visitorProfiles?.profiles||[]).filter((O)=>(O?.isKnown||O?.isPermanent)&&O?.gamertag);for(let O of i){let h=String(O.gamertag||"").trim().toLowerCase();if(!h)continue;let $=u.get(h),k=Number(O.selfOrderCount)||0,H=Number(O.giftOrderCount??O.giftedOrderCount)||0,z=(Number(O.selfSpendIdr??O.selfTotalNominal)||0)+(Number(O.giftSpendIdr??O.giftedTotalNominal)||0),V=Array.isArray(O.giftedRecipients)?O.giftedRecipients:[];if($){$.online=Boolean(O.isOnline),$.visits=Math.max($.visits,Number(O.visitCount)||0),$.selfCount=Math.max($.selfCount,k),$.giftCount=Math.max($.giftCount,H),$.totalSpend=Math.max($.totalSpend,z);let y=new Set([...$.recipients,...V]);if($.recipients=Array.from(y),O.lastSeenAt){let _=new Date(O.lastSeenAt).getTime()||0,W=new Date($.lastAt||0).getTime()||0;if(_>W)$.lastAt=O.lastSeenAt}}else u.set(h,{gamertag:O.gamertag,online:Boolean(O.isOnline),selfCount:k,giftCount:H,totalSpend:z,visits:Number(O.visitCount)||0,lastAt:O.lastSeenAt||null,recipients:V,orders:[]})}return Array.from(u.values()).sort((O,h)=>h.totalSpend-O.totalSpend||h.selfCount+h.giftCount-(O.selfCount+O.giftCount)||h.visits-O.visits)}function SI(I,n,u){if(u)return"Brazil Era";return{day:"Today",week:"7 Days",month:"30 Days",year:"1 Year",all:"All Time"}[n]||String(I||"All Time").split("(")[0].trim()}function I1(I,n,{onBackToList:u=null}={}){if(!I)return;let i=1,O=()=>{let $=m(I.orders||[],i,10);return i=$.page,`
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
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${X(I.qty)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Revenue</div>
                <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${G(I.revenue)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Avg Price</div>
                <div class="mono" style="font-size:15px;font-weight:900;margin-top:2px;">${G(I.avgPrice)}</div>
              </div>
            </div>

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Orders (${X($.total)})</div>
              ${$.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No matching order rows loaded.</div>':$.items.map((k)=>`
                                  <button type="button" data-jump-order="${f(k.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono" style="font-size:12.5px;">${f(k.gamertag||"-")}</strong>
                                        ${I0(k.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${f(k.id)} &middot; ${f(w(k.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${G(k.totalNominal)}</strong>
                                  </button>
                                `).join("")}
              ${p({page:$.page,totalPages:$.totalPages,total:$.total,pageSize:10,action:"prod-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},h=($,{animateList:k=!1}={})=>{if($.innerHTML=O(),k)$.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");$.querySelector("#btn-prod-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),$.querySelectorAll("[data-jump-order]").forEach((H)=>{H.addEventListener("click",()=>{let z=H.getAttribute("data-jump-order");F({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:z})})}),$.querySelectorAll("[data-page-action='prod-detail-page']").forEach((H)=>{H.addEventListener("click",()=>{if(H.disabled)return;i=Math.max(1,Number(H.getAttribute("data-page"))||1),h($,{animateList:!0})})})};P(O(),h,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function Rn(I,n,{skipHistory:u=!1}={}){let i="",O="revenue",h=1,$=()=>{let H=i.trim().toLowerCase(),z=(I||[]).filter((y)=>!H||String(y.itemName||"").toLowerCase().includes(H)).sort((y,_)=>O==="qty"?_.qty-y.qty||_.revenue-y.revenue:_.revenue-y.revenue||_.qty-y.qty),V=m(z,h,10);return h=V.page,`
          <div id="home-all-products" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Selling Products</h3>
                <div style="font-size:12px;color:var(--text-muted);">${X(I.length)} unique items &middot; Tap any item for order breakdown</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-products-search"
                type="search"
                class="field-input"
                value="${f(i)}"
                placeholder="Search item name..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-prod-sort="revenue" class="btn btn-sm btn-pill ${O==="revenue"?"btn-primary":"btn-secondary"}">Revenue</button>
                <button type="button" data-prod-sort="qty" class="btn btn-sm btn-pill ${O==="qty"?"btn-primary":"btn-secondary"}">Units</button>
              </div>
            </div>

            ${V.total===0?`<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No products match "${f(i)}".</div>`:`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${V.items.map((y,_)=>`
                                   <button type="button" data-pick-product="${f(y.itemName)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;">
                                       <div class="truncate" style="min-width:0;font-size:13px;">
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;">#${V.startIdx+_+1}</span>
                                         <strong style="margin-left:4px;">${f(y.itemName)}</strong>
                                       </div>
                                       <span class="mono" style="font-weight:800;font-size:13px;color:var(--accent-text);flex-shrink:0;">${G(y.revenue)}</span>
                                     </div>
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:11.5px;color:var(--text-muted);">
                                       <span class="mono">${X(y.qty)} sold &middot; Avg ${G(y.avgPrice)}</span>
                                       <span class="mono">${y.share}% share &rarr;</span>
                                     </div>
                                     <div style="width:100%;height:5px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${y.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${p({page:V.page,totalPages:V.totalPages,total:V.total,pageSize:10,action:"all-products-page",label:"products",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},k=(H,z=!1,V=null,y=!1)=>{if(H.innerHTML=$(),y&&!z)H.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let _=H.querySelector("#modal-products-search");if(z&&_){if(_.focus(),V!==null)_.setSelectionRange(V,V)}_?.addEventListener("input",(W)=>{i=W.target.value||"",h=1,k(H,!0,W.target.selectionStart,!1)}),H.querySelectorAll("[data-prod-sort]").forEach((W)=>{W.addEventListener("click",()=>{O=W.getAttribute("data-prod-sort")||"revenue",h=1,k(H,!1,null,!0)})}),H.querySelectorAll("[data-pick-product]").forEach((W)=>{W.addEventListener("click",()=>{let j=W.getAttribute("data-pick-product"),N=(I||[]).find((A)=>A.itemName===j);if(N)I1(N,n,{onBackToList:(A)=>Rn(I,n,A)})})}),H.querySelectorAll("[data-page-action='all-products-page']").forEach((W)=>{W.addEventListener("click",()=>{if(W.disabled)return;h=Math.max(1,Number(W.getAttribute("data-page"))||1),k(H,!1,null,!0)})})};P($(),k,{skipHistory:u})}function u1(I,n,{onBackToList:u=null}={}){if(!I)return;let i=1,O=(Number(I.selfCount)||0)+(Number(I.giftCount)||0),h=I.orders&&I.orders.length>0?I.orders:(n.state.orders||[]).filter((H)=>{let z=String(I.gamertag||"").toLowerCase();return String(H?.buyerGamertag||"").toLowerCase()===z||String(H?.gamertag||"").toLowerCase()===z}),$=()=>{let H=m(h,i,10);return i=H.page,`
          <div id="home-buyer-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${u?'<button type="button" id="btn-buyer-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Buyers</button>':""}
                  ${I.online?'<span class="badge badge-success">ONLINE NOW</span>':""}
                  ${I.visits>0?`<span class="badge badge-neutral mono">${X(I.visits)} visits</span>`:""}
                </div>
                <h3 class="mono" style="margin:6px 0 0;font-size:18px;font-weight:900;word-break:break-word;">${f(I.gamertag)}</h3>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                  Last activity: ${f(E0(I.lastAt))}${I.lastAt?` (${f(w(I.lastAt))})`:""}
                </div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Total Spend</div>
                <div class="mono" style="font-size:14.5px;font-weight:900;color:var(--accent-text);margin-top:2px;">${G(I.totalSpend)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Self Orders</div>
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${X(I.selfCount)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Gifted Others</div>
                <div class="mono" style="font-size:16px;font-weight:900;color:var(--purple);margin-top:2px;">${X(I.giftCount)}x</div>
              </div>
            </div>

            ${I.recipients&&I.recipients.length>0?`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                         <span style="color:var(--text-muted);font-weight:700;">Gifted to:</span>
                         ${I.recipients.map((z)=>`<span class="badge badge-purple mono">${f(z)}</span>`).join("")}
                       </div>`:""}

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Order History (${X(Math.max(O,H.total))})</div>
              ${H.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No loaded order rows for this buyer yet.</div>':H.items.map((z)=>{let V=Boolean(z.buyerGamertag&&z.gamertag&&String(z.buyerGamertag).toLowerCase()!==String(z.gamertag).toLowerCase());return`
                                  <button type="button" data-jump-order="${f(z.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="truncate" style="font-size:13px;">${f(z.itemName)}</strong>
                                        ${V?`<span class="badge badge-purple">GIFT &rarr; ${f(z.gamertag)}</span>`:""}
                                        ${I0(z.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${f(z.id)} &middot; ${f(w(z.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${G(z.totalNominal)}</strong>
                                  </button>
                                `}).join("")}
              ${p({page:H.page,totalPages:H.totalPages,total:H.total,pageSize:10,action:"buyer-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},k=(H,{animateList:z=!1}={})=>{if(H.innerHTML=$(),z)H.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");H.querySelector("#btn-buyer-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),H.querySelectorAll("[data-jump-order]").forEach((V)=>{V.addEventListener("click",()=>{let y=V.getAttribute("data-jump-order");F({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:y})})}),H.querySelectorAll("[data-page-action='buyer-detail-page']").forEach((V)=>{V.addEventListener("click",()=>{if(V.disabled)return;i=Math.max(1,Number(V.getAttribute("data-page"))||1),k(H,{animateList:!0})})})};P($(),k,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function cn(I,n,{skipHistory:u=!1}={}){let i="",O="ALL",h="spend",$=1,k=()=>{let z=i.trim().toLowerCase(),V=(I||[]).filter((_)=>{if(O==="REPEAT"&&_.selfCount+_.giftCount<2)return!1;if(O==="GIFTED"&&_.giftCount<=0)return!1;if(z&&!String(_.gamertag||"").toLowerCase().includes(z))return!1;return!0}).sort((_,W)=>h==="orders"?W.selfCount+W.giftCount-(_.selfCount+_.giftCount)||W.totalSpend-_.totalSpend:W.totalSpend-_.totalSpend||W.selfCount+W.giftCount-(_.selfCount+_.giftCount)),y=m(V,$,10);return $=y.page,`
          <div id="home-all-buyers" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Buyers &amp; LTV Directory</h3>
                <div style="font-size:12px;color:var(--text-muted);">${X(I.length)} total buyers &middot; Tap any buyer to view full history</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-buyers-search"
                type="search"
                class="field-input"
                value="${f(i)}"
                placeholder="Search buyer gamertag..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-buyer-sort="spend" class="btn btn-sm btn-pill ${h==="spend"?"btn-primary":"btn-secondary"}">Spend</button>
                <button type="button" data-buyer-sort="orders" class="btn btn-sm btn-pill ${h==="orders"?"btn-primary":"btn-secondary"}">Orders</button>
              </div>
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" data-buyer-filter="ALL" class="btn btn-sm btn-pill ${O==="ALL"?"btn-primary":"btn-secondary"}">All (${X(I.length)})</button>
              <button type="button" data-buyer-filter="REPEAT" class="btn btn-sm btn-pill ${O==="REPEAT"?"btn-primary":"btn-secondary"}">Repeat 2+ (${X(I.filter((_)=>_.selfCount+_.giftCount>=2).length)})</button>
              <button type="button" data-buyer-filter="GIFTED" class="btn btn-sm btn-pill ${O==="GIFTED"?"btn-primary":"btn-secondary"}">Gifted Others (${X(I.filter((_)=>_.giftCount>0).length)})</button>
            </div>

            ${y.total===0?'<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No buyers match this filter.</div>':`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${y.items.map((_,W)=>`
                                   <button type="button" data-pick-buyer="${f(_.gamertag)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <span class="mono" style="font-size:11px;color:var(--text-muted);">#${y.startIdx+W+1}</span>
                                         ${_.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${f(_.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${X(_.selfCount)}x &middot; Gifted ${X(_.giftCount)}x${_.visits>0?` &middot; ${X(_.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13px;color:var(--accent-text);">${G(_.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${f(E0(_.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${p({page:y.page,totalPages:y.totalPages,total:y.total,pageSize:10,action:"all-buyers-page",label:"buyers",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},H=(z,V=!1,y=null,_=!1)=>{if(z.innerHTML=k(),_&&!V)z.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let W=z.querySelector("#modal-buyers-search");if(V&&W){if(W.focus(),y!==null)W.setSelectionRange(y,y)}W?.addEventListener("input",(j)=>{i=j.target.value||"",$=1,H(z,!0,j.target.selectionStart,!1)}),z.querySelectorAll("[data-buyer-filter]").forEach((j)=>{j.addEventListener("click",()=>{O=j.getAttribute("data-buyer-filter")||"ALL",$=1,H(z,!1,null,!0)})}),z.querySelectorAll("[data-buyer-sort]").forEach((j)=>{j.addEventListener("click",()=>{h=j.getAttribute("data-buyer-sort")||"spend",$=1,H(z,!1,null,!0)})}),z.querySelectorAll("[data-pick-buyer]").forEach((j)=>{j.addEventListener("click",()=>{let N=j.getAttribute("data-pick-buyer"),A=(I||[]).find((Y)=>Y.gamertag===N);if(A)u1(A,n,{onBackToList:(Y)=>cn(I,n,Y)})})}),z.querySelectorAll("[data-page-action='all-buyers-page']").forEach((j)=>{j.addEventListener("click",()=>{if(j.disabled)return;$=Math.max(1,Number(j.getAttribute("data-page"))||1),H(z,!1,null,!0)})})};P(k(),H,{skipHistory:u})}function i1(I){let{state:n}=I,u=_0(n),i=u?.performance||{label:"All Time",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0},O=a0(n.orders||[]),h=Number(u?.channels?.QRIS)||0,$=M0(u,n.accounts,n.ledgerEntries),k=e2(n.orders||[]),H=Number(n.presence?.totalOnline)||0,z=(Number(n.presence?.byStage?.checkout)||0)+(Number(n.presence?.byStage?.qris)||0),V=wI(n.visitorStats,n.financeRange||"all",Number(i.salesCount)||0),y=k.avgDailyTokens>0&&$.totalTokens>0?Math.round($.totalTokens/k.avgDailyTokens):null,_=$.totalCostumeTokens>0?` + ${X($.totalCostumeTokens)} cos`:"",W=$.totalAllTokens<=0?"0 tok":y!==null?`~${y}d runway (${X($.totalTokens)} tok${_})`:`${X($.totalTokens)} tok${_} ready`,j=[...n.orders||[]].sort((Z,C)=>(new Date(C.createdAt||0).getTime()||0)-(new Date(Z.createdAt||0).getTime()||0)).slice(0,5),N=n1(n,k.allOrderBuyers),A=N.slice(0,5),Y=(u?.categories||[]).filter((Z)=>Z.code==="HIVE"||Z.code==="COIN"),E=n.hiveEventSale||null,q=SI(i.label,n.financeRange||"all",Boolean(n.brazilEraOnly));return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Executive Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Business Overview</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${f(i.label)} &middot; ${n.maintenance?.active?"Maintenance Mode":"Storefront Live"} &middot;
              <span class="mono" style="color:var(--accent-text);font-weight:700;">${X(H)} online</span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
              ${U.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${U.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <!-- Operational Alerts Strip -->
        <div class="no-scrollbar" data-scroll-preserve="home-alerts" style="display:flex;align-items:center;gap:8px;overflow-x:auto;padding-bottom:2px;">
          ${O>0?`<button type="button" data-nav="orders" data-nav-order-filter="NEEDS_ACTION" class="badge badge-warning" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--warning);flex-shrink:0;"></span>
                       <span>${X(O)} Order(s) Need Action</span>
                     </button>`:`<button type="button" data-nav="orders" class="badge badge-success" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>
                       <span>All Orders Clear</span>
                     </button>`}
          ${h>0?`<button type="button" data-open-balance-sync="transfer" class="badge badge-accent mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       GoPay QRIS ${G(h)} ready to settle
                     </button>`:`<button type="button" data-nav="finance" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Treasury: ${G(u?.bankBalance||0)}
                     </button>`}
          <button type="button" data-nav-finance-subtab="wallets" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            Stock: ${f(W)}
          </button>
          <button type="button" data-nav="live" class="badge badge-info" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            <span class="${H>0?"live-pulse-dot":""}" style="width:7px;height:7px;border-radius:99px;background:var(--info);flex-shrink:0;"></span>
            <span>${X(H)} Live${z>0?` · ${z} Checkout`:""}</span>
          </button>
          ${E?.enabled?`<button type="button" data-nav-store-subtab="promos" class="badge badge-purple" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Event: ${f(E.eventName||"Hive Sale")} (-${Number(E.discountPercent)||0}%)
                     </button>`:""}
        </div>

        <!-- Core Business KPI Strip -->
        <div class="grid-4">
          <div class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Gross Revenue</span>
              <span class="badge badge-muted" style="font-size:10.5px;">${f(q)}</span>
            </div>
            <div class="mono kpi-val">${G(i.grossRevenue)}</div>
            <div class="mono kpi-sub">AOV <strong style="color:var(--text-secondary);">${G(i.aov)}</strong></div>
          </div>

          <button type="button" data-nav="finance" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Net Profit</span>
              <span class="badge ${i.netProfit>=0?"badge-success":"badge-danger"} mono" style="font-size:10.5px;">${i.marginPercent}%</span>
            </div>
            <div class="mono kpi-val" style="color:${i.netProfit>=0?"var(--success)":"var(--danger)"};">${G(i.netProfit)}</div>
            <div class="mono kpi-sub">COGS ${G(i.capitalCost)}</div>
          </button>

          <button type="button" data-nav="orders" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Completed Sales</span>
              <span class="badge badge-info mono" style="font-size:10.5px;">${k.successRate}% ok</span>
            </div>
            <div class="mono kpi-val">${X(i.salesCount)}</div>
            <div class="mono kpi-sub">Repeat ${k.repeatRate}% &middot; Gifted ${k.giftedRate}%</div>
          </button>

          <button type="button" data-nav="live" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${f(V.label)}</span>
              <span class="badge badge-purple mono" style="font-size:10.5px;">${V.cvr}% CVR</span>
            </div>
            <div class="mono kpi-val">${X(V.unique)}</div>
            <div class="mono kpi-sub">${V.returnRate}% returning &middot; ${X(H)} live</div>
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
                <div style="font-size:12px;color:var(--text-muted);">Tap any item or view all (${X(k.allProducts.length)})</div>
              </div>
              <button type="button" id="btn-home-all-products" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${X(k.allProducts.length)}) &rarr;</button>
            </div>

            ${k.topProducts.length===0?'<div class="recessed" style="padding:16px;font-size:12.5px;color:var(--text-muted);text-align:center;">No completed orders yet to rank products.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${k.topProducts.map((Z)=>`
                                   <button type="button" data-home-product="${f(Z.itemName)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:12.5px;">
                                       <div class="truncate" style="min-width:0;">
                                         <strong>${f(Z.itemName)}</strong>
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;"> &middot; ${X(Z.qty)}x</span>
                                       </div>
                                       <span class="mono" style="font-weight:800;flex-shrink:0;">${G(Z.revenue)}</span>
                                     </div>
                                     <div style="width:100%;height:6px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${Z.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}

            ${Y.length>0?`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--border);">
                         ${Y.map((Z)=>`
                                   <div class="recessed" style="padding:10px 12px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11.5px;color:var(--text-muted);">
                                       <span class="truncate">${f(Z.label)}</span>
                                       <strong class="mono">${Z.revenueSharePercent}%</strong>
                                     </div>
                                     <div class="mono" style="font-size:14px;font-weight:800;margin-top:3px;">${G(Z.grossRevenue)}</div>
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
                  Fulfillment <strong class="mono" style="color:var(--success);">${k.successRate}%</strong> &middot;
                  Refund/Fail <strong class="mono" style="color:var(--danger);">${k.refundFailRate}%</strong>
                </div>
              </div>
              <button type="button" data-nav="orders" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">Open Queue &rarr;</button>
            </div>

            ${j.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No orders loaded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${j.map((Z)=>{let C=Boolean(Z.buyerGamertag&&Z.gamertag&&String(Z.buyerGamertag).toLowerCase()!==String(Z.gamertag).toLowerCase());return`
                                   <button type="button" data-nav-order-id="${f(Z.id)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <strong class="truncate" style="font-size:13.5px;">${f(Z.itemName)}</strong>
                                         ${C?'<span class="badge badge-purple" style="font-size:10px;padding:1px 7px;">GIFT</span>':""}
                                       </div>
                                       <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         ${f(Z.gamertag)} &middot; ${f(Z.id)} &middot; ${f(E0(Z.createdAt))}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                                       <strong class="mono" style="font-size:13.5px;">${G(Z.totalNominal)}</strong>
                                       ${I0(Z.status)}
                                     </div>
                                   </button>
                                 `}).join("")}
                       </div>`}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Repeat Buyers</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap a buyer or view all (${X(N.length)})</div>
              </div>
              <button type="button" id="btn-home-all-buyers" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${X(N.length)}) &rarr;</button>
            </div>

            ${A.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No buyer profiles recorded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${A.map((Z)=>`
                                   <button type="button" data-home-buyer="${f(Z.gamertag)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;">
                                         ${Z.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${f(Z.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${X(Z.selfCount)}x &middot; Gifted ${X(Z.giftCount)}x${Z.visits>0?` &middot; ${X(Z.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13.5px;color:var(--accent-text);">${G(Z.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${f(E0(Z.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}
          </div>
        </div>
      </div>
    `}function O1(I,n){let u=I.querySelector("#home-view-root");if(!u)return()=>{};vn(u,n);let i=()=>{let O=e2(n.state.orders||[]),h=n1(n.state,O.allOrderBuyers);return{orderStats:O,allBuyers:h}};return u.querySelector("#btn-home-all-products")?.addEventListener("click",()=>{let{orderStats:O}=i();Rn(O.allProducts,n)}),u.querySelectorAll("[data-home-product]").forEach((O)=>{O.addEventListener("click",()=>{let h=O.getAttribute("data-home-product"),{orderStats:$}=i(),k=$.allProducts.find((H)=>H.itemName===h);if(k)I1(k,n,{onBackToList:()=>Rn($.allProducts,n)})})}),u.querySelector("#btn-home-all-buyers")?.addEventListener("click",()=>{let{allBuyers:O}=i();cn(O,n)}),u.querySelectorAll("[data-home-buyer]").forEach((O)=>{O.addEventListener("click",()=>{let h=O.getAttribute("data-home-buyer"),{allBuyers:$}=i(),k=$.find((H)=>H.gamertag===h);if(k)u1(k,n,{onBackToList:()=>cn($,n)})})}),u.querySelectorAll("[data-open-quicklog]").forEach((O)=>{O.addEventListener("click",()=>{Z0(n,O.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((O)=>{O.addEventListener("click",()=>{l0(n,O.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.allSettled([R0(n),J0(n),S0(n),j0(n)]),K("Business overview synced","success")}catch(O){K(O?.message||"Failed syncing business overview","error")}finally{n.state.financeLoading=!1,n.render()}}),()=>{}}var $1=5242880,PI=new Set(["image/jpeg","image/png","image/webp"]),mn="https://zwush.store",h1=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],vI=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function N1(I){return String(I||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function e0(I={},n=mn){let u=String(n||mn).trim().replace(/\/+$/,"")||mn,i=String(I?.targetMode||"ITEM").toUpperCase(),O=new URLSearchParams;if(i==="ITEM"){let k=String(I?.itemName||"").trim();if(k)O.set("item",k)}else if(i==="BANNER"){let k=String(I?.bannerId||"1").trim()||"1";O.set("banner",k)}else if(i==="CATEGORY"){let k=String(I?.category||"").trim(),H=String(I?.searchQuery||"").trim(),z=String(I?.sort||"").trim();if(k&&k!=="all")O.set("category",k);if(H)O.set("q",H);if(z)O.set("sort",z)}let h=N1(I?.voucherCode);if(h)O.set("voucher",h);if(I?.openCheckout&&i==="ITEM")O.set("checkout","1");let $=O.toString();return $?`${u}/?${$}`:`${u}/`}function A1(I={}){let n=Array.isArray(I.catalogItems)?I.catalogItems:[],u=Array.isArray(I.banners)?I.banners:[],i=u.find((O)=>O?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:i?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function H0(I){let n=A1(I);if(!I.linkGen||typeof I.linkGen!=="object")I.linkGen=n;let u=I.linkGen;if(!u.itemName&&!u._itemEdited&&n.itemName)u.itemName=n.itemName;if(!u.bannerId&&n.bannerId)u.bannerId=n.bannerId;return u}async function f1(I,n="Copied to clipboard"){try{await navigator.clipboard.writeText(I),K(n,"success")}catch{K("Copy failed; select URL manually","warning")}}function BI(I){let n="=".repeat((4-I.length%4)%4),u=(I+n).replace(/-/g,"+").replace(/_/g,"/"),i=window.atob(u),O=new Uint8Array(i.length);for(let h=0;h<i.length;++h)O[h]=i.charCodeAt(h);return O}function z1(I){if(!I)return"";let n=new Uint8Array(I),u="";for(let i=0;i<n.byteLength;i++)u+=String.fromCharCode(n[i]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function dI(I){return new Promise((n,u)=>{let i=new FileReader;i.onload=()=>{let O=String(i.result||""),h=O.indexOf(","),$=h>=0?O.slice(h+1):O;n({imageBase64:$,imageMimetype:I.type,previewUrl:O})},i.onerror=()=>u(new Error("Failed reading image file")),i.readAsDataURL(I)})}async function sn(I,n={}){if(!I)throw new Error("No file selected");if(!PI.has(I.type))throw new Error("Image must be JPEG, PNG, or WebP");if(I.size>$1)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(n.maxDimension)||1280),i=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let O="";try{O=URL.createObjectURL(I);let h=await new Promise((H,z)=>{let V=new Image;V.onload=()=>H(V),V.onerror=()=>z(new Error("Image decode failed")),V.src=O}),$=h.naturalWidth||h.width||0,k=h.naturalHeight||h.height||0;if($>0&&k>0){let H=Math.min(1,u/Math.max($,k)),z=Math.max(1,Math.round($*H)),V=Math.max(1,Math.round(k*H)),y=H<1,_=document.createElement("canvas");_.width=z,_.height=V;let W=_.getContext("2d");if(W){W.imageSmoothingEnabled=!0,W.imageSmoothingQuality="high",W.drawImage(h,0,0,z,V);let j=_.toDataURL("image/webp",i);if(j.startsWith("data:image/webp;base64,")){let N=j.slice(23),A=Math.floor(N.length*3/4);if((y||A<I.size*0.95)&&A<=$1)return{imageBase64:N,imageMimetype:"image/webp",previewUrl:j}}}}}catch{}finally{if(O)URL.revokeObjectURL(O)}}return dI(I)}function pI(){if(typeof navigator==="undefined")return"Admin Browser";let I=navigator.userAgent||"";if(/Android/i.test(I))return"Android PWA";if(/iPhone|iPad/i.test(I))return"iOS Device";if(/Linux/i.test(I))return"Linux Desktop";if(/Windows/i.test(I))return"Windows Desktop";if(/Mac/i.test(I))return"Mac Desktop";return"Admin Browser"}async function RI(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let I=await navigator.serviceWorker.getRegistration();if(!I)return null;let n=await I.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function S(I){let[n,u,i,O,h,$,k,H,z,V,y,_,W]=await Promise.allSettled([D("/api/accounts?includeArchived=true"),D("/api/admin/maintenance"),D("/api/vouchers/status"),D("/api/vouchers"),D("/api/banners/admin"),D("/api/catalog"),D("/api/admin/push/vapid-public-key"),D("/api/admin/push/subscriptions"),RI(),D("/api/admin/theme"),D("/api/admin/catalog/minecoins"),D("/api/admin/catalog/hive"),D("/api/admin/hive-sale")]),{state:j}=I;if(n.status==="fulfilled")j.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],j.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(u.status==="fulfilled")j.maintenance=u.value.maintenance||{active:!1,reason:null};if(i.status==="fulfilled")j.globalDiscount=Number(i.value.discountPercent)||0;if(O.status==="fulfilled")j.vouchers=Array.isArray(O.value.vouchers)?O.value.vouchers:[];if(h.status==="fulfilled")j.banners=Array.isArray(h.value.banners)?h.value.banners:[];if($.status==="fulfilled")j.catalogItems=Array.isArray($.value.items)?$.value.items:[];if(k.status==="fulfilled")j.vapid={publicKey:k.value.publicKey||"",configured:Boolean(k.value.configured)};if(H.status==="fulfilled")j.pushSubscriptions=Array.isArray(H.value.subscriptions)?H.value.subscriptions:[];if(z.status==="fulfilled")j.localPushEndpoint=z.value;if(V.status==="fulfilled")j.storefrontTheme=V.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(y.status==="fulfilled")j.minecoinProducts=Array.isArray(y.value.products)?y.value.products:[],j.minecoinsError=null;else j.minecoinsError=y.reason?.message||"Failed loading Minecoins catalog";if(_.status==="fulfilled")j.adminHiveItems=Array.isArray(_.value.items)?_.value.items:[],j.adminHiveSummary=_.value.summary||null,j.adminHiveError=null;else j.adminHiveError=_.reason?.message||"Failed loading Hive catalog";if(W.status==="fulfilled"&&W.value?.hiveSale)j.hiveEventSale=W.value.hiveSale}function cI(I){let n=Boolean(I.showArchivedAccounts),u=I.accounts.filter((k)=>n?!0:k.status!=="RETIRED"&&k.status!=="BANNED"),i=m(u,I.accountsPage||1,10);I.accountsPage=i.page;let O=I.accountsSummary?.totalTokens??0,h=I.accountsSummary?.totalCostumeTokens??(I.accounts||[]).filter((k)=>k.status!=="RETIRED"&&k.status!=="BANNED").reduce((k,H)=>k+(Number(H.costumeTokens)||0),0),$=I.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${X(O)} tok</strong>
              ${h>0?`&middot; <strong class="mono" style="color:var(--accent-text);">${X(h)} costume tok</strong>`:""}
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
          ${d({id:"switch-show-archived",checked:n,label:"Show Archived Accounts"})}
        </div>

        ${i.total===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div data-anim-panel="accounts-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${i.items.map((k)=>{let H=k.status==="RETIRED"||k.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${H?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${f(k.gamertag)}</strong>
                                      ${I0(k.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${f(E0(k.lastSyncedAt))}
                                    </div>
                                    ${k.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${f(k.statusNote)}</div>`:""}
                                  </div>
                                  <div style="text-align:right;flex-shrink:0;">
                                    <strong class="mono" style="font-size:16px;color:var(--accent-text);">${X(k.tokenBalance)} tok</strong>
                                    ${k.costumeTokens>0?`<div class="mono" style="font-size:12px;font-weight:700;color:var(--accent-text);margin-top:2px;">+${X(k.costumeTokens)} costume tok</div>`:""}
                                  </div>
                                </div>
                                ${!H?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${f(k.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${f(k.id)}" class="btn btn-sm btn-secondary">${k.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${f(k.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${f(k.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${f(w(k.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                     </div>
                     ${p({page:i.page,totalPages:i.totalPages,total:i.total,pageSize:10,action:"accounts-page",label:"accounts",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function mI(I){let n=I.maintenance||{active:!1,reason:null},i=[0,5,10,15,20,25,30].map((O)=>({value:String(O),label:`${O}%`}));return`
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
            ${d({id:"switch-maintenance",checked:Boolean(n.active),label:"Maintenance Mode"})}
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
          ${n.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${f(w(n.nextScheduledSyncAt))} (${f(n.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(I.globalDiscount)||0}%</strong>
          </div>
          ${c({options:i,value:String(I.globalDiscount||0),action:"set-discount"})}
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
    `}function bI(I){let n=m(I.vouchers||[],I.vouchersPage||1,10);return I.vouchersPage=n.page,`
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
                    ${n.items.map((u)=>{let i=u.discountType==="PERCENT"?`${u.discountValue}%`:G(u.discountValue),O=u.maxUses?`${u.usedCount}/${u.maxUses}`:`${u.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${f(u.code)}</strong>
                                      <span class="badge badge-accent mono">${f(i)}</span>
                                      <span class="badge ${u.active?"badge-success":"badge-muted"}">${u.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${f(O)}
                                      ${u.expiresAt?` &middot; Expires ${f(w(u.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${d({checked:Boolean(u.active),label:`Toggle voucher ${u.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${f(u.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${f(e0({targetMode:"VOUCHER_ONLY",voucherCode:u.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${f(u.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${f(u.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                     </div>
                     ${p({page:n.page,totalPages:n.totalPages,total:n.total,pageSize:10,action:"vouchers-page",label:"vouchers",hideIfSingle:!0})}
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
                                  ${d({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${f(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${f(e0({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${f(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${f(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function lI(I){let n=H0(I),u=h1.some((Y)=>Y.value===n.targetMode)?n.targetMode:"ITEM",i=Array.isArray(I.catalogItems)?I.catalogItems:[],O=Array.isArray(I.banners)?I.banners:[],h=Array.isArray(I.vouchers)?I.vouchers:[],$=String(n.itemSearch||"").trim().toLowerCase(),k=$?i.filter((Y)=>String(Y?.name||"").toLowerCase().includes($)):i,H=k.length>0?k.slice(0,60).map((Y)=>({value:Y.name,label:`${Y.name} (${Y.tokenCost} tok)`})):[{value:"",label:i.length===0?"Catalog not loaded yet":"No matching catalog items"}],z=[{value:"1",label:"First Active Banner (1)"},...O.map((Y)=>({value:Y.id,label:`#${Y.sortOrder} · ${Y.title}${Y.enabled?"":" (DISABLED)"}`}))],V=new Set;for(let Y of i){let E=String(Y?.categoryId||Y?.category||"").trim().toLowerCase();if(E)V.add(E)}let y=[{value:"",label:"All Categories"},...Array.from(V).sort().map((Y)=>({value:Y,label:Y.charAt(0).toUpperCase()+Y.slice(1)}))],_=[...h].sort((Y,E)=>Number(Boolean(E?.active))-Number(Boolean(Y?.active))),W=[{value:"",label:"No voucher"},..._.map((Y)=>{let E=Y.discountType==="PERCENT"?`${Y.discountValue}%`:G(Y.discountValue);return{value:Y.code,label:`${Y.code} (${E})${Y.active?"":" · INACTIVE"}`}})],j=N1(n.voucherCode);if(j&&!W.some((Y)=>Y.value===j))W.push({value:j,label:`${j} (Custom)`});let N=e0(n),A="";if(u==="ITEM")A=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${f(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${x({id:"lg-item-select",options:H,value:n.itemName||H[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${f(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")A=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${x({id:"lg-banner-select",options:z,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")A=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${x({id:"lg-category-select",options:y,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${f(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${x({id:"lg-sort-select",options:vI,value:n.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else A=`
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
          ${c({options:h1,value:u,action:"lg-mode"})}
        </div>

        ${A}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${x({id:"lg-voucher-select",options:W,value:j,action:"lg-set-voucher"})}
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
                     ${d({id:"lg-switch-checkout",checked:Boolean(n.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${f(N)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${f(N)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function oI(I){let n=L0(),u=I.vapid||{configured:!1,publicKey:""},i=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,O=Boolean(I.localPushEndpoint);return`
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
            ${d({id:"switch-store-theme",checked:n==="light",label:"Light Theme"})}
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
            ${d({id:"switch-push-device",checked:O,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!i||Boolean(I.pushBusy)})}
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
                                      Last push: ${f(h.lastUsedAt?E0(h.lastUsedAt):E0(h.createdAt))}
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
    `}var rI=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function Y1(I){let n=String(I||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function aI(I){let n=I.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(n.event||"default").toLowerCase(),i=n.fxEnabled!==!1;return`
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
          ${rI.map((O)=>{let h=u===O.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${f(O.value)}"
                  class="theme-option-card ${h?"is-selected":""}"
                  aria-pressed="${h?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${O.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${O.icon} ${f(O.label)}</strong>
                    ${h?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${f(O.desc)}</div>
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
          ${d({id:"switch-sf-theme-fx",checked:i,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function tI(I){let n=Array.isArray(I.minecoinProducts)?I.minecoinProducts:[],u=n.filter((i)=>i.active&&i.availabilityStatus==="AVAILABLE").length;return`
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
                    ${n.map((i)=>{let O=i.originalPrice>i.rupiahPrice&&i.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${i.resolvedImageUrl?`<img src="${f(i.resolvedImageUrl)}" alt="${f(i.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${f(i.name)}</strong>
                                        ${i.badge?`<span class="badge badge-accent">${f(i.badge)}</span>`:""}
                                        ${Y1(i.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${i.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${X(i.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${G(i.rupiahPrice)}</strong>
                                        ${O?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${G(i.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${d({checked:Boolean(i.active&&i.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${i.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${f(i.id)}"`})}
                                    <button type="button" data-mc-edit="${f(i.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${f(i.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function eI(I){let n=Array.isArray(I.adminHiveItems)?I.adminHiveItems:[],u=I.adminHiveSummary||{total:n.length,active:n.filter((V)=>V.active&&V.availabilityStatus==="AVAILABLE").length,expired:n.filter((V)=>V.availabilityStatus==="EXPIRED").length,soldOut:n.filter((V)=>V.availabilityStatus==="SOLD_OUT").length,hidden:n.filter((V)=>V.availabilityStatus==="HIDDEN").length,customized:n.filter((V)=>V.hasCustomImage||V.customName||V.customCategory||V.customNote).length},i=I.hiveCatalogFilter||"ALL",O=String(I.hiveCatalogSearch||"").trim().toLowerCase(),h=Number(I.hiveCatalogLimit)||24,$=n.filter((V)=>{if(i==="AVAILABLE"&&!(V.active&&V.availabilityStatus==="AVAILABLE"))return!1;if(i==="EXPIRED"&&V.availabilityStatus!=="EXPIRED")return!1;if(i==="SOLD_OUT"&&V.availabilityStatus!=="SOLD_OUT")return!1;if(i==="HIDDEN"&&V.availabilityStatus!=="HIDDEN")return!1;if(i==="CUSTOMIZED"&&!(V.hasCustomImage||V.customName||V.customCategory||V.customNote))return!1;if(O){if(!`${V.name} ${V.displayName||""} ${V.category} ${V.effectiveCategory||""} ${V.customNote||""}`.toLowerCase().includes(O))return!1}return!0}),k=m($,I.hiveCatalogPage||1,10);I.hiveCatalogPage=k.page;let H=k.items,z=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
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
          ${c({options:z,value:i,action:"hive-cat-filter"})}
        </div>

        ${I.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${f(I.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:H.length===0?`<div data-anim-panel="hive-archive-list" class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div data-anim-panel="hive-archive-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${H.map((V)=>{let y=Boolean(V.hasCustomImage||V.customName||V.customCategory||V.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!V.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${V.resolvedImageUrl?`<img src="${f(V.resolvedImageUrl)}" alt="${f(V.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${f(V.displayName)}</strong>
                                      ${Y1(V.availabilityStatus)}
                                      ${y?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${V.customName?`<span class="mono">Hive: ${f(V.name)}</span> &middot; `:""}
                                      <span>${f(V.effectiveCategory)}</span> &middot;
                                      <span class="mono">${X(V.tokenCost)} tok</span> &middot;
                                      <span class="mono">${G(V.rupiahPrice)}</span>
                                      ${V.soldCount>0?` &middot; ${X(V.soldCount)} sold`:""}
                                    </div>
                                    ${V.deactivatedAt&&V.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${f(w(V.deactivatedAt))}</div>`:""}
                                    ${V.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${f(V.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${f(V.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                     </div>
                     ${p({page:k.page,totalPages:k.totalPages,total:k.total,pageSize:10,action:"hive-cat-page",label:"items",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function E1(I){let n=Math.max(0,Math.floor(Number(I)||0)),u=Math.floor(n/86400),i=Math.floor(n%86400/3600),O=Math.floor(n%3600/60);if(u>0)return`${u}d ${i}h`;if(i>0)return`${i}h ${O}m`;return`${O}m ${n%60}s`}function W1(I){let n=String(I.level||"info").toLowerCase(),u=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",i=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",O=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",h="";try{h=new Date(I.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{h=String(I.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${f(h)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${i};color:${O};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${f(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${f(I.message||"")}</span>
    </div>`}function nu(I){let n=Array.isArray(I.serverLogs)?I.serverLogs:[],u=I.serverLogsLevel||"all",i=(I.serverLogsQuery||"").trim().toLowerCase(),O=Boolean(I.serverLogsLive),h=I.serverLogsMeta||null,$=n.filter((H)=>{if(u!=="all"&&String(H.level||"info").toLowerCase()!==u)return!1;if(i&&!String(H.message||"").toLowerCase().includes(i))return!1;return!0}),k=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${O?"badge-success":"badge-muted"}">${O?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${h?`Uptime ${f(E1(h.uptimeSec))} · RAM ${f(String(h.memoryMb??"-"))} MB · ${f(String(h.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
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
          <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-logs-level">
            ${c({options:k,value:u,action:"logs-level"})}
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
    `}function V1(I){if(!I)return{date:"",time:""};let n=new Date(I);if(!Number.isFinite(n.getTime()))return{date:"",time:""};let u=(i)=>String(i).padStart(2,"0");return{date:`${n.getUTCFullYear()}-${u(n.getUTCMonth()+1)}-${u(n.getUTCDate())}`,time:`${u(n.getUTCHours())}:${u(n.getUTCMinutes())}`}}function t0(I,n){let u=String(I||"").trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(u))return null;let i=/^\d{2}:\d{2}$/.test(String(n||"").trim())?String(n).trim():"23:59",[O,h,$]=u.split("-").map(Number),[k,H]=i.split(":").map(Number),z=new Date(Date.UTC(O,h-1,$,k,H,59,0));return Number.isFinite(z.getTime())?z.toISOString():null}function bn(I){let n=new Date;return new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+I,23,59,59,0)).toISOString()}function En(I){if(!I)return"Tidak ada timer (manual)";let n=new Date(I);if(!Number.isFinite(n.getTime()))return"Format tanggal tidak valid";let u=new Intl.DateTimeFormat("en-GB",{timeZone:"UTC",day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(n),i=new Intl.DateTimeFormat("id-ID",{timeZone:"Asia/Jakarta",day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(n),O=n.getTime()<=Date.now();return`${u} UTC · ${i} WIB${O?" (Sudah lewat)":""}`}function Iu(I){let n=I.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,endsAt:null,itemNames:[],itemDisplayPrices:{},seasonalItems:[],updatedAt:null},u=Array.isArray(n.itemNames)?n.itemNames:[],i=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},O=new Set(u.map((E)=>String(E).toLowerCase())),h=Array.isArray(n.seasonalItems)?n.seasonalItems:[],$=new Set(h.map((E)=>String(E?.itemName||"").toLowerCase())),k=Array.isArray(I.adminHiveItems)&&I.adminHiveItems.length>0?I.adminHiveItems.filter((E)=>E.active):Array.isArray(I.catalogItems)?I.catalogItems:[],H=new Map(k.map((E)=>[String(E.name||"").toLowerCase(),E])),z=String(I.hiveSaleSearch||"").trim().toLowerCase(),V=z?k.filter((E)=>String(E.name||"").toLowerCase().includes(z)):k,y=String(I.hiveSeasonalSearch||"").trim().toLowerCase(),_=y?k.filter((E)=>String(E.name||"").toLowerCase().includes(y)):k,W=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],j=[20,25,33,50],N=["Seasonal","Limited","Charity"],A=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0))),Y=V1(n.endsAt);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Discount &amp; Seasonal Items</h3>
              <span class="badge ${n.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${n.enabled&&u.length>0?`SALE LIVE · -${A}% (${u.length} item)`:"SALE OFF"}
              </span>
              ${h.length>0?`<span class="badge badge-info">SEASONAL · ${h.length} item</span>`:""}
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Satu menu untuk atur Diskon Event (auto-off &amp; auto-sync saat habis) dan Item Seasonal/Limited (penghapusan ikut auto-sync).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${d({id:"switch-hive-sale-showcase",checked:n.showShowcase!==!1,label:"Etalase Promo"})}
            ${d({id:"switch-hive-sale-enabled",checked:Boolean(n.enabled),label:"Enable Hive Event Sale"})}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${f(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${W.map((E)=>`<button type="button" data-hive-sale-preset-name="${f(E)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${f(E)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${A}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${j.map((E)=>`<button type="button" data-hive-sale-preset-pct="${E}" class="btn btn-sm ${A===E?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${E}%</button>`).join("")}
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
            <input id="input-hive-sale-end-date" type="date" class="field-input mono" style="width:165px;font-size:12px;" value="${f(Y.date)}" />
            <input id="input-hive-sale-end-time" type="time" class="field-input mono" style="width:115px;font-size:12px;" value="${f(Y.time||(Y.date?"23:59":""))}" />
            <span class="badge badge-muted mono" style="font-size:10.5px;">UTC</span>
            <span id="hive-sale-end-preview" class="mono" style="font-size:11.5px;color:var(--text-muted);">${f(En(n.endsAt))}</span>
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
                       ${u.map((E)=>{let q=H.get(String(E).toLowerCase())||null,Z=q?.tokenCost??null,C=Number(q?.originalPrice)||0,R=Number(q?.rupiahPrice)||0,T=C>0&&A>0&&A<80?Math.round(C/(1-A/100)/1000)*1000:C,g=i[E]??i[Object.keys(i).find((l)=>l.toLowerCase()===E.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${f(E)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${Z!==null?`Synced: ${Z} tok · `:""}${R>0?`Real Zwush: ${G(R)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${f(E)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${g!==""&&Number(g)>0?Number(g):""}"
                                         placeholder="${T>0?`Auto ${T}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${f(E)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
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
            ${V.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':V.slice(0,60).map((E)=>{let q=O.has(String(E.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${f(E.name)}" class="btn btn-sm ${q?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${q?"✓ ":"+ "}${f(E.displayName||E.name)}</button>`}).join("")}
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
                       ${h.map((E)=>{let q=V1(E.endsAt),Z=H.get(String(E.itemName||"").toLowerCase())||null;return`
                                 <div style="display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                                     <div style="min-width:150px;flex:1;">
                                       <div style="font-size:12.5px;font-weight:800;">❄️ ${f(E.itemName)}</div>
                                       <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                         ${Z?`${Z.tokenCost} tok · Aktif di katalog`:"Tidak aktif / belum di katalog"}
                                       </div>
                                     </div>
                                     <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                       <input
                                         type="text"
                                         maxlength="40"
                                         data-seasonal-label="${f(E.itemName)}"
                                         class="field-input"
                                         style="width:115px;padding:4px 8px;font-size:11.5px;"
                                         value="${f(E.label||"Seasonal")}"
                                         placeholder="Seasonal"
                                       />
                                       ${N.map((C)=>`<button type="button" data-seasonal-preset-label="${f(E.itemName)}" data-preset-val="${f(C)}" class="btn btn-sm ${E.label===C?"btn-primary":"btn-ghost"}" style="font-size:10.5px;padding:3px 7px;">${f(C)}</button>`).join("")}
                                       <button type="button" data-seasonal-toggle-item="${f(E.itemName)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                     </div>
                                   </div>
                                   <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                                     <input type="date" data-seasonal-end-date="${f(E.itemName)}" class="field-input mono" style="width:155px;padding:4px 8px;font-size:11.5px;" value="${f(q.date)}" />
                                     <input type="time" data-seasonal-end-time="${f(E.itemName)}" class="field-input mono" style="width:105px;padding:4px 8px;font-size:11.5px;" value="${f(q.time||(q.date?"23:59":""))}" />
                                     <span class="badge badge-muted mono" style="font-size:10px;">UTC</span>
                                     <button type="button" data-seasonal-utc2359="${f(E.itemName)}" class="btn btn-sm btn-secondary" style="font-size:10.5px;padding:3px 8px;">23:59 UTC</button>
                                     ${n.endsAt?`<button type="button" data-seasonal-copy-event-end="${f(E.itemName)}" class="btn btn-sm btn-ghost" style="font-size:10.5px;padding:3px 8px;">Ikut Event</button>`:""}
                                     ${E.endsAt?`<button type="button" data-seasonal-clear-end="${f(E.itemName)}" class="btn btn-sm btn-ghost" style="font-size:10.5px;padding:3px 7px;color:var(--danger);">× Timer</button>`:""}
                                   </div>
                                   <div class="mono" data-seasonal-preview="${f(E.itemName)}" style="font-size:11px;color:var(--text-muted);">
                                     ${f(En(E.endsAt))}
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
            ${_.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':_.slice(0,60).map((E)=>{let q=$.has(String(E.name||"").toLowerCase());return`<button type="button" data-seasonal-toggle-item="${f(E.name)}" class="btn btn-sm ${q?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${q?"❄️ ":"+ "}${f(E.displayName||E.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Banner yang mengarah ke Etalase Promo atau item di atas otomatis menampilkan countdown di zwush.store.
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Event &amp; Seasonal</button>
        </div>
      </div>
    `}var uu=[{key:"catalog",label:"Catalog & Accounts"},{key:"promos",label:"Theme & Promos"},{key:"controls",label:"Store Controls"},{key:"system",label:"Logs & Security"}];function _1(I){let{state:n}=I,u=n.storeSubTab||"catalog",i=u==="promos"?`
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
            ${U.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="store-subtabs" role="tablist" aria-label="Store sections">
          ${uu.map((O)=>{let h=u===O.key;return`<button type="button" role="tab" aria-selected="${h?"true":"false"}" data-store-subtab="${O.key}" class="subtab-pill ${h?"is-active":""}">${f(O.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
          ${i}
        </div>
      </div>
    `}function iu(I){P(`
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
        `,async(n)=>{let u=n.querySelector("#ms-login-status");try{let i=await Q("/api/accounts/login",{});if(!n.isConnected)return;let O=i.fullUrl||i.verificationUri||"https://www.microsoft.com/link",h=typeof i.loginBrowserUrl==="string"&&i.loginBrowserUrl?i.loginBrowserUrl:"";u.innerHTML=`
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
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${f(i.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${f(O)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${h?"btn-secondary":"btn-primary"}">${h?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(h),K("Proxied login link copied","success")}catch{K("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.userCode||""),K("Device code copied","success")}catch{K("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await S(I),I.render(),F(),K("Accounts refreshed","success")})}catch(i){if(!n.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${f(i?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function k1(I,n){let u=Boolean(I),i=I?.discountType||"PERCENT",O=I?Boolean(I.active):!0,h=T0(I?.expiresAt),$=`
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
            ${c({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:i,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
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
                     ${d({id:"v-active-switch",checked:O,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;P($,(k)=>{let H=k.querySelector("#v-val-label");a(k,"v-type",(z)=>{if(i=z,H)H.textContent=i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),k.querySelector("#v-active-switch")?.addEventListener("click",(z)=>{O=!O,z.currentTarget.setAttribute("aria-checked",O?"true":"false")}),k.querySelector("#voucher-modal-form")?.addEventListener("submit",async(z)=>{z.preventDefault();let V=k.querySelector("#v-code").value.trim().toUpperCase(),y=Number(k.querySelector("#v-val").value),_=k.querySelector("#v-max").value.trim(),W=k.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(V)){K("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(i==="PERCENT"&&(y<1||y>90)){K("Percentage discount must be 1–90%","error");return}if(i==="FLAT"&&y<1000){K("Flat discount must be at least Rp 1.000","error");return}let j={discountType:i,discountValue:y,maxUses:_?Number(_):null,expiresAt:W?new Date(W).toISOString():null},N=k.querySelector("#v-submit");N.disabled=!0;try{if(u)await i0(`/api/vouchers/${encodeURIComponent(V)}`,{...j,active:O}),K(`Updated voucher ${V}`,"success");else await Q("/api/vouchers",{code:V,...j}),K(`Created voucher ${V}`,"success");F(),await S(n),n.render()}catch(A){K(A?.message||"Failed saving voucher","error"),N.disabled=!1}})})}function H1(I,n){let u=Boolean(I),i=I?.actionType||"NONE",O=I?Boolean(I.enabled):!0,h=I?.imageUrl?"url":"upload",$=null,k=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],H=(n.state.catalogItems||[]).map((V)=>({value:V.name,label:`${V.name} (${V.tokenCost} tok)`})),z=`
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
            ${x({id:"b-action-type",options:k,value:i,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${f(I?.actionValue||"")}" placeholder="${i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${i==="EVENT_SALE"||i==="NONE"?"disabled":""} />
            ${H.length>0?`<div id="b-item-picker-wrap" style="display:${i==="ITEM"?"block":"none"};margin-top:4px;">
                         ${x({id:"b-item-picker",options:H,value:I?.actionValue||H[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${c({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:h,action:"b-img-mode"})}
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
          ${d({id:"b-enabled-switch",checked:O,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;P(z,(V)=>{let y=V.querySelector("#b-item-picker-wrap"),_=V.querySelector("#b-action-val"),W=V.querySelector("#b-img-upload-box"),j=V.querySelector("#b-img-url-box"),N=t(V,(A,Y)=>{if(A==="set-banner-act"){if(i=Y,y)y.style.display=i==="ITEM"?"block":"none";if(_){let E=i==="NONE"||i==="EVENT_SALE";if(_.disabled=E,_.placeholder=i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",E)_.value=""}}else if(A==="pick-banner-item"&&_)_.value=Y});return a(V,"b-img-mode",(A)=>{if(h=A,W)W.style.display=h==="upload"?"block":"none";if(j)j.style.display=h==="url"?"block":"none"}),V.querySelector("#b-img-file")?.addEventListener("change",async(A)=>{let Y=A.target.files?.[0];if(!Y){$=null;return}try{$=await sn(Y),K(`Image ready (${Math.round(Y.size/1024)} KB)`,"info")}catch(E){$=null,A.target.value="",K(E?.message||"Invalid image","error")}}),V.querySelector("#b-enabled-switch")?.addEventListener("click",(A)=>{O=!O,A.currentTarget.setAttribute("aria-checked",O?"true":"false")}),V.querySelector("#banner-modal-form")?.addEventListener("submit",async(A)=>{A.preventDefault();let Y={title:V.querySelector("#b-title").value.trim(),subtitle:V.querySelector("#b-subtitle").value.trim()||null,badge:V.querySelector("#b-badge").value.trim()||null,ctaLabel:V.querySelector("#b-cta").value.trim()||null,actionType:i,actionValue:i==="NONE"||i==="EVENT_SALE"?null:_.value.trim()||null,sortOrder:Number(V.querySelector("#b-sort").value)||0,enabled:O};if(h==="upload"){if($)Y.imageBase64=$.imageBase64,Y.imageMimetype=$.imageMimetype;else if(!u){K("Please upload a banner image or switch to HTTPS URL","error");return}}else{let q=V.querySelector("#b-img-url").value.trim();if(q)Y.imageUrl=q;else if(!u){K("Please enter an https:// image URL","error");return}}let E=V.querySelector("#b-submit");E.disabled=!0;try{if(u)await i0(`/api/banners/${encodeURIComponent(I.id)}`,Y),K("Banner updated","success");else await Q("/api/banners",Y),K("Banner created","success");F(),await S(n),n.render()}catch(q){K(q?.message||"Failed saving banner","error"),E.disabled=!1}}),N})}async function Ou(I){let{state:n}=I;if(!("serviceWorker"in navigator)||!("PushManager"in window)){K("Web Push is not supported in this browser","error");return}n.pushBusy=!0,I.render();try{let u=await navigator.serviceWorker.ready,i=await u.pushManager.getSubscription();if(i){let O=i.endpoint;await i.unsubscribe();let h=n.pushSubscriptions.find(($)=>$.endpoint===O);if(h)await X0(`/api/admin/push/subscriptions/${encodeURIComponent(h.id)}`);n.localPushEndpoint=null,K("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){K("Notification permission denied by browser","warning");return}let h=n.vapid?.publicKey;if(!h){K("VAPID public key is not configured on backend","error");return}let $=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:BI(h)}),k=z1($.getKey("p256dh")),H=z1($.getKey("auth"));await Q("/api/admin/push/subscribe",{endpoint:$.endpoint,keys:{p256dh:k,auth:H},deviceLabel:pI(),userAgent:navigator.userAgent}),n.localPushEndpoint=$.endpoint,K("Web Push enabled on this device","success")}await S(I)}catch(u){K(u?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,I.render()}}async function $u(I,n,u){let i=u.state.accounts.find((O)=>O.id===I);if(!i)return;if(n==="refresh"){try{await Q(`/api/accounts/${encodeURIComponent(I)}/refresh`,{}),K(`Refreshed ${i.gamertag}`,"success"),await S(u),u.render()}catch(O){K(O?.message||`Failed refreshing ${i.gamertag}`,"error")}return}if(n==="toggle"){let O=i.status==="DISABLED"?"ACTIVE":"DISABLED";try{await i0(`/api/accounts/${encodeURIComponent(I)}`,{status:O}),K(`${i.gamertag} set to ${O}`,"success"),await S(u),u.render()}catch(h){K(h?.message||"Failed updating account status","error")}return}if(n==="retire"){s({title:`Archive ${i.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:O})=>{await Q(`/api/accounts/${encodeURIComponent(I)}/retire`,O?{note:O}:{}),K(`${i.gamertag} archived (RETIRED)`,"info"),await S(u),u.render()}});return}if(n==="ban")s({title:`Ban ${i.gamertag} (BANNED)?`,message:`Marks ${i.gamertag} BANNED, zeros its token balance (${i.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:O})=>{await Q(`/api/accounts/${encodeURIComponent(I)}/ban`,O?{note:O}:{}),K(`${i.gamertag} marked BANNED`,"info"),await S(u),u.render()}})}function J1(I,n){let u=I.querySelector("#store-view-root");if(!u)return()=>{};u.querySelectorAll("[data-store-subtab]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-store-subtab")||"catalog";if(A===(n.state.storeSubTab||"catalog"))return;n.state.storeSubTab=A,n.pushHistoryState?.(),n.render()})});let i=()=>{let N=H0(n.state),A=e0(N),Y=u.querySelector("#lg-url-preview");if(Y)Y.textContent=A;let E=u.querySelector("#btn-lg-open");if(E)E.setAttribute("href",A)},O=t(u,(N,A)=>{let Y=H0(n.state);if(N==="lg-set-item"){Y.itemName=A||"",Y._itemEdited=!0;let E=u.querySelector("#lg-item-input");if(E)E.value=Y.itemName;i()}else if(N==="lg-set-banner")Y.bannerId=A||"1",i();else if(N==="lg-set-category")Y.category=A||"",i();else if(N==="lg-set-sort")Y.sort=A||"",i();else if(N==="lg-set-voucher"){Y.voucherCode=A||"";let E=u.querySelector("#lg-voucher-input");if(E)E.value=Y.voucherCode;i()}});a(u,"lg-mode",(N)=>{let A=H0(n.state);A.targetMode=N||"ITEM",n.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(N)=>{let A=H0(n.state),Y=N.target.selectionStart,E=N.target.selectionEnd;A.itemSearch=N.target.value,n.render();let q=I.querySelector("#lg-item-search");if(q){if(q.focus(),Y!==null&&E!==null)q.setSelectionRange(Y,E)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(N)=>{let A=H0(n.state);A.itemName=N.target.value,A._itemEdited=!0,i()}),u.querySelector("#lg-search-input")?.addEventListener("input",(N)=>{let A=H0(n.state);A.searchQuery=N.target.value,i()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(N)=>{let A=H0(n.state);A.voucherCode=N.target.value,i()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let N=H0(n.state);N.openCheckout=!N.openCheckout,n.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let N=e0(H0(n.state));f1(N,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=A1(n.state),n.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-copy-store-url");if(A)f1(A,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await S(n),n.render(),K("Store settings synced","success")}catch(N){K(N?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let N=await Q("/api/accounts/refresh-all?includeArchived=true",{});K(`Refreshed ${N.refreshed??0} account(s)${N.failed?` (${N.failed} failed)`:""}`,"success"),await S(n)}catch(N){K(N?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{iu(n)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),u.querySelectorAll("[data-acc-act]").forEach((N)=>{N.addEventListener("click",()=>{$u(N.getAttribute("data-acc-id"),N.getAttribute("data-acc-act"),n)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let N=!n.state.maintenance?.active,A=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let Y=await Q("/api/admin/maintenance",{active:N,reason:A});n.state.maintenance=Y.maintenance,n.render(),K(`Maintenance mode ${N?"ON":"OFF"}`,N?"warning":"success")}catch(Y){K(Y?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let N=Boolean(n.state.maintenance?.active),A=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let Y=await Q("/api/admin/maintenance",{active:N,reason:A});n.state.maintenance=Y.maintenance,n.render(),K("Maintenance reason saved","success")}catch(Y){K(Y?.message||"Failed saving reason","error")}});let h=async(N)=>{let A=Math.trunc(Number(N));if(!Number.isFinite(A)||A<0||A>90){K("Discount must be 0% to 90%","error");return}try{let Y=await Q("/api/vouchers/discount",{percent:A});n.state.globalDiscount=Number(Y.discountPercent??A),n.render(),K(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(Y){K(Y?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((N)=>{N.addEventListener("click",()=>{h(N.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(N)=>{N.preventDefault();let A=u.querySelector("#input-custom-discount")?.value;h(A)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(N)=>{let A=N.currentTarget;A.disabled=!0;try{let Y=await D("/api/catalog/sync");K(Y.message||"Catalog sync started","success")}catch(Y){K(Y?.message||"Catalog sync failed","error")}finally{A.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(N)=>{let A=N.currentTarget;A.disabled=!0;try{await Q("/api/catalog/sync-marketplace",{}),K("Marketplace images enriched","success"),await S(n),n.render()}catch(Y){K(Y?.message||"Marketplace sync failed","error")}finally{A.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>k1(null,n)),u.querySelectorAll("[data-voucher-edit]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-voucher-edit"),Y=n.state.vouchers.find((E)=>E.code===A);if(Y)k1(Y,n)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((N)=>{N.addEventListener("click",async()=>{let A=N.getAttribute("data-voucher-code"),Y=n.state.vouchers.find((E)=>E.code===A);if(!Y)return;try{await i0(`/api/vouchers/${encodeURIComponent(A)}`,{active:!Y.active}),K(`Voucher ${A} ${!Y.active?"activated":"deactivated"}`,"success"),await S(n),n.render()}catch(E){K(E?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-voucher-del");s({title:`Delete Voucher ${A}?`,message:`Permanently deletes voucher ${A} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await X0(`/api/vouchers/${encodeURIComponent(A)}`),K(`Voucher ${A} deleted`,"info"),await S(n),n.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>H1(null,n)),u.querySelectorAll("[data-banner-edit]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-banner-edit"),Y=n.state.banners.find((E)=>E.id===A);if(Y)H1(Y,n)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((N)=>{N.addEventListener("click",async()=>{let A=N.getAttribute("data-banner-id"),Y=n.state.banners.find((E)=>E.id===A);if(!Y)return;try{await i0(`/api/banners/${encodeURIComponent(A)}`,{enabled:!Y.enabled}),K(`Banner "${Y.title}" ${!Y.enabled?"enabled":"disabled"}`,"success"),await S(n),n.render()}catch(E){K(E?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-banner-del"),Y=n.state.banners.find((E)=>E.id===A);s({title:`Delete Banner "${Y?.title||A}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await X0(`/api/banners/${encodeURIComponent(A)}`),K("Banner deleted","info"),await S(n),n.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{Cn(L0()==="light"?"dark":"light"),n.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(N)=>{N.preventDefault();let A=u.querySelector("#pin-current").value.trim(),Y=u.querySelector("#pin-next").value.trim(),E=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(A)||!/^\d{4,8}$/.test(Y)){K("PIN must be 4 to 8 digits","error");return}if(Y!==E){K("New PIN and confirmation do not match","error");return}let q=u.querySelector("#btn-change-pin");q.disabled=!0;try{await Q("/api/admin/auth/change-pin",{currentPin:A,newPin:Y}),K("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(Z){K(Z?.message||"Failed changing PIN","error")}finally{q.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{Ou(n)}),u.querySelectorAll("[data-push-del]").forEach((N)=>{N.addEventListener("click",async()=>{let A=N.getAttribute("data-push-del");try{await X0(`/api/admin/push/subscriptions/${encodeURIComponent(A)}`),K("Removed push subscription","info"),await S(n),n.render()}catch(Y){K(Y?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(N)=>{let A=N.currentTarget;A.disabled=!0;try{let Y=await Q("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});K(`Test push dispatched (${Y.sent??0} sent, ${Y.failed??0} failed)`,"success")}catch(Y){K(Y?.message||"Failed sending test push","error")}finally{A.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((N)=>{N.addEventListener("click",async()=>{let A=N.getAttribute("data-sf-theme-event")||"default",Y=n.state.storefrontTheme?.fxEnabled!==!1;try{let E=await Q("/api/admin/theme",{event:A,fxEnabled:Y});n.state.storefrontTheme=E.theme||{event:A,fxEnabled:Y},n.render(),K(`Storefront theme set to ${A.toUpperCase()}`,"success")}catch(E){K(E?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let N=n.state.storefrontTheme?.event||"default",A=n.state.storefrontTheme?.fxEnabled===!1;try{let Y=await Q("/api/admin/theme",{event:N,fxEnabled:A});n.state.storefrontTheme=Y.theme||{event:N,fxEnabled:A},n.render(),K(`Storefront particle FX ${A?"enabled":"disabled"}`,"success")}catch(Y){K(Y?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>y1(null,n)),u.querySelectorAll("[data-mc-edit]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-mc-edit"),Y=(n.state.minecoinProducts||[]).find((E)=>E.id===A);if(Y)y1(Y,n)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((N)=>{N.addEventListener("click",async()=>{let A=N.getAttribute("data-mc-id"),Y=(n.state.minecoinProducts||[]).find((q)=>q.id===A);if(!Y)return;let E=!(Y.active&&Y.availabilityStatus==="AVAILABLE");try{await i0(`/api/admin/catalog/minecoins/${encodeURIComponent(A)}`,{active:E,availabilityStatus:E?"AVAILABLE":"HIDDEN"}),K(`Minecoins "${Y.name}" ${E?"published":"hidden"}`,"success"),await S(n),n.render()}catch(q){K(q?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-mc-del"),Y=(n.state.minecoinProducts||[]).find((E)=>E.id===A);s({title:`Delete Minecoins "${Y?.name||A}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await X0(`/api/admin/catalog/minecoins/${encodeURIComponent(A)}`),K("Minecoins product deleted","info"),await S(n),n.render()}})})}),a(u,"hive-cat-filter",(N)=>{n.state.hiveCatalogFilter=N||"ALL",n.state.hiveCatalogPage=1,n.markPanelChange?.("hive-archive-list"),n.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(N)=>{let A=N.target.selectionStart,Y=N.target.selectionEnd;n.state.hiveCatalogSearch=N.target.value,n.state.hiveCatalogPage=1,n.render();let E=I.querySelector("#input-hive-catalog-search");if(E){if(E.focus(),A!==null&&Y!==null)E.setSelectionRange(A,Y)}}),W0(u,"hive-cat-page",(N)=>{n.state.hiveCatalogPage=N,n.markPanelChange?.("hive-archive-list"),n.render()}),W0(u,"vouchers-page",(N)=>{n.state.vouchersPage=N,n.markPanelChange?.("vouchers-list"),n.render()}),W0(u,"accounts-page",(N)=>{n.state.accountsPage=N,n.markPanelChange?.("accounts-list"),n.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-hive-item-edit"),Y=(n.state.adminHiveItems||[]).find((E)=>E.id===A);if(Y)hu(Y,n)})});let $=null,k=!1,H=!1,z=()=>{let N=u.querySelector("#server-logs-terminal"),A=u.querySelector("#logs-meta-line"),Y=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],E=n.state.serverLogsLevel||"all",q=(n.state.serverLogsQuery||"").trim().toLowerCase(),Z=Y.filter((C)=>{if(E!=="all"&&String(C.level||"info").toLowerCase()!==E)return!1;if(q&&!String(C.message||"").toLowerCase().includes(q))return!1;return!0});if(A&&n.state.serverLogsMeta){let C=n.state.serverLogsMeta;A.textContent=`Uptime ${E1(C.uptimeSec)} · RAM ${C.memoryMb??"-"} MB · ${C.totalBuffered??Y.length} lines buffered (secrets redacted)`}if(N){let C=N.scrollHeight-N.scrollTop-N.clientHeight<48;if(N.innerHTML=Z.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${Y.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:Z.map(W1).join(""),C)N.scrollTop=N.scrollHeight}},V=async({incremental:N=!1}={})=>{if(k||H)return;H=!0;try{let A=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],Y=N&&A.length>0?A[A.length-1].id||0:0,E=new URLSearchParams({limit:"300"});if(Y>0)E.set("after",String(Y));let q=await D(`/api/admin/logs?${E.toString()}`);if(k)return;let Z=Array.isArray(q.logs)?q.logs:[];if(N&&Y>0){if(Z.length>0){let C=[...A,...Z];n.state.serverLogs=C.length>600?C.slice(C.length-600):C}}else n.state.serverLogs=Z;n.state.serverLogsMeta={latestId:q.latestId||0,totalBuffered:q.totalBuffered??n.state.serverLogs.length,uptimeSec:q.uptimeSec??0,memoryMb:q.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,z()}catch(A){if(!k){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=A?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,$)clearInterval($),$=null;n.render()}}finally{H=!1}};if(n.state.serverLogsLive)V({incremental:n.state.serverLogs.length>0}),$=setInterval(()=>{if(document.visibilityState==="visible")V({incremental:!0})},2500);a(u,"logs-level",(N)=>{n.state.serverLogsLevel=N||"all",n.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(N)=>{n.state.serverLogsQuery=N.target.value,z()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await V({incremental:!1}),!k)n.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let N=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(N.length===0){K("No logs to copy","info");return}let A=N.map((E)=>`[${E.timestamp}] [${String(E.level||"info").toUpperCase()}] ${E.message}`).join(`
`),Y=await copyText(A);K(Y?`Copied ${N.length} log line(s)`:"Clipboard blocked",Y?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await Q("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;K("Server log buffer cleared","info"),n.render()}catch(N){K(N?.message||"Failed clearing server logs","error")}});let y=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,endsAt:null,itemNames:[],itemDisplayPrices:{},seasonalItems:[],updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(n.state.hiveEventSale.endsAt===void 0)n.state.hiveEventSale.endsAt=null;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};if(!Array.isArray(n.state.hiveEventSale.seasonalItems))n.state.hiveEventSale.seasonalItems=[];return n.state.hiveEventSale},_=()=>{let N=y(),A=u.querySelector("#input-hive-sale-end-date"),Y=u.querySelector("#input-hive-sale-end-time"),E=u.querySelector("#hive-sale-end-preview"),q=String(A?.value||"").trim(),Z=String(Y?.value||"").trim();if(q&&!Z&&Y)Z="23:59",Y.value=Z;if(N.endsAt=t0(q,Z),E)E.textContent=En(N.endsAt)};u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let N=y();N.enabled=!N.enabled,n.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let N=y();N.showShowcase=N.showShowcase===!1,n.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(N)=>{y().eventName=N.target.value}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(N)=>{y().showcaseSubtitle=N.target.value}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{y().showcaseSubtitle="",n.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(N)=>{let A=Math.max(0,Math.min(80,Math.round(Number(N.target.value)||0)));y().discountPercent=A}),u.querySelector("#input-hive-sale-end-date")?.addEventListener("change",_),u.querySelector("#input-hive-sale-end-time")?.addEventListener("change",_),u.querySelector("#btn-hive-sale-end-utc2359")?.addEventListener("click",()=>{let N=y(),A=String(u.querySelector("#input-hive-sale-end-date")?.value||"").trim();if(A)N.endsAt=t0(A,"23:59");else N.endsAt=bn(1);n.render()}),u.querySelectorAll("[data-hive-sale-end-days]").forEach((N)=>{N.addEventListener("click",()=>{let A=Number(N.getAttribute("data-hive-sale-end-days"))||7;y().endsAt=bn(A),n.render()})}),u.querySelector("#btn-hive-sale-end-clear")?.addEventListener("click",()=>{y().endsAt=null,n.render()}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((N)=>{N.addEventListener("click",()=>{y().eventName=N.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",n.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((N)=>{N.addEventListener("click",()=>{y().discountPercent=Number(N.getAttribute("data-hive-sale-preset-pct"))||33,n.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(N)=>{let A=N.target.selectionStart,Y=N.target.selectionEnd;n.state.hiveSaleSearch=N.target.value,n.render();let E=I.querySelector("#input-hive-sale-search");if(E){if(E.focus(),A!==null&&Y!==null)E.setSelectionRange(A,Y)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((N)=>{N.addEventListener("input",(A)=>{let Y=N.getAttribute("data-hive-sale-item-price")||"";if(!Y)return;let E=y(),q=Math.round(Number(A.target.value)||0);if(q>=1000)E.itemDisplayPrices[Y]=q;else delete E.itemDisplayPrices[Y]})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let N=y(),Y=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((Z)=>Z.active):n.state.catalogItems||[]).filter((Z)=>/\b(rank|upgrade)\b/i.test(String(Z.name||""))||String(Z.categoryId||"").toLowerCase()==="rank").map((Z)=>Z.name),E=new Set((N.itemNames||[]).map((Z)=>Z.toLowerCase())),q=[...N.itemNames||[]];for(let Z of Y)if(!E.has(Z.toLowerCase()))q.push(Z),E.add(Z.toLowerCase());N.itemNames=q,n.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let N=y();N.itemNames=[],N.itemDisplayPrices={},n.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-hive-sale-toggle-item")||"";if(!A)return;let Y=y(),E=Array.isArray(Y.itemNames)?[...Y.itemNames]:[],q=E.findIndex((Z)=>Z.toLowerCase()===A.toLowerCase());if(q>=0)E.splice(q,1),delete Y.itemDisplayPrices[A];else E.push(A);Y.itemNames=E,n.render()})});let W=(N,A)=>(N.seasonalItems||[]).find((Y)=>String(Y?.itemName||"").toLowerCase()===String(A).toLowerCase()),j=(N)=>{let A=y(),Y=W(A,N);if(!Y)return;let E=CSS.escape?CSS.escape(N):N.replace(/"/g,"\\\""),q=u.querySelector(`[data-seasonal-end-date="${E}"]`),Z=u.querySelector(`[data-seasonal-end-time="${E}"]`),C=u.querySelector(`[data-seasonal-preview="${E}"]`),R=String(q?.value||"").trim(),T=String(Z?.value||"").trim();if(R&&!T&&Z)T="23:59",Z.value=T;if(Y.endsAt=t0(R,T),C)C.textContent=En(Y.endsAt)};return u.querySelector("#input-hive-seasonal-search")?.addEventListener("input",(N)=>{let A=N.target.selectionStart,Y=N.target.selectionEnd;n.state.hiveSeasonalSearch=N.target.value,n.render();let E=I.querySelector("#input-hive-seasonal-search");if(E){if(E.focus(),A!==null&&Y!==null)E.setSelectionRange(A,Y)}}),u.querySelector("#btn-hive-seasonal-clear")?.addEventListener("click",()=>{y().seasonalItems=[],n.render()}),u.querySelectorAll("[data-seasonal-toggle-item]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-seasonal-toggle-item")||"";if(!A)return;let Y=y(),E=[...Y.seasonalItems],q=E.findIndex((Z)=>String(Z?.itemName||"").toLowerCase()===A.toLowerCase());if(q>=0)E.splice(q,1);else E.push({itemName:A,label:"Seasonal",endsAt:Y.endsAt||null});Y.seasonalItems=E,n.render()})}),u.querySelectorAll("[data-seasonal-label]").forEach((N)=>{N.addEventListener("input",(A)=>{let Y=N.getAttribute("data-seasonal-label")||"",E=W(y(),Y);if(E)E.label=A.target.value})}),u.querySelectorAll("[data-seasonal-preset-label]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-seasonal-preset-label")||"",Y=N.getAttribute("data-preset-val")||"Seasonal",E=W(y(),A);if(E)E.label=Y,n.render()})}),u.querySelectorAll("[data-seasonal-end-date]").forEach((N)=>{N.addEventListener("change",()=>{j(N.getAttribute("data-seasonal-end-date")||"")})}),u.querySelectorAll("[data-seasonal-end-time]").forEach((N)=>{N.addEventListener("change",()=>{j(N.getAttribute("data-seasonal-end-time")||"")})}),u.querySelectorAll("[data-seasonal-utc2359]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-seasonal-utc2359")||"",Y=y(),E=W(Y,A);if(!E)return;let q=CSS.escape?CSS.escape(A):A.replace(/"/g,"\\\""),Z=String(u.querySelector(`[data-seasonal-end-date="${q}"]`)?.value||"").trim();E.endsAt=Z?t0(Z,"23:59"):bn(1),n.render()})}),u.querySelectorAll("[data-seasonal-copy-event-end]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-seasonal-copy-event-end")||"",Y=y(),E=W(Y,A);if(E&&Y.endsAt)E.endsAt=Y.endsAt,n.render()})}),u.querySelectorAll("[data-seasonal-clear-end]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-seasonal-clear-end")||"",Y=W(y(),A);if(Y)Y.endsAt=null,n.render()})}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(N)=>{let A=N.currentTarget,Y=y();_();let E=(u.querySelector("#input-hive-sale-name")?.value||Y.eventName||"Hive Event Sale").trim(),q=String(u.querySelector("#input-hive-sale-subtitle")?.value??Y.showcaseSubtitle??"").trim().slice(0,180),Z=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??Y.discountPercent)||0))),C={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((T)=>{let g=T.getAttribute("data-hive-sale-item-price")||"",l=Math.round(Number(T.value)||0);if(g&&l>=1000)C[g]=l});let R=(Y.seasonalItems||[]).map((T)=>{let g=String(T?.itemName||"").trim();if(!g)return null;let l=CSS.escape?CSS.escape(g):g.replace(/"/g,"\\\""),U0=u.querySelector(`[data-seasonal-label="${l}"]`),h0=u.querySelector(`[data-seasonal-end-date="${l}"]`),N0=u.querySelector(`[data-seasonal-end-time="${l}"]`),A0=String(U0?.value??T.label??"Seasonal").trim().slice(0,40)||"Seasonal",u0=h0?t0(h0.value,N0?.value||"23:59"):T.endsAt||null;return{itemName:g,label:A0,endsAt:u0}}).filter(Boolean);A.disabled=!0;try{let T=await Q("/api/admin/hive-sale",{enabled:Boolean(Y.enabled),showShowcase:Y.showShowcase!==!1,eventName:E||"Hive Event Sale",showcaseSubtitle:q,discountPercent:Z,endsAt:Y.endsAt||null,itemNames:Array.isArray(Y.itemNames)?Y.itemNames:[],itemDisplayPrices:C,seasonalItems:R});n.state.hiveEventSale=T.hiveSale||{...Y,showShowcase:Y.showShowcase!==!1,eventName:E,showcaseSubtitle:q,discountPercent:Z,endsAt:Y.endsAt||null,itemDisplayPrices:C,seasonalItems:R},K(`Tersimpan · Sale ${n.state.hiveEventSale.enabled?`LIVE (-${Z}%)`:"OFF"} · ${R.length} seasonal item`,"success"),await S(n),n.render()}catch(T){K(T?.message||"Gagal menyimpan Event & Seasonal","error"),A.disabled=!1}}),()=>{if(k=!0,$)clearInterval($),$=null;O()}}function y1(I,n){let u=Boolean(I),i=I?.availabilityStatus||"AVAILABLE",O=I?.imageUrl?"url":"upload",h=null,$=!1,k=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],H=`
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
            ${x({id:"mc-status-select",options:k,value:i,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${f(I?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${c({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:O,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${O==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${O==="url"?"block":"none"};">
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
    `;P(H,(z)=>{let V=t(z,(y,_)=>{if(y==="mc-set-status")i=_||"AVAILABLE"});a(z,"mc-img-mode",(y)=>{O=y,z.querySelector("#mc-img-upload-box").style.display=y==="upload"?"flex":"none",z.querySelector("#mc-img-url-box").style.display=y==="url"?"block":"none"}),z.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{$=!0,h=null;let y=z.querySelector("#mc-img-url");if(y)y.value="";z.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),z.querySelector("#mc-img-file")?.addEventListener("change",async(y)=>{let _=y.target.files?.[0];if(!_)return;try{h=await sn(_),$=!1,z.querySelector("#mc-img-preview").innerHTML=`<img src="${h.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(W){h=null,K(W?.message||"Invalid image file","error")}}),z.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(y)=>{y.preventDefault();let _=z.querySelector("#mc-name").value.trim(),W=Math.trunc(Number(z.querySelector("#mc-amount").value)),j=Math.trunc(Number(z.querySelector("#mc-price").value)),N=Math.max(0,Math.trunc(Number(z.querySelector("#mc-orig").value)||0)),A=z.querySelector("#mc-badge").value.trim()||null,Y=Math.max(0,Math.trunc(Number(z.querySelector("#mc-sort").value)||0)),E=z.querySelector("#mc-desc").value.trim()||null;if(!_||W<1||j<1000){K("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let q={name:_,minecoinAmount:W,originalPrice:N,rupiahPrice:j,badge:A,description:E,sortOrder:Y,availabilityStatus:i,active:i==="AVAILABLE"};if($)q.clearImage=!0;else if(O==="upload"&&h)q.imageBase64=h.imageBase64,q.imageMimetype=h.imageMimetype;else if(O==="url"){let C=z.querySelector("#mc-img-url").value.trim();if(C)q.imageUrl=C}let Z=z.querySelector("#mc-submit");Z.disabled=!0;try{if(u)await i0(`/api/admin/catalog/minecoins/${encodeURIComponent(I.id)}`,q),K(`Updated Minecoins "${_}"`,"success");else await Q("/api/admin/catalog/minecoins",q),K(`Created Minecoins "${_}"`,"success");V(),F(),await S(n),n.render()}catch(C){K(C?.message||"Failed saving Minecoins product","error"),Z.disabled=!1}})})}function hu(I,n){let u=I.availabilityStatus||(I.active?"AVAILABLE":"EXPIRED"),i=I.customImageUrl?"url":"upload",O=null,h=!1,$=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],k=`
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
          ${x({id:"hi-status-select",options:$,value:u,action:"hi-set-status"})}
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
            ${c({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:i,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${i==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${i==="url"?"block":"none"};">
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
    `;P(k,(H)=>{let z=t(H,(V,y)=>{if(V==="hi-set-status")u=y||"AVAILABLE"});a(H,"hi-img-mode",(V)=>{i=V,H.querySelector("#hi-img-upload-box").style.display=V==="upload"?"flex":"none",H.querySelector("#hi-img-url-box").style.display=V==="url"?"block":"none"}),H.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{h=!0,O=null;let V=H.querySelector("#hi-img-url");if(V)V.value="";H.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),H.querySelector("#hi-img-file")?.addEventListener("change",async(V)=>{let y=V.target.files?.[0];if(!y)return;try{O=await sn(y),h=!1,H.querySelector("#hi-img-preview").innerHTML=`<img src="${O.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(_){O=null,K(_?.message||"Invalid image file","error")}}),H.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(V)=>{V.preventDefault();let y={customName:H.querySelector("#hi-custom-name").value.trim()||null,customCategory:H.querySelector("#hi-custom-cat").value.trim()||null,customNote:H.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(h)y.clearCustomImage=!0;else if(i==="upload"&&O)y.imageBase64=O.imageBase64,y.imageMimetype=O.imageMimetype;else if(i==="url"){let W=H.querySelector("#hi-img-url").value.trim();if(W)y.customImageUrl=W;else if(I.customImageUrl)y.customImageUrl=null}let _=H.querySelector("#hi-submit");_.disabled=!0;try{await i0(`/api/admin/catalog/hive/${encodeURIComponent(I.id)}`,y),K(`Saved customization for "${I.name}"`,"success"),z(),F(),await S(n),n.render()}catch(W){K(W?.message||"Failed saving Hive item customization","error"),_.disabled=!1}})})}var fu=15000,zu=1e4,J={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",mobileMenuOpen:!1,financeSubTab:"pnl",storeSubTab:"catalog",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,visitorProfiles:null,visitorProfileFilter:"all",visitorProfileSearch:"",visitorProfilesLoading:!1,visitorProfilesError:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,endsAt:null,itemNames:[],itemDisplayPrices:{},seasonalItems:[],updatedAt:null},hiveSaleSearch:"",hiveSeasonalSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:10,total:0,totalPages:1},txLoading:!1,opExpPage:1,ledgerEntries:[],ledgerPagination:{page:1,limit:10,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1,orderPage:1,liveNowPage:1,liveFrequentPage:1,visitorProfilePage:1,hiveCatalogPage:1,vouchersPage:1,accountsPage:1},G0=null,X1=0,nn=null;function jn(I){try{let n=new URL(I,window.location.origin),u=n.pathname.replace(/\/+$/,"")||"/",i=n.searchParams.get("id"),O="home",h=null;if(u.startsWith("/orders"))O="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))O="live";else if(u.startsWith("/finance"))O="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))O="finance",h="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))O="store";return{tab:O,orderId:i,financeSubTab:h}}catch{return{tab:"home",orderId:null,financeSubTab:null}}}var Xn=!1,C0=0;function Vu(I){return I==="home"?"/":`/${I}`}function ku(I=null){return{zwushVault:!0,tab:J.activeTab||"home",financeSubTab:J.financeSubTab||"pnl",liveSubTab:J.liveSubTab||"live",storeSubTab:J.storeSubTab||"catalog",orderFilter:J.orderFilter||"ALL",selectedOrderId:J.selectedOrderId||null,overlay:I}}function Hu(I,n){if(!I||!n||!I.zwushVault||!n.zwushVault)return!1;return I.tab===n.tab&&I.financeSubTab===n.financeSubTab&&I.liveSubTab===n.liveSubTab&&I.storeSubTab===n.storeSubTab&&I.orderFilter===n.orderFilter&&I.selectedOrderId===n.selectedOrderId&&I.overlay===n.overlay}function In(I=null,{replace:n=!1}={}){if(typeof window==="undefined"||!window.history?.pushState)return;let u=ku(I),i=Vu(u.tab),O=window.history.state;if(n||I===null&&O?.zwushVault&&O.overlay){if(I===null&&O?.overlay==="modal")C0=0;window.history.replaceState(u,"",i);return}if(I==="modal"&&O?.zwushVault&&O.overlay==="menu"){C0=1,window.history.replaceState(u,"",i);return}if(I===null&&Hu(O,u))return;if(I==="modal")C0+=1;window.history.pushState(u,"",i)}function m0(I){if(typeof window==="undefined"||!window.history?.back)return;let n=window.history.state;if(!n?.zwushVault||n.overlay!==I){if(I==="modal")C0=0;return}if(I==="modal"){let u=Math.max(1,C0);if(C0=0,Xn=!0,u>1&&typeof window.history.go==="function")window.history.go(-u);else window.history.back();return}Xn=!0,window.history.back()}async function Q0({quiet:I=!1}={}){if(!J.authenticated)return;if(nn)return nn;return nn=(async()=>{try{let n=[k0(v)];if(J.activeTab==="live"||J.activeTab==="home")n.push(J0(v)),n.push(S0(v));if(J.activeTab==="home"&&!J.visitorProfiles)n.push(j0(v));if(J.activeTab==="live"&&J.liveSubTab==="profiles")n.push(j0(v));if(J.activeTab==="store"||J.activeTab==="home"||J.accounts.length===0)n.push(S(v));if(J.activeTab==="home"||J.activeTab==="finance")n.push(R0(v));if(J.activeTab==="finance")n.push(o0(v)),n.push(w0(v));else if(J.ledgerEntries.length===0)n.push(w0(v));await Promise.allSettled(n),X1=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,i=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),O=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(J.authenticated&&!(I&&(i||O)))B()}catch(n){if(!I)K(n?.message||"Failed syncing data","error")}finally{nn=null}})(),nn}async function q1(){F();try{await Q("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}J.authenticated=!1,J.pinDigits="",J.pinError="",B(),K("Vault locked","info")}function K1(){if(!J.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${U.bell}</div>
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
    `}var yu='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function Z1(I){let n=Math.max(4,Math.min(8,Number(I)||0));return Array.from({length:n},(u,i)=>{let O=i<I;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${O?"var(--accent)":"var(--border-strong)"};background:${O?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function G1(I){if(!I)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${f(I)}</div>`}function Nu(){let I=J.pinDigits.length,n=I>=4&&I<=8&&!J.pinSubmitting;return`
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
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let i=J.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${i}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${i}>${yu}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${i}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${J.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function P0(){if(typeof document==="undefined")return;let I=document.getElementById("pin-lock-view");if(!I){B();return}let n=J.pinDigits.length,u=n>=4&&n<=8&&!J.pinSubmitting,i=I.querySelector("#pin-dots");if(i)i.innerHTML=Z1(n);let O=I.querySelector("#pin-error-slot");if(O)O.style.display=J.pinError?"":"none",O.innerHTML=G1(J.pinError);I.querySelectorAll("[data-pin-key]").forEach(($)=>{$.disabled=Boolean(J.pinSubmitting)});let h=I.querySelector("#btn-pin-submit");if(h)h.disabled=!u,h.textContent=J.pinSubmitting?"Verifying...":"Unlock Vault"}function Au(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${zn(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function j1(){if(J.pinSubmitting)return;if(!/^\d{4,8}$/.test(J.pinDigits)){J.pinError="PIN must be 4 to 8 digits",P0();return}J.pinSubmitting=!0,J.pinError="",P0();try{await Q("/api/admin/auth/login",{pin:J.pinDigits},{skipAuthRedirect:!0}),J.authenticated=!0,J.pinDigits="",J.pinError="",J.pinSubmitting=!1,B(),await Q0({quiet:!0}),B(),K("Zwush Vault unlocked","success")}catch(I){J.pinSubmitting=!1,J.pinDigits="",J.pinError=I?.message||"Invalid PIN",P0()}}function Yu(I){let n=Number(I)||0;if(Math.abs(n)>=1e6)return`${n<0?"-":""}Rp ${(Math.abs(n)/1e6).toFixed(2)}M`;if(Math.abs(n)>=1000)return`${n<0?"-":""}Rp ${Math.round(Math.abs(n)/1000)}k`;return G(n)}var ln=new Map,Wn="",_n="",Jn="",on=!1,b0=null;function Eu(I){if(!I)return;I.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(u)ln.set(u,n.scrollLeft||0)})}function Wu(I){if(!I)return;I.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(!u)return;let i=ln.get(u);if(typeof i==="number"&&i>0)n.scrollLeft=i;let O=n.querySelector('.is-active, [aria-selected="true"], [aria-pressed="true"]');if(O&&typeof n.getBoundingClientRect==="function"&&typeof O.getBoundingClientRect==="function"){let h=n.getBoundingClientRect(),$=O.getBoundingClientRect();if(h.width>0&&$.width>0){let k=$.left<h.left+8,H=$.right>h.right-8;if(k||H){let z=n.scrollLeft+($.left-h.left)-(h.width-$.width)/2;n.scrollLeft=Math.max(0,z),ln.set(u,n.scrollLeft)}}}})}function _u(I){let n=a0(J.orders),u=J.presence?.totalOnline||0,i=J.accountsSummary?.totalTokens??0,O=L0()==="light",$=_0(J)?.bankBalance||0,k=J.activeTab,H=`${J.activeTab}:${J.financeSubTab}:${J.storeSubTab}:${J.liveSubTab}`,z=J.activeTab==="store",V=J.mobileMenuOpen||z?"menu":J.activeTab,y=Boolean(Wn&&Wn!==k),_=Boolean(!y&&_n&&_n!==H),W=Boolean(Jn&&Jn!==V),j=Boolean(!on&&J.mobileMenuOpen);Wn=k,_n=H,Jn=V,on=Boolean(J.mobileMenuOpen);let N=[{key:"home",label:"Home",icon:U.home},{key:"orders",label:"Orders",icon:U.orders,badge:n,badgeTone:"warning"},{key:"finance",label:"Finance",icon:U.finance},{key:"live",label:"Live",icon:U.live,badge:u,badgeTone:"success",pulse:u>0},{key:"store",label:"Store",icon:U.store}],A=[{key:"home",label:"Home",icon:U.home},{key:"orders",label:"Orders",icon:U.orders,badge:n},{key:"finance",label:"Finance",icon:U.finance},{key:"live",label:"Live",icon:U.live,pulse:u>0},{key:"menu",label:"Menu",icon:J.mobileMenuOpen?U.close:U.menu}],Y=J.activeTab==="home"?i1(v):J.activeTab==="orders"?b2(v):J.activeTab==="live"?a2(v):J.activeTab==="finance"?g2(v):_1(v);if(I.innerHTML=`
      <div class="vault-shell-bg">
        ${K1()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${zn(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.15;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11px;color:var(--text-muted);">
                  ${X(i)} tok &middot; <span style="color:${J.maintenance?.active?"var(--danger)":"var(--accent-text)"};font-weight:700;">${J.maintenance?.active?"MAINTENANCE":"LIVE"}</span>
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Desktop navigation">
              ${N.map((E)=>{let q=J.activeTab===E.key;return`
                        <button type="button" data-nav="${E.key}" class="btn btn-sm btn-pill ${q?"btn-primary":"btn-ghost"}" style="gap:6px;">
                          ${E.icon}<span>${E.label}</span>
                          ${E.badge?`<span class="mono" style="padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:800;${q?"background:rgba(0,0,0,0.18);color:inherit;":E.badgeTone==="success"?"background:var(--success-soft);color:var(--success);":"background:var(--warning-soft);color:var(--warning);"}">${E.badge}</span>`:E.pulse?`<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:999px;background:${q?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div class="desktop-only" style="align-items:center;gap:6px;">
              <button type="button" data-global-quicklog class="btn btn-sm btn-pill" style="background:var(--accent-soft);color:var(--accent-text);">
                ${U.plus}<span>Log</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${O?U.moon:U.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;color:var(--danger);" title="Lock Vault" aria-label="Lock Vault">
                ${U.lock}
              </button>
            </div>

            <div class="mobile-only" style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="finance" class="badge badge-accent mono" style="padding:5px 10px;font-size:11.5px;">
                ${f(Yu($))}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main${y?" is-entering":""}">${Y}</main>

        <div id="mobile-nav-root" class="mobile-only">
          ${J.mobileMenuOpen?`<div class="vault-mobile-menu${j?" is-opening":""}" role="menu" aria-label="More options">
                       <button type="button" data-nav="store" class="vault-mobile-menu-item ${z?"is-active":""}" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${U.store}<span>Store &amp; Settings</span></span>
                         <span class="mono" style="font-size:11px;color:var(--text-muted);">${X(i)} tok</span>
                       </button>
                       <button type="button" data-global-quicklog class="vault-mobile-menu-item" style="color:var(--accent-text);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${U.plus}<span>Quick Log Entry</span></span>
                         <span style="font-size:11px;color:var(--text-muted);">Cash / Stock</span>
                       </button>
                       <div style="height:1px;background:var(--border);margin:4px 6px;"></div>
                       <button type="button" id="btn-mobile-theme-toggle" class="vault-mobile-menu-item" style="color:var(--text-secondary);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${O?U.moon:U.sun}<span>${O?"Dark Mode":"Light Mode"}</span></span>
                       </button>
                       <button type="button" id="btn-mobile-lock-session" class="vault-mobile-menu-item" style="color:var(--danger);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${U.lock}<span>Lock Vault (PIN)</span></span>
                       </button>
                     </div>`:""}

          <nav class="vault-floating-dock" aria-label="Primary navigation">
            ${A.map((E)=>{let q=E.key==="menu",Z=q?J.mobileMenuOpen||z:!J.mobileMenuOpen&&J.activeTab===E.key;return`
                      <button
                        type="button"
                        class="vault-dock-btn${Z?" is-active":""}${Z&&W?" is-popping":""}"
                        ${q?`data-dock-menu="1" aria-expanded="${J.mobileMenuOpen?"true":"false"}"`:`data-nav="${E.key}"`}
                      >
                        <span class="vault-dock-icon" style="position:relative;display:inline-flex;line-height:1;">
                          ${E.icon}
                          ${E.badge?`<span style="position:absolute;top:-5px;right:-10px;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:var(--warning);color:#111;font-size:9.5px;font-weight:900;display:flex;align-items:center;justify-content:center;">${E.badge}</span>`:""}
                          ${E.pulse?`<span class="live-pulse-dot" style="position:absolute;top:-2px;right:-6px;width:7px;height:7px;border-radius:999px;background:${Z?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </span>
                        <span style="line-height:1;">${E.label}</span>
                      </button>
                    `}).join("")}
          </nav>
        </div>
      </div>
    `,Wu(I),_)I.querySelector('[data-anim-panel="subtab"]')?.classList.add("zw-panel-enter"),b0=null;else if(b0)I.querySelector(`[data-anim-panel="${b0}"]`)?.classList.add("zw-panel-enter"),b0=null;if(J.activeTab==="home")G0=O1(I,v);else if(J.activeTab==="orders")G0=l2(I,v);else if(J.activeTab==="live")G0=t2(I,v);else if(J.activeTab==="finance")G0=w2(I,v);else if(J.activeTab==="store")G0=J1(I,v)}function B(){let I=document.getElementById("app-root");if(!I)return;if(Eu(I),G0)G0(),G0=null;if(J.checkingAuth){I.innerHTML=Au();return}if(!J.authenticated){Wn="",_n="",Jn="",on=!1,b0=null,I.innerHTML=Nu();return}_u(I)}function y0(I,n=null){let u=typeof n==="string"?{orderId:n}:n&&typeof n==="object"?n:{};F({fromPopstate:!0});let i=I==="ledger"?"finance":I;if(J.activeTab=i,J.mobileMenuOpen=!1,I==="ledger")J.financeSubTab="ledger";if(u.financeSubTab)J.financeSubTab=u.financeSubTab;if(u.storeSubTab)J.storeSubTab=u.storeSubTab;if(u.liveSubTab)J.liveSubTab=u.liveSubTab;if(u.orderFilter)J.orderFilter=u.orderFilter;if(u.orderId)J.selectedOrderId=u.orderId;if(!u.fromPopstate)In(null,{replace:Boolean(u.replace)});if(B(),window.scrollTo({top:0,behavior:"smooth"}),J.authenticated)Q0({quiet:!0})}var v={state:J,render:B,lockVault:q1,navigateTo:y0,pushHistoryState:()=>In(null),markPanelChange:(I)=>{b0=I||null},refreshDashboardData:Q0};function Ju(){let I=typeof window!=="undefined"?window.scrollY||0:0;if(typeof window!=="undefined")window.addEventListener("popstate",(n)=>{if(Xn){Xn=!1;return}if(B0()){if(C0=Math.max(0,C0-1),y2(),!B0()&&n.state?.zwushVault&&n.state.overlay==="menu")J.mobileMenuOpen=!0,B();return}if(J.mobileMenuOpen){J.mobileMenuOpen=!1,B();return}if(!J.authenticated)return;let u=n.state?.zwushVault?n.state:null;if(u)J.activeTab=u.tab||"home",J.financeSubTab=u.financeSubTab||"pnl",J.liveSubTab=u.liveSubTab||"live",J.storeSubTab=u.storeSubTab||"catalog",J.orderFilter=u.orderFilter||"ALL",J.selectedOrderId=u.selectedOrderId||null,J.mobileMenuOpen=u.overlay==="menu";else{let i=jn(window.location.href);if(J.activeTab=i.tab||"home",i.financeSubTab)J.financeSubTab=i.financeSubTab;if(i.orderId)J.selectedOrderId=i.orderId;J.mobileMenuOpen=!1}B(),Q0({quiet:!0})}),window.addEventListener("scroll",()=>{let n=document.getElementById("vault-topbar-wrap");if(!n)return;let u=window.scrollY||0,i=u-I;if(J.mobileMenuOpen||u<=32||i<-4)n.classList.remove("is-hidden");else if(i>6&&u>64)n.classList.add("is-hidden");I=u},{passive:!0});document.addEventListener("click",(n)=>{let u=n.target,i=u.closest("[data-pin-key]");if(i&&!J.authenticated){if(J.pinSubmitting)return;let z=i.getAttribute("data-pin-key");if(J.pinError="",z==="Clear")J.pinDigits="";else if(z==="Back")J.pinDigits=J.pinDigits.slice(0,-1);else if(/^\d$/.test(z)&&J.pinDigits.length<8)J.pinDigits+=z;P0();return}if(u.closest("#btn-pin-submit")&&!J.authenticated){j1();return}if(u.closest("#btn-push-banner-close")){J.pushBanner=null,B();return}if(u.closest("#btn-push-banner-open")){let z=J.pushBanner;if(J.pushBanner=null,z?.url){let{tab:V,orderId:y,financeSubTab:_}=jn(z.url);y0(V,{orderId:y||z.orderId||null,financeSubTab:_})}else if(z?.orderId)y0("orders",{orderId:z.orderId});else y0("orders");return}if(u.closest("[data-dock-menu]")&&J.authenticated){let z=!J.mobileMenuOpen;if(J.mobileMenuOpen=z,z)In("menu");else m0("menu");B();return}if(u.closest("[data-global-quicklog]")&&J.authenticated){J.mobileMenuOpen=!1,B(),Z0(v,"COIN_SALE");return}if(u.closest("#btn-theme-toggle")||u.closest("#btn-mobile-theme-toggle")){let z=J.mobileMenuOpen;if(J.mobileMenuOpen=!1,z)m0("menu");Y2(),B();return}if(u.closest("#btn-lock-session")||u.closest("#btn-mobile-lock-session")){let z=J.mobileMenuOpen;if(J.mobileMenuOpen=!1,z)m0("menu");q1();return}let O=u.closest("[data-nav-finance-subtab]");if(O&&J.authenticated){y0("finance",{financeSubTab:O.getAttribute("data-nav-finance-subtab")});return}let h=u.closest("[data-nav-store-subtab]");if(h&&J.authenticated){y0("store",{storeSubTab:h.getAttribute("data-nav-store-subtab")});return}let $=u.closest("[data-nav-live-subtab]");if($&&J.authenticated){y0("live",{liveSubTab:$.getAttribute("data-nav-live-subtab")});return}let k=u.closest("[data-nav-order-id]");if(k&&J.authenticated){y0("orders",{orderId:k.getAttribute("data-nav-order-id")});return}let H=u.closest("[data-nav]");if(H&&J.authenticated){let z=H.getAttribute("data-nav"),V=H.getAttribute("data-nav-order-filter")||null;if(z)y0(z,{orderFilter:V});return}if(J.mobileMenuOpen&&!u.closest("#mobile-nav-root"))J.mobileMenuOpen=!1,m0("menu"),B()}),document.addEventListener("keydown",(n)=>{if(!J.checkingAuth&&!J.authenticated){if(n.ctrlKey||n.metaKey||n.altKey||J.pinSubmitting)return;if(/^\d$/.test(n.key)&&J.pinDigits.length<8)J.pinDigits+=n.key,J.pinError="",P0();else if(n.key==="Backspace")n.preventDefault(),J.pinDigits=J.pinDigits.slice(0,-1),P0();else if(n.key==="Escape")J.pinDigits="",P0();else if(n.key==="Enter"&&J.pinDigits.length>=4)n.preventDefault(),j1()}else if(n.key==="Escape"&&J.mobileMenuOpen)J.mobileMenuOpen=!1,m0("menu"),B()}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&J.authenticated&&Date.now()-X1>zu)Q0({quiet:!0})})}function ju(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_NAVIGATE"&&I.data.url){let{tab:n,orderId:u,financeSubTab:i}=jn(I.data.url);y0(n,{orderId:u,financeSubTab:i})}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if(J.pushBanner={title:n.data.title||"Zwush Vault Notification",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},J.authenticated)Q0({quiet:!0});else B()})}catch{}}async function Xu(){A2();let I=jn(window.location.href);if(J.activeTab=I.tab,I.financeSubTab)J.financeSubTab=I.financeSubTab;if(I.orderId)J.selectedOrderId=I.orderId;In(null,{replace:!0}),H2({onModalOpen:()=>In("modal"),onModalClose:()=>m0("modal")}),k2(()=>{if(F({fromPopstate:!0}),J.authenticated)J.authenticated=!1,J.mobileMenuOpen=!1,J.pinDigits="",J.pinError="Session expired or locked. Enter PIN to continue.",B()}),Ju(),ju(),B();try{let n=await D("/api/admin/auth/session",{skipAuthRedirect:!0});J.authenticated=Boolean(n?.authenticated)}catch{J.authenticated=!1}finally{J.checkingAuth=!1}if(B(),J.authenticated)await Q0({quiet:!0}),B();setInterval(()=>{if(document.visibilityState==="visible"&&J.authenticated)Q0({quiet:!0})},fu)}if(typeof window!=="undefined"&&typeof document!=="undefined")Xu();export{Nu as renderPinLockView,Z1 as renderPinDotsHtml};
