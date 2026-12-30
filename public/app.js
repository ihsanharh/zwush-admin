var jn=null;function zi(i){jn=typeof i==="function"?i:null}async function fn(i,n={}){let{method:u="GET",headers:I={},body:O,skipAuthRedirect:x=!1,fetcher:h=globalThis.fetch}=n,$=new Headers(I);if(!$.has("Accept"))$.set("Accept","application/json");let V=O;if(O!==void 0&&O!==null&&typeof O==="object"&&!(O instanceof FormData)&&!(O instanceof ArrayBuffer)&&!ArrayBuffer.isView(O)&&!(O instanceof Blob)){if(!$.has("Content-Type"))$.set("Content-Type","application/json");V=JSON.stringify(O)}let s=await h(i,{method:u,headers:$,body:V,credentials:"same-origin"}),y=await s.json().catch(()=>null);if(s.status===401&&!x&&jn)jn(y);if(!s.ok){let E=y&&typeof y.message==="string"&&y.message||`Request failed (${s.status})`,A=new Error(E);throw A.status=s.status,A.code=y&&y.code||"HTTP_ERROR",A.data=y,A}return y??{}}function Q(i,n={}){return fn(i,{...n,method:"GET"})}function U(i,n,u={}){return fn(i,{...u,method:"POST",body:n})}function c0(i,n,u={}){return fn(i,{...u,method:"PATCH",body:n})}function G0(i,n={}){return fn(i,{...n,method:"DELETE"})}function c(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function _(i){let n=Math.round(Number(i)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function G(i){return Number(i||0).toLocaleString("id-ID")}function F(i){if(!i)return"-";let n=new Date(i);if(Number.isNaN(n.getTime()))return String(i);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function U0(i){if(!i)return"";let n=new Date(i);if(Number.isNaN(n.getTime()))return"";let u=(I)=>String(I).padStart(2,"0");return`${n.getFullYear()}-${u(n.getMonth()+1)}-${u(n.getDate())}T${u(n.getHours())}:${u(n.getMinutes())}`}function k0(i){if(!i)return"Never";let n=new Date(i).getTime();if(Number.isNaN(n))return String(i);let u=Math.max(0,Math.floor((Date.now()-n)/1000));if(u<60)return"just now";let I=Math.floor(u/60);if(I<60)return`${I}m ago`;let O=Math.floor(I/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}var X={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>',menu:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>'};function Vn(i=32){return`<span class="zw-brand-adaptive" style="width:${i}px;height:${i}px;border-radius:10px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;overflow:hidden;"><img class="zw-brand-on-dark" src="/assets/logo-dark-96.png?v=20261230" alt="Zwush Vault" width="${i}" height="${i}" style="width:100%;height:100%;object-fit:contain;" /><img class="zw-brand-on-light" src="/assets/logo-light-96.png?v=20261230" alt="Zwush Vault" width="${i}" height="${i}" style="width:100%;height:100%;object-fit:contain;" /></span>`}var Ku={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function h0(i){let n=String(i||"").toUpperCase(),u=Ku[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${c(u.label)}</span>`}function K(i,n,u,I,O=null){let x=typeof i==="object"&&i!==null?i:{id:i,options:n||[],value:u,action:I,openSelectId:O},{id:h,options:$=[],value:V,action:f="",placeholder:s="Select...",openSelectId:y=null}=x,E=$.find((Y)=>String(Y.value)===String(V))||$[0]||null,A=y===h;return`
      <div class="zw-select" data-zw-select="${c(h)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${c(h)}" aria-haspopup="listbox" aria-expanded="${A?"true":"false"}">
          <span class="truncate" data-zw-label>${c(E?E.label:s)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${A?"is-open":""} zwush-popover">
          ${$.map((Y)=>{let W=String(Y.value)===String(V);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${W?"true":"false"}"
                      class="zw-option ${W?"is-selected":""}"
                      data-zw-action="${c(f)}"
                      data-zw-val="${c(Y.value)}"
                    >
                      <span class="truncate">${c(Y.label)}</span>
                      ${W?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function M(i,n,u=""){let I=typeof i==="object"&&i!==null?i:{id:i,checked:n,label:u},{id:O="",checked:x=!1,label:h="",action:$="",disabled:V=!1,extraAttr:f=""}=I,s=Boolean(x);return`
      <button
        type="button"
        ${O?`id="${c(O)}"`:""}
        role="switch"
        aria-checked="${s?"true":"false"}"
        aria-label="${c(h)}"
        class="zw-switch"
        ${$?`data-zw-switch="${c($)}"`:""}
        ${V?"disabled":""}
        ${f}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function b(i,n,u){let I=Array.isArray(i)?{options:i,value:n,action:u}:i||{},{options:O=[],value:x,action:h="pill",size:$="sm",className:V=""}=I,f=$==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${c(V)}" role="group">
        ${O.map((s)=>{let y=String(s.value)===String(x);return`
                  <button
                    type="button"
                    aria-pressed="${y?"true":"false"}"
                    class="btn ${f} btn-pill ${y?"btn-primary":"btn-secondary"}"
                    data-pill-action="${c(h)}"
                    data-pill-val="${c(s.value)}"
                  >
                    ${c(s.label)}
                  </button>
                `}).join("")}
      </div>
    `}function u0(i,n,u){if(!i)return;let I=`[data-pill-action="${n}"]`;i.querySelectorAll(I).forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-pill-val");if(i.querySelectorAll(I).forEach((h)=>{let $=h===O;h.classList.toggle("btn-primary",$),h.classList.toggle("btn-secondary",!$),h.setAttribute("aria-pressed",$?"true":"false")}),typeof u==="function")u(x,O)})})}function r(i,n=1,u=10){let I=Array.isArray(i)?i:[],O=Math.max(1,Number(u)||10),x=I.length,h=Math.max(1,Math.ceil(x/O)),$=Math.min(h,Math.max(1,Math.floor(Number(n)||1))),V=($-1)*O,f=Math.min(x,V+O);return{items:I.slice(V,f),page:$,pageSize:O,total:x,totalPages:h,startIdx:V,endIdx:f}}function vu(i,n){if(n<=5)return Array.from({length:n},(x,h)=>h+1);let u=[1],I=Math.max(2,Math.min(i-1,n-3)),O=Math.min(n-1,Math.max(i+1,4));if(I>2)u.push("...");for(let x=I;x<=O;x+=1)u.push(x);if(O<n-1)u.push("...");return u.push(n),u}function P({page:i=1,totalPages:n=1,total:u=0,pageSize:I=10,action:O="page",label:x="items",prevId:h="",nextId:$="",hideIfSingle:V=!1}={}){let f=Math.max(0,Number(u)||0),s=Math.max(1,Number(n)||1),y=Math.min(s,Math.max(1,Math.floor(Number(i)||1))),E=Math.max(1,Number(I)||10);if(V&&s<=1)return"";let A=f===0?0:(y-1)*E+1,Y=f===0?0:Math.min(f,y*E),W=vu(y,s);return`
      <nav class="zw-pagination" aria-label="${c(x)} pagination">
        <span class="zw-pagination-meta mono">
          ${f===0?`0 ${c(x)}`:`Showing ${G(A)}&ndash;${G(Y)} of ${G(f)} ${c(x)}`}
        </span>
        <div class="zw-pagination-controls">
          <button
            type="button"
            ${h?`id="${c(h)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${c(O)}"
            data-page="${Math.max(1,y-1)}"
            ${y<=1?"disabled":""}
            aria-label="Previous page"
          >&lsaquo; Prev</button>
          ${W.map((H)=>H==="..."?'<span class="zw-page-ellipsis" aria-hidden="true">&hellip;</span>':`<button
                           type="button"
                           class="zw-page-btn mono ${H===y?"is-active":""}"
                           data-page-action="${c(O)}"
                           data-page="${H}"
                           ${H===y?'aria-current="page"':""}
                         >${H}</button>`).join("")}
          <button
            type="button"
            ${$?`id="${c($)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${c(O)}"
            data-page="${Math.min(s,y+1)}"
            ${y>=s?"disabled":""}
            aria-label="Next page"
          >Next &rsaquo;</button>
        </div>
      </nav>
    `}function Y0(i,n,u){if(!i||typeof u!=="function")return;i.querySelectorAll(`[data-page-action="${n}"]`).forEach((I)=>{I.addEventListener("click",()=>{if(I.disabled)return;let O=Math.max(1,Number(I.getAttribute("data-page"))||1);u(O,I)})})}function I0(i,n){if(!i)return()=>{};let u=(O=null)=>{i.querySelectorAll("[data-zw-select]").forEach((x)=>{if(O&&x.getAttribute("data-zw-select")===O)return;x.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),x.querySelector(".zw-popover")?.classList.remove("is-open")})},I=(O)=>{let x=O.target.closest("[data-zw-trigger]");if(x&&i.contains(x)){O.stopPropagation();let $=x.getAttribute("data-zw-trigger"),f=x.closest("[data-zw-select]")?.querySelector(".zw-popover"),s=!f?.classList.contains("is-open");u(s?$:null),x.setAttribute("aria-expanded",s?"true":"false"),f?.classList.toggle("is-open",s);return}let h=O.target.closest("[data-zw-action]");if(h&&i.contains(h)){let $=h.getAttribute("data-zw-action"),V=h.getAttribute("data-zw-val"),f=h.closest("[data-zw-select]");if(f){let s=f.querySelector("[data-zw-label]"),y=h.querySelector("span")?.textContent||V;if(s)s.textContent=y;f.querySelectorAll(".zw-option").forEach((E)=>{let A=E===h;E.classList.toggle("is-selected",A),E.setAttribute("aria-selected",A?"true":"false")}),f.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),f.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n($,V,h);return}if(!O.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",I),()=>document.removeEventListener("click",I)}var sn=null,$n=null,qn={onModalOpen:null,onModalClose:null};function yi(i={}){qn={onModalOpen:typeof i.onModalOpen==="function"?i.onModalOpen:null,onModalClose:typeof i.onModalClose==="function"?i.onModalClose:null}}function p0(){if(typeof document==="undefined")return!1;let i=document.getElementById("modal-root");return Boolean(i&&i.classList.contains("is-open"))}function Ni(){if(!p0())return!1;let i=$n;if(typeof i==="function")return $n=null,i(),!0;return v({fromPopstate:!0}),!0}function v({fromPopstate:i=!1}={}){if(typeof document==="undefined")return;let n=p0();if($n=null,sn)sn(),sn=null;let u=document.getElementById("modal-root");if(u)u.classList.remove("is-open"),u.innerHTML="";if(document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked"),n&&!i)qn.onModalClose?.()}function p(i,n,{skipHistory:u=!1,pushEvenIfOpen:I=!1,onBack:O=null}={}){if(typeof document==="undefined")return;let x=p0();v({fromPopstate:!0});let h=document.getElementById("modal-root");if(!h)return;if(h.innerHTML=`<div class="modal-panel">${i}</div>`,h.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked"),$n=typeof O==="function"?O:null,(!x||I)&&!u)qn.onModalOpen?.();let $=h.querySelector(".modal-panel"),V=(y)=>{if(y.target===h||y.target.closest("[data-modal-close]"))v()},f=(y)=>{if(y.key==="Escape")v()};h.addEventListener("click",V),document.addEventListener("keydown",f);let s=typeof n==="function"?n($,v):null;sn=()=>{if(h.removeEventListener("click",V),document.removeEventListener("keydown",f),typeof s==="function")s()}}function a({title:i,message:n,confirmLabel:u="Confirm",confirmTone:I="btn-primary",noteLabel:O="",notePlaceholder:x="",noteRequired:h=!1,defaultNote:$="",showSilentToggle:V=!1,defaultSilent:f=!1,onConfirm:s}){let y=Boolean(f),E=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${c(i)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${c(n)}</p>`:""}
        ${O?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${c(O)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${c($)}" placeholder="${c(x)}" ${h?"required":""} />
                   </label>`:""}
        ${V?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${M({id:"zw-confirm-silent",checked:y,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${c(I)}">${c(u)}</button>
        </div>
      </form>
    `;p(E,(A)=>{let Y=A.querySelector("#zw-confirm-silent");if(Y)Y.addEventListener("click",()=>{y=!y,Y.setAttribute("aria-checked",y?"true":"false")});let W=A.querySelector("#zw-confirm-form"),H=A.querySelector("#zw-confirm-submit");W?.addEventListener("submit",async(w)=>{w.preventDefault();let d=A.querySelector("#zw-confirm-note"),z=d?d.value.trim():"";H.disabled=!0;try{await s({note:z,silent:y}),v()}catch(N){C(N?.message||"Action failed","error"),H.disabled=!1}})})}function C(i,n="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let I=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",O=document.createElement("div");O.className="surface",O.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",O.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${I};flex-shrink:0;"></span><span>${c(i)}</span>`,u.appendChild(O),setTimeout(()=>{O.style.opacity="0",setTimeout(()=>O.remove(),200)},3200)}var Zu={dark:"#121315",light:"#F2F3F7"};function X0(){if(typeof window==="undefined")return"dark";try{let i=window.localStorage?.getItem("zwush_admin_theme");if(i==="light"||i==="dark")return i}catch{}return"dark"}function Ai(i){let n=i==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",n),u.style.colorScheme=n;let I=document.querySelector('meta[name="theme-color"]');if(I)I.setAttribute("content",Zu[n])}return n}function Jn(i){let n=Ai(i);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function Ei(){return Ai(X0())}function ki(){let i=X0()==="light"?"dark":"light";return Jn(i)}var Un=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var s0=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67,costumeTokenRateIdr:Math.round(1141420)/100}),Qu=Date.parse("2026-11-13T00:00:00+07:00"),Lu=Date.parse("2026-12-12T00:00:00+07:00"),O0=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),C0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),zn=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),gi=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function z0(i){if(i===null||i===void 0||i==="")return Number.NaN;if(i instanceof Date)return i.getTime();if(typeof i==="number"){if(!Number.isFinite(i))return Number.NaN;return i<100000000000?i*1000:i}let n=String(i).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let u=Number(n);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(n)}function K0(i){let n=new Date(i+25200000),u=n.getUTCFullYear(),I=String(n.getUTCMonth()+1).padStart(2,"0"),O=String(n.getUTCDate()).padStart(2,"0"),x=String(n.getUTCHours()).padStart(2,"0");return{year:u,month:I,day:O,hour:x,ym:`${u}-${I}`,ymd:`${u}-${I}-${O}`}}function f0(i,n){if(!n||n<=0)return 0;return Math.round(i/n*1000)/10}function V0(i){if(!i||typeof i!=="object")return!0;let n=Number(i.tokenRateIdr)||0,u=Number(i.brlRateIdr)||0;if(n<=0)return!0;let I=Math.abs(n-1773.05)<0.05,O=u<=0||Math.abs(u-3120)<0.05;return I&&O}function Yi(i){if(!i)return!1;if(String(i.description||"").toLowerCase().includes("costume"))return!0;let n=Number(i.tokensIn)||0,u=Number(i.minecoinsOut)||0;return n>0&&u/n>=250}function Xn(i){if(!i||V0(i))return{...s0,tryRateIdr:i?.tryRateIdr!==void 0&&i?.tryRateIdr!==null?Number(i.tryRateIdr):s0.tryRateIdr};let n=Number(i.minecoinRateIdr)||s0.minecoinRateIdr;return{brlRateIdr:Number(i.brlRateIdr)||s0.brlRateIdr,tryRateIdr:i.tryRateIdr!==void 0&&i.tryRateIdr!==null?Number(i.tryRateIdr):s0.tryRateIdr,minecoinRateIdr:n,tokenRateIdr:Number(i.tokenRateIdr)||s0.tokenRateIdr,costumeTokenRateIdr:Number(i.costumeTokenRateIdr)||Math.round(310*n*100)/100}}function M0(i=[],n=null){let u=Xn(n),I=Array.isArray(i)?i:[];if(I.length===0)return{...u,basis:"latest_default"};let O=I.map((A)=>({...A,_ts:z0(A?.occurredAt)})).filter((A)=>Number.isFinite(A._ts)).sort((A,Y)=>Y._ts-A._ts),x=O.find((A)=>A.type==="FX_DEPOSIT"&&String(A.fxCurrency||"").toUpperCase()==="BRL"&&Number(A.fxIn)>0&&(Number(A.cashOut)>0||Number(A.capitalCostIdr)>0)),h=x?Math.round((Number(x.cashOut)||Number(x.capitalCostIdr))/Number(x.fxIn)*100)/100:u.brlRateIdr,$=O.find((A)=>A.type==="MINECOIN_BUY"&&Number(A.minecoinsIn)>0),V=u.minecoinRateIdr;if($){let Y=O.filter((w)=>w.type==="MINECOIN_BUY"&&Number(w.minecoinsIn)>0&&$._ts-w._ts<=86400000&&$._ts-w._ts>=0),W=0,H=0;for(let w of Y){let z=String(w.fxCurrency||"").toUpperCase()==="BRL"&&Number(w.fxOut)>0?Number(w.fxOut)*h:Number(w.cashOut)>0?Number(w.cashOut):Number(w.capitalCostIdr)||0;if(z>0)W+=z,H+=Number(w.minecoinsIn)}if(H>0&&W>0)V=Math.round(W/H*100)/100}let f=O.find((A)=>A.type==="TOKEN_CONVERT"&&Number(A.tokensIn)>0&&Number(A.minecoinsOut)>0&&!Yi(A)),s=f?Math.round(Number(f.minecoinsOut)*V/Number(f.tokensIn)*100)/100:Math.round(5990*V/50*100)/100,y=O.find((A)=>A.type==="TOKEN_CONVERT"&&Number(A.tokensIn)>0&&Number(A.minecoinsOut)>0&&Yi(A)),E=y?Math.round(Number(y.minecoinsOut)*V/Number(y.tokensIn)*100)/100:Math.round(310*V*100)/100;return{brlRateIdr:h,tryRateIdr:u.tryRateIdr,minecoinRateIdr:V,tokenRateIdr:s,costumeTokenRateIdr:E,basis:x||$||f||y?"latest_restock":"latest_default"}}function Kn(i){if(!i)return O0.ERA3;let n=String(i.id||"").trim();if(i.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(Un,n))return O0.ERA1;let u=z0(i.createdAt);if(!Number.isFinite(u))return O0.ERA3;if(u<Qu)return O0.ERA1;if(u<Lu)return O0.ERA2;return O0.ERA3}function w0(i,n=null){let u=Kn(i),I=String(i?.id||"").trim(),O=Math.max(0,Number(i?.tokenCost)||0),x=Math.max(0,Math.round(Number(i?.totalNominal)||0)),h=0,$="era3_brazil",V="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(Un,I))h=Un[I],$="excel",V="Excel exact";else if(u.id==="ERA1")h=Math.round(O*1773.05),$="era1_turkey",V="Era 1 TRY rate";else if(u.id==="ERA2")h=Math.round(O*5950),$="era2_bundle",V="Rp 5.950/tok";else{let y=Number(n),E=Number.isFinite(y)&&y>0&&Math.abs(y-1773.05)>=0.05;h=Math.round(O*(E?y:4410.67)),$=E?"live_ledger":"era3_brazil",V=E?"Live ledger":"Rp 4.411/tok"}let f=x-h,s=f0(f,x);return{era:u,tokens:O,revenueIdr:x,cogsIdr:h,profitIdr:f,marginPercent:s,source:$,sourceLabel:V}}function ou(i=[],n=null){let u={ERA1:{...O0.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...O0.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...O0.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let V of Array.isArray(i)?i:[]){if(V?.status!=="SUCCESS")continue;let f=w0(V,n),s=u[f.era.id];if(!s)continue;s.salesCount+=1,s.tokensSold+=f.tokens,s.grossRevenue+=f.revenueIdr,s.capitalCost+=f.cogsIdr,s.grossProfit+=f.profitIdr}let I=[u.ERA1,u.ERA2,u.ERA3].map((V)=>({...V,marginPercent:f0(V.grossProfit,V.grossRevenue)})),O=(V)=>{let f=V.reduce((s,y)=>({salesCount:s.salesCount+y.salesCount,tokensSold:s.tokensSold+y.tokensSold,grossRevenue:s.grossRevenue+y.grossRevenue,capitalCost:s.capitalCost+y.capitalCost,grossProfit:s.grossProfit+y.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...f,marginPercent:f0(f.grossProfit,f.grossRevenue)}},x=O([I[2]]),h=O([I[0],I[1]]),$=O(I);return{eras:I,activeTotal:x,archiveTotal:h,allTime:$}}function Fu(i,n,u){let I=K0(u);if(n==="all")return i;if(n==="year")return i.filter((O)=>{let x=z0(O.createdAt);return Number.isFinite(x)&&K0(x).year===I.year});if(n==="month")return i.filter((O)=>{let x=z0(O.createdAt);return Number.isFinite(x)&&K0(x).ym===I.ym});if(n==="week"){let O=Date.parse(`${I.ymd}T00:00:00+07:00`)-518400000;return i.filter((x)=>{let h=z0(x.createdAt);return Number.isFinite(h)&&h>=O})}if(n==="day")return i.filter((O)=>{let x=z0(O.createdAt);return Number.isFinite(x)&&K0(x).ymd===I.ymd});return i}function pu(i,n,u=!1){let I=K0(n),O=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(i==="day")return`Today (${I.ymd})`;if(i==="week")return"Last 7 Days";if(i==="month")return`Month (${I.ym})`;if(i==="year")return`Year (${I.year}) · ${O}`;return O}function v0(i,n=[],u=[]){let I=Array.isArray(i?.accountWallets)?i.accountWallets:[],O=I.length>0?I.filter((w)=>w.status!=="RETIRED"&&w.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((w)=>w.status!=="RETIRED"&&w.status!=="BANNED"),x=Array.isArray(u)&&u.length>0?M0(u,i?.weightedRates):Xn(i?.weightedRates),h=i?.assetValuation,$=h&&Number.isFinite(Number(h.brlCount))?Math.round(Number(h.brlCount)*100)/100:Math.round(O.reduce((w,d)=>w+(Number(d.brl)||0),0)*100)/100,V=h&&Number.isFinite(Number(h.minecoinsCount))?Math.round(Number(h.minecoinsCount)):Math.round(O.reduce((w,d)=>w+(Number(d.minecoins)||0),0)),f=h&&Number.isFinite(Number(h.tokensCount))?Math.round(Number(h.tokensCount)):Math.round(O.reduce((w,d)=>w+(Number(d.tokens??d.tokenBalance)||0),0)),s=h&&Number.isFinite(Number(h.costumeTokensCount))?Math.round(Number(h.costumeTokensCount)):Math.round(O.reduce((w,d)=>w+(Number(d.costumeTokens)||0),0)),y=Math.round($*x.brlRateIdr),E=Math.round(V*x.minecoinRateIdr),A=Math.round(f*x.tokenRateIdr),Y=Math.round(s*x.costumeTokenRateIdr),W=f+s,H=A+Y;return{activeAccountsCount:O.length,totalBrl:$,brlIdr:y,totalMinecoins:V,minecoinsIdr:E,totalTokens:f,tokensIdr:A,totalCostumeTokens:s,costumeTokensIdr:Y,totalAllTokens:W,totalAllTokensIdr:H,totalValueIdr:y+E+A+Y,rates:x}}function Ti(i=[]){let n=(Array.isArray(i)?i:[]).filter((x)=>x?.status==="SUCCESS"&&Kn(x).id==="ERA2").sort((x,h)=>(z0(h.createdAt)||0)-(z0(x.createdAt)||0)),u=n.reduce((x,h)=>x+Math.max(0,Number(h.tokenCost)||0),0),I=Math.ceil(u/20),O=n.map((x)=>{let h=Math.max(0,Number(x.tokenCost)||0),$=Math.round(h*5950);return{id:`win-${x.id}`,occurredAt:x.createdAt,type:"HIVE_SALE",description:`${x.itemName||"Hive Gift"} (${h} tok · COGS Rp ${$.toLocaleString("id-ID")})`,orderId:x.id,recipient:x.gamertag||null,accountName:x.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(x.totalNominal)||0)),cashOut:$,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:h}});if(I>0)O.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${I} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${I} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:I*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:I*2740,minecoinsOut:I*2635,tokensIn:I*20,tokensOut:0});return O}function Hi(i,n=[],u="all",I={}){let O=typeof I==="number"?{nowMs:I,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:I?.nowMs??Date.now(),brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:Array.isArray(I?.ledgerEntries)?I.ledgerEntries:[]},{nowMs:x,brazilEraOnly:h,ledgerEntries:$}=O,V=(Array.isArray(n)?n:[]).filter((Z)=>Z?.status==="SUCCESS");if(V.length===0)return i;let f=i&&typeof i==="object"?i:{},s=$.length>0?M0($,f.weightedRates):Xn(f.weightedRates),y=$.length>0||!V0(f.weightedRates)?s.tokenRateIdr:null,E=ou(V,y),A=Array.isArray(f.categories)?f.categories.find((Z)=>Z.code==="HIVE"):null,Y=Number(A?.salesCount)||0;if(!h&&Y>V.length&&Number(f.performance?.capitalCost)>0)return{...f,weightedRates:s,eraBreakdown:E,brazilEraOnly:h,eraReconciled:!0};let H=h?V.filter((Z)=>Kn(Z).id==="ERA3"):V,w=Fu(H,u,x),d=0,z=0,N=0,k=new Map;for(let Z of w){let e=w0(Z,y);d+=e.revenueIdr,z+=e.cogsIdr,N+=1;let q0=z0(Z.createdAt);if(!Number.isFinite(q0))continue;let J0=K0(q0),E0=u==="day"?`${J0.hour}:00`:u==="week"||u==="month"?J0.ymd.slice(5):J0.ym,cn=k.get(E0)||{label:E0,revenue:0,netProfit:0,sales:0};cn.revenue+=e.revenueIdr,cn.netProfit+=e.profitIdr,cn.sales+=1,k.set(E0,cn)}let j=(Array.isArray(f.categories)?f.categories:[]).find((Z)=>Z.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},q=Number(j.grossRevenue)||0,J=Number(j.capitalCost)||0,t=Number(j.salesCount)||0,m=Number(f.performance?.opCost??f.opExpenses?.totalIdr)||0,x0=u==="all",R=d+(x0?q:0),l=z+(x0?J:0),B=N+(x0?t:0),n0=R-l,On=n0-m,_n=B>0?Math.round(R/B):0,hn=new Map;for(let Z of Array.isArray(f.monthlyMatrix)?f.monthlyMatrix:[])if(Z?.month)hn.set(Z.month,Number(Z.opCost)||0);let Wn=new Map;for(let Z of H){let e=z0(Z.createdAt);if(!Number.isFinite(e))continue;let q0=K0(e).ym,J0=w0(Z,y),E0=Wn.get(q0)||{month:q0,grossRevenue:0,capitalCost:0,opCost:hn.get(q0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};E0.grossRevenue+=J0.revenueIdr,E0.capitalCost+=J0.cogsIdr,E0.grossProfit+=J0.profitIdr,E0.sales+=1,Wn.set(q0,E0)}let du=Array.from(Wn.values()).sort((Z,e)=>e.month.localeCompare(Z.month)).map((Z)=>{let e=Z.grossProfit-Z.opCost;return{...Z,netProfit:e,marginPercent:f0(e,Z.grossRevenue)}}),ni=Array.from(k.values()).sort((Z,e)=>Z.label.localeCompare(e.label)),b0=h?E.activeTotal:E.allTime,xn=b0.grossRevenue,ii=b0.capitalCost,ui=b0.grossProfit,F0=xn+q,ju=ii+J,Ii=b0.salesCount+t,Oi=F0-ju,qu=Number(f.opExpenses?.totalIdr??m)||0,Ju=Oi-qu,Uu=[{code:"HIVE",label:"Hive Gifting",salesCount:b0.salesCount,grossRevenue:xn,capitalCost:ii,grossProfit:ui,marginPercent:f0(ui,xn),revenueSharePercent:f0(xn,F0)},{...j,revenueSharePercent:f0(q,F0)}],i0=f.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,costumeTokensCount:0,costumeTokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},Xu=(Array.isArray(f.accountWallets)?f.accountWallets:[]).filter((Z)=>Z.status!=="RETIRED"&&Z.status!=="BANNED").reduce((Z,e)=>Z+(Number(e.costumeTokens)||0),0),hi=Number.isFinite(Number(i0.costumeTokensCount))?Math.max(0,Math.round(Number(i0.costumeTokensCount))):Math.max(0,Math.round(Xu)),xi=i0.tokensIdr>0&&!V0(f.weightedRates)?i0.tokensIdr:Math.round((Number(i0.tokensCount)||0)*s.tokenRateIdr),ci=i0.costumeTokensIdr>0&&!V0(f.weightedRates)?i0.costumeTokensIdr:Math.round(hi*s.costumeTokenRateIdr),fi=i0.minecoinsIdr>0&&!V0(f.weightedRates)?i0.minecoinsIdr:Math.round((Number(i0.minecoinsCount)||0)*s.minecoinRateIdr),si=i0.brlIdr>0&&!V0(f.weightedRates)?i0.brlIdr:Math.round((Number(i0.brlCount)||0)*s.brlRateIdr),$i={...i0,tokensIdr:xi,costumeTokensCount:hi,costumeTokensIdr:ci,minecoinsIdr:fi,brlIdr:si,totalIdr:xi+ci+fi+si},Vi=Number(f.bankBalance)||0,dn=Vi+$i.totalIdr;return{...f,weightedRates:s,assetValuation:$i,netWorth:dn,performance:{range:u,label:pu(u,x,h),grossRevenue:R,capitalCost:l,opCost:m,grossProfit:n0,netProfit:On,marginPercent:f0(On,R),salesCount:B,aov:_n},chartBuckets:ni.length>0?ni:f.chartBuckets||[],monthlyMatrix:du,categories:Uu,ratios:{...f.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:Ii>0?Math.round(F0/Ii):0,grossMargin:f0(Oi,F0),netMargin:f0(Ju,F0),cashLiquidityRatio:dn>0?f0(Vi,dn):f.ratios?.cashLiquidityRatio||0},eraBreakdown:E,brazilEraOnly:h,eraReconciled:!0}}var vn=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var Fn=new Set(["HIVE_SALE","REFUND_REVERSAL"]),Ci=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Ln=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],_i=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_costume_1",label:"1 costume tok / 310 MC",tokens:1,minecoinsOut:310,description:"1 costume gift token (310 MC)"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],Mu={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},Z0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],pn=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function Su(i={},n={},u=""){let I=[],O=String(u||"").trim();for(let x of pn){let h=n[x.key];if(h===""||h===null||h===void 0)continue;let $=Math.round(Number(i?.[x.key])||0),V=Math.max(0,Math.round(Number(h)||0)),f=V-$;if(f===0)continue;I.push({type:"BANK_ADJUSTMENT",description:O?`${O} (${x.label})`:`Balance Sync: ${x.label} -> ${_(V)}`,accountName:null,paymentChannel:x.key,cashIn:f>0?f:0,cashOut:f<0?Math.abs(f):0})}return I}function Du(i,n="QRIS",u="BANK",I=""){let O=Math.round(Number(i)||0);if(O<=0)throw new Error("Transfer amount must be greater than Rp 0");let x=String(n||"QRIS").toUpperCase(),h=String(u||"BANK").toUpperCase();if(x===h)throw new Error("Source and destination channels must be different");let $=(f)=>pn.find((s)=>s.key===f)?.label||f,V=String(I||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${V} Out (${$(x)} -> ${$(h)})`,accountName:null,paymentChannel:x,cashIn:0,cashOut:O},{type:"BANK_ADJUSTMENT",description:`${V} In (${$(x)} -> ${$(h)})`,accountName:null,paymentChannel:h,cashIn:O,cashOut:0}]}var Pu=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],Bu=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],mu={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function L(i){let n=Math.round(Number(i)||0);return n>0?n:0}function Nn(i){let n=Number(i)||0;return n>0?Math.round(n*100)/100:0}function Zn(i,n){if(!i)return"-";return`${i>0?"+":"-"}${n(Math.abs(i))}`}function S0(i){if(!i)return"COIN_SALE";if(Ci.some((n)=>n.id===i))return i;return Mu[String(i).toLowerCase()]||"COIN_SALE"}function on(i){let n=S0(i);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function Gi(i,n){let u=S0(i);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function An(i=[],n=[],u="filter"){let I=new Map;for(let h of[...i,...n]){let $=String(h?.gamertag||"").trim();if(!$||I.has($.toLowerCase()))continue;I.set($.toLowerCase(),{gamertag:$,status:String(h?.status||"ACTIVE").toUpperCase()})}let O=Array.from(I.values()).sort((h,$)=>{let V=h.status==="RETIRED"||h.status==="BANNED"?1:0,f=$.status==="RETIRED"||$.status==="BANNED"?1:0;if(V!==f)return V-f;return h.gamertag.localeCompare($.gamertag)}),x=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let h of O){let $=h.status==="RETIRED"||h.status==="BANNED";x.push({value:h.gamertag,label:u==="filter"?`Account: ${h.gamertag}${$?` (${h.status})`:""}`:`${h.gamertag}${$?` (${h.status})`:""}`})}return x}function Wi(i){let n=String(i||"").trim();if(!n)return;let u=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))u=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))u=n.replace(/\s+/,"T");let I=new Date(u);if(Number.isNaN(I.getTime()))throw new Error("Invalid date/time selected");return I.toISOString()}function Mn(i){let n=String(i||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function Ru(i,n={}){let u=S0(i),I=Wi(n.backdate),O=Mn(n.accountName),x=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,h=I?{occurredAt:I}:{};switch(u){case"COIN_SALE":{let $=String(n.itemName||"").trim()||"Minecoins",V=String(n.buyer||"").trim()||null,f=String(n.recipient||"").trim()||V,s=L(n.cashIn),y=L(n.cashOut),E=L(n.minecoinsIn),A=L(n.minecoinsOut),Y=L(n.capitalCostIdr),W=String(n.description||"").trim()||`${$}${V?` -> ${V}`:""}`;return{...h,type:"COIN_SALE",description:W,buyer:V,recipient:f,itemName:$,accountName:O,paymentChannel:x||"QRIS",cashIn:s,cashOut:y,minecoinsIn:E,minecoinsOut:A,...y===0&&Y>0?{capitalCostIdr:Y}:{}}}case"FX_DEPOSIT":{let $=Nn(n.fxIn),V=L(n.cashOut),f=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${$})`;return{...h,type:"FX_DEPOSIT",description:f,accountName:O,paymentChannel:x||"BANK",fxCurrency:"BRL",fxIn:$,cashOut:V}}case"MINECOIN_BUY":{let $=L(n.minecoinsIn),V=Nn(n.fxOut),f=L(n.cashOut),s=String(n.description||"").trim()||`Buy ${G($)} Minecoins`;return{...h,type:"MINECOIN_BUY",description:s,accountName:O,minecoinsIn:$,cashOut:f,fxCurrency:V>0?"BRL":null,fxOut:V}}case"TOKEN_CONVERT":{let $=L(n.tokensIn),V=L(n.minecoinsOut),f=String(n.description||"").trim()||`${$} gift tokens`;return{...h,type:"TOKEN_CONVERT",description:f,accountName:O,tokensIn:$,minecoinsOut:V}}case"GIVEAWAY":{let $=L(n.tokensOut),V=L(n.cashOut),f=L(n.capitalCostIdr),s=String(n.recipient||"").trim()||null,y=String(n.description||"").trim()||"Giveaway / Promo";return{...h,type:"GIVEAWAY",description:y,accountName:O,recipient:s,tokensOut:$,cashOut:V,...f>0?{capitalCostIdr:f}:{}}}case"OP_COST":{let $=L(n.cashOut),V=L(n.minecoinsOut),f=String(n.description||"").trim()||"OP Cost";return{...h,type:"OP_COST",description:f,accountName:O,paymentChannel:x,cashOut:$,minecoinsOut:V}}case"PRIVE":{let $=L(n.cashOut),V=String(n.description||"").trim()||"Prive Withdrawal";return{...h,type:"PRIVE",description:V,accountName:O,paymentChannel:x||"BANK",cashOut:$}}case"BANK_ADJUST":{let $=n.adjustKind||"CASHBACK_INTEREST",V=L(n.amount),f=$==="BANK_OUT",s=$==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":$==="BANK_IN"||$==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",y=s==="CAPITAL_INJECTION"?"Capital Injection":s==="BANK_ADJUSTMENT"?f?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...h,type:s,description:String(n.description||"").trim()||y,accountName:O,paymentChannel:x||"BANK",cashIn:f?0:V,cashOut:f?V:0}}case"TOKEN_WRITE_OFF":{let $=L(n.tokensOut),V=L(n.capitalCostIdr),f=String(n.description||"").trim()||"Token Write-Off";return{...h,type:"TOKEN_WRITE_OFF",description:f,accountName:O,tokensOut:$,...V>0?{capitalCostIdr:V}:{}}}}}function Qn(i,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${i.map((u)=>`<button type="button" data-${n}="${c(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${c(u.label)}</button>`).join("")}
      </div>
    `}function lu(i){let n=S0(i.mode),u=An(i.accounts||[],i.wallets||[],"picker"),I=i.accountName||u.find(($)=>$.value!=="__NONE__")?.value||"__NONE__",O=i.paymentChannel||on(n),x=Number(i.rates?.tokenRateIdr)||s0.tokenRateIdr,h="";if(n==="COIN_SALE")h=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${Qn(Ln,"mc-preset")}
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
              ${K({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${K({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="FX_DEPOSIT")h=`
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
              ${K({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${K({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(n==="MINECOIN_BUY")h=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${Qn(Ln,"mc-preset")}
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
            ${K({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
          </div>
        `;else if(n==="TOKEN_CONVERT")h=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${Qn(_i,"tok-preset")}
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
            ${K({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
          </div>
        `;else if(n==="GIVEAWAY")h=`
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
            ${K({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${c(G(Math.round(x)))} / tok).
          </div>
        `;else if(n==="OP_COST")h=`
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
              ${K({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${K({id:"ql-account",options:u,value:i.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="PRIVE")h=`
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
            ${K({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let $=i.adjustKind||"CASHBACK_INTEREST";h=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${b({options:Pu,value:$,action:"ql-adjust-kind"})}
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
            ${K({id:"ql-channel",options:Z0,value:O,action:"ql-set-channel"})}
          </div>
        `}else if(n==="TOKEN_WRITE_OFF")h=`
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
              ${K({id:"ql-account",options:u,value:I,action:"ql-set-account"})}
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
          ${Ci.map(($)=>`<button type="button" data-ql-mode="${c($.id)}" class="btn btn-sm btn-pill ${n===$.id?"btn-primary":"btn-secondary"}">${c($.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${h}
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
    `}function bu(i,n,u){let I=(O,x)=>{let h=i.querySelector(O);if(h)h.value=String(x)};if(n==="COIN_SALE")if(I("#ql-item",u.itemName),I("#ql-cash-out",u.idrCost),u.fxOut>0)I("#ql-mc-in",0),I("#ql-mc-out",u.minecoins);else I("#ql-mc-in",u.minecoins),I("#ql-mc-out",u.minecoins),I("#ql-cap-cost","");else if(n==="MINECOIN_BUY")I("#ql-mc-in",u.minecoins),I("#ql-cash-out",u.idrCost),I("#ql-fx-out",u.fxOut),I("#ql-desc",u.fxOut>0?`Buy ${G(u.minecoins)} Minecoins (BRL)`:`Buy ${G(u.minecoins)} Minecoins`)}function ru(i,n){let u=(I,O)=>{let x=i.querySelector(I);if(x)x.value=String(O)};u("#ql-tok-in",n.tokens),u("#ql-mc-out",n.minecoinsOut),u("#ql-desc",n.description)}function _0(i,n="COIN_SALE"){let{state:u}=i,I=S0(n),x=An(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((V)=>V.value!=="__NONE__")?.value||"__NONE__",h={mode:I,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:Gi(I,x),paymentChannel:on(I),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},$=()=>{let V=lu(h);p(V,(f)=>{let s=I0(f,(A,Y)=>{if(A==="ql-set-account")h.accountName=Y;if(A==="ql-set-channel")h.paymentChannel=Y});u0(f,"ql-adjust-kind",(A)=>{h.adjustKind=A;let Y=f.querySelector("#ql-desc");if(Y){let W={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};Y.value=W[A]||Y.value}}),f.querySelector("#ql-set-now")?.addEventListener("click",()=>{let A=U0(new Date().toISOString()),Y=f.querySelector("#ql-backdate");if(Y)Y.value=A;h.backdate=A}),f.querySelectorAll("[data-ql-mode]").forEach((A)=>{A.addEventListener("click",()=>{h.mode=S0(A.getAttribute("data-ql-mode")),h.backdate=f.querySelector("#ql-backdate")?.value||"",h.paymentChannel=on(h.mode),h.accountName=Gi(h.mode,x),$()})}),f.querySelectorAll("[data-mc-preset]").forEach((A)=>{A.addEventListener("click",()=>{let Y=Ln.find((W)=>W.id===A.getAttribute("data-mc-preset"));if(!Y)return;if(bu(f,h.mode,Y),h.mode==="COIN_SALE"&&Y.fxOut>0){let W=Number(h.rates?.minecoinRateIdr)||s0.minecoinRateIdr,H=f.querySelector("#ql-cap-cost");if(H)H.value=String(Math.round(Y.minecoins*W))}C(`Applied ${Y.label}`,"info")})}),f.querySelectorAll("[data-tok-preset]").forEach((A)=>{A.addEventListener("click",()=>{let Y=_i.find((W)=>W.id===A.getAttribute("data-tok-preset"));if(!Y)return;ru(f,Y),C(`Applied ${Y.label}`,"info")})});let y=f.querySelector("#ql-form"),E=f.querySelector("#ql-submit");return y?.addEventListener("submit",async(A)=>{A.preventDefault();let Y=(H)=>f.querySelector(H)?.value??"",W;try{W=Ru(h.mode,{accountName:h.accountName,paymentChannel:h.paymentChannel,adjustKind:h.adjustKind,backdate:Y("#ql-backdate"),buyer:Y("#ql-buyer"),itemName:Y("#ql-item"),description:Y("#ql-desc"),recipient:Y("#ql-recipient"),cashIn:Y("#ql-cash-in"),cashOut:Y("#ql-cash-out"),fxIn:Y("#ql-fx-in"),fxOut:Y("#ql-fx-out"),minecoinsIn:Y("#ql-mc-in"),minecoinsOut:Y("#ql-mc-out"),tokensIn:Y("#ql-tok-in"),tokensOut:Y("#ql-tok-out"),capitalCostIdr:Y("#ql-cap-cost"),amount:Y("#ql-amount")})}catch(H){C(H?.message||"Invalid input","error");return}if(W.type==="GIVEAWAY"&&W.tokensOut<=0&&W.cashOut<=0){C("Enter tokens out or cash out for giveaway","error");return}if(W.type==="OP_COST"&&W.cashOut<=0&&W.minecoinsOut<=0){C("Enter cash out or minecoins out for OP cost","error");return}E.disabled=!0;try{let H=await U("/api/admin/ledger",W);v();let w=H?.entry?.orderId||H?.entry?.type||"Entry";if(C(`Saved ${w}`,"success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0})}catch(H){C(H?.message||"Failed saving ledger entry","error"),E.disabled=!1}}),s})};$()}var tu=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],eu=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],au=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function yn(i){let n=String(i??"").trim();if(!n||n==="__NONE__")return null;return n}function n2(i={}){let n=String(i.description??"").trim();if(!n)throw new Error("Description is required");let u=Wi(i.occurredAt),I=String(i.type??"").trim().toUpperCase(),O=String(i.paymentChannel??"").trim().toUpperCase(),x=String(i.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...I?{type:I}:{},description:n,orderId:yn(i.orderId),accountName:Mn(i.accountName),paymentChannel:!O||O==="__NONE__"?null:O,cashIn:L(i.cashIn),cashOut:L(i.cashOut),fxCurrency:!x||x==="__NONE__"?null:x,fxIn:Nn(i.fxIn),fxOut:Nn(i.fxOut),minecoinsIn:L(i.minecoinsIn),minecoinsOut:L(i.minecoinsOut),tokensIn:L(i.tokensIn),tokensOut:L(i.tokensOut),capitalCostIdr:L(i.capitalCostIdr),buyer:yn(i.buyer),recipient:yn(i.recipient),itemName:yn(i.itemName)}}function i2(i={}){let n=An(i.accounts||[],i.wallets||[],"picker"),u=Mn(i.accountName);if(u&&!n.some((V)=>V.value===u))n.push({value:u,label:u});let I=u||"__NONE__",O=i.paymentChannel?String(i.paymentChannel).toUpperCase():"__NONE__",x=i.fxCurrency?String(i.fxCurrency).toUpperCase():"__NONE__",h=i.occurredAtLocal!==void 0?i.occurredAtLocal:U0(i.occurredAt),$=Fn.has(i.type)&&Boolean(i.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${c(i.orderId||i.id||"")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${$?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`:""}

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${K({id:"el-type",options:tu,value:i.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${c(h)}" />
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
              ${K({id:"el-fx-currency",options:au,value:x,action:"el-set-fx-currency"})}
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
              ${K({id:"el-account",options:n,value:I,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${K({id:"el-channel",options:eu,value:O,action:"el-set-channel"})}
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
    `}function di(i,n,u){let I=Fn.has(n.type)&&Boolean(n.orderId);a({title:I?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:I?`Removes "${n.description}" (${F(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${F(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await G0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),C("Ledger entry deleted","info"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function u2(i,n,{onDeletedOrSaved:u}={}){if(!n)return;let{state:I}=i,O={...n,accounts:I.accounts||[],wallets:I.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:U0(n.occurredAt)},x=i2(O);p(x,(h)=>{let $=I0(h,(s,y)=>{if(s==="el-set-type")O.type=y;if(s==="el-set-account")O.accountName=y;if(s==="el-set-channel")O.paymentChannel=y;if(s==="el-set-fx-currency")O.fxCurrency=y});h.querySelector("#el-set-now")?.addEventListener("click",()=>{let s=U0(new Date().toISOString()),y=h.querySelector("#el-occurred-at");if(y)y.value=s;O.occurredAtLocal=s}),h.querySelector("#el-delete")?.addEventListener("click",()=>{v(),di(i,n,u)});let V=h.querySelector("#el-form"),f=h.querySelector("#el-submit");return V?.addEventListener("submit",async(s)=>{s.preventDefault();let y=(A)=>h.querySelector(A)?.value??"",E;try{E=n2({occurredAt:y("#el-occurred-at"),type:O.type,description:y("#el-desc"),orderId:y("#el-order-id"),accountName:O.accountName,paymentChannel:O.paymentChannel,cashIn:y("#el-cash-in"),cashOut:y("#el-cash-out"),fxCurrency:O.fxCurrency,fxIn:y("#el-fx-in"),fxOut:y("#el-fx-out"),minecoinsIn:y("#el-mc-in"),minecoinsOut:y("#el-mc-out"),tokensIn:y("#el-tok-in"),tokensOut:y("#el-tok-out"),capitalCostIdr:y("#el-cap-cost"),buyer:y("#el-buyer"),recipient:y("#el-recipient"),itemName:y("#el-item")})}catch(A){C(A?.message||"Invalid input","error");return}if(f)f.disabled=!0;try{if(await c0(`/api/admin/ledger/${encodeURIComponent(n.id)}`,E),v(),C("Ledger entry updated","success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(A){if(C(A?.message||"Failed updating ledger entry","error"),f)f.disabled=!1}}),$})}function I2({tab:i="sync",channels:n={},fromChannel:u="QRIS",toChannel:I="BANK"}={}){let O={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},x=O.BANK+O.QRIS,h=i==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${K({id:"bs-from",options:Z0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${K({id:"bs-to",options:Z0,value:I,action:"bs-set-to"})}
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
                  ${pn.map(($)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${c($.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${_(O[$.key])} &middot; ${c($.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${c($.key)}"
                            data-bs-channel="${c($.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${O[$.key]}"
                            aria-label="${c($.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${_(x)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${_(x)}</strong></span>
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
        ${h}
      </div>
    `}function r0(i,n="sync"){let u=i.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},I={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},O=()=>{let x=I2({tab:I.tab,channels:u,fromChannel:I.fromChannel,toChannel:I.toChannel});p(x,(h)=>{let $=I0(h,(y,E)=>{if(y==="bs-set-from")I.fromChannel=E;if(y==="bs-set-to")I.toChannel=E});h.querySelectorAll("[data-bs-tab]").forEach((y)=>{y.addEventListener("click",()=>{I.tab=y.getAttribute("data-bs-tab")||"sync",O()})}),h.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{v(),_0(i,"BANK_ADJUST")});let V=()=>{let y=0;h.querySelectorAll("[data-bs-channel]").forEach((A)=>{y+=Math.max(0,Math.round(Number(A.value)||0))});let E=h.querySelector("#bs-new-total");if(E)E.textContent=_(y)};return h.querySelectorAll("[data-bs-channel]").forEach((y)=>{y.addEventListener("input",V)}),h.querySelector("#bs-sync-form")?.addEventListener("submit",async(y)=>{y.preventDefault();let E={};h.querySelectorAll("[data-bs-channel]").forEach((H)=>{E[H.getAttribute("data-bs-channel")]=H.value});let A=h.querySelector("#bs-sync-note")?.value||"",Y=Su(u,E,A);if(Y.length===0){C("All balances already match","info"),v();return}let W=h.querySelector("#bs-sync-submit");if(W)W.disabled=!0;try{for(let H of Y)await U("/api/admin/ledger",H);if(v(),C(`Synced ${Y.length} channel balance(s)`,"success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0})}catch(H){if(C(H?.message||"Failed syncing balances","error"),W)W.disabled=!1}}),h.querySelector("#bs-transfer-form")?.addEventListener("submit",async(y)=>{y.preventDefault();let E=h.querySelector("#bs-transfer-amount")?.value,A=h.querySelector("#bs-transfer-note")?.value||"",Y;try{Y=Du(E,I.fromChannel,I.toChannel,A)}catch(H){C(H?.message||"Invalid transfer input","error");return}let W=h.querySelector("#bs-transfer-submit");if(W)W.disabled=!0;try{for(let H of Y)await U("/api/admin/ledger",H);if(v(),C(`Recorded ${_(Number(E))} transfer`,"success"),typeof i.refreshDashboardData==="function")await i.refreshDashboardData({quiet:!0})}catch(H){if(C(H?.message||"Failed recording transfer","error"),W)W.disabled=!1}}),$})};O()}async function Q0(i,n={}){let{state:u}=i,I=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")I.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")I.set("type",u.ledgerTypeFilter);if(I.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())I.set("search",u.ledgerSearch.trim());I.set("page",String(u.ledgerPage||1)),I.set("limit","10");let O=await Q(`/api/admin/ledger?${I.toString()}`,n);if(u.ledgerEntries=Array.isArray(O.entries)?O.entries:[],u.ledgerPagination=O.pagination||{page:1,limit:10,total:0,totalPages:1},O.rates)u.ledgerRates=O.rates;return O}function O2(i,{readOnly:n=!1}={}){if(!i||i.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return i.map((u)=>{let I=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),O=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,x=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),h=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),$=u.fxCurrency==="TRY"&&O!==0,V=u.fxCurrency==="BRL"&&O!==0,f=mu[u.type]||{label:u.type,cls:"badge-muted"},s=!n&&Fn.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${f.cls}">${c(f.label)}</span>
                    ${s?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${c(u.orderId)}</strong>`:""}
                    ${$?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${V?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${c(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${c(F(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${c(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${I>0?"var(--success)":I<0?"var(--danger)":"var(--text-muted)"};">
                  ${c(Zn(I,_))}
                </td>
                <td class="num-right mono" style="color:${V?"var(--success)":"var(--text-muted)"};">
                  ${O===0?"-":`${O>0?"+":"-"}${c(G(Math.abs(O)))} ${c(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${x>0?"var(--accent-text)":x<0?"var(--warning)":"var(--text-muted)"};">
                  ${c(Zn(x,G))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${h>0?"var(--success)":h<0?"var(--danger)":"var(--text-muted)"};">
                  ${c(Zn(h,G))}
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
            `}).join("")}function wi(i,n){let u=(n.ledgerSearch||"").trim().toLowerCase(),I=n.ledgerTypeFilter||"ALL",O=I==="ALL"?null:new Set(I.split(",")),x=i.filter((y)=>{if(O&&!O.has(y.type))return!1;if(u){if(![y.description,y.orderId,y.accountName,y.recipient,y.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),h=10,$=x.length,V=Math.max(1,Math.ceil($/10)),f=Math.min(V,Math.max(1,Number(n.ledgerPage)||1)),s=(f-1)*10;return{entries:x.slice(s,s+10),pagination:{page:f,limit:10,total:$,totalPages:V}}}function ji(i){let{state:n}=i,u=An(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),I=n.ledgerRates||n.financeSummary?.weightedRates,O=n.ledgerEntries||[],x=M0(O,I),h=v0(n.financeSummary,n.accounts,O),$=n.ledgerMethodTab||"BRAZIL",V=Ti(n.orders||[]),f=[{value:"BRAZIL",label:`Brazil Method (Live · ${G(n.ledgerPagination?.total??O.length)})`},{value:"WINDOWS",label:`Windows Bundle (${G(V.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${G(vn.length)})`}],s=O,y=n.ledgerPagination||{page:1,limit:10,total:0,totalPages:1},E=$==="WINDOWS"||$==="TURKEY";if($==="WINDOWS"){let A=wi(V,n);s=A.entries,y=A.pagination}else if($==="TURKEY"){let A=wi(vn,n);s=A.entries,y=A.pagination}return`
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
              ${X.refresh}<span>${n.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${X.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${G(h.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${_(h.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${c(Number(h.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${_(h.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${G(h.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${_(h.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${G(h.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${_(h.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${G(h.totalCostumeTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${_(h.costumeTokensIdr)} &middot; 310 MC/tok</div>
            </div>
          </div>
        </div>

        ${x?`<div class="grid-4">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL</span>
                       <strong class="mono" style="color:var(--success);">${_(x.brlRateIdr)}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest MC</span>
                       <strong class="mono">Rp ${c(Number(x.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Gift Token</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${c(Number(x.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Costume (310 MC)</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${c(Number(x.costumeTokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-method">
            ${b({options:f,value:$,action:"ledger-method-tab"})}
          </div>

          ${$==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:$==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${K({id:"ledger-account",options:u,value:n.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${M({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-type">
              ${b({options:Bu,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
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
                ${O2(s,{readOnly:E})}
              </tbody>
            </table>
          </div>

          ${P({page:y.page,totalPages:y.totalPages,total:y.total,pageSize:y.limit||10,action:"ledger-page",label:"entries",prevId:"btn-ledger-prev",nextId:"btn-ledger-next"})}
          </div>
        </div>
      </div>
    `}function qi(i,n){let u=i.querySelector("#ledger-view-root");if(!u)return()=>{};let I=null,O=async()=>{let $=typeof document!=="undefined"?document.activeElement:null,V=$?.id==="ledger-search-input",f=V?$.selectionStart:null,s=V?$.selectionEnd:null;n.state.ledgerLoading=!0;try{await Q0(n)}catch(y){C(y?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),V){let y=i.querySelector("#ledger-search-input");if(y){if(y.focus(),f!==null&&s!==null)y.setSelectionRange(f,s)}}}},x=I0(u,($,V)=>{if($==="set-ledger-account")n.state.ledgerAccountFilter=V,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),O()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{_0(n,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{r0(n,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{a({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let $ of gi)await U("/api/admin/ledger",$);if(C("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await O()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{O()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),O()}),u0(u,"ledger-method-tab",($)=>{n.state.ledgerMethodTab=$||"BRAZIL",n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),n.render()}),u0(u,"ledger-type",($)=>{if(n.state.ledgerTypeFilter=$,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",($)=>{if(n.state.ledgerSearch=$.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let V=$.target.selectionStart,f=$.target.selectionEnd;n.render();let s=i.querySelector("#ledger-search-input");if(s){if(s.focus(),V!==null&&f!==null)s.setSelectionRange(V,f)}return}clearTimeout(I),I=setTimeout(()=>{O()},280)}),Y0(u,"ledger-page",($)=>{if($===(n.state.ledgerPage||1))return;if(n.state.ledgerPage=$,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelectorAll("[data-ledger-edit]").forEach(($)=>{$.addEventListener("click",()=>{let V=$.getAttribute("data-ledger-edit"),f=(n.state.ledgerEntries||[]).find((s)=>s.id===V);if(!f)return;u2(n,f,{onDeletedOrSaved:O})})}),u.querySelectorAll("[data-ledger-del]").forEach(($)=>{$.addEventListener("click",()=>{let V=$.getAttribute("data-ledger-del"),f=(n.state.ledgerEntries||[]).find((s)=>s.id===V);if(!f)return;di(n,f,O)})}),()=>{clearTimeout(I),x()}}var e0=s0;function y0(i){return Number(i||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Sn(i,n,u,I){let O=Math.max(1,Math.min(500,Math.round(Number(i)||5))),x=Math.max(1000,Math.round(Number(u)||zn.baseTokenPriceIdr)),h=I===""||I===null||I===void 0?zn.discountPercent:Number(I),$=Number.isFinite(h)?Math.max(0,Math.min(90,Math.round(h*10)/10)):zn.discountPercent,V=Math.round(x*(1-$/100)),f=Number(n)||e0.tokenRateIdr,s=O*x,y=O*V,E=Math.round(y*0.9),A=Math.round(O*f),Y=y-A,W=y>0?Math.round(Y/y*100):0;return{cleanQty:O,cleanBasePrice:x,cleanDiscount:$,unitSellPrice:V,effectiveRate:f,baseTotal:s,finalPrice:y,specialPrice:E,capitalCost:A,estProfit:Y,estMargin:W}}function Ui(i){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${_(i.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${_(i.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${i.cleanDiscount}%)</span><strong>${_(i.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${_(i.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${c(y0(i.effectiveRate))}/tok)</span><span>${_(i.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${i.estProfit>=0?"var(--success)":"var(--danger)"};">${_(i.estProfit)} (${i.estMargin}%)</strong></div>
    `}function Xi(i,n){let u=(i||[]).find((h)=>h.month===n)||(i||[])[0]||{month:"No Data",netProfit:0},I=Number(u.netProfit)||0,O=I>0?Math.round(I*0.7):0,x=I-O;return{month:u.month,net:I,prive70:O,retained30:x}}function Ki(i){return`
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:3px;">${_(i.prive70)}</div>
      </div>
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--info);margin-top:3px;">${_(i.retained30)}</div>
      </div>
    `}function g0(i){return Hi(i?.financeSummary||null,i?.orders||[],i?.financeRange||"all",{brazilEraOnly:Boolean(i?.brazilEraOnly),ledgerEntries:i?.ledgerEntries||[]})}var vi=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],h2=[{key:"pnl",label:"P&L, Ratios & Matrix"},{key:"wallets",label:"Wallets & Stock"},{key:"ledger",label:"Cash Ledger"},{key:"calc",label:"Calculators"}],x2=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],c2=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function f2(i="all"){return{range:i,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function Ji(i){if(i>=1e6)return`${(i/1e6).toFixed(1)}M`;if(i>=1000)return`${Math.round(i/1000)}k`;return String(Math.round(i))}function s2(i,n){if(!i||i.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&i[n])return{...i[n],idx:n};let u=0;for(let I=1;I<i.length;I++)if((i[I].revenue||0)>=(i[u].revenue||0))u=I;return{...i[u],idx:u}}function Zi(i){let n=Number(i.revenue)||0,u=Number(i.netProfit)||0,I=n>0?Math.round(u/n*100):0;return`
      <span><strong>${c(i.label)}</strong> &middot; ${G(i.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${_(n)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${_(u)}</strong> (${I}%)</span>
      </span>
    `}function $2(i,n){let u=Array.isArray(i)&&i.length>0?i:[{label:"-",revenue:0,netProfit:0,sales:0}],I=Math.max(1e5,...u.map((Y)=>Math.max(0,Number(Y.revenue)||0))),O=u.length>14?30:48,x=Math.max(520,62+u.length*O),h=198,$=48,V=30,f=152,s=(x-48-12)/u.length,y=Math.max(6,Math.min(15,Math.floor(s*0.34))),E=Math.max(24,Math.floor(s*0.92)),A=s2(u,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${x} 198" style="width:100%;min-width:${Math.min(x,500)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${x-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${x-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${x-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${c(Ji(I))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${c(Ji(I/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((Y,W)=>{let H=48+s*W+s/2,w=Math.max(0,Number(Y.revenue)||0),d=Number(Y.netProfit)||0,z=w>0?Math.max(6,Math.round(w/I*152)):3,N=d>0?Math.max(6,Math.round(d/I*152)):3,k=A.idx===W&&n!==null&&n!==void 0,T=d<0?"var(--danger)":"var(--accent)";return`
                      <g data-chart-idx="${W}" style="cursor:pointer;">
                        <rect data-chart-bg="${W}" x="${H-E/2}" y="10" width="${E}" height="162" rx="8" fill="${k?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${H-y-1.5}" y="${166-z}" width="${y}" height="${z}" rx="4" fill="var(--border-strong)" opacity="${w>0?0.95:0.25}"/>
                        <rect x="${H+1.5}" y="${166-N}" width="${y}" height="${N}" rx="4" fill="${T}" opacity="${d!==0?0.95:0.25}"/>
                        <text x="${H}" y="190" text-anchor="middle" fill="${k?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${c(Y.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${Zi(A)}
        </div>
      </div>
    `}async function D0(i,n={}){let{state:u}=i,I=u.financeRange||"all",O=await Q(`/api/admin/finance/summary?range=${encodeURIComponent(I)}`,n);if(O.summary){u.financeSummary=O.summary,u.ledgerRates=O.summary.weightedRates||u.ledgerRates;let x=O.summary.monthlyMatrix||[];if(x.length>0&&(!u.priveMonth||!x.some((h)=>h.month===u.priveMonth)))u.priveMonth=x[0].month}return O}async function t0(i,n={}){let{state:u}=i,I=new URLSearchParams;if(I.set("range",u.financeRange||"all"),I.set("category",u.txCategoryFilter||"ALL"),I.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())I.set("search",u.txSearch.trim());I.set("page",String(u.txPage||1)),I.set("limit","10");let O=await Q(`/api/admin/finance/transactions?${I.toString()}`,n);return u.txItems=Array.isArray(O.items)?O.items:[],u.txPagination=O.pagination||{page:1,limit:10,total:0,totalPages:1},O}function Qi(i){let{state:n}=i,u=n.financeRange||"all",I=Boolean(n.brazilEraOnly),O=g0(n),x=O?.performance||f2(u),h=O?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Revenue vs Net Profit</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${I?"btn-primary":"btn-secondary"}" style="min-height:26px;padding:2px 10px;font-size:11px;">
                ${I?"Brazil Era Only · Show All":"All Methods · Filter Brazil"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${c(x.label)} &middot; Grouped comparison</div>
          </div>
          <div class="recessed no-scrollbar" data-scroll-preserve="sales-perf-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${vi.map(($)=>{let V=u===$.key;return`<button type="button" data-set-range="${$.key}" aria-pressed="${V?"true":"false"}" class="btn btn-sm btn-pill ${V?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${$.label}</button>`}).join("")}
          </div>
        </div>

        ${$2(h,n.activeChartIdx)}
      </div>
    `}function Dn(i,n,u){i.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),i.querySelectorAll("[data-set-range]").forEach((O)=>{O.addEventListener("click",async()=>{let x=O.getAttribute("data-set-range");if(!x||x===n.state.financeRange)return;n.state.financeRange=x,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let h=[D0(n)];if(typeof u==="function")h.push(u());await Promise.all(h)}catch(h){C(h?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let I=(O)=>{let x=g0(n.state)?.chartBuckets||[];if(!x[O])return;n.state.activeChartIdx=O;let h=i.querySelector("#chart-readout-bar");if(h)h.innerHTML=Zi({...x[O],idx:O});i.querySelectorAll("[data-chart-bg]").forEach(($)=>{let V=Number($.getAttribute("data-chart-bg"));$.setAttribute("fill",V===O?"var(--accent-soft)":"transparent")})};i.querySelectorAll("[data-chart-idx]").forEach((O)=>{let x=Number(O.getAttribute("data-chart-idx"));O.addEventListener("click",()=>I(x)),O.addEventListener("mouseenter",()=>I(x))})}function V2(i,n){let u=n?.channels||{QRIS:0,BANK:0},I=Number(u.BANK)||0,O=Number(u.QRIS)||0,x=Number(n?.bankBalance)||0,h=x>0?Math.round(I/x*100):0,$=x>0?Math.round(O/x*100):0,V=Number(n?.assetValuation?.totalIdr)||0,f=v0(n,i.accounts,i.ledgerEntries),s=Boolean(n)&&Math.round(x)===0;return`
      <div class="grid-3">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">m-Banking (Primary)</span>
            <span class="badge badge-muted mono">BANK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${_(I)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${h}% of liquid cash</span>
            <span class="mono" style="color:var(--success);">Cashback +${_(n?.cashbackInterest||0)}</span>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">GoPay Merchant</span>
            <span class="badge badge-accent mono">QRIS · Auto 07:05 WIB</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${_(O)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${$}% of liquid cash</span>
            <button type="button" data-open-balance-sync="transfer" style="color:var(--accent-text);font-weight:700;">Manual Settle &rarr;</button>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Inventory Valuation</span>
            <span class="badge badge-muted mono">STOCK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;color:var(--warning);">${_(V||f.totalValueIdr)}</div>
          <div class="mono truncate" style="font-size:12px;color:var(--text-muted);">
            ${G(f.totalTokens)} tok${f.totalCostumeTokens>0?` + ${G(f.totalCostumeTokens)} cos`:""} &middot; ${G(f.totalMinecoins)} MC &middot; R$ ${c(y0(f.totalBrl))}
          </div>
        </div>
      </div>

      ${s?`<div class="surface" style="padding:12px 16px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                   <span style="color:var(--text-secondary);">
                     <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced yet.
                   </span>
                   <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                 </div>`:""}
    `}function z2(i){let n=i?.eraBreakdown?.eras||[{...O0.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...O0.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...O0.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[n[2],n[1],n[0]].filter(Boolean),I=i?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL &middot; QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(I?.salesCount>0)&&I?`<span class="badge badge-success mono">All Time: ${G(I.salesCount)} orders &middot; ${_(I.grossRevenue)} &middot; ${I.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((x)=>`
                    <div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:6px;${x.archived?"opacity:0.84;":"border:1px solid var(--accent-border);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${x.badgeCls}">${c(x.shortLabel)}</span>
                        <span class="badge ${x.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${x.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${c(x.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${c(x.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${G(x.salesCount)} &middot; ${G(x.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${_(x.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${_(x.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${x.grossProfit>=0?"var(--success)":"var(--danger)"};">${_(x.grossProfit)} (${x.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${C0.rowsCount} rows &middot; ${C0.startDate} to ${C0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${_(C0.closingCashIdr)}</strong> &middot;
            Prive ${_(C0.priveIdr)} &middot;
            OP ${_(C0.opCostIdr)} &middot;
            Cashback ${_(C0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function y2(i){let n=i?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(i?.capitalInjected)||0;return`
      <div class="surface" style="padding:18px;">
        <h3 style="margin:0 0 12px;font-size:15px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${n.roi}%`:"INFINITE",sub:u>0?`On ${_(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${n.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--info)"},{label:"Avg Order Value",val:_(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((O)=>`
                    <div class="recessed" style="padding:12px 14px;">
                      <div style="font-size:12px;color:var(--text-muted);">${c(O.label)}</div>
                      <div class="mono" style="font-size:16px;font-weight:900;color:${O.color};margin-top:3px;">${c(O.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${c(O.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function N2(i){let n=(i?.categories||[]).filter((I)=>I.code==="HIVE"||I.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((I)=>`
                  <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${I.code==="HIVE"?"badge-accent":"badge-info"}">${c(I.code)}</span>
                        <strong style="font-size:14.5px;">${c(I.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${G(I.salesCount)} sales &middot; ${I.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:22px;font-weight:900;">${_(I.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:8px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${_(I.capitalCost)}</span>
                      <strong style="color:var(--success);">+${_(I.grossProfit)} (${I.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function A2(i){let n=i?.monthlyMatrix||[];return`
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
                                    <td style="font-family:var(--font-sans);font-weight:700;">${c(u.month)} (${G(u.sales)})</td>
                                    <td class="num-right">${_(u.grossRevenue)}</td>
                                    <td class="num-right" style="color:var(--danger);">${_(u.opCost)}</td>
                                    <td class="num-right" style="color:${u.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${_(u.netProfit)}</td>
                                    <td class="num-right"><strong>${u.marginPercent}%</strong></td>
                                  </tr>
                                `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function E2(i,n){let u=n?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]},I=r(u.items||[],i.opExpPage||1,10);return i.opExpPage=I.page,`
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
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--danger);margin-top:2px;">${_(u.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${G(u.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${_(u.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:15px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${G(u.tokenWriteOffTokens)} tok (${u.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${_(n?.totalWithdrawn||0)}</span>
            </div>
          </div>
        </div>

        ${I.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>':`<div data-anim-panel="op-exp-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:6px;">
                    ${I.items.map((O)=>`
                              <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${O.type==="OP_COST"?"badge-danger":"badge-warning"}">${O.type==="OP_COST"?"OP":"GIVEAWAY"}</span>
                                    <strong class="truncate">${c(O.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${c(F(O.occurredAt))}
                                    ${O.accountName?` &middot; ${c(O.accountName)}`:""}
                                    ${O.recipient?` &middot; &rarr; ${c(O.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${_(O.costIdr)}</strong>
                                  ${O.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${G(O.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                     </div>
                     ${P({page:I.page,totalPages:I.totalPages,total:I.total,pageSize:10,action:"op-exp-page",label:"expenses",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function k2(i,n){let u=i.txItems||[],I=i.txPagination||{page:1,limit:25,total:0,totalPages:1},O=n?.weightedRates,x=O&&!V0(O)?Number(O.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${b({options:x2,value:i.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${K({id:"tx-method",options:c2,value:i.txMethodFilter||"ALL",action:"set-tx-method"})}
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((h)=>{let V=h.category==="HIVE"?w0({id:h.orderId,createdAt:h.occurredAt,tokenCost:h.tokenCost,totalNominal:h.grossRevenue},x):null,f=V?V.cogsIdr:h.capitalCostIdr,s=V?V.profitIdr:h.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${c(h.orderId)}</strong>
                                        <span class="badge ${h.category==="HIVE"?"badge-accent":"badge-success"}">${c(h.category)}</span>
                                        ${V?`<span class="badge ${V.era.badgeCls}">${c(V.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${c(F(h.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${c(h.buyer)}</strong>
                                      ${h.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${c(h.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${c(h.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${h.accountName?c(h.accountName):"-"}
                                        ${h.tokenCost>0?` &middot; ${G(h.tokenCost)} tok`:""}
                                        ${h.minecoinsOut>0?` &middot; ${G(h.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${c(h.paymentChannel)}</td>
                                    <td class="num-right mono">${_(h.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${_(f)}</td>
                                    <td class="num-right mono" style="color:${s>=0?"var(--success)":"var(--danger)"};font-weight:800;">${_(s)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        ${P({page:I.page,totalPages:I.totalPages,total:I.total,pageSize:I.limit||10,action:"tx-page",label:"transactions",prevId:"btn-tx-prev",nextId:"btn-tx-next"})}
        </div>
      </div>
    `}function Y2(i,n){let u=n?.accountWallets||(i.accounts||[]).filter((s)=>s.status!=="RETIRED"&&s.status!=="BANNED").map((s)=>({id:s.id,gamertag:s.gamertag,status:s.status,brl:0,tryHist:0,minecoins:0,tokens:s.tokenBalance||0,costumeTokens:s.costumeTokens||0})),I=n?.weightedRates||e0,O=v0(n,i.accounts,i.ledgerEntries),x=Number(I.costumeTokenRateIdr)||Number(O.rates?.costumeTokenRateIdr)||Math.round(310*(Number(I.minecoinRateIdr)||e0.minecoinRateIdr)*100)/100,h=n?.assetValuation||{minecoinsCount:O.totalMinecoins,minecoinsIdr:O.minecoinsIdr,tokensCount:O.totalTokens,tokensIdr:O.tokensIdr,costumeTokensCount:O.totalCostumeTokens,costumeTokensIdr:O.costumeTokensIdr,brlCount:O.totalBrl,brlIdr:O.brlIdr,totalIdr:O.totalValueIdr},$=Number.isFinite(Number(h.costumeTokensCount))?Number(h.costumeTokensCount):O.totalCostumeTokens,V=Number.isFinite(Number(h.costumeTokensIdr))?Number(h.costumeTokensIdr):Math.round($*x),f=Number(h.minecoinsIdr||0)+Number(h.tokensIdr||0)+V+Number(h.brlIdr||0);return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <h3 style="margin:0;font-size:15.5px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
              <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${G(O.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
            </div>
            <span class="badge badge-accent mono">Total Stock: ${_(O.totalValueIdr)}</span>
          </div>
          <div class="grid-4">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${c(y0(O.totalBrl))}</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${_(O.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--warning);margin-top:2px;">${G(O.totalMinecoins)} MC</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${_(O.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${G(O.totalTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${_(O.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${G(O.totalCostumeTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${_(O.costumeTokensIdr)} &middot; 310 MC/tok</div>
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
            ${u.length===0?'<div class="surface" style="padding:18px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':u.map((s)=>`
                                <div class="surface" style="padding:16px;">
                                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:8px;">
                                      <strong class="mono" style="font-size:15px;">${c(s.gamertag)}</strong>
                                      ${h0(s.status)}
                                    </div>
                                    <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                      TRY Hist: ${G(s.tryHist)}
                                    </span>
                                  </div>
                                  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${c(y0(s.brl))}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${G(s.minecoins)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${G(s.tokens)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${G(s.costumeTokens)}</div>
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
                <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${G(h.minecoinsCount)} &times; Rp ${c(y0(I.minecoinRateIdr))})</span></span>
                <strong class="mono">${_(h.minecoinsIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${G(h.tokensCount)} &times; Rp ${c(y0(I.tokenRateIdr))})</span></span>
                <strong class="mono" style="color:var(--accent-text);">${_(h.tokensIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Costume Gift Tokens <span class="mono" style="color:var(--text-muted);">(${G($)} &times; Rp ${c(y0(x))} &middot; 310 MC)</span></span>
                <strong class="mono" style="color:var(--accent-text);">${_(V)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${c(y0(h.brlCount))} &times; Rp ${c(y0(I.brlRateIdr))})</span></span>
                <strong class="mono" style="color:var(--success);">${_(h.brlIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;color:var(--text-muted);">
                <span>TRY Rate (Archived History)</span>
                <strong class="mono">${I.tryRateIdr!==null&&I.tryRateIdr!==void 0?`Rp ${c(y0(I.tryRateIdr))}`:"Archived"}</strong>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
              <span style="font-weight:700;">Total Live Asset Value</span>
              <strong class="mono" style="font-size:17px;color:var(--warning);">${_(f)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function g2(i,n){let u=n?.monthlyMatrix||[],I=n?.weightedRates?.tokenRateIdr||e0.tokenRateIdr,O=Sn(i.calcTokenQty,I,i.calcBaseTokenPrice,i.calcDiscountPercent),x=Xi(u,i.priveMonth),h=u.length>0?u.map(($)=>({value:$.month,label:`${$.month} · Net ${_($.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
      <div class="grid-2">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Price Calculator</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${_(O.unitSellPrice)} / tok (-${O.cleanDiscount}%)</span>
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
            ${Ui(O)}
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Safe owner draw vs retained operating capital by month</div>
          </div>
          ${K({id:"prive-month",options:h,value:x.month,action:"set-prive-month"})}
          <div id="prive-calc-results" class="grid-2" style="gap:10px;">
            ${Ki(x)}
          </div>
          <div class="recessed" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
            <span style="color:var(--text-muted);">Total Prive Drawn (All Time)</span>
            <strong class="mono" style="color:var(--warning);">${_(n?.totalWithdrawn||0)}</strong>
          </div>
        </div>
      </div>
    `}function Li(i){let{state:n}=i,u=g0(n),I=n.financeSubTab||"pnl",O=n.financeRange||"all";return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Treasury Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Finance &amp; Treasury</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">
              Bank / Cash Balance <strong class="mono" style="color:var(--text-primary);">${_(u?.bankBalance||0)}</strong> &middot;
              Business Net Worth <strong class="mono" style="color:var(--success);">${_(u?.netWorth||0)}</strong> &middot;
              Capital Injected <strong class="mono">${_(u?.capitalInjected||0)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Reconcile Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay</button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-secondary btn-pill">${X.plus}<span>Quick Log</span></button>
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${X.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <!-- Dedicated Wise Bank & Inventory Cards -->
        ${V2(n,u)}

        <!-- Finance Sub-Tabs -->
        <div class="subtab-strip no-scrollbar" data-scroll-preserve="finance-subtabs" role="tablist" aria-label="Finance sections">
          ${h2.map((x)=>{let h=I===x.key;return`<button type="button" role="tab" aria-selected="${h?"true":"false"}" data-finance-subtab="${x.key}" class="subtab-pill ${h?"is-active":""}">${c(x.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${I==="pnl"?`
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                    <div style="font-size:12.5px;color:var(--text-muted);">
                      Accounting range: <strong style="color:var(--text-primary);">${c(u?.performance?.label||O)}</strong>
                    </div>
                    <div class="surface no-scrollbar" data-scroll-preserve="finance-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
                      ${vi.map((x)=>{let h=O===x.key;return`<button type="button" data-set-range="${x.key}" aria-pressed="${h?"true":"false"}" class="btn btn-sm btn-pill ${h?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${x.label}</button>`}).join("")}
                    </div>
                  </div>
                  ${y2(u)}
                  ${N2(u)}
                  ${z2(u)}
                  ${A2(u)}
                  ${E2(n,u)}
                  ${k2(n,u)}
                `:I==="wallets"?Y2(n,u):I==="ledger"?ji(i):g2(n,u)}
        </div>
      </div>
    `}function oi(i,n){let u=i.querySelector("#finance-view-root");if(!u)return()=>{};let I=null,O=()=>{},x=async()=>{let f=typeof document!=="undefined"?document.activeElement:null,s=f?.id==="tx-search-input",y=s?f.selectionStart:null,E=s?f.selectionEnd:null;n.state.txLoading=!0;try{await t0(n)}catch(A){C(A?.message||"Failed loading transactions","error")}finally{if(n.state.txLoading=!1,n.render(),s){let A=i.querySelector("#tx-search-input");if(A){if(A.focus(),y!==null&&E!==null)A.setSelectionRange(y,E)}}}};u.querySelectorAll("[data-finance-subtab]").forEach((f)=>{f.addEventListener("click",async()=>{let s=f.getAttribute("data-finance-subtab")||"pnl";if(s===(n.state.financeSubTab||"pnl"))return;if(n.state.financeSubTab=s,n.pushHistoryState?.(),n.render(),s==="ledger"&&(n.state.ledgerEntries||[]).length===0)try{await Q0(n),n.render()}catch{}})}),Dn(u,n,()=>t0(n));let h=I0(u,(f,s)=>{if(f==="set-tx-method")n.state.txMethodFilter=s,n.state.txPage=1,n.markPanelChange?.("tx-list"),x();else if(f==="set-prive-month"){n.state.priveMonth=s;let y=Xi(g0(n.state)?.monthlyMatrix||[],s),E=u.querySelector("#prive-calc-results");if(E)E.innerHTML=Ki(y)}});u0(u,"tx-category",(f)=>{n.state.txCategoryFilter=f,n.state.txPage=1,n.markPanelChange?.("tx-list"),x()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([D0(n),t0(n),Q0(n)]),C("Finance & Treasury synced","success")}catch(f){C(f?.message||"Failed syncing finance","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((f)=>{f.addEventListener("click",()=>{_0(n,f.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((f)=>{f.addEventListener("click",()=>{r0(n,f.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#tx-search-input")?.addEventListener("input",(f)=>{n.state.txSearch=f.target.value,n.state.txPage=1,clearTimeout(I),I=setTimeout(()=>{x()},280)}),Y0(u,"tx-page",(f)=>{if(f===(n.state.txPage||1))return;n.state.txPage=f,n.markPanelChange?.("tx-list"),x()}),Y0(u,"op-exp-page",(f)=>{if(f===(n.state.opExpPage||1))return;n.state.opExpPage=f,n.markPanelChange?.("op-exp-list"),n.render()});let $=(f,s,y)=>{let E=g0(n.state)?.weightedRates?.tokenRateIdr||e0.tokenRateIdr,A=Sn(f??n.state.calcTokenQty,E,s??n.state.calcBaseTokenPrice,y??n.state.calcDiscountPercent);n.state.calcTokenQty=A.cleanQty,n.state.calcBaseTokenPrice=A.cleanBasePrice,n.state.calcDiscountPercent=A.cleanDiscount;let Y=u.querySelector("#calc-token-qty");if(Y&&Number(Y.value)!==A.cleanQty)Y.value=String(A.cleanQty);let W=u.querySelector("#calc-rate-badge");if(W)W.textContent=`${_(A.unitSellPrice)} / tok (-${A.cleanDiscount}%)`;let H=u.querySelector("#price-calc-results");if(H)H.innerHTML=Ui(A)};u.querySelectorAll("[data-qty-step]").forEach((f)=>{f.addEventListener("click",()=>{let s=Number(f.getAttribute("data-qty-step"))||0;$((Number(n.state.calcTokenQty)||5)+s)})});let V=u.querySelector("#calc-token-qty");if(V?.addEventListener("input",(f)=>{let s=Number(f.target.value);if(!Number.isFinite(s)||s<1)return;$(s)}),V?.addEventListener("blur",()=>{$(n.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",(f)=>{let s=Number(f.target.value);if(!Number.isFinite(s)||s<1000)return;$(n.state.calcTokenQty,s,n.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",(f)=>{let s=Number(f.target.value);if(!Number.isFinite(s)||s<0||s>90)return;$(n.state.calcTokenQty,n.state.calcBaseTokenPrice,s)}),(n.state.financeSubTab||"pnl")==="ledger")O=qi(u,n)||(()=>{});return()=>{clearTimeout(I),h(),O()}}var Fi=10;function T2(i,n=[]){if(!i||!Array.isArray(n))return!1;return n.some((u)=>u?.type==="PRIVE"&&(u.orderId===i||String(u.description||"").includes(i)))}function pi(i,n,u){let I=String(n||"").trim();if(!I)return u;if(!i||I.includes(i))return I;return`${I} (${i})`}var H2=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function P0(i){if(!i)return!1;return i.status==="REFUND_REQUESTED"||Boolean(i.refundRequestedAt)&&i.status!=="REFUNDED"&&i.status!=="SUCCESS"}function Si(i){if(!i)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(i.status)||P0(i)}function a0(i=[]){return i.filter(Si).length}var Mi={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function Di(i){let n=[h0(i.status)];if(P0(i)&&i.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function G2(i){let n=i.orderFilter||"ALL",u=(i.orderSearch||"").trim().toLowerCase(),I=i.orderSort||"NEEDS_FIRST";return[...i.orders.filter((x)=>{if(n==="NEEDS_ACTION"){if(!Si(x))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(x.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(x.status))return!1}else if(n==="REFUND_REQUESTED"){if(!P0(x))return!1}else if(n!=="ALL"&&x.status!==n)return!1;if(u){if(![x.id,x.gamertag,x.buyerGamertag,x.itemName,x.platformUserId,x.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((x,h)=>{let $=new Date(x.createdAt||0).getTime()||0,V=new Date(h.createdAt||0).getTime()||0;if(I==="HIGHEST")return(Number(h.totalNominal)||0)-(Number(x.totalNominal)||0)||V-$;if(I==="NEEDS_FIRST"){let f=P0(x)&&x.status!=="REFUND_REQUESTED"?2:Mi[x.status]||9,s=P0(h)&&h.status!=="REFUND_REQUESTED"?2:Mi[h.status]||9;return f-s||V-$}return V-$})}function w2(i,n={}){let u=[],I=i.status,O=T2(i.id,n.ledgerEntries);if(I==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${c(i.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${c(i.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${c(i.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(I))u.push(`<button type="button" data-order-act="retry" data-order-id="${c(i.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${c(i.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${c(i.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((P0(i)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(I))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(I))u.push(`<button type="button" data-order-act="refund" data-order-id="${c(i.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(I))u.push(`<button type="button" data-order-act="cancel" data-order-id="${c(i.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(I==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),O)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(i.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${c(i.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function Pi(i){let n=i?.ledgerEntries||[],u=i?.ledgerRates||i?.financeSummary?.weightedRates;if(n.length>0)return M0(n,u).tokenRateIdr;if(!u||V0(u))return null;return Number(u.tokenRateIdr)||null}function Pn(i){if(!i)return"-";let n=new Date(i);if(Number.isNaN(n.getTime()))return String(i);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function En(i,n){if(!i||!n)return"";let u=new Date(i).getTime(),I=new Date(n).getTime();if(!Number.isFinite(u)||!Number.isFinite(I)||I<u)return"";let O=Math.round((I-u)/1000);if(O<60)return`+${O}s`;let x=Math.floor(O/60),h=O%60;if(x<60)return h>0?`+${x}m ${h}s`:`+${x}m`;return`+${Math.floor(x/60)}h ${x%60}m`}function Bi(i){if(!i)return!1;if(i.initialFailureReason)return!0;return(Array.isArray(i.retryHistory)?i.retryHistory:[]).some((u)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(u?.type||"").toUpperCase()))}function C2(i){let n=String(i?.type||"").toUpperCase(),u=i?.actor?` · ${i.actor}`:"";if(n==="PAID")return{label:`Paid${u}`,color:"var(--info)"};if(n==="GIFTING_STARTED")return{label:"Gifting Started",color:"var(--accent-text)"};if(n==="FAILED")return{label:`Failed${u}`,color:"var(--danger)"};if(n==="ADMIN_RETRY")return{label:"Admin Manual Retry",color:"var(--warning)"};if(n==="BUYER_RETRY")return{label:"Buyer Self-Retry",color:"var(--warning)"};if(n==="GAMERTAG_UPDATED")return{label:`Gamertag Updated${u}`,color:"var(--purple)"};if(n==="MANUAL_COMPLETE")return{label:"Completed Manually (Admin)",color:"var(--success)"};if(n==="COMPLETED")return{label:"Gifting Completed",color:"var(--success)"};return{label:n||"Event",color:"var(--text-secondary)"}}function _2(i){let n=i.paidAt||i.payments?.[0]?.receivedAt||null,u=i.giftingStartedAt||null,I=i.completedAt||null;return`
      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="font-weight:800;font-size:12px;color:var(--text-primary);">Order Lifecycle Timeline</div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${[{label:"Created",ts:i.createdAt,gap:"",done:Boolean(i.createdAt),tone:"var(--text-primary)",extra:i.buyerGamertag&&i.buyerGamertag.toLowerCase()!==String(i.gamertag||"").toLowerCase()?`Buyer: ${i.buyerGamertag}`:""},{label:"Paid At",ts:n,gap:En(i.createdAt,n),done:Boolean(n),tone:"var(--info)",extra:""},{label:"Gifting",ts:u,gap:En(n||i.createdAt,u),done:Boolean(u),tone:"var(--accent-text)",extra:i.fulfilledAccountGamertag?`Bot: ${i.fulfilledAccountGamertag}`:""},{label:i.status==="REFUNDED"?"Refunded At":i.status==="CANCELLED"?"Cancelled At":"Completed At",ts:i.status==="REFUNDED"?i.refundedAt:i.status==="CANCELLED"?i.cancelledAt:I,gap:I&&n?`${En(n,I)} total`:I&&u?En(u,I):"",done:Boolean(I||i.refundedAt||i.cancelledAt),tone:i.status==="REFUNDED"||i.status==="CANCELLED"?"var(--danger)":"var(--success)",extra:""}].map((x)=>`
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                        <span style="width:8px;height:8px;border-radius:99px;flex-shrink:0;background:${x.done?x.tone:"var(--border-strong)"};"></span>
                        <span style="font-weight:700;color:${x.done?"var(--text-primary)":"var(--text-muted)"};">${c(x.label)}</span>
                        ${x.extra?`<span class="mono" style="font-size:11px;color:var(--text-muted);">(${c(x.extra)})</span>`:""}
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                        ${x.gap?`<span class="badge badge-muted mono" style="font-size:10px;padding:1px 6px;">${c(x.gap)}</span>`:""}
                        <span class="mono" style="color:${x.done?"var(--text-secondary)":"var(--text-muted)"};">${x.ts?c(Pn(x.ts)):"Pending"}</span>
                      </div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function W2(i){let n=Array.isArray(i.retryHistory)?i.retryHistory:[],u=Boolean(i.initialFailureReason),I=n.some((x)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(x?.type||"").toUpperCase()));if(!u&&!I)return"";return`
      <div style="padding:12px;border-radius:14px;background:var(--warning-soft);border:1px solid rgba(251,191,36,0.3);display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong style="color:var(--warning);font-size:12.5px;">
            ${i.status==="SUCCESS"?"Initial Failure Preserved (Recovered After Retry)":"Failure &amp; Retry Audit"}
          </strong>
          ${i.initialFailedAt?`<span class="mono" style="font-size:11px;color:var(--text-secondary);">First failed: ${c(Pn(i.initialFailedAt))}</span>`:""}
        </div>
        ${u?`<div style="padding:8px 10px;border-radius:10px;background:var(--bg-surface);color:var(--text-primary);font-size:12px;">
                     <span style="color:var(--danger);font-weight:700;">Initial Failure:</span> ${c(i.initialFailureReason)}
                   </div>`:""}
        ${n.length>0?`<div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px solid rgba(251,191,36,0.2);">
                     ${n.map((x)=>{let h=C2(x),$=x.fromGamertag&&x.toGamertag&&x.fromGamertag!==x.toGamertag?` (${x.fromGamertag} → ${x.toGamertag})`:"",V=x.accountGamertag?` via ${x.accountGamertag}`:"";return`
                               <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                                 <div style="min-width:0;">
                                   <strong style="color:${h.color};">${c(h.label)}${c($)}${c(V)}</strong>
                                   ${x.reason?`<div style="color:var(--text-secondary);font-size:11.5px;margin-top:1px;">${c(x.reason)}</div>`:""}
                                 </div>
                                 <span class="mono" style="font-size:11px;color:var(--text-muted);flex-shrink:0;">${c(Pn(x.at))}</span>
                               </div>
                             `}).join("")}
                   </div>`:""}
      </div>
    `}function mi(i,n){if(!i)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(n.orderActionSilent),I=w0(i,Pi(n)),O=Bi(i)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(i.status||"").toUpperCase());return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${c(i.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${c(i.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          ${O?'<span class="badge badge-warning">RETRIED</span>':""}
          <span class="badge ${I.era.badgeCls}">${c(I.era.shortLabel)}</span>
          ${Di(i)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${c(i.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${c(i.platform)})</span>
          <div style="display:flex;align-items:center;gap:6px;min-width:0;">
            <span class="mono truncate" style="max-width:170px;">${c(i.buyerGamertag||i.platformUserId||"-")}</span>
            <button
              type="button"
              data-order-act="edit-buyer"
              data-order-id="${c(i.id)}"
              class="btn btn-sm btn-secondary"
              style="padding:2px 8px;font-size:11px;min-height:24px;line-height:1.2;"
              title="Edit buyer gamertag (e.g. gift sender)"
            >Edit</button>
          </div>
        </div>
        ${i.buyerGamertag&&i.gamertag&&i.buyerGamertag.toLowerCase()!==i.gamertag.toLowerCase()?`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                     <span style="color:var(--text-muted);">Gift Attribution</span>
                     <span class="badge badge-purple mono">Gift by ${c(i.buyerGamertag)} &rarr; ${c(i.gamertag)}</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${c(i.uniqueCode)})</span>
          <strong class="mono">${_(i.totalNominal)}</strong>
        </div>
        ${i.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${c(i.voucherCode)} (-${_(i.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(i.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${c(I.sourceLabel)})</span>
          <span class="mono">${_(I.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${I.profitIdr>=0?"var(--success)":"var(--danger)"};">${_(I.profitIdr)} (${I.marginPercent}%)</strong>
        </div>
      </div>

      ${_2(i)}
      ${W2(i)}

      ${i.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Current Failure: ${c(i.failureReason)}</div>`:""}
      ${i.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${c(F(i.refundRequestedAt))}): ${c(i.refundRequestedReason)}</div>`:""}
      ${i.refundNote||i.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${i.refundNote?`Refund Note: ${c(i.refundNote)}`:`Cancel Reason: ${c(i.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${M({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${w2(i,n)}
      </div>
    `}function Ri(i){let n=G2(i),u=r(n,i.orderPage||1,Fi);i.orderPage=u.page;let I=u.items,O=I.find((h)=>h.id===i.selectedOrderId)||n.find((h)=>h.id===i.selectedOrderId)||I[0]||null;if(O&&i.selectedOrderId!==O.id)i.selectedOrderId=O.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let x=Pi(i);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${G(u.startIdx+1)}&ndash;${G(u.endIdx)} of ${G(n.length)} matching orders</span>
            <span class="mono">Page ${u.page}/${u.totalPages} &middot; Total: ${G((i.orders||[]).length)}</span>
          </div>
          ${I.map((h)=>{let $=O&&O.id===h.id,V=w0(h,x),f=Bi(h)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(h.status||"").toUpperCase()),s=Boolean(h.buyerGamertag&&h.gamertag&&String(h.buyerGamertag).toLowerCase()!==String(h.gamertag).toLowerCase());return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${$?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${c(h.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${c(h.id)}</strong>
                            ${Di(h)}
                            ${f?'<span class="badge badge-warning">RETRIED</span>':""}
                            ${s?`<span class="badge badge-purple mono">Gift by ${c(h.buyerGamertag)}</span>`:""}
                            <span class="badge ${V.era.badgeCls}">${c(V.era.shortLabel)}</span>
                            <span class="badge badge-muted">${c(h.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${c(h.itemName)} &rarr; <span style="color:var(--accent-text);">${c(h.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${c(F(h.createdAt))} &middot; ${c(h.buyerGamertag||h.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${_(h.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(h.tokenCost||0)} tok &middot; COGS ${_(V.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${V.profitIdr>=0?"var(--success)":"var(--danger)"};">${V.profitIdr>=0?"+":""}${_(V.profitIdr)} (${V.marginPercent}%)</div>
                        </div>
                      </div>
                      ${h.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${c(h.failureReason)}</div>`:f&&h.initialFailureReason?`<div style="margin-top:8px;font-size:11.5px;color:var(--warning);font-weight:600;" class="truncate">Initial fail: ${c(h.initialFailureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${c(h.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${P({page:u.page,totalPages:u.totalPages,total:u.total,pageSize:Fi,action:"orders-page",label:"orders",hideIfSingle:!0})}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${mi(O,i)}
        </div>
      </div>
    `}function d2(i){let n=String(i?.orderId||i?.id||"").trim(),u=n.startsWith("HIVE-");return{id:n,platform:u?"manual_excel":"whatsapp",platformUserId:i.buyer||"-",gamertag:i.recipient||i.buyer||"-",itemName:i.itemName||"Hive Gift",tokenCost:Number(i.tokenCost)||0,uniqueCode:0,totalNominal:Number(i.grossRevenue)||0,capitalCostIdr:Number(i.capitalCostIdr)||0,fulfilledAccountGamertag:i.accountName||null,status:"SUCCESS",createdAt:i.occurredAt}}async function $0(i,n={}){let[u,I]=await Promise.all([Q("/api/orders?limit=50",n),Q("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),O=[],x=new Set;for(let h of Array.isArray(u?.orders)?u.orders:[]){if(!h?.id||x.has(h.id))continue;x.add(h.id),O.push(h)}if(I&&Array.isArray(I.items)){let h=[...I.items],$=Math.min(20,Math.max(1,Number(I.pagination?.totalPages)||1));if($>1){let V=[];for(let s=2;s<=$;s+=1)V.push(Q(`/api/admin/finance/transactions?range=all&category=HIVE&page=${s}&limit=200`,n).catch(()=>null));let f=await Promise.all(V);for(let s of f)if(Array.isArray(s?.items))h.push(...s.items)}for(let V of h){let f=String(V?.orderId||V?.id||"").trim();if(!f||x.has(f))continue;x.add(f),O.push(d2(V))}}return i.state.orders=O,i.state.orders}function li(i){let{state:n}=i,u=Array.isArray(n.orders)?n.orders:[],I=a0(u),O=u.filter((y)=>String(y.status||"").toUpperCase()==="SUCCESS"),x=u.filter((y)=>["SUCCESS","FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(String(y.status||"").toUpperCase())).length,h=x>0?Math.round(O.length/x*1000)/10:0,$=O.length>0?Math.round(O.reduce((y,E)=>y+(Number(E.totalNominal)||0),0)/O.length):0,V=u.filter((y)=>y.buyerGamertag&&y.gamertag&&String(y.buyerGamertag).toLowerCase()!==String(y.gamertag).toLowerCase()&&!["CANCELLED","EXPIRED"].includes(String(y.status||"").toUpperCase())).length,f=[{value:"ALL",label:`All (${u.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${I})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],s=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Orders Queue</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Live fulfillment health, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${X.refresh}<span>${n.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div class="grid-4">
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Success Rate</div>
            <div class="mono kpi-val" style="color:var(--success);">${h}%</div>
            <div class="mono kpi-sub">${G(O.length)} fulfilled</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Needs Action</div>
            <div class="mono kpi-val" style="color:${I>0?"var(--warning)":"var(--success)"};">${G(I)}</div>
            <div class="kpi-sub">${I>0?"Failed / Pending / Refund":"Queue healthy"}</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Avg Order Value</div>
            <div class="mono kpi-val">${_($)}</div>
            <div class="kpi-sub">Across completed orders</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Gifted Orders</div>
            <div class="mono kpi-val" style="color:var(--purple);">${G(V)}</div>
            <div class="mono kpi-sub">Of ${G(u.length)} loaded</div>
          </div>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="orders-filter">
          ${b({options:f,value:n.orderFilter||"ALL",action:"order-filter"})}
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
            ${K({id:"order-sort",options:s,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results" data-anim-panel="orders-list">
          ${Ri(n)}
        </div>
      </div>
    `}function j2(i,n){let u=Boolean(n.state.orderActionSilent),I=`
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
          ${M({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;p(I,(O)=>{let x=O.querySelector("#edit-gamertag-input");x?.focus(),x?.select();let h=O.querySelector("#switch-fixtag-silent");h?.addEventListener("click",()=>{u=!u,h.setAttribute("aria-checked",u?"true":"false")});let $=O.querySelector("#edit-gamertag-form"),V=O.querySelector("#btn-save-gamertag");$?.addEventListener("submit",async(f)=>{f.preventDefault();let s=(x?.value||"").trim();if(!H2.test(s)){C("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}V.disabled=!0;try{await U(`/api/orders/${encodeURIComponent(i.id)}/update-gamertag`,{gamertag:s,silent:u}),v(),C(`Updated gamertag for ${i.id} to ${s}`,"success"),await $0(n),n.render()}catch(y){C(y?.message||"Failed updating gamertag","error"),V.disabled=!1}})})}function q2(i,n){let u=`
      <form id="edit-buyer-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${c(i.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Buyer Gamertag</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);display:flex;flex-direction:column;gap:4px;">
          <div>Item: <strong>${c(i.itemName)}</strong></div>
          <div>Recipient (Target): <strong class="mono">${c(i.gamertag)}</strong></div>
          <div>Current Buyer: <strong class="mono">${c(i.buyerGamertag||"(Guest / Self)")}</strong></div>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>Buyer Gamertag (3&ndash;24 chars, or empty for Guest/Self)</span>
          <input
            id="edit-buyer-gamertag-input"
            type="text"
            class="field-input mono"
            value="${c(i.buyerGamertag||"")}"
            maxlength="24"
            placeholder="e.g. Hattori or Pria Soloo2471"
            autocomplete="off"
          />
        </label>

        <div style="font-size:11.5px;color:var(--text-muted);line-height:1.45;">
          Set this to the player who paid for the order. If different from Recipient, it will appear as <strong>Purchased for Others</strong> on the buyer's Live profile, <strong>Received as Gift</strong> on the recipient's profile, and show a gift badge in storefront order history.
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" id="btn-clear-buyer-gamertag" class="btn btn-sm btn-ghost">Clear (Guest/Self)</button>
          <div style="display:flex;gap:8px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="btn-save-buyer-gamertag" class="btn btn-primary">Save Buyer</button>
          </div>
        </div>
      </form>
    `;p(u,(I)=>{let O=I.querySelector("#edit-buyer-gamertag-input"),x=I.querySelector("#btn-clear-buyer-gamertag"),h=I.querySelector("#edit-buyer-gamertag-form"),$=I.querySelector("#btn-save-buyer-gamertag");O?.focus(),O?.select(),x?.addEventListener("click",()=>{if(O)O.value="",O.focus()}),h?.addEventListener("submit",async(V)=>{V.preventDefault();let f=(O?.value||"").trim();if(f.length>0&&(f.length<3||f.length>24)){C("Buyer Gamertag must be 3-24 characters (or empty to clear).","error");return}$.disabled=!0;try{let s=await U(`/api/orders/${encodeURIComponent(i.id)}/buyer-gamertag`,{buyerGamertag:f||null});v();let y=f||"Guest/Self",E=s?.visitorRepaired?" (Live visitor profile repaired)":"";if(C(`Updated buyer for ${i.id} -> ${y}${E}`,"success"),n.state)n.state.visitorProfiles=null;await $0(n),n.render()}catch(s){C(s?.message||"Failed updating buyer gamertag","error"),$.disabled=!1}})})}function J2(i,n){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${mi(i,n.state)}
      </div>
    `;p(u,(I)=>{I.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(O)=>{n.state.orderActionSilent=!n.state.orderActionSilent,O.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),I.querySelectorAll("[data-order-act]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-order-act"),h=O.getAttribute("data-order-id");v(),bi(h,x,n)})})})}async function bi(i,n,u){let I=u.state.orders.find((x)=>x.id===i);if(!I)return;let O=Boolean(u.state.orderActionSilent);if(n==="fixtag"){j2(I,u);return}if(n==="edit-buyer"){q2(I,u);return}if(n==="retry"){try{await U(`/api/orders/${encodeURIComponent(I.id)}/retry`,{silent:O}),C(`Order ${I.id} re-enqueued for gifting`,"success"),await $0(u),u.render()}catch(x){C(x?.message||"Retry failed","error")}return}if(n==="paid"){a({title:`Mark ${I.id} Paid?`,message:`This records manual payment for ${I.itemName} (${_(I.totalNominal)}) and queues gifting to ${I.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:x})=>{if(await U(`/api/orders/${encodeURIComponent(I.id)}/paid`,{silent:x}),C(`Order ${I.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await $0(u),u.render()}});return}if(n==="paid_prive"){a({title:`Mark ${I.id} Paid as Prive?`,message:`Marks ${I.id} (${_(I.totalNominal)}) as paid & queues gifting to ${I.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${I.id})`,showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:x,silent:h})=>{await U(`/api/orders/${encodeURIComponent(I.id)}/paid`,{silent:h});let $=Math.max(0,Math.round(Number(I.totalNominal)||0));if($>0)await U("/api/admin/ledger",{type:"PRIVE",description:pi(I.id,x,`Prive (Skipped Payment · ${I.id})`),accountName:null,paymentChannel:"QRIS",cashOut:$});if(C(`Order ${I.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await $0(u),u.render()}});return}if(n==="mark_prive"){a({title:`Mark ${I.id} as Prive?`,message:`Logs a Prive offset of ${_(I.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${I.id} · skipped payment)`,onConfirm:async({note:x})=>{let h=Math.max(0,Math.round(Number(I.totalNominal)||0));if(h>0)await U("/api/admin/ledger",{type:"PRIVE",description:pi(I.id,x,`Prive (Order ${I.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:h});if(C(`Logged ${I.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(n==="complete"){a({title:`Complete ${I.id} Manually?`,message:`Marks ${I.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:x})=>{await U(`/api/orders/${encodeURIComponent(I.id)}/manual-complete`,{silent:x}),C(`Order ${I.id} marked SUCCESS`,"success"),await $0(u),u.render()}});return}if(n==="refund"){a({title:`Mark ${I.id} Refunded?`,message:`Marks ${I.id} (${_(I.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:x,silent:h})=>{await U(`/api/orders/${encodeURIComponent(I.id)}/refund`,{note:x||void 0,silent:h}),C(`Order ${I.id} marked REFUNDED`,"info"),await $0(u),u.render()}});return}if(n==="cancel")a({title:`Cancel ${I.id}?`,message:`Cancels order ${I.id} (${I.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:x,silent:h})=>{await U(`/api/orders/${encodeURIComponent(I.id)}/cancel`,{reason:x||"Cancelled by admin",force:!0,silent:h}),C(`Order ${I.id} cancelled`,"info"),await $0(u),u.render()}})}function ri(i,n){let u=i.querySelector("#orders-view-root");if(!u)return()=>{};let I=u.querySelector("#orders-results"),O=({animate:f=!1}={})=>{if(!I)return;if(I.innerHTML=Ri(n.state),f)I.classList.remove("zw-panel-enter"),I.offsetWidth,I.classList.add("zw-panel-enter")},x=I0(u,(f,s)=>{if(f==="set-order-sort")n.state.orderSort=s,n.state.orderPage=1,O({animate:!0})});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await $0(n),C("Orders synced","success")}catch(f){C(f?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((f)=>{f.addEventListener("click",()=>{n.state.orderFilter=f.getAttribute("data-pill-val"),n.state.orderPage=1,n.markPanelChange?.("orders-list"),n.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(f)=>{n.state.orderSearch=f.target.value,n.state.orderPage=1,O()});let V=(f)=>{let s=f.target.closest("[data-page-action='orders-page']");if(s&&!s.disabled){let W=Math.max(1,Number(s.getAttribute("data-page"))||1);if(W!==(n.state.orderPage||1))n.state.orderPage=W,O({animate:!0}),I?.scrollIntoView?.({behavior:"smooth",block:"nearest"});return}let y=f.target.closest("[data-inspect-order]");if(y){let W=y.getAttribute("data-inspect-order");n.state.selectedOrderId=W;let H=n.state.orders.find((w)=>w.id===W);if(H)J2(H,n);return}let E=f.target.closest("[data-order-act]");if(E){let W=E.getAttribute("data-order-act"),H=E.getAttribute("data-order-id");bi(H,W,n);return}let A=f.target.closest("[data-zw-switch='toggle-order-silent']");if(A){n.state.orderActionSilent=!n.state.orderActionSilent,A.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let Y=f.target.closest("[data-select-order]");if(Y&&!f.target.closest("button"))n.state.selectedOrderId=Y.getAttribute("data-select-order"),O()};return I?.addEventListener("click",V),()=>{x(),I?.removeEventListener("click",V)}}var kn=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function U2(i){let n=Math.max(0,Math.floor(Number(i||0)/1000));if(n<60)return`${n}s`;let u=Math.floor(n/60),I=n%60;if(u<60)return I>0?`${u}m ${I}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function gn(i,n){let u=Math.max(0,Math.floor((n-Number(i||n))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;let I=Math.floor(u/60);if(I<60)return`${I}m ago`;let O=Math.floor(I/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}function Bn(i){if(!i)return"-";let n=new Date(i);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return i.slice(0,10)}}function X2(i){let n=String(i.action||"").toLowerCase(),u=String(i.section||"").toLowerCase(),I=String(i.stage||"browsing").toLowerCase();if(I==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:i.itemName?`Waiting QRIS payment: ${i.itemName}`:"Waiting for QRIS payment"};if(I==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:i.itemName?`Checkout form: ${i.itemName}`:"Filling checkout form"};if(I==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:i.itemName?`Order completed: ${i.itemName}`:"Viewing completed receipt"};if(I==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&i.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${i.detail}"`};if(n==="filtering_category"&&i.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${i.detail}`};if(u==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:i.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:i.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function T0(i){let{state:n}=i;n.presenceLoading=!0;try{let u=await Q("/api/admin/presence");if(u&&u.success)n.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||120,serverTime:u.serverTime||new Date().toISOString()},n.presenceError=null}catch(u){n.presenceError=u?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function L0(i,n){let{state:u}=i,I=n||u.visitorStatsRange||"24h";u.visitorStatsRange=I,u.visitorStatsLoading=!0;try{let O=await Q(`/api/admin/presence/stats?range=${encodeURIComponent(I)}`);if(O&&O.success)u.visitorStats={range:O.range||I,uniqueVisitors:Number(O.uniqueVisitors)||0,newVisitors:Number(O.newVisitors)||0,returningVisitors:Number(O.returningVisitors)||0,frequentVisitors:Number(O.frequentVisitors)||0,returnRatePercent:Number(O.returnRatePercent)||0,todayWibUnique:Number(O.todayWibUnique)||0,byDevice:O.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(O.topRegions)?O.topRegions:[],windows:O.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(O.trend)?O.trend:[],frequentList:Array.isArray(O.frequentList)?O.frequentList:[],serverTime:O.serverTime||new Date().toISOString()},u.visitorStatsError=null}catch(O){u.visitorStatsError=O?.message||"Failed loading visitor analytics"}finally{u.visitorStatsLoading=!1}}async function H0(i){let{state:n}=i,u=n.visitorProfileFilter||"all",I=n.visitorProfileSearch||"";n.visitorProfilesLoading=!0;try{let O=new URLSearchParams({filter:u,limit:"500"});if(I.trim())O.set("search",I.trim());let x=await Q(`/api/admin/presence/profiles?${O.toString()}`);if(x&&x.success)n.visitorProfiles={knownCount:Number(x.knownCount)||0,guestBuyerCount:Number(x.guestBuyerCount)||0,guest24hCount:Number(x.guest24hCount)||0,profiles:Array.isArray(x.profiles)?x.profiles:[],serverTime:x.serverTime||new Date().toISOString()},n.visitorProfilesError=null}catch(O){n.visitorProfilesError=O?.message||"Failed loading Last Seen profiles"}finally{n.visitorProfilesLoading=!1}}function ti(i){let n=i?.profileType||(i?.isPermanent?"saved":"guest_24h");if(n==="inferred")return{label:"Inferred",longLabel:"Inferred from Order",cls:"badge-accent",border:"var(--accent)"};if(n==="order_history")return{label:"Order History",longLabel:"From Order History",cls:"badge-info",border:"var(--info)"};if(n==="guest_buyer")return{label:"Guest Buyer",longLabel:"Permanent Guest Buyer",cls:"badge-purple",border:"var(--purple)"};if(n==="saved"||i?.isPermanent)return{label:"Permanent",longLabel:"Permanent Gamertag",cls:"badge-success",border:"var(--success)"};return{label:"24h Guest",longLabel:"24h Web Guest",cls:"badge-neutral",border:"var(--border-strong)"}}function ei(i){if(i==="desktop")return"Desktop";if(i==="mobile")return"Mobile";if(i==="whatsapp")return"WhatsApp";return"Orders"}function Yn(i,n){if(!i||i.length===0)return'<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>';let u=n===!0?"recipient":n||"none";return`
      <div style="display:grid;gap:7px;">
        ${i.map((I)=>`
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${c(I.itemName)}</span>
                        ${h0(I.status)}
                        ${u==="recipient"?`<span class="badge badge-warning mono">To: ${c(I.gamertag)}</span>`:u==="sender"&&I.buyerGamertag?`<span class="badge badge-purple mono">From: ${c(I.buyerGamertag)}</span>`:""}
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${c(I.id)} &middot; ${c(F(I.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${_(I.totalNominal)}
                    </div>
                  </div>
                `).join("")}
      </div>
    `}async function K2(i){p(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);try{let n=await Q(`/api/admin/presence/profiles/${encodeURIComponent(i)}`);if(!n||!n.success||!n.profile){v(),C("Visitor profile not found","error");return}let u=n.profile,I=Array.isArray(n.selfOrders)?n.selfOrders:[],O=Array.isArray(n.giftedOrders)?n.giftedOrders:[],x=Array.isArray(n.receivedGiftOrders)?n.receivedGiftOrders:[],h=Number(u.receivedGiftOrderCount)||x.length,$=Number(u.receivedGiftPaidCount)||0,V=Number(u.receivedGiftValueIdr)||0,f=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),s=String(u.visitorIds?.[0]||u.profileKey||"").slice(-6).toUpperCase(),y=u.gamertag?u.gamertag:`Guest #${s}`,E=gn(new Date(u.lastSeenAt).getTime(),f),A=ti(u),Y=!u.gamertag,W=u.visitorIds?.length||0;p(`
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${c(y)}</h2>
                      <span class="badge ${A.cls}">
                        ${c(A.longLabel)}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${c(E)} (${c(F(u.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" data-modal-close class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">WEB VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${u.visitCount>0?`${G(u.visitCount)}x`:"Orders only"}</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${c(Bn(u.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">${Y?"ORDERS PLACED":"BOUGHT FOR SELF"}</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${G(u.selfPaidCount)}/${G(u.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${_(u.selfSpendIdr)}</div>
                  </div>
                  ${!Y?`
                            <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                              <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                              <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${u.giftOrderCount>0?"var(--warning)":"var(--text-primary)"};">${G(u.giftPaidCount)}/${G(u.giftOrderCount)}</div>
                              <div class="mono" style="font-size:11px;color:var(--text-secondary);">${_(u.giftSpendIdr)}</div>
                            </div>
                          `:""}
                  ${!Y&&h>0?`
                            <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                              <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">RECEIVED GIFTS</div>
                              <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--purple);">${G($)}/${G(h)}</div>
                              <div class="mono" style="font-size:11px;color:var(--text-secondary);">${_(V)}</div>
                            </div>
                          `:""}
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">SOURCE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${c(ei(u.device))} &middot; ${c(u.country||u.region||"ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${W>0?`${G(W)} browser${W>1?"s":""}`:"Historical order"}</div>
                  </div>
                </div>

                ${Y?`
                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--purple);">Guest Orders (${G(I.length)})</span>
                              ${u.orderedTargets?.length?`<span class="badge badge-purple mono">Targets: ${c(u.orderedTargets.join(", "))}</span>`:""}
                            </div>
                            ${Yn(I,"recipient")}
                          </div>
                        `:`
                          ${x.length>0?`
                                    <div>
                                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                                        <span style="font-size:13px;font-weight:800;color:var(--purple);">Received as Gift (${G(x.length)})</span>
                                        ${u.giftedBySenders?.length?`<span class="badge badge-purple mono">From: ${c(u.giftedBySenders.join(", "))}</span>`:""}
                                      </div>
                                      ${Yn(x,"sender")}
                                    </div>
                                  `:""}

                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${G(O.length)})</span>
                              ${u.giftedRecipients?.length?`<span class="badge badge-warning mono">${c(u.giftedRecipients.join(", "))}</span>`:""}
                            </div>
                            ${Yn(O,"recipient")}
                          </div>

                          <div>
                            <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                              Purchased for Self (${G(I.length)})
                            </div>
                            ${Yn(I,"none")}
                          </div>
                        `}
              </div>
            `)}catch(n){v(),C(n?.message||"Failed loading profile details","error")}}function v2(i,n){let u=i.liveFilter||"ALL",I=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),O=n.visitors.filter((V)=>{if(u==="CHECKOUT")return V.stage==="checkout"||V.stage==="qris"||V.stage==="done";if(u==="BROWSING")return V.stage==="browsing"||V.stage==="history";if(u==="MOBILE")return V.device==="mobile";if(u==="DESKTOP")return V.device==="desktop";return!0}),x=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],h=r(O,i.liveNowPage||1,10);i.liveNowPage=h.page;let $=h.total===0?`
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
                ${h.items.map((V)=>{let f=X2(V),s=String(V.sessionId||"").slice(-6).toUpperCase(),y=V.gamertag?V.gamertag:`Visitor #${s}`,E=U2(I-(V.firstSeenAt||I)),A=gn(V.lastSeenAt,I),Y=V.device==="desktop"?"Desktop":"Mobile",W=V.storeMode==="minecoins"?"Minecoins":"The Hive",H=`${V.region||"ID"} • ${V.currency||"IDR"}`,w=V.country&&V.country!==V.region?`<span class="badge badge-neutral mono">${c(V.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${f.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${c(y)}</span>
                                  <span class="badge ${f.badgeCls}">${c(f.badge)}</span>
                                  ${V.orderId?`<span class="badge badge-neutral mono">#${c(V.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${c(f.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${c(A)}</div>
                                <div>On site ${c(E)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${c(W)}</span>
                              <span class="badge badge-neutral mono">${c(H)}</span>
                              ${w}
                              <span class="badge badge-neutral">${c(Y)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${c(s)}</span>
                            </div>
                          </div>
                        `}).join("")}
                ${P({page:h.page,totalPages:h.totalPages,total:h.total,pageSize:10,action:"live-now-page",label:"active visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${i.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${c(i.presenceError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${n.totalOnline>0?"var(--success)":"var(--text-primary)"};">${G(n.totalOnline)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${G(n.byDevice?.mobile||0)} mobile &middot; ${G(n.byDevice?.desktop||0)} desktop</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${G((n.byStage?.browsing||0)+(n.byStage?.history||0))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${G(n.byStoreMode?.hive||0)} Hive &middot; ${G(n.byStoreMode?.minecoins||0)} Minecoins</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.checkout||0)>0?"var(--warning)":"var(--text-primary)"};">${G(n.byStage?.checkout||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.qris||0)>0?"var(--success)":"var(--text-primary)"};">${G(n.byStage?.qris||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${G(n.byStage?.done||0)} just completed</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${x.map((V)=>`
                  <button
                    type="button"
                    data-live-filter="${V.key}"
                    class="btn btn-sm btn-pill ${u===V.key?"btn-primary":"btn-secondary"}"
                  >${c(V.label)}</button>
                `).join("")}
      </div>

      ${$}
    `}function Z2(i){let n=i.visitorStatsRange||"24h",u=kn.find((H)=>H.key===n)||kn[1],I=i.visitorStats;if(!I&&i.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let O=I||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},x=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),h=Array.isArray(O.trend)?O.trend:[],$=Math.max(1,...h.map((H)=>Number(H.uniqueVisitors)||0)),V=h.length>20?5:h.length>12?3:h.length>8?2:1,f=(O.byDevice?.mobile||0)+(O.byDevice?.desktop||0),s=f>0?Math.round((O.byDevice?.mobile||0)/f*100):0,y=f>0?100-s:0,E=Math.max(0,O.uniqueVisitors-O.returningVisitors),A=h.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${h.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${h.map((H,w)=>{let d=Number(H.uniqueVisitors)||0,z=d>0?Math.max(8,Math.round(d/$*100)):3,N=w===0||w===h.length-1||w%V===0,k=d>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${c(H.label)}: ${d} unique visitor${d===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${d>0&&h.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${d}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${z}%;border-radius:4px 4px 2px 2px;background:${k};opacity:${d>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${N?c(H.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,Y=r(O.frequentList||[],i.liveFrequentPage||1,10);i.liveFrequentPage=Y.page;let W=Y.total===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div data-anim-panel="live-freq-list" style="display:grid;gap:8px;">
                ${Y.items.map((H)=>{let w=String(H.visitorId||"").slice(-6).toUpperCase(),d=H.gamertag?H.gamertag:`Guest #${w}`,z=Number(H.visitCount)>=3,N=gn(new Date(H.lastSeenAt).getTime(),x),k=Bn(H.firstSeenAt),T=H.country||H.region||"ID",j=H.device==="desktop"?"Desktop":"Mobile",q=H.profileKey||H.visitorId;return`
                          <button
                            type="button"
                            data-open-profile="${c(q)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${c(d)}</span>
                                <span class="badge ${z?"badge-warning":"badge-accent"} mono">${z?"Frequent":"Returning"} &middot; ${G(H.visitCount)}x</span>
                                ${H.qrisCount>0?`<span class="badge badge-success mono">${G(H.qrisCount)} QRIS</span>`:""}
                                ${H.checkoutCount>0?`<span class="badge badge-neutral mono">${G(H.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${c(T)}</span>
                                <span class="badge badge-neutral">${c(j)}</span>
                                <span class="mono">First seen ${c(k)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${c(N)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `}).join("")}
                ${P({page:Y.page,totalPages:Y.totalPages,total:Y.total,pageSize:10,action:"live-frequent-page",label:"visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${i.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${c(i.visitorStatsError)}</div>`:""}

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${kn.map((H)=>`
                <button
                  type="button"
                  data-stats-range="${H.key}"
                  class="btn btn-sm btn-pill ${n===H.key?"btn-primary":"btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${H.label}</button>
              `).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${G(O.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${kn.map((H)=>{let w=Number(O.windows?.[H.key])||0,d=n===H.key;return`
              <button
                type="button"
                data-stats-range="${H.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${d?"var(--accent)":"var(--border-subtle)"};background:${d?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${d?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${H.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${G(w)}</div>
              </button>
            `}).join("")}
      </div>

      <div data-anim-panel="live-stats-body" style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${c(u.label)})</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--accent-text);">${G(O.uniqueVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Today WIB: ${G(O.todayWibUnique)}</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">RETURNING (2+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.returningVisitors>0?"var(--success)":"var(--text-primary)"};">${G(O.returningVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${O.returnRatePercent}% return rate</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">FREQUENT (3+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.frequentVisitors>0?"var(--warning)":"var(--text-primary)"};">${G(O.frequentVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Regular visitors</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${n==="all"?"ONE-TIME (1x)":"NEW VISITORS"}</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${G(n==="all"?E:O.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${s}% mobile &middot; ${y}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${c(u.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${G(h.length?Math.max(...h.map((H)=>H.uniqueVisitors||0)):0)}</span>
        </div>
        ${A}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${c(u.label)})</div>
          ${O.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${O.topRegions.map((H)=>`<span class="badge badge-neutral mono">${c(H.region)} &middot; ${G(H.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${c(u.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${G(O.byDevice?.mobile||0)}</strong> (${s}%)</span>
            <span>Desktop <strong class="mono">${G(O.byDevice?.desktop||0)}</strong> (${y}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${s}%;background:var(--accent);"></div>
            <div style="width:${y}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs Gifted purchases (${c(u.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${G(O.frequentList.length)} shown</span>
        </div>
        ${W}
      </div>
      </div>
    `}function Q2(i){let n=i.visitorProfiles,u=i.visitorProfileFilter||"all",I=i.visitorProfileSearch||"";if(!n&&i.visitorProfilesLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;let O=n||{knownCount:0,guestBuyerCount:0,guest24hCount:0,profiles:[],serverTime:new Date().toISOString()},x=Number(O.guestBuyerCount)||0,h=x+(Number(O.guest24hCount)||0),$=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),V=[{key:"all",label:`All (${G((Number(O.knownCount)||0)+h)})`},{key:"known",label:`Gamertags (${G(O.knownCount)})`},{key:"guests",label:x>0?`Guests (${G(h)} · ${G(x)} buyers)`:`Web Guests (${G(h)})`}],f=r(O.profiles||[],i.visitorProfilePage||1,10);i.visitorProfilePage=f.page;let s=f.total===0?`
              <div data-anim-panel="live-profiles-list" class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Saved gamertags, inferred single-target buyers, historical orders, and multi-target guest buyers are kept permanently. Un-ordered web guests are kept for 24 hours.
                </div>
              </div>
            `:`
              <div data-anim-panel="live-profiles-list" style="display:grid;gap:10px;">
                ${f.items.map((y)=>{let E=String(y.visitorIds?.[0]||y.profileKey||"").slice(-6).toUpperCase(),A=y.gamertag?y.gamertag:`Guest #${E}`,Y=gn(new Date(y.lastSeenAt).getTime(),$),W=F(y.lastSeenAt),H=Bn(y.firstSeenAt),w=y.country||y.region||"ID",d=ei(y.device),z=ti(y),N=!y.gamertag,k=y.visitCount>=3?"badge-warning":y.visitCount>=2?"badge-accent":"badge-neutral",T=y.giftedRecipients&&y.giftedRecipients.length>0?y.giftedRecipients.slice(0,3).join(", ")+(y.giftedRecipients.length>3?` +${y.giftedRecipients.length-3}`:""):"",j=y.giftedBySenders&&y.giftedBySenders.length>0?y.giftedBySenders.slice(0,3).join(", ")+(y.giftedBySenders.length>3?` +${y.giftedBySenders.length-3}`:""):"",q=y.orderedTargets&&y.orderedTargets.length>0?y.orderedTargets.slice(0,3).join(", ")+(y.orderedTargets.length>3?` +${y.orderedTargets.length-3}`:""):"";return`
                          <button
                            type="button"
                            data-open-profile="${c(y.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${z.border};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${c(A)}</span>
                                  <span class="badge ${z.cls}">
                                    ${c(z.label)}
                                  </span>
                                  ${y.visitCount>0?`<span class="badge ${k} mono">${G(y.visitCount)}x visits</span>`:'<span class="badge badge-neutral">From orders</span>'}
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${N?`
                                            ${y.totalOrderCount>0?`<span class="badge badge-success mono">Orders: ${G(y.selfPaidCount)}/${G(y.selfOrderCount)} (${_(y.selfSpendIdr)})</span>`:""}
                                            ${q?`<span class="badge badge-purple mono">For: ${c(q)}</span>`:""}
                                          `:`
                                            ${y.selfOrderCount>0?`<span class="badge badge-success mono">Self: ${G(y.selfPaidCount)}/${G(y.selfOrderCount)} (${_(y.selfSpendIdr)})</span>`:""}
                                            ${y.giftOrderCount>0?`<span class="badge badge-warning mono">For Others: ${G(y.giftOrderCount)} &rarr; ${c(T)}</span>`:""}
                                            ${y.receivedGiftOrderCount>0?`<span class="badge badge-purple mono">Gift from: ${c(j||"Buyer")} (${G(y.receivedGiftOrderCount)})</span>`:""}
                                          `}
                                  ${y.totalOrderCount===0&&!(y.receivedGiftOrderCount>0)?'<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>':""}
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${c(Y)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${c(W)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${c(w)}</span>
                              <span class="badge badge-neutral">${c(d)}</span>
                              <span class="mono">First seen ${c(H)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `}).join("")}
                ${P({page:f.page,totalPages:f.totalPages,total:f.total,pageSize:10,action:"live-profiles-page",label:"profiles",hideIfSingle:!0})}
              </div>
            `;return`
      ${i.visitorProfilesError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${c(i.visitorProfilesError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAGS (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${G(O.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved, inferred &amp; all order history</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GUEST BUYERS (KEPT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${x>0?"var(--purple)":"var(--text-primary)"};">${G(x)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Multi-target anonymous buyers</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${G(O.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Browse-only cleared after 24h</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${V.map((y)=>`
                    <button
                      type="button"
                      data-profile-filter="${y.key}"
                      class="btn btn-sm btn-pill ${u===y.key?"btn-primary":"btn-secondary"}"
                    >${c(y.label)}</button>
                  `).join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="field-input"
          value="${c(I)}"
          placeholder="Search gamertag, target, or guest ID..."
          style="flex:1;min-width:210px;max-width:340px;"
        />
      </div>

      ${s}
    `}function ai(i){let{state:n}=i,u=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},I=n.liveSubTab==="stats"?"stats":n.liveSubTab==="profiles"?"profiles":"live",O=n.liveRefreshMs??5000,x=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],h=I==="stats"?n.visitorStatsLoading:I==="profiles"?n.visitorProfilesLoading:n.presenceLoading,$=I==="stats"?"First-party unique visitors, WIB daily totals, and returning repeat visitor analytics":I==="profiles"?"Permanent Last Seen for Gamertag players (Self vs Gifted purchases) & 24h recent web guests":`Real-time 60s heartbeats + instant action updates from zwush.store (auto-expires after ${u.ttlSeconds}s)`;return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="${u.totalOnline>0?"live-pulse-dot":""}" style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
              <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Live Storefront &amp; Traffic</h1>
            </div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${c($)}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${I==="live"?`
                      <div class="surface" style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;">
                        ${x.map((V)=>`
                                  <button
                                    type="button"
                                    data-live-refresh="${V.ms}"
                                    class="btn btn-sm btn-pill ${O===V.ms?"btn-primary":"btn-ghost"}"
                                    style="min-height:28px;padding:3px 10px;font-size:11.5px;"
                                  >${V.label}</button>
                                `).join("")}
                      </div>
                    `:""}
            <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary btn-pill" ${h?"disabled":""}>
              ${X.refresh}<span>${h?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="live-subtabs" role="tablist" aria-label="Live traffic sections">
          <button
            type="button"
            role="tab"
            aria-selected="${I==="live"?"true":"false"}"
            data-live-subtab="live"
            class="subtab-pill ${I==="live"?"is-active":""}"
          >Live Now (${G(u.totalOnline)})</button>
          <button
            type="button"
            role="tab"
            aria-selected="${I==="stats"?"true":"false"}"
            data-live-subtab="stats"
            class="subtab-pill ${I==="stats"?"is-active":""}"
          >Traffic &amp; Returning</button>
          <button
            type="button"
            role="tab"
            aria-selected="${I==="profiles"?"true":"false"}"
            data-live-subtab="profiles"
            class="subtab-pill ${I==="profiles"?"is-active":""}"
          >Last Seen</button>
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${I==="stats"?Z2(n):I==="profiles"?Q2(n):v2(n,u)}
        </div>
      </div>
    `}function nu(i,n){let{state:u,render:I}=n,O=null,x=async(f)=>{let s=f.target.closest("[data-page-action]");if(s&&!s.disabled){let w=s.getAttribute("data-page-action"),d=Math.max(1,Number(s.getAttribute("data-page"))||1);if(w==="live-now-page"){u.liveNowPage=d,n.markPanelChange?.("live-now-list"),I();return}if(w==="live-frequent-page"){u.liveFrequentPage=d,n.markPanelChange?.("live-freq-list"),I();return}if(w==="live-profiles-page"){u.visitorProfilePage=d,n.markPanelChange?.("live-profiles-list"),I();return}}let y=f.target.closest("[data-open-profile]");if(y){let w=y.getAttribute("data-open-profile");if(w)K2(w);return}let E=f.target.closest("[data-live-subtab]");if(E){let w=E.getAttribute("data-live-subtab"),d=w==="stats"?"stats":w==="profiles"?"profiles":"live";if(u.liveSubTab!==d){if(u.liveSubTab=d,n.pushHistoryState?.(),I(),d==="stats")await L0(n);else if(d==="profiles")await H0(n);else await T0(n);if(u.authenticated&&u.activeTab==="live")I()}return}let A=f.target.closest("[data-stats-range]");if(A){let w=A.getAttribute("data-stats-range")||"24h";if(u.visitorStatsRange!==w||!u.visitorStats){if(u.visitorStatsRange=w,u.liveFrequentPage=1,I(),await L0(n,w),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-stats-body"),I()}return}let Y=f.target.closest("[data-profile-filter]");if(Y){let w=Y.getAttribute("data-profile-filter")||"all";if(u.visitorProfileFilter!==w){if(u.visitorProfileFilter=w,u.visitorProfilePage=1,I(),await H0(n),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-profiles-list"),I()}return}let W=f.target.closest("[data-live-filter]");if(W){u.liveFilter=W.getAttribute("data-live-filter")||"ALL",u.liveNowPage=1,n.markPanelChange?.("live-now-list"),I();return}let H=f.target.closest("[data-live-refresh]");if(H){u.liveRefreshMs=Number(H.getAttribute("data-live-refresh"))||0,I();return}if(f.target.closest("#btn-live-refresh-now")){if(u.liveSubTab==="stats"){if(await Promise.all([L0(n),T0(n)]),I(),u.visitorStatsError)C(u.visitorStatsError,"error")}else if(u.liveSubTab==="profiles"){if(await Promise.all([H0(n),T0(n)]),I(),u.visitorProfilesError)C(u.visitorProfilesError,"error")}else if(await T0(n),I(),u.presenceError)C(u.presenceError,"error")}},h=(f)=>{if(f.target&&f.target.id==="last-seen-search"){if(u.visitorProfileSearch=f.target.value||"",u.visitorProfilePage=1,O)clearTimeout(O);O=setTimeout(async()=>{if(await H0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="profiles"){I();let s=document.getElementById("last-seen-search");if(s)s.focus(),s.setSelectionRange(s.value.length,s.value.length)}},320)}};i.addEventListener("click",x),i.addEventListener("input",h);let $=null,V=u.liveRefreshMs??5000;if(V>0&&u.liveSubTab==="live")$=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live"||u.liveSubTab!=="live")return;if(await T0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="live")I()},V);return()=>{if(i.removeEventListener("click",x),i.removeEventListener("input",h),O)clearTimeout(O);if($)clearInterval($)}}function iu(i=[]){let n=Array.isArray(i)?i:[],u=n.length;if(u===0)return{total:0,successCount:0,failedOrRefunded:0,successRate:0,refundFailRate:0,giftedCount:0,giftedRate:0,repeatRate:0,topProducts:[],allProducts:[],topBuyers:[],allOrderBuyers:[],avgDailyTokens:0};let I=0,O=0,x=0,h=0,$=0,f=Date.now()-2592000000,s=new Map,y=new Map;for(let z of n){let N=String(z?.status||"").toUpperCase(),k=N==="SUCCESS",T=["FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(N),j=["CANCELLED","EXPIRED","REFUNDED"].includes(N);if(k)I+=1;if(T)x+=1;if(k||T)O+=1;let q=String(z?.gamertag||"").trim(),J=String(z?.buyerGamertag||"").trim(),t=Boolean(J&&q&&J.toLowerCase()!==q.toLowerCase());if(t&&!j)h+=1;let m=new Date(z?.createdAt||0).getTime()||0,x0=Number(z?.totalNominal)||0,R=Number(z?.tokenCost)||0;if(k&&m>=f&&R>0)$+=R;if(!j&&x0>0){let l=String(z?.itemName||"Unknown Item").trim(),B=s.get(l)||{itemName:l,qty:0,revenue:0,lastAt:z?.createdAt||null,orders:[]};if(B.qty+=1,B.revenue+=x0,B.orders.push(z),m>(new Date(B.lastAt||0).getTime()||0))B.lastAt=z?.createdAt||B.lastAt;s.set(l,B)}if(k){let l=(J||q||String(z?.platformUserId||"Guest")).trim(),B=l.toLowerCase(),n0=y.get(B)||{gamertag:l,selfCount:0,giftCount:0,totalSpend:0,lastAt:z?.createdAt||null,recipients:new Set,orders:[]};if(t){if(n0.giftCount+=1,q)n0.recipients.add(q)}else n0.selfCount+=1;if(n0.totalSpend+=x0,n0.orders.push(z),m>(new Date(n0.lastAt||0).getTime()||0))n0.lastAt=z?.createdAt||n0.lastAt;y.set(B,n0)}}let E=Array.from(s.values()).reduce((z,N)=>z+N.revenue,0),A=Array.from(s.values()).sort((z,N)=>N.revenue-z.revenue||N.qty-z.qty).map((z)=>({...z,avgPrice:z.qty>0?Math.round(z.revenue/z.qty):0,share:E>0?Math.max(4,Math.round(z.revenue/E*100)):0,orders:[...z.orders].sort((N,k)=>(new Date(k.createdAt||0).getTime()||0)-(new Date(N.createdAt||0).getTime()||0))})),Y=A.slice(0,5),W=Array.from(y.values()).map((z)=>({...z,recipients:Array.from(z.recipients),orders:[...z.orders].sort((N,k)=>(new Date(k.createdAt||0).getTime()||0)-(new Date(N.createdAt||0).getTime()||0))})).sort((z,N)=>N.totalSpend-z.totalSpend||N.selfCount+N.giftCount-(z.selfCount+z.giftCount)),H=W.filter((z)=>z.selfCount+z.giftCount>=2).length,w=W.slice(0,5),d=n.filter((z)=>!["CANCELLED","EXPIRED","REFUNDED"].includes(String(z?.status||"").toUpperCase())).length;return{total:u,successCount:I,failedOrRefunded:x,successRate:O>0?Math.round(I/O*1000)/10:0,refundFailRate:O>0?Math.round(x/O*1000)/10:0,giftedCount:h,giftedRate:d>0?Math.round(h/d*1000)/10:0,repeatRate:W.length>0?Math.round(H/W.length*1000)/10:0,topProducts:Y,allProducts:A,topBuyers:w,allOrderBuyers:W,avgDailyTokens:$/30}}function L2(i,n,u){let I=i?.windows||{},O={day:{key:"24h",label:"24H Unique",val:Number(i?.todayWibUnique??I["24h"])||0},week:{key:"7d",label:"7D Unique",val:Number(I["7d"])||0},month:{key:"30d",label:"30D Unique",val:Number(I["30d"])||0},year:{key:"1y",label:"1Y Unique",val:Number(I["1y"])||0},all:{key:"all",label:"All-Time Unique",val:Number(I.all)||0}},x=O[n]||O.all,h=x.val,$=h>0&&u>0?Math.min(100,Math.round(u/h*1000)/10):0;return{label:x.label,unique:h,cvr:$,returnRate:Number(i?.returnRatePercent)||0}}function uu(i,n=[]){let u=new Map;for(let O of n){let x=String(O.gamertag||"").trim().toLowerCase();if(!x)continue;u.set(x,{gamertag:O.gamertag,online:!1,selfCount:Number(O.selfCount)||0,giftCount:Number(O.giftCount)||0,totalSpend:Number(O.totalSpend)||0,visits:0,lastAt:O.lastAt||null,recipients:Array.isArray(O.recipients)?O.recipients:[],orders:Array.isArray(O.orders)?O.orders:[]})}let I=(i.visitorProfiles?.profiles||[]).filter((O)=>(O?.isKnown||O?.isPermanent)&&O?.gamertag);for(let O of I){let x=String(O.gamertag||"").trim().toLowerCase();if(!x)continue;let h=u.get(x),$=Number(O.selfOrderCount)||0,V=Number(O.giftOrderCount??O.giftedOrderCount)||0,f=(Number(O.selfSpendIdr??O.selfTotalNominal)||0)+(Number(O.giftSpendIdr??O.giftedTotalNominal)||0),s=Array.isArray(O.giftedRecipients)?O.giftedRecipients:[];if(h){h.online=Boolean(O.isOnline),h.visits=Math.max(h.visits,Number(O.visitCount)||0),h.selfCount=Math.max(h.selfCount,$),h.giftCount=Math.max(h.giftCount,V),h.totalSpend=Math.max(h.totalSpend,f);let y=new Set([...h.recipients,...s]);if(h.recipients=Array.from(y),O.lastSeenAt){let E=new Date(O.lastSeenAt).getTime()||0,A=new Date(h.lastAt||0).getTime()||0;if(E>A)h.lastAt=O.lastSeenAt}}else u.set(x,{gamertag:O.gamertag,online:Boolean(O.isOnline),selfCount:$,giftCount:V,totalSpend:f,visits:Number(O.visitCount)||0,lastAt:O.lastSeenAt||null,recipients:s,orders:[]})}return Array.from(u.values()).sort((O,x)=>x.totalSpend-O.totalSpend||x.selfCount+x.giftCount-(O.selfCount+O.giftCount)||x.visits-O.visits)}function o2(i,n,u){if(u)return"Brazil Era";return{day:"Today",week:"7 Days",month:"30 Days",year:"1 Year",all:"All Time"}[n]||String(i||"All Time").split("(")[0].trim()}function Iu(i,n,{onBackToList:u=null}={}){if(!i)return;let I=1,O=()=>{let h=r(i.orders||[],I,10);return I=h.page,`
          <div id="home-product-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${u?'<button type="button" id="btn-prod-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Products</button>':""}
                  <span class="badge badge-accent mono">${i.share}% share</span>
                </div>
                <h3 style="margin:6px 0 0;font-size:17px;font-weight:900;word-break:break-word;">${c(i.itemName)}</h3>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Units Sold</div>
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${G(i.qty)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Revenue</div>
                <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${_(i.revenue)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Avg Price</div>
                <div class="mono" style="font-size:15px;font-weight:900;margin-top:2px;">${_(i.avgPrice)}</div>
              </div>
            </div>

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Orders (${G(h.total)})</div>
              ${h.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No matching order rows loaded.</div>':h.items.map(($)=>`
                                  <button type="button" data-jump-order="${c($.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono" style="font-size:12.5px;">${c($.gamertag||"-")}</strong>
                                        ${h0($.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${c($.id)} &middot; ${c(F($.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${_($.totalNominal)}</strong>
                                  </button>
                                `).join("")}
              ${P({page:h.page,totalPages:h.totalPages,total:h.total,pageSize:10,action:"prod-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},x=(h,{animateList:$=!1}={})=>{if(h.innerHTML=O(),$)h.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");h.querySelector("#btn-prod-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),h.querySelectorAll("[data-jump-order]").forEach((V)=>{V.addEventListener("click",()=>{let f=V.getAttribute("data-jump-order");v({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:f})})}),h.querySelectorAll("[data-page-action='prod-detail-page']").forEach((V)=>{V.addEventListener("click",()=>{if(V.disabled)return;I=Math.max(1,Number(V.getAttribute("data-page"))||1),x(h,{animateList:!0})})})};p(O(),x,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function mn(i,n,{skipHistory:u=!1}={}){let I="",O="revenue",x=1,h=()=>{let V=I.trim().toLowerCase(),f=(i||[]).filter((y)=>!V||String(y.itemName||"").toLowerCase().includes(V)).sort((y,E)=>O==="qty"?E.qty-y.qty||E.revenue-y.revenue:E.revenue-y.revenue||E.qty-y.qty),s=r(f,x,10);return x=s.page,`
          <div id="home-all-products" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Selling Products</h3>
                <div style="font-size:12px;color:var(--text-muted);">${G(i.length)} unique items &middot; Tap any item for order breakdown</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-products-search"
                type="search"
                class="field-input"
                value="${c(I)}"
                placeholder="Search item name..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-prod-sort="revenue" class="btn btn-sm btn-pill ${O==="revenue"?"btn-primary":"btn-secondary"}">Revenue</button>
                <button type="button" data-prod-sort="qty" class="btn btn-sm btn-pill ${O==="qty"?"btn-primary":"btn-secondary"}">Units</button>
              </div>
            </div>

            ${s.total===0?`<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No products match "${c(I)}".</div>`:`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${s.items.map((y,E)=>`
                                   <button type="button" data-pick-product="${c(y.itemName)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;">
                                       <div class="truncate" style="min-width:0;font-size:13px;">
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;">#${s.startIdx+E+1}</span>
                                         <strong style="margin-left:4px;">${c(y.itemName)}</strong>
                                       </div>
                                       <span class="mono" style="font-weight:800;font-size:13px;color:var(--accent-text);flex-shrink:0;">${_(y.revenue)}</span>
                                     </div>
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:11.5px;color:var(--text-muted);">
                                       <span class="mono">${G(y.qty)} sold &middot; Avg ${_(y.avgPrice)}</span>
                                       <span class="mono">${y.share}% share &rarr;</span>
                                     </div>
                                     <div style="width:100%;height:5px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${y.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${P({page:s.page,totalPages:s.totalPages,total:s.total,pageSize:10,action:"all-products-page",label:"products",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},$=(V,f=!1,s=null,y=!1)=>{if(V.innerHTML=h(),y&&!f)V.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let E=V.querySelector("#modal-products-search");if(f&&E){if(E.focus(),s!==null)E.setSelectionRange(s,s)}E?.addEventListener("input",(A)=>{I=A.target.value||"",x=1,$(V,!0,A.target.selectionStart,!1)}),V.querySelectorAll("[data-prod-sort]").forEach((A)=>{A.addEventListener("click",()=>{O=A.getAttribute("data-prod-sort")||"revenue",x=1,$(V,!1,null,!0)})}),V.querySelectorAll("[data-pick-product]").forEach((A)=>{A.addEventListener("click",()=>{let Y=A.getAttribute("data-pick-product"),W=(i||[]).find((H)=>H.itemName===Y);if(W)Iu(W,n,{onBackToList:(H)=>mn(i,n,H)})})}),V.querySelectorAll("[data-page-action='all-products-page']").forEach((A)=>{A.addEventListener("click",()=>{if(A.disabled)return;x=Math.max(1,Number(A.getAttribute("data-page"))||1),$(V,!1,null,!0)})})};p(h(),$,{skipHistory:u})}function Ou(i,n,{onBackToList:u=null}={}){if(!i)return;let I=1,O=(Number(i.selfCount)||0)+(Number(i.giftCount)||0),x=i.orders&&i.orders.length>0?i.orders:(n.state.orders||[]).filter((V)=>{let f=String(i.gamertag||"").toLowerCase();return String(V?.buyerGamertag||"").toLowerCase()===f||String(V?.gamertag||"").toLowerCase()===f}),h=()=>{let V=r(x,I,10);return I=V.page,`
          <div id="home-buyer-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${u?'<button type="button" id="btn-buyer-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Buyers</button>':""}
                  ${i.online?'<span class="badge badge-success">ONLINE NOW</span>':""}
                  ${i.visits>0?`<span class="badge badge-neutral mono">${G(i.visits)} visits</span>`:""}
                </div>
                <h3 class="mono" style="margin:6px 0 0;font-size:18px;font-weight:900;word-break:break-word;">${c(i.gamertag)}</h3>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                  Last activity: ${c(k0(i.lastAt))}${i.lastAt?` (${c(F(i.lastAt))})`:""}
                </div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Total Spend</div>
                <div class="mono" style="font-size:14.5px;font-weight:900;color:var(--accent-text);margin-top:2px;">${_(i.totalSpend)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Self Orders</div>
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${G(i.selfCount)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Gifted Others</div>
                <div class="mono" style="font-size:16px;font-weight:900;color:var(--purple);margin-top:2px;">${G(i.giftCount)}x</div>
              </div>
            </div>

            ${i.recipients&&i.recipients.length>0?`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                         <span style="color:var(--text-muted);font-weight:700;">Gifted to:</span>
                         ${i.recipients.map((f)=>`<span class="badge badge-purple mono">${c(f)}</span>`).join("")}
                       </div>`:""}

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Order History (${G(Math.max(O,V.total))})</div>
              ${V.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No loaded order rows for this buyer yet.</div>':V.items.map((f)=>{let s=Boolean(f.buyerGamertag&&f.gamertag&&String(f.buyerGamertag).toLowerCase()!==String(f.gamertag).toLowerCase());return`
                                  <button type="button" data-jump-order="${c(f.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="truncate" style="font-size:13px;">${c(f.itemName)}</strong>
                                        ${s?`<span class="badge badge-purple">GIFT &rarr; ${c(f.gamertag)}</span>`:""}
                                        ${h0(f.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${c(f.id)} &middot; ${c(F(f.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${_(f.totalNominal)}</strong>
                                  </button>
                                `}).join("")}
              ${P({page:V.page,totalPages:V.totalPages,total:V.total,pageSize:10,action:"buyer-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},$=(V,{animateList:f=!1}={})=>{if(V.innerHTML=h(),f)V.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");V.querySelector("#btn-buyer-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),V.querySelectorAll("[data-jump-order]").forEach((s)=>{s.addEventListener("click",()=>{let y=s.getAttribute("data-jump-order");v({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:y})})}),V.querySelectorAll("[data-page-action='buyer-detail-page']").forEach((s)=>{s.addEventListener("click",()=>{if(s.disabled)return;I=Math.max(1,Number(s.getAttribute("data-page"))||1),$(V,{animateList:!0})})})};p(h(),$,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function Rn(i,n,{skipHistory:u=!1}={}){let I="",O="ALL",x="spend",h=1,$=()=>{let f=I.trim().toLowerCase(),s=(i||[]).filter((E)=>{if(O==="REPEAT"&&E.selfCount+E.giftCount<2)return!1;if(O==="GIFTED"&&E.giftCount<=0)return!1;if(f&&!String(E.gamertag||"").toLowerCase().includes(f))return!1;return!0}).sort((E,A)=>x==="orders"?A.selfCount+A.giftCount-(E.selfCount+E.giftCount)||A.totalSpend-E.totalSpend:A.totalSpend-E.totalSpend||A.selfCount+A.giftCount-(E.selfCount+E.giftCount)),y=r(s,h,10);return h=y.page,`
          <div id="home-all-buyers" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Buyers &amp; LTV Directory</h3>
                <div style="font-size:12px;color:var(--text-muted);">${G(i.length)} total buyers &middot; Tap any buyer to view full history</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-buyers-search"
                type="search"
                class="field-input"
                value="${c(I)}"
                placeholder="Search buyer gamertag..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-buyer-sort="spend" class="btn btn-sm btn-pill ${x==="spend"?"btn-primary":"btn-secondary"}">Spend</button>
                <button type="button" data-buyer-sort="orders" class="btn btn-sm btn-pill ${x==="orders"?"btn-primary":"btn-secondary"}">Orders</button>
              </div>
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" data-buyer-filter="ALL" class="btn btn-sm btn-pill ${O==="ALL"?"btn-primary":"btn-secondary"}">All (${G(i.length)})</button>
              <button type="button" data-buyer-filter="REPEAT" class="btn btn-sm btn-pill ${O==="REPEAT"?"btn-primary":"btn-secondary"}">Repeat 2+ (${G(i.filter((E)=>E.selfCount+E.giftCount>=2).length)})</button>
              <button type="button" data-buyer-filter="GIFTED" class="btn btn-sm btn-pill ${O==="GIFTED"?"btn-primary":"btn-secondary"}">Gifted Others (${G(i.filter((E)=>E.giftCount>0).length)})</button>
            </div>

            ${y.total===0?'<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No buyers match this filter.</div>':`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${y.items.map((E,A)=>`
                                   <button type="button" data-pick-buyer="${c(E.gamertag)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <span class="mono" style="font-size:11px;color:var(--text-muted);">#${y.startIdx+A+1}</span>
                                         ${E.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${c(E.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${G(E.selfCount)}x &middot; Gifted ${G(E.giftCount)}x${E.visits>0?` &middot; ${G(E.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13px;color:var(--accent-text);">${_(E.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${c(k0(E.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${P({page:y.page,totalPages:y.totalPages,total:y.total,pageSize:10,action:"all-buyers-page",label:"buyers",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},V=(f,s=!1,y=null,E=!1)=>{if(f.innerHTML=$(),E&&!s)f.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let A=f.querySelector("#modal-buyers-search");if(s&&A){if(A.focus(),y!==null)A.setSelectionRange(y,y)}A?.addEventListener("input",(Y)=>{I=Y.target.value||"",h=1,V(f,!0,Y.target.selectionStart,!1)}),f.querySelectorAll("[data-buyer-filter]").forEach((Y)=>{Y.addEventListener("click",()=>{O=Y.getAttribute("data-buyer-filter")||"ALL",h=1,V(f,!1,null,!0)})}),f.querySelectorAll("[data-buyer-sort]").forEach((Y)=>{Y.addEventListener("click",()=>{x=Y.getAttribute("data-buyer-sort")||"spend",h=1,V(f,!1,null,!0)})}),f.querySelectorAll("[data-pick-buyer]").forEach((Y)=>{Y.addEventListener("click",()=>{let W=Y.getAttribute("data-pick-buyer"),H=(i||[]).find((w)=>w.gamertag===W);if(H)Ou(H,n,{onBackToList:(w)=>Rn(i,n,w)})})}),f.querySelectorAll("[data-page-action='all-buyers-page']").forEach((Y)=>{Y.addEventListener("click",()=>{if(Y.disabled)return;h=Math.max(1,Number(Y.getAttribute("data-page"))||1),V(f,!1,null,!0)})})};p($(),V,{skipHistory:u})}function hu(i){let{state:n}=i,u=g0(n),I=u?.performance||{label:"All Time",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0},O=a0(n.orders||[]),x=Number(u?.channels?.QRIS)||0,h=v0(u,n.accounts,n.ledgerEntries),$=iu(n.orders||[]),V=Number(n.presence?.totalOnline)||0,f=(Number(n.presence?.byStage?.checkout)||0)+(Number(n.presence?.byStage?.qris)||0),s=L2(n.visitorStats,n.financeRange||"all",Number(I.salesCount)||0),y=$.avgDailyTokens>0&&h.totalTokens>0?Math.round(h.totalTokens/$.avgDailyTokens):null,E=h.totalCostumeTokens>0?` + ${G(h.totalCostumeTokens)} cos`:"",A=h.totalAllTokens<=0?"0 tok":y!==null?`~${y}d runway (${G(h.totalTokens)} tok${E})`:`${G(h.totalTokens)} tok${E} ready`,Y=[...n.orders||[]].sort((N,k)=>(new Date(k.createdAt||0).getTime()||0)-(new Date(N.createdAt||0).getTime()||0)).slice(0,5),W=uu(n,$.allOrderBuyers),H=W.slice(0,5),w=(u?.categories||[]).filter((N)=>N.code==="HIVE"||N.code==="COIN"),d=n.hiveEventSale||null,z=o2(I.label,n.financeRange||"all",Boolean(n.brazilEraOnly));return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Executive Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Business Overview</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${c(I.label)} &middot; ${n.maintenance?.active?"Maintenance Mode":"Storefront Live"} &middot;
              <span class="mono" style="color:var(--accent-text);font-weight:700;">${G(V)} online</span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
              ${X.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${X.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <!-- Operational Alerts Strip -->
        <div class="no-scrollbar" data-scroll-preserve="home-alerts" style="display:flex;align-items:center;gap:8px;overflow-x:auto;padding-bottom:2px;">
          ${O>0?`<button type="button" data-nav="orders" data-nav-order-filter="NEEDS_ACTION" class="badge badge-warning" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--warning);flex-shrink:0;"></span>
                       <span>${G(O)} Order(s) Need Action</span>
                     </button>`:`<button type="button" data-nav="orders" class="badge badge-success" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>
                       <span>All Orders Clear</span>
                     </button>`}
          ${x>0?`<button type="button" data-open-balance-sync="transfer" class="badge badge-accent mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       GoPay QRIS ${_(x)} ready to settle
                     </button>`:`<button type="button" data-nav="finance" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Treasury: ${_(u?.bankBalance||0)}
                     </button>`}
          <button type="button" data-nav-finance-subtab="wallets" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            Stock: ${c(A)}
          </button>
          <button type="button" data-nav="live" class="badge badge-info" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            <span class="${V>0?"live-pulse-dot":""}" style="width:7px;height:7px;border-radius:99px;background:var(--info);flex-shrink:0;"></span>
            <span>${G(V)} Live${f>0?` · ${f} Checkout`:""}</span>
          </button>
          ${d?.enabled?`<button type="button" data-nav-store-subtab="promos" class="badge badge-purple" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Event: ${c(d.eventName||"Hive Sale")} (-${Number(d.discountPercent)||0}%)
                     </button>`:""}
        </div>

        <!-- Core Business KPI Strip -->
        <div class="grid-4">
          <div class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Gross Revenue</span>
              <span class="badge badge-muted" style="font-size:10.5px;">${c(z)}</span>
            </div>
            <div class="mono kpi-val">${_(I.grossRevenue)}</div>
            <div class="mono kpi-sub">AOV <strong style="color:var(--text-secondary);">${_(I.aov)}</strong></div>
          </div>

          <button type="button" data-nav="finance" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Net Profit</span>
              <span class="badge ${I.netProfit>=0?"badge-success":"badge-danger"} mono" style="font-size:10.5px;">${I.marginPercent}%</span>
            </div>
            <div class="mono kpi-val" style="color:${I.netProfit>=0?"var(--success)":"var(--danger)"};">${_(I.netProfit)}</div>
            <div class="mono kpi-sub">COGS ${_(I.capitalCost)}</div>
          </button>

          <button type="button" data-nav="orders" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Completed Sales</span>
              <span class="badge badge-info mono" style="font-size:10.5px;">${$.successRate}% ok</span>
            </div>
            <div class="mono kpi-val">${G(I.salesCount)}</div>
            <div class="mono kpi-sub">Repeat ${$.repeatRate}% &middot; Gifted ${$.giftedRate}%</div>
          </button>

          <button type="button" data-nav="live" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${c(s.label)}</span>
              <span class="badge badge-purple mono" style="font-size:10.5px;">${s.cvr}% CVR</span>
            </div>
            <div class="mono kpi-val">${G(s.unique)}</div>
            <div class="mono kpi-sub">${s.returnRate}% returning &middot; ${G(V)} live</div>
          </button>
        </div>

        <!-- Business Intelligence Row: Sales Performance + Top Products & Mix -->
        <div class="grid-split">
          <div style="display:flex;flex-direction:column;gap:14px;min-width:0;">
            ${Qi(i)}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Selling Products</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap any item or view all (${G($.allProducts.length)})</div>
              </div>
              <button type="button" id="btn-home-all-products" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${G($.allProducts.length)}) &rarr;</button>
            </div>

            ${$.topProducts.length===0?'<div class="recessed" style="padding:16px;font-size:12.5px;color:var(--text-muted);text-align:center;">No completed orders yet to rank products.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${$.topProducts.map((N)=>`
                                   <button type="button" data-home-product="${c(N.itemName)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:12.5px;">
                                       <div class="truncate" style="min-width:0;">
                                         <strong>${c(N.itemName)}</strong>
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;"> &middot; ${G(N.qty)}x</span>
                                       </div>
                                       <span class="mono" style="font-weight:800;flex-shrink:0;">${_(N.revenue)}</span>
                                     </div>
                                     <div style="width:100%;height:6px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${N.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}

            ${w.length>0?`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--border);">
                         ${w.map((N)=>`
                                   <div class="recessed" style="padding:10px 12px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11.5px;color:var(--text-muted);">
                                       <span class="truncate">${c(N.label)}</span>
                                       <strong class="mono">${N.revenueSharePercent}%</strong>
                                     </div>
                                     <div class="mono" style="font-size:14px;font-weight:800;margin-top:3px;">${_(N.grossRevenue)}</div>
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
                  Fulfillment <strong class="mono" style="color:var(--success);">${$.successRate}%</strong> &middot;
                  Refund/Fail <strong class="mono" style="color:var(--danger);">${$.refundFailRate}%</strong>
                </div>
              </div>
              <button type="button" data-nav="orders" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">Open Queue &rarr;</button>
            </div>

            ${Y.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No orders loaded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${Y.map((N)=>{let k=Boolean(N.buyerGamertag&&N.gamertag&&String(N.buyerGamertag).toLowerCase()!==String(N.gamertag).toLowerCase());return`
                                   <button type="button" data-nav-order-id="${c(N.id)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <strong class="truncate" style="font-size:13.5px;">${c(N.itemName)}</strong>
                                         ${k?'<span class="badge badge-purple" style="font-size:10px;padding:1px 7px;">GIFT</span>':""}
                                       </div>
                                       <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         ${c(N.gamertag)} &middot; ${c(N.id)} &middot; ${c(k0(N.createdAt))}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                                       <strong class="mono" style="font-size:13.5px;">${_(N.totalNominal)}</strong>
                                       ${h0(N.status)}
                                     </div>
                                   </button>
                                 `}).join("")}
                       </div>`}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Repeat Buyers</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap a buyer or view all (${G(W.length)})</div>
              </div>
              <button type="button" id="btn-home-all-buyers" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${G(W.length)}) &rarr;</button>
            </div>

            ${H.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No buyer profiles recorded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${H.map((N)=>`
                                   <button type="button" data-home-buyer="${c(N.gamertag)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;">
                                         ${N.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${c(N.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${G(N.selfCount)}x &middot; Gifted ${G(N.giftCount)}x${N.visits>0?` &middot; ${G(N.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13.5px;color:var(--accent-text);">${_(N.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${c(k0(N.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}
          </div>
        </div>
      </div>
    `}function xu(i,n){let u=i.querySelector("#home-view-root");if(!u)return()=>{};Dn(u,n);let I=()=>{let O=iu(n.state.orders||[]),x=uu(n.state,O.allOrderBuyers);return{orderStats:O,allBuyers:x}};return u.querySelector("#btn-home-all-products")?.addEventListener("click",()=>{let{orderStats:O}=I();mn(O.allProducts,n)}),u.querySelectorAll("[data-home-product]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-home-product"),{orderStats:h}=I(),$=h.allProducts.find((V)=>V.itemName===x);if($)Iu($,n,{onBackToList:()=>mn(h.allProducts,n)})})}),u.querySelector("#btn-home-all-buyers")?.addEventListener("click",()=>{let{allBuyers:O}=I();Rn(O,n)}),u.querySelectorAll("[data-home-buyer]").forEach((O)=>{O.addEventListener("click",()=>{let x=O.getAttribute("data-home-buyer"),{allBuyers:h}=I(),$=h.find((V)=>V.gamertag===x);if($)Ou($,n,{onBackToList:()=>Rn(h,n)})})}),u.querySelectorAll("[data-open-quicklog]").forEach((O)=>{O.addEventListener("click",()=>{_0(n,O.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((O)=>{O.addEventListener("click",()=>{r0(n,O.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.allSettled([D0(n),T0(n),L0(n),H0(n)]),C("Business overview synced","success")}catch(O){C(O?.message||"Failed syncing business overview","error")}finally{n.state.financeLoading=!1,n.render()}}),()=>{}}var cu=5242880,F2=new Set(["image/jpeg","image/png","image/webp"]),ln="https://zwush.store",fu=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],p2=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function Nu(i){return String(i||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function nn(i={},n=ln){let u=String(n||ln).trim().replace(/\/+$/,"")||ln,I=String(i?.targetMode||"ITEM").toUpperCase(),O=new URLSearchParams;if(I==="ITEM"){let $=String(i?.itemName||"").trim();if($)O.set("item",$)}else if(I==="BANNER"){let $=String(i?.bannerId||"1").trim()||"1";O.set("banner",$)}else if(I==="CATEGORY"){let $=String(i?.category||"").trim(),V=String(i?.searchQuery||"").trim(),f=String(i?.sort||"").trim();if($&&$!=="all")O.set("category",$);if(V)O.set("q",V);if(f)O.set("sort",f)}let x=Nu(i?.voucherCode);if(x)O.set("voucher",x);if(i?.openCheckout&&I==="ITEM")O.set("checkout","1");let h=O.toString();return h?`${u}/?${h}`:`${u}/`}function Au(i={}){let n=Array.isArray(i.catalogItems)?i.catalogItems:[],u=Array.isArray(i.banners)?i.banners:[],I=u.find((O)=>O?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:I?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function N0(i){let n=Au(i);if(!i.linkGen||typeof i.linkGen!=="object")i.linkGen=n;let u=i.linkGen;if(!u.itemName&&!u._itemEdited&&n.itemName)u.itemName=n.itemName;if(!u.bannerId&&n.bannerId)u.bannerId=n.bannerId;return u}async function su(i,n="Copied to clipboard"){try{await navigator.clipboard.writeText(i),C(n,"success")}catch{C("Copy failed; select URL manually","warning")}}function M2(i){let n="=".repeat((4-i.length%4)%4),u=(i+n).replace(/-/g,"+").replace(/_/g,"/"),I=window.atob(u),O=new Uint8Array(I.length);for(let x=0;x<I.length;++x)O[x]=I.charCodeAt(x);return O}function $u(i){if(!i)return"";let n=new Uint8Array(i),u="";for(let I=0;I<n.byteLength;I++)u+=String.fromCharCode(n[I]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function S2(i){return new Promise((n,u)=>{let I=new FileReader;I.onload=()=>{let O=String(I.result||""),x=O.indexOf(","),h=x>=0?O.slice(x+1):O;n({imageBase64:h,imageMimetype:i.type,previewUrl:O})},I.onerror=()=>u(new Error("Failed reading image file")),I.readAsDataURL(i)})}async function tn(i,n={}){if(!i)throw new Error("No file selected");if(!F2.has(i.type))throw new Error("Image must be JPEG, PNG, or WebP");if(i.size>cu)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(n.maxDimension)||1280),I=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let O="";try{O=URL.createObjectURL(i);let x=await new Promise((V,f)=>{let s=new Image;s.onload=()=>V(s),s.onerror=()=>f(new Error("Image decode failed")),s.src=O}),h=x.naturalWidth||x.width||0,$=x.naturalHeight||x.height||0;if(h>0&&$>0){let V=Math.min(1,u/Math.max(h,$)),f=Math.max(1,Math.round(h*V)),s=Math.max(1,Math.round($*V)),y=V<1,E=document.createElement("canvas");E.width=f,E.height=s;let A=E.getContext("2d");if(A){A.imageSmoothingEnabled=!0,A.imageSmoothingQuality="high",A.drawImage(x,0,0,f,s);let Y=E.toDataURL("image/webp",I);if(Y.startsWith("data:image/webp;base64,")){let W=Y.slice(23),H=Math.floor(W.length*3/4);if((y||H<i.size*0.95)&&H<=cu)return{imageBase64:W,imageMimetype:"image/webp",previewUrl:Y}}}}}catch{}finally{if(O)URL.revokeObjectURL(O)}}return S2(i)}function D2(){if(typeof navigator==="undefined")return"Admin Browser";let i=navigator.userAgent||"";if(/Android/i.test(i))return"Android PWA";if(/iPhone|iPad/i.test(i))return"iOS Device";if(/Linux/i.test(i))return"Linux Desktop";if(/Windows/i.test(i))return"Windows Desktop";if(/Mac/i.test(i))return"Mac Desktop";return"Admin Browser"}async function P2(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let i=await navigator.serviceWorker.getRegistration();if(!i)return null;let n=await i.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function o(i){let[n,u,I,O,x,h,$,V,f,s,y,E,A]=await Promise.allSettled([Q("/api/accounts?includeArchived=true"),Q("/api/admin/maintenance"),Q("/api/vouchers/status"),Q("/api/vouchers"),Q("/api/banners/admin"),Q("/api/catalog"),Q("/api/admin/push/vapid-public-key"),Q("/api/admin/push/subscriptions"),P2(),Q("/api/admin/theme"),Q("/api/admin/catalog/minecoins"),Q("/api/admin/catalog/hive"),Q("/api/admin/hive-sale")]),{state:Y}=i;if(n.status==="fulfilled")Y.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],Y.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(u.status==="fulfilled")Y.maintenance=u.value.maintenance||{active:!1,reason:null};if(I.status==="fulfilled")Y.globalDiscount=Number(I.value.discountPercent)||0;if(O.status==="fulfilled")Y.vouchers=Array.isArray(O.value.vouchers)?O.value.vouchers:[];if(x.status==="fulfilled")Y.banners=Array.isArray(x.value.banners)?x.value.banners:[];if(h.status==="fulfilled")Y.catalogItems=Array.isArray(h.value.items)?h.value.items:[];if($.status==="fulfilled")Y.vapid={publicKey:$.value.publicKey||"",configured:Boolean($.value.configured)};if(V.status==="fulfilled")Y.pushSubscriptions=Array.isArray(V.value.subscriptions)?V.value.subscriptions:[];if(f.status==="fulfilled")Y.localPushEndpoint=f.value;if(s.status==="fulfilled")Y.storefrontTheme=s.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(y.status==="fulfilled")Y.minecoinProducts=Array.isArray(y.value.products)?y.value.products:[],Y.minecoinsError=null;else Y.minecoinsError=y.reason?.message||"Failed loading Minecoins catalog";if(E.status==="fulfilled")Y.adminHiveItems=Array.isArray(E.value.items)?E.value.items:[],Y.adminHiveSummary=E.value.summary||null,Y.adminHiveError=null;else Y.adminHiveError=E.reason?.message||"Failed loading Hive catalog";if(A.status==="fulfilled"&&A.value?.hiveSale&&!Y.hiveEventSaleDirty)Y.hiveEventSale=A.value.hiveSale}function B2(i){let n=Boolean(i.showArchivedAccounts),u=i.accounts.filter(($)=>n?!0:$.status!=="RETIRED"&&$.status!=="BANNED"),I=r(u,i.accountsPage||1,10);i.accountsPage=I.page;let O=i.accountsSummary?.totalTokens??0,x=i.accountsSummary?.totalCostumeTokens??(i.accounts||[]).filter(($)=>$.status!=="RETIRED"&&$.status!=="BANNED").reduce(($,V)=>$+(Number(V.costumeTokens)||0),0),h=i.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${G(O)} tok</strong>
              ${x>0?`&middot; <strong class="mono" style="color:var(--accent-text);">${G(x)} costume tok</strong>`:""}
              &middot; ${h} archived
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
          ${M({id:"switch-show-archived",checked:n,label:"Show Archived Accounts"})}
        </div>

        ${I.total===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div data-anim-panel="accounts-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${I.items.map(($)=>{let V=$.status==="RETIRED"||$.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${V?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${c($.gamertag)}</strong>
                                      ${h0($.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${c(k0($.lastSyncedAt))}
                                    </div>
                                    ${$.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${c($.statusNote)}</div>`:""}
                                  </div>
                                  <div style="text-align:right;flex-shrink:0;">
                                    <strong class="mono" style="font-size:16px;color:var(--accent-text);">${G($.tokenBalance)} tok</strong>
                                    ${$.costumeTokens>0?`<div class="mono" style="font-size:12px;font-weight:700;color:var(--accent-text);margin-top:2px;">+${G($.costumeTokens)} costume tok</div>`:""}
                                  </div>
                                </div>
                                ${!V?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${c($.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${c($.id)}" class="btn btn-sm btn-secondary">${$.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${c($.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${c($.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${c(F($.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                     </div>
                     ${P({page:I.page,totalPages:I.totalPages,total:I.total,pageSize:10,action:"accounts-page",label:"accounts",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function m2(i){let n=i.maintenance||{active:!1,reason:null},I=[0,5,10,15,20,25,30].map((O)=>({value:String(O),label:`${O}%`}));return`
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
            ${M({id:"switch-maintenance",checked:Boolean(n.active),label:"Maintenance Mode"})}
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
          ${n.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${c(F(n.nextScheduledSyncAt))} (${c(n.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(i.globalDiscount)||0}%</strong>
          </div>
          ${b({options:I,value:String(i.globalDiscount||0),action:"set-discount"})}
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
    `}function R2(i){let n=r(i.vouchers||[],i.vouchersPage||1,10);return i.vouchersPage=n.page,`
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
                    ${n.items.map((u)=>{let I=u.discountType==="PERCENT"?`${u.discountValue}%`:_(u.discountValue),O=u.maxUses?`${u.usedCount}/${u.maxUses}`:`${u.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${c(u.code)}</strong>
                                      <span class="badge badge-accent mono">${c(I)}</span>
                                      <span class="badge ${u.active?"badge-success":"badge-muted"}">${u.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${c(O)}
                                      ${u.expiresAt?` &middot; Expires ${c(F(u.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${M({checked:Boolean(u.active),label:`Toggle voucher ${u.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${c(u.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${c(nn({targetMode:"VOUCHER_ONLY",voucherCode:u.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${c(u.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${c(u.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                     </div>
                     ${P({page:n.page,totalPages:n.totalPages,total:n.total,pageSize:10,action:"vouchers-page",label:"vouchers",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function l2(i){return`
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
                                  ${M({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${c(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${c(nn({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${c(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${c(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function b2(i){let n=N0(i),u=fu.some((w)=>w.value===n.targetMode)?n.targetMode:"ITEM",I=Array.isArray(i.catalogItems)?i.catalogItems:[],O=Array.isArray(i.banners)?i.banners:[],x=Array.isArray(i.vouchers)?i.vouchers:[],h=String(n.itemSearch||"").trim().toLowerCase(),$=h?I.filter((w)=>String(w?.name||"").toLowerCase().includes(h)):I,V=$.length>0?$.slice(0,60).map((w)=>({value:w.name,label:`${w.name} (${w.tokenCost} tok)`})):[{value:"",label:I.length===0?"Catalog not loaded yet":"No matching catalog items"}],f=[{value:"1",label:"First Active Banner (1)"},...O.map((w)=>({value:w.id,label:`#${w.sortOrder} · ${w.title}${w.enabled?"":" (DISABLED)"}`}))],s=new Set;for(let w of I){let d=String(w?.categoryId||w?.category||"").trim().toLowerCase();if(d)s.add(d)}let y=[{value:"",label:"All Categories"},...Array.from(s).sort().map((w)=>({value:w,label:w.charAt(0).toUpperCase()+w.slice(1)}))],E=[...x].sort((w,d)=>Number(Boolean(d?.active))-Number(Boolean(w?.active))),A=[{value:"",label:"No voucher"},...E.map((w)=>{let d=w.discountType==="PERCENT"?`${w.discountValue}%`:_(w.discountValue);return{value:w.code,label:`${w.code} (${d})${w.active?"":" · INACTIVE"}`}})],Y=Nu(n.voucherCode);if(Y&&!A.some((w)=>w.value===Y))A.push({value:Y,label:`${Y} (Custom)`});let W=nn(n),H="";if(u==="ITEM")H=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${c(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${K({id:"lg-item-select",options:V,value:n.itemName||V[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${c(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")H=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${K({id:"lg-banner-select",options:f,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")H=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${K({id:"lg-category-select",options:y,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${c(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${K({id:"lg-sort-select",options:p2,value:n.sort||"",action:"lg-set-sort"})}
            </div>
          </div>
        `;else H=`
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
          ${b({options:fu,value:u,action:"lg-mode"})}
        </div>

        ${H}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${K({id:"lg-voucher-select",options:A,value:Y,action:"lg-set-voucher"})}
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
                     ${M({id:"lg-switch-checkout",checked:Boolean(n.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${c(W)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${c(W)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function r2(i){let n=X0(),u=i.vapid||{configured:!1,publicKey:""},I=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,O=Boolean(i.localPushEndpoint);return`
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
            ${M({id:"switch-store-theme",checked:n==="light",label:"Light Theme"})}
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
                ${!u.configured?"Server VAPID keys not configured":!I?"Browser PushManager unavailable":O?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${M({id:"switch-push-device",checked:O,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!I||Boolean(i.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${i.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':i.pushSubscriptions.map((x)=>{let h=i.localPushEndpoint&&x.endpoint===i.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${c(x.deviceLabel)}</strong>
                                      ${h?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${c(x.lastUsedAt?k0(x.lastUsedAt):k0(x.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${c(x.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var t2=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function Eu(i){let n=String(i||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function e2(i){let n=i.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(n.event||"default").toLowerCase(),I=n.fxEnabled!==!1;return`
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
          ${t2.map((O)=>{let x=u===O.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${c(O.value)}"
                  class="theme-option-card ${x?"is-selected":""}"
                  aria-pressed="${x?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${O.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${O.icon} ${c(O.label)}</strong>
                    ${x?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${c(O.desc)}</div>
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
          ${M({id:"switch-sf-theme-fx",checked:I,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function a2(i){let n=Array.isArray(i.minecoinProducts)?i.minecoinProducts:[],u=n.filter((I)=>I.active&&I.availabilityStatus==="AVAILABLE").length;return`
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
                    ${n.map((I)=>{let O=I.originalPrice>I.rupiahPrice&&I.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${I.resolvedImageUrl?`<img src="${c(I.resolvedImageUrl)}" alt="${c(I.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${c(I.name)}</strong>
                                        ${I.badge?`<span class="badge badge-accent">${c(I.badge)}</span>`:""}
                                        ${Eu(I.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${I.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${G(I.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${_(I.rupiahPrice)}</strong>
                                        ${O?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${_(I.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${M({checked:Boolean(I.active&&I.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${I.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${c(I.id)}"`})}
                                    <button type="button" data-mc-edit="${c(I.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${c(I.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function nI(i){let n=Array.isArray(i.adminHiveItems)?i.adminHiveItems:[],u=i.adminHiveSummary||{total:n.length,active:n.filter((s)=>s.active&&s.availabilityStatus==="AVAILABLE").length,expired:n.filter((s)=>s.availabilityStatus==="EXPIRED").length,soldOut:n.filter((s)=>s.availabilityStatus==="SOLD_OUT").length,hidden:n.filter((s)=>s.availabilityStatus==="HIDDEN").length,customized:n.filter((s)=>s.hasCustomImage||s.customName||s.customCategory||s.customNote).length},I=i.hiveCatalogFilter||"ALL",O=String(i.hiveCatalogSearch||"").trim().toLowerCase(),x=Number(i.hiveCatalogLimit)||24,h=n.filter((s)=>{if(I==="AVAILABLE"&&!(s.active&&s.availabilityStatus==="AVAILABLE"))return!1;if(I==="EXPIRED"&&s.availabilityStatus!=="EXPIRED")return!1;if(I==="SOLD_OUT"&&s.availabilityStatus!=="SOLD_OUT")return!1;if(I==="HIDDEN"&&s.availabilityStatus!=="HIDDEN")return!1;if(I==="CUSTOMIZED"&&!(s.hasCustomImage||s.customName||s.customCategory||s.customNote))return!1;if(O){if(!`${s.name} ${s.displayName||""} ${s.category} ${s.effectiveCategory||""} ${s.customNote||""}`.toLowerCase().includes(O))return!1}return!0}),$=r(h,i.hiveCatalogPage||1,10);i.hiveCatalogPage=$.page;let V=$.items,f=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${h.length} matching</span>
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

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-archive-status">
          ${b({options:f,value:I,action:"hive-cat-filter"})}
        </div>

        ${i.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${c(i.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:V.length===0?`<div data-anim-panel="hive-archive-list" class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div data-anim-panel="hive-archive-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${V.map((s)=>{let y=Boolean(s.hasCustomImage||s.customName||s.customCategory||s.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!s.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${s.resolvedImageUrl?`<img src="${c(s.resolvedImageUrl)}" alt="${c(s.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${c(s.displayName)}</strong>
                                      ${Eu(s.availabilityStatus)}
                                      ${y?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${s.customName?`<span class="mono">Hive: ${c(s.name)}</span> &middot; `:""}
                                      <span>${c(s.effectiveCategory)}</span> &middot;
                                      <span class="mono">${G(s.tokenCost)} tok</span> &middot;
                                      <span class="mono">${_(s.rupiahPrice)}</span>
                                      ${s.soldCount>0?` &middot; ${G(s.soldCount)} sold`:""}
                                    </div>
                                    ${s.deactivatedAt&&s.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${c(F(s.deactivatedAt))}</div>`:""}
                                    ${s.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${c(s.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${c(s.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                     </div>
                     ${P({page:$.page,totalPages:$.totalPages,total:$.total,pageSize:10,action:"hive-cat-page",label:"items",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function ku(i){let n=Math.max(0,Math.floor(Number(i)||0)),u=Math.floor(n/86400),I=Math.floor(n%86400/3600),O=Math.floor(n%3600/60);if(u>0)return`${u}d ${I}h`;if(I>0)return`${I}h ${O}m`;return`${O}m ${n%60}s`}function Yu(i){let n=String(i.level||"info").toLowerCase(),u=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",I=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",O=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",x="";try{x=new Date(i.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{x=String(i.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${c(x)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${I};color:${O};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${c(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${c(i.message||"")}</span>
    </div>`}function iI(i){let n=Array.isArray(i.serverLogs)?i.serverLogs:[],u=i.serverLogsLevel||"all",I=(i.serverLogsQuery||"").trim().toLowerCase(),O=Boolean(i.serverLogsLive),x=i.serverLogsMeta||null,h=n.filter((V)=>{if(u!=="all"&&String(V.level||"info").toLowerCase()!==u)return!1;if(I&&!String(V.message||"").toLowerCase().includes(I))return!1;return!0}),$=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${O?"badge-success":"badge-muted"}">${O?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${x?`Uptime ${c(ku(x.uptimeSec))} · RAM ${c(String(x.memoryMb??"-"))} MB · ${c(String(x.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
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
            ${b({options:$,value:u,action:"logs-level"})}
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
          ${h.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${i.serverLogsLoading?"Loading server logs...":n.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:h.map(Yu).join("")}
        </div>
      </div>
    `}function bn(i){if(!i)return{date:"",time:""};let n=new Date(i);if(!Number.isFinite(n.getTime()))return{date:"",time:""};let u=(I)=>String(I).padStart(2,"0");return{date:`${n.getUTCFullYear()}-${u(n.getUTCMonth()+1)}-${u(n.getUTCDate())}`,time:`${u(n.getUTCHours())}:${u(n.getUTCMinutes())}`}}function B0(i,n){let u=String(i||"").trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(u))return null;let I=/^\d{2}:\d{2}$/.test(String(n||"").trim())?String(n).trim():"23:59",[O,x,h]=u.split("-").map(Number),[$,V]=I.split(":").map(Number),f=new Date(Date.UTC(O,x-1,h,$,V,59,0));return Number.isFinite(f.getTime())?f.toISOString():null}function rn(i){let n=new Date;return new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+i,23,59,59,0)).toISOString()}function m0(i){if(!i)return"Tidak ada timer (manual)";let n=new Date(i);if(!Number.isFinite(n.getTime()))return"Format tanggal tidak valid";let u=new Intl.DateTimeFormat("en-GB",{timeZone:"UTC",day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(n),I=new Intl.DateTimeFormat("id-ID",{timeZone:"Asia/Jakarta",day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(n),O=n.getTime()<=Date.now();return`${u} UTC · ${I} WIB${O?" (Sudah lewat)":""}`}function uI(i){let n=i.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,endsAt:null,itemNames:[],itemDisplayPrices:{},seasonalItems:[],updatedAt:null},u=Array.isArray(n.itemNames)?n.itemNames:[],I=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},O=new Set(u.map((N)=>String(N).toLowerCase())),x=Array.isArray(n.seasonalItems)?n.seasonalItems:[],h=new Set(x.map((N)=>String(N?.itemName||"").toLowerCase())),$=Array.isArray(i.adminHiveItems)&&i.adminHiveItems.length>0?i.adminHiveItems.filter((N)=>N.active):Array.isArray(i.catalogItems)?i.catalogItems:[],V=new Map($.map((N)=>[String(N.name||"").toLowerCase(),N])),f=String(i.hiveSaleSearch||"").trim().toLowerCase(),s=f?$.filter((N)=>String(N.name||"").toLowerCase().includes(f)):$,y=String(i.hiveSeasonalSearch||"").trim().toLowerCase(),E=y?$.filter((N)=>String(N.name||"").toLowerCase().includes(y)):$,A=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],Y=[20,25,33,50],W=["Seasonal","Limited"],H=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0))),w=bn(n.endsAt),d={enabled:!1,badge:"EVENT PROMO",title:"",subtitle:"",ctaLabel:"Lihat Promo ↓",actionType:"EVENT_SALE",actionValue:"",countdownMode:"EVENT_SALE",customEndsAt:null,accent:"urgent",...n.heroBanner&&typeof n.heroBanner==="object"?n.heroBanner:{}},z=bn(d.customEndsAt);return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Discount &amp; Seasonal Items</h3>
              <span class="badge ${n.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${n.enabled&&u.length>0?`SALE LIVE · -${H}% (${u.length} item)`:"SALE OFF"}
              </span>
              ${x.length>0?`<span class="badge badge-info">SEASONAL · ${x.length} item</span>`:""}
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Satu menu untuk atur Diskon Event (auto-off &amp; auto-sync saat habis) dan Item Seasonal/Limited (penghapusan ikut auto-sync).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${M({id:"switch-hive-sale-showcase",checked:n.showShowcase!==!1,label:"Etalase Promo"})}
            ${M({id:"switch-hive-sale-enabled",checked:Boolean(n.enabled),label:"Enable Hive Event Sale"})}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${c(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${A.map((N)=>`<button type="button" data-hive-sale-preset-name="${c(N)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${c(N)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${H}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${Y.map((N)=>`<button type="button" data-hive-sale-preset-pct="${N}" class="btn btn-sm ${H===N?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${N}%</button>`).join("")}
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
            <input id="input-hive-sale-end-date" type="date" class="field-input mono" style="width:165px;font-size:12px;" value="${c(w.date)}" />
            <input id="input-hive-sale-end-time" type="time" class="field-input mono" style="width:115px;font-size:12px;" value="${c(w.time||(w.date?"23:59":""))}" />
            <span class="badge badge-muted mono" style="font-size:10.5px;">UTC</span>
            <span id="hive-sale-end-preview" class="mono" style="font-size:11.5px;color:var(--text-muted);">${c(m0(n.endsAt))}</span>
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
            <strong style="font-size:12.5px;">Item Diskon Event &amp; Custom Harga Normal Display (${u.length} item)</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" id="btn-hive-sale-select-ranks" class="btn btn-sm btn-secondary" style="font-size:11px;">+ Semua Rank</button>
              <button type="button" id="btn-hive-sale-clear-items" class="btn btn-sm btn-ghost" style="font-size:11px;">Hapus Pilihan</button>
            </div>
          </div>

          ${u.length>0?`<div style="display:flex;flex-direction:column;gap:8px;">
                       ${u.map((N)=>{let k=V.get(String(N).toLowerCase())||null,T=k?.tokenCost??null,j=Number(k?.originalPrice)||0,q=Number(k?.rupiahPrice)||0,J=j>0&&H>0&&H<80?Math.round(j/(1-H/100)/1000)*1000:j,t=I[N]??I[Object.keys(I).find((m)=>m.toLowerCase()===N.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${c(N)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${T!==null?`Synced: ${T} tok · `:""}${q>0?`Real Zwush: ${_(q)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${c(N)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${t!==""&&Number(t)>0?Number(t):""}"
                                         placeholder="${J>0?`Auto ${J}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${c(N)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item diskon event dipilih. Klik "+ Semua Rank" atau pilih dari daftar di bawah.</div>'}

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${c(i.hiveSaleSearch||"")}"
            placeholder="Cari item Hive untuk diskon event (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow-y:auto;padding-top:2px;">
            ${s.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':s.slice(0,60).map((N)=>{let k=O.has(String(N.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${c(N.name)}" class="btn btn-sm ${k?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${k?"✓ ":"+ "}${c(N.displayName||N.name)}</button>`}).join("")}
          </div>
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;border:1px solid rgba(56,189,248,0.22);">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <strong style="font-size:12.5px;">✦ Seasonal / Limited Items (${x.length} item)</strong>
              <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                Tandai item terbatas (misal Bundle of Hope, December Daily Pass). Saat countdown habis, item tetap aman &amp; baru dihapus otomatis oleh auto-sync (+5m &amp; +1j) jika The Hive sudah menariknya.
              </div>
            </div>
            ${x.length>0?'<button type="button" id="btn-hive-seasonal-clear" class="btn btn-sm btn-ghost" style="font-size:11px;">Hapus Semua</button>':""}
          </div>

          ${x.length>0?`<div style="display:flex;flex-direction:column;gap:8px;">
                       ${x.map((N)=>{let k=bn(N.endsAt),T=V.get(String(N.itemName||"").toLowerCase())||null;return`
                                 <div style="display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                                     <div style="min-width:150px;flex:1;">
                                       <div style="font-size:12.5px;font-weight:800;">✦ ${c(N.itemName)}</div>
                                       <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                         ${T?`${T.tokenCost} tok · Aktif di katalog`:"Tidak aktif / belum di katalog"}
                                       </div>
                                     </div>
                                     <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                       <input
                                         type="text"
                                         maxlength="40"
                                         data-seasonal-label="${c(N.itemName)}"
                                         class="field-input"
                                         style="width:115px;padding:4px 8px;font-size:11.5px;"
                                         value="${c(N.label||"Seasonal")}"
                                         placeholder="Seasonal"
                                       />
                                       ${W.map((j)=>`<button type="button" data-seasonal-preset-label="${c(N.itemName)}" data-preset-val="${c(j)}" class="btn btn-sm ${N.label===j?"btn-primary":"btn-ghost"}" style="font-size:10.5px;padding:3px 7px;">${c(j)}</button>`).join("")}
                                       <button type="button" data-seasonal-toggle-item="${c(N.itemName)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                     </div>
                                   </div>
                                   <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                                     <input type="date" data-seasonal-end-date="${c(N.itemName)}" class="field-input mono" style="width:155px;padding:4px 8px;font-size:11.5px;" value="${c(k.date)}" />
                                     <input type="time" data-seasonal-end-time="${c(N.itemName)}" class="field-input mono" style="width:105px;padding:4px 8px;font-size:11.5px;" value="${c(k.time||(k.date?"23:59":""))}" />
                                     <span class="badge badge-muted mono" style="font-size:10px;">UTC</span>
                                     <button type="button" data-seasonal-utc2359="${c(N.itemName)}" class="btn btn-sm btn-secondary" style="font-size:10.5px;padding:3px 8px;">23:59 UTC</button>
                                     ${n.endsAt?`<button type="button" data-seasonal-copy-event-end="${c(N.itemName)}" class="btn btn-sm btn-ghost" style="font-size:10.5px;padding:3px 8px;">Ikut Event</button>`:""}
                                     ${N.endsAt?`<button type="button" data-seasonal-clear-end="${c(N.itemName)}" class="btn btn-sm btn-ghost" style="font-size:10.5px;padding:3px 7px;color:var(--danger);">× Timer</button>`:""}
                                   </div>
                                   <div class="mono" data-seasonal-preview="${c(N.itemName)}" style="font-size:11px;color:var(--text-muted);">
                                     ${c(m0(N.endsAt))}
                                   </div>
                                 </div>
                               `}).join("")}
                     </div>`:'<div style="font-size:12px;color:var(--text-muted);">Belum ada item seasonal ditandai. Cari item di bawah untuk menandai sebagai Seasonal / Limited.</div>'}

          <input
            id="input-hive-seasonal-search"
            type="search"
            class="field-input"
            value="${c(i.hiveSeasonalSearch||"")}"
            placeholder="Cari item seasonal (misal: Bundle of Hope, Daily Pass, Winterfest)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow-y:auto;padding-top:2px;">
            ${E.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':E.slice(0,60).map((N)=>{let k=h.has(String(N.name||"").toLowerCase());return`<button type="button" data-seasonal-toggle-item="${c(N.name)}" class="btn btn-sm ${k?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${k?"✦ ":"+ "}${c(N.displayName||N.name)}</button>`}).join("")}
          </div>
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;border:1px solid rgba(244,63,94,0.28);">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <strong style="font-size:12.5px;">\uD83D\uDCE3 Banner Atas Hero (Custom Announcement)</strong>
              <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                Atur teks, badge, timer, warna aksen, dan tujuan klik (bisa ke Diskon Dobel, Item Limited, Item tertentu, atau Kategori).
              </div>
            </div>
            ${M({id:"switch-hero-banner-enabled",checked:Boolean(d.enabled),label:"Tampilkan"})}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" data-hero-banner-preset="sale" class="btn btn-sm btn-secondary" style="font-size:11px;padding:4px 9px;">⚡ Isi Cepat: Diskon Dobel</button>
            <button type="button" data-hero-banner-preset="limited" class="btn btn-sm btn-secondary" style="font-size:11px;padding:4px 9px;">✦ Isi Cepat: Item Limited</button>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;">
              <span>Badge Kecil (opsional)</span>
              <input id="input-hero-banner-badge" type="text" class="field-input" maxlength="32" value="${c(d.badge||"")}" placeholder="e.g. DISKON DOBEL / LIMITED / LUNAR EVENT" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;">
              <span>Teks Tombol CTA</span>
              <input id="input-hero-banner-cta" type="text" class="field-input" maxlength="48" value="${c(d.ctaLabel||"")}" placeholder="e.g. Lihat Item Promo ↓" />
            </label>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;">
            <span>Judul Banner</span>
            <input id="input-hero-banner-title" type="text" class="field-input" maxlength="120" value="${c(d.title||"")}" placeholder="e.g. Hive Christmas Sale -33% + Diskon Zwush!" />
          </label>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;">
            <span>Subjudul / Keterangan (opsional)</span>
            <input id="input-hero-banner-subtitle" type="text" class="field-input" maxlength="200" value="${c(d.subtitle||"")}" placeholder="e.g. Promo terbatas! Amankan sebelum event berakhir." />
          </label>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;">Saat Tombol Diklik, Scroll Ke:</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${[{id:"EVENT_SALE",label:"⚡ Etalase Diskon Dobel"},{id:"LIMITED",label:"✦ Daftar Item Limited"},{id:"ITEM",label:"\uD83C\uDFAF Item Tertentu"},{id:"CATEGORY",label:"\uD83D\uDCC2 Kategori Tertentu"}].map((N)=>`<button type="button" data-hero-banner-action="${N.id}" class="btn btn-sm ${d.actionType===N.id?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${N.label}</button>`).join("")}
            </div>
            ${d.actionType==="ITEM"||d.actionType==="CATEGORY"?`<input id="input-hero-banner-action-val" type="text" class="field-input" maxlength="140" value="${c(d.actionValue||"")}" placeholder="${d.actionType==="ITEM"?"Nama persis item (misal: Bundle of Hope 2026)":"ID kategori (rank, bundle, pet, mount, costume, hat, backbling, lainnya)"}" />`:""}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;">Sumber Countdown Timer</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${[{id:"EVENT_SALE",label:"Ikut Event Sale"},{id:"NEAREST_LIMITED",label:"Ikut Item Terbatas Terdekat"},{id:"CUSTOM",label:"Custom Tanggal/Jam UTC"},{id:"NONE",label:"Tanpa Timer"}].map((N)=>`<button type="button" data-hero-banner-cdmode="${N.id}" class="btn btn-sm ${d.countdownMode===N.id?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${N.label}</button>`).join("")}
            </div>
            ${d.countdownMode==="CUSTOM"?`<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                         <input id="input-hero-banner-end-date" type="date" class="field-input mono" style="width:155px;padding:4px 8px;font-size:11.5px;" value="${c(z.date)}" />
                         <input id="input-hero-banner-end-time" type="time" class="field-input mono" style="width:105px;padding:4px 8px;font-size:11.5px;" value="${c(z.time||(z.date?"23:59":""))}" />
                         <span class="badge badge-muted mono" style="font-size:10px;">UTC</span>
                         <span id="hero-banner-end-preview" class="mono" style="font-size:11px;color:var(--text-muted);">${c(m0(d.customEndsAt))}</span>
                       </div>`:""}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;">Warna Aksen Banner</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${[{id:"urgent",label:"\uD83D\uDD34 Urgent Merah"},{id:"sale",label:"\uD83D\uDFE1 Promo Emas"},{id:"theme",label:"\uD83C\uDFA8 Ikut Tema Aktif"}].map((N)=>`<button type="button" data-hero-banner-accent="${N.id}" class="btn btn-sm ${d.accent===N.id?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${N.label}</button>`).join("")}
            </div>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Banner yang mengarah ke Etalase Promo atau item di atas otomatis menampilkan countdown di zwush.store.
          </span>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${i.hiveEventSaleDirty?`<span class="badge badge-warning" style="font-size:10.5px;">Belum disimpan</span>
                       <button type="button" id="btn-discard-hive-sale" class="btn btn-sm btn-ghost">Batal</button>`:""}
            <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Event &amp; Seasonal</button>
          </div>
        </div>
      </div>
    `}var II=[{key:"catalog",label:"Catalog & Accounts"},{key:"promos",label:"Theme & Promos"},{key:"controls",label:"Store Controls"},{key:"system",label:"Logs & Security"}];function gu(i){let{state:n}=i,u=n.storeSubTab||"catalog",I=u==="promos"?`
              ${e2(n)}
              ${uI(n)}
              <div class="grid-2">
                ${R2(n)}
                ${l2(n)}
              </div>
              ${b2(n)}
            `:u==="controls"?m2(n):u==="system"?`
              ${iI(n)}
              ${r2(n)}
            `:`
              ${B2(n)}
              ${a2(n)}
              ${nI(n)}
            `;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Store &amp; Settings</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Catalog, gift accounts, seasonal themes, promos, live Docker logs &amp; security</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${X.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="store-subtabs" role="tablist" aria-label="Store sections">
          ${II.map((O)=>{let x=u===O.key;return`<button type="button" role="tab" aria-selected="${x?"true":"false"}" data-store-subtab="${O.key}" class="subtab-pill ${x?"is-active":""}">${c(O.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
          ${I}
        </div>
      </div>
    `}function OI(i){p(`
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
        `,async(n)=>{let u=n.querySelector("#ms-login-status");try{let I=await U("/api/accounts/login",{});if(!n.isConnected)return;let O=I.fullUrl||I.verificationUri||"https://www.microsoft.com/link",x=typeof I.loginBrowserUrl==="string"&&I.loginBrowserUrl?I.loginBrowserUrl:"";u.innerHTML=`
                  ${x?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${c(x)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${c(I.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${c(O)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${x?"btn-secondary":"btn-primary"}">${x?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(x),C("Proxied login link copied","success")}catch{C("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(I.userCode||""),C("Device code copied","success")}catch{C("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await o(i),i.render(),v(),C("Accounts refreshed","success")})}catch(I){if(!n.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${c(I?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function Vu(i,n){let u=Boolean(i),I=i?.discountType||"PERCENT",O=i?Boolean(i.active):!0,x=U0(i?.expiresAt),h=`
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
            ${b({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:I,action:"v-type"})}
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
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${c(x)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${M({id:"v-active-switch",checked:O,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;p(h,($)=>{let V=$.querySelector("#v-val-label");u0($,"v-type",(f)=>{if(I=f,V)V.textContent=I==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),$.querySelector("#v-active-switch")?.addEventListener("click",(f)=>{O=!O,f.currentTarget.setAttribute("aria-checked",O?"true":"false")}),$.querySelector("#voucher-modal-form")?.addEventListener("submit",async(f)=>{f.preventDefault();let s=$.querySelector("#v-code").value.trim().toUpperCase(),y=Number($.querySelector("#v-val").value),E=$.querySelector("#v-max").value.trim(),A=$.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(s)){C("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(I==="PERCENT"&&(y<1||y>90)){C("Percentage discount must be 1–90%","error");return}if(I==="FLAT"&&y<1000){C("Flat discount must be at least Rp 1.000","error");return}let Y={discountType:I,discountValue:y,maxUses:E?Number(E):null,expiresAt:A?new Date(A).toISOString():null},W=$.querySelector("#v-submit");W.disabled=!0;try{if(u)await c0(`/api/vouchers/${encodeURIComponent(s)}`,{...Y,active:O}),C(`Updated voucher ${s}`,"success");else await U("/api/vouchers",{code:s,...Y}),C(`Created voucher ${s}`,"success");v(),await o(n),n.render()}catch(H){C(H?.message||"Failed saving voucher","error"),W.disabled=!1}})})}function zu(i,n){let u=Boolean(i),I=i?.actionType||"NONE",O=i?Boolean(i.enabled):!0,x=i?.imageUrl?"url":"upload",h=null,$=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],V=(n.state.catalogItems||[]).map((s)=>({value:s.name,label:`${s.name} (${s.tokenCost} tok)`})),f=`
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
            ${K({id:"b-action-type",options:$,value:I,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${c(i?.actionValue||"")}" placeholder="${I==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${I==="EVENT_SALE"||I==="NONE"?"disabled":""} />
            ${V.length>0?`<div id="b-item-picker-wrap" style="display:${I==="ITEM"?"block":"none"};margin-top:4px;">
                         ${K({id:"b-item-picker",options:V,value:i?.actionValue||V[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${b({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:x,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${x==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${x==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${c(i?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${M({id:"b-enabled-switch",checked:O,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;p(f,(s)=>{let y=s.querySelector("#b-item-picker-wrap"),E=s.querySelector("#b-action-val"),A=s.querySelector("#b-img-upload-box"),Y=s.querySelector("#b-img-url-box"),W=I0(s,(H,w)=>{if(H==="set-banner-act"){if(I=w,y)y.style.display=I==="ITEM"?"block":"none";if(E){let d=I==="NONE"||I==="EVENT_SALE";if(E.disabled=d,E.placeholder=I==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",d)E.value=""}}else if(H==="pick-banner-item"&&E)E.value=w});return u0(s,"b-img-mode",(H)=>{if(x=H,A)A.style.display=x==="upload"?"block":"none";if(Y)Y.style.display=x==="url"?"block":"none"}),s.querySelector("#b-img-file")?.addEventListener("change",async(H)=>{let w=H.target.files?.[0];if(!w){h=null;return}try{h=await tn(w),C(`Image ready (${Math.round(w.size/1024)} KB)`,"info")}catch(d){h=null,H.target.value="",C(d?.message||"Invalid image","error")}}),s.querySelector("#b-enabled-switch")?.addEventListener("click",(H)=>{O=!O,H.currentTarget.setAttribute("aria-checked",O?"true":"false")}),s.querySelector("#banner-modal-form")?.addEventListener("submit",async(H)=>{H.preventDefault();let w={title:s.querySelector("#b-title").value.trim(),subtitle:s.querySelector("#b-subtitle").value.trim()||null,badge:s.querySelector("#b-badge").value.trim()||null,ctaLabel:s.querySelector("#b-cta").value.trim()||null,actionType:I,actionValue:I==="NONE"||I==="EVENT_SALE"?null:E.value.trim()||null,sortOrder:Number(s.querySelector("#b-sort").value)||0,enabled:O};if(x==="upload"){if(h)w.imageBase64=h.imageBase64,w.imageMimetype=h.imageMimetype;else if(!u){C("Please upload a banner image or switch to HTTPS URL","error");return}}else{let z=s.querySelector("#b-img-url").value.trim();if(z)w.imageUrl=z;else if(!u){C("Please enter an https:// image URL","error");return}}let d=s.querySelector("#b-submit");d.disabled=!0;try{if(u)await c0(`/api/banners/${encodeURIComponent(i.id)}`,w),C("Banner updated","success");else await U("/api/banners",w),C("Banner created","success");v(),await o(n),n.render()}catch(z){C(z?.message||"Failed saving banner","error"),d.disabled=!1}}),W})}async function hI(i){let{state:n}=i;if(!("serviceWorker"in navigator)||!("PushManager"in window)){C("Web Push is not supported in this browser","error");return}n.pushBusy=!0,i.render();try{let u=await navigator.serviceWorker.ready,I=await u.pushManager.getSubscription();if(I){let O=I.endpoint;await I.unsubscribe();let x=n.pushSubscriptions.find((h)=>h.endpoint===O);if(x)await G0(`/api/admin/push/subscriptions/${encodeURIComponent(x.id)}`);n.localPushEndpoint=null,C("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){C("Notification permission denied by browser","warning");return}let x=n.vapid?.publicKey;if(!x){C("VAPID public key is not configured on backend","error");return}let h=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:M2(x)}),$=$u(h.getKey("p256dh")),V=$u(h.getKey("auth"));await U("/api/admin/push/subscribe",{endpoint:h.endpoint,keys:{p256dh:$,auth:V},deviceLabel:D2(),userAgent:navigator.userAgent}),n.localPushEndpoint=h.endpoint,C("Web Push enabled on this device","success")}await o(i)}catch(u){C(u?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,i.render()}}async function xI(i,n,u){let I=u.state.accounts.find((O)=>O.id===i);if(!I)return;if(n==="refresh"){try{await U(`/api/accounts/${encodeURIComponent(i)}/refresh`,{}),C(`Refreshed ${I.gamertag}`,"success"),await o(u),u.render()}catch(O){C(O?.message||`Failed refreshing ${I.gamertag}`,"error")}return}if(n==="toggle"){let O=I.status==="DISABLED"?"ACTIVE":"DISABLED";try{await c0(`/api/accounts/${encodeURIComponent(i)}`,{status:O}),C(`${I.gamertag} set to ${O}`,"success"),await o(u),u.render()}catch(x){C(x?.message||"Failed updating account status","error")}return}if(n==="retire"){a({title:`Archive ${I.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:O})=>{await U(`/api/accounts/${encodeURIComponent(i)}/retire`,O?{note:O}:{}),C(`${I.gamertag} archived (RETIRED)`,"info"),await o(u),u.render()}});return}if(n==="ban")a({title:`Ban ${I.gamertag} (BANNED)?`,message:`Marks ${I.gamertag} BANNED, zeros its token balance (${I.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:O})=>{await U(`/api/accounts/${encodeURIComponent(i)}/ban`,O?{note:O}:{}),C(`${I.gamertag} marked BANNED`,"info"),await o(u),u.render()}})}function Tu(i,n){let u=i.querySelector("#store-view-root");if(!u)return()=>{};u.querySelectorAll("[data-store-subtab]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-store-subtab")||"catalog";if(N===(n.state.storeSubTab||"catalog"))return;n.state.storeSubTab=N,n.pushHistoryState?.(),n.render()})});let I=()=>{let z=N0(n.state),N=nn(z),k=u.querySelector("#lg-url-preview");if(k)k.textContent=N;let T=u.querySelector("#btn-lg-open");if(T)T.setAttribute("href",N)},O=I0(u,(z,N)=>{let k=N0(n.state);if(z==="lg-set-item"){k.itemName=N||"",k._itemEdited=!0;let T=u.querySelector("#lg-item-input");if(T)T.value=k.itemName;I()}else if(z==="lg-set-banner")k.bannerId=N||"1",I();else if(z==="lg-set-category")k.category=N||"",I();else if(z==="lg-set-sort")k.sort=N||"",I();else if(z==="lg-set-voucher"){k.voucherCode=N||"";let T=u.querySelector("#lg-voucher-input");if(T)T.value=k.voucherCode;I()}});u0(u,"lg-mode",(z)=>{let N=N0(n.state);N.targetMode=z||"ITEM",n.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(z)=>{let N=N0(n.state),k=z.target.selectionStart,T=z.target.selectionEnd;N.itemSearch=z.target.value,n.render();let j=i.querySelector("#lg-item-search");if(j){if(j.focus(),k!==null&&T!==null)j.setSelectionRange(k,T)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(z)=>{let N=N0(n.state);N.itemName=z.target.value,N._itemEdited=!0,I()}),u.querySelector("#lg-search-input")?.addEventListener("input",(z)=>{let N=N0(n.state);N.searchQuery=z.target.value,I()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(z)=>{let N=N0(n.state);N.voucherCode=z.target.value,I()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let z=N0(n.state);z.openCheckout=!z.openCheckout,n.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let z=nn(N0(n.state));su(z,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=Au(n.state),n.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-copy-store-url");if(N)su(N,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await o(n),n.render(),C("Store settings synced","success")}catch(z){C(z?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let z=await U("/api/accounts/refresh-all?includeArchived=true",{});C(`Refreshed ${z.refreshed??0} account(s)${z.failed?` (${z.failed} failed)`:""}`,"success"),await o(n)}catch(z){C(z?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{OI(n)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),u.querySelectorAll("[data-acc-act]").forEach((z)=>{z.addEventListener("click",()=>{xI(z.getAttribute("data-acc-id"),z.getAttribute("data-acc-act"),n)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let z=!n.state.maintenance?.active,N=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let k=await U("/api/admin/maintenance",{active:z,reason:N});n.state.maintenance=k.maintenance,n.render(),C(`Maintenance mode ${z?"ON":"OFF"}`,z?"warning":"success")}catch(k){C(k?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let z=Boolean(n.state.maintenance?.active),N=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let k=await U("/api/admin/maintenance",{active:z,reason:N});n.state.maintenance=k.maintenance,n.render(),C("Maintenance reason saved","success")}catch(k){C(k?.message||"Failed saving reason","error")}});let x=async(z)=>{let N=Math.trunc(Number(z));if(!Number.isFinite(N)||N<0||N>90){C("Discount must be 0% to 90%","error");return}try{let k=await U("/api/vouchers/discount",{percent:N});n.state.globalDiscount=Number(k.discountPercent??N),n.render(),C(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(k){C(k?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((z)=>{z.addEventListener("click",()=>{x(z.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(z)=>{z.preventDefault();let N=u.querySelector("#input-custom-discount")?.value;x(N)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(z)=>{let N=z.currentTarget;N.disabled=!0;try{let k=await Q("/api/catalog/sync");C(k.message||"Catalog sync started","success")}catch(k){C(k?.message||"Catalog sync failed","error")}finally{N.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(z)=>{let N=z.currentTarget;N.disabled=!0;try{await U("/api/catalog/sync-marketplace",{}),C("Marketplace images enriched","success"),await o(n),n.render()}catch(k){C(k?.message||"Marketplace sync failed","error")}finally{N.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>Vu(null,n)),u.querySelectorAll("[data-voucher-edit]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-voucher-edit"),k=n.state.vouchers.find((T)=>T.code===N);if(k)Vu(k,n)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-voucher-code"),k=n.state.vouchers.find((T)=>T.code===N);if(!k)return;try{await c0(`/api/vouchers/${encodeURIComponent(N)}`,{active:!k.active}),C(`Voucher ${N} ${!k.active?"activated":"deactivated"}`,"success"),await o(n),n.render()}catch(T){C(T?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-voucher-del");a({title:`Delete Voucher ${N}?`,message:`Permanently deletes voucher ${N} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await G0(`/api/vouchers/${encodeURIComponent(N)}`),C(`Voucher ${N} deleted`,"info"),await o(n),n.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>zu(null,n)),u.querySelectorAll("[data-banner-edit]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-banner-edit"),k=n.state.banners.find((T)=>T.id===N);if(k)zu(k,n)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-banner-id"),k=n.state.banners.find((T)=>T.id===N);if(!k)return;try{await c0(`/api/banners/${encodeURIComponent(N)}`,{enabled:!k.enabled}),C(`Banner "${k.title}" ${!k.enabled?"enabled":"disabled"}`,"success"),await o(n),n.render()}catch(T){C(T?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-banner-del"),k=n.state.banners.find((T)=>T.id===N);a({title:`Delete Banner "${k?.title||N}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await G0(`/api/banners/${encodeURIComponent(N)}`),C("Banner deleted","info"),await o(n),n.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{Jn(X0()==="light"?"dark":"light"),n.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(z)=>{z.preventDefault();let N=u.querySelector("#pin-current").value.trim(),k=u.querySelector("#pin-next").value.trim(),T=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(N)||!/^\d{4,8}$/.test(k)){C("PIN must be 4 to 8 digits","error");return}if(k!==T){C("New PIN and confirmation do not match","error");return}let j=u.querySelector("#btn-change-pin");j.disabled=!0;try{await U("/api/admin/auth/change-pin",{currentPin:N,newPin:k}),C("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(q){C(q?.message||"Failed changing PIN","error")}finally{j.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{hI(n)}),u.querySelectorAll("[data-push-del]").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-push-del");try{await G0(`/api/admin/push/subscriptions/${encodeURIComponent(N)}`),C("Removed push subscription","info"),await o(n),n.render()}catch(k){C(k?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(z)=>{let N=z.currentTarget;N.disabled=!0;try{let k=await U("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});C(`Test push dispatched (${k.sent??0} sent, ${k.failed??0} failed)`,"success")}catch(k){C(k?.message||"Failed sending test push","error")}finally{N.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-sf-theme-event")||"default",k=n.state.storefrontTheme?.fxEnabled!==!1;try{let T=await U("/api/admin/theme",{event:N,fxEnabled:k});n.state.storefrontTheme=T.theme||{event:N,fxEnabled:k},n.render(),C(`Storefront theme set to ${N.toUpperCase()}`,"success")}catch(T){C(T?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let z=n.state.storefrontTheme?.event||"default",N=n.state.storefrontTheme?.fxEnabled===!1;try{let k=await U("/api/admin/theme",{event:z,fxEnabled:N});n.state.storefrontTheme=k.theme||{event:z,fxEnabled:N},n.render(),C(`Storefront particle FX ${N?"enabled":"disabled"}`,"success")}catch(k){C(k?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>yu(null,n)),u.querySelectorAll("[data-mc-edit]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-mc-edit"),k=(n.state.minecoinProducts||[]).find((T)=>T.id===N);if(k)yu(k,n)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((z)=>{z.addEventListener("click",async()=>{let N=z.getAttribute("data-mc-id"),k=(n.state.minecoinProducts||[]).find((j)=>j.id===N);if(!k)return;let T=!(k.active&&k.availabilityStatus==="AVAILABLE");try{await c0(`/api/admin/catalog/minecoins/${encodeURIComponent(N)}`,{active:T,availabilityStatus:T?"AVAILABLE":"HIDDEN"}),C(`Minecoins "${k.name}" ${T?"published":"hidden"}`,"success"),await o(n),n.render()}catch(j){C(j?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-mc-del"),k=(n.state.minecoinProducts||[]).find((T)=>T.id===N);a({title:`Delete Minecoins "${k?.name||N}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await G0(`/api/admin/catalog/minecoins/${encodeURIComponent(N)}`),C("Minecoins product deleted","info"),await o(n),n.render()}})})}),u0(u,"hive-cat-filter",(z)=>{n.state.hiveCatalogFilter=z||"ALL",n.state.hiveCatalogPage=1,n.markPanelChange?.("hive-archive-list"),n.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(z)=>{let N=z.target.selectionStart,k=z.target.selectionEnd;n.state.hiveCatalogSearch=z.target.value,n.state.hiveCatalogPage=1,n.render();let T=i.querySelector("#input-hive-catalog-search");if(T){if(T.focus(),N!==null&&k!==null)T.setSelectionRange(N,k)}}),Y0(u,"hive-cat-page",(z)=>{n.state.hiveCatalogPage=z,n.markPanelChange?.("hive-archive-list"),n.render()}),Y0(u,"vouchers-page",(z)=>{n.state.vouchersPage=z,n.markPanelChange?.("vouchers-list"),n.render()}),Y0(u,"accounts-page",(z)=>{n.state.accountsPage=z,n.markPanelChange?.("accounts-list"),n.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-hive-item-edit"),k=(n.state.adminHiveItems||[]).find((T)=>T.id===N);if(k)cI(k,n)})});let h=null,$=!1,V=!1,f=()=>{let z=u.querySelector("#server-logs-terminal"),N=u.querySelector("#logs-meta-line"),k=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],T=n.state.serverLogsLevel||"all",j=(n.state.serverLogsQuery||"").trim().toLowerCase(),q=k.filter((J)=>{if(T!=="all"&&String(J.level||"info").toLowerCase()!==T)return!1;if(j&&!String(J.message||"").toLowerCase().includes(j))return!1;return!0});if(N&&n.state.serverLogsMeta){let J=n.state.serverLogsMeta;N.textContent=`Uptime ${ku(J.uptimeSec)} · RAM ${J.memoryMb??"-"} MB · ${J.totalBuffered??k.length} lines buffered (secrets redacted)`}if(z){let J=z.scrollHeight-z.scrollTop-z.clientHeight<48;if(z.innerHTML=q.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${k.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:q.map(Yu).join(""),J)z.scrollTop=z.scrollHeight}},s=async({incremental:z=!1}={})=>{if($||V)return;V=!0;try{let N=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],k=z&&N.length>0?N[N.length-1].id||0:0,T=new URLSearchParams({limit:"300"});if(k>0)T.set("after",String(k));let j=await Q(`/api/admin/logs?${T.toString()}`);if($)return;let q=Array.isArray(j.logs)?j.logs:[];if(z&&k>0){if(q.length>0){let J=[...N,...q];n.state.serverLogs=J.length>600?J.slice(J.length-600):J}}else n.state.serverLogs=q;n.state.serverLogsMeta={latestId:j.latestId||0,totalBuffered:j.totalBuffered??n.state.serverLogs.length,uptimeSec:j.uptimeSec??0,memoryMb:j.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,f()}catch(N){if(!$){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=N?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,h)clearInterval(h),h=null;n.render()}}finally{V=!1}};if(n.state.serverLogsLive)s({incremental:n.state.serverLogs.length>0}),h=setInterval(()=>{if(document.visibilityState==="visible")s({incremental:!0})},2500);u0(u,"logs-level",(z)=>{n.state.serverLogsLevel=z||"all",n.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(z)=>{n.state.serverLogsQuery=z.target.value,f()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await s({incremental:!1}),!$)n.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let z=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(z.length===0){C("No logs to copy","info");return}let N=z.map((T)=>`[${T.timestamp}] [${String(T.level||"info").toUpperCase()}] ${T.message}`).join(`
`),k=await copyText(N);C(k?`Copied ${z.length} log line(s)`:"Clipboard blocked",k?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await U("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;C("Server log buffer cleared","info"),n.render()}catch(z){C(z?.message||"Failed clearing server logs","error")}});let y=(z,N)=>{let k=u.querySelectorAll(`[${z}]`);for(let T of k)if(T.getAttribute(z)===N)return T;return null},E=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,endsAt:null,itemNames:[],itemDisplayPrices:{},seasonalItems:[],updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(n.state.hiveEventSale.endsAt===void 0)n.state.hiveEventSale.endsAt=null;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};if(!Array.isArray(n.state.hiveEventSale.seasonalItems))n.state.hiveEventSale.seasonalItems=[];return n.state.hiveEventSale},A=()=>{n.state.hiveEventSaleDirty=!0},Y=(z=!1)=>{let N=E(),k=u.querySelector("#input-hive-sale-end-date"),T=u.querySelector("#input-hive-sale-end-time"),j=u.querySelector("#hive-sale-end-preview"),q=String(k?.value||"").trim(),J=String(T?.value||"").trim();if(q&&!J&&T)J="23:59",T.value=J;if(N.endsAt=B0(q,J),z)A();if(j)j.textContent=m0(N.endsAt)};u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let z=E();z.enabled=!z.enabled,A(),n.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let z=E();z.showShowcase=z.showShowcase===!1,A(),n.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(z)=>{E().eventName=z.target.value,A()}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(z)=>{E().showcaseSubtitle=z.target.value,A()}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{E().showcaseSubtitle="",A(),n.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(z)=>{let N=Math.max(0,Math.min(80,Math.round(Number(z.target.value)||0)));E().discountPercent=N,A()});for(let z of["input","change"])u.querySelector("#input-hive-sale-end-date")?.addEventListener(z,()=>Y(!0)),u.querySelector("#input-hive-sale-end-time")?.addEventListener(z,()=>Y(!0));u.querySelector("#btn-hive-sale-end-utc2359")?.addEventListener("click",()=>{let z=E(),N=String(u.querySelector("#input-hive-sale-end-date")?.value||"").trim();if(N)z.endsAt=B0(N,"23:59");else z.endsAt=rn(1);A(),n.render()}),u.querySelectorAll("[data-hive-sale-end-days]").forEach((z)=>{z.addEventListener("click",()=>{let N=Number(z.getAttribute("data-hive-sale-end-days"))||7;E().endsAt=rn(N),A(),n.render()})}),u.querySelector("#btn-hive-sale-end-clear")?.addEventListener("click",()=>{E().endsAt=null,A(),n.render()}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((z)=>{z.addEventListener("click",()=>{E().eventName=z.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",A(),n.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((z)=>{z.addEventListener("click",()=>{E().discountPercent=Number(z.getAttribute("data-hive-sale-preset-pct"))||33,A(),n.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(z)=>{let N=z.target.selectionStart,k=z.target.selectionEnd;n.state.hiveSaleSearch=z.target.value,n.render();let T=i.querySelector("#input-hive-sale-search");if(T){if(T.focus(),N!==null&&k!==null)T.setSelectionRange(N,k)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((z)=>{z.addEventListener("input",(N)=>{let k=z.getAttribute("data-hive-sale-item-price")||"";if(!k)return;let T=E(),j=Math.round(Number(N.target.value)||0);if(j>=1000)T.itemDisplayPrices[k]=j;else delete T.itemDisplayPrices[k];A()})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let z=E(),k=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((q)=>q.active):n.state.catalogItems||[]).filter((q)=>/\b(rank|upgrade)\b/i.test(String(q.name||""))||String(q.categoryId||"").toLowerCase()==="rank").map((q)=>q.name),T=new Set((z.itemNames||[]).map((q)=>q.toLowerCase())),j=[...z.itemNames||[]];for(let q of k)if(!T.has(q.toLowerCase()))j.push(q),T.add(q.toLowerCase());z.itemNames=j,A(),n.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let z=E();z.itemNames=[],z.itemDisplayPrices={},A(),n.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-hive-sale-toggle-item")||"";if(!N)return;let k=E(),T=Array.isArray(k.itemNames)?[...k.itemNames]:[],j=T.findIndex((q)=>q.toLowerCase()===N.toLowerCase());if(j>=0)T.splice(j,1),delete k.itemDisplayPrices[N];else T.push(N);k.itemNames=T,A(),n.render()})});let W=(z,N)=>(z.seasonalItems||[]).find((k)=>String(k?.itemName||"").toLowerCase()===String(N).toLowerCase()),H=(z,N=!1)=>{let k=E(),T=W(k,z);if(!T)return;let j=y("data-seasonal-end-date",z),q=y("data-seasonal-end-time",z),J=y("data-seasonal-preview",z),t=String(j?.value||"").trim(),m=String(q?.value||"").trim();if(t&&!m&&q)m="23:59",q.value=m;if(T.endsAt=B0(t,m),N)A();if(J)J.textContent=m0(T.endsAt)};u.querySelector("#input-hive-seasonal-search")?.addEventListener("input",(z)=>{let N=z.target.selectionStart,k=z.target.selectionEnd;n.state.hiveSeasonalSearch=z.target.value,n.render();let T=i.querySelector("#input-hive-seasonal-search");if(T){if(T.focus(),N!==null&&k!==null)T.setSelectionRange(N,k)}}),u.querySelector("#btn-hive-seasonal-clear")?.addEventListener("click",()=>{E().seasonalItems=[],A(),n.render()}),u.querySelectorAll("[data-seasonal-toggle-item]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-seasonal-toggle-item")||"";if(!N)return;let k=E(),T=[...k.seasonalItems],j=T.findIndex((q)=>String(q?.itemName||"").toLowerCase()===N.toLowerCase());if(j>=0)T.splice(j,1);else T.push({itemName:N,label:"Seasonal",endsAt:k.endsAt||null});k.seasonalItems=T,A(),n.render()})}),u.querySelectorAll("[data-seasonal-label]").forEach((z)=>{z.addEventListener("input",(N)=>{let k=z.getAttribute("data-seasonal-label")||"",T=W(E(),k);if(T)T.label=N.target.value,A()})}),u.querySelectorAll("[data-seasonal-preset-label]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-seasonal-preset-label")||"",k=z.getAttribute("data-preset-val")||"Seasonal",T=W(E(),N);if(T)T.label=k,A(),n.render()})}),u.querySelectorAll("[data-seasonal-end-date]").forEach((z)=>{for(let N of["input","change"])z.addEventListener(N,()=>{H(z.getAttribute("data-seasonal-end-date")||"",!0)})}),u.querySelectorAll("[data-seasonal-end-time]").forEach((z)=>{for(let N of["input","change"])z.addEventListener(N,()=>{H(z.getAttribute("data-seasonal-end-time")||"",!0)})}),u.querySelectorAll("[data-seasonal-utc2359]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-seasonal-utc2359")||"",k=E(),T=W(k,N);if(!T)return;let j=String(y("data-seasonal-end-date",N)?.value||"").trim();T.endsAt=j?B0(j,"23:59"):rn(1),A(),n.render()})}),u.querySelectorAll("[data-seasonal-copy-event-end]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-seasonal-copy-event-end")||"",k=E(),T=W(k,N);if(T&&k.endsAt)T.endsAt=k.endsAt,A(),n.render()})}),u.querySelectorAll("[data-seasonal-clear-end]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-seasonal-clear-end")||"",k=W(E(),N);if(k)k.endsAt=null,A(),n.render()})});let w=()=>{let z=E();if(!z.heroBanner||typeof z.heroBanner!=="object")z.heroBanner={enabled:!1,badge:"EVENT PROMO",title:"",subtitle:"",ctaLabel:"Lihat Promo ↓",actionType:"EVENT_SALE",actionValue:"",countdownMode:"EVENT_SALE",customEndsAt:null,accent:"urgent"};return z.heroBanner},d=(z=!1)=>{let N=w(),k=u.querySelector("#input-hero-banner-end-date"),T=u.querySelector("#input-hero-banner-end-time"),j=u.querySelector("#hero-banner-end-preview");if(!k)return;let q=String(k.value||"").trim(),J=String(T?.value||"").trim();if(q&&!J&&T)J="23:59",T.value=J;if(N.customEndsAt=B0(q,J),z)A();if(j)j.textContent=m0(N.customEndsAt)};u.querySelector("#switch-hero-banner-enabled")?.addEventListener("click",()=>{let z=w();z.enabled=!z.enabled,A(),n.render()}),u.querySelectorAll("[data-hero-banner-preset]").forEach((z)=>{z.addEventListener("click",()=>{let N=z.getAttribute("data-hero-banner-preset"),k=E(),T=w();if(N==="sale"){let j=(u.querySelector("#input-hive-sale-name")?.value||k.eventName||"Hive Event Sale").trim(),q=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??k.discountPercent)||0)));T.enabled=!0,T.badge="DISKON DOBEL",T.title=q>0?`${j} -${q}% + Diskon Zwush!`:`${j} Lagi Berjalan!`,T.subtitle="Harga The Hive lagi turun, ditambah diskon Zwush makin murah lagi.",T.ctaLabel="Lihat Item Promo ↓",T.actionType="EVENT_SALE",T.actionValue="",T.countdownMode="EVENT_SALE",T.accent="sale"}else if(N==="limited"){let j=Array.isArray(k.seasonalItems)?k.seasonalItems.length:0;T.enabled=!0,T.badge="ITEM TERBATAS",T.title=j>0?`${j} Item Limited & Seasonal Segera Berakhir!`:"Item Limited & Seasonal Tersedia!",T.subtitle="Amankan sekarang sebelum ditarik dari toko The Hive.",T.ctaLabel="Cek Item Limited ↓",T.actionType="LIMITED",T.actionValue="",T.countdownMode="NEAREST_LIMITED",T.accent="urgent"}A(),n.render()})}),u.querySelector("#input-hero-banner-badge")?.addEventListener("input",(z)=>{w().badge=z.target.value,A()}),u.querySelector("#input-hero-banner-cta")?.addEventListener("input",(z)=>{w().ctaLabel=z.target.value,A()}),u.querySelector("#input-hero-banner-title")?.addEventListener("input",(z)=>{w().title=z.target.value,A()}),u.querySelector("#input-hero-banner-subtitle")?.addEventListener("input",(z)=>{w().subtitle=z.target.value,A()}),u.querySelector("#input-hero-banner-action-val")?.addEventListener("input",(z)=>{w().actionValue=z.target.value,A()}),u.querySelectorAll("[data-hero-banner-action]").forEach((z)=>{z.addEventListener("click",()=>{w().actionType=z.getAttribute("data-hero-banner-action")||"EVENT_SALE",A(),n.render()})}),u.querySelectorAll("[data-hero-banner-cdmode]").forEach((z)=>{z.addEventListener("click",()=>{w().countdownMode=z.getAttribute("data-hero-banner-cdmode")||"EVENT_SALE",A(),n.render()})}),u.querySelectorAll("[data-hero-banner-accent]").forEach((z)=>{z.addEventListener("click",()=>{w().accent=z.getAttribute("data-hero-banner-accent")||"urgent",A(),n.render()})});for(let z of["input","change"])u.querySelector("#input-hero-banner-end-date")?.addEventListener(z,()=>{d(!0)}),u.querySelector("#input-hero-banner-end-time")?.addEventListener(z,()=>{d(!0)});return u.querySelector("#btn-discard-hive-sale")?.addEventListener("click",async()=>{n.state.hiveEventSaleDirty=!1,await o(n),n.render(),C("Perubahan dibatalkan","info")}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(z)=>{let N=z.currentTarget,k=E();Y(!1),d(!1);let T=w(),j={enabled:Boolean(T.enabled),badge:String(u.querySelector("#input-hero-banner-badge")?.value??T.badge??"").trim().slice(0,32),title:String(u.querySelector("#input-hero-banner-title")?.value??T.title??"").trim().slice(0,120),subtitle:String(u.querySelector("#input-hero-banner-subtitle")?.value??T.subtitle??"").trim().slice(0,200),ctaLabel:String(u.querySelector("#input-hero-banner-cta")?.value??T.ctaLabel??"").trim().slice(0,48),actionType:T.actionType||"EVENT_SALE",actionValue:String(u.querySelector("#input-hero-banner-action-val")?.value??T.actionValue??"").trim().slice(0,140),countdownMode:T.countdownMode||"EVENT_SALE",customEndsAt:T.customEndsAt||null,accent:T.accent||"urgent"},q=(u.querySelector("#input-hive-sale-name")?.value||k.eventName||"Hive Event Sale").trim(),J=String(u.querySelector("#input-hive-sale-subtitle")?.value??k.showcaseSubtitle??"").trim().slice(0,180),t=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??k.discountPercent)||0))),m={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((R)=>{let l=R.getAttribute("data-hive-sale-item-price")||"",B=Math.round(Number(R.value)||0);if(l&&B>=1000)m[l]=B});let x0=(k.seasonalItems||[]).map((R)=>{let l=String(R?.itemName||"").trim();if(!l)return null;let B=y("data-seasonal-label",l),n0=y("data-seasonal-end-date",l),On=y("data-seasonal-end-time",l),_n=String(B?.value??R.label??"Seasonal").trim().slice(0,40)||"Seasonal",hn=n0?B0(n0.value,On?.value||"23:59"):R.endsAt||null;return{itemName:l,label:_n,endsAt:hn}}).filter(Boolean);N.disabled=!0;try{let R=await U("/api/admin/hive-sale",{enabled:Boolean(k.enabled),showShowcase:k.showShowcase!==!1,eventName:q||"Hive Event Sale",showcaseSubtitle:J,discountPercent:t,endsAt:k.endsAt||null,itemNames:Array.isArray(k.itemNames)?k.itemNames:[],itemDisplayPrices:m,seasonalItems:x0,heroBanner:j});n.state.hiveEventSaleDirty=!1,n.state.hiveEventSale=R.hiveSale||{...k,showShowcase:k.showShowcase!==!1,eventName:q,showcaseSubtitle:J,discountPercent:t,endsAt:k.endsAt||null,itemDisplayPrices:m,seasonalItems:x0,heroBanner:j},C(`Tersimpan · Sale ${n.state.hiveEventSale.enabled?`LIVE (-${t}%)`:"OFF"} · ${x0.length} limited/seasonal`,"success"),await o(n),n.render()}catch(R){C(R?.message||"Gagal menyimpan Event & Seasonal","error"),N.disabled=!1}}),()=>{if($=!0,h)clearInterval(h),h=null;O()}}function yu(i,n){let u=Boolean(i),I=i?.availabilityStatus||"AVAILABLE",O=i?.imageUrl?"url":"upload",x=null,h=!1,$=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],V=`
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
            ${K({id:"mc-status-select",options:$,value:I,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${c(i?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${b({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:O,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${O==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${O==="url"?"block":"none"};">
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
    `;p(V,(f)=>{let s=I0(f,(y,E)=>{if(y==="mc-set-status")I=E||"AVAILABLE"});u0(f,"mc-img-mode",(y)=>{O=y,f.querySelector("#mc-img-upload-box").style.display=y==="upload"?"flex":"none",f.querySelector("#mc-img-url-box").style.display=y==="url"?"block":"none"}),f.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{h=!0,x=null;let y=f.querySelector("#mc-img-url");if(y)y.value="";f.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),f.querySelector("#mc-img-file")?.addEventListener("change",async(y)=>{let E=y.target.files?.[0];if(!E)return;try{x=await tn(E),h=!1,f.querySelector("#mc-img-preview").innerHTML=`<img src="${x.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(A){x=null,C(A?.message||"Invalid image file","error")}}),f.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(y)=>{y.preventDefault();let E=f.querySelector("#mc-name").value.trim(),A=Math.trunc(Number(f.querySelector("#mc-amount").value)),Y=Math.trunc(Number(f.querySelector("#mc-price").value)),W=Math.max(0,Math.trunc(Number(f.querySelector("#mc-orig").value)||0)),H=f.querySelector("#mc-badge").value.trim()||null,w=Math.max(0,Math.trunc(Number(f.querySelector("#mc-sort").value)||0)),d=f.querySelector("#mc-desc").value.trim()||null;if(!E||A<1||Y<1000){C("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let z={name:E,minecoinAmount:A,originalPrice:W,rupiahPrice:Y,badge:H,description:d,sortOrder:w,availabilityStatus:I,active:I==="AVAILABLE"};if(h)z.clearImage=!0;else if(O==="upload"&&x)z.imageBase64=x.imageBase64,z.imageMimetype=x.imageMimetype;else if(O==="url"){let k=f.querySelector("#mc-img-url").value.trim();if(k)z.imageUrl=k}let N=f.querySelector("#mc-submit");N.disabled=!0;try{if(u)await c0(`/api/admin/catalog/minecoins/${encodeURIComponent(i.id)}`,z),C(`Updated Minecoins "${E}"`,"success");else await U("/api/admin/catalog/minecoins",z),C(`Created Minecoins "${E}"`,"success");s(),v(),await o(n),n.render()}catch(k){C(k?.message||"Failed saving Minecoins product","error"),N.disabled=!1}})})}function cI(i,n){let u=i.availabilityStatus||(i.active?"AVAILABLE":"EXPIRED"),I=i.customImageUrl?"url":"upload",O=null,x=!1,h=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],$=`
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
          ${K({id:"hi-status-select",options:h,value:u,action:"hi-set-status"})}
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
            ${b({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:I,action:"hi-img-mode"})}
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
    `;p($,(V)=>{let f=I0(V,(s,y)=>{if(s==="hi-set-status")u=y||"AVAILABLE"});u0(V,"hi-img-mode",(s)=>{I=s,V.querySelector("#hi-img-upload-box").style.display=s==="upload"?"flex":"none",V.querySelector("#hi-img-url-box").style.display=s==="url"?"block":"none"}),V.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{x=!0,O=null;let s=V.querySelector("#hi-img-url");if(s)s.value="";V.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),V.querySelector("#hi-img-file")?.addEventListener("change",async(s)=>{let y=s.target.files?.[0];if(!y)return;try{O=await tn(y),x=!1,V.querySelector("#hi-img-preview").innerHTML=`<img src="${O.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(E){O=null,C(E?.message||"Invalid image file","error")}}),V.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(s)=>{s.preventDefault();let y={customName:V.querySelector("#hi-custom-name").value.trim()||null,customCategory:V.querySelector("#hi-custom-cat").value.trim()||null,customNote:V.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(x)y.clearCustomImage=!0;else if(I==="upload"&&O)y.imageBase64=O.imageBase64,y.imageMimetype=O.imageMimetype;else if(I==="url"){let A=V.querySelector("#hi-img-url").value.trim();if(A)y.customImageUrl=A;else if(i.customImageUrl)y.customImageUrl=null}let E=V.querySelector("#hi-submit");E.disabled=!0;try{await c0(`/api/admin/catalog/hive/${encodeURIComponent(i.id)}`,y),C(`Saved customization for "${i.name}"`,"success"),f(),v(),await o(n),n.render()}catch(A){C(A?.message||"Failed saving Hive item customization","error"),E.disabled=!1}})})}var fI=15000,sI=1e4,g={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",mobileMenuOpen:!1,financeSubTab:"pnl",storeSubTab:"catalog",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,visitorProfiles:null,visitorProfileFilter:"all",visitorProfileSearch:"",visitorProfilesLoading:!1,visitorProfilesError:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,endsAt:null,itemNames:[],itemDisplayPrices:{},seasonalItems:[],updatedAt:null},hiveEventSaleDirty:!1,hiveSaleSearch:"",hiveSeasonalSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:10,total:0,totalPages:1},txLoading:!1,opExpPage:1,ledgerEntries:[],ledgerPagination:{page:1,limit:10,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1,orderPage:1,liveNowPage:1,liveFrequentPage:1,visitorProfilePage:1,hiveCatalogPage:1,vouchersPage:1,accountsPage:1},W0=null,Gu=0,un=null;function wn(i){try{let n=new URL(i,window.location.origin),u=n.pathname.replace(/\/+$/,"")||"/",I=n.searchParams.get("id"),O="home",x=null;if(u.startsWith("/orders"))O="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))O="live";else if(u.startsWith("/finance"))O="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))O="finance",x="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))O="store";return{tab:O,orderId:I,financeSubTab:x}}catch{return{tab:"home",orderId:null,financeSubTab:null}}}var Cn=!1,d0=0;function $I(i){return i==="home"?"/":`/${i}`}function VI(i=null){return{zwushVault:!0,tab:g.activeTab||"home",financeSubTab:g.financeSubTab||"pnl",liveSubTab:g.liveSubTab||"live",storeSubTab:g.storeSubTab||"catalog",orderFilter:g.orderFilter||"ALL",selectedOrderId:g.selectedOrderId||null,overlay:i}}function zI(i,n){if(!i||!n||!i.zwushVault||!n.zwushVault)return!1;return i.tab===n.tab&&i.financeSubTab===n.financeSubTab&&i.liveSubTab===n.liveSubTab&&i.storeSubTab===n.storeSubTab&&i.orderFilter===n.orderFilter&&i.selectedOrderId===n.selectedOrderId&&i.overlay===n.overlay}function In(i=null,{replace:n=!1}={}){if(typeof window==="undefined"||!window.history?.pushState)return;let u=VI(i),I=$I(u.tab),O=window.history.state;if(n||i===null&&O?.zwushVault&&O.overlay){if(i===null&&O?.overlay==="modal")d0=0;window.history.replaceState(u,"",I);return}if(i==="modal"&&O?.zwushVault&&O.overlay==="menu"){d0=1,window.history.replaceState(u,"",I);return}if(i===null&&zI(O,u))return;if(i==="modal")d0+=1;window.history.pushState(u,"",I)}function R0(i){if(typeof window==="undefined"||!window.history?.back)return;let n=window.history.state;if(!n?.zwushVault||n.overlay!==i){if(i==="modal")d0=0;return}if(i==="modal"){let u=Math.max(1,d0);if(d0=0,Cn=!0,u>1&&typeof window.history.go==="function")window.history.go(-u);else window.history.back();return}Cn=!0,window.history.back()}async function j0({quiet:i=!1}={}){if(!g.authenticated)return;if(un)return un;return un=(async()=>{try{let n=[$0(S)];if(g.activeTab==="live"||g.activeTab==="home")n.push(T0(S)),n.push(L0(S));if(g.activeTab==="home"&&!g.visitorProfiles)n.push(H0(S));if(g.activeTab==="live"&&g.liveSubTab==="profiles")n.push(H0(S));if(g.activeTab==="store"||g.activeTab==="home"||g.accounts.length===0)n.push(o(S));if(g.activeTab==="home"||g.activeTab==="finance")n.push(D0(S));if(g.activeTab==="finance")n.push(t0(S)),n.push(Q0(S));else if(g.ledgerEntries.length===0)n.push(Q0(S));await Promise.allSettled(n),Gu=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,I=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),O=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open"),x=g.activeTab==="store"&&(g.storeSubTab||"catalog")==="promos"&&Boolean(g.hiveEventSaleDirty);if(g.authenticated&&!(i&&(I||O||x)))D()}catch(n){if(!i)C(n?.message||"Failed syncing data","error")}finally{un=null}})(),un}async function wu(){v();try{await U("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}g.authenticated=!1,g.pinDigits="",g.pinError="",D(),C("Vault locked","info")}function Cu(){if(!g.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${X.bell}</div>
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
    `}var yI='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function _u(i){let n=Math.max(4,Math.min(8,Number(i)||0));return Array.from({length:n},(u,I)=>{let O=I<i;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${O?"var(--accent)":"var(--border-strong)"};background:${O?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function Wu(i){if(!i)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${c(i)}</div>`}function NI(){let i=g.pinDigits.length,n=i>=4&&i<=8&&!g.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${Cu()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${Vn(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${_u(i)}
            </div>

            <div id="pin-error-slot" style="${g.pinError?"":"display:none;"}">${Wu(g.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let I=g.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${I}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${I}>${yI}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${I}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${g.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function o0(){if(typeof document==="undefined")return;let i=document.getElementById("pin-lock-view");if(!i){D();return}let n=g.pinDigits.length,u=n>=4&&n<=8&&!g.pinSubmitting,I=i.querySelector("#pin-dots");if(I)I.innerHTML=_u(n);let O=i.querySelector("#pin-error-slot");if(O)O.style.display=g.pinError?"":"none",O.innerHTML=Wu(g.pinError);i.querySelectorAll("[data-pin-key]").forEach((h)=>{h.disabled=Boolean(g.pinSubmitting)});let x=i.querySelector("#btn-pin-submit");if(x)x.disabled=!u,x.textContent=g.pinSubmitting?"Verifying...":"Unlock Vault"}function AI(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${Vn(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function Hu(){if(g.pinSubmitting)return;if(!/^\d{4,8}$/.test(g.pinDigits)){g.pinError="PIN must be 4 to 8 digits",o0();return}g.pinSubmitting=!0,g.pinError="",o0();try{await U("/api/admin/auth/login",{pin:g.pinDigits},{skipAuthRedirect:!0}),g.authenticated=!0,g.pinDigits="",g.pinError="",g.pinSubmitting=!1,D(),await j0({quiet:!0}),D(),C("Zwush Vault unlocked","success")}catch(i){g.pinSubmitting=!1,g.pinDigits="",g.pinError=i?.message||"Invalid PIN",o0()}}function EI(i){let n=Number(i)||0;if(Math.abs(n)>=1e6)return`${n<0?"-":""}Rp ${(Math.abs(n)/1e6).toFixed(2)}M`;if(Math.abs(n)>=1000)return`${n<0?"-":""}Rp ${Math.round(Math.abs(n)/1000)}k`;return _(n)}var en=new Map,Tn="",Hn="",Gn="",an=!1,l0=null;function kI(i){if(!i)return;i.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(u)en.set(u,n.scrollLeft||0)})}function YI(i){if(!i)return;i.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(!u)return;let I=en.get(u);if(typeof I==="number"&&I>0)n.scrollLeft=I;let O=n.querySelector('.is-active, [aria-selected="true"], [aria-pressed="true"]');if(O&&typeof n.getBoundingClientRect==="function"&&typeof O.getBoundingClientRect==="function"){let x=n.getBoundingClientRect(),h=O.getBoundingClientRect();if(x.width>0&&h.width>0){let $=h.left<x.left+8,V=h.right>x.right-8;if($||V){let f=n.scrollLeft+(h.left-x.left)-(x.width-h.width)/2;n.scrollLeft=Math.max(0,f),en.set(u,n.scrollLeft)}}}})}function gI(i){let n=a0(g.orders),u=g.presence?.totalOnline||0,I=g.accountsSummary?.totalTokens??0,O=X0()==="light",h=g0(g)?.bankBalance||0,$=g.activeTab,V=`${g.activeTab}:${g.financeSubTab}:${g.storeSubTab}:${g.liveSubTab}`,f=g.activeTab==="store",s=g.mobileMenuOpen||f?"menu":g.activeTab,y=Boolean(Tn&&Tn!==$),E=Boolean(!y&&Hn&&Hn!==V),A=Boolean(Gn&&Gn!==s),Y=Boolean(!an&&g.mobileMenuOpen);Tn=$,Hn=V,Gn=s,an=Boolean(g.mobileMenuOpen);let W=[{key:"home",label:"Home",icon:X.home},{key:"orders",label:"Orders",icon:X.orders,badge:n,badgeTone:"warning"},{key:"finance",label:"Finance",icon:X.finance},{key:"live",label:"Live",icon:X.live,badge:u,badgeTone:"success",pulse:u>0},{key:"store",label:"Store",icon:X.store}],H=[{key:"home",label:"Home",icon:X.home},{key:"orders",label:"Orders",icon:X.orders,badge:n},{key:"finance",label:"Finance",icon:X.finance},{key:"live",label:"Live",icon:X.live,pulse:u>0},{key:"menu",label:"Menu",icon:g.mobileMenuOpen?X.close:X.menu}],w=g.activeTab==="home"?hu(S):g.activeTab==="orders"?li(S):g.activeTab==="live"?ai(S):g.activeTab==="finance"?Li(S):gu(S);if(i.innerHTML=`
      <div class="vault-shell-bg">
        ${Cu()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${Vn(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.15;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11px;color:var(--text-muted);">
                  ${G(I)} tok &middot; <span style="color:${g.maintenance?.active?"var(--danger)":"var(--accent-text)"};font-weight:700;">${g.maintenance?.active?"MAINTENANCE":"LIVE"}</span>
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Desktop navigation">
              ${W.map((d)=>{let z=g.activeTab===d.key;return`
                        <button type="button" data-nav="${d.key}" class="btn btn-sm btn-pill ${z?"btn-primary":"btn-ghost"}" style="gap:6px;">
                          ${d.icon}<span>${d.label}</span>
                          ${d.badge?`<span class="mono" style="padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:800;${z?"background:rgba(0,0,0,0.18);color:inherit;":d.badgeTone==="success"?"background:var(--success-soft);color:var(--success);":"background:var(--warning-soft);color:var(--warning);"}">${d.badge}</span>`:d.pulse?`<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:999px;background:${z?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div class="desktop-only" style="align-items:center;gap:6px;">
              <button type="button" data-global-quicklog class="btn btn-sm btn-pill" style="background:var(--accent-soft);color:var(--accent-text);">
                ${X.plus}<span>Log</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${O?X.moon:X.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;color:var(--danger);" title="Lock Vault" aria-label="Lock Vault">
                ${X.lock}
              </button>
            </div>

            <div class="mobile-only" style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="finance" class="badge badge-accent mono" style="padding:5px 10px;font-size:11.5px;">
                ${c(EI(h))}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main${y?" is-entering":""}">${w}</main>

        <div id="mobile-nav-root" class="mobile-only">
          ${g.mobileMenuOpen?`<div class="vault-mobile-menu${Y?" is-opening":""}" role="menu" aria-label="More options">
                       <button type="button" data-nav="store" class="vault-mobile-menu-item ${f?"is-active":""}" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${X.store}<span>Store &amp; Settings</span></span>
                         <span class="mono" style="font-size:11px;color:var(--text-muted);">${G(I)} tok</span>
                       </button>
                       <button type="button" data-global-quicklog class="vault-mobile-menu-item" style="color:var(--accent-text);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${X.plus}<span>Quick Log Entry</span></span>
                         <span style="font-size:11px;color:var(--text-muted);">Cash / Stock</span>
                       </button>
                       <div style="height:1px;background:var(--border);margin:4px 6px;"></div>
                       <button type="button" id="btn-mobile-theme-toggle" class="vault-mobile-menu-item" style="color:var(--text-secondary);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${O?X.moon:X.sun}<span>${O?"Dark Mode":"Light Mode"}</span></span>
                       </button>
                       <button type="button" id="btn-mobile-lock-session" class="vault-mobile-menu-item" style="color:var(--danger);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${X.lock}<span>Lock Vault (PIN)</span></span>
                       </button>
                     </div>`:""}

          <nav class="vault-floating-dock" aria-label="Primary navigation">
            ${H.map((d)=>{let z=d.key==="menu",N=z?g.mobileMenuOpen||f:!g.mobileMenuOpen&&g.activeTab===d.key;return`
                      <button
                        type="button"
                        class="vault-dock-btn${N?" is-active":""}${N&&A?" is-popping":""}"
                        ${z?`data-dock-menu="1" aria-expanded="${g.mobileMenuOpen?"true":"false"}"`:`data-nav="${d.key}"`}
                      >
                        <span class="vault-dock-icon" style="position:relative;display:inline-flex;line-height:1;">
                          ${d.icon}
                          ${d.badge?`<span style="position:absolute;top:-5px;right:-10px;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:var(--warning);color:#111;font-size:9.5px;font-weight:900;display:flex;align-items:center;justify-content:center;">${d.badge}</span>`:""}
                          ${d.pulse?`<span class="live-pulse-dot" style="position:absolute;top:-2px;right:-6px;width:7px;height:7px;border-radius:999px;background:${N?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </span>
                        <span style="line-height:1;">${d.label}</span>
                      </button>
                    `}).join("")}
          </nav>
        </div>
      </div>
    `,YI(i),E)i.querySelector('[data-anim-panel="subtab"]')?.classList.add("zw-panel-enter"),l0=null;else if(l0)i.querySelector(`[data-anim-panel="${l0}"]`)?.classList.add("zw-panel-enter"),l0=null;if(g.activeTab==="home")W0=xu(i,S);else if(g.activeTab==="orders")W0=ri(i,S);else if(g.activeTab==="live")W0=nu(i,S);else if(g.activeTab==="finance")W0=oi(i,S);else if(g.activeTab==="store")W0=Tu(i,S)}function D(){let i=document.getElementById("app-root");if(!i)return;if(kI(i),W0)W0(),W0=null;if(g.checkingAuth){i.innerHTML=AI();return}if(!g.authenticated){Tn="",Hn="",Gn="",an=!1,l0=null,i.innerHTML=NI();return}gI(i)}function A0(i,n=null){let u=typeof n==="string"?{orderId:n}:n&&typeof n==="object"?n:{};v({fromPopstate:!0});let I=i==="ledger"?"finance":i;if(g.activeTab=I,g.mobileMenuOpen=!1,i==="ledger")g.financeSubTab="ledger";if(u.financeSubTab)g.financeSubTab=u.financeSubTab;if(u.storeSubTab)g.storeSubTab=u.storeSubTab;if(u.liveSubTab)g.liveSubTab=u.liveSubTab;if(u.orderFilter)g.orderFilter=u.orderFilter;if(u.orderId)g.selectedOrderId=u.orderId;if(!u.fromPopstate)In(null,{replace:Boolean(u.replace)});if(D(),window.scrollTo({top:0,behavior:"smooth"}),g.authenticated)j0({quiet:!0})}var S={state:g,render:D,lockVault:wu,navigateTo:A0,pushHistoryState:()=>In(null),markPanelChange:(i)=>{l0=i||null},refreshDashboardData:j0};function TI(){let i=typeof window!=="undefined"?window.scrollY||0:0;if(typeof window!=="undefined")window.addEventListener("popstate",(n)=>{if(Cn){Cn=!1;return}if(p0()){if(d0=Math.max(0,d0-1),Ni(),!p0()&&n.state?.zwushVault&&n.state.overlay==="menu")g.mobileMenuOpen=!0,D();return}if(g.mobileMenuOpen){g.mobileMenuOpen=!1,D();return}if(!g.authenticated)return;let u=n.state?.zwushVault?n.state:null;if(u)g.activeTab=u.tab||"home",g.financeSubTab=u.financeSubTab||"pnl",g.liveSubTab=u.liveSubTab||"live",g.storeSubTab=u.storeSubTab||"catalog",g.orderFilter=u.orderFilter||"ALL",g.selectedOrderId=u.selectedOrderId||null,g.mobileMenuOpen=u.overlay==="menu";else{let I=wn(window.location.href);if(g.activeTab=I.tab||"home",I.financeSubTab)g.financeSubTab=I.financeSubTab;if(I.orderId)g.selectedOrderId=I.orderId;g.mobileMenuOpen=!1}D(),j0({quiet:!0})}),window.addEventListener("scroll",()=>{let n=document.getElementById("vault-topbar-wrap");if(!n)return;let u=window.scrollY||0,I=u-i;if(g.mobileMenuOpen||u<=32||I<-4)n.classList.remove("is-hidden");else if(I>6&&u>64)n.classList.add("is-hidden");i=u},{passive:!0});document.addEventListener("click",(n)=>{let u=n.target,I=u.closest("[data-pin-key]");if(I&&!g.authenticated){if(g.pinSubmitting)return;let f=I.getAttribute("data-pin-key");if(g.pinError="",f==="Clear")g.pinDigits="";else if(f==="Back")g.pinDigits=g.pinDigits.slice(0,-1);else if(/^\d$/.test(f)&&g.pinDigits.length<8)g.pinDigits+=f;o0();return}if(u.closest("#btn-pin-submit")&&!g.authenticated){Hu();return}if(u.closest("#btn-push-banner-close")){g.pushBanner=null,D();return}if(u.closest("#btn-push-banner-open")){let f=g.pushBanner;if(g.pushBanner=null,f?.url){let{tab:s,orderId:y,financeSubTab:E}=wn(f.url);A0(s,{orderId:y||f.orderId||null,financeSubTab:E})}else if(f?.orderId)A0("orders",{orderId:f.orderId});else A0("orders");return}if(u.closest("[data-dock-menu]")&&g.authenticated){let f=!g.mobileMenuOpen;if(g.mobileMenuOpen=f,f)In("menu");else R0("menu");D();return}if(u.closest("[data-global-quicklog]")&&g.authenticated){g.mobileMenuOpen=!1,D(),_0(S,"COIN_SALE");return}if(u.closest("#btn-theme-toggle")||u.closest("#btn-mobile-theme-toggle")){let f=g.mobileMenuOpen;if(g.mobileMenuOpen=!1,f)R0("menu");ki(),D();return}if(u.closest("#btn-lock-session")||u.closest("#btn-mobile-lock-session")){let f=g.mobileMenuOpen;if(g.mobileMenuOpen=!1,f)R0("menu");wu();return}let O=u.closest("[data-nav-finance-subtab]");if(O&&g.authenticated){A0("finance",{financeSubTab:O.getAttribute("data-nav-finance-subtab")});return}let x=u.closest("[data-nav-store-subtab]");if(x&&g.authenticated){A0("store",{storeSubTab:x.getAttribute("data-nav-store-subtab")});return}let h=u.closest("[data-nav-live-subtab]");if(h&&g.authenticated){A0("live",{liveSubTab:h.getAttribute("data-nav-live-subtab")});return}let $=u.closest("[data-nav-order-id]");if($&&g.authenticated){A0("orders",{orderId:$.getAttribute("data-nav-order-id")});return}let V=u.closest("[data-nav]");if(V&&g.authenticated){let f=V.getAttribute("data-nav"),s=V.getAttribute("data-nav-order-filter")||null;if(f)A0(f,{orderFilter:s});return}if(g.mobileMenuOpen&&!u.closest("#mobile-nav-root"))g.mobileMenuOpen=!1,R0("menu"),D()}),document.addEventListener("keydown",(n)=>{if(!g.checkingAuth&&!g.authenticated){if(n.ctrlKey||n.metaKey||n.altKey||g.pinSubmitting)return;if(/^\d$/.test(n.key)&&g.pinDigits.length<8)g.pinDigits+=n.key,g.pinError="",o0();else if(n.key==="Backspace")n.preventDefault(),g.pinDigits=g.pinDigits.slice(0,-1),o0();else if(n.key==="Escape")g.pinDigits="",o0();else if(n.key==="Enter"&&g.pinDigits.length>=4)n.preventDefault(),Hu()}else if(n.key==="Escape"&&g.mobileMenuOpen)g.mobileMenuOpen=!1,R0("menu"),D()}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&g.authenticated&&Date.now()-Gu>sI)j0({quiet:!0})})}function HI(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(i)=>{if(i.data?.type==="ZWUSH_NAVIGATE"&&i.data.url){let{tab:n,orderId:u,financeSubTab:I}=wn(i.data.url);A0(n,{orderId:u,financeSubTab:I})}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if(g.pushBanner={title:n.data.title||"Zwush Vault Notification",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},g.authenticated)j0({quiet:!0});else D()})}catch{}}async function GI(){Ei();let i=wn(window.location.href);if(g.activeTab=i.tab,i.financeSubTab)g.financeSubTab=i.financeSubTab;if(i.orderId)g.selectedOrderId=i.orderId;In(null,{replace:!0}),yi({onModalOpen:()=>In("modal"),onModalClose:()=>R0("modal")}),zi(()=>{if(v({fromPopstate:!0}),g.authenticated)g.authenticated=!1,g.mobileMenuOpen=!1,g.pinDigits="",g.pinError="Session expired or locked. Enter PIN to continue.",D()}),TI(),HI(),D();try{let n=await Q("/api/admin/auth/session",{skipAuthRedirect:!0});g.authenticated=Boolean(n?.authenticated)}catch{g.authenticated=!1}finally{g.checkingAuth=!1}if(D(),g.authenticated)await j0({quiet:!0}),D();setInterval(()=>{if(document.visibilityState==="visible"&&g.authenticated)j0({quiet:!0})},fI)}if(typeof window!=="undefined"&&typeof document!=="undefined")GI();export{NI as renderPinLockView,_u as renderPinDotsHtml};
