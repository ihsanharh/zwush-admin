var jn=null;function f2(I){jn=typeof I==="function"?I:null}async function On(I,n={}){let{method:u="GET",headers:i={},body:O,skipAuthRedirect:f=!1,fetcher:h=globalThis.fetch}=n,k=new Headers(i);if(!k.has("Accept"))k.set("Accept","application/json");let H=O;if(O!==void 0&&O!==null&&typeof O==="object"&&!(O instanceof FormData)&&!(O instanceof ArrayBuffer)&&!ArrayBuffer.isView(O)&&!(O instanceof Blob)){if(!k.has("Content-Type"))k.set("Content-Type","application/json");H=JSON.stringify(O)}let y=await h(I,{method:u,headers:k,body:H,credentials:"same-origin"}),N=await y.json().catch(()=>null);if(y.status===401&&!f&&jn)jn(N);if(!y.ok){let z=N&&typeof N.message==="string"&&N.message||`Request failed (${y.status})`,E=new Error(z);throw E.status=y.status,E.code=N&&N.code||"HTTP_ERROR",E.data=N,E}return N??{}}function D(I,n={}){return On(I,{...n,method:"GET"})}function Q(I,n,u={}){return On(I,{...u,method:"POST",body:n})}function e(I,n,u={}){return On(I,{...u,method:"PATCH",body:n})}function Y0(I,n={}){return On(I,{...n,method:"DELETE"})}function V(I){return String(I??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(I){let n=Math.round(Number(I)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function X(I){return Number(I||0).toLocaleString("id-ID")}function M(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function x0(I){if(!I)return"";let n=new Date(I);if(Number.isNaN(n.getTime()))return"";let u=(i)=>String(i).padStart(2,"0");return`${n.getFullYear()}-${u(n.getMonth()+1)}-${u(n.getDate())}T${u(n.getHours())}:${u(n.getMinutes())}`}function k0(I){if(!I)return"Never";let n=new Date(I).getTime();if(Number.isNaN(n))return String(I);let u=Math.max(0,Math.floor((Date.now()-n)/1000));if(u<60)return"just now";let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}var C={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>',menu:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>'};function $n(I=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${I}" height="${I}" style="width:${I}px;height:${I}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var CI={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function a(I){let n=String(I||"").toUpperCase(),u=CI[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${V(u.label)}</span>`}function U(I,n,u,i,O=null){let f=typeof I==="object"&&I!==null?I:{id:I,options:n||[],value:u,action:i,openSelectId:O},{id:h,options:k=[],value:H,action:$="",placeholder:y="Select...",openSelectId:N=null}=f,z=k.find((A)=>String(A.value)===String(H))||k[0]||null,E=N===h;return`
      <div class="zw-select" data-zw-select="${V(h)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${V(h)}" aria-haspopup="listbox" aria-expanded="${E?"true":"false"}">
          <span class="truncate" data-zw-label>${V(z?z.label:y)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${E?"is-open":""} zwush-popover">
          ${k.map((A)=>{let Y=String(A.value)===String(H);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${Y?"true":"false"}"
                      class="zw-option ${Y?"is-selected":""}"
                      data-zw-action="${V($)}"
                      data-zw-val="${V(A.value)}"
                    >
                      <span class="truncate">${V(A.label)}</span>
                      ${Y?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function P(I,n,u=""){let i=typeof I==="object"&&I!==null?I:{id:I,checked:n,label:u},{id:O="",checked:f=!1,label:h="",action:k="",disabled:H=!1,extraAttr:$=""}=i,y=Boolean(f);return`
      <button
        type="button"
        ${O?`id="${V(O)}"`:""}
        role="switch"
        aria-checked="${y?"true":"false"}"
        aria-label="${V(h)}"
        class="zw-switch"
        ${k?`data-zw-switch="${V(k)}"`:""}
        ${H?"disabled":""}
        ${$}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function d(I,n,u){let i=Array.isArray(I)?{options:I,value:n,action:u}:I||{},{options:O=[],value:f,action:h="pill",size:k="sm",className:H=""}=i,$=k==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${V(H)}" role="group">
        ${O.map((y)=>{let N=String(y.value)===String(f);return`
                  <button
                    type="button"
                    aria-pressed="${N?"true":"false"}"
                    class="btn ${$} btn-pill ${N?"btn-primary":"btn-secondary"}"
                    data-pill-action="${V(h)}"
                    data-pill-val="${V(y.value)}"
                  >
                    ${V(y.label)}
                  </button>
                `}).join("")}
      </div>
    `}function s(I,n,u){if(!I)return;let i=`[data-pill-action="${n}"]`;I.querySelectorAll(i).forEach((O)=>{O.addEventListener("click",()=>{let f=O.getAttribute("data-pill-val");if(I.querySelectorAll(i).forEach((h)=>{let k=h===O;h.classList.toggle("btn-primary",k),h.classList.toggle("btn-secondary",!k),h.setAttribute("aria-pressed",k?"true":"false")}),typeof u==="function")u(f,O)})})}function p(I,n=1,u=10){let i=Array.isArray(I)?I:[],O=Math.max(1,Number(u)||10),f=i.length,h=Math.max(1,Math.ceil(f/O)),k=Math.min(h,Math.max(1,Math.floor(Number(n)||1))),H=(k-1)*O,$=Math.min(f,H+O);return{items:i.slice(H,$),page:k,pageSize:O,total:f,totalPages:h,startIdx:H,endIdx:$}}function UI(I,n){if(n<=5)return Array.from({length:n},(f,h)=>h+1);let u=[1],i=Math.max(2,Math.min(I-1,n-3)),O=Math.min(n-1,Math.max(I+1,4));if(i>2)u.push("...");for(let f=i;f<=O;f+=1)u.push(f);if(O<n-1)u.push("...");return u.push(n),u}function B({page:I=1,totalPages:n=1,total:u=0,pageSize:i=10,action:O="page",label:f="items",prevId:h="",nextId:k="",hideIfSingle:H=!1}={}){let $=Math.max(0,Number(u)||0),y=Math.max(1,Number(n)||1),N=Math.min(y,Math.max(1,Math.floor(Number(I)||1))),z=Math.max(1,Number(i)||10);if(H&&y<=1)return"";let E=$===0?0:(N-1)*z+1,A=$===0?0:Math.min($,N*z),Y=UI(N,y);return`
      <nav class="zw-pagination" aria-label="${V(f)} pagination">
        <span class="zw-pagination-meta mono">
          ${$===0?`0 ${V(f)}`:`Showing ${X(E)}&ndash;${X(A)} of ${X($)} ${V(f)}`}
        </span>
        <div class="zw-pagination-controls">
          <button
            type="button"
            ${h?`id="${V(h)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${V(O)}"
            data-page="${Math.max(1,N-1)}"
            ${N<=1?"disabled":""}
            aria-label="Previous page"
          >&lsaquo; Prev</button>
          ${Y.map((W)=>W==="..."?'<span class="zw-page-ellipsis" aria-hidden="true">&hellip;</span>':`<button
                           type="button"
                           class="zw-page-btn mono ${W===N?"is-active":""}"
                           data-page-action="${V(O)}"
                           data-page="${W}"
                           ${W===N?'aria-current="page"':""}
                         >${W}</button>`).join("")}
          <button
            type="button"
            ${k?`id="${V(k)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${V(O)}"
            data-page="${Math.min(y,N+1)}"
            ${N>=y?"disabled":""}
            aria-label="Next page"
          >Next &rsaquo;</button>
        </div>
      </nav>
    `}function H0(I,n,u){if(!I||typeof u!=="function")return;I.querySelectorAll(`[data-page-action="${n}"]`).forEach((i)=>{i.addEventListener("click",()=>{if(i.disabled)return;let O=Math.max(1,Number(i.getAttribute("data-page"))||1);u(O,i)})})}function l(I,n){if(!I)return()=>{};let u=(O=null)=>{I.querySelectorAll("[data-zw-select]").forEach((f)=>{if(O&&f.getAttribute("data-zw-select")===O)return;f.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),f.querySelector(".zw-popover")?.classList.remove("is-open")})},i=(O)=>{let f=O.target.closest("[data-zw-trigger]");if(f&&I.contains(f)){O.stopPropagation();let k=f.getAttribute("data-zw-trigger"),$=f.closest("[data-zw-select]")?.querySelector(".zw-popover"),y=!$?.classList.contains("is-open");u(y?k:null),f.setAttribute("aria-expanded",y?"true":"false"),$?.classList.toggle("is-open",y);return}let h=O.target.closest("[data-zw-action]");if(h&&I.contains(h)){let k=h.getAttribute("data-zw-action"),H=h.getAttribute("data-zw-val"),$=h.closest("[data-zw-select]");if($){let y=$.querySelector("[data-zw-label]"),N=h.querySelector("span")?.textContent||H;if(y)y.textContent=N;$.querySelectorAll(".zw-option").forEach((z)=>{let E=z===h;z.classList.toggle("is-selected",E),z.setAttribute("aria-selected",E?"true":"false")}),$.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),$.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n(k,H,h);return}if(!O.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",i),()=>document.removeEventListener("click",i)}var hn=null,fn=null,Kn={onModalOpen:null,onModalClose:null};function $2(I={}){Kn={onModalOpen:typeof I.onModalOpen==="function"?I.onModalOpen:null,onModalClose:typeof I.onModalClose==="function"?I.onModalClose:null}}function P0(){if(typeof document==="undefined")return!1;let I=document.getElementById("modal-root");return Boolean(I&&I.classList.contains("is-open"))}function V2(){if(!P0())return!1;let I=fn;if(typeof I==="function")return fn=null,I(),!0;return x({fromPopstate:!0}),!0}function x({fromPopstate:I=!1}={}){if(typeof document==="undefined")return;let n=P0();if(fn=null,hn)hn(),hn=null;let u=document.getElementById("modal-root");if(u)u.classList.remove("is-open"),u.innerHTML="";if(document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked"),n&&!I)Kn.onModalClose?.()}function S(I,n,{skipHistory:u=!1,pushEvenIfOpen:i=!1,onBack:O=null}={}){if(typeof document==="undefined")return;let f=P0();x({fromPopstate:!0});let h=document.getElementById("modal-root");if(!h)return;if(h.innerHTML=`<div class="modal-panel">${I}</div>`,h.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked"),fn=typeof O==="function"?O:null,(!f||i)&&!u)Kn.onModalOpen?.();let k=h.querySelector(".modal-panel"),H=(N)=>{if(N.target===h||N.target.closest("[data-modal-close]"))x()},$=(N)=>{if(N.key==="Escape")x()};h.addEventListener("click",H),document.addEventListener("keydown",$);let y=typeof n==="function"?n(k,x):null;hn=()=>{if(h.removeEventListener("click",H),document.removeEventListener("keydown",$),typeof y==="function")y()}}function R({title:I,message:n,confirmLabel:u="Confirm",confirmTone:i="btn-primary",noteLabel:O="",notePlaceholder:f="",noteRequired:h=!1,defaultNote:k="",showSilentToggle:H=!1,defaultSilent:$=!1,onConfirm:y}){let N=Boolean($),z=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${V(I)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${V(n)}</p>`:""}
        ${O?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${V(O)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${V(k)}" placeholder="${V(f)}" ${h?"required":""} />
                   </label>`:""}
        ${H?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${P({id:"zw-confirm-silent",checked:N,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${V(i)}">${V(u)}</button>
        </div>
      </form>
    `;S(z,(E)=>{let A=E.querySelector("#zw-confirm-silent");if(A)A.addEventListener("click",()=>{N=!N,A.setAttribute("aria-checked",N?"true":"false")});let Y=E.querySelector("#zw-confirm-form"),W=E.querySelector("#zw-confirm-submit");Y?.addEventListener("submit",async(_)=>{_.preventDefault();let K=E.querySelector("#zw-confirm-note"),Z=K?K.value.trim():"";W.disabled=!0;try{await y({note:Z,silent:N}),x()}catch(G){q(G?.message||"Action failed","error"),W.disabled=!1}})})}function q(I,n="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let i=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",O=document.createElement("div");O.className="surface",O.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",O.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${i};flex-shrink:0;"></span><span>${V(I)}</span>`,u.appendChild(O),setTimeout(()=>{O.style.opacity="0",setTimeout(()=>O.remove(),200)},3200)}var xI={dark:"#121315",light:"#F2F3F7"};function F0(){if(typeof window==="undefined")return"dark";try{let I=window.localStorage?.getItem("zwush_admin_theme");if(I==="light"||I==="dark")return I}catch{}return"dark"}function z2(I){let n=I==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",n),u.style.colorScheme=n;let i=document.querySelector('meta[name="theme-color"]');if(i)i.setAttribute("content",xI[n])}return n}function Zn(I){let n=z2(I);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function y2(){return z2(F0())}function k2(){let I=F0()==="light"?"dark":"light";return Zn(I)}var Gn=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var I0=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67,costumeTokenRateIdr:Math.round(1141420)/100}),FI=Date.parse("2026-11-13T00:00:00+07:00"),TI=Date.parse("2026-12-12T00:00:00+07:00"),o=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),J0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),Vn=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),E2=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function i0(I){if(I===null||I===void 0||I==="")return Number.NaN;if(I instanceof Date)return I.getTime();if(typeof I==="number"){if(!Number.isFinite(I))return Number.NaN;return I<100000000000?I*1000:I}let n=String(I).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let u=Number(n);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(n)}function T0(I){let n=new Date(I+25200000),u=n.getUTCFullYear(),i=String(n.getUTCMonth()+1).padStart(2,"0"),O=String(n.getUTCDate()).padStart(2,"0"),f=String(n.getUTCHours()).padStart(2,"0");return{year:u,month:i,day:O,hour:f,ym:`${u}-${i}`,ymd:`${u}-${i}-${O}`}}function n0(I,n){if(!n||n<=0)return 0;return Math.round(I/n*1000)/10}function u0(I){if(!I||typeof I!=="object")return!0;let n=Number(I.tokenRateIdr)||0,u=Number(I.brlRateIdr)||0;if(n<=0)return!0;let i=Math.abs(n-1773.05)<0.05,O=u<=0||Math.abs(u-3120)<0.05;return i&&O}function H2(I){if(!I)return!1;if(String(I.description||"").toLowerCase().includes("costume"))return!0;let n=Number(I.tokensIn)||0,u=Number(I.minecoinsOut)||0;return n>0&&u/n>=250}function Qn(I){if(!I||u0(I))return{...I0,tryRateIdr:I?.tryRateIdr!==void 0&&I?.tryRateIdr!==null?Number(I.tryRateIdr):I0.tryRateIdr};let n=Number(I.minecoinRateIdr)||I0.minecoinRateIdr;return{brlRateIdr:Number(I.brlRateIdr)||I0.brlRateIdr,tryRateIdr:I.tryRateIdr!==void 0&&I.tryRateIdr!==null?Number(I.tryRateIdr):I0.tryRateIdr,minecoinRateIdr:n,tokenRateIdr:Number(I.tokenRateIdr)||I0.tokenRateIdr,costumeTokenRateIdr:Number(I.costumeTokenRateIdr)||Math.round(310*n*100)/100}}function B0(I=[],n=null){let u=Qn(n),i=Array.isArray(I)?I:[];if(i.length===0)return{...u,basis:"latest_default"};let O=i.map((E)=>({...E,_ts:i0(E?.occurredAt)})).filter((E)=>Number.isFinite(E._ts)).sort((E,A)=>A._ts-E._ts),f=O.find((E)=>E.type==="FX_DEPOSIT"&&String(E.fxCurrency||"").toUpperCase()==="BRL"&&Number(E.fxIn)>0&&(Number(E.cashOut)>0||Number(E.capitalCostIdr)>0)),h=f?Math.round((Number(f.cashOut)||Number(f.capitalCostIdr))/Number(f.fxIn)*100)/100:u.brlRateIdr,k=O.find((E)=>E.type==="MINECOIN_BUY"&&Number(E.minecoinsIn)>0),H=u.minecoinRateIdr;if(k){let A=O.filter((_)=>_.type==="MINECOIN_BUY"&&Number(_.minecoinsIn)>0&&k._ts-_._ts<=86400000&&k._ts-_._ts>=0),Y=0,W=0;for(let _ of A){let Z=String(_.fxCurrency||"").toUpperCase()==="BRL"&&Number(_.fxOut)>0?Number(_.fxOut)*h:Number(_.cashOut)>0?Number(_.cashOut):Number(_.capitalCostIdr)||0;if(Z>0)Y+=Z,W+=Number(_.minecoinsIn)}if(W>0&&Y>0)H=Math.round(Y/W*100)/100}let $=O.find((E)=>E.type==="TOKEN_CONVERT"&&Number(E.tokensIn)>0&&Number(E.minecoinsOut)>0&&!H2(E)),y=$?Math.round(Number($.minecoinsOut)*H/Number($.tokensIn)*100)/100:Math.round(5990*H/50*100)/100,N=O.find((E)=>E.type==="TOKEN_CONVERT"&&Number(E.tokensIn)>0&&Number(E.minecoinsOut)>0&&H2(E)),z=N?Math.round(Number(N.minecoinsOut)*H/Number(N.tokensIn)*100)/100:Math.round(310*H*100)/100;return{brlRateIdr:h,tryRateIdr:u.tryRateIdr,minecoinRateIdr:H,tokenRateIdr:y,costumeTokenRateIdr:z,basis:f||k||$||N?"latest_restock":"latest_default"}}function Cn(I){if(!I)return o.ERA3;let n=String(I.id||"").trim();if(I.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(Gn,n))return o.ERA1;let u=i0(I.createdAt);if(!Number.isFinite(u))return o.ERA3;if(u<FI)return o.ERA1;if(u<TI)return o.ERA2;return o.ERA3}function W0(I,n=null){let u=Cn(I),i=String(I?.id||"").trim(),O=Math.max(0,Number(I?.tokenCost)||0),f=Math.max(0,Math.round(Number(I?.totalNominal)||0)),h=0,k="era3_brazil",H="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(Gn,i))h=Gn[i],k="excel",H="Excel exact";else if(u.id==="ERA1")h=Math.round(O*1773.05),k="era1_turkey",H="Era 1 TRY rate";else if(u.id==="ERA2")h=Math.round(O*5950),k="era2_bundle",H="Rp 5.950/tok";else{let N=Number(n),z=Number.isFinite(N)&&N>0&&Math.abs(N-1773.05)>=0.05;h=Math.round(O*(z?N:4410.67)),k=z?"live_ledger":"era3_brazil",H=z?"Live ledger":"Rp 4.411/tok"}let $=f-h,y=n0($,f);return{era:u,tokens:O,revenueIdr:f,cogsIdr:h,profitIdr:$,marginPercent:y,source:k,sourceLabel:H}}function DI(I=[],n=null){let u={ERA1:{...o.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...o.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...o.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let H of Array.isArray(I)?I:[]){if(H?.status!=="SUCCESS")continue;let $=W0(H,n),y=u[$.era.id];if(!y)continue;y.salesCount+=1,y.tokensSold+=$.tokens,y.grossRevenue+=$.revenueIdr,y.capitalCost+=$.cogsIdr,y.grossProfit+=$.profitIdr}let i=[u.ERA1,u.ERA2,u.ERA3].map((H)=>({...H,marginPercent:n0(H.grossProfit,H.grossRevenue)})),O=(H)=>{let $=H.reduce((y,N)=>({salesCount:y.salesCount+N.salesCount,tokensSold:y.tokensSold+N.tokensSold,grossRevenue:y.grossRevenue+N.grossRevenue,capitalCost:y.capitalCost+N.capitalCost,grossProfit:y.grossProfit+N.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...$,marginPercent:n0($.grossProfit,$.grossRevenue)}},f=O([i[2]]),h=O([i[0],i[1]]),k=O(i);return{eras:i,activeTotal:f,archiveTotal:h,allTime:k}}function LI(I,n,u){let i=T0(u);if(n==="all")return I;if(n==="year")return I.filter((O)=>{let f=i0(O.createdAt);return Number.isFinite(f)&&T0(f).year===i.year});if(n==="month")return I.filter((O)=>{let f=i0(O.createdAt);return Number.isFinite(f)&&T0(f).ym===i.ym});if(n==="week"){let O=Date.parse(`${i.ymd}T00:00:00+07:00`)-518400000;return I.filter((f)=>{let h=i0(f.createdAt);return Number.isFinite(h)&&h>=O})}if(n==="day")return I.filter((O)=>{let f=i0(O.createdAt);return Number.isFinite(f)&&T0(f).ymd===i.ymd});return I}function MI(I,n,u=!1){let i=T0(n),O=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(I==="day")return`Today (${i.ymd})`;if(I==="week")return"Last 7 Days";if(I==="month")return`Month (${i.ym})`;if(I==="year")return`Year (${i.year}) · ${O}`;return O}function D0(I,n=[],u=[]){let i=Array.isArray(I?.accountWallets)?I.accountWallets:[],O=i.length>0?i.filter((_)=>_.status!=="RETIRED"&&_.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((_)=>_.status!=="RETIRED"&&_.status!=="BANNED"),f=Array.isArray(u)&&u.length>0?B0(u,I?.weightedRates):Qn(I?.weightedRates),h=I?.assetValuation,k=h&&Number.isFinite(Number(h.brlCount))?Math.round(Number(h.brlCount)*100)/100:Math.round(O.reduce((_,K)=>_+(Number(K.brl)||0),0)*100)/100,H=h&&Number.isFinite(Number(h.minecoinsCount))?Math.round(Number(h.minecoinsCount)):Math.round(O.reduce((_,K)=>_+(Number(K.minecoins)||0),0)),$=h&&Number.isFinite(Number(h.tokensCount))?Math.round(Number(h.tokensCount)):Math.round(O.reduce((_,K)=>_+(Number(K.tokens??K.tokenBalance)||0),0)),y=h&&Number.isFinite(Number(h.costumeTokensCount))?Math.round(Number(h.costumeTokensCount)):Math.round(O.reduce((_,K)=>_+(Number(K.costumeTokens)||0),0)),N=Math.round(k*f.brlRateIdr),z=Math.round(H*f.minecoinRateIdr),E=Math.round($*f.tokenRateIdr),A=Math.round(y*f.costumeTokenRateIdr),Y=$+y,W=E+A;return{activeAccountsCount:O.length,totalBrl:k,brlIdr:N,totalMinecoins:H,minecoinsIdr:z,totalTokens:$,tokensIdr:E,totalCostumeTokens:y,costumeTokensIdr:A,totalAllTokens:Y,totalAllTokensIdr:W,totalValueIdr:N+z+E+A,rates:f}}function N2(I=[]){let n=(Array.isArray(I)?I:[]).filter((f)=>f?.status==="SUCCESS"&&Cn(f).id==="ERA2").sort((f,h)=>(i0(h.createdAt)||0)-(i0(f.createdAt)||0)),u=n.reduce((f,h)=>f+Math.max(0,Number(h.tokenCost)||0),0),i=Math.ceil(u/20),O=n.map((f)=>{let h=Math.max(0,Number(f.tokenCost)||0),k=Math.round(h*5950);return{id:`win-${f.id}`,occurredAt:f.createdAt,type:"HIVE_SALE",description:`${f.itemName||"Hive Gift"} (${h} tok · COGS Rp ${k.toLocaleString("id-ID")})`,orderId:f.id,recipient:f.gamertag||null,accountName:f.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number(f.totalNominal)||0)),cashOut:k,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:h}});if(i>0)O.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${i} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${i} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:i*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:i*2740,minecoinsOut:i*2635,tokensIn:i*20,tokensOut:0});return O}function A2(I,n=[],u="all",i={}){let O=typeof i==="number"?{nowMs:i,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:i?.nowMs??Date.now(),brazilEraOnly:Boolean(i?.brazilEraOnly),ledgerEntries:Array.isArray(i?.ledgerEntries)?i.ledgerEntries:[]},{nowMs:f,brazilEraOnly:h,ledgerEntries:k}=O,H=(Array.isArray(n)?n:[]).filter((T)=>T?.status==="SUCCESS");if(H.length===0)return I;let $=I&&typeof I==="object"?I:{},y=k.length>0?B0(k,$.weightedRates):Qn($.weightedRates),N=k.length>0||!u0($.weightedRates)?y.tokenRateIdr:null,z=DI(H,N),E=Array.isArray($.categories)?$.categories.find((T)=>T.code==="HIVE"):null,A=Number(E?.salesCount)||0;if(!h&&A>H.length&&Number($.performance?.capitalCost)>0)return{...$,weightedRates:y,eraBreakdown:z,brazilEraOnly:h,eraReconciled:!0};let W=h?H.filter((T)=>Cn(T).id==="ERA3"):H,_=LI(W,u,f),K=0,Z=0,G=0,F=new Map;for(let T of _){let c=W0(T,N);K+=c.revenueIdr,Z+=c.cogsIdr,G+=1;let C0=i0(T.createdAt);if(!Number.isFinite(C0))continue;let U0=T0(C0),y0=u==="day"?`${U0.hour}:00`:u==="week"||u==="month"?U0.ymd.slice(5):U0.ym,un=F.get(y0)||{label:y0,revenue:0,netProfit:0,sales:0};un.revenue+=c.revenueIdr,un.netProfit+=c.profitIdr,un.sales+=1,F.set(y0,un)}let V0=(Array.isArray($.categories)?$.categories:[]).find((T)=>T.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},t=Number(V0.grossRevenue)||0,g0=Number(V0.capitalCost)||0,b0=Number(V0.salesCount)||0,Z0=Number($.performance?.opCost??$.opExpenses?.totalIdr)||0,G0=u==="all",Q0=K+(G0?t:0),z0=Z+(G0?g0:0),m=G+(G0?b0:0),r=Q0-z0,bn=r-Z0,XI=m>0?Math.round(Q0/m):0,sn=new Map;for(let T of Array.isArray($.monthlyMatrix)?$.monthlyMatrix:[])if(T?.month)sn.set(T.month,Number(T.opCost)||0);let Xn=new Map;for(let T of W){let c=i0(T.createdAt);if(!Number.isFinite(c))continue;let C0=T0(c).ym,U0=W0(T,N),y0=Xn.get(C0)||{month:C0,grossRevenue:0,capitalCost:0,opCost:sn.get(C0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};y0.grossRevenue+=U0.revenueIdr,y0.capitalCost+=U0.cogsIdr,y0.grossProfit+=U0.profitIdr,y0.sales+=1,Xn.set(C0,y0)}let qI=Array.from(Xn.values()).sort((T,c)=>c.month.localeCompare(T.month)).map((T)=>{let c=T.grossProfit-T.opCost;return{...T,netProfit:c,marginPercent:n0(c,T.grossRevenue)}}),ln=Array.from(F.values()).sort((T,c)=>T.label.localeCompare(c.label)),s0=h?z.activeTotal:z.allTime,In=s0.grossRevenue,on=s0.capitalCost,rn=s0.grossProfit,v0=In+t,jI=on+g0,an=s0.salesCount+b0,tn=v0-jI,KI=Number($.opExpenses?.totalIdr??Z0)||0,ZI=tn-KI,GI=[{code:"HIVE",label:"Hive Gifting",salesCount:s0.salesCount,grossRevenue:In,capitalCost:on,grossProfit:rn,marginPercent:n0(rn,In),revenueSharePercent:n0(In,v0)},{...V0,revenueSharePercent:n0(t,v0)}],b=$.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,costumeTokensCount:0,costumeTokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},QI=(Array.isArray($.accountWallets)?$.accountWallets:[]).filter((T)=>T.status!=="RETIRED"&&T.status!=="BANNED").reduce((T,c)=>T+(Number(c.costumeTokens)||0),0),en=Number.isFinite(Number(b.costumeTokensCount))?Math.max(0,Math.round(Number(b.costumeTokensCount))):Math.max(0,Math.round(QI)),n2=b.tokensIdr>0&&!u0($.weightedRates)?b.tokensIdr:Math.round((Number(b.tokensCount)||0)*y.tokenRateIdr),I2=b.costumeTokensIdr>0&&!u0($.weightedRates)?b.costumeTokensIdr:Math.round(en*y.costumeTokenRateIdr),u2=b.minecoinsIdr>0&&!u0($.weightedRates)?b.minecoinsIdr:Math.round((Number(b.minecoinsCount)||0)*y.minecoinRateIdr),i2=b.brlIdr>0&&!u0($.weightedRates)?b.brlIdr:Math.round((Number(b.brlCount)||0)*y.brlRateIdr),O2={...b,tokensIdr:n2,costumeTokensCount:en,costumeTokensIdr:I2,minecoinsIdr:u2,brlIdr:i2,totalIdr:n2+I2+u2+i2},h2=Number($.bankBalance)||0,qn=h2+O2.totalIdr;return{...$,weightedRates:y,assetValuation:O2,netWorth:qn,performance:{range:u,label:MI(u,f,h),grossRevenue:Q0,capitalCost:z0,opCost:Z0,grossProfit:r,netProfit:bn,marginPercent:n0(bn,Q0),salesCount:m,aov:XI},chartBuckets:ln.length>0?ln:$.chartBuckets||[],monthlyMatrix:qI,categories:GI,ratios:{...$.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:an>0?Math.round(v0/an):0,grossMargin:n0(tn,v0),netMargin:n0(ZI,v0),cashLiquidityRatio:qn>0?n0(h2,qn):$.ratios?.cashLiquidityRatio||0},eraBreakdown:z,brazilEraOnly:h,eraReconciled:!0}}var Un=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var Ln=new Set(["HIVE_SALE","REFUND_REVERSAL"]),J2=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Tn=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],_2=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_costume_1",label:"1 costume tok / 310 MC",tokens:1,minecoinsOut:310,description:"1 costume gift token (310 MC)"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],wI={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},L0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],Mn=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function SI(I={},n={},u=""){let i=[],O=String(u||"").trim();for(let f of Mn){let h=n[f.key];if(h===""||h===null||h===void 0)continue;let k=Math.round(Number(I?.[f.key])||0),H=Math.max(0,Math.round(Number(h)||0)),$=H-k;if($===0)continue;i.push({type:"BANK_ADJUSTMENT",description:O?`${O} (${f.label})`:`Balance Sync: ${f.label} -> ${j(H)}`,accountName:null,paymentChannel:f.key,cashIn:$>0?$:0,cashOut:$<0?Math.abs($):0})}return i}function gI(I,n="QRIS",u="BANK",i=""){let O=Math.round(Number(I)||0);if(O<=0)throw new Error("Transfer amount must be greater than Rp 0");let f=String(n||"QRIS").toUpperCase(),h=String(u||"BANK").toUpperCase();if(f===h)throw new Error("Source and destination channels must be different");let k=($)=>Mn.find((y)=>y.key===$)?.label||$,H=String(i||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${H} Out (${k(f)} -> ${k(h)})`,accountName:null,paymentChannel:f,cashIn:0,cashOut:O},{type:"BANK_ADJUSTMENT",description:`${H} In (${k(f)} -> ${k(h)})`,accountName:null,paymentChannel:h,cashIn:O,cashOut:0}]}var vI=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],PI=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],BI={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function L(I){let n=Math.round(Number(I)||0);return n>0?n:0}function yn(I){let n=Number(I)||0;return n>0?Math.round(n*100)/100:0}function xn(I,n){if(!I)return"-";return`${I>0?"+":"-"}${n(Math.abs(I))}`}function d0(I){if(!I)return"COIN_SALE";if(J2.some((n)=>n.id===I))return I;return wI[String(I).toLowerCase()]||"COIN_SALE"}function Dn(I){let n=d0(I);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function Y2(I,n){let u=d0(I);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function kn(I=[],n=[],u="filter"){let i=new Map;for(let h of[...I,...n]){let k=String(h?.gamertag||"").trim();if(!k||i.has(k.toLowerCase()))continue;i.set(k.toLowerCase(),{gamertag:k,status:String(h?.status||"ACTIVE").toUpperCase()})}let O=Array.from(i.values()).sort((h,k)=>{let H=h.status==="RETIRED"||h.status==="BANNED"?1:0,$=k.status==="RETIRED"||k.status==="BANNED"?1:0;if(H!==$)return H-$;return h.gamertag.localeCompare(k.gamertag)}),f=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let h of O){let k=h.status==="RETIRED"||h.status==="BANNED";f.push({value:h.gamertag,label:u==="filter"?`Account: ${h.gamertag}${k?` (${h.status})`:""}`:`${h.gamertag}${k?` (${h.status})`:""}`})}return f}function X2(I){let n=String(I||"").trim();if(!n)return;let u=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))u=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))u=n.replace(/\s+/,"T");let i=new Date(u);if(Number.isNaN(i.getTime()))throw new Error("Invalid date/time selected");return i.toISOString()}function wn(I){let n=String(I||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function dI(I,n={}){let u=d0(I),i=X2(n.backdate),O=wn(n.accountName),f=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,h=i?{occurredAt:i}:{};switch(u){case"COIN_SALE":{let k=String(n.itemName||"").trim()||"Minecoins",H=String(n.buyer||"").trim()||null,$=String(n.recipient||"").trim()||H,y=L(n.cashIn),N=L(n.cashOut),z=L(n.minecoinsIn),E=L(n.minecoinsOut),A=L(n.capitalCostIdr),Y=String(n.description||"").trim()||`${k}${H?` -> ${H}`:""}`;return{...h,type:"COIN_SALE",description:Y,buyer:H,recipient:$,itemName:k,accountName:O,paymentChannel:f||"QRIS",cashIn:y,cashOut:N,minecoinsIn:z,minecoinsOut:E,...N===0&&A>0?{capitalCostIdr:A}:{}}}case"FX_DEPOSIT":{let k=yn(n.fxIn),H=L(n.cashOut),$=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${k})`;return{...h,type:"FX_DEPOSIT",description:$,accountName:O,paymentChannel:f||"BANK",fxCurrency:"BRL",fxIn:k,cashOut:H}}case"MINECOIN_BUY":{let k=L(n.minecoinsIn),H=yn(n.fxOut),$=L(n.cashOut),y=String(n.description||"").trim()||`Buy ${X(k)} Minecoins`;return{...h,type:"MINECOIN_BUY",description:y,accountName:O,minecoinsIn:k,cashOut:$,fxCurrency:H>0?"BRL":null,fxOut:H}}case"TOKEN_CONVERT":{let k=L(n.tokensIn),H=L(n.minecoinsOut),$=String(n.description||"").trim()||`${k} gift tokens`;return{...h,type:"TOKEN_CONVERT",description:$,accountName:O,tokensIn:k,minecoinsOut:H}}case"GIVEAWAY":{let k=L(n.tokensOut),H=L(n.cashOut),$=L(n.capitalCostIdr),y=String(n.recipient||"").trim()||null,N=String(n.description||"").trim()||"Giveaway / Promo";return{...h,type:"GIVEAWAY",description:N,accountName:O,recipient:y,tokensOut:k,cashOut:H,...$>0?{capitalCostIdr:$}:{}}}case"OP_COST":{let k=L(n.cashOut),H=L(n.minecoinsOut),$=String(n.description||"").trim()||"OP Cost";return{...h,type:"OP_COST",description:$,accountName:O,paymentChannel:f,cashOut:k,minecoinsOut:H}}case"PRIVE":{let k=L(n.cashOut),H=String(n.description||"").trim()||"Prive Withdrawal";return{...h,type:"PRIVE",description:H,accountName:O,paymentChannel:f||"BANK",cashOut:k}}case"BANK_ADJUST":{let k=n.adjustKind||"CASHBACK_INTEREST",H=L(n.amount),$=k==="BANK_OUT",y=k==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":k==="BANK_IN"||k==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",N=y==="CAPITAL_INJECTION"?"Capital Injection":y==="BANK_ADJUSTMENT"?$?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...h,type:y,description:String(n.description||"").trim()||N,accountName:O,paymentChannel:f||"BANK",cashIn:$?0:H,cashOut:$?H:0}}case"TOKEN_WRITE_OFF":{let k=L(n.tokensOut),H=L(n.capitalCostIdr),$=String(n.description||"").trim()||"Token Write-Off";return{...h,type:"TOKEN_WRITE_OFF",description:$,accountName:O,tokensOut:k,...H>0?{capitalCostIdr:H}:{}}}}}function Fn(I,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${I.map((u)=>`<button type="button" data-${n}="${V(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${V(u.label)}</button>`).join("")}
      </div>
    `}function pI(I){let n=d0(I.mode),u=kn(I.accounts||[],I.wallets||[],"picker"),i=I.accountName||u.find((k)=>k.value!=="__NONE__")?.value||"__NONE__",O=I.paymentChannel||Dn(n),f=Number(I.rates?.tokenRateIdr)||I0.tokenRateIdr,h="";if(n==="COIN_SALE")h=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${Fn(Tn,"mc-preset")}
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
              ${U({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${U({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="FX_DEPOSIT")h=`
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
              ${U({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${U({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(n==="MINECOIN_BUY")h=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${Fn(Tn,"mc-preset")}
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
            ${U({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
        `;else if(n==="TOKEN_CONVERT")h=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${Fn(_2,"tok-preset")}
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
            ${U({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
        `;else if(n==="GIVEAWAY")h=`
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
            ${U({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${V(X(Math.round(f)))} / tok).
          </div>
        `;else if(n==="OP_COST")h=`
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
              ${U({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${U({id:"ql-account",options:u,value:I.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="PRIVE")h=`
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
            ${U({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let k=I.adjustKind||"CASHBACK_INTEREST";h=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${d({options:vI,value:k,action:"ql-adjust-kind"})}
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
            ${U({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
          </div>
        `}else if(n==="TOKEN_WRITE_OFF")h=`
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
              ${U({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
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
          ${J2.map((k)=>`<button type="button" data-ql-mode="${V(k.id)}" class="btn btn-sm btn-pill ${n===k.id?"btn-primary":"btn-secondary"}">${V(k.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${h}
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
    `}function cI(I,n,u){let i=(O,f)=>{let h=I.querySelector(O);if(h)h.value=String(f)};if(n==="COIN_SALE")if(i("#ql-item",u.itemName),i("#ql-cash-out",u.idrCost),u.fxOut>0)i("#ql-mc-in",0),i("#ql-mc-out",u.minecoins);else i("#ql-mc-in",u.minecoins),i("#ql-mc-out",u.minecoins),i("#ql-cap-cost","");else if(n==="MINECOIN_BUY")i("#ql-mc-in",u.minecoins),i("#ql-cash-out",u.idrCost),i("#ql-fx-out",u.fxOut),i("#ql-desc",u.fxOut>0?`Buy ${X(u.minecoins)} Minecoins (BRL)`:`Buy ${X(u.minecoins)} Minecoins`)}function RI(I,n){let u=(i,O)=>{let f=I.querySelector(i);if(f)f.value=String(O)};u("#ql-tok-in",n.tokens),u("#ql-mc-out",n.minecoinsOut),u("#ql-desc",n.description)}function _0(I,n="COIN_SALE"){let{state:u}=I,i=d0(n),f=kn(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((H)=>H.value!=="__NONE__")?.value||"__NONE__",h={mode:i,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:Y2(i,f),paymentChannel:Dn(i),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},k=()=>{let H=pI(h);S(H,($)=>{let y=l($,(E,A)=>{if(E==="ql-set-account")h.accountName=A;if(E==="ql-set-channel")h.paymentChannel=A});s($,"ql-adjust-kind",(E)=>{h.adjustKind=E;let A=$.querySelector("#ql-desc");if(A){let Y={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};A.value=Y[E]||A.value}}),$.querySelector("#ql-set-now")?.addEventListener("click",()=>{let E=x0(new Date().toISOString()),A=$.querySelector("#ql-backdate");if(A)A.value=E;h.backdate=E}),$.querySelectorAll("[data-ql-mode]").forEach((E)=>{E.addEventListener("click",()=>{h.mode=d0(E.getAttribute("data-ql-mode")),h.backdate=$.querySelector("#ql-backdate")?.value||"",h.paymentChannel=Dn(h.mode),h.accountName=Y2(h.mode,f),k()})}),$.querySelectorAll("[data-mc-preset]").forEach((E)=>{E.addEventListener("click",()=>{let A=Tn.find((Y)=>Y.id===E.getAttribute("data-mc-preset"));if(!A)return;if(cI($,h.mode,A),h.mode==="COIN_SALE"&&A.fxOut>0){let Y=Number(h.rates?.minecoinRateIdr)||I0.minecoinRateIdr,W=$.querySelector("#ql-cap-cost");if(W)W.value=String(Math.round(A.minecoins*Y))}q(`Applied ${A.label}`,"info")})}),$.querySelectorAll("[data-tok-preset]").forEach((E)=>{E.addEventListener("click",()=>{let A=_2.find((Y)=>Y.id===E.getAttribute("data-tok-preset"));if(!A)return;RI($,A),q(`Applied ${A.label}`,"info")})});let N=$.querySelector("#ql-form"),z=$.querySelector("#ql-submit");return N?.addEventListener("submit",async(E)=>{E.preventDefault();let A=(W)=>$.querySelector(W)?.value??"",Y;try{Y=dI(h.mode,{accountName:h.accountName,paymentChannel:h.paymentChannel,adjustKind:h.adjustKind,backdate:A("#ql-backdate"),buyer:A("#ql-buyer"),itemName:A("#ql-item"),description:A("#ql-desc"),recipient:A("#ql-recipient"),cashIn:A("#ql-cash-in"),cashOut:A("#ql-cash-out"),fxIn:A("#ql-fx-in"),fxOut:A("#ql-fx-out"),minecoinsIn:A("#ql-mc-in"),minecoinsOut:A("#ql-mc-out"),tokensIn:A("#ql-tok-in"),tokensOut:A("#ql-tok-out"),capitalCostIdr:A("#ql-cap-cost"),amount:A("#ql-amount")})}catch(W){q(W?.message||"Invalid input","error");return}if(Y.type==="GIVEAWAY"&&Y.tokensOut<=0&&Y.cashOut<=0){q("Enter tokens out or cash out for giveaway","error");return}if(Y.type==="OP_COST"&&Y.cashOut<=0&&Y.minecoinsOut<=0){q("Enter cash out or minecoins out for OP cost","error");return}z.disabled=!0;try{let W=await Q("/api/admin/ledger",Y);x();let _=W?.entry?.orderId||W?.entry?.type||"Entry";if(q(`Saved ${_}`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){q(W?.message||"Failed saving ledger entry","error"),z.disabled=!1}}),y})};k()}var mI=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],bI=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],sI=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function zn(I){let n=String(I??"").trim();if(!n||n==="__NONE__")return null;return n}function lI(I={}){let n=String(I.description??"").trim();if(!n)throw new Error("Description is required");let u=X2(I.occurredAt),i=String(I.type??"").trim().toUpperCase(),O=String(I.paymentChannel??"").trim().toUpperCase(),f=String(I.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...i?{type:i}:{},description:n,orderId:zn(I.orderId),accountName:wn(I.accountName),paymentChannel:!O||O==="__NONE__"?null:O,cashIn:L(I.cashIn),cashOut:L(I.cashOut),fxCurrency:!f||f==="__NONE__"?null:f,fxIn:yn(I.fxIn),fxOut:yn(I.fxOut),minecoinsIn:L(I.minecoinsIn),minecoinsOut:L(I.minecoinsOut),tokensIn:L(I.tokensIn),tokensOut:L(I.tokensOut),capitalCostIdr:L(I.capitalCostIdr),buyer:zn(I.buyer),recipient:zn(I.recipient),itemName:zn(I.itemName)}}function oI(I={}){let n=kn(I.accounts||[],I.wallets||[],"picker"),u=wn(I.accountName);if(u&&!n.some((H)=>H.value===u))n.push({value:u,label:u});let i=u||"__NONE__",O=I.paymentChannel?String(I.paymentChannel).toUpperCase():"__NONE__",f=I.fxCurrency?String(I.fxCurrency).toUpperCase():"__NONE__",h=I.occurredAtLocal!==void 0?I.occurredAtLocal:x0(I.occurredAt),k=Ln.has(I.type)&&Boolean(I.orderId);return`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${V(I.orderId||I.id||"")}</div>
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
              ${U({id:"el-type",options:mI,value:I.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${V(h)}" />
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
              ${U({id:"el-fx-currency",options:sI,value:f,action:"el-set-fx-currency"})}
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
              ${U({id:"el-account",options:n,value:i,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${U({id:"el-channel",options:bI,value:O,action:"el-set-channel"})}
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
    `}function q2(I,n,u){let i=Ln.has(n.type)&&Boolean(n.orderId);R({title:i?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:i?`Removes "${n.description}" (${M(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${M(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await Y0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),q("Ledger entry deleted","info"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function rI(I,n,{onDeletedOrSaved:u}={}){if(!n)return;let{state:i}=I,O={...n,accounts:i.accounts||[],wallets:i.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:x0(n.occurredAt)},f=oI(O);S(f,(h)=>{let k=l(h,(y,N)=>{if(y==="el-set-type")O.type=N;if(y==="el-set-account")O.accountName=N;if(y==="el-set-channel")O.paymentChannel=N;if(y==="el-set-fx-currency")O.fxCurrency=N});h.querySelector("#el-set-now")?.addEventListener("click",()=>{let y=x0(new Date().toISOString()),N=h.querySelector("#el-occurred-at");if(N)N.value=y;O.occurredAtLocal=y}),h.querySelector("#el-delete")?.addEventListener("click",()=>{x(),q2(I,n,u)});let H=h.querySelector("#el-form"),$=h.querySelector("#el-submit");return H?.addEventListener("submit",async(y)=>{y.preventDefault();let N=(E)=>h.querySelector(E)?.value??"",z;try{z=lI({occurredAt:N("#el-occurred-at"),type:O.type,description:N("#el-desc"),orderId:N("#el-order-id"),accountName:O.accountName,paymentChannel:O.paymentChannel,cashIn:N("#el-cash-in"),cashOut:N("#el-cash-out"),fxCurrency:O.fxCurrency,fxIn:N("#el-fx-in"),fxOut:N("#el-fx-out"),minecoinsIn:N("#el-mc-in"),minecoinsOut:N("#el-mc-out"),tokensIn:N("#el-tok-in"),tokensOut:N("#el-tok-out"),capitalCostIdr:N("#el-cap-cost"),buyer:N("#el-buyer"),recipient:N("#el-recipient"),itemName:N("#el-item")})}catch(E){q(E?.message||"Invalid input","error");return}if($)$.disabled=!0;try{if(await e(`/api/admin/ledger/${encodeURIComponent(n.id)}`,z),x(),q("Ledger entry updated","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(E){if(q(E?.message||"Failed updating ledger entry","error"),$)$.disabled=!1}}),k})}function aI({tab:I="sync",channels:n={},fromChannel:u="QRIS",toChannel:i="BANK"}={}){let O={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},f=O.BANK+O.QRIS,h=I==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${U({id:"bs-from",options:L0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${U({id:"bs-to",options:L0,value:i,action:"bs-set-to"})}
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
                  ${Mn.map((k)=>`
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${V(k.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${j(O[k.key])} &middot; ${V(k.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${V(k.key)}"
                            data-bs-channel="${V(k.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${O[k.key]}"
                            aria-label="${V(k.label)} actual balance"
                          />
                        </div>
                      `).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${j(f)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${j(f)}</strong></span>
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
        ${h}
      </div>
    `}function l0(I,n="sync"){let u=I.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},i={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},O=()=>{let f=aI({tab:i.tab,channels:u,fromChannel:i.fromChannel,toChannel:i.toChannel});S(f,(h)=>{let k=l(h,(N,z)=>{if(N==="bs-set-from")i.fromChannel=z;if(N==="bs-set-to")i.toChannel=z});h.querySelectorAll("[data-bs-tab]").forEach((N)=>{N.addEventListener("click",()=>{i.tab=N.getAttribute("data-bs-tab")||"sync",O()})}),h.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{x(),_0(I,"BANK_ADJUST")});let H=()=>{let N=0;h.querySelectorAll("[data-bs-channel]").forEach((E)=>{N+=Math.max(0,Math.round(Number(E.value)||0))});let z=h.querySelector("#bs-new-total");if(z)z.textContent=j(N)};return h.querySelectorAll("[data-bs-channel]").forEach((N)=>{N.addEventListener("input",H)}),h.querySelector("#bs-sync-form")?.addEventListener("submit",async(N)=>{N.preventDefault();let z={};h.querySelectorAll("[data-bs-channel]").forEach((W)=>{z[W.getAttribute("data-bs-channel")]=W.value});let E=h.querySelector("#bs-sync-note")?.value||"",A=SI(u,z,E);if(A.length===0){q("All balances already match","info"),x();return}let Y=h.querySelector("#bs-sync-submit");if(Y)Y.disabled=!0;try{for(let W of A)await Q("/api/admin/ledger",W);if(x(),q(`Synced ${A.length} channel balance(s)`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){if(q(W?.message||"Failed syncing balances","error"),Y)Y.disabled=!1}}),h.querySelector("#bs-transfer-form")?.addEventListener("submit",async(N)=>{N.preventDefault();let z=h.querySelector("#bs-transfer-amount")?.value,E=h.querySelector("#bs-transfer-note")?.value||"",A;try{A=gI(z,i.fromChannel,i.toChannel,E)}catch(W){q(W?.message||"Invalid transfer input","error");return}let Y=h.querySelector("#bs-transfer-submit");if(Y)Y.disabled=!0;try{for(let W of A)await Q("/api/admin/ledger",W);if(x(),q(`Recorded ${j(Number(z))} transfer`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){if(q(W?.message||"Failed recording transfer","error"),Y)Y.disabled=!1}}),k})};O()}async function M0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")i.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")i.set("type",u.ledgerTypeFilter);if(i.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())i.set("search",u.ledgerSearch.trim());i.set("page",String(u.ledgerPage||1)),i.set("limit","10");let O=await D(`/api/admin/ledger?${i.toString()}`,n);if(u.ledgerEntries=Array.isArray(O.entries)?O.entries:[],u.ledgerPagination=O.pagination||{page:1,limit:10,total:0,totalPages:1},O.rates)u.ledgerRates=O.rates;return O}function tI(I,{readOnly:n=!1}={}){if(!I||I.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return I.map((u)=>{let i=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),O=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,f=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),h=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),k=u.fxCurrency==="TRY"&&O!==0,H=u.fxCurrency==="BRL"&&O!==0,$=BI[u.type]||{label:u.type,cls:"badge-muted"},y=!n&&Ln.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${$.cls}">${V($.label)}</span>
                    ${y?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${V(u.orderId)}</strong>`:""}
                    ${k?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${H?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${V(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${V(M(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${V(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${i>0?"var(--success)":i<0?"var(--danger)":"var(--text-muted)"};">
                  ${V(xn(i,j))}
                </td>
                <td class="num-right mono" style="color:${H?"var(--success)":"var(--text-muted)"};">
                  ${O===0?"-":`${O>0?"+":"-"}${V(X(Math.abs(O)))} ${V(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${f>0?"var(--accent-text)":f<0?"var(--warning)":"var(--text-muted)"};">
                  ${V(xn(f,X))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${h>0?"var(--success)":h<0?"var(--danger)":"var(--text-muted)"};">
                  ${V(xn(h,X))}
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
            `}).join("")}function W2(I,n){let u=(n.ledgerSearch||"").trim().toLowerCase(),i=n.ledgerTypeFilter||"ALL",O=i==="ALL"?null:new Set(i.split(",")),f=I.filter((N)=>{if(O&&!O.has(N.type))return!1;if(u){if(![N.description,N.orderId,N.accountName,N.recipient,N.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),h=10,k=f.length,H=Math.max(1,Math.ceil(k/10)),$=Math.min(H,Math.max(1,Number(n.ledgerPage)||1)),y=($-1)*10;return{entries:f.slice(y,y+10),pagination:{page:$,limit:10,total:k,totalPages:H}}}function j2(I){let{state:n}=I,u=kn(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),i=n.ledgerRates||n.financeSummary?.weightedRates,O=n.ledgerEntries||[],f=B0(O,i),h=D0(n.financeSummary,n.accounts,O),k=n.ledgerMethodTab||"BRAZIL",H=N2(n.orders||[]),$=[{value:"BRAZIL",label:`Brazil Method (Live · ${X(n.ledgerPagination?.total??O.length)})`},{value:"WINDOWS",label:`Windows Bundle (${X(H.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${X(Un.length)})`}],y=O,N=n.ledgerPagination||{page:1,limit:10,total:0,totalPages:1},z=k==="WINDOWS"||k==="TURKEY";if(k==="WINDOWS"){let E=W2(H,n);y=E.entries,N=E.pagination}else if(k==="TURKEY"){let E=W2(Un,n);y=E.entries,N=E.pagination}return`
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
              ${C.refresh}<span>${n.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${C.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${X(h.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${j(h.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${V(Number(h.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${j(h.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${X(h.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${j(h.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${X(h.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${j(h.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${X(h.totalCostumeTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${j(h.costumeTokensIdr)} &middot; 310 MC/tok</div>
            </div>
          </div>
        </div>

        ${f?`<div class="grid-4">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL</span>
                       <strong class="mono" style="color:var(--success);">${j(f.brlRateIdr)}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest MC</span>
                       <strong class="mono">Rp ${V(Number(f.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Gift Token</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${V(Number(f.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Costume (310 MC)</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${V(Number(f.costumeTokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-method">
            ${d({options:$,value:k,action:"ledger-method-tab"})}
          </div>

          ${k==="TURKEY"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Turkey Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Brazil cash or stock.
                     </div>`:k==="WINDOWS"?`<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Windows Bundle Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`:`<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${U({id:"ledger-account",options:u,value:n.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
                         ${P({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-type">
              ${d({options:PI,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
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
                ${tI(y,{readOnly:z})}
              </tbody>
            </table>
          </div>

          ${B({page:N.page,totalPages:N.totalPages,total:N.total,pageSize:N.limit||10,action:"ledger-page",label:"entries",prevId:"btn-ledger-prev",nextId:"btn-ledger-next"})}
          </div>
        </div>
      </div>
    `}function K2(I,n){let u=I.querySelector("#ledger-view-root");if(!u)return()=>{};let i=null,O=async()=>{let k=typeof document!=="undefined"?document.activeElement:null,H=k?.id==="ledger-search-input",$=H?k.selectionStart:null,y=H?k.selectionEnd:null;n.state.ledgerLoading=!0;try{await M0(n)}catch(N){q(N?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),H){let N=I.querySelector("#ledger-search-input");if(N){if(N.focus(),$!==null&&y!==null)N.setSelectionRange($,y)}}}},f=l(u,(k,H)=>{if(k==="set-ledger-account")n.state.ledgerAccountFilter=H,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),O()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{_0(n,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{l0(n,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{R({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let k of E2)await Q("/api/admin/ledger",k);if(q("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await O()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{O()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),O()}),s(u,"ledger-method-tab",(k)=>{n.state.ledgerMethodTab=k||"BRAZIL",n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),n.render()}),s(u,"ledger-type",(k)=>{if(n.state.ledgerTypeFilter=k,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(k)=>{if(n.state.ledgerSearch=k.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let H=k.target.selectionStart,$=k.target.selectionEnd;n.render();let y=I.querySelector("#ledger-search-input");if(y){if(y.focus(),H!==null&&$!==null)y.setSelectionRange(H,$)}return}clearTimeout(i),i=setTimeout(()=>{O()},280)}),H0(u,"ledger-page",(k)=>{if(k===(n.state.ledgerPage||1))return;if(n.state.ledgerPage=k,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-ledger-edit"),$=(n.state.ledgerEntries||[]).find((y)=>y.id===H);if(!$)return;rI(n,$,{onDeletedOrSaved:O})})}),u.querySelectorAll("[data-ledger-del]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-ledger-del"),$=(n.state.ledgerEntries||[]).find((y)=>y.id===H);if(!$)return;q2(n,$,O)})}),()=>{clearTimeout(i),f()}}var r0=I0;function O0(I){return Number(I||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Sn(I,n,u,i){let O=Math.max(1,Math.min(500,Math.round(Number(I)||5))),f=Math.max(1000,Math.round(Number(u)||Vn.baseTokenPriceIdr)),h=i===""||i===null||i===void 0?Vn.discountPercent:Number(i),k=Number.isFinite(h)?Math.max(0,Math.min(90,Math.round(h*10)/10)):Vn.discountPercent,H=Math.round(f*(1-k/100)),$=Number(n)||r0.tokenRateIdr,y=O*f,N=O*H,z=Math.round(N*0.9),E=Math.round(O*$),A=N-E,Y=N>0?Math.round(A/N*100):0;return{cleanQty:O,cleanBasePrice:f,cleanDiscount:k,unitSellPrice:H,effectiveRate:$,baseTotal:y,finalPrice:N,specialPrice:z,capitalCost:E,estProfit:A,estMargin:Y}}function G2(I){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${j(I.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${j(I.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${I.cleanDiscount}%)</span><strong>${j(I.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${j(I.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${V(O0(I.effectiveRate))}/tok)</span><span>${j(I.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${I.estProfit>=0?"var(--success)":"var(--danger)"};">${j(I.estProfit)} (${I.estMargin}%)</strong></div>
    `}function Q2(I,n){let u=(I||[]).find((h)=>h.month===n)||(I||[])[0]||{month:"No Data",netProfit:0},i=Number(u.netProfit)||0,O=i>0?Math.round(i*0.7):0,f=i-O;return{month:u.month,net:i,prive70:O,retained30:f}}function C2(I){return`
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:3px;">${j(I.prive70)}</div>
      </div>
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--info);margin-top:3px;">${j(I.retained30)}</div>
      </div>
    `}function E0(I){return A2(I?.financeSummary||null,I?.orders||[],I?.financeRange||"all",{brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:I?.ledgerEntries||[]})}var U2=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],eI=[{key:"pnl",label:"P&L, Ratios & Matrix"},{key:"wallets",label:"Wallets & Stock"},{key:"ledger",label:"Cash Ledger"},{key:"calc",label:"Calculators"}],n1=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],I1=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function u1(I="all"){return{range:I,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function Z2(I){if(I>=1e6)return`${(I/1e6).toFixed(1)}M`;if(I>=1000)return`${Math.round(I/1000)}k`;return String(Math.round(I))}function i1(I,n){if(!I||I.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&I[n])return{...I[n],idx:n};let u=0;for(let i=1;i<I.length;i++)if((I[i].revenue||0)>=(I[u].revenue||0))u=i;return{...I[u],idx:u}}function x2(I){let n=Number(I.revenue)||0,u=Number(I.netProfit)||0,i=n>0?Math.round(u/n*100):0;return`
      <span><strong>${V(I.label)}</strong> &middot; ${X(I.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${j(n)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${j(u)}</strong> (${i}%)</span>
      </span>
    `}function O1(I,n){let u=Array.isArray(I)&&I.length>0?I:[{label:"-",revenue:0,netProfit:0,sales:0}],i=Math.max(1e5,...u.map((A)=>Math.max(0,Number(A.revenue)||0))),O=u.length>14?30:48,f=Math.max(520,62+u.length*O),h=198,k=48,H=30,$=152,y=(f-48-12)/u.length,N=Math.max(6,Math.min(15,Math.floor(y*0.34))),z=Math.max(24,Math.floor(y*0.92)),E=i1(u,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${f} 198" style="width:100%;min-width:${Math.min(f,500)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${f-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${f-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${f-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${V(Z2(i))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${V(Z2(i/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((A,Y)=>{let W=48+y*Y+y/2,_=Math.max(0,Number(A.revenue)||0),K=Number(A.netProfit)||0,Z=_>0?Math.max(6,Math.round(_/i*152)):3,G=K>0?Math.max(6,Math.round(K/i*152)):3,F=E.idx===Y&&n!==null&&n!==void 0,K0=K<0?"var(--danger)":"var(--accent)";return`
                      <g data-chart-idx="${Y}" style="cursor:pointer;">
                        <rect data-chart-bg="${Y}" x="${W-z/2}" y="10" width="${z}" height="162" rx="8" fill="${F?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${W-N-1.5}" y="${166-Z}" width="${N}" height="${Z}" rx="4" fill="var(--border-strong)" opacity="${_>0?0.95:0.25}"/>
                        <rect x="${W+1.5}" y="${166-G}" width="${N}" height="${G}" rx="4" fill="${K0}" opacity="${K!==0?0.95:0.25}"/>
                        <text x="${W}" y="190" text-anchor="middle" fill="${F?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${V(A.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${x2(E)}
        </div>
      </div>
    `}async function p0(I,n={}){let{state:u}=I,i=u.financeRange||"all",O=await D(`/api/admin/finance/summary?range=${encodeURIComponent(i)}`,n);if(O.summary){u.financeSummary=O.summary,u.ledgerRates=O.summary.weightedRates||u.ledgerRates;let f=O.summary.monthlyMatrix||[];if(f.length>0&&(!u.priveMonth||!f.some((h)=>h.month===u.priveMonth)))u.priveMonth=f[0].month}return O}async function o0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(i.set("range",u.financeRange||"all"),i.set("category",u.txCategoryFilter||"ALL"),i.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())i.set("search",u.txSearch.trim());i.set("page",String(u.txPage||1)),i.set("limit","10");let O=await D(`/api/admin/finance/transactions?${i.toString()}`,n);return u.txItems=Array.isArray(O.items)?O.items:[],u.txPagination=O.pagination||{page:1,limit:10,total:0,totalPages:1},O}function F2(I){let{state:n}=I,u=n.financeRange||"all",i=Boolean(n.brazilEraOnly),O=E0(n),f=O?.performance||u1(u),h=O?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Revenue vs Net Profit</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${i?"btn-primary":"btn-secondary"}" style="min-height:26px;padding:2px 10px;font-size:11px;">
                ${i?"Brazil Era Only · Show All":"All Methods · Filter Brazil"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${V(f.label)} &middot; Grouped comparison</div>
          </div>
          <div class="recessed no-scrollbar" data-scroll-preserve="sales-perf-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${U2.map((k)=>{let H=u===k.key;return`<button type="button" data-set-range="${k.key}" aria-pressed="${H?"true":"false"}" class="btn btn-sm btn-pill ${H?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${k.label}</button>`}).join("")}
          </div>
        </div>

        ${O1(h,n.activeChartIdx)}
      </div>
    `}function gn(I,n,u){I.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),I.querySelectorAll("[data-set-range]").forEach((O)=>{O.addEventListener("click",async()=>{let f=O.getAttribute("data-set-range");if(!f||f===n.state.financeRange)return;n.state.financeRange=f,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let h=[p0(n)];if(typeof u==="function")h.push(u());await Promise.all(h)}catch(h){q(h?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let i=(O)=>{let f=E0(n.state)?.chartBuckets||[];if(!f[O])return;n.state.activeChartIdx=O;let h=I.querySelector("#chart-readout-bar");if(h)h.innerHTML=x2({...f[O],idx:O});I.querySelectorAll("[data-chart-bg]").forEach((k)=>{let H=Number(k.getAttribute("data-chart-bg"));k.setAttribute("fill",H===O?"var(--accent-soft)":"transparent")})};I.querySelectorAll("[data-chart-idx]").forEach((O)=>{let f=Number(O.getAttribute("data-chart-idx"));O.addEventListener("click",()=>i(f)),O.addEventListener("mouseenter",()=>i(f))})}function h1(I,n){let u=n?.channels||{QRIS:0,BANK:0},i=Number(u.BANK)||0,O=Number(u.QRIS)||0,f=Number(n?.bankBalance)||0,h=f>0?Math.round(i/f*100):0,k=f>0?Math.round(O/f*100):0,H=Number(n?.assetValuation?.totalIdr)||0,$=D0(n,I.accounts,I.ledgerEntries),y=Boolean(n)&&Math.round(f)===0;return`
      <div class="grid-3">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">m-Banking (Primary)</span>
            <span class="badge badge-muted mono">BANK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${j(i)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${h}% of liquid cash</span>
            <span class="mono" style="color:var(--success);">Cashback +${j(n?.cashbackInterest||0)}</span>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">GoPay Merchant</span>
            <span class="badge badge-accent mono">QRIS · Auto 07:05 WIB</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${j(O)}</div>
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
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;color:var(--warning);">${j(H||$.totalValueIdr)}</div>
          <div class="mono truncate" style="font-size:12px;color:var(--text-muted);">
            ${X($.totalTokens)} tok${$.totalCostumeTokens>0?` + ${X($.totalCostumeTokens)} cos`:""} &middot; ${X($.totalMinecoins)} MC &middot; R$ ${V(O0($.totalBrl))}
          </div>
        </div>
      </div>

      ${y?`<div class="surface" style="padding:12px 16px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                   <span style="color:var(--text-secondary);">
                     <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced yet.
                   </span>
                   <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                 </div>`:""}
    `}function f1(I){let n=I?.eraBreakdown?.eras||[{...o.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...o.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...o.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[n[2],n[1],n[0]].filter(Boolean),i=I?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL &middot; QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(i?.salesCount>0)&&i?`<span class="badge badge-success mono">All Time: ${X(i.salesCount)} orders &middot; ${j(i.grossRevenue)} &middot; ${i.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map((f)=>`
                    <div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:6px;${f.archived?"opacity:0.84;":"border:1px solid var(--accent-border);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${f.badgeCls}">${V(f.shortLabel)}</span>
                        <span class="badge ${f.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${f.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${V(f.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${V(f.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${X(f.salesCount)} &middot; ${X(f.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${j(f.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${j(f.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${f.grossProfit>=0?"var(--success)":"var(--danger)"};">${j(f.grossProfit)} (${f.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${J0.rowsCount} rows &middot; ${J0.startDate} to ${J0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${j(J0.closingCashIdr)}</strong> &middot;
            Prive ${j(J0.priveIdr)} &middot;
            OP ${j(J0.opCostIdr)} &middot;
            Cashback ${j(J0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function $1(I){let n=I?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(I?.capitalInjected)||0;return`
      <div class="surface" style="padding:18px;">
        <h3 style="margin:0 0 12px;font-size:15px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${n.roi}%`:"INFINITE",sub:u>0?`On ${j(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${n.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--info)"},{label:"Avg Order Value",val:j(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((O)=>`
                    <div class="recessed" style="padding:12px 14px;">
                      <div style="font-size:12px;color:var(--text-muted);">${V(O.label)}</div>
                      <div class="mono" style="font-size:16px;font-weight:900;color:${O.color};margin-top:3px;">${V(O.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${V(O.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function V1(I){let n=(I?.categories||[]).filter((i)=>i.code==="HIVE"||i.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((i)=>`
                  <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${i.code==="HIVE"?"badge-accent":"badge-info"}">${V(i.code)}</span>
                        <strong style="font-size:14.5px;">${V(i.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${X(i.salesCount)} sales &middot; ${i.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:22px;font-weight:900;">${j(i.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:8px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${j(i.capitalCost)}</span>
                      <strong style="color:var(--success);">+${j(i.grossProfit)} (${i.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function z1(I){let n=I?.monthlyMatrix||[];return`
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
                                    <td style="font-family:var(--font-sans);font-weight:700;">${V(u.month)} (${X(u.sales)})</td>
                                    <td class="num-right">${j(u.grossRevenue)}</td>
                                    <td class="num-right" style="color:var(--danger);">${j(u.opCost)}</td>
                                    <td class="num-right" style="color:${u.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${j(u.netProfit)}</td>
                                    <td class="num-right"><strong>${u.marginPercent}%</strong></td>
                                  </tr>
                                `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function y1(I,n){let u=n?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]},i=p(u.items||[],I.opExpPage||1,10);return I.opExpPage=i.page,`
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
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--danger);margin-top:2px;">${j(u.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${X(u.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${j(u.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:15px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${X(u.tokenWriteOffTokens)} tok (${u.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${j(n?.totalWithdrawn||0)}</span>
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
                                    <strong class="truncate">${V(O.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${V(M(O.occurredAt))}
                                    ${O.accountName?` &middot; ${V(O.accountName)}`:""}
                                    ${O.recipient?` &middot; &rarr; ${V(O.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${j(O.costIdr)}</strong>
                                  ${O.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${X(O.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                     </div>
                     ${B({page:i.page,totalPages:i.totalPages,total:i.total,pageSize:10,action:"op-exp-page",label:"expenses",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function k1(I,n){let u=I.txItems||[],i=I.txPagination||{page:1,limit:25,total:0,totalPages:1},O=n?.weightedRates,f=O&&!u0(O)?Number(O.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${d({options:n1,value:I.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${U({id:"tx-method",options:I1,value:I.txMethodFilter||"ALL",action:"set-tx-method"})}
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((h)=>{let H=h.category==="HIVE"?W0({id:h.orderId,createdAt:h.occurredAt,tokenCost:h.tokenCost,totalNominal:h.grossRevenue},f):null,$=H?H.cogsIdr:h.capitalCostIdr,y=H?H.profitIdr:h.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${V(h.orderId)}</strong>
                                        <span class="badge ${h.category==="HIVE"?"badge-accent":"badge-success"}">${V(h.category)}</span>
                                        ${H?`<span class="badge ${H.era.badgeCls}">${V(H.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${V(M(h.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${V(h.buyer)}</strong>
                                      ${h.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${V(h.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${V(h.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${h.accountName?V(h.accountName):"-"}
                                        ${h.tokenCost>0?` &middot; ${X(h.tokenCost)} tok`:""}
                                        ${h.minecoinsOut>0?` &middot; ${X(h.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${V(h.paymentChannel)}</td>
                                    <td class="num-right mono">${j(h.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${j($)}</td>
                                    <td class="num-right mono" style="color:${y>=0?"var(--success)":"var(--danger)"};font-weight:800;">${j(y)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        ${B({page:i.page,totalPages:i.totalPages,total:i.total,pageSize:i.limit||10,action:"tx-page",label:"transactions",prevId:"btn-tx-prev",nextId:"btn-tx-next"})}
        </div>
      </div>
    `}function H1(I,n){let u=n?.accountWallets||(I.accounts||[]).filter((y)=>y.status!=="RETIRED"&&y.status!=="BANNED").map((y)=>({id:y.id,gamertag:y.gamertag,status:y.status,brl:0,tryHist:0,minecoins:0,tokens:y.tokenBalance||0,costumeTokens:y.costumeTokens||0})),i=n?.weightedRates||r0,O=D0(n,I.accounts,I.ledgerEntries),f=Number(i.costumeTokenRateIdr)||Number(O.rates?.costumeTokenRateIdr)||Math.round(310*(Number(i.minecoinRateIdr)||r0.minecoinRateIdr)*100)/100,h=n?.assetValuation||{minecoinsCount:O.totalMinecoins,minecoinsIdr:O.minecoinsIdr,tokensCount:O.totalTokens,tokensIdr:O.tokensIdr,costumeTokensCount:O.totalCostumeTokens,costumeTokensIdr:O.costumeTokensIdr,brlCount:O.totalBrl,brlIdr:O.brlIdr,totalIdr:O.totalValueIdr},k=Number.isFinite(Number(h.costumeTokensCount))?Number(h.costumeTokensCount):O.totalCostumeTokens,H=Number.isFinite(Number(h.costumeTokensIdr))?Number(h.costumeTokensIdr):Math.round(k*f),$=Number(h.minecoinsIdr||0)+Number(h.tokensIdr||0)+H+Number(h.brlIdr||0);return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <h3 style="margin:0;font-size:15.5px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
              <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${X(O.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
            </div>
            <span class="badge badge-accent mono">Total Stock: ${j(O.totalValueIdr)}</span>
          </div>
          <div class="grid-4">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${V(O0(O.totalBrl))}</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${j(O.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--warning);margin-top:2px;">${X(O.totalMinecoins)} MC</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${j(O.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${X(O.totalTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${j(O.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${X(O.totalCostumeTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${j(O.costumeTokensIdr)} &middot; 310 MC/tok</div>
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
                                      <strong class="mono" style="font-size:15px;">${V(y.gamertag)}</strong>
                                      ${a(y.status)}
                                    </div>
                                    <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                      TRY Hist: ${X(y.tryHist)}
                                    </span>
                                  </div>
                                  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${V(O0(y.brl))}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${X(y.minecoins)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${X(y.tokens)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${X(y.costumeTokens)}</div>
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
                <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${X(h.minecoinsCount)} &times; Rp ${V(O0(i.minecoinRateIdr))})</span></span>
                <strong class="mono">${j(h.minecoinsIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${X(h.tokensCount)} &times; Rp ${V(O0(i.tokenRateIdr))})</span></span>
                <strong class="mono" style="color:var(--accent-text);">${j(h.tokensIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Costume Gift Tokens <span class="mono" style="color:var(--text-muted);">(${X(k)} &times; Rp ${V(O0(f))} &middot; 310 MC)</span></span>
                <strong class="mono" style="color:var(--accent-text);">${j(H)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${V(O0(h.brlCount))} &times; Rp ${V(O0(i.brlRateIdr))})</span></span>
                <strong class="mono" style="color:var(--success);">${j(h.brlIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;color:var(--text-muted);">
                <span>TRY Rate (Archived History)</span>
                <strong class="mono">${i.tryRateIdr!==null&&i.tryRateIdr!==void 0?`Rp ${V(O0(i.tryRateIdr))}`:"Archived"}</strong>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
              <span style="font-weight:700;">Total Live Asset Value</span>
              <strong class="mono" style="font-size:17px;color:var(--warning);">${j($)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function E1(I,n){let u=n?.monthlyMatrix||[],i=n?.weightedRates?.tokenRateIdr||r0.tokenRateIdr,O=Sn(I.calcTokenQty,i,I.calcBaseTokenPrice,I.calcDiscountPercent),f=Q2(u,I.priveMonth),h=u.length>0?u.map((k)=>({value:k.month,label:`${k.month} · Net ${j(k.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
      <div class="grid-2">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Price Calculator</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${j(O.unitSellPrice)} / tok (-${O.cleanDiscount}%)</span>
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
            ${G2(O)}
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Safe owner draw vs retained operating capital by month</div>
          </div>
          ${U({id:"prive-month",options:h,value:f.month,action:"set-prive-month"})}
          <div id="prive-calc-results" class="grid-2" style="gap:10px;">
            ${C2(f)}
          </div>
          <div class="recessed" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
            <span style="color:var(--text-muted);">Total Prive Drawn (All Time)</span>
            <strong class="mono" style="color:var(--warning);">${j(n?.totalWithdrawn||0)}</strong>
          </div>
        </div>
      </div>
    `}function T2(I){let{state:n}=I,u=E0(n),i=n.financeSubTab||"pnl",O=n.financeRange||"all";return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Treasury Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Finance &amp; Treasury</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">
              Bank / Cash Balance <strong class="mono" style="color:var(--text-primary);">${j(u?.bankBalance||0)}</strong> &middot;
              Business Net Worth <strong class="mono" style="color:var(--success);">${j(u?.netWorth||0)}</strong> &middot;
              Capital Injected <strong class="mono">${j(u?.capitalInjected||0)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Reconcile Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay</button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-secondary btn-pill">${C.plus}<span>Quick Log</span></button>
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${C.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <!-- Dedicated Wise Bank & Inventory Cards -->
        ${h1(n,u)}

        <!-- Finance Sub-Tabs -->
        <div class="subtab-strip no-scrollbar" data-scroll-preserve="finance-subtabs" role="tablist" aria-label="Finance sections">
          ${eI.map((f)=>{let h=i===f.key;return`<button type="button" role="tab" aria-selected="${h?"true":"false"}" data-finance-subtab="${f.key}" class="subtab-pill ${h?"is-active":""}">${V(f.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${i==="pnl"?`
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                    <div style="font-size:12.5px;color:var(--text-muted);">
                      Accounting range: <strong style="color:var(--text-primary);">${V(u?.performance?.label||O)}</strong>
                    </div>
                    <div class="surface no-scrollbar" data-scroll-preserve="finance-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
                      ${U2.map((f)=>{let h=O===f.key;return`<button type="button" data-set-range="${f.key}" aria-pressed="${h?"true":"false"}" class="btn btn-sm btn-pill ${h?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${f.label}</button>`}).join("")}
                    </div>
                  </div>
                  ${$1(u)}
                  ${V1(u)}
                  ${f1(u)}
                  ${z1(u)}
                  ${y1(n,u)}
                  ${k1(n,u)}
                `:i==="wallets"?H1(n,u):i==="ledger"?j2(I):E1(n,u)}
        </div>
      </div>
    `}function D2(I,n){let u=I.querySelector("#finance-view-root");if(!u)return()=>{};let i=null,O=()=>{},f=async()=>{let $=typeof document!=="undefined"?document.activeElement:null,y=$?.id==="tx-search-input",N=y?$.selectionStart:null,z=y?$.selectionEnd:null;n.state.txLoading=!0;try{await o0(n)}catch(E){q(E?.message||"Failed loading transactions","error")}finally{if(n.state.txLoading=!1,n.render(),y){let E=I.querySelector("#tx-search-input");if(E){if(E.focus(),N!==null&&z!==null)E.setSelectionRange(N,z)}}}};u.querySelectorAll("[data-finance-subtab]").forEach(($)=>{$.addEventListener("click",async()=>{let y=$.getAttribute("data-finance-subtab")||"pnl";if(y===(n.state.financeSubTab||"pnl"))return;if(n.state.financeSubTab=y,n.pushHistoryState?.(),n.render(),y==="ledger"&&(n.state.ledgerEntries||[]).length===0)try{await M0(n),n.render()}catch{}})}),gn(u,n,()=>o0(n));let h=l(u,($,y)=>{if($==="set-tx-method")n.state.txMethodFilter=y,n.state.txPage=1,n.markPanelChange?.("tx-list"),f();else if($==="set-prive-month"){n.state.priveMonth=y;let N=Q2(E0(n.state)?.monthlyMatrix||[],y),z=u.querySelector("#prive-calc-results");if(z)z.innerHTML=C2(N)}});s(u,"tx-category",($)=>{n.state.txCategoryFilter=$,n.state.txPage=1,n.markPanelChange?.("tx-list"),f()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([p0(n),o0(n),M0(n)]),q("Finance & Treasury synced","success")}catch($){q($?.message||"Failed syncing finance","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach(($)=>{$.addEventListener("click",()=>{_0(n,$.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach(($)=>{$.addEventListener("click",()=>{l0(n,$.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#tx-search-input")?.addEventListener("input",($)=>{n.state.txSearch=$.target.value,n.state.txPage=1,clearTimeout(i),i=setTimeout(()=>{f()},280)}),H0(u,"tx-page",($)=>{if($===(n.state.txPage||1))return;n.state.txPage=$,n.markPanelChange?.("tx-list"),f()}),H0(u,"op-exp-page",($)=>{if($===(n.state.opExpPage||1))return;n.state.opExpPage=$,n.markPanelChange?.("op-exp-list"),n.render()});let k=($,y,N)=>{let z=E0(n.state)?.weightedRates?.tokenRateIdr||r0.tokenRateIdr,E=Sn($??n.state.calcTokenQty,z,y??n.state.calcBaseTokenPrice,N??n.state.calcDiscountPercent);n.state.calcTokenQty=E.cleanQty,n.state.calcBaseTokenPrice=E.cleanBasePrice,n.state.calcDiscountPercent=E.cleanDiscount;let A=u.querySelector("#calc-token-qty");if(A&&Number(A.value)!==E.cleanQty)A.value=String(E.cleanQty);let Y=u.querySelector("#calc-rate-badge");if(Y)Y.textContent=`${j(E.unitSellPrice)} / tok (-${E.cleanDiscount}%)`;let W=u.querySelector("#price-calc-results");if(W)W.innerHTML=G2(E)};u.querySelectorAll("[data-qty-step]").forEach(($)=>{$.addEventListener("click",()=>{let y=Number($.getAttribute("data-qty-step"))||0;k((Number(n.state.calcTokenQty)||5)+y)})});let H=u.querySelector("#calc-token-qty");if(H?.addEventListener("input",($)=>{let y=Number($.target.value);if(!Number.isFinite(y)||y<1)return;k(y)}),H?.addEventListener("blur",()=>{k(n.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",($)=>{let y=Number($.target.value);if(!Number.isFinite(y)||y<1000)return;k(n.state.calcTokenQty,y,n.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",($)=>{let y=Number($.target.value);if(!Number.isFinite(y)||y<0||y>90)return;k(n.state.calcTokenQty,n.state.calcBaseTokenPrice,y)}),(n.state.financeSubTab||"pnl")==="ledger")O=K2(u,n)||(()=>{});return()=>{clearTimeout(i),h(),O()}}var L2=10;function N1(I,n=[]){if(!I||!Array.isArray(n))return!1;return n.some((u)=>u?.type==="PRIVE"&&(u.orderId===I||String(u.description||"").includes(I)))}function M2(I,n,u){let i=String(n||"").trim();if(!i)return u;if(!I||i.includes(I))return i;return`${i} (${I})`}var A1=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function c0(I){if(!I)return!1;return I.status==="REFUND_REQUESTED"||Boolean(I.refundRequestedAt)&&I.status!=="REFUNDED"&&I.status!=="SUCCESS"}function S2(I){if(!I)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(I.status)||c0(I)}function a0(I=[]){return I.filter(S2).length}var w2={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function g2(I){let n=[a(I.status)];if(c0(I)&&I.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function Y1(I){let n=I.orderFilter||"ALL",u=(I.orderSearch||"").trim().toLowerCase(),i=I.orderSort||"NEEDS_FIRST";return[...I.orders.filter((f)=>{if(n==="NEEDS_ACTION"){if(!S2(f))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(f.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(f.status))return!1}else if(n==="REFUND_REQUESTED"){if(!c0(f))return!1}else if(n!=="ALL"&&f.status!==n)return!1;if(u){if(![f.id,f.gamertag,f.itemName,f.platformUserId,f.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort((f,h)=>{let k=new Date(f.createdAt||0).getTime()||0,H=new Date(h.createdAt||0).getTime()||0;if(i==="HIGHEST")return(Number(h.totalNominal)||0)-(Number(f.totalNominal)||0)||H-k;if(i==="NEEDS_FIRST"){let $=c0(f)&&f.status!=="REFUND_REQUESTED"?2:w2[f.status]||9,y=c0(h)&&h.status!=="REFUND_REQUESTED"?2:w2[h.status]||9;return $-y||H-k}return H-k})}function W1(I,n={}){let u=[],i=I.status,O=N1(I.id,n.ledgerEntries);if(i==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${V(I.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${V(I.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${V(I.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="retry" data-order-id="${V(I.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${V(I.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${V(I.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((c0(I)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(i))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(i))u.push(`<button type="button" data-order-act="refund" data-order-id="${V(I.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="cancel" data-order-id="${V(I.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(i==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),O)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(I.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${V(I.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function v2(I){let n=I?.ledgerEntries||[],u=I?.ledgerRates||I?.financeSummary?.weightedRates;if(n.length>0)return B0(n,u).tokenRateIdr;if(!u||u0(u))return null;return Number(u.tokenRateIdr)||null}function vn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function Hn(I,n){if(!I||!n)return"";let u=new Date(I).getTime(),i=new Date(n).getTime();if(!Number.isFinite(u)||!Number.isFinite(i)||i<u)return"";let O=Math.round((i-u)/1000);if(O<60)return`+${O}s`;let f=Math.floor(O/60),h=O%60;if(f<60)return h>0?`+${f}m ${h}s`:`+${f}m`;return`+${Math.floor(f/60)}h ${f%60}m`}function P2(I){if(!I)return!1;if(I.initialFailureReason)return!0;return(Array.isArray(I.retryHistory)?I.retryHistory:[]).some((u)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(u?.type||"").toUpperCase()))}function J1(I){let n=String(I?.type||"").toUpperCase(),u=I?.actor?` · ${I.actor}`:"";if(n==="PAID")return{label:`Paid${u}`,color:"var(--info)"};if(n==="GIFTING_STARTED")return{label:"Gifting Started",color:"var(--accent-text)"};if(n==="FAILED")return{label:`Failed${u}`,color:"var(--danger)"};if(n==="ADMIN_RETRY")return{label:"Admin Manual Retry",color:"var(--warning)"};if(n==="BUYER_RETRY")return{label:"Buyer Self-Retry",color:"var(--warning)"};if(n==="GAMERTAG_UPDATED")return{label:`Gamertag Updated${u}`,color:"var(--purple)"};if(n==="MANUAL_COMPLETE")return{label:"Completed Manually (Admin)",color:"var(--success)"};if(n==="COMPLETED")return{label:"Gifting Completed",color:"var(--success)"};return{label:n||"Event",color:"var(--text-secondary)"}}function _1(I){let n=I.paidAt||I.payments?.[0]?.receivedAt||null,u=I.giftingStartedAt||null,i=I.completedAt||null;return`
      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="font-weight:800;font-size:12px;color:var(--text-primary);">Order Lifecycle Timeline</div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${[{label:"Created",ts:I.createdAt,gap:"",done:Boolean(I.createdAt),tone:"var(--text-primary)",extra:I.buyerGamertag&&I.buyerGamertag.toLowerCase()!==String(I.gamertag||"").toLowerCase()?`Buyer: ${I.buyerGamertag}`:""},{label:"Paid At",ts:n,gap:Hn(I.createdAt,n),done:Boolean(n),tone:"var(--info)",extra:""},{label:"Gifting",ts:u,gap:Hn(n||I.createdAt,u),done:Boolean(u),tone:"var(--accent-text)",extra:I.fulfilledAccountGamertag?`Bot: ${I.fulfilledAccountGamertag}`:""},{label:I.status==="REFUNDED"?"Refunded At":I.status==="CANCELLED"?"Cancelled At":"Completed At",ts:I.status==="REFUNDED"?I.refundedAt:I.status==="CANCELLED"?I.cancelledAt:i,gap:i&&n?`${Hn(n,i)} total`:i&&u?Hn(u,i):"",done:Boolean(i||I.refundedAt||I.cancelledAt),tone:I.status==="REFUNDED"||I.status==="CANCELLED"?"var(--danger)":"var(--success)",extra:""}].map((f)=>`
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                        <span style="width:8px;height:8px;border-radius:99px;flex-shrink:0;background:${f.done?f.tone:"var(--border-strong)"};"></span>
                        <span style="font-weight:700;color:${f.done?"var(--text-primary)":"var(--text-muted)"};">${V(f.label)}</span>
                        ${f.extra?`<span class="mono" style="font-size:11px;color:var(--text-muted);">(${V(f.extra)})</span>`:""}
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                        ${f.gap?`<span class="badge badge-muted mono" style="font-size:10px;padding:1px 6px;">${V(f.gap)}</span>`:""}
                        <span class="mono" style="color:${f.done?"var(--text-secondary)":"var(--text-muted)"};">${f.ts?V(vn(f.ts)):"Pending"}</span>
                      </div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function X1(I){let n=Array.isArray(I.retryHistory)?I.retryHistory:[],u=Boolean(I.initialFailureReason),i=n.some((f)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(f?.type||"").toUpperCase()));if(!u&&!i)return"";return`
      <div style="padding:12px;border-radius:14px;background:var(--warning-soft);border:1px solid rgba(251,191,36,0.3);display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong style="color:var(--warning);font-size:12.5px;">
            ${I.status==="SUCCESS"?"Initial Failure Preserved (Recovered After Retry)":"Failure &amp; Retry Audit"}
          </strong>
          ${I.initialFailedAt?`<span class="mono" style="font-size:11px;color:var(--text-secondary);">First failed: ${V(vn(I.initialFailedAt))}</span>`:""}
        </div>
        ${u?`<div style="padding:8px 10px;border-radius:10px;background:var(--bg-surface);color:var(--text-primary);font-size:12px;">
                     <span style="color:var(--danger);font-weight:700;">Initial Failure:</span> ${V(I.initialFailureReason)}
                   </div>`:""}
        ${n.length>0?`<div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px solid rgba(251,191,36,0.2);">
                     ${n.map((f)=>{let h=J1(f),k=f.fromGamertag&&f.toGamertag&&f.fromGamertag!==f.toGamertag?` (${f.fromGamertag} → ${f.toGamertag})`:"",H=f.accountGamertag?` via ${f.accountGamertag}`:"";return`
                               <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                                 <div style="min-width:0;">
                                   <strong style="color:${h.color};">${V(h.label)}${V(k)}${V(H)}</strong>
                                   ${f.reason?`<div style="color:var(--text-secondary);font-size:11.5px;margin-top:1px;">${V(f.reason)}</div>`:""}
                                 </div>
                                 <span class="mono" style="font-size:11px;color:var(--text-muted);flex-shrink:0;">${V(vn(f.at))}</span>
                               </div>
                             `}).join("")}
                   </div>`:""}
      </div>
    `}function B2(I,n){if(!I)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(n.orderActionSilent),i=W0(I,v2(n)),O=P2(I)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(I.status||"").toUpperCase());return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${V(I.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${V(I.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          ${O?'<span class="badge badge-warning">RETRIED</span>':""}
          <span class="badge ${i.era.badgeCls}">${V(i.era.shortLabel)}</span>
          ${g2(I)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${V(I.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${V(I.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${V(I.buyerGamertag||I.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${V(I.uniqueCode)})</span>
          <strong class="mono">${j(I.totalNominal)}</strong>
        </div>
        ${I.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${V(I.voucherCode)} (-${j(I.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(I.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${V(i.sourceLabel)})</span>
          <span class="mono">${j(i.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${i.profitIdr>=0?"var(--success)":"var(--danger)"};">${j(i.profitIdr)} (${i.marginPercent}%)</strong>
        </div>
      </div>

      ${_1(I)}
      ${X1(I)}

      ${I.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Current Failure: ${V(I.failureReason)}</div>`:""}
      ${I.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${V(M(I.refundRequestedAt))}): ${V(I.refundRequestedReason)}</div>`:""}
      ${I.refundNote||I.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${I.refundNote?`Refund Note: ${V(I.refundNote)}`:`Cancel Reason: ${V(I.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${P({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${W1(I,n)}
      </div>
    `}function d2(I){let n=Y1(I),u=p(n,I.orderPage||1,L2);I.orderPage=u.page;let i=u.items,O=i.find((h)=>h.id===I.selectedOrderId)||n.find((h)=>h.id===I.selectedOrderId)||i[0]||null;if(O&&I.selectedOrderId!==O.id)I.selectedOrderId=O.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let f=v2(I);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${X(u.startIdx+1)}&ndash;${X(u.endIdx)} of ${X(n.length)} matching orders</span>
            <span class="mono">Page ${u.page}/${u.totalPages} &middot; Total: ${X((I.orders||[]).length)}</span>
          </div>
          ${i.map((h)=>{let k=O&&O.id===h.id,H=W0(h,f),$=P2(h)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(h.status||"").toUpperCase());return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${k?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${V(h.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${V(h.id)}</strong>
                            ${g2(h)}
                            ${$?'<span class="badge badge-warning">RETRIED</span>':""}
                            <span class="badge ${H.era.badgeCls}">${V(H.era.shortLabel)}</span>
                            <span class="badge badge-muted">${V(h.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${V(h.itemName)} &rarr; <span style="color:var(--accent-text);">${V(h.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${V(M(h.createdAt))} &middot; ${V(h.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${j(h.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(h.tokenCost||0)} tok &middot; COGS ${j(H.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${H.profitIdr>=0?"var(--success)":"var(--danger)"};">${H.profitIdr>=0?"+":""}${j(H.profitIdr)} (${H.marginPercent}%)</div>
                        </div>
                      </div>
                      ${h.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${V(h.failureReason)}</div>`:$&&h.initialFailureReason?`<div style="margin-top:8px;font-size:11.5px;color:var(--warning);font-weight:600;" class="truncate">Initial fail: ${V(h.initialFailureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${V(h.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${B({page:u.page,totalPages:u.totalPages,total:u.total,pageSize:L2,action:"orders-page",label:"orders",hideIfSingle:!0})}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${B2(O,I)}
        </div>
      </div>
    `}function q1(I){let n=String(I?.orderId||I?.id||"").trim(),u=n.startsWith("HIVE-");return{id:n,platform:u?"manual_excel":"whatsapp",platformUserId:I.buyer||"-",gamertag:I.recipient||I.buyer||"-",itemName:I.itemName||"Hive Gift",tokenCost:Number(I.tokenCost)||0,uniqueCode:0,totalNominal:Number(I.grossRevenue)||0,capitalCostIdr:Number(I.capitalCostIdr)||0,fulfilledAccountGamertag:I.accountName||null,status:"SUCCESS",createdAt:I.occurredAt}}async function h0(I,n={}){let[u,i]=await Promise.all([D("/api/orders?limit=50",n),D("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),O=[],f=new Set;for(let h of Array.isArray(u?.orders)?u.orders:[]){if(!h?.id||f.has(h.id))continue;f.add(h.id),O.push(h)}if(i&&Array.isArray(i.items)){let h=[...i.items],k=Math.min(20,Math.max(1,Number(i.pagination?.totalPages)||1));if(k>1){let H=[];for(let y=2;y<=k;y+=1)H.push(D(`/api/admin/finance/transactions?range=all&category=HIVE&page=${y}&limit=200`,n).catch(()=>null));let $=await Promise.all(H);for(let y of $)if(Array.isArray(y?.items))h.push(...y.items)}for(let H of h){let $=String(H?.orderId||H?.id||"").trim();if(!$||f.has($))continue;f.add($),O.push(q1(H))}}return I.state.orders=O,I.state.orders}function p2(I){let{state:n}=I,u=Array.isArray(n.orders)?n.orders:[],i=a0(u),O=u.filter((N)=>String(N.status||"").toUpperCase()==="SUCCESS"),f=u.filter((N)=>["SUCCESS","FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(String(N.status||"").toUpperCase())).length,h=f>0?Math.round(O.length/f*1000)/10:0,k=O.length>0?Math.round(O.reduce((N,z)=>N+(Number(z.totalNominal)||0),0)/O.length):0,H=u.filter((N)=>N.buyerGamertag&&N.gamertag&&String(N.buyerGamertag).toLowerCase()!==String(N.gamertag).toLowerCase()&&!["CANCELLED","EXPIRED"].includes(String(N.status||"").toUpperCase())).length,$=[{value:"ALL",label:`All (${u.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${i})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],y=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Orders Queue</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Live fulfillment health, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${C.refresh}<span>${n.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div class="grid-4">
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Success Rate</div>
            <div class="mono kpi-val" style="color:var(--success);">${h}%</div>
            <div class="mono kpi-sub">${X(O.length)} fulfilled</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Needs Action</div>
            <div class="mono kpi-val" style="color:${i>0?"var(--warning)":"var(--success)"};">${X(i)}</div>
            <div class="kpi-sub">${i>0?"Failed / Pending / Refund":"Queue healthy"}</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Avg Order Value</div>
            <div class="mono kpi-val">${j(k)}</div>
            <div class="kpi-sub">Across completed orders</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Gifted Orders</div>
            <div class="mono kpi-val" style="color:var(--purple);">${X(H)}</div>
            <div class="mono kpi-sub">Of ${X(u.length)} loaded</div>
          </div>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="orders-filter">
          ${d({options:$,value:n.orderFilter||"ALL",action:"order-filter"})}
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
            ${U({id:"order-sort",options:y,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results" data-anim-panel="orders-list">
          ${d2(n)}
        </div>
      </div>
    `}function j1(I,n){let u=Boolean(n.state.orderActionSilent),i=`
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
          ${P({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;S(i,(O)=>{let f=O.querySelector("#edit-gamertag-input");f?.focus(),f?.select();let h=O.querySelector("#switch-fixtag-silent");h?.addEventListener("click",()=>{u=!u,h.setAttribute("aria-checked",u?"true":"false")});let k=O.querySelector("#edit-gamertag-form"),H=O.querySelector("#btn-save-gamertag");k?.addEventListener("submit",async($)=>{$.preventDefault();let y=(f?.value||"").trim();if(!A1.test(y)){q("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}H.disabled=!0;try{await Q(`/api/orders/${encodeURIComponent(I.id)}/update-gamertag`,{gamertag:y,silent:u}),x(),q(`Updated gamertag for ${I.id} to ${y}`,"success"),await h0(n),n.render()}catch(N){q(N?.message||"Failed updating gamertag","error"),H.disabled=!1}})})}function K1(I,n){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${B2(I,n.state)}
      </div>
    `;S(u,(i)=>{i.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(O)=>{n.state.orderActionSilent=!n.state.orderActionSilent,O.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),i.querySelectorAll("[data-order-act]").forEach((O)=>{O.addEventListener("click",()=>{let f=O.getAttribute("data-order-act"),h=O.getAttribute("data-order-id");x(),c2(h,f,n)})})})}async function c2(I,n,u){let i=u.state.orders.find((f)=>f.id===I);if(!i)return;let O=Boolean(u.state.orderActionSilent);if(n==="fixtag"){j1(i,u);return}if(n==="retry"){try{await Q(`/api/orders/${encodeURIComponent(i.id)}/retry`,{silent:O}),q(`Order ${i.id} re-enqueued for gifting`,"success"),await h0(u),u.render()}catch(f){q(f?.message||"Retry failed","error")}return}if(n==="paid"){R({title:`Mark ${i.id} Paid?`,message:`This records manual payment for ${i.itemName} (${j(i.totalNominal)}) and queues gifting to ${i.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:f})=>{if(await Q(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:f}),q(`Order ${i.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await h0(u),u.render()}});return}if(n==="paid_prive"){R({title:`Mark ${i.id} Paid as Prive?`,message:`Marks ${i.id} (${j(i.totalNominal)}) as paid & queues gifting to ${i.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${i.id})`,showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:f,silent:h})=>{await Q(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:h});let k=Math.max(0,Math.round(Number(i.totalNominal)||0));if(k>0)await Q("/api/admin/ledger",{type:"PRIVE",description:M2(i.id,f,`Prive (Skipped Payment · ${i.id})`),accountName:null,paymentChannel:"QRIS",cashOut:k});if(q(`Order ${i.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await h0(u),u.render()}});return}if(n==="mark_prive"){R({title:`Mark ${i.id} as Prive?`,message:`Logs a Prive offset of ${j(i.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${i.id} · skipped payment)`,onConfirm:async({note:f})=>{let h=Math.max(0,Math.round(Number(i.totalNominal)||0));if(h>0)await Q("/api/admin/ledger",{type:"PRIVE",description:M2(i.id,f,`Prive (Order ${i.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:h});if(q(`Logged ${i.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(n==="complete"){R({title:`Complete ${i.id} Manually?`,message:`Marks ${i.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:f})=>{await Q(`/api/orders/${encodeURIComponent(i.id)}/manual-complete`,{silent:f}),q(`Order ${i.id} marked SUCCESS`,"success"),await h0(u),u.render()}});return}if(n==="refund"){R({title:`Mark ${i.id} Refunded?`,message:`Marks ${i.id} (${j(i.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:f,silent:h})=>{await Q(`/api/orders/${encodeURIComponent(i.id)}/refund`,{note:f||void 0,silent:h}),q(`Order ${i.id} marked REFUNDED`,"info"),await h0(u),u.render()}});return}if(n==="cancel")R({title:`Cancel ${i.id}?`,message:`Cancels order ${i.id} (${i.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:f,silent:h})=>{await Q(`/api/orders/${encodeURIComponent(i.id)}/cancel`,{reason:f||"Cancelled by admin",force:!0,silent:h}),q(`Order ${i.id} cancelled`,"info"),await h0(u),u.render()}})}function R2(I,n){let u=I.querySelector("#orders-view-root");if(!u)return()=>{};let i=u.querySelector("#orders-results"),O=({animate:$=!1}={})=>{if(!i)return;if(i.innerHTML=d2(n.state),$)i.classList.remove("zw-panel-enter"),i.offsetWidth,i.classList.add("zw-panel-enter")},f=l(u,($,y)=>{if($==="set-order-sort")n.state.orderSort=y,n.state.orderPage=1,O({animate:!0})});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await h0(n),q("Orders synced","success")}catch($){q($?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach(($)=>{$.addEventListener("click",()=>{n.state.orderFilter=$.getAttribute("data-pill-val"),n.state.orderPage=1,n.markPanelChange?.("orders-list"),n.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",($)=>{n.state.orderSearch=$.target.value,n.state.orderPage=1,O()});let H=($)=>{let y=$.target.closest("[data-page-action='orders-page']");if(y&&!y.disabled){let Y=Math.max(1,Number(y.getAttribute("data-page"))||1);if(Y!==(n.state.orderPage||1))n.state.orderPage=Y,O({animate:!0}),i?.scrollIntoView?.({behavior:"smooth",block:"nearest"});return}let N=$.target.closest("[data-inspect-order]");if(N){let Y=N.getAttribute("data-inspect-order");n.state.selectedOrderId=Y;let W=n.state.orders.find((_)=>_.id===Y);if(W)K1(W,n);return}let z=$.target.closest("[data-order-act]");if(z){let Y=z.getAttribute("data-order-act"),W=z.getAttribute("data-order-id");c2(W,Y,n);return}let E=$.target.closest("[data-zw-switch='toggle-order-silent']");if(E){n.state.orderActionSilent=!n.state.orderActionSilent,E.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let A=$.target.closest("[data-select-order]");if(A&&!$.target.closest("button"))n.state.selectedOrderId=A.getAttribute("data-select-order"),O()};return i?.addEventListener("click",H),()=>{f(),i?.removeEventListener("click",H)}}var En=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function Z1(I){let n=Math.max(0,Math.floor(Number(I||0)/1000));if(n<60)return`${n}s`;let u=Math.floor(n/60),i=n%60;if(u<60)return i>0?`${u}m ${i}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function Nn(I,n){let u=Math.max(0,Math.floor((n-Number(I||n))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}function Pn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return I.slice(0,10)}}function G1(I){let n=String(I.action||"").toLowerCase(),u=String(I.section||"").toLowerCase(),i=String(I.stage||"browsing").toLowerCase();if(i==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Waiting QRIS payment: ${I.itemName}`:"Waiting for QRIS payment"};if(i==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:I.itemName?`Checkout form: ${I.itemName}`:"Filling checkout form"};if(i==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Order completed: ${I.itemName}`:"Viewing completed receipt"};if(i==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&I.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${I.detail}"`};if(n==="filtering_category"&&I.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${I.detail}`};if(u==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:I.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:I.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function N0(I){let{state:n}=I;n.presenceLoading=!0;try{let u=await D("/api/admin/presence");if(u&&u.success)n.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||120,serverTime:u.serverTime||new Date().toISOString()},n.presenceError=null}catch(u){n.presenceError=u?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function w0(I,n){let{state:u}=I,i=n||u.visitorStatsRange||"24h";u.visitorStatsRange=i,u.visitorStatsLoading=!0;try{let O=await D(`/api/admin/presence/stats?range=${encodeURIComponent(i)}`);if(O&&O.success)u.visitorStats={range:O.range||i,uniqueVisitors:Number(O.uniqueVisitors)||0,newVisitors:Number(O.newVisitors)||0,returningVisitors:Number(O.returningVisitors)||0,frequentVisitors:Number(O.frequentVisitors)||0,returnRatePercent:Number(O.returnRatePercent)||0,todayWibUnique:Number(O.todayWibUnique)||0,byDevice:O.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(O.topRegions)?O.topRegions:[],windows:O.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(O.trend)?O.trend:[],frequentList:Array.isArray(O.frequentList)?O.frequentList:[],serverTime:O.serverTime||new Date().toISOString()},u.visitorStatsError=null}catch(O){u.visitorStatsError=O?.message||"Failed loading visitor analytics"}finally{u.visitorStatsLoading=!1}}async function A0(I){let{state:n}=I,u=n.visitorProfileFilter||"all",i=n.visitorProfileSearch||"";n.visitorProfilesLoading=!0;try{let O=new URLSearchParams({filter:u,limit:"80"});if(i.trim())O.set("search",i.trim());let f=await D(`/api/admin/presence/profiles?${O.toString()}`);if(f&&f.success)n.visitorProfiles={knownCount:Number(f.knownCount)||0,guest24hCount:Number(f.guest24hCount)||0,profiles:Array.isArray(f.profiles)?f.profiles:[],serverTime:f.serverTime||new Date().toISOString()},n.visitorProfilesError=null}catch(O){n.visitorProfilesError=O?.message||"Failed loading Last Seen profiles"}finally{n.visitorProfilesLoading=!1}}function m2(I,n){if(!I||I.length===0)return'<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>';return`
      <div style="display:grid;gap:7px;">
        ${I.map((u)=>`
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${V(u.itemName)}</span>
                        ${a(u.status)}
                        ${n?`<span class="badge badge-warning mono">To: ${V(u.gamertag)}</span>`:""}
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${V(u.id)} &middot; ${V(M(u.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${j(u.totalNominal)}
                    </div>
                  </div>
                `).join("")}
      </div>
    `}async function Q1(I){S(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);try{let n=await D(`/api/admin/presence/profiles/${encodeURIComponent(I)}`);if(!n||!n.success||!n.profile){x(),q("Visitor profile not found","error");return}let u=n.profile,i=Array.isArray(n.selfOrders)?n.selfOrders:[],O=Array.isArray(n.giftedOrders)?n.giftedOrders:[],f=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),h=String(u.visitorIds?.[0]||u.profileKey||"").slice(-6).toUpperCase(),k=u.gamertag?u.gamertag:`Guest #${h}`,H=Nn(new Date(u.lastSeenAt).getTime(),f);S(`
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${V(k)}</h2>
                      <span class="badge ${u.isPermanent?"badge-success":"badge-neutral"}">
                        ${u.isPermanent?"Permanent Gamertag":"24h Web Guest"}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${V(H)} (${V(M(u.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" id="btn-close-profile-modal" class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${X(u.visitCount)}x</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${V(Pn(u.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR SELF</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${X(u.selfPaidCount)}/${X(u.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${j(u.selfSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${u.giftOrderCount>0?"var(--warning)":"var(--text-primary)"};">${X(u.giftPaidCount)}/${X(u.giftOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${j(u.giftSpendIdr)}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">DEVICE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${u.device==="desktop"?"Desktop":"Mobile"} &middot; ${V(u.country||u.region||"ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${X(u.visitorIds?.length||1)} browser${(u.visitorIds?.length||1)>1?"s":""}</div>
                  </div>
                </div>

                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                    <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${X(O.length)})</span>
                    ${u.giftedRecipients?.length?`<span class="badge badge-warning mono">${V(u.giftedRecipients.join(", "))}</span>`:""}
                  </div>
                  ${m2(O,!0)}
                </div>

                <div>
                  <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                    Purchased for Self (${X(i.length)})
                  </div>
                  ${m2(i,!1)}
                </div>
              </div>
            `,($)=>{let y=$.querySelector("#btn-close-profile-modal");if(y)y.addEventListener("click",x)})}catch(n){x(),q(n?.message||"Failed loading profile details","error")}}function C1(I,n){let u=I.liveFilter||"ALL",i=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),O=n.visitors.filter((H)=>{if(u==="CHECKOUT")return H.stage==="checkout"||H.stage==="qris"||H.stage==="done";if(u==="BROWSING")return H.stage==="browsing"||H.stage==="history";if(u==="MOBILE")return H.device==="mobile";if(u==="DESKTOP")return H.device==="desktop";return!0}),f=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],h=p(O,I.liveNowPage||1,10);I.liveNowPage=h.page;let k=h.total===0?`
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
                ${h.items.map((H)=>{let $=G1(H),y=String(H.sessionId||"").slice(-6).toUpperCase(),N=H.gamertag?H.gamertag:`Visitor #${y}`,z=Z1(i-(H.firstSeenAt||i)),E=Nn(H.lastSeenAt,i),A=H.device==="desktop"?"Desktop":"Mobile",Y=H.storeMode==="minecoins"?"Minecoins":"The Hive",W=`${H.region||"ID"} • ${H.currency||"IDR"}`,_=H.country&&H.country!==H.region?`<span class="badge badge-neutral mono">${V(H.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${$.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${V(N)}</span>
                                  <span class="badge ${$.badgeCls}">${V($.badge)}</span>
                                  ${H.orderId?`<span class="badge badge-neutral mono">#${V(H.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${V($.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${V(E)}</div>
                                <div>On site ${V(z)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${V(Y)}</span>
                              <span class="badge badge-neutral mono">${V(W)}</span>
                              ${_}
                              <span class="badge badge-neutral">${V(A)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${V(y)}</span>
                            </div>
                          </div>
                        `}).join("")}
                ${B({page:h.page,totalPages:h.totalPages,total:h.total,pageSize:10,action:"live-now-page",label:"active visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${V(I.presenceError)}</div>`:""}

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
        ${f.map((H)=>`
                  <button
                    type="button"
                    data-live-filter="${H.key}"
                    class="btn btn-sm btn-pill ${u===H.key?"btn-primary":"btn-secondary"}"
                  >${V(H.label)}</button>
                `).join("")}
      </div>

      ${k}
    `}function U1(I){let n=I.visitorStatsRange||"24h",u=En.find((W)=>W.key===n)||En[1],i=I.visitorStats;if(!i&&I.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let O=i||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},f=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),h=Array.isArray(O.trend)?O.trend:[],k=Math.max(1,...h.map((W)=>Number(W.uniqueVisitors)||0)),H=h.length>20?5:h.length>12?3:h.length>8?2:1,$=(O.byDevice?.mobile||0)+(O.byDevice?.desktop||0),y=$>0?Math.round((O.byDevice?.mobile||0)/$*100):0,N=$>0?100-y:0,z=Math.max(0,O.uniqueVisitors-O.returningVisitors),E=h.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${h.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${h.map((W,_)=>{let K=Number(W.uniqueVisitors)||0,Z=K>0?Math.max(8,Math.round(K/k*100)):3,G=_===0||_===h.length-1||_%H===0,F=K>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${V(W.label)}: ${K} unique visitor${K===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${K>0&&h.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${K}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${Z}%;border-radius:4px 4px 2px 2px;background:${F};opacity:${K>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${G?V(W.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,A=p(O.frequentList||[],I.liveFrequentPage||1,10);I.liveFrequentPage=A.page;let Y=A.total===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div data-anim-panel="live-freq-list" style="display:grid;gap:8px;">
                ${A.items.map((W)=>{let _=String(W.visitorId||"").slice(-6).toUpperCase(),K=W.gamertag?W.gamertag:`Guest #${_}`,Z=Number(W.visitCount)>=3,G=Nn(new Date(W.lastSeenAt).getTime(),f),F=Pn(W.firstSeenAt),K0=W.country||W.region||"ID",V0=W.device==="desktop"?"Desktop":"Mobile",t=W.profileKey||W.visitorId;return`
                          <button
                            type="button"
                            data-open-profile="${V(t)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${V(K)}</span>
                                <span class="badge ${Z?"badge-warning":"badge-accent"} mono">${Z?"Frequent":"Returning"} &middot; ${X(W.visitCount)}x</span>
                                ${W.qrisCount>0?`<span class="badge badge-success mono">${X(W.qrisCount)} QRIS</span>`:""}
                                ${W.checkoutCount>0?`<span class="badge badge-neutral mono">${X(W.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${V(K0)}</span>
                                <span class="badge badge-neutral">${V(V0)}</span>
                                <span class="mono">First seen ${V(F)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${V(G)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `}).join("")}
                ${B({page:A.page,totalPages:A.totalPages,total:A.total,pageSize:10,action:"live-frequent-page",label:"visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${V(I.visitorStatsError)}</div>`:""}

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${En.map((W)=>`
                <button
                  type="button"
                  data-stats-range="${W.key}"
                  class="btn btn-sm btn-pill ${n===W.key?"btn-primary":"btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${W.label}</button>
              `).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${X(O.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${En.map((W)=>{let _=Number(O.windows?.[W.key])||0,K=n===W.key;return`
              <button
                type="button"
                data-stats-range="${W.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${K?"var(--accent)":"var(--border-subtle)"};background:${K?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${K?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${W.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${X(_)}</div>
              </button>
            `}).join("")}
      </div>

      <div data-anim-panel="live-stats-body" style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${V(u.label)})</div>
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
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${X(n==="all"?z:O.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${y}% mobile &middot; ${N}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${V(u.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${X(h.length?Math.max(...h.map((W)=>W.uniqueVisitors||0)):0)}</span>
        </div>
        ${E}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${V(u.label)})</div>
          ${O.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${O.topRegions.map((W)=>`<span class="badge badge-neutral mono">${V(W.region)} &middot; ${X(W.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${V(u.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${X(O.byDevice?.mobile||0)}</strong> (${y}%)</span>
            <span>Desktop <strong class="mono">${X(O.byDevice?.desktop||0)}</strong> (${N}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${y}%;background:var(--accent);"></div>
            <div style="width:${N}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs Gifted purchases (${V(u.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${X(O.frequentList.length)} shown</span>
        </div>
        ${Y}
      </div>
      </div>
    `}function x1(I){let n=I.visitorProfiles,u=I.visitorProfileFilter||"all",i=I.visitorProfileSearch||"";if(!n&&I.visitorProfilesLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;let O=n||{knownCount:0,guest24hCount:0,profiles:[],serverTime:new Date().toISOString()},f=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),h=[{key:"all",label:`All (${X(O.knownCount+O.guest24hCount)})`},{key:"known",label:`Gamertags Permanent (${X(O.knownCount)})`},{key:"guests",label:`Web Guests 24h (${X(O.guest24hCount)})`}],k=p(O.profiles||[],I.visitorProfilePage||1,10);I.visitorProfilePage=k.page;let H=k.total===0?`
              <div data-anim-panel="live-profiles-list" class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Players who save their Gamertag are kept permanently with full Self vs Gifted-to-Others order history. Web guests without a Gamertag are kept for 24 hours.
                </div>
              </div>
            `:`
              <div data-anim-panel="live-profiles-list" style="display:grid;gap:10px;">
                ${k.items.map(($)=>{let y=String($.visitorIds?.[0]||$.profileKey||"").slice(-6).toUpperCase(),N=$.gamertag?$.gamertag:`Guest #${y}`,z=Nn(new Date($.lastSeenAt).getTime(),f),E=M($.lastSeenAt),A=Pn($.firstSeenAt),Y=$.country||$.region||"ID",W=$.device==="desktop"?"Desktop":"Mobile",_=$.visitCount>=3?"badge-warning":$.visitCount>=2?"badge-accent":"badge-neutral",K=$.giftedRecipients&&$.giftedRecipients.length>0?$.giftedRecipients.slice(0,3).join(", ")+($.giftedRecipients.length>3?` +${$.giftedRecipients.length-3}`:""):"";return`
                          <button
                            type="button"
                            data-open-profile="${V($.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${$.isPermanent?"var(--success)":"var(--border-strong)"};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${V(N)}</span>
                                  <span class="badge ${$.isPermanent?"badge-success":"badge-neutral"}">
                                    ${$.isPermanent?"Permanent":"24h Guest"}
                                  </span>
                                  <span class="badge ${_} mono">${X($.visitCount)}x visits</span>
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${$.selfOrderCount>0?`<span class="badge badge-success mono">Self: ${X($.selfPaidCount)}/${X($.selfOrderCount)} (${j($.selfSpendIdr)})</span>`:""}
                                  ${$.giftOrderCount>0?`<span class="badge badge-warning mono">For Others: ${X($.giftOrderCount)} &rarr; ${V(K)}</span>`:""}
                                  ${$.totalOrderCount===0?'<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>':""}
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${V(z)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${V(E)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${V(Y)}</span>
                              <span class="badge badge-neutral">${V(W)}</span>
                              <span class="mono">First seen ${V(A)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `}).join("")}
                ${B({page:k.page,totalPages:k.totalPages,total:k.total,pageSize:10,action:"live-profiles-page",label:"profiles",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.visitorProfilesError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${V(I.visitorProfilesError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAG PROFILES (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${X(O.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved forever with Self &amp; Gifted orders</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (LAST 24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${X(O.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Auto-cleared after 24h (stats preserved)</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${h.map(($)=>`
                    <button
                      type="button"
                      data-profile-filter="${$.key}"
                      class="btn btn-sm btn-pill ${u===$.key?"btn-primary":"btn-secondary"}"
                    >${V($.label)}</button>
                  `).join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="field-input"
          value="${V(i)}"
          placeholder="Search gamertag or guest ID..."
          style="flex:1;min-width:210px;max-width:340px;"
        />
      </div>

      ${H}
    `}function b2(I){let{state:n}=I,u=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},i=n.liveSubTab==="stats"?"stats":n.liveSubTab==="profiles"?"profiles":"live",O=n.liveRefreshMs??5000,f=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],h=i==="stats"?n.visitorStatsLoading:i==="profiles"?n.visitorProfilesLoading:n.presenceLoading,k=i==="stats"?"First-party unique visitors, WIB daily totals, and returning repeat visitor analytics":i==="profiles"?"Permanent Last Seen for Gamertag players (Self vs Gifted purchases) & 24h recent web guests":`Real-time 60s heartbeats + instant action updates from zwush.store (auto-expires after ${u.ttlSeconds}s)`;return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="${u.totalOnline>0?"live-pulse-dot":""}" style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
              <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Live Storefront &amp; Traffic</h1>
            </div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${V(k)}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${i==="live"?`
                      <div class="surface" style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;">
                        ${f.map((H)=>`
                                  <button
                                    type="button"
                                    data-live-refresh="${H.ms}"
                                    class="btn btn-sm btn-pill ${O===H.ms?"btn-primary":"btn-ghost"}"
                                    style="min-height:28px;padding:3px 10px;font-size:11.5px;"
                                  >${H.label}</button>
                                `).join("")}
                      </div>
                    `:""}
            <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary btn-pill" ${h?"disabled":""}>
              ${C.refresh}<span>${h?"Syncing...":"Refresh"}</span>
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
        ${i==="stats"?U1(n):i==="profiles"?x1(n):C1(n,u)}
        </div>
      </div>
    `}function s2(I,n){let{state:u,render:i}=n,O=null,f=async($)=>{let y=$.target.closest("[data-page-action]");if(y&&!y.disabled){let _=y.getAttribute("data-page-action"),K=Math.max(1,Number(y.getAttribute("data-page"))||1);if(_==="live-now-page"){u.liveNowPage=K,n.markPanelChange?.("live-now-list"),i();return}if(_==="live-frequent-page"){u.liveFrequentPage=K,n.markPanelChange?.("live-freq-list"),i();return}if(_==="live-profiles-page"){u.visitorProfilePage=K,n.markPanelChange?.("live-profiles-list"),i();return}}let N=$.target.closest("[data-open-profile]");if(N){let _=N.getAttribute("data-open-profile");if(_)Q1(_);return}let z=$.target.closest("[data-live-subtab]");if(z){let _=z.getAttribute("data-live-subtab"),K=_==="stats"?"stats":_==="profiles"?"profiles":"live";if(u.liveSubTab!==K){if(u.liveSubTab=K,n.pushHistoryState?.(),i(),K==="stats")await w0(n);else if(K==="profiles")await A0(n);else await N0(n);if(u.authenticated&&u.activeTab==="live")i()}return}let E=$.target.closest("[data-stats-range]");if(E){let _=E.getAttribute("data-stats-range")||"24h";if(u.visitorStatsRange!==_||!u.visitorStats){if(u.visitorStatsRange=_,u.liveFrequentPage=1,i(),await w0(n,_),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-stats-body"),i()}return}let A=$.target.closest("[data-profile-filter]");if(A){let _=A.getAttribute("data-profile-filter")||"all";if(u.visitorProfileFilter!==_){if(u.visitorProfileFilter=_,u.visitorProfilePage=1,i(),await A0(n),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-profiles-list"),i()}return}let Y=$.target.closest("[data-live-filter]");if(Y){u.liveFilter=Y.getAttribute("data-live-filter")||"ALL",u.liveNowPage=1,n.markPanelChange?.("live-now-list"),i();return}let W=$.target.closest("[data-live-refresh]");if(W){u.liveRefreshMs=Number(W.getAttribute("data-live-refresh"))||0,i();return}if($.target.closest("#btn-live-refresh-now")){if(u.liveSubTab==="stats"){if(await Promise.all([w0(n),N0(n)]),i(),u.visitorStatsError)q(u.visitorStatsError,"error")}else if(u.liveSubTab==="profiles"){if(await Promise.all([A0(n),N0(n)]),i(),u.visitorProfilesError)q(u.visitorProfilesError,"error")}else if(await N0(n),i(),u.presenceError)q(u.presenceError,"error")}},h=($)=>{if($.target&&$.target.id==="last-seen-search"){if(u.visitorProfileSearch=$.target.value||"",u.visitorProfilePage=1,O)clearTimeout(O);O=setTimeout(async()=>{if(await A0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="profiles"){i();let y=document.getElementById("last-seen-search");if(y)y.focus(),y.setSelectionRange(y.value.length,y.value.length)}},320)}};I.addEventListener("click",f),I.addEventListener("input",h);let k=null,H=u.liveRefreshMs??5000;if(H>0&&u.liveSubTab==="live")k=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live"||u.liveSubTab!=="live")return;if(await N0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="live")i()},H);return()=>{if(I.removeEventListener("click",f),I.removeEventListener("input",h),O)clearTimeout(O);if(k)clearInterval(k)}}function l2(I=[]){let n=Array.isArray(I)?I:[],u=n.length;if(u===0)return{total:0,successCount:0,failedOrRefunded:0,successRate:0,refundFailRate:0,giftedCount:0,giftedRate:0,repeatRate:0,topProducts:[],allProducts:[],topBuyers:[],allOrderBuyers:[],avgDailyTokens:0};let i=0,O=0,f=0,h=0,k=0,$=Date.now()-2592000000,y=new Map,N=new Map;for(let Z of n){let G=String(Z?.status||"").toUpperCase(),F=G==="SUCCESS",K0=["FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(G),V0=["CANCELLED","EXPIRED","REFUNDED"].includes(G);if(F)i+=1;if(K0)f+=1;if(F||K0)O+=1;let t=String(Z?.gamertag||"").trim(),g0=String(Z?.buyerGamertag||"").trim(),b0=Boolean(g0&&t&&g0.toLowerCase()!==t.toLowerCase());if(b0&&!V0)h+=1;let Z0=new Date(Z?.createdAt||0).getTime()||0,G0=Number(Z?.totalNominal)||0,Q0=Number(Z?.tokenCost)||0;if(F&&Z0>=$&&Q0>0)k+=Q0;if(!V0&&G0>0){let z0=String(Z?.itemName||"Unknown Item").trim(),m=y.get(z0)||{itemName:z0,qty:0,revenue:0,lastAt:Z?.createdAt||null,orders:[]};if(m.qty+=1,m.revenue+=G0,m.orders.push(Z),Z0>(new Date(m.lastAt||0).getTime()||0))m.lastAt=Z?.createdAt||m.lastAt;y.set(z0,m)}if(F){let z0=(g0||t||String(Z?.platformUserId||"Guest")).trim(),m=z0.toLowerCase(),r=N.get(m)||{gamertag:z0,selfCount:0,giftCount:0,totalSpend:0,lastAt:Z?.createdAt||null,recipients:new Set,orders:[]};if(b0){if(r.giftCount+=1,t)r.recipients.add(t)}else r.selfCount+=1;if(r.totalSpend+=G0,r.orders.push(Z),Z0>(new Date(r.lastAt||0).getTime()||0))r.lastAt=Z?.createdAt||r.lastAt;N.set(m,r)}}let z=Array.from(y.values()).reduce((Z,G)=>Z+G.revenue,0),E=Array.from(y.values()).sort((Z,G)=>G.revenue-Z.revenue||G.qty-Z.qty).map((Z)=>({...Z,avgPrice:Z.qty>0?Math.round(Z.revenue/Z.qty):0,share:z>0?Math.max(4,Math.round(Z.revenue/z*100)):0,orders:[...Z.orders].sort((G,F)=>(new Date(F.createdAt||0).getTime()||0)-(new Date(G.createdAt||0).getTime()||0))})),A=E.slice(0,5),Y=Array.from(N.values()).map((Z)=>({...Z,recipients:Array.from(Z.recipients),orders:[...Z.orders].sort((G,F)=>(new Date(F.createdAt||0).getTime()||0)-(new Date(G.createdAt||0).getTime()||0))})).sort((Z,G)=>G.totalSpend-Z.totalSpend||G.selfCount+G.giftCount-(Z.selfCount+Z.giftCount)),W=Y.filter((Z)=>Z.selfCount+Z.giftCount>=2).length,_=Y.slice(0,5),K=n.filter((Z)=>!["CANCELLED","EXPIRED","REFUNDED"].includes(String(Z?.status||"").toUpperCase())).length;return{total:u,successCount:i,failedOrRefunded:f,successRate:O>0?Math.round(i/O*1000)/10:0,refundFailRate:O>0?Math.round(f/O*1000)/10:0,giftedCount:h,giftedRate:K>0?Math.round(h/K*1000)/10:0,repeatRate:Y.length>0?Math.round(W/Y.length*1000)/10:0,topProducts:A,allProducts:E,topBuyers:_,allOrderBuyers:Y,avgDailyTokens:k/30}}function F1(I,n,u){let i=I?.windows||{},O={day:{key:"24h",label:"24H Unique",val:Number(I?.todayWibUnique??i["24h"])||0},week:{key:"7d",label:"7D Unique",val:Number(i["7d"])||0},month:{key:"30d",label:"30D Unique",val:Number(i["30d"])||0},year:{key:"1y",label:"1Y Unique",val:Number(i["1y"])||0},all:{key:"all",label:"All-Time Unique",val:Number(i.all)||0}},f=O[n]||O.all,h=f.val,k=h>0&&u>0?Math.min(100,Math.round(u/h*1000)/10):0;return{label:f.label,unique:h,cvr:k,returnRate:Number(I?.returnRatePercent)||0}}function o2(I,n=[]){let u=new Map;for(let O of n){let f=String(O.gamertag||"").trim().toLowerCase();if(!f)continue;u.set(f,{gamertag:O.gamertag,online:!1,selfCount:Number(O.selfCount)||0,giftCount:Number(O.giftCount)||0,totalSpend:Number(O.totalSpend)||0,visits:0,lastAt:O.lastAt||null,recipients:Array.isArray(O.recipients)?O.recipients:[],orders:Array.isArray(O.orders)?O.orders:[]})}let i=(I.visitorProfiles?.profiles||[]).filter((O)=>(O?.isKnown||O?.isPermanent)&&O?.gamertag);for(let O of i){let f=String(O.gamertag||"").trim().toLowerCase();if(!f)continue;let h=u.get(f),k=Number(O.selfOrderCount)||0,H=Number(O.giftOrderCount??O.giftedOrderCount)||0,$=(Number(O.selfSpendIdr??O.selfTotalNominal)||0)+(Number(O.giftSpendIdr??O.giftedTotalNominal)||0),y=Array.isArray(O.giftedRecipients)?O.giftedRecipients:[];if(h){h.online=Boolean(O.isOnline),h.visits=Math.max(h.visits,Number(O.visitCount)||0),h.selfCount=Math.max(h.selfCount,k),h.giftCount=Math.max(h.giftCount,H),h.totalSpend=Math.max(h.totalSpend,$);let N=new Set([...h.recipients,...y]);if(h.recipients=Array.from(N),O.lastSeenAt){let z=new Date(O.lastSeenAt).getTime()||0,E=new Date(h.lastAt||0).getTime()||0;if(z>E)h.lastAt=O.lastSeenAt}}else u.set(f,{gamertag:O.gamertag,online:Boolean(O.isOnline),selfCount:k,giftCount:H,totalSpend:$,visits:Number(O.visitCount)||0,lastAt:O.lastSeenAt||null,recipients:y,orders:[]})}return Array.from(u.values()).sort((O,f)=>f.totalSpend-O.totalSpend||f.selfCount+f.giftCount-(O.selfCount+O.giftCount)||f.visits-O.visits)}function T1(I,n,u){if(u)return"Brazil Era";return{day:"Today",week:"7 Days",month:"30 Days",year:"1 Year",all:"All Time"}[n]||String(I||"All Time").split("(")[0].trim()}function r2(I,n,{onBackToList:u=null}={}){if(!I)return;let i=1,O=()=>{let h=p(I.orders||[],i,10);return i=h.page,`
          <div id="home-product-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${u?'<button type="button" id="btn-prod-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Products</button>':""}
                  <span class="badge badge-accent mono">${I.share}% share</span>
                </div>
                <h3 style="margin:6px 0 0;font-size:17px;font-weight:900;word-break:break-word;">${V(I.itemName)}</h3>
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
                <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${j(I.revenue)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Avg Price</div>
                <div class="mono" style="font-size:15px;font-weight:900;margin-top:2px;">${j(I.avgPrice)}</div>
              </div>
            </div>

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Orders (${X(h.total)})</div>
              ${h.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No matching order rows loaded.</div>':h.items.map((k)=>`
                                  <button type="button" data-jump-order="${V(k.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono" style="font-size:12.5px;">${V(k.gamertag||"-")}</strong>
                                        ${a(k.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${V(k.id)} &middot; ${V(M(k.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${j(k.totalNominal)}</strong>
                                  </button>
                                `).join("")}
              ${B({page:h.page,totalPages:h.totalPages,total:h.total,pageSize:10,action:"prod-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},f=(h,{animateList:k=!1}={})=>{if(h.innerHTML=O(),k)h.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");h.querySelector("#btn-prod-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),h.querySelectorAll("[data-jump-order]").forEach((H)=>{H.addEventListener("click",()=>{let $=H.getAttribute("data-jump-order");x({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:$})})}),h.querySelectorAll("[data-page-action='prod-detail-page']").forEach((H)=>{H.addEventListener("click",()=>{if(H.disabled)return;i=Math.max(1,Number(H.getAttribute("data-page"))||1),f(h,{animateList:!0})})})};S(O(),f,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function Bn(I,n,{skipHistory:u=!1}={}){let i="",O="revenue",f=1,h=()=>{let H=i.trim().toLowerCase(),$=(I||[]).filter((N)=>!H||String(N.itemName||"").toLowerCase().includes(H)).sort((N,z)=>O==="qty"?z.qty-N.qty||z.revenue-N.revenue:z.revenue-N.revenue||z.qty-N.qty),y=p($,f,10);return f=y.page,`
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
                value="${V(i)}"
                placeholder="Search item name..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-prod-sort="revenue" class="btn btn-sm btn-pill ${O==="revenue"?"btn-primary":"btn-secondary"}">Revenue</button>
                <button type="button" data-prod-sort="qty" class="btn btn-sm btn-pill ${O==="qty"?"btn-primary":"btn-secondary"}">Units</button>
              </div>
            </div>

            ${y.total===0?`<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No products match "${V(i)}".</div>`:`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${y.items.map((N,z)=>`
                                   <button type="button" data-pick-product="${V(N.itemName)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;">
                                       <div class="truncate" style="min-width:0;font-size:13px;">
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;">#${y.startIdx+z+1}</span>
                                         <strong style="margin-left:4px;">${V(N.itemName)}</strong>
                                       </div>
                                       <span class="mono" style="font-weight:800;font-size:13px;color:var(--accent-text);flex-shrink:0;">${j(N.revenue)}</span>
                                     </div>
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:11.5px;color:var(--text-muted);">
                                       <span class="mono">${X(N.qty)} sold &middot; Avg ${j(N.avgPrice)}</span>
                                       <span class="mono">${N.share}% share &rarr;</span>
                                     </div>
                                     <div style="width:100%;height:5px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${N.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${B({page:y.page,totalPages:y.totalPages,total:y.total,pageSize:10,action:"all-products-page",label:"products",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},k=(H,$=!1,y=null,N=!1)=>{if(H.innerHTML=h(),N&&!$)H.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let z=H.querySelector("#modal-products-search");if($&&z){if(z.focus(),y!==null)z.setSelectionRange(y,y)}z?.addEventListener("input",(E)=>{i=E.target.value||"",f=1,k(H,!0,E.target.selectionStart,!1)}),H.querySelectorAll("[data-prod-sort]").forEach((E)=>{E.addEventListener("click",()=>{O=E.getAttribute("data-prod-sort")||"revenue",f=1,k(H,!1,null,!0)})}),H.querySelectorAll("[data-pick-product]").forEach((E)=>{E.addEventListener("click",()=>{let A=E.getAttribute("data-pick-product"),Y=(I||[]).find((W)=>W.itemName===A);if(Y)r2(Y,n,{onBackToList:(W)=>Bn(I,n,W)})})}),H.querySelectorAll("[data-page-action='all-products-page']").forEach((E)=>{E.addEventListener("click",()=>{if(E.disabled)return;f=Math.max(1,Number(E.getAttribute("data-page"))||1),k(H,!1,null,!0)})})};S(h(),k,{skipHistory:u})}function a2(I,n,{onBackToList:u=null}={}){if(!I)return;let i=1,O=(Number(I.selfCount)||0)+(Number(I.giftCount)||0),f=I.orders&&I.orders.length>0?I.orders:(n.state.orders||[]).filter((H)=>{let $=String(I.gamertag||"").toLowerCase();return String(H?.buyerGamertag||"").toLowerCase()===$||String(H?.gamertag||"").toLowerCase()===$}),h=()=>{let H=p(f,i,10);return i=H.page,`
          <div id="home-buyer-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${u?'<button type="button" id="btn-buyer-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Buyers</button>':""}
                  ${I.online?'<span class="badge badge-success">ONLINE NOW</span>':""}
                  ${I.visits>0?`<span class="badge badge-neutral mono">${X(I.visits)} visits</span>`:""}
                </div>
                <h3 class="mono" style="margin:6px 0 0;font-size:18px;font-weight:900;word-break:break-word;">${V(I.gamertag)}</h3>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                  Last activity: ${V(k0(I.lastAt))}${I.lastAt?` (${V(M(I.lastAt))})`:""}
                </div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Total Spend</div>
                <div class="mono" style="font-size:14.5px;font-weight:900;color:var(--accent-text);margin-top:2px;">${j(I.totalSpend)}</div>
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
                         ${I.recipients.map(($)=>`<span class="badge badge-purple mono">${V($)}</span>`).join("")}
                       </div>`:""}

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Order History (${X(Math.max(O,H.total))})</div>
              ${H.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No loaded order rows for this buyer yet.</div>':H.items.map(($)=>{let y=Boolean($.buyerGamertag&&$.gamertag&&String($.buyerGamertag).toLowerCase()!==String($.gamertag).toLowerCase());return`
                                  <button type="button" data-jump-order="${V($.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="truncate" style="font-size:13px;">${V($.itemName)}</strong>
                                        ${y?`<span class="badge badge-purple">GIFT &rarr; ${V($.gamertag)}</span>`:""}
                                        ${a($.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${V($.id)} &middot; ${V(M($.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${j($.totalNominal)}</strong>
                                  </button>
                                `}).join("")}
              ${B({page:H.page,totalPages:H.totalPages,total:H.total,pageSize:10,action:"buyer-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},k=(H,{animateList:$=!1}={})=>{if(H.innerHTML=h(),$)H.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");H.querySelector("#btn-buyer-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),H.querySelectorAll("[data-jump-order]").forEach((y)=>{y.addEventListener("click",()=>{let N=y.getAttribute("data-jump-order");x({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:N})})}),H.querySelectorAll("[data-page-action='buyer-detail-page']").forEach((y)=>{y.addEventListener("click",()=>{if(y.disabled)return;i=Math.max(1,Number(y.getAttribute("data-page"))||1),k(H,{animateList:!0})})})};S(h(),k,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function dn(I,n,{skipHistory:u=!1}={}){let i="",O="ALL",f="spend",h=1,k=()=>{let $=i.trim().toLowerCase(),y=(I||[]).filter((z)=>{if(O==="REPEAT"&&z.selfCount+z.giftCount<2)return!1;if(O==="GIFTED"&&z.giftCount<=0)return!1;if($&&!String(z.gamertag||"").toLowerCase().includes($))return!1;return!0}).sort((z,E)=>f==="orders"?E.selfCount+E.giftCount-(z.selfCount+z.giftCount)||E.totalSpend-z.totalSpend:E.totalSpend-z.totalSpend||E.selfCount+E.giftCount-(z.selfCount+z.giftCount)),N=p(y,h,10);return h=N.page,`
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
                value="${V(i)}"
                placeholder="Search buyer gamertag..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-buyer-sort="spend" class="btn btn-sm btn-pill ${f==="spend"?"btn-primary":"btn-secondary"}">Spend</button>
                <button type="button" data-buyer-sort="orders" class="btn btn-sm btn-pill ${f==="orders"?"btn-primary":"btn-secondary"}">Orders</button>
              </div>
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" data-buyer-filter="ALL" class="btn btn-sm btn-pill ${O==="ALL"?"btn-primary":"btn-secondary"}">All (${X(I.length)})</button>
              <button type="button" data-buyer-filter="REPEAT" class="btn btn-sm btn-pill ${O==="REPEAT"?"btn-primary":"btn-secondary"}">Repeat 2+ (${X(I.filter((z)=>z.selfCount+z.giftCount>=2).length)})</button>
              <button type="button" data-buyer-filter="GIFTED" class="btn btn-sm btn-pill ${O==="GIFTED"?"btn-primary":"btn-secondary"}">Gifted Others (${X(I.filter((z)=>z.giftCount>0).length)})</button>
            </div>

            ${N.total===0?'<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No buyers match this filter.</div>':`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${N.items.map((z,E)=>`
                                   <button type="button" data-pick-buyer="${V(z.gamertag)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <span class="mono" style="font-size:11px;color:var(--text-muted);">#${N.startIdx+E+1}</span>
                                         ${z.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${V(z.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${X(z.selfCount)}x &middot; Gifted ${X(z.giftCount)}x${z.visits>0?` &middot; ${X(z.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13px;color:var(--accent-text);">${j(z.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${V(k0(z.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${B({page:N.page,totalPages:N.totalPages,total:N.total,pageSize:10,action:"all-buyers-page",label:"buyers",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},H=($,y=!1,N=null,z=!1)=>{if($.innerHTML=k(),z&&!y)$.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let E=$.querySelector("#modal-buyers-search");if(y&&E){if(E.focus(),N!==null)E.setSelectionRange(N,N)}E?.addEventListener("input",(A)=>{i=A.target.value||"",h=1,H($,!0,A.target.selectionStart,!1)}),$.querySelectorAll("[data-buyer-filter]").forEach((A)=>{A.addEventListener("click",()=>{O=A.getAttribute("data-buyer-filter")||"ALL",h=1,H($,!1,null,!0)})}),$.querySelectorAll("[data-buyer-sort]").forEach((A)=>{A.addEventListener("click",()=>{f=A.getAttribute("data-buyer-sort")||"spend",h=1,H($,!1,null,!0)})}),$.querySelectorAll("[data-pick-buyer]").forEach((A)=>{A.addEventListener("click",()=>{let Y=A.getAttribute("data-pick-buyer"),W=(I||[]).find((_)=>_.gamertag===Y);if(W)a2(W,n,{onBackToList:(_)=>dn(I,n,_)})})}),$.querySelectorAll("[data-page-action='all-buyers-page']").forEach((A)=>{A.addEventListener("click",()=>{if(A.disabled)return;h=Math.max(1,Number(A.getAttribute("data-page"))||1),H($,!1,null,!0)})})};S(k(),H,{skipHistory:u})}function t2(I){let{state:n}=I,u=E0(n),i=u?.performance||{label:"All Time",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0},O=a0(n.orders||[]),f=Number(u?.channels?.QRIS)||0,h=D0(u,n.accounts,n.ledgerEntries),k=l2(n.orders||[]),H=Number(n.presence?.totalOnline)||0,$=(Number(n.presence?.byStage?.checkout)||0)+(Number(n.presence?.byStage?.qris)||0),y=F1(n.visitorStats,n.financeRange||"all",Number(i.salesCount)||0),N=k.avgDailyTokens>0&&h.totalTokens>0?Math.round(h.totalTokens/k.avgDailyTokens):null,z=h.totalCostumeTokens>0?` + ${X(h.totalCostumeTokens)} cos`:"",E=h.totalAllTokens<=0?"0 tok":N!==null?`~${N}d runway (${X(h.totalTokens)} tok${z})`:`${X(h.totalTokens)} tok${z} ready`,A=[...n.orders||[]].sort((G,F)=>(new Date(F.createdAt||0).getTime()||0)-(new Date(G.createdAt||0).getTime()||0)).slice(0,5),Y=o2(n,k.allOrderBuyers),W=Y.slice(0,5),_=(u?.categories||[]).filter((G)=>G.code==="HIVE"||G.code==="COIN"),K=n.hiveEventSale||null,Z=T1(i.label,n.financeRange||"all",Boolean(n.brazilEraOnly));return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Executive Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Business Overview</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${V(i.label)} &middot; ${n.maintenance?.active?"Maintenance Mode":"Storefront Live"} &middot;
              <span class="mono" style="color:var(--accent-text);font-weight:700;">${X(H)} online</span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
              ${C.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${C.plus}<span>Quick Log</span>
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
          ${f>0?`<button type="button" data-open-balance-sync="transfer" class="badge badge-accent mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       GoPay QRIS ${j(f)} ready to settle
                     </button>`:`<button type="button" data-nav="finance" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Treasury: ${j(u?.bankBalance||0)}
                     </button>`}
          <button type="button" data-nav-finance-subtab="wallets" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            Stock: ${V(E)}
          </button>
          <button type="button" data-nav="live" class="badge badge-info" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            <span class="${H>0?"live-pulse-dot":""}" style="width:7px;height:7px;border-radius:99px;background:var(--info);flex-shrink:0;"></span>
            <span>${X(H)} Live${$>0?` · ${$} Checkout`:""}</span>
          </button>
          ${K?.enabled?`<button type="button" data-nav-store-subtab="promos" class="badge badge-purple" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Event: ${V(K.eventName||"Hive Sale")} (-${Number(K.discountPercent)||0}%)
                     </button>`:""}
        </div>

        <!-- Core Business KPI Strip -->
        <div class="grid-4">
          <div class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Gross Revenue</span>
              <span class="badge badge-muted" style="font-size:10.5px;">${V(Z)}</span>
            </div>
            <div class="mono kpi-val">${j(i.grossRevenue)}</div>
            <div class="mono kpi-sub">AOV <strong style="color:var(--text-secondary);">${j(i.aov)}</strong></div>
          </div>

          <button type="button" data-nav="finance" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Net Profit</span>
              <span class="badge ${i.netProfit>=0?"badge-success":"badge-danger"} mono" style="font-size:10.5px;">${i.marginPercent}%</span>
            </div>
            <div class="mono kpi-val" style="color:${i.netProfit>=0?"var(--success)":"var(--danger)"};">${j(i.netProfit)}</div>
            <div class="mono kpi-sub">COGS ${j(i.capitalCost)}</div>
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
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${V(y.label)}</span>
              <span class="badge badge-purple mono" style="font-size:10.5px;">${y.cvr}% CVR</span>
            </div>
            <div class="mono kpi-val">${X(y.unique)}</div>
            <div class="mono kpi-sub">${y.returnRate}% returning &middot; ${X(H)} live</div>
          </button>
        </div>

        <!-- Business Intelligence Row: Sales Performance + Top Products & Mix -->
        <div class="grid-split">
          <div style="display:flex;flex-direction:column;gap:14px;min-width:0;">
            ${F2(I)}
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
                         ${k.topProducts.map((G)=>`
                                   <button type="button" data-home-product="${V(G.itemName)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:12.5px;">
                                       <div class="truncate" style="min-width:0;">
                                         <strong>${V(G.itemName)}</strong>
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;"> &middot; ${X(G.qty)}x</span>
                                       </div>
                                       <span class="mono" style="font-weight:800;flex-shrink:0;">${j(G.revenue)}</span>
                                     </div>
                                     <div style="width:100%;height:6px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${G.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}

            ${_.length>0?`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--border);">
                         ${_.map((G)=>`
                                   <div class="recessed" style="padding:10px 12px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11.5px;color:var(--text-muted);">
                                       <span class="truncate">${V(G.label)}</span>
                                       <strong class="mono">${G.revenueSharePercent}%</strong>
                                     </div>
                                     <div class="mono" style="font-size:14px;font-weight:800;margin-top:3px;">${j(G.grossRevenue)}</div>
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

            ${A.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No orders loaded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${A.map((G)=>{let F=Boolean(G.buyerGamertag&&G.gamertag&&String(G.buyerGamertag).toLowerCase()!==String(G.gamertag).toLowerCase());return`
                                   <button type="button" data-nav-order-id="${V(G.id)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <strong class="truncate" style="font-size:13.5px;">${V(G.itemName)}</strong>
                                         ${F?'<span class="badge badge-purple" style="font-size:10px;padding:1px 7px;">GIFT</span>':""}
                                       </div>
                                       <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         ${V(G.gamertag)} &middot; ${V(G.id)} &middot; ${V(k0(G.createdAt))}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                                       <strong class="mono" style="font-size:13.5px;">${j(G.totalNominal)}</strong>
                                       ${a(G.status)}
                                     </div>
                                   </button>
                                 `}).join("")}
                       </div>`}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Repeat Buyers</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap a buyer or view all (${X(Y.length)})</div>
              </div>
              <button type="button" id="btn-home-all-buyers" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${X(Y.length)}) &rarr;</button>
            </div>

            ${W.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No buyer profiles recorded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${W.map((G)=>`
                                   <button type="button" data-home-buyer="${V(G.gamertag)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;">
                                         ${G.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${V(G.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${X(G.selfCount)}x &middot; Gifted ${X(G.giftCount)}x${G.visits>0?` &middot; ${X(G.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13.5px;color:var(--accent-text);">${j(G.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${V(k0(G.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}
          </div>
        </div>
      </div>
    `}function e2(I,n){let u=I.querySelector("#home-view-root");if(!u)return()=>{};gn(u,n);let i=()=>{let O=l2(n.state.orders||[]),f=o2(n.state,O.allOrderBuyers);return{orderStats:O,allBuyers:f}};return u.querySelector("#btn-home-all-products")?.addEventListener("click",()=>{let{orderStats:O}=i();Bn(O.allProducts,n)}),u.querySelectorAll("[data-home-product]").forEach((O)=>{O.addEventListener("click",()=>{let f=O.getAttribute("data-home-product"),{orderStats:h}=i(),k=h.allProducts.find((H)=>H.itemName===f);if(k)r2(k,n,{onBackToList:()=>Bn(h.allProducts,n)})})}),u.querySelector("#btn-home-all-buyers")?.addEventListener("click",()=>{let{allBuyers:O}=i();dn(O,n)}),u.querySelectorAll("[data-home-buyer]").forEach((O)=>{O.addEventListener("click",()=>{let f=O.getAttribute("data-home-buyer"),{allBuyers:h}=i(),k=h.find((H)=>H.gamertag===f);if(k)a2(k,n,{onBackToList:()=>dn(h,n)})})}),u.querySelectorAll("[data-open-quicklog]").forEach((O)=>{O.addEventListener("click",()=>{_0(n,O.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((O)=>{O.addEventListener("click",()=>{l0(n,O.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.allSettled([p0(n),N0(n),w0(n),A0(n)]),q("Business overview synced","success")}catch(O){q(O?.message||"Failed syncing business overview","error")}finally{n.state.financeLoading=!1,n.render()}}),()=>{}}var nI=5242880,D1=new Set(["image/jpeg","image/png","image/webp"]),pn="https://zwush.store",II=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],L1=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function $I(I){return String(I||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function t0(I={},n=pn){let u=String(n||pn).trim().replace(/\/+$/,"")||pn,i=String(I?.targetMode||"ITEM").toUpperCase(),O=new URLSearchParams;if(i==="ITEM"){let k=String(I?.itemName||"").trim();if(k)O.set("item",k)}else if(i==="BANNER"){let k=String(I?.bannerId||"1").trim()||"1";O.set("banner",k)}else if(i==="CATEGORY"){let k=String(I?.category||"").trim(),H=String(I?.searchQuery||"").trim(),$=String(I?.sort||"").trim();if(k&&k!=="all")O.set("category",k);if(H)O.set("q",H);if($)O.set("sort",$)}let f=$I(I?.voucherCode);if(f)O.set("voucher",f);if(I?.openCheckout&&i==="ITEM")O.set("checkout","1");let h=O.toString();return h?`${u}/?${h}`:`${u}/`}function VI(I={}){let n=Array.isArray(I.catalogItems)?I.catalogItems:[],u=Array.isArray(I.banners)?I.banners:[],i=u.find((O)=>O?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:i?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function f0(I){let n=VI(I);if(!I.linkGen||typeof I.linkGen!=="object")I.linkGen=n;let u=I.linkGen;if(!u.itemName&&!u._itemEdited&&n.itemName)u.itemName=n.itemName;if(!u.bannerId&&n.bannerId)u.bannerId=n.bannerId;return u}async function uI(I,n="Copied to clipboard"){try{await navigator.clipboard.writeText(I),q(n,"success")}catch{q("Copy failed; select URL manually","warning")}}function M1(I){let n="=".repeat((4-I.length%4)%4),u=(I+n).replace(/-/g,"+").replace(/_/g,"/"),i=window.atob(u),O=new Uint8Array(i.length);for(let f=0;f<i.length;++f)O[f]=i.charCodeAt(f);return O}function iI(I){if(!I)return"";let n=new Uint8Array(I),u="";for(let i=0;i<n.byteLength;i++)u+=String.fromCharCode(n[i]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function w1(I){return new Promise((n,u)=>{let i=new FileReader;i.onload=()=>{let O=String(i.result||""),f=O.indexOf(","),h=f>=0?O.slice(f+1):O;n({imageBase64:h,imageMimetype:I.type,previewUrl:O})},i.onerror=()=>u(new Error("Failed reading image file")),i.readAsDataURL(I)})}async function cn(I,n={}){if(!I)throw new Error("No file selected");if(!D1.has(I.type))throw new Error("Image must be JPEG, PNG, or WebP");if(I.size>nI)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(n.maxDimension)||1280),i=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let O="";try{O=URL.createObjectURL(I);let f=await new Promise((H,$)=>{let y=new Image;y.onload=()=>H(y),y.onerror=()=>$(new Error("Image decode failed")),y.src=O}),h=f.naturalWidth||f.width||0,k=f.naturalHeight||f.height||0;if(h>0&&k>0){let H=Math.min(1,u/Math.max(h,k)),$=Math.max(1,Math.round(h*H)),y=Math.max(1,Math.round(k*H)),N=H<1,z=document.createElement("canvas");z.width=$,z.height=y;let E=z.getContext("2d");if(E){E.imageSmoothingEnabled=!0,E.imageSmoothingQuality="high",E.drawImage(f,0,0,$,y);let A=z.toDataURL("image/webp",i);if(A.startsWith("data:image/webp;base64,")){let Y=A.slice(23),W=Math.floor(Y.length*3/4);if((N||W<I.size*0.95)&&W<=nI)return{imageBase64:Y,imageMimetype:"image/webp",previewUrl:A}}}}}catch{}finally{if(O)URL.revokeObjectURL(O)}}return w1(I)}function S1(){if(typeof navigator==="undefined")return"Admin Browser";let I=navigator.userAgent||"";if(/Android/i.test(I))return"Android PWA";if(/iPhone|iPad/i.test(I))return"iOS Device";if(/Linux/i.test(I))return"Linux Desktop";if(/Windows/i.test(I))return"Windows Desktop";if(/Mac/i.test(I))return"Mac Desktop";return"Admin Browser"}async function g1(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let I=await navigator.serviceWorker.getRegistration();if(!I)return null;let n=await I.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function w(I){let[n,u,i,O,f,h,k,H,$,y,N,z,E]=await Promise.allSettled([D("/api/accounts?includeArchived=true"),D("/api/admin/maintenance"),D("/api/vouchers/status"),D("/api/vouchers"),D("/api/banners/admin"),D("/api/catalog"),D("/api/admin/push/vapid-public-key"),D("/api/admin/push/subscriptions"),g1(),D("/api/admin/theme"),D("/api/admin/catalog/minecoins"),D("/api/admin/catalog/hive"),D("/api/admin/hive-sale")]),{state:A}=I;if(n.status==="fulfilled")A.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],A.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(u.status==="fulfilled")A.maintenance=u.value.maintenance||{active:!1,reason:null};if(i.status==="fulfilled")A.globalDiscount=Number(i.value.discountPercent)||0;if(O.status==="fulfilled")A.vouchers=Array.isArray(O.value.vouchers)?O.value.vouchers:[];if(f.status==="fulfilled")A.banners=Array.isArray(f.value.banners)?f.value.banners:[];if(h.status==="fulfilled")A.catalogItems=Array.isArray(h.value.items)?h.value.items:[];if(k.status==="fulfilled")A.vapid={publicKey:k.value.publicKey||"",configured:Boolean(k.value.configured)};if(H.status==="fulfilled")A.pushSubscriptions=Array.isArray(H.value.subscriptions)?H.value.subscriptions:[];if($.status==="fulfilled")A.localPushEndpoint=$.value;if(y.status==="fulfilled")A.storefrontTheme=y.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(N.status==="fulfilled")A.minecoinProducts=Array.isArray(N.value.products)?N.value.products:[],A.minecoinsError=null;else A.minecoinsError=N.reason?.message||"Failed loading Minecoins catalog";if(z.status==="fulfilled")A.adminHiveItems=Array.isArray(z.value.items)?z.value.items:[],A.adminHiveSummary=z.value.summary||null,A.adminHiveError=null;else A.adminHiveError=z.reason?.message||"Failed loading Hive catalog";if(E.status==="fulfilled"&&E.value?.hiveSale)A.hiveEventSale=E.value.hiveSale}function v1(I){let n=Boolean(I.showArchivedAccounts),u=I.accounts.filter((k)=>n?!0:k.status!=="RETIRED"&&k.status!=="BANNED"),i=p(u,I.accountsPage||1,10);I.accountsPage=i.page;let O=I.accountsSummary?.totalTokens??0,f=I.accountsSummary?.totalCostumeTokens??(I.accounts||[]).filter((k)=>k.status!=="RETIRED"&&k.status!=="BANNED").reduce((k,H)=>k+(Number(H.costumeTokens)||0),0),h=I.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${X(O)} tok</strong>
              ${f>0?`&middot; <strong class="mono" style="color:var(--accent-text);">${X(f)} costume tok</strong>`:""}
              &middot; ${h} archived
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
          ${P({id:"switch-show-archived",checked:n,label:"Show Archived Accounts"})}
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
                                      <strong class="mono" style="font-size:14px;">${V(k.gamertag)}</strong>
                                      ${a(k.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${V(k0(k.lastSyncedAt))}
                                    </div>
                                    ${k.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${V(k.statusNote)}</div>`:""}
                                  </div>
                                  <div style="text-align:right;flex-shrink:0;">
                                    <strong class="mono" style="font-size:16px;color:var(--accent-text);">${X(k.tokenBalance)} tok</strong>
                                    ${k.costumeTokens>0?`<div class="mono" style="font-size:12px;font-weight:700;color:var(--accent-text);margin-top:2px;">+${X(k.costumeTokens)} costume tok</div>`:""}
                                  </div>
                                </div>
                                ${!H?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${V(k.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${V(k.id)}" class="btn btn-sm btn-secondary">${k.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${V(k.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${V(k.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${V(M(k.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                     </div>
                     ${B({page:i.page,totalPages:i.totalPages,total:i.total,pageSize:10,action:"accounts-page",label:"accounts",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function P1(I){let n=I.maintenance||{active:!1,reason:null},i=[0,5,10,15,20,25,30].map((O)=>({value:String(O),label:`${O}%`}));return`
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
            ${P({id:"switch-maintenance",checked:Boolean(n.active),label:"Maintenance Mode"})}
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
          ${n.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${V(M(n.nextScheduledSyncAt))} (${V(n.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(I.globalDiscount)||0}%</strong>
          </div>
          ${d({options:i,value:String(I.globalDiscount||0),action:"set-discount"})}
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
    `}function B1(I){let n=p(I.vouchers||[],I.vouchersPage||1,10);return I.vouchersPage=n.page,`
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
                    ${n.items.map((u)=>{let i=u.discountType==="PERCENT"?`${u.discountValue}%`:j(u.discountValue),O=u.maxUses?`${u.usedCount}/${u.maxUses}`:`${u.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${V(u.code)}</strong>
                                      <span class="badge badge-accent mono">${V(i)}</span>
                                      <span class="badge ${u.active?"badge-success":"badge-muted"}">${u.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${V(O)}
                                      ${u.expiresAt?` &middot; Expires ${V(M(u.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${P({checked:Boolean(u.active),label:`Toggle voucher ${u.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${V(u.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${V(t0({targetMode:"VOUCHER_ONLY",voucherCode:u.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${V(u.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${V(u.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                     </div>
                     ${B({page:n.page,totalPages:n.totalPages,total:n.total,pageSize:10,action:"vouchers-page",label:"vouchers",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function d1(I){return`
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
                                  ${P({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${V(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${V(t0({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${V(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${V(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function p1(I){let n=f0(I),u=II.some((_)=>_.value===n.targetMode)?n.targetMode:"ITEM",i=Array.isArray(I.catalogItems)?I.catalogItems:[],O=Array.isArray(I.banners)?I.banners:[],f=Array.isArray(I.vouchers)?I.vouchers:[],h=String(n.itemSearch||"").trim().toLowerCase(),k=h?i.filter((_)=>String(_?.name||"").toLowerCase().includes(h)):i,H=k.length>0?k.slice(0,60).map((_)=>({value:_.name,label:`${_.name} (${_.tokenCost} tok)`})):[{value:"",label:i.length===0?"Catalog not loaded yet":"No matching catalog items"}],$=[{value:"1",label:"First Active Banner (1)"},...O.map((_)=>({value:_.id,label:`#${_.sortOrder} · ${_.title}${_.enabled?"":" (DISABLED)"}`}))],y=new Set;for(let _ of i){let K=String(_?.categoryId||_?.category||"").trim().toLowerCase();if(K)y.add(K)}let N=[{value:"",label:"All Categories"},...Array.from(y).sort().map((_)=>({value:_,label:_.charAt(0).toUpperCase()+_.slice(1)}))],z=[...f].sort((_,K)=>Number(Boolean(K?.active))-Number(Boolean(_?.active))),E=[{value:"",label:"No voucher"},...z.map((_)=>{let K=_.discountType==="PERCENT"?`${_.discountValue}%`:j(_.discountValue);return{value:_.code,label:`${_.code} (${K})${_.active?"":" · INACTIVE"}`}})],A=$I(n.voucherCode);if(A&&!E.some((_)=>_.value===A))E.push({value:A,label:`${A} (Custom)`});let Y=t0(n),W="";if(u==="ITEM")W=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${V(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${U({id:"lg-item-select",options:H,value:n.itemName||H[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${V(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")W=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${U({id:"lg-banner-select",options:$,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")W=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${U({id:"lg-category-select",options:N,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${V(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${U({id:"lg-sort-select",options:L1,value:n.sort||"",action:"lg-set-sort"})}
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

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-linkgen-mode">
          ${d({options:II,value:u,action:"lg-mode"})}
        </div>

        ${W}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${U({id:"lg-voucher-select",options:E,value:A,action:"lg-set-voucher"})}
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
                     ${P({id:"lg-switch-checkout",checked:Boolean(n.openCheckout),label:"Auto-Open Checkout Modal"})}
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
    `}function c1(I){let n=F0(),u=I.vapid||{configured:!1,publicKey:""},i=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,O=Boolean(I.localPushEndpoint);return`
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
            ${P({id:"switch-store-theme",checked:n==="light",label:"Light Theme"})}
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
            ${P({id:"switch-push-device",checked:O,label:"Toggle Push Alerts on This Device",disabled:!u.configured||!i||Boolean(I.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${I.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':I.pushSubscriptions.map((f)=>{let h=I.localPushEndpoint&&f.endpoint===I.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${V(f.deviceLabel)}</strong>
                                      ${h?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${V(f.lastUsedAt?k0(f.lastUsedAt):k0(f.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${V(f.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var R1=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function zI(I){let n=String(I||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function m1(I){let n=I.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(n.event||"default").toLowerCase(),i=n.fxEnabled!==!1;return`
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
          ${R1.map((O)=>{let f=u===O.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${V(O.value)}"
                  class="theme-option-card ${f?"is-selected":""}"
                  aria-pressed="${f?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${O.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${O.icon} ${V(O.label)}</strong>
                    ${f?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${V(O.desc)}</div>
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
          ${P({id:"switch-sf-theme-fx",checked:i,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function b1(I){let n=Array.isArray(I.minecoinProducts)?I.minecoinProducts:[],u=n.filter((i)=>i.active&&i.availabilityStatus==="AVAILABLE").length;return`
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
                    ${n.map((i)=>{let O=i.originalPrice>i.rupiahPrice&&i.originalPrice>0;return`
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${i.resolvedImageUrl?`<img src="${V(i.resolvedImageUrl)}" alt="${V(i.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">\uD83E\uDE99</div>'}
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${V(i.name)}</strong>
                                        ${i.badge?`<span class="badge badge-accent">${V(i.badge)}</span>`:""}
                                        ${zI(i.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${i.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${X(i.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${j(i.rupiahPrice)}</strong>
                                        ${O?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${j(i.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${P({checked:Boolean(i.active&&i.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${i.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${V(i.id)}"`})}
                                    <button type="button" data-mc-edit="${V(i.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${V(i.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function s1(I){let n=Array.isArray(I.adminHiveItems)?I.adminHiveItems:[],u=I.adminHiveSummary||{total:n.length,active:n.filter((y)=>y.active&&y.availabilityStatus==="AVAILABLE").length,expired:n.filter((y)=>y.availabilityStatus==="EXPIRED").length,soldOut:n.filter((y)=>y.availabilityStatus==="SOLD_OUT").length,hidden:n.filter((y)=>y.availabilityStatus==="HIDDEN").length,customized:n.filter((y)=>y.hasCustomImage||y.customName||y.customCategory||y.customNote).length},i=I.hiveCatalogFilter||"ALL",O=String(I.hiveCatalogSearch||"").trim().toLowerCase(),f=Number(I.hiveCatalogLimit)||24,h=n.filter((y)=>{if(i==="AVAILABLE"&&!(y.active&&y.availabilityStatus==="AVAILABLE"))return!1;if(i==="EXPIRED"&&y.availabilityStatus!=="EXPIRED")return!1;if(i==="SOLD_OUT"&&y.availabilityStatus!=="SOLD_OUT")return!1;if(i==="HIDDEN"&&y.availabilityStatus!=="HIDDEN")return!1;if(i==="CUSTOMIZED"&&!(y.hasCustomImage||y.customName||y.customCategory||y.customNote))return!1;if(O){if(!`${y.name} ${y.displayName||""} ${y.category} ${y.effectiveCategory||""} ${y.customNote||""}`.toLowerCase().includes(O))return!1}return!0}),k=p(h,I.hiveCatalogPage||1,10);I.hiveCatalogPage=k.page;let H=k.items,$=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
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
            value="${V(I.hiveCatalogSearch||"")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-archive-status">
          ${d({options:$,value:i,action:"hive-cat-filter"})}
        </div>

        ${I.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${V(I.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:H.length===0?`<div data-anim-panel="hive-archive-list" class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div data-anim-panel="hive-archive-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${H.map((y)=>{let N=Boolean(y.hasCustomImage||y.customName||y.customCategory||y.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!y.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${y.resolvedImageUrl?`<img src="${V(y.resolvedImageUrl)}" alt="${V(y.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${V(y.displayName)}</strong>
                                      ${zI(y.availabilityStatus)}
                                      ${N?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${y.customName?`<span class="mono">Hive: ${V(y.name)}</span> &middot; `:""}
                                      <span>${V(y.effectiveCategory)}</span> &middot;
                                      <span class="mono">${X(y.tokenCost)} tok</span> &middot;
                                      <span class="mono">${j(y.rupiahPrice)}</span>
                                      ${y.soldCount>0?` &middot; ${X(y.soldCount)} sold`:""}
                                    </div>
                                    ${y.deactivatedAt&&y.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${V(M(y.deactivatedAt))}</div>`:""}
                                    ${y.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${V(y.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${V(y.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                     </div>
                     ${B({page:k.page,totalPages:k.totalPages,total:k.total,pageSize:10,action:"hive-cat-page",label:"items",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function yI(I){let n=Math.max(0,Math.floor(Number(I)||0)),u=Math.floor(n/86400),i=Math.floor(n%86400/3600),O=Math.floor(n%3600/60);if(u>0)return`${u}d ${i}h`;if(i>0)return`${i}h ${O}m`;return`${O}m ${n%60}s`}function kI(I){let n=String(I.level||"info").toLowerCase(),u=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",i=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",O=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",f="";try{f=new Date(I.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{f=String(I.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${V(f)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${i};color:${O};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${V(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${V(I.message||"")}</span>
    </div>`}function l1(I){let n=Array.isArray(I.serverLogs)?I.serverLogs:[],u=I.serverLogsLevel||"all",i=(I.serverLogsQuery||"").trim().toLowerCase(),O=Boolean(I.serverLogsLive),f=I.serverLogsMeta||null,h=n.filter((H)=>{if(u!=="all"&&String(H.level||"info").toLowerCase()!==u)return!1;if(i&&!String(H.message||"").toLowerCase().includes(i))return!1;return!0}),k=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${O?"badge-success":"badge-muted"}">${O?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${f?`Uptime ${V(yI(f.uptimeSec))} · RAM ${V(String(f.memoryMb??"-"))} MB · ${V(String(f.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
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
            ${d({options:k,value:u,action:"logs-level"})}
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
          ${h.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${I.serverLogsLoading?"Loading server logs...":n.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:h.map(kI).join("")}
        </div>
      </div>
    `}function o1(I){let n=I.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},u=Array.isArray(n.itemNames)?n.itemNames:[],i=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},O=new Set(u.map((z)=>String(z).toLowerCase())),f=Array.isArray(I.adminHiveItems)&&I.adminHiveItems.length>0?I.adminHiveItems.filter((z)=>z.active):Array.isArray(I.catalogItems)?I.catalogItems:[],h=new Map(f.map((z)=>[String(z.name||"").toLowerCase(),z])),k=String(I.hiveSaleSearch||"").trim().toLowerCase(),H=k?f.filter((z)=>String(z.name||"").toLowerCase().includes(k)):f,$=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],y=[20,25,33,50],N=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0)));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Sale (Display Harga Normal &amp; Diskon Event)</h3>
              <span class="badge ${n.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${n.enabled&&u.length>0?`LIVE · -${N}% (${u.length} item)`:"OFF"}
              </span>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Khusus tampilan frontend saja (harga asli backend/QRIS tetap 100% dari token hasil sync gibot, mis. 7 tok / 15 tok).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${P({id:"switch-hive-sale-showcase",checked:n.showShowcase!==!1,label:"Etalase Promo"})}
            ${P({id:"switch-hive-sale-enabled",checked:Boolean(n.enabled),label:"Enable Hive Event Sale"})}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${V(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${$.map((z)=>`<button type="button" data-hive-sale-preset-name="${V(z)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${V(z)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${N}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${y.map((z)=>`<button type="button" data-hive-sale-preset-pct="${z}" class="btn btn-sm ${N===z?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${z}%</button>`).join("")}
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
                       ${u.map((z)=>{let E=h.get(String(z).toLowerCase())||null,A=E?.tokenCost??null,Y=Number(E?.originalPrice)||0,W=Number(E?.rupiahPrice)||0,_=Y>0&&N>0&&N<80?Math.round(Y/(1-N/100)/1000)*1000:Y,K=i[z]??i[Object.keys(i).find((Z)=>Z.toLowerCase()===z.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${V(z)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${A!==null?`Synced: ${A} tok · `:""}${W>0?`Real Zwush: ${j(W)}`:"Real price from backend"}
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
                                         value="${K!==""&&Number(K)>0?Number(K):""}"
                                         placeholder="${_>0?`Auto ${_}`:"Auto"}"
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
            ${H.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':H.slice(0,60).map((z)=>{let E=O.has(String(z.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${V(z.name)}" class="btn btn-sm ${E?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${E?"✓ ":"+ "}${V(z.displayName||z.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Kosongkan Harga Normal untuk hitung otomatis dari % event. Harga jual asli QRIS tetap dari backend (tidak pernah diubah).
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Diskon Event</button>
        </div>
      </div>
    `}var r1=[{key:"catalog",label:"Catalog & Accounts"},{key:"promos",label:"Theme & Promos"},{key:"controls",label:"Store Controls"},{key:"system",label:"Logs & Security"}];function HI(I){let{state:n}=I,u=n.storeSubTab||"catalog",i=u==="promos"?`
              ${m1(n)}
              ${o1(n)}
              <div class="grid-2">
                ${B1(n)}
                ${d1(n)}
              </div>
              ${p1(n)}
            `:u==="controls"?P1(n):u==="system"?`
              ${l1(n)}
              ${c1(n)}
            `:`
              ${v1(n)}
              ${b1(n)}
              ${s1(n)}
            `;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Store &amp; Settings</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Catalog, gift accounts, seasonal themes, promos, live Docker logs &amp; security</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${C.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="store-subtabs" role="tablist" aria-label="Store sections">
          ${r1.map((O)=>{let f=u===O.key;return`<button type="button" role="tab" aria-selected="${f?"true":"false"}" data-store-subtab="${O.key}" class="subtab-pill ${f?"is-active":""}">${V(O.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
          ${i}
        </div>
      </div>
    `}function a1(I){S(`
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
        `,async(n)=>{let u=n.querySelector("#ms-login-status");try{let i=await Q("/api/accounts/login",{});if(!n.isConnected)return;let O=i.fullUrl||i.verificationUri||"https://www.microsoft.com/link",f=typeof i.loginBrowserUrl==="string"&&i.loginBrowserUrl?i.loginBrowserUrl:"";u.innerHTML=`
                  ${f?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${V(f)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${V(i.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${V(O)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${f?"btn-secondary":"btn-primary"}">${f?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(f),q("Proxied login link copied","success")}catch{q("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.userCode||""),q("Device code copied","success")}catch{q("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await w(I),I.render(),x(),q("Accounts refreshed","success")})}catch(i){if(!n.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${V(i?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function OI(I,n){let u=Boolean(I),i=I?.discountType||"PERCENT",O=I?Boolean(I.active):!0,f=x0(I?.expiresAt),h=`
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
            ${d({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:i,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${V(I?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${I?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${V(f)}" />
        </label>

        ${u?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${P({id:"v-active-switch",checked:O,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${u?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;S(h,(k)=>{let H=k.querySelector("#v-val-label");s(k,"v-type",($)=>{if(i=$,H)H.textContent=i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),k.querySelector("#v-active-switch")?.addEventListener("click",($)=>{O=!O,$.currentTarget.setAttribute("aria-checked",O?"true":"false")}),k.querySelector("#voucher-modal-form")?.addEventListener("submit",async($)=>{$.preventDefault();let y=k.querySelector("#v-code").value.trim().toUpperCase(),N=Number(k.querySelector("#v-val").value),z=k.querySelector("#v-max").value.trim(),E=k.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(y)){q("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(i==="PERCENT"&&(N<1||N>90)){q("Percentage discount must be 1–90%","error");return}if(i==="FLAT"&&N<1000){q("Flat discount must be at least Rp 1.000","error");return}let A={discountType:i,discountValue:N,maxUses:z?Number(z):null,expiresAt:E?new Date(E).toISOString():null},Y=k.querySelector("#v-submit");Y.disabled=!0;try{if(u)await e(`/api/vouchers/${encodeURIComponent(y)}`,{...A,active:O}),q(`Updated voucher ${y}`,"success");else await Q("/api/vouchers",{code:y,...A}),q(`Created voucher ${y}`,"success");x(),await w(n),n.render()}catch(W){q(W?.message||"Failed saving voucher","error"),Y.disabled=!1}})})}function hI(I,n){let u=Boolean(I),i=I?.actionType||"NONE",O=I?Boolean(I.enabled):!0,f=I?.imageUrl?"url":"upload",h=null,k=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],H=(n.state.catalogItems||[]).map((y)=>({value:y.name,label:`${y.name} (${y.tokenCost} tok)`})),$=`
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
            ${U({id:"b-action-type",options:k,value:i,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${V(I?.actionValue||"")}" placeholder="${i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${i==="EVENT_SALE"||i==="NONE"?"disabled":""} />
            ${H.length>0?`<div id="b-item-picker-wrap" style="display:${i==="ITEM"?"block":"none"};margin-top:4px;">
                         ${U({id:"b-item-picker",options:H,value:I?.actionValue||H[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${d({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:f,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${f==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${f==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${V(I?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${P({id:"b-enabled-switch",checked:O,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${u?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;S($,(y)=>{let N=y.querySelector("#b-item-picker-wrap"),z=y.querySelector("#b-action-val"),E=y.querySelector("#b-img-upload-box"),A=y.querySelector("#b-img-url-box"),Y=l(y,(W,_)=>{if(W==="set-banner-act"){if(i=_,N)N.style.display=i==="ITEM"?"block":"none";if(z){let K=i==="NONE"||i==="EVENT_SALE";if(z.disabled=K,z.placeholder=i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",K)z.value=""}}else if(W==="pick-banner-item"&&z)z.value=_});return s(y,"b-img-mode",(W)=>{if(f=W,E)E.style.display=f==="upload"?"block":"none";if(A)A.style.display=f==="url"?"block":"none"}),y.querySelector("#b-img-file")?.addEventListener("change",async(W)=>{let _=W.target.files?.[0];if(!_){h=null;return}try{h=await cn(_),q(`Image ready (${Math.round(_.size/1024)} KB)`,"info")}catch(K){h=null,W.target.value="",q(K?.message||"Invalid image","error")}}),y.querySelector("#b-enabled-switch")?.addEventListener("click",(W)=>{O=!O,W.currentTarget.setAttribute("aria-checked",O?"true":"false")}),y.querySelector("#banner-modal-form")?.addEventListener("submit",async(W)=>{W.preventDefault();let _={title:y.querySelector("#b-title").value.trim(),subtitle:y.querySelector("#b-subtitle").value.trim()||null,badge:y.querySelector("#b-badge").value.trim()||null,ctaLabel:y.querySelector("#b-cta").value.trim()||null,actionType:i,actionValue:i==="NONE"||i==="EVENT_SALE"?null:z.value.trim()||null,sortOrder:Number(y.querySelector("#b-sort").value)||0,enabled:O};if(f==="upload"){if(h)_.imageBase64=h.imageBase64,_.imageMimetype=h.imageMimetype;else if(!u){q("Please upload a banner image or switch to HTTPS URL","error");return}}else{let Z=y.querySelector("#b-img-url").value.trim();if(Z)_.imageUrl=Z;else if(!u){q("Please enter an https:// image URL","error");return}}let K=y.querySelector("#b-submit");K.disabled=!0;try{if(u)await e(`/api/banners/${encodeURIComponent(I.id)}`,_),q("Banner updated","success");else await Q("/api/banners",_),q("Banner created","success");x(),await w(n),n.render()}catch(Z){q(Z?.message||"Failed saving banner","error"),K.disabled=!1}}),Y})}async function t1(I){let{state:n}=I;if(!("serviceWorker"in navigator)||!("PushManager"in window)){q("Web Push is not supported in this browser","error");return}n.pushBusy=!0,I.render();try{let u=await navigator.serviceWorker.ready,i=await u.pushManager.getSubscription();if(i){let O=i.endpoint;await i.unsubscribe();let f=n.pushSubscriptions.find((h)=>h.endpoint===O);if(f)await Y0(`/api/admin/push/subscriptions/${encodeURIComponent(f.id)}`);n.localPushEndpoint=null,q("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){q("Notification permission denied by browser","warning");return}let f=n.vapid?.publicKey;if(!f){q("VAPID public key is not configured on backend","error");return}let h=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:M1(f)}),k=iI(h.getKey("p256dh")),H=iI(h.getKey("auth"));await Q("/api/admin/push/subscribe",{endpoint:h.endpoint,keys:{p256dh:k,auth:H},deviceLabel:S1(),userAgent:navigator.userAgent}),n.localPushEndpoint=h.endpoint,q("Web Push enabled on this device","success")}await w(I)}catch(u){q(u?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,I.render()}}async function e1(I,n,u){let i=u.state.accounts.find((O)=>O.id===I);if(!i)return;if(n==="refresh"){try{await Q(`/api/accounts/${encodeURIComponent(I)}/refresh`,{}),q(`Refreshed ${i.gamertag}`,"success"),await w(u),u.render()}catch(O){q(O?.message||`Failed refreshing ${i.gamertag}`,"error")}return}if(n==="toggle"){let O=i.status==="DISABLED"?"ACTIVE":"DISABLED";try{await e(`/api/accounts/${encodeURIComponent(I)}`,{status:O}),q(`${i.gamertag} set to ${O}`,"success"),await w(u),u.render()}catch(f){q(f?.message||"Failed updating account status","error")}return}if(n==="retire"){R({title:`Archive ${i.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:O})=>{await Q(`/api/accounts/${encodeURIComponent(I)}/retire`,O?{note:O}:{}),q(`${i.gamertag} archived (RETIRED)`,"info"),await w(u),u.render()}});return}if(n==="ban")R({title:`Ban ${i.gamertag} (BANNED)?`,message:`Marks ${i.gamertag} BANNED, zeros its token balance (${i.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:O})=>{await Q(`/api/accounts/${encodeURIComponent(I)}/ban`,O?{note:O}:{}),q(`${i.gamertag} marked BANNED`,"info"),await w(u),u.render()}})}function EI(I,n){let u=I.querySelector("#store-view-root");if(!u)return()=>{};u.querySelectorAll("[data-store-subtab]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-store-subtab")||"catalog";if(E===(n.state.storeSubTab||"catalog"))return;n.state.storeSubTab=E,n.pushHistoryState?.(),n.render()})});let i=()=>{let z=f0(n.state),E=t0(z),A=u.querySelector("#lg-url-preview");if(A)A.textContent=E;let Y=u.querySelector("#btn-lg-open");if(Y)Y.setAttribute("href",E)},O=l(u,(z,E)=>{let A=f0(n.state);if(z==="lg-set-item"){A.itemName=E||"",A._itemEdited=!0;let Y=u.querySelector("#lg-item-input");if(Y)Y.value=A.itemName;i()}else if(z==="lg-set-banner")A.bannerId=E||"1",i();else if(z==="lg-set-category")A.category=E||"",i();else if(z==="lg-set-sort")A.sort=E||"",i();else if(z==="lg-set-voucher"){A.voucherCode=E||"";let Y=u.querySelector("#lg-voucher-input");if(Y)Y.value=A.voucherCode;i()}});s(u,"lg-mode",(z)=>{let E=f0(n.state);E.targetMode=z||"ITEM",n.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(z)=>{let E=f0(n.state),A=z.target.selectionStart,Y=z.target.selectionEnd;E.itemSearch=z.target.value,n.render();let W=I.querySelector("#lg-item-search");if(W){if(W.focus(),A!==null&&Y!==null)W.setSelectionRange(A,Y)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(z)=>{let E=f0(n.state);E.itemName=z.target.value,E._itemEdited=!0,i()}),u.querySelector("#lg-search-input")?.addEventListener("input",(z)=>{let E=f0(n.state);E.searchQuery=z.target.value,i()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(z)=>{let E=f0(n.state);E.voucherCode=z.target.value,i()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let z=f0(n.state);z.openCheckout=!z.openCheckout,n.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let z=t0(f0(n.state));uI(z,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=VI(n.state),n.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-copy-store-url");if(E)uI(E,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await w(n),n.render(),q("Store settings synced","success")}catch(z){q(z?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let z=await Q("/api/accounts/refresh-all?includeArchived=true",{});q(`Refreshed ${z.refreshed??0} account(s)${z.failed?` (${z.failed} failed)`:""}`,"success"),await w(n)}catch(z){q(z?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{a1(n)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),u.querySelectorAll("[data-acc-act]").forEach((z)=>{z.addEventListener("click",()=>{e1(z.getAttribute("data-acc-id"),z.getAttribute("data-acc-act"),n)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let z=!n.state.maintenance?.active,E=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let A=await Q("/api/admin/maintenance",{active:z,reason:E});n.state.maintenance=A.maintenance,n.render(),q(`Maintenance mode ${z?"ON":"OFF"}`,z?"warning":"success")}catch(A){q(A?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let z=Boolean(n.state.maintenance?.active),E=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let A=await Q("/api/admin/maintenance",{active:z,reason:E});n.state.maintenance=A.maintenance,n.render(),q("Maintenance reason saved","success")}catch(A){q(A?.message||"Failed saving reason","error")}});let f=async(z)=>{let E=Math.trunc(Number(z));if(!Number.isFinite(E)||E<0||E>90){q("Discount must be 0% to 90%","error");return}try{let A=await Q("/api/vouchers/discount",{percent:E});n.state.globalDiscount=Number(A.discountPercent??E),n.render(),q(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(A){q(A?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((z)=>{z.addEventListener("click",()=>{f(z.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(z)=>{z.preventDefault();let E=u.querySelector("#input-custom-discount")?.value;f(E)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(z)=>{let E=z.currentTarget;E.disabled=!0;try{let A=await D("/api/catalog/sync");q(A.message||"Catalog sync started","success")}catch(A){q(A?.message||"Catalog sync failed","error")}finally{E.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(z)=>{let E=z.currentTarget;E.disabled=!0;try{await Q("/api/catalog/sync-marketplace",{}),q("Marketplace images enriched","success"),await w(n),n.render()}catch(A){q(A?.message||"Marketplace sync failed","error")}finally{E.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>OI(null,n)),u.querySelectorAll("[data-voucher-edit]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-voucher-edit"),A=n.state.vouchers.find((Y)=>Y.code===E);if(A)OI(A,n)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((z)=>{z.addEventListener("click",async()=>{let E=z.getAttribute("data-voucher-code"),A=n.state.vouchers.find((Y)=>Y.code===E);if(!A)return;try{await e(`/api/vouchers/${encodeURIComponent(E)}`,{active:!A.active}),q(`Voucher ${E} ${!A.active?"activated":"deactivated"}`,"success"),await w(n),n.render()}catch(Y){q(Y?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-voucher-del");R({title:`Delete Voucher ${E}?`,message:`Permanently deletes voucher ${E} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await Y0(`/api/vouchers/${encodeURIComponent(E)}`),q(`Voucher ${E} deleted`,"info"),await w(n),n.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>hI(null,n)),u.querySelectorAll("[data-banner-edit]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-banner-edit"),A=n.state.banners.find((Y)=>Y.id===E);if(A)hI(A,n)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((z)=>{z.addEventListener("click",async()=>{let E=z.getAttribute("data-banner-id"),A=n.state.banners.find((Y)=>Y.id===E);if(!A)return;try{await e(`/api/banners/${encodeURIComponent(E)}`,{enabled:!A.enabled}),q(`Banner "${A.title}" ${!A.enabled?"enabled":"disabled"}`,"success"),await w(n),n.render()}catch(Y){q(Y?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-banner-del"),A=n.state.banners.find((Y)=>Y.id===E);R({title:`Delete Banner "${A?.title||E}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await Y0(`/api/banners/${encodeURIComponent(E)}`),q("Banner deleted","info"),await w(n),n.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{Zn(F0()==="light"?"dark":"light"),n.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(z)=>{z.preventDefault();let E=u.querySelector("#pin-current").value.trim(),A=u.querySelector("#pin-next").value.trim(),Y=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(E)||!/^\d{4,8}$/.test(A)){q("PIN must be 4 to 8 digits","error");return}if(A!==Y){q("New PIN and confirmation do not match","error");return}let W=u.querySelector("#btn-change-pin");W.disabled=!0;try{await Q("/api/admin/auth/change-pin",{currentPin:E,newPin:A}),q("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(_){q(_?.message||"Failed changing PIN","error")}finally{W.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{t1(n)}),u.querySelectorAll("[data-push-del]").forEach((z)=>{z.addEventListener("click",async()=>{let E=z.getAttribute("data-push-del");try{await Y0(`/api/admin/push/subscriptions/${encodeURIComponent(E)}`),q("Removed push subscription","info"),await w(n),n.render()}catch(A){q(A?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(z)=>{let E=z.currentTarget;E.disabled=!0;try{let A=await Q("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});q(`Test push dispatched (${A.sent??0} sent, ${A.failed??0} failed)`,"success")}catch(A){q(A?.message||"Failed sending test push","error")}finally{E.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((z)=>{z.addEventListener("click",async()=>{let E=z.getAttribute("data-sf-theme-event")||"default",A=n.state.storefrontTheme?.fxEnabled!==!1;try{let Y=await Q("/api/admin/theme",{event:E,fxEnabled:A});n.state.storefrontTheme=Y.theme||{event:E,fxEnabled:A},n.render(),q(`Storefront theme set to ${E.toUpperCase()}`,"success")}catch(Y){q(Y?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let z=n.state.storefrontTheme?.event||"default",E=n.state.storefrontTheme?.fxEnabled===!1;try{let A=await Q("/api/admin/theme",{event:z,fxEnabled:E});n.state.storefrontTheme=A.theme||{event:z,fxEnabled:E},n.render(),q(`Storefront particle FX ${E?"enabled":"disabled"}`,"success")}catch(A){q(A?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>fI(null,n)),u.querySelectorAll("[data-mc-edit]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-mc-edit"),A=(n.state.minecoinProducts||[]).find((Y)=>Y.id===E);if(A)fI(A,n)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((z)=>{z.addEventListener("click",async()=>{let E=z.getAttribute("data-mc-id"),A=(n.state.minecoinProducts||[]).find((W)=>W.id===E);if(!A)return;let Y=!(A.active&&A.availabilityStatus==="AVAILABLE");try{await e(`/api/admin/catalog/minecoins/${encodeURIComponent(E)}`,{active:Y,availabilityStatus:Y?"AVAILABLE":"HIDDEN"}),q(`Minecoins "${A.name}" ${Y?"published":"hidden"}`,"success"),await w(n),n.render()}catch(W){q(W?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-mc-del"),A=(n.state.minecoinProducts||[]).find((Y)=>Y.id===E);R({title:`Delete Minecoins "${A?.name||E}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await Y0(`/api/admin/catalog/minecoins/${encodeURIComponent(E)}`),q("Minecoins product deleted","info"),await w(n),n.render()}})})}),s(u,"hive-cat-filter",(z)=>{n.state.hiveCatalogFilter=z||"ALL",n.state.hiveCatalogPage=1,n.markPanelChange?.("hive-archive-list"),n.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(z)=>{let E=z.target.selectionStart,A=z.target.selectionEnd;n.state.hiveCatalogSearch=z.target.value,n.state.hiveCatalogPage=1,n.render();let Y=I.querySelector("#input-hive-catalog-search");if(Y){if(Y.focus(),E!==null&&A!==null)Y.setSelectionRange(E,A)}}),H0(u,"hive-cat-page",(z)=>{n.state.hiveCatalogPage=z,n.markPanelChange?.("hive-archive-list"),n.render()}),H0(u,"vouchers-page",(z)=>{n.state.vouchersPage=z,n.markPanelChange?.("vouchers-list"),n.render()}),H0(u,"accounts-page",(z)=>{n.state.accountsPage=z,n.markPanelChange?.("accounts-list"),n.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-hive-item-edit"),A=(n.state.adminHiveItems||[]).find((Y)=>Y.id===E);if(A)nu(A,n)})});let h=null,k=!1,H=!1,$=()=>{let z=u.querySelector("#server-logs-terminal"),E=u.querySelector("#logs-meta-line"),A=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],Y=n.state.serverLogsLevel||"all",W=(n.state.serverLogsQuery||"").trim().toLowerCase(),_=A.filter((K)=>{if(Y!=="all"&&String(K.level||"info").toLowerCase()!==Y)return!1;if(W&&!String(K.message||"").toLowerCase().includes(W))return!1;return!0});if(E&&n.state.serverLogsMeta){let K=n.state.serverLogsMeta;E.textContent=`Uptime ${yI(K.uptimeSec)} · RAM ${K.memoryMb??"-"} MB · ${K.totalBuffered??A.length} lines buffered (secrets redacted)`}if(z){let K=z.scrollHeight-z.scrollTop-z.clientHeight<48;if(z.innerHTML=_.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${A.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:_.map(kI).join(""),K)z.scrollTop=z.scrollHeight}},y=async({incremental:z=!1}={})=>{if(k||H)return;H=!0;try{let E=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],A=z&&E.length>0?E[E.length-1].id||0:0,Y=new URLSearchParams({limit:"300"});if(A>0)Y.set("after",String(A));let W=await D(`/api/admin/logs?${Y.toString()}`);if(k)return;let _=Array.isArray(W.logs)?W.logs:[];if(z&&A>0){if(_.length>0){let K=[...E,..._];n.state.serverLogs=K.length>600?K.slice(K.length-600):K}}else n.state.serverLogs=_;n.state.serverLogsMeta={latestId:W.latestId||0,totalBuffered:W.totalBuffered??n.state.serverLogs.length,uptimeSec:W.uptimeSec??0,memoryMb:W.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,$()}catch(E){if(!k){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=E?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,h)clearInterval(h),h=null;n.render()}}finally{H=!1}};if(n.state.serverLogsLive)y({incremental:n.state.serverLogs.length>0}),h=setInterval(()=>{if(document.visibilityState==="visible")y({incremental:!0})},2500);s(u,"logs-level",(z)=>{n.state.serverLogsLevel=z||"all",n.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(z)=>{n.state.serverLogsQuery=z.target.value,$()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await y({incremental:!1}),!k)n.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let z=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(z.length===0){q("No logs to copy","info");return}let E=z.map((Y)=>`[${Y.timestamp}] [${String(Y.level||"info").toUpperCase()}] ${Y.message}`).join(`
`),A=await copyText(E);q(A?`Copied ${z.length} log line(s)`:"Clipboard blocked",A?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await Q("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;q("Server log buffer cleared","info"),n.render()}catch(z){q(z?.message||"Failed clearing server logs","error")}});let N=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};return n.state.hiveEventSale};return u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let z=N();z.enabled=!z.enabled,n.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let z=N();z.showShowcase=z.showShowcase===!1,n.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(z)=>{N().eventName=z.target.value}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(z)=>{N().showcaseSubtitle=z.target.value}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{N().showcaseSubtitle="",n.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(z)=>{let E=Math.max(0,Math.min(80,Math.round(Number(z.target.value)||0)));N().discountPercent=E}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((z)=>{z.addEventListener("click",()=>{N().eventName=z.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",n.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((z)=>{z.addEventListener("click",()=>{N().discountPercent=Number(z.getAttribute("data-hive-sale-preset-pct"))||33,n.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(z)=>{let E=z.target.selectionStart,A=z.target.selectionEnd;n.state.hiveSaleSearch=z.target.value,n.render();let Y=I.querySelector("#input-hive-sale-search");if(Y){if(Y.focus(),E!==null&&A!==null)Y.setSelectionRange(E,A)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((z)=>{z.addEventListener("input",(E)=>{let A=z.getAttribute("data-hive-sale-item-price")||"";if(!A)return;let Y=N(),W=Math.round(Number(E.target.value)||0);if(W>=1000)Y.itemDisplayPrices[A]=W;else delete Y.itemDisplayPrices[A]})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let z=N(),A=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((_)=>_.active):n.state.catalogItems||[]).filter((_)=>/\b(rank|upgrade)\b/i.test(String(_.name||""))||String(_.categoryId||"").toLowerCase()==="rank").map((_)=>_.name),Y=new Set((z.itemNames||[]).map((_)=>_.toLowerCase())),W=[...z.itemNames||[]];for(let _ of A)if(!Y.has(_.toLowerCase()))W.push(_),Y.add(_.toLowerCase());z.itemNames=W,n.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let z=N();z.itemNames=[],z.itemDisplayPrices={},n.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((z)=>{z.addEventListener("click",()=>{let E=z.getAttribute("data-hive-sale-toggle-item")||"";if(!E)return;let A=N(),Y=Array.isArray(A.itemNames)?[...A.itemNames]:[],W=Y.findIndex((_)=>_.toLowerCase()===E.toLowerCase());if(W>=0)Y.splice(W,1),delete A.itemDisplayPrices[E];else Y.push(E);A.itemNames=Y,n.render()})}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(z)=>{let E=z.currentTarget,A=N(),Y=(u.querySelector("#input-hive-sale-name")?.value||A.eventName||"Hive Event Sale").trim(),W=String(u.querySelector("#input-hive-sale-subtitle")?.value??A.showcaseSubtitle??"").trim().slice(0,180),_=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??A.discountPercent)||0))),K={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((Z)=>{let G=Z.getAttribute("data-hive-sale-item-price")||"",F=Math.round(Number(Z.value)||0);if(G&&F>=1000)K[G]=F}),E.disabled=!0;try{let Z=await Q("/api/admin/hive-sale",{enabled:Boolean(A.enabled),showShowcase:A.showShowcase!==!1,eventName:Y||"Hive Event Sale",showcaseSubtitle:W,discountPercent:_,itemNames:Array.isArray(A.itemNames)?A.itemNames:[],itemDisplayPrices:K});n.state.hiveEventSale=Z.hiveSale||{...A,showShowcase:A.showShowcase!==!1,eventName:Y,showcaseSubtitle:W,discountPercent:_,itemDisplayPrices:K},q(n.state.hiveEventSale.enabled?`Hive Event Sale aktif: ${Y} (-${_}%)`:"Hive Event Sale dinonaktifkan","success"),await w(n),n.render()}catch(Z){q(Z?.message||"Gagal menyimpan Hive Event Sale","error"),E.disabled=!1}}),()=>{if(k=!0,h)clearInterval(h),h=null;O()}}function fI(I,n){let u=Boolean(I),i=I?.availabilityStatus||"AVAILABLE",O=I?.imageUrl?"url":"upload",f=null,h=!1,k=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],H=`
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
            ${U({id:"mc-status-select",options:k,value:i,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${V(I?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${d({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:O,action:"mc-img-mode"})}
          </div>
          <div id="mc-img-upload-box" style="display:${O==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${O==="url"?"block":"none"};">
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
    `;S(H,($)=>{let y=l($,(N,z)=>{if(N==="mc-set-status")i=z||"AVAILABLE"});s($,"mc-img-mode",(N)=>{O=N,$.querySelector("#mc-img-upload-box").style.display=N==="upload"?"flex":"none",$.querySelector("#mc-img-url-box").style.display=N==="url"?"block":"none"}),$.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{h=!0,f=null;let N=$.querySelector("#mc-img-url");if(N)N.value="";$.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),$.querySelector("#mc-img-file")?.addEventListener("change",async(N)=>{let z=N.target.files?.[0];if(!z)return;try{f=await cn(z),h=!1,$.querySelector("#mc-img-preview").innerHTML=`<img src="${f.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(E){f=null,q(E?.message||"Invalid image file","error")}}),$.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(N)=>{N.preventDefault();let z=$.querySelector("#mc-name").value.trim(),E=Math.trunc(Number($.querySelector("#mc-amount").value)),A=Math.trunc(Number($.querySelector("#mc-price").value)),Y=Math.max(0,Math.trunc(Number($.querySelector("#mc-orig").value)||0)),W=$.querySelector("#mc-badge").value.trim()||null,_=Math.max(0,Math.trunc(Number($.querySelector("#mc-sort").value)||0)),K=$.querySelector("#mc-desc").value.trim()||null;if(!z||E<1||A<1000){q("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let Z={name:z,minecoinAmount:E,originalPrice:Y,rupiahPrice:A,badge:W,description:K,sortOrder:_,availabilityStatus:i,active:i==="AVAILABLE"};if(h)Z.clearImage=!0;else if(O==="upload"&&f)Z.imageBase64=f.imageBase64,Z.imageMimetype=f.imageMimetype;else if(O==="url"){let F=$.querySelector("#mc-img-url").value.trim();if(F)Z.imageUrl=F}let G=$.querySelector("#mc-submit");G.disabled=!0;try{if(u)await e(`/api/admin/catalog/minecoins/${encodeURIComponent(I.id)}`,Z),q(`Updated Minecoins "${z}"`,"success");else await Q("/api/admin/catalog/minecoins",Z),q(`Created Minecoins "${z}"`,"success");y(),x(),await w(n),n.render()}catch(F){q(F?.message||"Failed saving Minecoins product","error"),G.disabled=!1}})})}function nu(I,n){let u=I.availabilityStatus||(I.active?"AVAILABLE":"EXPIRED"),i=I.customImageUrl?"url":"upload",O=null,f=!1,h=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],k=`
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
          ${U({id:"hi-status-select",options:h,value:u,action:"hi-set-status"})}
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
            ${d({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:i,action:"hi-img-mode"})}
          </div>
          <div id="hi-img-upload-box" style="display:${i==="upload"?"flex":"none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${i==="url"?"block":"none"};">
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
    `;S(k,(H)=>{let $=l(H,(y,N)=>{if(y==="hi-set-status")u=N||"AVAILABLE"});s(H,"hi-img-mode",(y)=>{i=y,H.querySelector("#hi-img-upload-box").style.display=y==="upload"?"flex":"none",H.querySelector("#hi-img-url-box").style.display=y==="url"?"block":"none"}),H.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{f=!0,O=null;let y=H.querySelector("#hi-img-url");if(y)y.value="";H.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),H.querySelector("#hi-img-file")?.addEventListener("change",async(y)=>{let N=y.target.files?.[0];if(!N)return;try{O=await cn(N),f=!1,H.querySelector("#hi-img-preview").innerHTML=`<img src="${O.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(z){O=null,q(z?.message||"Invalid image file","error")}}),H.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(y)=>{y.preventDefault();let N={customName:H.querySelector("#hi-custom-name").value.trim()||null,customCategory:H.querySelector("#hi-custom-cat").value.trim()||null,customNote:H.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if(f)N.clearCustomImage=!0;else if(i==="upload"&&O)N.imageBase64=O.imageBase64,N.imageMimetype=O.imageMimetype;else if(i==="url"){let E=H.querySelector("#hi-img-url").value.trim();if(E)N.customImageUrl=E;else if(I.customImageUrl)N.customImageUrl=null}let z=H.querySelector("#hi-submit");z.disabled=!0;try{await e(`/api/admin/catalog/hive/${encodeURIComponent(I.id)}`,N),q(`Saved customization for "${I.name}"`,"success"),$(),x(),await w(n),n.render()}catch(E){q(E?.message||"Failed saving Hive item customization","error"),z.disabled=!1}})})}var Iu=15000,uu=1e4,J={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",mobileMenuOpen:!1,financeSubTab:"pnl",storeSubTab:"catalog",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,visitorProfiles:null,visitorProfileFilter:"all",visitorProfileSearch:"",visitorProfilesLoading:!1,visitorProfilesError:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},hiveSaleSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:10,total:0,totalPages:1},txLoading:!1,opExpPage:1,ledgerEntries:[],ledgerPagination:{page:1,limit:10,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1,orderPage:1,liveNowPage:1,liveFrequentPage:1,visitorProfilePage:1,hiveCatalogPage:1,vouchersPage:1,accountsPage:1},X0=null,AI=0,e0=null;function Jn(I){try{let n=new URL(I,window.location.origin),u=n.pathname.replace(/\/+$/,"")||"/",i=n.searchParams.get("id"),O="home",f=null;if(u.startsWith("/orders"))O="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))O="live";else if(u.startsWith("/finance"))O="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))O="finance",f="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))O="store";return{tab:O,orderId:i,financeSubTab:f}}catch{return{tab:"home",orderId:null,financeSubTab:null}}}var _n=!1,q0=0;function iu(I){return I==="home"?"/":`/${I}`}function Ou(I=null){return{zwushVault:!0,tab:J.activeTab||"home",financeSubTab:J.financeSubTab||"pnl",liveSubTab:J.liveSubTab||"live",storeSubTab:J.storeSubTab||"catalog",orderFilter:J.orderFilter||"ALL",selectedOrderId:J.selectedOrderId||null,overlay:I}}function hu(I,n){if(!I||!n||!I.zwushVault||!n.zwushVault)return!1;return I.tab===n.tab&&I.financeSubTab===n.financeSubTab&&I.liveSubTab===n.liveSubTab&&I.storeSubTab===n.storeSubTab&&I.orderFilter===n.orderFilter&&I.selectedOrderId===n.selectedOrderId&&I.overlay===n.overlay}function nn(I=null,{replace:n=!1}={}){if(typeof window==="undefined"||!window.history?.pushState)return;let u=Ou(I),i=iu(u.tab),O=window.history.state;if(n||I===null&&O?.zwushVault&&O.overlay){if(I===null&&O?.overlay==="modal")q0=0;window.history.replaceState(u,"",i);return}if(I==="modal"&&O?.zwushVault&&O.overlay==="menu"){q0=1,window.history.replaceState(u,"",i);return}if(I===null&&hu(O,u))return;if(I==="modal")q0+=1;window.history.pushState(u,"",i)}function R0(I){if(typeof window==="undefined"||!window.history?.back)return;let n=window.history.state;if(!n?.zwushVault||n.overlay!==I){if(I==="modal")q0=0;return}if(I==="modal"){let u=Math.max(1,q0);if(q0=0,_n=!0,u>1&&typeof window.history.go==="function")window.history.go(-u);else window.history.back();return}_n=!0,window.history.back()}async function j0({quiet:I=!1}={}){if(!J.authenticated)return;if(e0)return e0;return e0=(async()=>{try{let n=[h0(g)];if(J.activeTab==="live"||J.activeTab==="home")n.push(N0(g)),n.push(w0(g));if(J.activeTab==="home"&&!J.visitorProfiles)n.push(A0(g));if(J.activeTab==="live"&&J.liveSubTab==="profiles")n.push(A0(g));if(J.activeTab==="store"||J.activeTab==="home"||J.accounts.length===0)n.push(w(g));if(J.activeTab==="home"||J.activeTab==="finance")n.push(p0(g));if(J.activeTab==="finance")n.push(o0(g)),n.push(M0(g));else if(J.ledgerEntries.length===0)n.push(M0(g));await Promise.allSettled(n),AI=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,i=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),O=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(J.authenticated&&!(I&&(i||O)))v()}catch(n){if(!I)q(n?.message||"Failed syncing data","error")}finally{e0=null}})(),e0}async function YI(){x();try{await Q("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}J.authenticated=!1,J.pinDigits="",J.pinError="",v(),q("Vault locked","info")}function WI(){if(!J.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${C.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${V(J.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${V(J.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var fu='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function JI(I){let n=Math.max(4,Math.min(8,Number(I)||0));return Array.from({length:n},(u,i)=>{let O=i<I;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${O?"var(--accent)":"var(--border-strong)"};background:${O?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function _I(I){if(!I)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${V(I)}</div>`}function $u(){let I=J.pinDigits.length,n=I>=4&&I<=8&&!J.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${WI()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${$n(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${JI(I)}
            </div>

            <div id="pin-error-slot" style="${J.pinError?"":"display:none;"}">${_I(J.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let i=J.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${i}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${i}>${fu}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${i}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${J.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function S0(){if(typeof document==="undefined")return;let I=document.getElementById("pin-lock-view");if(!I){v();return}let n=J.pinDigits.length,u=n>=4&&n<=8&&!J.pinSubmitting,i=I.querySelector("#pin-dots");if(i)i.innerHTML=JI(n);let O=I.querySelector("#pin-error-slot");if(O)O.style.display=J.pinError?"":"none",O.innerHTML=_I(J.pinError);I.querySelectorAll("[data-pin-key]").forEach((h)=>{h.disabled=Boolean(J.pinSubmitting)});let f=I.querySelector("#btn-pin-submit");if(f)f.disabled=!u,f.textContent=J.pinSubmitting?"Verifying...":"Unlock Vault"}function Vu(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${$n(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function NI(){if(J.pinSubmitting)return;if(!/^\d{4,8}$/.test(J.pinDigits)){J.pinError="PIN must be 4 to 8 digits",S0();return}J.pinSubmitting=!0,J.pinError="",S0();try{await Q("/api/admin/auth/login",{pin:J.pinDigits},{skipAuthRedirect:!0}),J.authenticated=!0,J.pinDigits="",J.pinError="",J.pinSubmitting=!1,v(),await j0({quiet:!0}),v(),q("Zwush Vault unlocked","success")}catch(I){J.pinSubmitting=!1,J.pinDigits="",J.pinError=I?.message||"Invalid PIN",S0()}}function zu(I){let n=Number(I)||0;if(Math.abs(n)>=1e6)return`${n<0?"-":""}Rp ${(Math.abs(n)/1e6).toFixed(2)}M`;if(Math.abs(n)>=1000)return`${n<0?"-":""}Rp ${Math.round(Math.abs(n)/1000)}k`;return j(n)}var Rn=new Map,An="",Yn="",Wn="",mn=!1,m0=null;function yu(I){if(!I)return;I.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(u)Rn.set(u,n.scrollLeft||0)})}function ku(I){if(!I)return;I.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(!u)return;let i=Rn.get(u);if(typeof i==="number"&&i>0)n.scrollLeft=i;let O=n.querySelector('.is-active, [aria-selected="true"], [aria-pressed="true"]');if(O&&typeof n.getBoundingClientRect==="function"&&typeof O.getBoundingClientRect==="function"){let f=n.getBoundingClientRect(),h=O.getBoundingClientRect();if(f.width>0&&h.width>0){let k=h.left<f.left+8,H=h.right>f.right-8;if(k||H){let $=n.scrollLeft+(h.left-f.left)-(f.width-h.width)/2;n.scrollLeft=Math.max(0,$),Rn.set(u,n.scrollLeft)}}}})}function Hu(I){let n=a0(J.orders),u=J.presence?.totalOnline||0,i=J.accountsSummary?.totalTokens??0,O=F0()==="light",h=E0(J)?.bankBalance||0,k=J.activeTab,H=`${J.activeTab}:${J.financeSubTab}:${J.storeSubTab}:${J.liveSubTab}`,$=J.activeTab==="store",y=J.mobileMenuOpen||$?"menu":J.activeTab,N=Boolean(An&&An!==k),z=Boolean(!N&&Yn&&Yn!==H),E=Boolean(Wn&&Wn!==y),A=Boolean(!mn&&J.mobileMenuOpen);An=k,Yn=H,Wn=y,mn=Boolean(J.mobileMenuOpen);let Y=[{key:"home",label:"Home",icon:C.home},{key:"orders",label:"Orders",icon:C.orders,badge:n,badgeTone:"warning"},{key:"finance",label:"Finance",icon:C.finance},{key:"live",label:"Live",icon:C.live,badge:u,badgeTone:"success",pulse:u>0},{key:"store",label:"Store",icon:C.store}],W=[{key:"home",label:"Home",icon:C.home},{key:"orders",label:"Orders",icon:C.orders,badge:n},{key:"finance",label:"Finance",icon:C.finance},{key:"live",label:"Live",icon:C.live,pulse:u>0},{key:"menu",label:"Menu",icon:J.mobileMenuOpen?C.close:C.menu}],_=J.activeTab==="home"?t2(g):J.activeTab==="orders"?p2(g):J.activeTab==="live"?b2(g):J.activeTab==="finance"?T2(g):HI(g);if(I.innerHTML=`
      <div class="vault-shell-bg">
        ${WI()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${$n(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.15;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11px;color:var(--text-muted);">
                  ${X(i)} tok &middot; <span style="color:${J.maintenance?.active?"var(--danger)":"var(--accent-text)"};font-weight:700;">${J.maintenance?.active?"MAINTENANCE":"LIVE"}</span>
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Desktop navigation">
              ${Y.map((K)=>{let Z=J.activeTab===K.key;return`
                        <button type="button" data-nav="${K.key}" class="btn btn-sm btn-pill ${Z?"btn-primary":"btn-ghost"}" style="gap:6px;">
                          ${K.icon}<span>${K.label}</span>
                          ${K.badge?`<span class="mono" style="padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:800;${Z?"background:rgba(0,0,0,0.18);color:inherit;":K.badgeTone==="success"?"background:var(--success-soft);color:var(--success);":"background:var(--warning-soft);color:var(--warning);"}">${K.badge}</span>`:K.pulse?`<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:999px;background:${Z?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div class="desktop-only" style="align-items:center;gap:6px;">
              <button type="button" data-global-quicklog class="btn btn-sm btn-pill" style="background:var(--accent-soft);color:var(--accent-text);">
                ${C.plus}<span>Log</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${O?C.moon:C.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;color:var(--danger);" title="Lock Vault" aria-label="Lock Vault">
                ${C.lock}
              </button>
            </div>

            <div class="mobile-only" style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="finance" class="badge badge-accent mono" style="padding:5px 10px;font-size:11.5px;">
                ${V(zu(h))}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main${N?" is-entering":""}">${_}</main>

        <div id="mobile-nav-root" class="mobile-only">
          ${J.mobileMenuOpen?`<div class="vault-mobile-menu${A?" is-opening":""}" role="menu" aria-label="More options">
                       <button type="button" data-nav="store" class="vault-mobile-menu-item ${$?"is-active":""}" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${C.store}<span>Store &amp; Settings</span></span>
                         <span class="mono" style="font-size:11px;color:var(--text-muted);">${X(i)} tok</span>
                       </button>
                       <button type="button" data-global-quicklog class="vault-mobile-menu-item" style="color:var(--accent-text);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${C.plus}<span>Quick Log Entry</span></span>
                         <span style="font-size:11px;color:var(--text-muted);">Cash / Stock</span>
                       </button>
                       <div style="height:1px;background:var(--border);margin:4px 6px;"></div>
                       <button type="button" id="btn-mobile-theme-toggle" class="vault-mobile-menu-item" style="color:var(--text-secondary);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${O?C.moon:C.sun}<span>${O?"Dark Mode":"Light Mode"}</span></span>
                       </button>
                       <button type="button" id="btn-mobile-lock-session" class="vault-mobile-menu-item" style="color:var(--danger);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${C.lock}<span>Lock Vault (PIN)</span></span>
                       </button>
                     </div>`:""}

          <nav class="vault-floating-dock" aria-label="Primary navigation">
            ${W.map((K)=>{let Z=K.key==="menu",G=Z?J.mobileMenuOpen||$:!J.mobileMenuOpen&&J.activeTab===K.key;return`
                      <button
                        type="button"
                        class="vault-dock-btn${G?" is-active":""}${G&&E?" is-popping":""}"
                        ${Z?`data-dock-menu="1" aria-expanded="${J.mobileMenuOpen?"true":"false"}"`:`data-nav="${K.key}"`}
                      >
                        <span class="vault-dock-icon" style="position:relative;display:inline-flex;line-height:1;">
                          ${K.icon}
                          ${K.badge?`<span style="position:absolute;top:-5px;right:-10px;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:var(--warning);color:#111;font-size:9.5px;font-weight:900;display:flex;align-items:center;justify-content:center;">${K.badge}</span>`:""}
                          ${K.pulse?`<span class="live-pulse-dot" style="position:absolute;top:-2px;right:-6px;width:7px;height:7px;border-radius:999px;background:${G?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </span>
                        <span style="line-height:1;">${K.label}</span>
                      </button>
                    `}).join("")}
          </nav>
        </div>
      </div>
    `,ku(I),z)I.querySelector('[data-anim-panel="subtab"]')?.classList.add("zw-panel-enter"),m0=null;else if(m0)I.querySelector(`[data-anim-panel="${m0}"]`)?.classList.add("zw-panel-enter"),m0=null;if(J.activeTab==="home")X0=e2(I,g);else if(J.activeTab==="orders")X0=R2(I,g);else if(J.activeTab==="live")X0=s2(I,g);else if(J.activeTab==="finance")X0=D2(I,g);else if(J.activeTab==="store")X0=EI(I,g)}function v(){let I=document.getElementById("app-root");if(!I)return;if(yu(I),X0)X0(),X0=null;if(J.checkingAuth){I.innerHTML=Vu();return}if(!J.authenticated){An="",Yn="",Wn="",mn=!1,m0=null,I.innerHTML=$u();return}Hu(I)}function $0(I,n=null){let u=typeof n==="string"?{orderId:n}:n&&typeof n==="object"?n:{};x({fromPopstate:!0});let i=I==="ledger"?"finance":I;if(J.activeTab=i,J.mobileMenuOpen=!1,I==="ledger")J.financeSubTab="ledger";if(u.financeSubTab)J.financeSubTab=u.financeSubTab;if(u.storeSubTab)J.storeSubTab=u.storeSubTab;if(u.liveSubTab)J.liveSubTab=u.liveSubTab;if(u.orderFilter)J.orderFilter=u.orderFilter;if(u.orderId)J.selectedOrderId=u.orderId;if(!u.fromPopstate)nn(null,{replace:Boolean(u.replace)});if(v(),window.scrollTo({top:0,behavior:"smooth"}),J.authenticated)j0({quiet:!0})}var g={state:J,render:v,lockVault:YI,navigateTo:$0,pushHistoryState:()=>nn(null),markPanelChange:(I)=>{m0=I||null},refreshDashboardData:j0};function Eu(){let I=typeof window!=="undefined"?window.scrollY||0:0;if(typeof window!=="undefined")window.addEventListener("popstate",(n)=>{if(_n){_n=!1;return}if(P0()){if(q0=Math.max(0,q0-1),V2(),!P0()&&n.state?.zwushVault&&n.state.overlay==="menu")J.mobileMenuOpen=!0,v();return}if(J.mobileMenuOpen){J.mobileMenuOpen=!1,v();return}if(!J.authenticated)return;let u=n.state?.zwushVault?n.state:null;if(u)J.activeTab=u.tab||"home",J.financeSubTab=u.financeSubTab||"pnl",J.liveSubTab=u.liveSubTab||"live",J.storeSubTab=u.storeSubTab||"catalog",J.orderFilter=u.orderFilter||"ALL",J.selectedOrderId=u.selectedOrderId||null,J.mobileMenuOpen=u.overlay==="menu";else{let i=Jn(window.location.href);if(J.activeTab=i.tab||"home",i.financeSubTab)J.financeSubTab=i.financeSubTab;if(i.orderId)J.selectedOrderId=i.orderId;J.mobileMenuOpen=!1}v(),j0({quiet:!0})}),window.addEventListener("scroll",()=>{let n=document.getElementById("vault-topbar-wrap");if(!n)return;let u=window.scrollY||0,i=u-I;if(J.mobileMenuOpen||u<=32||i<-4)n.classList.remove("is-hidden");else if(i>6&&u>64)n.classList.add("is-hidden");I=u},{passive:!0});document.addEventListener("click",(n)=>{let u=n.target,i=u.closest("[data-pin-key]");if(i&&!J.authenticated){if(J.pinSubmitting)return;let $=i.getAttribute("data-pin-key");if(J.pinError="",$==="Clear")J.pinDigits="";else if($==="Back")J.pinDigits=J.pinDigits.slice(0,-1);else if(/^\d$/.test($)&&J.pinDigits.length<8)J.pinDigits+=$;S0();return}if(u.closest("#btn-pin-submit")&&!J.authenticated){NI();return}if(u.closest("#btn-push-banner-close")){J.pushBanner=null,v();return}if(u.closest("#btn-push-banner-open")){let $=J.pushBanner;if(J.pushBanner=null,$?.url){let{tab:y,orderId:N,financeSubTab:z}=Jn($.url);$0(y,{orderId:N||$.orderId||null,financeSubTab:z})}else if($?.orderId)$0("orders",{orderId:$.orderId});else $0("orders");return}if(u.closest("[data-dock-menu]")&&J.authenticated){let $=!J.mobileMenuOpen;if(J.mobileMenuOpen=$,$)nn("menu");else R0("menu");v();return}if(u.closest("[data-global-quicklog]")&&J.authenticated){J.mobileMenuOpen=!1,v(),_0(g,"COIN_SALE");return}if(u.closest("#btn-theme-toggle")||u.closest("#btn-mobile-theme-toggle")){let $=J.mobileMenuOpen;if(J.mobileMenuOpen=!1,$)R0("menu");k2(),v();return}if(u.closest("#btn-lock-session")||u.closest("#btn-mobile-lock-session")){let $=J.mobileMenuOpen;if(J.mobileMenuOpen=!1,$)R0("menu");YI();return}let O=u.closest("[data-nav-finance-subtab]");if(O&&J.authenticated){$0("finance",{financeSubTab:O.getAttribute("data-nav-finance-subtab")});return}let f=u.closest("[data-nav-store-subtab]");if(f&&J.authenticated){$0("store",{storeSubTab:f.getAttribute("data-nav-store-subtab")});return}let h=u.closest("[data-nav-live-subtab]");if(h&&J.authenticated){$0("live",{liveSubTab:h.getAttribute("data-nav-live-subtab")});return}let k=u.closest("[data-nav-order-id]");if(k&&J.authenticated){$0("orders",{orderId:k.getAttribute("data-nav-order-id")});return}let H=u.closest("[data-nav]");if(H&&J.authenticated){let $=H.getAttribute("data-nav"),y=H.getAttribute("data-nav-order-filter")||null;if($)$0($,{orderFilter:y});return}if(J.mobileMenuOpen&&!u.closest("#mobile-nav-root"))J.mobileMenuOpen=!1,R0("menu"),v()}),document.addEventListener("keydown",(n)=>{if(!J.checkingAuth&&!J.authenticated){if(n.ctrlKey||n.metaKey||n.altKey||J.pinSubmitting)return;if(/^\d$/.test(n.key)&&J.pinDigits.length<8)J.pinDigits+=n.key,J.pinError="",S0();else if(n.key==="Backspace")n.preventDefault(),J.pinDigits=J.pinDigits.slice(0,-1),S0();else if(n.key==="Escape")J.pinDigits="",S0();else if(n.key==="Enter"&&J.pinDigits.length>=4)n.preventDefault(),NI()}else if(n.key==="Escape"&&J.mobileMenuOpen)J.mobileMenuOpen=!1,R0("menu"),v()}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&J.authenticated&&Date.now()-AI>uu)j0({quiet:!0})})}function Nu(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_NAVIGATE"&&I.data.url){let{tab:n,orderId:u,financeSubTab:i}=Jn(I.data.url);$0(n,{orderId:u,financeSubTab:i})}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if(J.pushBanner={title:n.data.title||"Zwush Vault Notification",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},J.authenticated)j0({quiet:!0});else v()})}catch{}}async function Au(){y2();let I=Jn(window.location.href);if(J.activeTab=I.tab,I.financeSubTab)J.financeSubTab=I.financeSubTab;if(I.orderId)J.selectedOrderId=I.orderId;nn(null,{replace:!0}),$2({onModalOpen:()=>nn("modal"),onModalClose:()=>R0("modal")}),f2(()=>{if(x({fromPopstate:!0}),J.authenticated)J.authenticated=!1,J.mobileMenuOpen=!1,J.pinDigits="",J.pinError="Session expired or locked. Enter PIN to continue.",v()}),Eu(),Nu(),v();try{let n=await D("/api/admin/auth/session",{skipAuthRedirect:!0});J.authenticated=Boolean(n?.authenticated)}catch{J.authenticated=!1}finally{J.checkingAuth=!1}if(v(),J.authenticated)await j0({quiet:!0}),v();setInterval(()=>{if(document.visibilityState==="visible"&&J.authenticated)j0({quiet:!0})},Iu)}if(typeof window!=="undefined"&&typeof document!=="undefined")Au();export{$u as renderPinLockView,JI as renderPinDotsHtml};
