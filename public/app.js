var qn=null;function h2(I){qn=typeof I==="function"?I:null}async function On(I,n={}){let{method:u="GET",headers:i={},body:O,skipAuthRedirect:$=!1,fetcher:f=globalThis.fetch}=n,k=new Headers(i);if(!k.has("Accept"))k.set("Accept","application/json");let H=O;if(O!==void 0&&O!==null&&typeof O==="object"&&!(O instanceof FormData)&&!(O instanceof ArrayBuffer)&&!ArrayBuffer.isView(O)&&!(O instanceof Blob)){if(!k.has("Content-Type"))k.set("Content-Type","application/json");H=JSON.stringify(O)}let y=await f(I,{method:u,headers:k,body:H,credentials:"same-origin"}),E=await y.json().catch(()=>null);if(y.status===401&&!$&&qn)qn(E);if(!y.ok){let V=E&&typeof E.message==="string"&&E.message||`Request failed (${y.status})`,N=new Error(V);throw N.status=y.status,N.code=E&&E.code||"HTTP_ERROR",N.data=E,N}return E??{}}function D(I,n={}){return On(I,{...n,method:"GET"})}function C(I,n,u={}){return On(I,{...u,method:"POST",body:n})}function n0(I,n,u={}){return On(I,{...u,method:"PATCH",body:n})}function W0(I,n={}){return On(I,{...n,method:"DELETE"})}function h(I){return String(I??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function q(I){let n=Math.round(Number(I)||0);return(n<0?"-Rp ":"Rp ")+Math.abs(n).toLocaleString("id-ID")}function j(I){return Number(I||0).toLocaleString("id-ID")}function M(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function U0(I){if(!I)return"";let n=new Date(I);if(Number.isNaN(n.getTime()))return"";let u=(i)=>String(i).padStart(2,"0");return`${n.getFullYear()}-${u(n.getMonth()+1)}-${u(n.getDate())}T${u(n.getHours())}:${u(n.getMinutes())}`}function H0(I){if(!I)return"Never";let n=new Date(I).getTime();if(Number.isNaN(n))return String(I);let u=Math.max(0,Math.floor((Date.now()-n)/1000));if(u<60)return"just now";let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}var Q={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',live:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>',menu:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>'};function hn(I=32){return`<img src="/assets/icon-192.png?v=20261227" alt="Zwush Vault" width="${I}" height="${I}" style="width:${I}px;height:${I}px;border-radius:10px;flex-shrink:0;display:block;object-fit:cover;" />`}var UI={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function t(I){let n=String(I||"").toUpperCase(),u=UI[n]||{label:n||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${u.cls}">${h(u.label)}</span>`}function x(I,n,u,i,O=null){let $=typeof I==="object"&&I!==null?I:{id:I,options:n||[],value:u,action:i,openSelectId:O},{id:f,options:k=[],value:H,action:z="",placeholder:y="Select...",openSelectId:E=null}=$,V=k.find((A)=>String(A.value)===String(H))||k[0]||null,N=E===f;return`
      <div class="zw-select" data-zw-select="${h(f)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${h(f)}" aria-haspopup="listbox" aria-expanded="${N?"true":"false"}">
          <span class="truncate" data-zw-label>${h(V?V.label:y)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${N?"is-open":""} zwush-popover">
          ${k.map((A)=>{let Y=String(A.value)===String(H);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${Y?"true":"false"}"
                      class="zw-option ${Y?"is-selected":""}"
                      data-zw-action="${h(z)}"
                      data-zw-val="${h(A.value)}"
                    >
                      <span class="truncate">${h(A.label)}</span>
                      ${Y?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function P(I,n,u=""){let i=typeof I==="object"&&I!==null?I:{id:I,checked:n,label:u},{id:O="",checked:$=!1,label:f="",action:k="",disabled:H=!1,extraAttr:z=""}=i,y=Boolean($);return`
      <button
        type="button"
        ${O?`id="${h(O)}"`:""}
        role="switch"
        aria-checked="${y?"true":"false"}"
        aria-label="${h(f)}"
        class="zw-switch"
        ${k?`data-zw-switch="${h(k)}"`:""}
        ${H?"disabled":""}
        ${z}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function d(I,n,u){let i=Array.isArray(I)?{options:I,value:n,action:u}:I||{},{options:O=[],value:$,action:f="pill",size:k="sm",className:H=""}=i,z=k==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${h(H)}" role="group">
        ${O.map((y)=>{let E=String(y.value)===String($);return`
                  <button
                    type="button"
                    aria-pressed="${E?"true":"false"}"
                    class="btn ${z} btn-pill ${E?"btn-primary":"btn-secondary"}"
                    data-pill-action="${h(f)}"
                    data-pill-val="${h(y.value)}"
                  >
                    ${h(y.label)}
                  </button>
                `}).join("")}
      </div>
    `}function s(I,n,u){if(!I)return;let i=`[data-pill-action="${n}"]`;I.querySelectorAll(i).forEach((O)=>{O.addEventListener("click",()=>{let $=O.getAttribute("data-pill-val");if(I.querySelectorAll(i).forEach((f)=>{let k=f===O;f.classList.toggle("btn-primary",k),f.classList.toggle("btn-secondary",!k),f.setAttribute("aria-pressed",k?"true":"false")}),typeof u==="function")u($,O)})})}function p(I,n=1,u=10){let i=Array.isArray(I)?I:[],O=Math.max(1,Number(u)||10),$=i.length,f=Math.max(1,Math.ceil($/O)),k=Math.min(f,Math.max(1,Math.floor(Number(n)||1))),H=(k-1)*O,z=Math.min($,H+O);return{items:i.slice(H,z),page:k,pageSize:O,total:$,totalPages:f,startIdx:H,endIdx:z}}function FI(I,n){if(n<=5)return Array.from({length:n},($,f)=>f+1);let u=[1],i=Math.max(2,Math.min(I-1,n-3)),O=Math.min(n-1,Math.max(I+1,4));if(i>2)u.push("...");for(let $=i;$<=O;$+=1)u.push($);if(O<n-1)u.push("...");return u.push(n),u}function B({page:I=1,totalPages:n=1,total:u=0,pageSize:i=10,action:O="page",label:$="items",prevId:f="",nextId:k="",hideIfSingle:H=!1}={}){let z=Math.max(0,Number(u)||0),y=Math.max(1,Number(n)||1),E=Math.min(y,Math.max(1,Math.floor(Number(I)||1))),V=Math.max(1,Number(i)||10);if(H&&y<=1)return"";let N=z===0?0:(E-1)*V+1,A=z===0?0:Math.min(z,E*V),Y=FI(E,y);return`
      <nav class="zw-pagination" aria-label="${h($)} pagination">
        <span class="zw-pagination-meta mono">
          ${z===0?`0 ${h($)}`:`Showing ${j(N)}&ndash;${j(A)} of ${j(z)} ${h($)}`}
        </span>
        <div class="zw-pagination-controls">
          <button
            type="button"
            ${f?`id="${h(f)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${h(O)}"
            data-page="${Math.max(1,E-1)}"
            ${E<=1?"disabled":""}
            aria-label="Previous page"
          >&lsaquo; Prev</button>
          ${Y.map((W)=>W==="..."?'<span class="zw-page-ellipsis" aria-hidden="true">&hellip;</span>':`<button
                           type="button"
                           class="zw-page-btn mono ${W===E?"is-active":""}"
                           data-page-action="${h(O)}"
                           data-page="${W}"
                           ${W===E?'aria-current="page"':""}
                         >${W}</button>`).join("")}
          <button
            type="button"
            ${k?`id="${h(k)}"`:""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${h(O)}"
            data-page="${Math.min(y,E+1)}"
            ${E>=y?"disabled":""}
            aria-label="Next page"
          >Next &rsaquo;</button>
        </div>
      </nav>
    `}function E0(I,n,u){if(!I||typeof u!=="function")return;I.querySelectorAll(`[data-page-action="${n}"]`).forEach((i)=>{i.addEventListener("click",()=>{if(i.disabled)return;let O=Math.max(1,Number(i.getAttribute("data-page"))||1);u(O,i)})})}function l(I,n){if(!I)return()=>{};let u=(O=null)=>{I.querySelectorAll("[data-zw-select]").forEach(($)=>{if(O&&$.getAttribute("data-zw-select")===O)return;$.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),$.querySelector(".zw-popover")?.classList.remove("is-open")})},i=(O)=>{let $=O.target.closest("[data-zw-trigger]");if($&&I.contains($)){O.stopPropagation();let k=$.getAttribute("data-zw-trigger"),z=$.closest("[data-zw-select]")?.querySelector(".zw-popover"),y=!z?.classList.contains("is-open");u(y?k:null),$.setAttribute("aria-expanded",y?"true":"false"),z?.classList.toggle("is-open",y);return}let f=O.target.closest("[data-zw-action]");if(f&&I.contains(f)){let k=f.getAttribute("data-zw-action"),H=f.getAttribute("data-zw-val"),z=f.closest("[data-zw-select]");if(z){let y=z.querySelector("[data-zw-label]"),E=f.querySelector("span")?.textContent||H;if(y)y.textContent=E;z.querySelectorAll(".zw-option").forEach((V)=>{let N=V===f;V.classList.toggle("is-selected",N),V.setAttribute("aria-selected",N?"true":"false")}),z.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),z.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof n==="function")n(k,H,f);return}if(!O.target.closest("[data-zw-select]"))u()};return document.addEventListener("click",i),()=>document.removeEventListener("click",i)}var fn=null,$n=null,Kn={onModalOpen:null,onModalClose:null};function z2(I={}){Kn={onModalOpen:typeof I.onModalOpen==="function"?I.onModalOpen:null,onModalClose:typeof I.onModalClose==="function"?I.onModalClose:null}}function P0(){if(typeof document==="undefined")return!1;let I=document.getElementById("modal-root");return Boolean(I&&I.classList.contains("is-open"))}function V2(){if(!P0())return!1;let I=$n;if(typeof I==="function")return $n=null,I(),!0;return F({fromPopstate:!0}),!0}function F({fromPopstate:I=!1}={}){if(typeof document==="undefined")return;let n=P0();if($n=null,fn)fn(),fn=null;let u=document.getElementById("modal-root");if(u)u.classList.remove("is-open"),u.innerHTML="";if(document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked"),n&&!I)Kn.onModalClose?.()}function w(I,n,{skipHistory:u=!1,pushEvenIfOpen:i=!1,onBack:O=null}={}){if(typeof document==="undefined")return;let $=P0();F({fromPopstate:!0});let f=document.getElementById("modal-root");if(!f)return;if(f.innerHTML=`<div class="modal-panel">${I}</div>`,f.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked"),$n=typeof O==="function"?O:null,(!$||i)&&!u)Kn.onModalOpen?.();let k=f.querySelector(".modal-panel"),H=(E)=>{if(E.target===f||E.target.closest("[data-modal-close]"))F()},z=(E)=>{if(E.key==="Escape")F()};f.addEventListener("click",H),document.addEventListener("keydown",z);let y=typeof n==="function"?n(k,F):null;fn=()=>{if(f.removeEventListener("click",H),document.removeEventListener("keydown",z),typeof y==="function")y()}}function R({title:I,message:n,confirmLabel:u="Confirm",confirmTone:i="btn-primary",noteLabel:O="",notePlaceholder:$="",noteRequired:f=!1,defaultNote:k="",showSilentToggle:H=!1,defaultSilent:z=!1,onConfirm:y}){let E=Boolean(z),V=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${h(I)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${n?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${h(n)}</p>`:""}
        ${O?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${h(O)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${h(k)}" placeholder="${h($)}" ${f?"required":""} />
                   </label>`:""}
        ${H?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${P({id:"zw-confirm-silent",checked:E,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${h(i)}">${h(u)}</button>
        </div>
      </form>
    `;w(V,(N)=>{let A=N.querySelector("#zw-confirm-silent");if(A)A.addEventListener("click",()=>{E=!E,A.setAttribute("aria-checked",E?"true":"false")});let Y=N.querySelector("#zw-confirm-form"),W=N.querySelector("#zw-confirm-submit");Y?.addEventListener("submit",async(J)=>{J.preventDefault();let K=N.querySelector("#zw-confirm-note"),Z=K?K.value.trim():"";W.disabled=!0;try{await y({note:Z,silent:E}),F()}catch(G){X(G?.message||"Action failed","error"),W.disabled=!1}})})}function X(I,n="info"){if(typeof document==="undefined")return;let u=document.getElementById("toast-root");if(!u)return;let i=n==="success"?"var(--success)":n==="error"?"var(--danger)":n==="warning"?"var(--warning)":"var(--accent)",O=document.createElement("div");O.className="surface",O.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",O.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${i};flex-shrink:0;"></span><span>${h(I)}</span>`,u.appendChild(O),setTimeout(()=>{O.style.opacity="0",setTimeout(()=>O.remove(),200)},3200)}var TI={dark:"#121315",light:"#F2F3F7"};function F0(){if(typeof window==="undefined")return"dark";try{let I=window.localStorage?.getItem("zwush_admin_theme");if(I==="light"||I==="dark")return I}catch{}return"dark"}function y2(I){let n=I==="light"?"light":"dark";if(typeof document!=="undefined"){let u=document.documentElement;u.setAttribute("data-theme",n),u.style.colorScheme=n;let i=document.querySelector('meta[name="theme-color"]');if(i)i.setAttribute("content",TI[n])}return n}function Zn(I){let n=y2(I);if(typeof window!=="undefined")try{window.localStorage?.setItem("zwush_admin_theme",n)}catch{}return n}function k2(){return y2(F0())}function H2(){let I=F0()==="light"?"dark":"light";return Zn(I)}var Gn=Object.freeze({"HIVE-0001":12500,"HIVE-0002":30000,"HIVE-0003":7500,"HIVE-0004":27500,"HIVE-0005":1e4,"HIVE-0006":27500,"HIVE-0007":27500,"HIVE-0008":27500,"HIVE-0009":55000,"HIVE-0010":27500,"HIVE-0011":1e4,"HIVE-0012":55000,"HIVE-0013":27500,"HIVE-0014":27500,"HIVE-0015-1":5000,"HIVE-0015-2":5000,"HIVE-0015-3":5000,"HIVE-0016":17500,"HIVE-0017-1":12500,"HIVE-0017-2":7500,"HIVE-0018":20000,"HIVE-0019":7500,"HIVE-0020":7500,"HIVE-0021":27500,"HIVE-0022":20820,"HIVE-0023":3418,"HIVE-0024":18799,"HIVE-0025-1":6836,"HIVE-0025-2":3418,"HIVE-0026-1":20508,"HIVE-0026-2":5127,"HIVE-0027":14236,"HIVE-0028":10338,"HIVE-0029-1":10236,"HIVE-0029-2":20472,"HIVE-0030-1":10236,"HIVE-0030-2":10236,"HIVE-0031":10236,"HIVE-0032":22524,"HIVE-0033":20647,"HIVE-0034":11262,"HIVE-0035":11262,"HIVE-0036-1":3753,"HIVE-0036-2":5629,"HIVE-0037":11258,"HIVE-0038":3753,"HIVE-0039-1":11258,"HIVE-0039-2":11258,"HIVE-0040":7505,"HIVE-0041-1":3753,"HIVE-0041-2":3753,"HIVE-0041-3":3753,"HIVE-0042":22515,"HIVE-0043":20639,"HIVE-0044":20639,"HIVE-0045":11258,"HIVE-0046":20639,"HIVE-0047-1":11258,"HIVE-0047-2":11258,"HIVE-0048-1":9918,"HIVE-0048-2":9918,"HIVE-0049":9918,"HIVE-0050":9918,"HIVE-0051":4959,"HIVE-0052":3306,"HIVE-0053":18183,"HIVE-0054":9918,"HIVE-0055":5369,"HIVE-0056":9918,"HIVE-0057":9818,"HIVE-0058":19638,"HIVE-0059":21423,"HIVE-0060":10712,"HIVE-0061-1":10712,"HIVE-0061-2":10712,"HIVE-0062":21423,"HIVE-0063":12497,"HIVE-0064":19638,"HIVE-0065":19638,"HIVE-0066":21033,"HIVE-0067":8764,"HIVE-0068":8764,"HIVE-0069":12412,"HIVE-0070-1":5320,"HIVE-0070-2":3547,"HIVE-0071":3547,"HIVE-0072":7093,"HIVE-0073":19504,"HIVE-0074-1":12412,"HIVE-0074-2":12412,"HIVE-0075":19504,"HIVE-0076":12412,"HIVE-0077":14185});var u0=Object.freeze({brlRateIdr:2545.33,tryRateIdr:407.82,minecoinRateIdr:36.82,tokenRateIdr:4410.67,costumeTokenRateIdr:Math.round(1141420)/100}),DI=Date.parse("2026-11-13T00:00:00+07:00"),LI=Date.parse("2026-12-12T00:00:00+07:00"),o=Object.freeze({ERA1:Object.freeze({id:"ERA1",shortLabel:"Turkey Method",label:"Turkey Method (Bank Rp → TRY → MC → Tok)",periodLabel:"May 26 – Nov 12, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record",unitTokenCostIdr:1773.05,costRule:"Bank (Rp) → TRY → MC → Tokens · 93 Excel exact + Rp 1.773/tok"}),ERA2:Object.freeze({id:"ERA2",shortLabel:"Windows Bundle",label:"Windows Bundle (Bank Card Rp Direct)",periodLabel:"Nov 13 – Dec 11, 2026",badgeCls:"badge-muted",archived:!0,paymentNote:"Historic Record · QRIS",unitTokenCostIdr:5950,costRule:"Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok"}),ERA3:Object.freeze({id:"ERA3",shortLabel:"Brazil Method",label:"Brazil Method (Bank Rp → BRL → MC → Tok)",periodLabel:"Dec 12, 2026 – Present",badgeCls:"badge-success",archived:!1,paymentNote:"Current Active Method · QRIS Only",unitTokenCostIdr:4410.67,costRule:"Bank (Rp) → BRL → MC → Tokens · 130 BRL = Rp 330.893 (Rp 4.411/tok)"})}),J0=Object.freeze({rowsCount:178,startDate:"2026-05-26",endDate:"2026-07-22",cashInIdr:4417147,cashOutIdr:2588788,closingCashIdr:1828359,priveIdr:225202,opCostIdr:105097,capitalInIdr:25000,cashbackIdr:1704}),zn=Object.freeze({baseTokenPriceIdr:20000,discountPercent:35}),N2=Object.freeze([Object.freeze({occurredAt:"2026-12-12T03:00:00.000Z",type:"FX_DEPOSIT",description:"DEPOSIT BRL (130 BRL @ Rp 2.545,33/BRL)",accountName:"zwushstore",paymentChannel:"BANK",fxCurrency:"BRL",fxIn:130,cashOut:330893}),Object.freeze({occurredAt:"2026-12-12T03:05:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #1 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:10:00.000Z",type:"MINECOIN_BUY",description:"Buy 3,500 Minecoins (Brazil #2 · R$ 49.99)",accountName:"zwushstore",minecoinsIn:3500,cashOut:0,fxCurrency:"BRL",fxOut:49.99}),Object.freeze({occurredAt:"2026-12-12T03:15:00.000Z",type:"MINECOIN_BUY",description:"Buy 320 Minecoins (Brazil · R$ 5.90)",accountName:"zwushstore",minecoinsIn:320,cashOut:0,fxCurrency:"BRL",fxOut:5.9}),Object.freeze({occurredAt:"2026-12-12T03:20:00.000Z",type:"TOKEN_CONVERT",description:"50 gift tokens (5,990 MC · zwushstore)",accountName:"zwushstore",tokensIn:50,minecoinsOut:5990})]);function O0(I){if(I===null||I===void 0||I==="")return Number.NaN;if(I instanceof Date)return I.getTime();if(typeof I==="number"){if(!Number.isFinite(I))return Number.NaN;return I<100000000000?I*1000:I}let n=String(I).trim();if(!n)return Number.NaN;if(/^\d+(?:\.\d+)?$/.test(n)){let u=Number(n);return Number.isFinite(u)?u<100000000000?u*1000:u:Number.NaN}return Date.parse(n)}function T0(I){let n=new Date(I+25200000),u=n.getUTCFullYear(),i=String(n.getUTCMonth()+1).padStart(2,"0"),O=String(n.getUTCDate()).padStart(2,"0"),$=String(n.getUTCHours()).padStart(2,"0");return{year:u,month:i,day:O,hour:$,ym:`${u}-${i}`,ymd:`${u}-${i}-${O}`}}function I0(I,n){if(!n||n<=0)return 0;return Math.round(I/n*1000)/10}function i0(I){if(!I||typeof I!=="object")return!0;let n=Number(I.tokenRateIdr)||0,u=Number(I.brlRateIdr)||0;if(n<=0)return!0;let i=Math.abs(n-1773.05)<0.05,O=u<=0||Math.abs(u-3120)<0.05;return i&&O}function E2(I){if(!I)return!1;if(String(I.description||"").toLowerCase().includes("costume"))return!0;let n=Number(I.tokensIn)||0,u=Number(I.minecoinsOut)||0;return n>0&&u/n>=250}function Cn(I){if(!I||i0(I))return{...u0,tryRateIdr:I?.tryRateIdr!==void 0&&I?.tryRateIdr!==null?Number(I.tryRateIdr):u0.tryRateIdr};let n=Number(I.minecoinRateIdr)||u0.minecoinRateIdr;return{brlRateIdr:Number(I.brlRateIdr)||u0.brlRateIdr,tryRateIdr:I.tryRateIdr!==void 0&&I.tryRateIdr!==null?Number(I.tryRateIdr):u0.tryRateIdr,minecoinRateIdr:n,tokenRateIdr:Number(I.tokenRateIdr)||u0.tokenRateIdr,costumeTokenRateIdr:Number(I.costumeTokenRateIdr)||Math.round(310*n*100)/100}}function B0(I=[],n=null){let u=Cn(n),i=Array.isArray(I)?I:[];if(i.length===0)return{...u,basis:"latest_default"};let O=i.map((N)=>({...N,_ts:O0(N?.occurredAt)})).filter((N)=>Number.isFinite(N._ts)).sort((N,A)=>A._ts-N._ts),$=O.find((N)=>N.type==="FX_DEPOSIT"&&String(N.fxCurrency||"").toUpperCase()==="BRL"&&Number(N.fxIn)>0&&(Number(N.cashOut)>0||Number(N.capitalCostIdr)>0)),f=$?Math.round((Number($.cashOut)||Number($.capitalCostIdr))/Number($.fxIn)*100)/100:u.brlRateIdr,k=O.find((N)=>N.type==="MINECOIN_BUY"&&Number(N.minecoinsIn)>0),H=u.minecoinRateIdr;if(k){let A=O.filter((J)=>J.type==="MINECOIN_BUY"&&Number(J.minecoinsIn)>0&&k._ts-J._ts<=86400000&&k._ts-J._ts>=0),Y=0,W=0;for(let J of A){let Z=String(J.fxCurrency||"").toUpperCase()==="BRL"&&Number(J.fxOut)>0?Number(J.fxOut)*f:Number(J.cashOut)>0?Number(J.cashOut):Number(J.capitalCostIdr)||0;if(Z>0)Y+=Z,W+=Number(J.minecoinsIn)}if(W>0&&Y>0)H=Math.round(Y/W*100)/100}let z=O.find((N)=>N.type==="TOKEN_CONVERT"&&Number(N.tokensIn)>0&&Number(N.minecoinsOut)>0&&!E2(N)),y=z?Math.round(Number(z.minecoinsOut)*H/Number(z.tokensIn)*100)/100:Math.round(5990*H/50*100)/100,E=O.find((N)=>N.type==="TOKEN_CONVERT"&&Number(N.tokensIn)>0&&Number(N.minecoinsOut)>0&&E2(N)),V=E?Math.round(Number(E.minecoinsOut)*H/Number(E.tokensIn)*100)/100:Math.round(310*H*100)/100;return{brlRateIdr:f,tryRateIdr:u.tryRateIdr,minecoinRateIdr:H,tokenRateIdr:y,costumeTokenRateIdr:V,basis:$||k||z||E?"latest_restock":"latest_default"}}function Qn(I){if(!I)return o.ERA3;let n=String(I.id||"").trim();if(I.platform==="manual_excel"||Object.prototype.hasOwnProperty.call(Gn,n))return o.ERA1;let u=O0(I.createdAt);if(!Number.isFinite(u))return o.ERA3;if(u<DI)return o.ERA1;if(u<LI)return o.ERA2;return o.ERA3}function _0(I,n=null){let u=Qn(I),i=String(I?.id||"").trim(),O=Math.max(0,Number(I?.tokenCost)||0),$=Math.max(0,Math.round(Number(I?.totalNominal)||0)),f=0,k="era3_brazil",H="Era 3 Brazil";if(Object.prototype.hasOwnProperty.call(Gn,i))f=Gn[i],k="excel",H="Excel exact";else if(u.id==="ERA1")f=Math.round(O*1773.05),k="era1_turkey",H="Era 1 TRY rate";else if(u.id==="ERA2")f=Math.round(O*5950),k="era2_bundle",H="Rp 5.950/tok";else{let E=Number(n),V=Number.isFinite(E)&&E>0&&Math.abs(E-1773.05)>=0.05;f=Math.round(O*(V?E:4410.67)),k=V?"live_ledger":"era3_brazil",H=V?"Live ledger":"Rp 4.411/tok"}let z=$-f,y=I0(z,$);return{era:u,tokens:O,revenueIdr:$,cogsIdr:f,profitIdr:z,marginPercent:y,source:k,sourceLabel:H}}function MI(I=[],n=null){let u={ERA1:{...o.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA2:{...o.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},ERA3:{...o.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}};for(let H of Array.isArray(I)?I:[]){if(H?.status!=="SUCCESS")continue;let z=_0(H,n),y=u[z.era.id];if(!y)continue;y.salesCount+=1,y.tokensSold+=z.tokens,y.grossRevenue+=z.revenueIdr,y.capitalCost+=z.cogsIdr,y.grossProfit+=z.profitIdr}let i=[u.ERA1,u.ERA2,u.ERA3].map((H)=>({...H,marginPercent:I0(H.grossProfit,H.grossRevenue)})),O=(H)=>{let z=H.reduce((y,E)=>({salesCount:y.salesCount+E.salesCount,tokensSold:y.tokensSold+E.tokensSold,grossRevenue:y.grossRevenue+E.grossRevenue,capitalCost:y.capitalCost+E.capitalCost,grossProfit:y.grossProfit+E.grossProfit}),{salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0});return{...z,marginPercent:I0(z.grossProfit,z.grossRevenue)}},$=O([i[2]]),f=O([i[0],i[1]]),k=O(i);return{eras:i,activeTotal:$,archiveTotal:f,allTime:k}}function gI(I,n,u){let i=T0(u);if(n==="all")return I;if(n==="year")return I.filter((O)=>{let $=O0(O.createdAt);return Number.isFinite($)&&T0($).year===i.year});if(n==="month")return I.filter((O)=>{let $=O0(O.createdAt);return Number.isFinite($)&&T0($).ym===i.ym});if(n==="week"){let O=Date.parse(`${i.ymd}T00:00:00+07:00`)-518400000;return I.filter(($)=>{let f=O0($.createdAt);return Number.isFinite(f)&&f>=O})}if(n==="day")return I.filter((O)=>{let $=O0(O.createdAt);return Number.isFinite($)&&T0($).ymd===i.ymd});return I}function wI(I,n,u=!1){let i=T0(n),O=u?"Brazil Method Only (Dec 12+)":"All Time (All Methods)";if(I==="day")return`Today (${i.ymd})`;if(I==="week")return"Last 7 Days";if(I==="month")return`Month (${i.ym})`;if(I==="year")return`Year (${i.year}) · ${O}`;return O}function D0(I,n=[],u=[]){let i=Array.isArray(I?.accountWallets)?I.accountWallets:[],O=i.length>0?i.filter((J)=>J.status!=="RETIRED"&&J.status!=="BANNED"):(Array.isArray(n)?n:[]).filter((J)=>J.status!=="RETIRED"&&J.status!=="BANNED"),$=Array.isArray(u)&&u.length>0?B0(u,I?.weightedRates):Cn(I?.weightedRates),f=I?.assetValuation,k=f&&Number.isFinite(Number(f.brlCount))?Math.round(Number(f.brlCount)*100)/100:Math.round(O.reduce((J,K)=>J+(Number(K.brl)||0),0)*100)/100,H=f&&Number.isFinite(Number(f.minecoinsCount))?Math.round(Number(f.minecoinsCount)):Math.round(O.reduce((J,K)=>J+(Number(K.minecoins)||0),0)),z=f&&Number.isFinite(Number(f.tokensCount))?Math.round(Number(f.tokensCount)):Math.round(O.reduce((J,K)=>J+(Number(K.tokens??K.tokenBalance)||0),0)),y=f&&Number.isFinite(Number(f.costumeTokensCount))?Math.round(Number(f.costumeTokensCount)):Math.round(O.reduce((J,K)=>J+(Number(K.costumeTokens)||0),0)),E=Math.round(k*$.brlRateIdr),V=Math.round(H*$.minecoinRateIdr),N=Math.round(z*$.tokenRateIdr),A=Math.round(y*$.costumeTokenRateIdr),Y=z+y,W=N+A;return{activeAccountsCount:O.length,totalBrl:k,brlIdr:E,totalMinecoins:H,minecoinsIdr:V,totalTokens:z,tokensIdr:N,totalCostumeTokens:y,costumeTokensIdr:A,totalAllTokens:Y,totalAllTokensIdr:W,totalValueIdr:E+V+N+A,rates:$}}function A2(I=[]){let n=(Array.isArray(I)?I:[]).filter(($)=>$?.status==="SUCCESS"&&Qn($).id==="ERA2").sort(($,f)=>(O0(f.createdAt)||0)-(O0($.createdAt)||0)),u=n.reduce(($,f)=>$+Math.max(0,Number(f.tokenCost)||0),0),i=Math.ceil(u/20),O=n.map(($)=>{let f=Math.max(0,Number($.tokenCost)||0),k=Math.round(f*5950);return{id:`win-${$.id}`,occurredAt:$.createdAt,type:"HIVE_SALE",description:`${$.itemName||"Hive Gift"} (${f} tok · COGS Rp ${k.toLocaleString("id-ID")})`,orderId:$.id,recipient:$.gamertag||null,accountName:$.fulfilledAccountGamertag||"Win Bundle Acct",paymentChannel:"QRIS",cashIn:Math.max(0,Math.round(Number($.totalNominal)||0)),cashOut:k,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:f}});if(i>0)O.push({id:"win-summary-bundles",occurredAt:"2026-11-13T03:00:00.000Z",type:"MINECOIN_BUY",description:`Windows Bundle Restocks (~${i} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,orderId:null,recipient:null,accountName:`${i} Win Accounts`,paymentChannel:"BANK",cashIn:0,cashOut:i*119000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:i*2740,minecoinsOut:i*2635,tokensIn:i*20,tokensOut:0});return O}function Y2(I,n=[],u="all",i={}){let O=typeof i==="number"?{nowMs:i,brazilEraOnly:!1,ledgerEntries:[]}:{nowMs:i?.nowMs??Date.now(),brazilEraOnly:Boolean(i?.brazilEraOnly),ledgerEntries:Array.isArray(i?.ledgerEntries)?i.ledgerEntries:[]},{nowMs:$,brazilEraOnly:f,ledgerEntries:k}=O,H=(Array.isArray(n)?n:[]).filter((T)=>T?.status==="SUCCESS");if(H.length===0)return I;let z=I&&typeof I==="object"?I:{},y=k.length>0?B0(k,z.weightedRates):Cn(z.weightedRates),E=k.length>0||!i0(z.weightedRates)?y.tokenRateIdr:null,V=MI(H,E),N=Array.isArray(z.categories)?z.categories.find((T)=>T.code==="HIVE"):null,A=Number(N?.salesCount)||0;if(!f&&A>H.length&&Number(z.performance?.capitalCost)>0)return{...z,weightedRates:y,eraBreakdown:V,brazilEraOnly:f,eraReconciled:!0};let W=f?H.filter((T)=>Qn(T).id==="ERA3"):H,J=gI(W,u,$),K=0,Z=0,G=0,U=new Map;for(let T of J){let c=_0(T,E);K+=c.revenueIdr,Z+=c.cogsIdr,G+=1;let Q0=O0(T.createdAt);if(!Number.isFinite(Q0))continue;let x0=T0(Q0),k0=u==="day"?`${x0.hour}:00`:u==="week"||u==="month"?x0.ymd.slice(5):x0.ym,un=U.get(k0)||{label:k0,revenue:0,netProfit:0,sales:0};un.revenue+=c.revenueIdr,un.netProfit+=c.profitIdr,un.sales+=1,U.set(k0,un)}let r=(Array.isArray(z.categories)?z.categories:[]).find((T)=>T.code==="COIN")||{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},e=Number(r.grossRevenue)||0,S0=Number(r.capitalCost)||0,b0=Number(r.salesCount)||0,Z0=Number(z.performance?.opCost??z.opExpenses?.totalIdr)||0,G0=u==="all",C0=K+(G0?e:0),y0=Z+(G0?S0:0),m=G+(G0?b0:0),a=C0-y0,sn=a-Z0,qI=m>0?Math.round(C0/m):0,ln=new Map;for(let T of Array.isArray(z.monthlyMatrix)?z.monthlyMatrix:[])if(T?.month)ln.set(T.month,Number(T.opCost)||0);let jn=new Map;for(let T of W){let c=O0(T.createdAt);if(!Number.isFinite(c))continue;let Q0=T0(c).ym,x0=_0(T,E),k0=jn.get(Q0)||{month:Q0,grossRevenue:0,capitalCost:0,opCost:ln.get(Q0)||0,grossProfit:0,netProfit:0,sales:0,marginPercent:0};k0.grossRevenue+=x0.revenueIdr,k0.capitalCost+=x0.cogsIdr,k0.grossProfit+=x0.profitIdr,k0.sales+=1,jn.set(Q0,k0)}let KI=Array.from(jn.values()).sort((T,c)=>c.month.localeCompare(T.month)).map((T)=>{let c=T.grossProfit-T.opCost;return{...T,netProfit:c,marginPercent:I0(c,T.grossRevenue)}}),on=Array.from(U.values()).sort((T,c)=>T.label.localeCompare(c.label)),s0=f?V.activeTotal:V.allTime,In=s0.grossRevenue,rn=s0.capitalCost,an=s0.grossProfit,v0=In+e,ZI=rn+S0,tn=s0.salesCount+b0,en=v0-ZI,GI=Number(z.opExpenses?.totalIdr??Z0)||0,CI=en-GI,QI=[{code:"HIVE",label:"Hive Gifting",salesCount:s0.salesCount,grossRevenue:In,capitalCost:rn,grossProfit:an,marginPercent:I0(an,In),revenueSharePercent:I0(In,v0)},{...r,revenueSharePercent:I0(e,v0)}],b=z.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:0,tokensIdr:0,costumeTokensCount:0,costumeTokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0},xI=(Array.isArray(z.accountWallets)?z.accountWallets:[]).filter((T)=>T.status!=="RETIRED"&&T.status!=="BANNED").reduce((T,c)=>T+(Number(c.costumeTokens)||0),0),n2=Number.isFinite(Number(b.costumeTokensCount))?Math.max(0,Math.round(Number(b.costumeTokensCount))):Math.max(0,Math.round(xI)),I2=b.tokensIdr>0&&!i0(z.weightedRates)?b.tokensIdr:Math.round((Number(b.tokensCount)||0)*y.tokenRateIdr),u2=b.costumeTokensIdr>0&&!i0(z.weightedRates)?b.costumeTokensIdr:Math.round(n2*y.costumeTokenRateIdr),i2=b.minecoinsIdr>0&&!i0(z.weightedRates)?b.minecoinsIdr:Math.round((Number(b.minecoinsCount)||0)*y.minecoinRateIdr),O2=b.brlIdr>0&&!i0(z.weightedRates)?b.brlIdr:Math.round((Number(b.brlCount)||0)*y.brlRateIdr),f2={...b,tokensIdr:I2,costumeTokensCount:n2,costumeTokensIdr:u2,minecoinsIdr:i2,brlIdr:O2,totalIdr:I2+u2+i2+O2},$2=Number(z.bankBalance)||0,Xn=$2+f2.totalIdr;return{...z,weightedRates:y,assetValuation:f2,netWorth:Xn,performance:{range:u,label:wI(u,$,f),grossRevenue:C0,capitalCost:y0,opCost:Z0,grossProfit:a,netProfit:sn,marginPercent:I0(sn,C0),salesCount:m,aov:qI},chartBuckets:on.length>0?on:z.chartBuckets||[],monthlyMatrix:KI,categories:QI,ratios:{...z.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0},aov:tn>0?Math.round(v0/tn):0,grossMargin:I0(en,v0),netMargin:I0(CI,v0),cashLiquidityRatio:Xn>0?I0($2,Xn):z.ratios?.cashLiquidityRatio||0},eraBreakdown:V,brazilEraOnly:f,eraReconciled:!0}}var xn=Object.freeze([{id:"xl-inv-178",occurredAt:"2026-07-22T19:20:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-177",occurredAt:"2026-07-22T19:18:00+07:00",type:"MINECOIN_BUY",description:"23x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:258.75,minecoinsIn:7130,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-176",occurredAt:"2026-07-22T19:18:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:101956,fxCurrency:"TRY",fxIn:250,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-175",occurredAt:"2026-07-22T19:02:00+07:00",type:"HIVE_SALE",description:"HIVE-0068",orderId:"HIVE-0068",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-174",occurredAt:"2026-07-22T14:40:00+07:00",type:"COIN_SALE",description:"COIN-0007",orderId:"COIN-0007",accountName:null,cashIn:179000,cashOut:50682,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-173",occurredAt:"2026-07-21T18:25:00+07:00",type:"HIVE_SALE",description:"HIVE-0067",orderId:"HIVE-0067",accountName:"hsuwz",cashIn:35000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-172",occurredAt:"2026-07-20T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0066",orderId:"HIVE-0066",accountName:"hsuwz",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-171",occurredAt:"2026-07-20T11:34:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-170",occurredAt:"2026-07-20T11:32:00+07:00",type:"OP_COST",description:"OP: New Method",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1690,tokensIn:0,tokensOut:0},{id:"xl-inv-169",occurredAt:"2026-07-20T11:31:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-168",occurredAt:"2026-07-20T10:56:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:90708,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-167",occurredAt:"2026-07-19T10:52:00+07:00",type:"HIVE_SALE",description:"HIVE-0065",orderId:"HIVE-0065",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-166",occurredAt:"2026-07-18T19:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0064",orderId:"HIVE-0064",accountName:"hsuwz",cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-165",occurredAt:"2026-07-17T20:41:00+07:00",type:"COIN_SALE",description:"COIN-0006",orderId:"COIN-0006",accountName:null,cashIn:80100,cashOut:49000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:1020,tokensIn:0,tokensOut:0},{id:"xl-inv-164",occurredAt:"2026-07-16T08:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0063",orderId:"HIVE-0063",accountName:"hsuwz",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-163",occurredAt:"2026-07-15T21:13:00+07:00",type:"COIN_SALE",description:"COIN-0005",orderId:"COIN-0005",accountName:null,cashIn:179000,cashOut:51639,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:3410,minecoinsOut:3410,tokensIn:0,tokensOut:0},{id:"xl-inv-162",occurredAt:"2026-07-14T21:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-161",occurredAt:"2026-07-14T20:00:00+07:00",type:"OP_COST",description:"Summer Pass",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-160",occurredAt:"2026-07-14T18:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0062",orderId:"HIVE-0062",accountName:"hsuwz",cashIn:72000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-159",occurredAt:"2026-07-10T22:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0061",orderId:"HIVE-0061",accountName:"hsuwz",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-158",occurredAt:"2026-07-10T19:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0060",orderId:"HIVE-0060",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-157",occurredAt:"2026-07-10T19:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0059",orderId:"HIVE-0059",accountName:"hsuwz",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-156",occurredAt:"2026-07-08T23:30:00+07:00",type:"HIVE_SALE",description:"HIVE-0058",orderId:"HIVE-0058",accountName:"hsuwz",cashIn:19638,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-155",occurredAt:"2026-07-08T23:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-154",occurredAt:"2026-07-08T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:66},{id:"xl-inv-153",occurredAt:"2026-07-07T10:30:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-152",occurredAt:"2026-07-07T10:12:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-151",occurredAt:"2026-07-07T07:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:277173,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-150",occurredAt:"2026-07-06T02:15:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:25},{id:"xl-inv-149",occurredAt:"2026-07-06T02:14:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:1},{id:"xl-inv-148",occurredAt:"2026-07-05T18:14:00+07:00",type:"HIVE_SALE",description:"HIVE-0057",orderId:"HIVE-0057",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-147",occurredAt:"2026-07-05T09:21:00+07:00",type:"HIVE_SALE",description:"HIVE-0056",orderId:"HIVE-0056",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-146",occurredAt:"2026-07-05T09:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0055",orderId:"HIVE-0055",accountName:"hsuwz",cashIn:22000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-145",occurredAt:"2026-07-04T22:15:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-144",occurredAt:"2026-07-04T22:05:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-143",occurredAt:"2026-07-04T21:23:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:92619,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-142",occurredAt:"2026-07-04T18:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-141",occurredAt:"2026-07-04T17:09:00+07:00",type:"HIVE_SALE",description:"HIVE-0054",orderId:"HIVE-0054",accountName:"hsuwz",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-140",occurredAt:"2026-07-04T15:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0053",orderId:"HIVE-0053",accountName:"hsuwz",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-139",occurredAt:"2026-07-04T11:39:00+07:00",type:"HIVE_SALE",description:"HIVE-0052",orderId:"HIVE-0052",accountName:"zwush",cashIn:13100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-138",occurredAt:"2026-07-04T10:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0051",orderId:"HIVE-0051",accountName:"hsuwz",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-137",occurredAt:"2026-07-04T10:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0050",orderId:"HIVE-0050",accountName:"hsuwz",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-136",occurredAt:"2026-07-04T10:20:00+07:00",type:"HIVE_SALE",description:"HIVE-0049",orderId:"HIVE-0049",accountName:"hsuwz",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-135",occurredAt:"2026-07-04T10:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0048",orderId:"HIVE-0048",accountName:"hsuwz",cashIn:76000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-134",occurredAt:"2026-07-04T10:01:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-133",occurredAt:"2026-07-04T09:56:00+07:00",type:"MINECOIN_BUY",description:"32x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:360,minecoinsIn:9920,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-132",occurredAt:"2026-07-04T08:26:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:133071,fxCurrency:"TRY",fxIn:350,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-131",occurredAt:"2026-07-04T07:30:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:17},{id:"xl-inv-130",occurredAt:"2026-07-04T07:30:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-129",occurredAt:"2026-07-04T07:26:00+07:00",type:"HIVE_SALE",description:"HIVE-0047",orderId:"HIVE-0047",accountName:"zwush",cashIn:71000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-128",occurredAt:"2026-07-04T06:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0046",orderId:"HIVE-0046",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-127",occurredAt:"2026-07-03T21:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0045",orderId:"HIVE-0045",accountName:"zwush",cashIn:39000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-126",occurredAt:"2026-07-03T20:50:00+07:00",type:"HIVE_SALE",description:"HIVE-0044",orderId:"HIVE-0044",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-125",occurredAt:"2026-07-02T11:40:00+07:00",type:"HIVE_SALE",description:"HIVE-0043",orderId:"HIVE-0043",accountName:"zwush",cashIn:66000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-124",occurredAt:"2026-07-01T22:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0042",orderId:"HIVE-0042",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-123",occurredAt:"2026-07-01T11:32:00+07:00",type:"HIVE_SALE",description:"HIVE-0041",orderId:"HIVE-0041",accountName:"zwush",cashIn:42000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-122",occurredAt:"2026-06-28T23:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0040",orderId:"HIVE-0040",accountName:"zwush",cashIn:28000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-121",occurredAt:"2026-06-28T18:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0039",orderId:"HIVE-0039",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-120",occurredAt:"2026-06-28T01:39:00+07:00",type:"BANK_ADJUSTMENT",description:"Interest",orderId:null,accountName:null,cashIn:804,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-119",occurredAt:"2027-06-27T18:33:00+07:00",type:"HIVE_SALE",description:"HIVE-0038",orderId:"HIVE-0038",accountName:"zwush",cashIn:3753,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-118",occurredAt:"2026-06-27T18:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0037",orderId:"HIVE-0037",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-117",occurredAt:"2026-06-27T13:00:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-116",occurredAt:"2026-06-27T12:30:00+07:00",type:"MINECOIN_BUY",description:"17x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:191.25,minecoinsIn:5270,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-115",occurredAt:"2026-06-27T07:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0036",orderId:"HIVE-0036",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-114",occurredAt:"2026-06-26T20:39:00+07:00",type:"OP_COST",description:"OP: Turkey Proxy",orderId:null,accountName:null,cashIn:0,cashOut:65097,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-113",occurredAt:"2026-06-26T20:38:00+07:00",type:"OP_COST",description:"OP: Visa Card Creation",orderId:null,accountName:null,cashIn:0,cashOut:40000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-112",occurredAt:"2026-06-26T11:24:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:null,cashIn:0,cashOut:190202,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-111",occurredAt:"2026-06-26T11:02:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-110",occurredAt:"2026-06-26T11:00:00+07:00",type:"MINECOIN_BUY",description:"1020 Minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:79000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1020,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-109",occurredAt:"2026-06-26T10:07:00+07:00",type:"HIVE_SALE",description:"HIVE-0035",orderId:"HIVE-0035",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-108",occurredAt:"2026-06-26T09:36:00+07:00",type:"HIVE_SALE",description:"HIVE-0034",orderId:"HIVE-0034",accountName:"zwush",cashIn:40000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-107",occurredAt:"2026-06-26T07:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0033",orderId:"HIVE-0033",accountName:"zwush",cashIn:20647,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-106",occurredAt:"2026-06-25T22:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0032",orderId:"HIVE-0032",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-105",occurredAt:"2026-06-23T19:24:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:86310,fxCurrency:"TRY",fxIn:200,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-104",occurredAt:"2026-06-23T12:13:00+07:00",type:"HIVE_SALE",description:"HIVE-0031",orderId:"HIVE-0031",accountName:"zwush",cashIn:10236,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-103",occurredAt:"2026-06-23T11:48:00+07:00",type:"HIVE_SALE",description:"HIVE-0030",orderId:"HIVE-0030",accountName:"zwush",cashIn:74000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-102",occurredAt:"2026-06-23T10:04:00+07:00",type:"HIVE_SALE",description:"HIVE-0029",orderId:"HIVE-0029",accountName:"zwush",cashIn:116000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:23},{id:"xl-inv-101",occurredAt:"2026-06-22T17:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-100",occurredAt:"2026-06-22T12:39:00+07:00",type:"MINECOIN_BUY",description:"18x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:202.5,minecoinsIn:5580,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-099",occurredAt:"2026-06-22T12:25:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:68659,fxCurrency:"TRY",fxIn:175,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-098",occurredAt:"2026-06-21T23:46:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-097",occurredAt:"2026-06-21T19:18:00+07:00",type:"HIVE_SALE",description:"HIVE-0028",orderId:"HIVE-0028",accountName:"zwush",cashIn:37000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-096",occurredAt:"2026-06-20T17:15:00+07:00",type:"HIVE_SALE",description:"HIVE-0027",orderId:"HIVE-0027",accountName:"zwush",cashIn:14237,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:990,tokensIn:0,tokensOut:0},{id:"xl-inv-095",occurredAt:"2026-06-20T17:03:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-094",occurredAt:"2026-06-20T17:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:19811,fxCurrency:"TRY",fxIn:50,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-093",occurredAt:"2026-06-20T16:54:00+07:00",type:"COIN_SALE",description:"COIN-0004",orderId:"COIN-0004",accountName:null,cashIn:50000,cashOut:19617,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-092",occurredAt:"2026-06-20T08:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0026",orderId:"HIVE-0026",accountName:"zwush",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:15},{id:"xl-inv-091",occurredAt:"2026-06-18T05:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0025",orderId:"HIVE-0025",accountName:"zwush",cashIn:10254,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-090",occurredAt:"2026-06-18T04:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-089",occurredAt:"2026-06-18T01:34:00+07:00",type:"HIVE_SALE",description:"HIVE-0024",orderId:"HIVE-0024",accountName:"zwush",cashIn:18799,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-088",occurredAt:"2026-06-17T20:53:00+07:00",type:"HIVE_SALE",description:"HIVE-0023",orderId:"HIVE-0023",accountName:"zwush",cashIn:3418,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-087",occurredAt:"2026-06-17T14:10:00+07:00",type:"TOKEN_CONVERT",description:"150 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:17970,tokensIn:150,tokensOut:0},{id:"xl-inv-086",occurredAt:"2026-06-17T13:39:00+07:00",type:"MINECOIN_BUY",description:"60x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:675,minecoinsIn:18600,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-085",occurredAt:"2026-06-17T12:00:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:265249,fxCurrency:"TRY",fxIn:675,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-084",occurredAt:"2026-06-16T18:00:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:104100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:60},{id:"xl-inv-083",occurredAt:"2026-06-15T13:10:00+07:00",type:"HIVE_SALE",description:"HIVE-0022",orderId:"HIVE-0022",accountName:"zwush",cashIn:20820,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-082",occurredAt:"2026-06-15T08:38:00+07:00",type:"HIVE_SALE",description:"HIVE-0021",orderId:"HIVE-0021",accountName:"zwush",cashIn:47000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-081",occurredAt:"2026-06-14T19:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-080",occurredAt:"2026-06-14T17:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0020",orderId:"HIVE-0020",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-079",occurredAt:"2026-06-13T17:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0019",orderId:"HIVE-0019",accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-078",occurredAt:"2026-06-13T17:22:00+07:00",type:"HIVE_SALE",description:"HIVE-0018",orderId:"HIVE-0018",accountName:"zwush",cashIn:54000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-077",occurredAt:"2026-06-13T17:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0017",orderId:"HIVE-0017",accountName:"zwush",cashIn:56000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:8},{id:"xl-inv-076",occurredAt:"2026-06-13T08:22:00+07:00",type:"TOKEN_CONVERT",description:"105 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:12725,tokensIn:105,tokensOut:0},{id:"xl-inv-075",occurredAt:"2026-06-13T08:20:00+07:00",type:"MINECOIN_BUY",description:"40x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:450,minecoinsIn:12400,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-074",occurredAt:"2026-06-13T06:15:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:177514,fxCurrency:"TRY",fxIn:450,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-073",occurredAt:"2026-06-13T07:04:00+07:00",type:"PRIVE",description:"Prive",orderId:null,accountName:"zwush",cashIn:62741,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:85,minecoinsOut:0,tokensIn:0,tokensOut:37},{id:"xl-inv-072",occurredAt:"2026-06-11T23:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0016",orderId:"HIVE-0016",accountName:"zwush",cashIn:48500,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:7},{id:"xl-inv-071",occurredAt:"2026-06-11T21:44:00+07:00",type:"BANK_ADJUSTMENT",description:"Partner Payout",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-070",occurredAt:"2026-06-10T20:28:00+07:00",type:"HIVE_SALE",description:"HIVE-0015",orderId:"HIVE-0015",accountName:"zwush",cashIn:48200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:6},{id:"xl-inv-069",occurredAt:"2026-06-10T13:21:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-068",occurredAt:"2026-06-10T13:08:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-067",occurredAt:"2026-06-10T13:02:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89544,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-066",occurredAt:"2026-06-10T11:56:00+07:00",type:"HIVE_SALE",description:"HIVE-0014",orderId:"HIVE-0014",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-065",occurredAt:"2026-06-09T21:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-064",occurredAt:"2026-06-09T20:27:00+07:00",type:"HIVE_SALE",description:"HIVE-0013",orderId:"HIVE-0013",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-063",occurredAt:"2026-06-09T09:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0012",orderId:"HIVE-0012",accountName:"zwush",cashIn:161000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-062",occurredAt:"2026-06-08T13:11:00+07:00",type:"BANK_ADJUSTMENT",description:"VPN.lat",orderId:null,accountName:null,cashIn:0,cashOut:16650,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-061",occurredAt:"2026-06-08T12:54:00+07:00",type:"BANK_ADJUSTMENT",description:"new costume",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:310,tokensIn:0,tokensOut:0},{id:"xl-inv-060",occurredAt:"2026-06-08T12:52:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-059",occurredAt:"2026-06-08T12:41:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-058",occurredAt:"2026-06-08T12:36:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90079,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-057",occurredAt:"2026-06-07T17:20:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-056",occurredAt:"2026-06-07T14:53:00+07:00",type:"COIN_SALE",description:"COIN-0003",orderId:"COIN-0003",accountName:null,cashIn:99000,cashOut:30238,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-055",occurredAt:"2026-06-06T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-054",occurredAt:"2026-06-06T12:00:00+07:00",type:"TOKEN_CONVERT",description:"1 gift token",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:160,tokensIn:1,tokensOut:0},{id:"xl-inv-053",occurredAt:"2026-06-06T11:54:00+07:00",type:"HIVE_SALE",description:"HIVE-0011",orderId:"HIVE-0011",accountName:"zwush",cashIn:28700,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-052",occurredAt:"2026-06-05T23:35:00+07:00",type:"HIVE_SALE",description:"HIVE-0010",orderId:"HIVE-0010",accountName:"zwush",cashIn:84200,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-051",occurredAt:"2026-06-05T15:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:14},{id:"xl-inv-050",occurredAt:"2026-06-05T14:13:00+07:00",type:"TOKEN_CONVERT",description:"50 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:5990,tokensIn:50,tokensOut:0},{id:"xl-inv-049",occurredAt:"2026-06-05T14:13:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:225,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-048",occurredAt:"2026-06-05T12:09:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:90480,fxCurrency:"TRY",fxIn:225,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-047",occurredAt:"2026-06-04T23:19:00+07:00",type:"BANK_ADJUSTMENT",description:"BONUS HIVE-0009",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:10},{id:"xl-inv-046",occurredAt:"2026-06-04T23:19:00+07:00",type:"HIVE_SALE",description:"HIVE-0009",orderId:"HIVE-0009",accountName:"hsuwz",cashIn:1e5,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:22},{id:"xl-inv-045",occurredAt:"2026-06-03T14:28:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-044",occurredAt:"2026-06-03T14:00:00+07:00",type:"HIVE_SALE",description:"HIVE-0008",orderId:"HIVE-0008",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-043",occurredAt:"2026-06-03T11:05:00+07:00",type:"HIVE_SALE",description:"HIVE-0007",orderId:"HIVE-0007",accountName:"hsuwz",cashIn:80000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-042",occurredAt:"2026-06-03T11:00:00+07:00",type:"TOKEN_CONVERT",description:"65 gift tokens",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:8075,tokensIn:65,tokensOut:0},{id:"xl-inv-041",occurredAt:"2026-06-03T09:15:00+07:00",type:"MINECOIN_BUY",description:"26x 310 minecoins",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:292.5,minecoinsIn:8060,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-040",occurredAt:"2026-06-03T08:35:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-039",occurredAt:"2026-06-03T08:35:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:119613,fxCurrency:"TRY",fxIn:300,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-038",occurredAt:"2026-06-03T08:35:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"hsuwz",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:2.5,fxOut:0,minecoinsIn:25,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-037",occurredAt:"2026-06-03T01:01:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-036",occurredAt:"2026-06-03T01:01:00+07:00",type:"BANK_ADJUSTMENT",description:"Legacy Store Order",orderId:null,accountName:null,cashIn:39000,cashOut:9966,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-035",occurredAt:"2026-06-02T22:45:00+07:00",type:"HIVE_SALE",description:"HIVE-0006",orderId:"HIVE-0006",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-034",occurredAt:"2026-06-02T14:54:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-033",occurredAt:"2026-06-02T11:38:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:100,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-032",occurredAt:"2026-06-02T11:38:00+07:00",type:"COIN_SALE",description:"COIN-0002",orderId:"COIN-0002",accountName:null,cashIn:89000,cashOut:29881,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1860,minecoinsOut:1860,tokensIn:0,tokensOut:0},{id:"xl-inv-031",occurredAt:"2026-05-30T14:54:00+07:00",type:"GIVEAWAY",description:"Community Event / Promo",orderId:null,accountName:"zwush",cashIn:20000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:18},{id:"xl-inv-030",occurredAt:"2026-05-30T13:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-029",occurredAt:"2026-05-30T09:54:00+07:00",type:"COIN_SALE",description:"COIN-0001",orderId:"COIN-0001",accountName:null,cashIn:61000,cashOut:20000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:1240,minecoinsOut:1240,tokensIn:0,tokensOut:0},{id:"xl-inv-028",occurredAt:"2026-05-29T19:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0005",orderId:"HIVE-0005",accountName:"zwush",cashIn:23000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:4},{id:"xl-inv-027",occurredAt:"2026-05-29T09:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:2},{id:"xl-inv-026",occurredAt:"2026-05-29T08:41:00+07:00",type:"TOKEN_CONVERT",description:"51 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:6150,tokensIn:51,tokensOut:0},{id:"xl-inv-025",occurredAt:"2026-05-29T08:14:00+07:00",type:"MINECOIN_BUY",description:"20x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:125,minecoinsIn:6200,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-024",occurredAt:"2026-05-29T07:34:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:350,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-023",occurredAt:"2026-05-29T07:34:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:89839,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-022",occurredAt:"2026-05-28T23:57:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:13},{id:"xl-inv-021",occurredAt:"2026-05-28T22:31:00+07:00",type:"TOKEN_CONVERT",description:"13 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:1820,tokensIn:13,tokensOut:0},{id:"xl-inv-020",occurredAt:"2026-05-28T13:44:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:9},{id:"xl-inv-019",occurredAt:"2026-05-28T09:57:00+07:00",type:"HIVE_SALE",description:"HIVE-0004",orderId:"HIVE-0004",accountName:"zwush",cashIn:73000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:11},{id:"xl-inv-018",occurredAt:"2026-05-28T09:52:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-017",occurredAt:"2026-05-28T09:50:00+07:00",type:"MINECOIN_BUY",description:"12x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:135,minecoinsIn:3720,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-016",occurredAt:"2026-05-28T09:32:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:250,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-015",occurredAt:"2026-05-28T09:32:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:50214,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-014",occurredAt:"2026-05-28T08:21:00+07:00",type:"PRIVE",description:"Prive (BEP)",orderId:null,accountName:null,cashIn:0,cashOut:35000,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-013",occurredAt:"2026-05-27T23:00:00+07:00",type:"GIVEAWAY",description:"Giveaway/Promosi",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-012",occurredAt:"2026-05-27T11:31:00+07:00",type:"HIVE_SALE",description:"HIVE-0003",orderId:"HIVE-0003",accountName:"zwush",cashIn:15000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:3},{id:"xl-inv-011",occurredAt:"2026-05-27T10:11:00+07:00",type:"HIVE_SALE",description:"HIVE-0002",orderId:"HIVE-0002",accountName:"zwush",cashIn:79000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:12},{id:"xl-inv-010",occurredAt:"2026-05-27T10:00:00+07:00",type:"TOKEN_CONVERT",description:"20 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:2635,tokensIn:20,tokensOut:0},{id:"xl-inv-009",occurredAt:"2026-05-27T09:18:00+07:00",type:"CASHBACK_INTEREST",description:"Cashback ShopeePay",orderId:null,accountName:null,cashIn:50,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-008",occurredAt:"2026-05-27T03:13:00+07:00",type:"MINECOIN_BUY",description:"11x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:123.75,minecoinsIn:3410,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-007",occurredAt:"2026-05-27T03:01:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:49150,fxCurrency:"TRY",fxIn:125,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-006",occurredAt:"2026-05-27T03:00:00+07:00",type:"CAPITAL_INJECTION",description:"Capital Injection",orderId:null,accountName:null,cashIn:25000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-005",occurredAt:"2026-05-26T21:24:00+07:00",type:"HIVE_SALE",description:"HIVE-0001",orderId:"HIVE-0001",accountName:"zwush",cashIn:33000,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:5},{id:"xl-inv-004",occurredAt:"2026-05-26T21:20:00+07:00",type:"TOKEN_CONVERT",description:"Buy 5 gift tokens",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:null,fxIn:0,fxOut:0,minecoinsIn:0,minecoinsOut:745,tokensIn:5,tokensOut:0},{id:"xl-inv-003",occurredAt:"2026-05-26T21:11:00+07:00",type:"MINECOIN_BUY",description:"2x 310 minecoins",orderId:null,accountName:"zwush",cashIn:0,cashOut:0,fxCurrency:"TRY",fxIn:0,fxOut:22.5,minecoinsIn:620,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-002",occurredAt:"2026-05-26T21:04:00+07:00",type:"FX_DEPOSIT",description:"DEPOSIT TRY",orderId:null,accountName:"zwush",cashIn:0,cashOut:9827,fxCurrency:"TRY",fxIn:25,fxOut:0,minecoinsIn:0,minecoinsOut:0,tokensIn:0,tokensOut:0},{id:"xl-inv-001",occurredAt:"2026-05-26T21:00:00+07:00",type:"BANK_ADJUSTMENT",description:"Initial balance",orderId:null,accountName:"zwush",cashIn:1e4,cashOut:0,fxCurrency:"TRY",fxIn:6.25,fxOut:0,minecoinsIn:125,minecoinsOut:0,tokensIn:0,tokensOut:0}]);var Ln=new Set(["HIVE_SALE","REFUND_REVERSAL"]),J2=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],Tn=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC (R$ 49.99)",minecoins:3500,idrCost:0,fxOut:49.99,itemName:"3500 Minecoins"},{id:"mc_brl_320",label:"BRL 320 MC (R$ 5.90)",minecoins:320,idrCost:0,fxOut:5.9,itemName:"320 Minecoins"}],j2=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_costume_1",label:"1 costume tok / 310 MC",tokens:1,minecoinsOut:310,description:"1 costume gift token (310 MC)"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],SI={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},L0=[{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"}],Mn=[{key:"BANK",label:"m-Banking (BANK)",hint:"Store bank card / m-banking saldo"},{key:"QRIS",label:"GoPay Merchant (QRIS)",hint:"Unsettled QRIS sales waiting payout"}];function vI(I={},n={},u=""){let i=[],O=String(u||"").trim();for(let $ of Mn){let f=n[$.key];if(f===""||f===null||f===void 0)continue;let k=Math.round(Number(I?.[$.key])||0),H=Math.max(0,Math.round(Number(f)||0)),z=H-k;if(z===0)continue;i.push({type:"BANK_ADJUSTMENT",description:O?`${O} (${$.label})`:`Balance Sync: ${$.label} -> ${q(H)}`,accountName:null,paymentChannel:$.key,cashIn:z>0?z:0,cashOut:z<0?Math.abs(z):0})}return i}function PI(I,n="QRIS",u="BANK",i=""){let O=Math.round(Number(I)||0);if(O<=0)throw new Error("Transfer amount must be greater than Rp 0");let $=String(n||"QRIS").toUpperCase(),f=String(u||"BANK").toUpperCase();if($===f)throw new Error("Source and destination channels must be different");let k=(z)=>Mn.find((y)=>y.key===z)?.label||z,H=String(i||"").trim()||"Merchant Settlement";return[{type:"BANK_ADJUSTMENT",description:`${H} Out (${k($)} -> ${k(f)})`,accountName:null,paymentChannel:$,cashIn:0,cashOut:O},{type:"BANK_ADJUSTMENT",description:`${H} In (${k($)} -> ${k(f)})`,accountName:null,paymentChannel:f,cashIn:O,cashOut:0}]}var BI=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],dI=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],pI={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function L(I){let n=Math.round(Number(I)||0);return n>0?n:0}function yn(I){let n=Number(I)||0;return n>0?Math.round(n*100)/100:0}function Un(I,n){if(!I)return"-";return`${I>0?"+":"-"}${n(Math.abs(I))}`}function d0(I){if(!I)return"COIN_SALE";if(J2.some((n)=>n.id===I))return I;return SI[String(I).toLowerCase()]||"COIN_SALE"}function Dn(I){let n=d0(I);return n==="FX_DEPOSIT"||n==="PRIVE"||n==="BANK_ADJUST"?"BANK":"QRIS"}function W2(I,n){let u=d0(I);if(u==="OP_COST"||u==="PRIVE"||u==="BANK_ADJUST")return"__NONE__";return n||"__NONE__"}function kn(I=[],n=[],u="filter"){let i=new Map;for(let f of[...I,...n]){let k=String(f?.gamertag||"").trim();if(!k||i.has(k.toLowerCase()))continue;i.set(k.toLowerCase(),{gamertag:k,status:String(f?.status||"ACTIVE").toUpperCase()})}let O=Array.from(i.values()).sort((f,k)=>{let H=f.status==="RETIRED"||f.status==="BANNED"?1:0,z=k.status==="RETIRED"||k.status==="BANNED"?1:0;if(H!==z)return H-z;return f.gamertag.localeCompare(k.gamertag)}),$=u==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let f of O){let k=f.status==="RETIRED"||f.status==="BANNED";$.push({value:f.gamertag,label:u==="filter"?`Account: ${f.gamertag}${k?` (${f.status})`:""}`:`${f.gamertag}${k?` (${f.status})`:""}`})}return $}function X2(I){let n=String(I||"").trim();if(!n)return;let u=n;if(/^\d{4}-\d{2}-\d{2}$/.test(n))u=`${n}T12:00:00+07:00`;else if(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(n))u=n.replace(/\s+/,"T");let i=new Date(u);if(Number.isNaN(i.getTime()))throw new Error("Invalid date/time selected");return i.toISOString()}function gn(I){let n=String(I||"").trim();if(!n||n==="__NONE__"||n==="ALL"||n==="-")return null;return n}function cI(I,n={}){let u=d0(I),i=X2(n.backdate),O=gn(n.accountName),$=n.paymentChannel?String(n.paymentChannel).toUpperCase():null,f=i?{occurredAt:i}:{};switch(u){case"COIN_SALE":{let k=String(n.itemName||"").trim()||"Minecoins",H=String(n.buyer||"").trim()||null,z=String(n.recipient||"").trim()||H,y=L(n.cashIn),E=L(n.cashOut),V=L(n.minecoinsIn),N=L(n.minecoinsOut),A=L(n.capitalCostIdr),Y=String(n.description||"").trim()||`${k}${H?` -> ${H}`:""}`;return{...f,type:"COIN_SALE",description:Y,buyer:H,recipient:z,itemName:k,accountName:O,paymentChannel:$||"QRIS",cashIn:y,cashOut:E,minecoinsIn:V,minecoinsOut:N,...E===0&&A>0?{capitalCostIdr:A}:{}}}case"FX_DEPOSIT":{let k=yn(n.fxIn),H=L(n.cashOut),z=String(n.description||"").trim()||`DEPOSIT BRL (R$ ${k})`;return{...f,type:"FX_DEPOSIT",description:z,accountName:O,paymentChannel:$||"BANK",fxCurrency:"BRL",fxIn:k,cashOut:H}}case"MINECOIN_BUY":{let k=L(n.minecoinsIn),H=yn(n.fxOut),z=L(n.cashOut),y=String(n.description||"").trim()||`Buy ${j(k)} Minecoins`;return{...f,type:"MINECOIN_BUY",description:y,accountName:O,minecoinsIn:k,cashOut:z,fxCurrency:H>0?"BRL":null,fxOut:H}}case"TOKEN_CONVERT":{let k=L(n.tokensIn),H=L(n.minecoinsOut),z=String(n.description||"").trim()||`${k} gift tokens`;return{...f,type:"TOKEN_CONVERT",description:z,accountName:O,tokensIn:k,minecoinsOut:H}}case"GIVEAWAY":{let k=L(n.tokensOut),H=L(n.cashOut),z=L(n.capitalCostIdr),y=String(n.recipient||"").trim()||null,E=String(n.description||"").trim()||"Giveaway / Promo";return{...f,type:"GIVEAWAY",description:E,accountName:O,recipient:y,tokensOut:k,cashOut:H,...z>0?{capitalCostIdr:z}:{}}}case"OP_COST":{let k=L(n.cashOut),H=L(n.minecoinsOut),z=String(n.description||"").trim()||"OP Cost";return{...f,type:"OP_COST",description:z,accountName:O,paymentChannel:$,cashOut:k,minecoinsOut:H}}case"PRIVE":{let k=L(n.cashOut),H=String(n.description||"").trim()||"Prive Withdrawal";return{...f,type:"PRIVE",description:H,accountName:O,paymentChannel:$||"BANK",cashOut:k}}case"BANK_ADJUST":{let k=n.adjustKind||"CASHBACK_INTEREST",H=L(n.amount),z=k==="BANK_OUT",y=k==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":k==="BANK_IN"||k==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",E=y==="CAPITAL_INJECTION"?"Capital Injection":y==="BANK_ADJUSTMENT"?z?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...f,type:y,description:String(n.description||"").trim()||E,accountName:O,paymentChannel:$||"BANK",cashIn:z?0:H,cashOut:z?H:0}}case"TOKEN_WRITE_OFF":{let k=L(n.tokensOut),H=L(n.capitalCostIdr),z=String(n.description||"").trim()||"Token Write-Off";return{...f,type:"TOKEN_WRITE_OFF",description:z,accountName:O,tokensOut:k,...H>0?{capitalCostIdr:H}:{}}}}}function Fn(I,n){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${I.map((u)=>`<button type="button" data-${n}="${h(u.id)}" class="btn btn-sm btn-secondary btn-pill mono">${h(u.label)}</button>`).join("")}
      </div>
    `}function RI(I){let n=d0(I.mode),u=kn(I.accounts||[],I.wallets||[],"picker"),i=I.accountName||u.find((k)=>k.value!=="__NONE__")?.value||"__NONE__",O=I.paymentChannel||Dn(n),$=Number(I.rates?.tokenRateIdr)||u0.tokenRateIdr,f="";if(n==="COIN_SALE")f=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${Fn(Tn,"mc-preset")}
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
              ${x({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="FX_DEPOSIT")f=`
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
              ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${x({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(n==="MINECOIN_BUY")f=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${Fn(Tn,"mc-preset")}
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
            ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
        `;else if(n==="TOKEN_CONVERT")f=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${Fn(j2,"tok-preset")}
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
            ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
        `;else if(n==="GIVEAWAY")f=`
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
            ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${h(j(Math.round($)))} / tok).
          </div>
        `;else if(n==="OP_COST")f=`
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
              ${x({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${x({id:"ql-account",options:u,value:I.accountName||"__NONE__",action:"ql-set-account"})}
            </div>
          </div>
        `;else if(n==="PRIVE")f=`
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
            ${x({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
          </div>
        `;else if(n==="BANK_ADJUST"){let k=I.adjustKind||"CASHBACK_INTEREST";f=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${d({options:BI,value:k,action:"ql-adjust-kind"})}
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
            ${x({id:"ql-channel",options:L0,value:O,action:"ql-set-channel"})}
          </div>
        `}else if(n==="TOKEN_WRITE_OFF")f=`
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
              ${x({id:"ql-account",options:u,value:i,action:"ql-set-account"})}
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
          ${J2.map((k)=>`<button type="button" data-ql-mode="${h(k.id)}" class="btn btn-sm btn-pill ${n===k.id?"btn-primary":"btn-secondary"}">${h(k.label)}</button>`).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${f}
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
    `}function mI(I,n,u){let i=(O,$)=>{let f=I.querySelector(O);if(f)f.value=String($)};if(n==="COIN_SALE")if(i("#ql-item",u.itemName),i("#ql-cash-out",u.idrCost),u.fxOut>0)i("#ql-mc-in",0),i("#ql-mc-out",u.minecoins);else i("#ql-mc-in",u.minecoins),i("#ql-mc-out",u.minecoins),i("#ql-cap-cost","");else if(n==="MINECOIN_BUY")i("#ql-mc-in",u.minecoins),i("#ql-cash-out",u.idrCost),i("#ql-fx-out",u.fxOut),i("#ql-desc",u.fxOut>0?`Buy ${j(u.minecoins)} Minecoins (BRL)`:`Buy ${j(u.minecoins)} Minecoins`)}function bI(I,n){let u=(i,O)=>{let $=I.querySelector(i);if($)$.value=String(O)};u("#ql-tok-in",n.tokens),u("#ql-mc-out",n.minecoinsOut),u("#ql-desc",n.description)}function j0(I,n="COIN_SALE"){let{state:u}=I,i=d0(n),$=kn(u.accounts||[],u.financeSummary?.accountWallets||[],"picker").find((H)=>H.value!=="__NONE__")?.value||"__NONE__",f={mode:i,accounts:u.accounts||[],wallets:u.financeSummary?.accountWallets||[],accountName:W2(i,$),paymentChannel:Dn(i),adjustKind:"CASHBACK_INTEREST",backdate:"",rates:u.ledgerRates||u.financeSummary?.weightedRates||null},k=()=>{let H=RI(f);w(H,(z)=>{let y=l(z,(N,A)=>{if(N==="ql-set-account")f.accountName=A;if(N==="ql-set-channel")f.paymentChannel=A});s(z,"ql-adjust-kind",(N)=>{f.adjustKind=N;let A=z.querySelector("#ql-desc");if(A){let Y={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};A.value=Y[N]||A.value}}),z.querySelector("#ql-set-now")?.addEventListener("click",()=>{let N=U0(new Date().toISOString()),A=z.querySelector("#ql-backdate");if(A)A.value=N;f.backdate=N}),z.querySelectorAll("[data-ql-mode]").forEach((N)=>{N.addEventListener("click",()=>{f.mode=d0(N.getAttribute("data-ql-mode")),f.backdate=z.querySelector("#ql-backdate")?.value||"",f.paymentChannel=Dn(f.mode),f.accountName=W2(f.mode,$),k()})}),z.querySelectorAll("[data-mc-preset]").forEach((N)=>{N.addEventListener("click",()=>{let A=Tn.find((Y)=>Y.id===N.getAttribute("data-mc-preset"));if(!A)return;if(mI(z,f.mode,A),f.mode==="COIN_SALE"&&A.fxOut>0){let Y=Number(f.rates?.minecoinRateIdr)||u0.minecoinRateIdr,W=z.querySelector("#ql-cap-cost");if(W)W.value=String(Math.round(A.minecoins*Y))}X(`Applied ${A.label}`,"info")})}),z.querySelectorAll("[data-tok-preset]").forEach((N)=>{N.addEventListener("click",()=>{let A=j2.find((Y)=>Y.id===N.getAttribute("data-tok-preset"));if(!A)return;bI(z,A),X(`Applied ${A.label}`,"info")})});let E=z.querySelector("#ql-form"),V=z.querySelector("#ql-submit");return E?.addEventListener("submit",async(N)=>{N.preventDefault();let A=(W)=>z.querySelector(W)?.value??"",Y;try{Y=cI(f.mode,{accountName:f.accountName,paymentChannel:f.paymentChannel,adjustKind:f.adjustKind,backdate:A("#ql-backdate"),buyer:A("#ql-buyer"),itemName:A("#ql-item"),description:A("#ql-desc"),recipient:A("#ql-recipient"),cashIn:A("#ql-cash-in"),cashOut:A("#ql-cash-out"),fxIn:A("#ql-fx-in"),fxOut:A("#ql-fx-out"),minecoinsIn:A("#ql-mc-in"),minecoinsOut:A("#ql-mc-out"),tokensIn:A("#ql-tok-in"),tokensOut:A("#ql-tok-out"),capitalCostIdr:A("#ql-cap-cost"),amount:A("#ql-amount")})}catch(W){X(W?.message||"Invalid input","error");return}if(Y.type==="GIVEAWAY"&&Y.tokensOut<=0&&Y.cashOut<=0){X("Enter tokens out or cash out for giveaway","error");return}if(Y.type==="OP_COST"&&Y.cashOut<=0&&Y.minecoinsOut<=0){X("Enter cash out or minecoins out for OP cost","error");return}V.disabled=!0;try{let W=await C("/api/admin/ledger",Y);F();let J=W?.entry?.orderId||W?.entry?.type||"Entry";if(X(`Saved ${J}`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){X(W?.message||"Failed saving ledger entry","error"),V.disabled=!1}}),y})};k()}var sI=[{value:"HIVE_SALE",label:"Hive Sale (Auto)"},{value:"REFUND_REVERSAL",label:"Refund Reversal (Auto)"},{value:"COIN_SALE",label:"Coin Sale"},{value:"FX_DEPOSIT",label:"BRL / FX Deposit"},{value:"MINECOIN_BUY",label:"Buy Minecoins"},{value:"TOKEN_CONVERT",label:"Buy Tokens"},{value:"GIVEAWAY",label:"Giveaway"},{value:"OP_COST",label:"OP Cost"},{value:"PRIVE",label:"Prive Withdrawal"},{value:"CAPITAL_INJECTION",label:"Capital Injection"},{value:"CASHBACK_INTEREST",label:"Cashback / Interest"},{value:"BANK_ADJUSTMENT",label:"Bank Adjustment"},{value:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],lI=[{value:"__NONE__",label:"None / Unassigned"},{value:"QRIS",label:"QRIS (GoPay Merchant)"},{value:"BANK",label:"BANK (m-Banking)"},{value:"DANA",label:"DANA (Historic)"},{value:"GOPAY",label:"GoPay Wallet (Historic)"}],oI=[{value:"__NONE__",label:"None"},{value:"BRL",label:"BRL (R$)"},{value:"TRY",label:"TRY (Historic)"}];function Vn(I){let n=String(I??"").trim();if(!n||n==="__NONE__")return null;return n}function rI(I={}){let n=String(I.description??"").trim();if(!n)throw new Error("Description is required");let u=X2(I.occurredAt),i=String(I.type??"").trim().toUpperCase(),O=String(I.paymentChannel??"").trim().toUpperCase(),$=String(I.fxCurrency??"").trim().toUpperCase();return{...u?{occurredAt:u}:{},...i?{type:i}:{},description:n,orderId:Vn(I.orderId),accountName:gn(I.accountName),paymentChannel:!O||O==="__NONE__"?null:O,cashIn:L(I.cashIn),cashOut:L(I.cashOut),fxCurrency:!$||$==="__NONE__"?null:$,fxIn:yn(I.fxIn),fxOut:yn(I.fxOut),minecoinsIn:L(I.minecoinsIn),minecoinsOut:L(I.minecoinsOut),tokensIn:L(I.tokensIn),tokensOut:L(I.tokensOut),capitalCostIdr:L(I.capitalCostIdr),buyer:Vn(I.buyer),recipient:Vn(I.recipient),itemName:Vn(I.itemName)}}function aI(I={}){let n=kn(I.accounts||[],I.wallets||[],"picker"),u=gn(I.accountName);if(u&&!n.some((H)=>H.value===u))n.push({value:u,label:u});let i=u||"__NONE__",O=I.paymentChannel?String(I.paymentChannel).toUpperCase():"__NONE__",$=I.fxCurrency?String(I.fxCurrency).toUpperCase():"__NONE__",f=I.occurredAtLocal!==void 0?I.occurredAtLocal:U0(I.occurredAt),k=Ln.has(I.type)&&Boolean(I.orderId);return`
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
              ${x({id:"el-type",options:sI,value:I.type||"OP_COST",action:"el-set-type"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${h(f)}" />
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
              ${x({id:"el-fx-currency",options:oI,value:$,action:"el-set-fx-currency"})}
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
              ${x({id:"el-account",options:n,value:i,action:"el-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${x({id:"el-channel",options:lI,value:O,action:"el-set-channel"})}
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
    `}function q2(I,n,u){let i=Ln.has(n.type)&&Boolean(n.orderId);R({title:i?"Delete Auto-Synced Ledger Entry?":"Delete Ledger Entry?",message:i?`Removes "${n.description}" (${M(n.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`:`Removes "${n.description}" (${M(n.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await W0(`/api/admin/ledger/${encodeURIComponent(n.id)}`),X("Ledger entry deleted","info"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}})}function tI(I,n,{onDeletedOrSaved:u}={}){if(!n)return;let{state:i}=I,O={...n,accounts:i.accounts||[],wallets:i.financeSummary?.accountWallets||[],type:n.type||"OP_COST",accountName:n.accountName||"__NONE__",paymentChannel:n.paymentChannel||"__NONE__",fxCurrency:n.fxCurrency||"__NONE__",occurredAtLocal:U0(n.occurredAt)},$=aI(O);w($,(f)=>{let k=l(f,(y,E)=>{if(y==="el-set-type")O.type=E;if(y==="el-set-account")O.accountName=E;if(y==="el-set-channel")O.paymentChannel=E;if(y==="el-set-fx-currency")O.fxCurrency=E});f.querySelector("#el-set-now")?.addEventListener("click",()=>{let y=U0(new Date().toISOString()),E=f.querySelector("#el-occurred-at");if(E)E.value=y;O.occurredAtLocal=y}),f.querySelector("#el-delete")?.addEventListener("click",()=>{F(),q2(I,n,u)});let H=f.querySelector("#el-form"),z=f.querySelector("#el-submit");return H?.addEventListener("submit",async(y)=>{y.preventDefault();let E=(N)=>f.querySelector(N)?.value??"",V;try{V=rI({occurredAt:E("#el-occurred-at"),type:O.type,description:E("#el-desc"),orderId:E("#el-order-id"),accountName:O.accountName,paymentChannel:O.paymentChannel,cashIn:E("#el-cash-in"),cashOut:E("#el-cash-out"),fxCurrency:O.fxCurrency,fxIn:E("#el-fx-in"),fxOut:E("#el-fx-out"),minecoinsIn:E("#el-mc-in"),minecoinsOut:E("#el-mc-out"),tokensIn:E("#el-tok-in"),tokensOut:E("#el-tok-out"),capitalCostIdr:E("#el-cap-cost"),buyer:E("#el-buyer"),recipient:E("#el-recipient"),itemName:E("#el-item")})}catch(N){X(N?.message||"Invalid input","error");return}if(z)z.disabled=!0;try{if(await n0(`/api/admin/ledger/${encodeURIComponent(n.id)}`,V),F(),X("Ledger entry updated","success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0});else if(typeof u==="function")await u()}catch(N){if(X(N?.message||"Failed updating ledger entry","error"),z)z.disabled=!1}}),k})}function eI({tab:I="sync",channels:n={},fromChannel:u="QRIS",toChannel:i="BANK"}={}){let O={BANK:Math.round(Number(n?.BANK)||0),QRIS:Math.round(Number(n?.QRIS)||0)},$=O.BANK+O.QRIS,f=I==="transfer"?`
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${x({id:"bs-from",options:L0,value:u,action:"bs-set-from"})}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${x({id:"bs-to",options:L0,value:i,action:"bs-set-to"})}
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
                            <div style="font-size:12.5px;font-weight:800;">${h(k.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${q(O[k.key])} &middot; ${h(k.hint)}</div>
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
                  <span>Current Total: <strong class="mono">${q($)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${q($)}</strong></span>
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
        ${f}
      </div>
    `}function l0(I,n="sync"){let u=I.state.financeSummary?.channels||{BANK:0,QRIS:0,DANA:0,GOPAY:0},i={tab:n==="transfer"?"transfer":"sync",fromChannel:"QRIS",toChannel:"BANK"},O=()=>{let $=eI({tab:i.tab,channels:u,fromChannel:i.fromChannel,toChannel:i.toChannel});w($,(f)=>{let k=l(f,(E,V)=>{if(E==="bs-set-from")i.fromChannel=V;if(E==="bs-set-to")i.toChannel=V});f.querySelectorAll("[data-bs-tab]").forEach((E)=>{E.addEventListener("click",()=>{i.tab=E.getAttribute("data-bs-tab")||"sync",O()})}),f.querySelector("#bs-open-cashback")?.addEventListener("click",()=>{F(),j0(I,"BANK_ADJUST")});let H=()=>{let E=0;f.querySelectorAll("[data-bs-channel]").forEach((N)=>{E+=Math.max(0,Math.round(Number(N.value)||0))});let V=f.querySelector("#bs-new-total");if(V)V.textContent=q(E)};return f.querySelectorAll("[data-bs-channel]").forEach((E)=>{E.addEventListener("input",H)}),f.querySelector("#bs-sync-form")?.addEventListener("submit",async(E)=>{E.preventDefault();let V={};f.querySelectorAll("[data-bs-channel]").forEach((W)=>{V[W.getAttribute("data-bs-channel")]=W.value});let N=f.querySelector("#bs-sync-note")?.value||"",A=vI(u,V,N);if(A.length===0){X("All balances already match","info"),F();return}let Y=f.querySelector("#bs-sync-submit");if(Y)Y.disabled=!0;try{for(let W of A)await C("/api/admin/ledger",W);if(F(),X(`Synced ${A.length} channel balance(s)`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){if(X(W?.message||"Failed syncing balances","error"),Y)Y.disabled=!1}}),f.querySelector("#bs-transfer-form")?.addEventListener("submit",async(E)=>{E.preventDefault();let V=f.querySelector("#bs-transfer-amount")?.value,N=f.querySelector("#bs-transfer-note")?.value||"",A;try{A=PI(V,i.fromChannel,i.toChannel,N)}catch(W){X(W?.message||"Invalid transfer input","error");return}let Y=f.querySelector("#bs-transfer-submit");if(Y)Y.disabled=!0;try{for(let W of A)await C("/api/admin/ledger",W);if(F(),X(`Recorded ${q(Number(V))} transfer`,"success"),typeof I.refreshDashboardData==="function")await I.refreshDashboardData({quiet:!0})}catch(W){if(X(W?.message||"Failed recording transfer","error"),Y)Y.disabled=!1}}),k})};O()}async function M0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(u.ledgerAccountFilter&&u.ledgerAccountFilter!=="ALL")i.set("account",u.ledgerAccountFilter);if(u.ledgerTypeFilter&&u.ledgerTypeFilter!=="ALL")i.set("type",u.ledgerTypeFilter);if(i.set("showTryHistory",u.ledgerShowTryHistory?"true":"false"),u.ledgerSearch&&u.ledgerSearch.trim())i.set("search",u.ledgerSearch.trim());i.set("page",String(u.ledgerPage||1)),i.set("limit","10");let O=await D(`/api/admin/ledger?${i.toString()}`,n);if(u.ledgerEntries=Array.isArray(O.entries)?O.entries:[],u.ledgerPagination=O.pagination||{page:1,limit:10,total:0,totalPages:1},O.rates)u.ledgerRates=O.rates;return O}function n1(I,{readOnly:n=!1}={}){if(!I||I.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return I.map((u)=>{let i=(Number(u.cashIn)||0)-(Number(u.cashOut)||0),O=Math.round(((Number(u.fxIn)||0)-(Number(u.fxOut)||0))*100)/100,$=(Number(u.minecoinsIn)||0)-(Number(u.minecoinsOut)||0),f=(Number(u.tokensIn)||0)-(Number(u.tokensOut)||0),k=u.fxCurrency==="TRY"&&O!==0,H=u.fxCurrency==="BRL"&&O!==0,z=pI[u.type]||{label:u.type,cls:"badge-muted"},y=!n&&Ln.has(u.type)&&Boolean(u.orderId);return`
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${z.cls}">${h(z.label)}</span>
                    ${y?'<span class="badge badge-muted">Auto</span>':""}
                    ${u.orderId?`<strong class="mono" style="font-size:12px;">${h(u.orderId)}</strong>`:""}
                    ${k?'<span class="badge badge-muted">TRY &middot; Hist</span>':""}
                    ${H?'<span class="badge badge-success">BRL</span>':""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${h(u.description)}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${h(M(u.occurredAt))}
                    ${u.recipient?` &middot; &rarr; ${h(u.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${i>0?"var(--success)":i<0?"var(--danger)":"var(--text-muted)"};">
                  ${h(Un(i,q))}
                </td>
                <td class="num-right mono" style="color:${H?"var(--success)":"var(--text-muted)"};">
                  ${O===0?"-":`${O>0?"+":"-"}${h(j(Math.abs(O)))} ${h(u.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${$>0?"var(--accent-text)":$<0?"var(--warning)":"var(--text-muted)"};">
                  ${h(Un($,j))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${f>0?"var(--success)":f<0?"var(--danger)":"var(--text-muted)"};">
                  ${h(Un(f,j))}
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
            `}).join("")}function _2(I,n){let u=(n.ledgerSearch||"").trim().toLowerCase(),i=n.ledgerTypeFilter||"ALL",O=i==="ALL"?null:new Set(i.split(",")),$=I.filter((E)=>{if(O&&!O.has(E.type))return!1;if(u){if(![E.description,E.orderId,E.accountName,E.recipient,E.type].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0}),f=10,k=$.length,H=Math.max(1,Math.ceil(k/10)),z=Math.min(H,Math.max(1,Number(n.ledgerPage)||1)),y=(z-1)*10;return{entries:$.slice(y,y+10),pagination:{page:z,limit:10,total:k,totalPages:H}}}function K2(I){let{state:n}=I,u=kn(n.accounts||[],n.financeSummary?.accountWallets||[],"filter"),i=n.ledgerRates||n.financeSummary?.weightedRates,O=n.ledgerEntries||[],$=B0(O,i),f=D0(n.financeSummary,n.accounts,O),k=n.ledgerMethodTab||"BRAZIL",H=A2(n.orders||[]),z=[{value:"BRAZIL",label:`Brazil Method (Live · ${j(n.ledgerPagination?.total??O.length)})`},{value:"WINDOWS",label:`Windows Bundle (${j(H.length)})`},{value:"TURKEY",label:`Turkey Method Excel (${j(xn.length)})`}],y=O,E=n.ledgerPagination||{page:1,limit:10,total:0,totalPages:1},V=k==="WINDOWS"||k==="TURKEY";if(k==="WINDOWS"){let N=_2(H,n);y=N.entries,E=N.pagination}else if(k==="TURKEY"){let N=_2(xn,n);y=N.entries,E=N.pagination}return`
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
              ${Q.refresh}<span>${n.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${Q.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${j(f.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${q(f.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">R$ ${h(Number(f.totalBrl).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${q(f.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${j(f.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${q(f.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${j(f.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${q(f.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${j(f.totalCostumeTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${q(f.costumeTokensIdr)} &middot; 310 MC/tok</div>
            </div>
          </div>
        </div>

        ${$?`<div class="grid-4">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest BRL</span>
                       <strong class="mono" style="color:var(--success);">${q($.brlRateIdr)}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest MC</span>
                       <strong class="mono">Rp ${h(Number($.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Gift Token</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${h(Number($.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Costume (310 MC)</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${h(Number($.costumeTokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))}</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-method">
            ${d({options:z,value:k,action:"ledger-method-tab"})}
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
                         ${P({id:"switch-try-history",checked:Boolean(n.ledgerShowTryHistory),label:"Show TRY History"})}
                       </div>
                     </div>`}

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-type">
              ${d({options:dI,value:n.ledgerTypeFilter||"ALL",action:"ledger-type"})}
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
                ${n1(y,{readOnly:V})}
              </tbody>
            </table>
          </div>

          ${B({page:E.page,totalPages:E.totalPages,total:E.total,pageSize:E.limit||10,action:"ledger-page",label:"entries",prevId:"btn-ledger-prev",nextId:"btn-ledger-next"})}
          </div>
        </div>
      </div>
    `}function Z2(I,n){let u=I.querySelector("#ledger-view-root");if(!u)return()=>{};let i=null,O=async()=>{let k=typeof document!=="undefined"?document.activeElement:null,H=k?.id==="ledger-search-input",z=H?k.selectionStart:null,y=H?k.selectionEnd:null;n.state.ledgerLoading=!0;try{await M0(n)}catch(E){X(E?.message||"Failed loading ledger","error")}finally{if(n.state.ledgerLoading=!1,n.render(),H){let E=I.querySelector("#ledger-search-input");if(E){if(E.focus(),z!==null&&y!==null)E.setSelectionRange(z,y)}}}},$=l(u,(k,H)=>{if(k==="set-ledger-account")n.state.ledgerAccountFilter=H,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),O()});return u.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{j0(n,"COIN_SALE")}),u.querySelector("#btn-sync-bank-ledger")?.addEventListener("click",()=>{l0(n,"sync")}),u.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click",()=>{R({title:"Log Dec 12 Brazil Batch (zwushstore)?",message:"Posts 5 verified Dec 12 entries to your ledger: 130 BRL (Rp 330.893), 2x 3,500 MC (R$ 49.99 each), 1x 320 MC (R$ 5.90), and 50 Gift Tokens (5,990 MC). Leaves R$ 24.12 & 1,330 MC remaining on zwushstore.",confirmLabel:"Post 5 Entries",confirmTone:"btn-primary",onConfirm:async()=>{for(let k of N2)await C("/api/admin/ledger",k);if(X("Logged Dec 12 Brazil batch (5 entries)","success"),typeof n.refreshDashboardData==="function")await n.refreshDashboardData({quiet:!0});else await O()}})}),u.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{O()}),u.querySelector("#switch-try-history")?.addEventListener("click",()=>{n.state.ledgerShowTryHistory=!n.state.ledgerShowTryHistory,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),O()}),s(u,"ledger-method-tab",(k)=>{n.state.ledgerMethodTab=k||"BRAZIL",n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),n.render()}),s(u,"ledger-type",(k)=>{if(n.state.ledgerTypeFilter=k,n.state.ledgerPage=1,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelector("#ledger-search-input")?.addEventListener("input",(k)=>{if(n.state.ledgerSearch=k.target.value,n.state.ledgerPage=1,(n.state.ledgerMethodTab||"BRAZIL")!=="BRAZIL"){let H=k.target.selectionStart,z=k.target.selectionEnd;n.render();let y=I.querySelector("#ledger-search-input");if(y){if(y.focus(),H!==null&&z!==null)y.setSelectionRange(H,z)}return}clearTimeout(i),i=setTimeout(()=>{O()},280)}),E0(u,"ledger-page",(k)=>{if(k===(n.state.ledgerPage||1))return;if(n.state.ledgerPage=k,n.markPanelChange?.("ledger-list"),(n.state.ledgerMethodTab||"BRAZIL")==="BRAZIL")O();else n.render()}),u.querySelectorAll("[data-ledger-edit]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-ledger-edit"),z=(n.state.ledgerEntries||[]).find((y)=>y.id===H);if(!z)return;tI(n,z,{onDeletedOrSaved:O})})}),u.querySelectorAll("[data-ledger-del]").forEach((k)=>{k.addEventListener("click",()=>{let H=k.getAttribute("data-ledger-del"),z=(n.state.ledgerEntries||[]).find((y)=>y.id===H);if(!z)return;q2(n,z,O)})}),()=>{clearTimeout(i),$()}}var r0=u0;function f0(I){return Number(I||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function wn(I,n,u,i){let O=Math.max(1,Math.min(500,Math.round(Number(I)||5))),$=Math.max(1000,Math.round(Number(u)||zn.baseTokenPriceIdr)),f=i===""||i===null||i===void 0?zn.discountPercent:Number(i),k=Number.isFinite(f)?Math.max(0,Math.min(90,Math.round(f*10)/10)):zn.discountPercent,H=Math.round($*(1-k/100)),z=Number(n)||r0.tokenRateIdr,y=O*$,E=O*H,V=Math.round(E*0.9),N=Math.round(O*z),A=E-N,Y=E>0?Math.round(A/E*100):0;return{cleanQty:O,cleanBasePrice:$,cleanDiscount:k,unitSellPrice:H,effectiveRate:z,baseTotal:y,finalPrice:E,specialPrice:V,capitalCost:N,estProfit:A,estMargin:Y}}function C2(I){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${q(I.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${q(I.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${I.cleanDiscount}%)</span><strong>${q(I.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${q(I.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${h(f0(I.effectiveRate))}/tok)</span><span>${q(I.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${I.estProfit>=0?"var(--success)":"var(--danger)"};">${q(I.estProfit)} (${I.estMargin}%)</strong></div>
    `}function Q2(I,n){let u=(I||[]).find((f)=>f.month===n)||(I||[])[0]||{month:"No Data",netProfit:0},i=Number(u.netProfit)||0,O=i>0?Math.round(i*0.7):0,$=i-O;return{month:u.month,net:i,prive70:O,retained30:$}}function x2(I){return`
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:3px;">${q(I.prive70)}</div>
      </div>
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--info);margin-top:3px;">${q(I.retained30)}</div>
      </div>
    `}function N0(I){return Y2(I?.financeSummary||null,I?.orders||[],I?.financeRange||"all",{brazilEraOnly:Boolean(I?.brazilEraOnly),ledgerEntries:I?.ledgerEntries||[]})}var U2=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],I1=[{key:"pnl",label:"P&L, Ratios & Matrix"},{key:"wallets",label:"Wallets & Stock"},{key:"ledger",label:"Cash Ledger"},{key:"calc",label:"Calculators"}],u1=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],i1=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function O1(I="all"){return{range:I,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function G2(I){if(I>=1e6)return`${(I/1e6).toFixed(1)}M`;if(I>=1000)return`${Math.round(I/1000)}k`;return String(Math.round(I))}function f1(I,n){if(!I||I.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(n!==null&&n!==void 0&&I[n])return{...I[n],idx:n};let u=0;for(let i=1;i<I.length;i++)if((I[i].revenue||0)>=(I[u].revenue||0))u=i;return{...I[u],idx:u}}function F2(I){let n=Number(I.revenue)||0,u=Number(I.netProfit)||0,i=n>0?Math.round(u/n*100):0;return`
      <span><strong>${h(I.label)}</strong> &middot; ${j(I.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${q(n)}</strong> &middot;
        <span style="color:${u>=0?"var(--success)":"var(--danger)"};">Net <strong>${q(u)}</strong> (${i}%)</span>
      </span>
    `}function $1(I,n){let u=Array.isArray(I)&&I.length>0?I:[{label:"-",revenue:0,netProfit:0,sales:0}],i=Math.max(1e5,...u.map((A)=>Math.max(0,Number(A.revenue)||0))),O=u.length>14?30:48,$=Math.max(520,62+u.length*O),f=198,k=48,H=30,z=152,y=($-48-12)/u.length,E=Math.max(6,Math.min(15,Math.floor(y*0.34))),V=Math.max(24,Math.floor(y*0.92)),N=f1(u,n);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${$} 198" style="width:100%;min-width:${Math.min($,500)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${$-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${$-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${$-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${h(G2(i))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${h(G2(i/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${u.map((A,Y)=>{let W=48+y*Y+y/2,J=Math.max(0,Number(A.revenue)||0),K=Number(A.netProfit)||0,Z=J>0?Math.max(6,Math.round(J/i*152)):3,G=K>0?Math.max(6,Math.round(K/i*152)):3,U=N.idx===Y&&n!==null&&n!==void 0,V0=K<0?"var(--danger)":"var(--accent)";return`
                      <g data-chart-idx="${Y}" style="cursor:pointer;">
                        <rect data-chart-bg="${Y}" x="${W-V/2}" y="10" width="${V}" height="162" rx="8" fill="${U?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${W-E-1.5}" y="${166-Z}" width="${E}" height="${Z}" rx="4" fill="var(--border-strong)" opacity="${J>0?0.95:0.25}"/>
                        <rect x="${W+1.5}" y="${166-G}" width="${E}" height="${G}" rx="4" fill="${V0}" opacity="${K!==0?0.95:0.25}"/>
                        <text x="${W}" y="190" text-anchor="middle" fill="${U?"var(--accent-text)":"var(--text-muted)"}" font-size="${u.length>20?"9.5":"11"}" font-weight="700">${h(A.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${F2(N)}
        </div>
      </div>
    `}async function p0(I,n={}){let{state:u}=I,i=u.financeRange||"all",O=await D(`/api/admin/finance/summary?range=${encodeURIComponent(i)}`,n);if(O.summary){u.financeSummary=O.summary,u.ledgerRates=O.summary.weightedRates||u.ledgerRates;let $=O.summary.monthlyMatrix||[];if($.length>0&&(!u.priveMonth||!$.some((f)=>f.month===u.priveMonth)))u.priveMonth=$[0].month}return O}async function o0(I,n={}){let{state:u}=I,i=new URLSearchParams;if(i.set("range",u.financeRange||"all"),i.set("category",u.txCategoryFilter||"ALL"),i.set("method",u.txMethodFilter||"ALL"),u.txSearch&&u.txSearch.trim())i.set("search",u.txSearch.trim());i.set("page",String(u.txPage||1)),i.set("limit","10");let O=await D(`/api/admin/finance/transactions?${i.toString()}`,n);return u.txItems=Array.isArray(O.items)?O.items:[],u.txPagination=O.pagination||{page:1,limit:10,total:0,totalPages:1},O}function T2(I){let{state:n}=I,u=n.financeRange||"all",i=Boolean(n.brazilEraOnly),O=N0(n),$=O?.performance||O1(u),f=O?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Revenue vs Net Profit</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${i?"btn-primary":"btn-secondary"}" style="min-height:26px;padding:2px 10px;font-size:11px;">
                ${i?"Brazil Era Only · Show All":"All Methods · Filter Brazil"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${h($.label)} &middot; Grouped comparison</div>
          </div>
          <div class="recessed no-scrollbar" data-scroll-preserve="sales-perf-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${U2.map((k)=>{let H=u===k.key;return`<button type="button" data-set-range="${k.key}" aria-pressed="${H?"true":"false"}" class="btn btn-sm btn-pill ${H?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${k.label}</button>`}).join("")}
          </div>
        </div>

        ${$1(f,n.activeChartIdx)}
      </div>
    `}function Sn(I,n,u){I.querySelector("[data-toggle-brazil-era]")?.addEventListener("click",()=>{n.state.brazilEraOnly=!n.state.brazilEraOnly,n.state.activeChartIdx=null,n.render()}),I.querySelectorAll("[data-set-range]").forEach((O)=>{O.addEventListener("click",async()=>{let $=O.getAttribute("data-set-range");if(!$||$===n.state.financeRange)return;n.state.financeRange=$,n.state.activeChartIdx=null,n.state.txPage=1,n.state.financeLoading=!0;try{let f=[p0(n)];if(typeof u==="function")f.push(u());await Promise.all(f)}catch(f){X(f?.message||"Failed loading range data","error")}finally{n.state.financeLoading=!1,n.render()}})});let i=(O)=>{let $=N0(n.state)?.chartBuckets||[];if(!$[O])return;n.state.activeChartIdx=O;let f=I.querySelector("#chart-readout-bar");if(f)f.innerHTML=F2({...$[O],idx:O});I.querySelectorAll("[data-chart-bg]").forEach((k)=>{let H=Number(k.getAttribute("data-chart-bg"));k.setAttribute("fill",H===O?"var(--accent-soft)":"transparent")})};I.querySelectorAll("[data-chart-idx]").forEach((O)=>{let $=Number(O.getAttribute("data-chart-idx"));O.addEventListener("click",()=>i($)),O.addEventListener("mouseenter",()=>i($))})}function h1(I,n){let u=n?.channels||{QRIS:0,BANK:0},i=Number(u.BANK)||0,O=Number(u.QRIS)||0,$=Number(n?.bankBalance)||0,f=$>0?Math.round(i/$*100):0,k=$>0?Math.round(O/$*100):0,H=Number(n?.assetValuation?.totalIdr)||0,z=D0(n,I.accounts,I.ledgerEntries),y=Boolean(n)&&Math.round($)===0;return`
      <div class="grid-3">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">m-Banking (Primary)</span>
            <span class="badge badge-muted mono">BANK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${q(i)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${f}% of liquid cash</span>
            <span class="mono" style="color:var(--success);">Cashback +${q(n?.cashbackInterest||0)}</span>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">GoPay Merchant</span>
            <span class="badge badge-accent mono">QRIS · Auto 07:05 WIB</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${q(O)}</div>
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
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;color:var(--warning);">${q(H||z.totalValueIdr)}</div>
          <div class="mono truncate" style="font-size:12px;color:var(--text-muted);">
            ${j(z.totalTokens)} tok${z.totalCostumeTokens>0?` + ${j(z.totalCostumeTokens)} cos`:""} &middot; ${j(z.totalMinecoins)} MC &middot; R$ ${h(f0(z.totalBrl))}
          </div>
        </div>
      </div>

      ${y?`<div class="surface" style="padding:12px 16px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                   <span style="color:var(--text-secondary);">
                     <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced yet.
                   </span>
                   <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                 </div>`:""}
    `}function z1(I){let n=I?.eraBreakdown?.eras||[{...o.ERA1,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...o.ERA2,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0},{...o.ERA3,salesCount:0,tokensSold:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0}],u=[n[2],n[1],n[0]].filter(Boolean),i=I?.eraBreakdown?.allTime;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL &middot; QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${Boolean(i?.salesCount>0)&&i?`<span class="badge badge-success mono">All Time: ${j(i.salesCount)} orders &middot; ${q(i.grossRevenue)} &middot; ${i.marginPercent}% margin</span>`:'<span class="badge badge-muted">Synced when HIVE orders load</span>'}
        </div>
        <div class="grid-3">
          ${u.map(($)=>`
                    <div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:6px;${$.archived?"opacity:0.84;":"border:1px solid var(--accent-border);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${$.badgeCls}">${h($.shortLabel)}</span>
                        <span class="badge ${$.archived?"badge-muted":"badge-success"}" style="font-size:10.5px;">${$.archived?"HISTORIC":"CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${h($.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${h($.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${j($.salesCount)} &middot; ${j($.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${q($.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${q($.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${$.grossProfit>=0?"var(--success)":"var(--danger)"};">${q($.grossProfit)} (${$.marginPercent}%)</strong>
                      </div>
                    </div>
                  `).join("")}
        </div>
        <div class="recessed" style="padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${J0.rowsCount} rows &middot; ${J0.startDate} to ${J0.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${q(J0.closingCashIdr)}</strong> &middot;
            Prive ${q(J0.priveIdr)} &middot;
            OP ${q(J0.opCostIdr)} &middot;
            Cashback ${q(J0.cashbackIdr)}
          </span>
        </div>
      </div>
    `}function V1(I){let n=I?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},u=Number(I?.capitalInjected)||0;return`
      <div class="surface" style="padding:18px;">
        <h3 style="margin:0 0 12px;font-size:15px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:u>0?`${n.roi}%`:"INFINITE",sub:u>0?`On ${q(u)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:u>0?`${n.capitalMultiplier}x`:"INFINITE",sub:u>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${n.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--info)"},{label:"Avg Order Value",val:q(n.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${n.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${n.netMargin}%`,sub:"After OP & promo",color:n.netMargin>=0?"var(--success)":"var(--danger)"}].map((O)=>`
                    <div class="recessed" style="padding:12px 14px;">
                      <div style="font-size:12px;color:var(--text-muted);">${h(O.label)}</div>
                      <div class="mono" style="font-size:16px;font-weight:900;color:${O.color};margin-top:3px;">${h(O.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${h(O.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function y1(I){let n=(I?.categories||[]).filter((i)=>i.code==="HIVE"||i.code==="COIN");return`
      <div class="grid-2">
        ${(n.length>0?n:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((i)=>`
                  <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${i.code==="HIVE"?"badge-accent":"badge-info"}">${h(i.code)}</span>
                        <strong style="font-size:14.5px;">${h(i.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${j(i.salesCount)} sales &middot; ${i.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:22px;font-weight:900;">${q(i.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:8px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${q(i.capitalCost)}</span>
                      <strong style="color:var(--success);">+${q(i.grossProfit)} (${i.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function k1(I){let n=I?.monthlyMatrix||[];return`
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
                                    <td style="font-family:var(--font-sans);font-weight:700;">${h(u.month)} (${j(u.sales)})</td>
                                    <td class="num-right">${q(u.grossRevenue)}</td>
                                    <td class="num-right" style="color:var(--danger);">${q(u.opCost)}</td>
                                    <td class="num-right" style="color:${u.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${q(u.netProfit)}</td>
                                    <td class="num-right"><strong>${u.marginPercent}%</strong></td>
                                  </tr>
                                `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function H1(I,n){let u=n?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]},i=p(u.items||[],I.opExpPage||1,10);return I.opExpPage=i.page,`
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
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--danger);margin-top:2px;">${q(u.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${j(u.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${q(u.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:15px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${j(u.tokenWriteOffTokens)} tok (${u.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${q(n?.totalWithdrawn||0)}</span>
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
                                    <strong class="truncate">${h(O.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${h(M(O.occurredAt))}
                                    ${O.accountName?` &middot; ${h(O.accountName)}`:""}
                                    ${O.recipient?` &middot; &rarr; ${h(O.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${q(O.costIdr)}</strong>
                                  ${O.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${j(O.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                     </div>
                     ${B({page:i.page,totalPages:i.totalPages,total:i.total,pageSize:10,action:"op-exp-page",label:"expenses",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function E1(I,n){let u=I.txItems||[],i=I.txPagination||{page:1,limit:25,total:0,totalPages:1},O=n?.weightedRates,$=O&&!i0(O)?Number(O.tokenRateIdr)||null:null;return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${d({options:u1,value:I.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${x({id:"tx-method",options:i1,value:I.txMethodFilter||"ALL",action:"set-tx-method"})}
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
              ${u.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':u.map((f)=>{let H=f.category==="HIVE"?_0({id:f.orderId,createdAt:f.occurredAt,tokenCost:f.tokenCost,totalNominal:f.grossRevenue},$):null,z=H?H.cogsIdr:f.capitalCostIdr,y=H?H.profitIdr:f.profitIdr;return`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${h(f.orderId)}</strong>
                                        <span class="badge ${f.category==="HIVE"?"badge-accent":"badge-success"}">${h(f.category)}</span>
                                        ${H?`<span class="badge ${H.era.badgeCls}">${h(H.era.shortLabel)}</span>`:""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${h(M(f.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${h(f.buyer)}</strong>
                                      ${f.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${h(f.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${h(f.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${f.accountName?h(f.accountName):"-"}
                                        ${f.tokenCost>0?` &middot; ${j(f.tokenCost)} tok`:""}
                                        ${f.minecoinsOut>0?` &middot; ${j(f.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${h(f.paymentChannel)}</td>
                                    <td class="num-right mono">${q(f.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${q(z)}</td>
                                    <td class="num-right mono" style="color:${y>=0?"var(--success)":"var(--danger)"};font-weight:800;">${q(y)}</td>
                                  </tr>
                                `}).join("")}
            </tbody>
          </table>
        </div>

        ${B({page:i.page,totalPages:i.totalPages,total:i.total,pageSize:i.limit||10,action:"tx-page",label:"transactions",prevId:"btn-tx-prev",nextId:"btn-tx-next"})}
        </div>
      </div>
    `}function N1(I,n){let u=n?.accountWallets||(I.accounts||[]).filter((y)=>y.status!=="RETIRED"&&y.status!=="BANNED").map((y)=>({id:y.id,gamertag:y.gamertag,status:y.status,brl:0,tryHist:0,minecoins:0,tokens:y.tokenBalance||0,costumeTokens:y.costumeTokens||0})),i=n?.weightedRates||r0,O=D0(n,I.accounts,I.ledgerEntries),$=Number(i.costumeTokenRateIdr)||Number(O.rates?.costumeTokenRateIdr)||Math.round(310*(Number(i.minecoinRateIdr)||r0.minecoinRateIdr)*100)/100,f=n?.assetValuation||{minecoinsCount:O.totalMinecoins,minecoinsIdr:O.minecoinsIdr,tokensCount:O.totalTokens,tokensIdr:O.tokensIdr,costumeTokensCount:O.totalCostumeTokens,costumeTokensIdr:O.costumeTokensIdr,brlCount:O.totalBrl,brlIdr:O.brlIdr,totalIdr:O.totalValueIdr},k=Number.isFinite(Number(f.costumeTokensCount))?Number(f.costumeTokensCount):O.totalCostumeTokens,H=Number.isFinite(Number(f.costumeTokensIdr))?Number(f.costumeTokensIdr):Math.round(k*$),z=Number(f.minecoinsIdr||0)+Number(f.tokensIdr||0)+H+Number(f.brlIdr||0);return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <h3 style="margin:0;font-size:15.5px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
              <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${j(O.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
            </div>
            <span class="badge badge-accent mono">Total Stock: ${q(O.totalValueIdr)}</span>
          </div>
          <div class="grid-4">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${h(f0(O.totalBrl))}</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${q(O.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--warning);margin-top:2px;">${j(O.totalMinecoins)} MC</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${q(O.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${j(O.totalTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${q(O.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${j(O.totalCostumeTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${q(O.costumeTokensIdr)} &middot; 310 MC/tok</div>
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
                                      ${t(y.status)}
                                    </div>
                                    <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                      TRY Hist: ${j(y.tryHist)}
                                    </span>
                                  </div>
                                  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${h(f0(y.brl))}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${j(y.minecoins)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${j(y.tokens)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${j(y.costumeTokens)}</div>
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
                <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${j(f.minecoinsCount)} &times; Rp ${h(f0(i.minecoinRateIdr))})</span></span>
                <strong class="mono">${q(f.minecoinsIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${j(f.tokensCount)} &times; Rp ${h(f0(i.tokenRateIdr))})</span></span>
                <strong class="mono" style="color:var(--accent-text);">${q(f.tokensIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Costume Gift Tokens <span class="mono" style="color:var(--text-muted);">(${j(k)} &times; Rp ${h(f0($))} &middot; 310 MC)</span></span>
                <strong class="mono" style="color:var(--accent-text);">${q(H)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${h(f0(f.brlCount))} &times; Rp ${h(f0(i.brlRateIdr))})</span></span>
                <strong class="mono" style="color:var(--success);">${q(f.brlIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;color:var(--text-muted);">
                <span>TRY Rate (Archived History)</span>
                <strong class="mono">${i.tryRateIdr!==null&&i.tryRateIdr!==void 0?`Rp ${h(f0(i.tryRateIdr))}`:"Archived"}</strong>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
              <span style="font-weight:700;">Total Live Asset Value</span>
              <strong class="mono" style="font-size:17px;color:var(--warning);">${q(z)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function A1(I,n){let u=n?.monthlyMatrix||[],i=n?.weightedRates?.tokenRateIdr||r0.tokenRateIdr,O=wn(I.calcTokenQty,i,I.calcBaseTokenPrice,I.calcDiscountPercent),$=Q2(u,I.priveMonth),f=u.length>0?u.map((k)=>({value:k.month,label:`${k.month} · Net ${q(k.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
      <div class="grid-2">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Price Calculator</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${q(O.unitSellPrice)} / tok (-${O.cleanDiscount}%)</span>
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
            ${C2(O)}
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Safe owner draw vs retained operating capital by month</div>
          </div>
          ${x({id:"prive-month",options:f,value:$.month,action:"set-prive-month"})}
          <div id="prive-calc-results" class="grid-2" style="gap:10px;">
            ${x2($)}
          </div>
          <div class="recessed" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
            <span style="color:var(--text-muted);">Total Prive Drawn (All Time)</span>
            <strong class="mono" style="color:var(--warning);">${q(n?.totalWithdrawn||0)}</strong>
          </div>
        </div>
      </div>
    `}function D2(I){let{state:n}=I,u=N0(n),i=n.financeSubTab||"pnl",O=n.financeRange||"all";return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Treasury Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Finance &amp; Treasury</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">
              Bank / Cash Balance <strong class="mono" style="color:var(--text-primary);">${q(u?.bankBalance||0)}</strong> &middot;
              Business Net Worth <strong class="mono" style="color:var(--success);">${q(u?.netWorth||0)}</strong> &middot;
              Capital Injected <strong class="mono">${q(u?.capitalInjected||0)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Reconcile Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay</button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-secondary btn-pill">${Q.plus}<span>Quick Log</span></button>
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${Q.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
          </div>
        </div>

        <!-- Dedicated Wise Bank & Inventory Cards -->
        ${h1(n,u)}

        <!-- Finance Sub-Tabs -->
        <div class="subtab-strip no-scrollbar" data-scroll-preserve="finance-subtabs" role="tablist" aria-label="Finance sections">
          ${I1.map(($)=>{let f=i===$.key;return`<button type="button" role="tab" aria-selected="${f?"true":"false"}" data-finance-subtab="${$.key}" class="subtab-pill ${f?"is-active":""}">${h($.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${i==="pnl"?`
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                    <div style="font-size:12.5px;color:var(--text-muted);">
                      Accounting range: <strong style="color:var(--text-primary);">${h(u?.performance?.label||O)}</strong>
                    </div>
                    <div class="surface no-scrollbar" data-scroll-preserve="finance-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
                      ${U2.map(($)=>{let f=O===$.key;return`<button type="button" data-set-range="${$.key}" aria-pressed="${f?"true":"false"}" class="btn btn-sm btn-pill ${f?"btn-primary":"btn-ghost"}" style="min-height:28px;padding:3px 11px;">${$.label}</button>`}).join("")}
                    </div>
                  </div>
                  ${V1(u)}
                  ${y1(u)}
                  ${z1(u)}
                  ${k1(u)}
                  ${H1(n,u)}
                  ${E1(n,u)}
                `:i==="wallets"?N1(n,u):i==="ledger"?K2(I):A1(n,u)}
        </div>
      </div>
    `}function L2(I,n){let u=I.querySelector("#finance-view-root");if(!u)return()=>{};let i=null,O=()=>{},$=async()=>{let z=typeof document!=="undefined"?document.activeElement:null,y=z?.id==="tx-search-input",E=y?z.selectionStart:null,V=y?z.selectionEnd:null;n.state.txLoading=!0;try{await o0(n)}catch(N){X(N?.message||"Failed loading transactions","error")}finally{if(n.state.txLoading=!1,n.render(),y){let N=I.querySelector("#tx-search-input");if(N){if(N.focus(),E!==null&&V!==null)N.setSelectionRange(E,V)}}}};u.querySelectorAll("[data-finance-subtab]").forEach((z)=>{z.addEventListener("click",async()=>{let y=z.getAttribute("data-finance-subtab")||"pnl";if(y===(n.state.financeSubTab||"pnl"))return;if(n.state.financeSubTab=y,n.pushHistoryState?.(),n.render(),y==="ledger"&&(n.state.ledgerEntries||[]).length===0)try{await M0(n),n.render()}catch{}})}),Sn(u,n,()=>o0(n));let f=l(u,(z,y)=>{if(z==="set-tx-method")n.state.txMethodFilter=y,n.state.txPage=1,n.markPanelChange?.("tx-list"),$();else if(z==="set-prive-month"){n.state.priveMonth=y;let E=Q2(N0(n.state)?.monthlyMatrix||[],y),V=u.querySelector("#prive-calc-results");if(V)V.innerHTML=x2(E)}});s(u,"tx-category",(z)=>{n.state.txCategoryFilter=z,n.state.txPage=1,n.markPanelChange?.("tx-list"),$()}),u.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.all([p0(n),o0(n),M0(n)]),X("Finance & Treasury synced","success")}catch(z){X(z?.message||"Failed syncing finance","error")}finally{n.state.financeLoading=!1,n.render()}}),u.querySelectorAll("[data-open-quicklog]").forEach((z)=>{z.addEventListener("click",()=>{j0(n,z.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((z)=>{z.addEventListener("click",()=>{l0(n,z.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#tx-search-input")?.addEventListener("input",(z)=>{n.state.txSearch=z.target.value,n.state.txPage=1,clearTimeout(i),i=setTimeout(()=>{$()},280)}),E0(u,"tx-page",(z)=>{if(z===(n.state.txPage||1))return;n.state.txPage=z,n.markPanelChange?.("tx-list"),$()}),E0(u,"op-exp-page",(z)=>{if(z===(n.state.opExpPage||1))return;n.state.opExpPage=z,n.markPanelChange?.("op-exp-list"),n.render()});let k=(z,y,E)=>{let V=N0(n.state)?.weightedRates?.tokenRateIdr||r0.tokenRateIdr,N=wn(z??n.state.calcTokenQty,V,y??n.state.calcBaseTokenPrice,E??n.state.calcDiscountPercent);n.state.calcTokenQty=N.cleanQty,n.state.calcBaseTokenPrice=N.cleanBasePrice,n.state.calcDiscountPercent=N.cleanDiscount;let A=u.querySelector("#calc-token-qty");if(A&&Number(A.value)!==N.cleanQty)A.value=String(N.cleanQty);let Y=u.querySelector("#calc-rate-badge");if(Y)Y.textContent=`${q(N.unitSellPrice)} / tok (-${N.cleanDiscount}%)`;let W=u.querySelector("#price-calc-results");if(W)W.innerHTML=C2(N)};u.querySelectorAll("[data-qty-step]").forEach((z)=>{z.addEventListener("click",()=>{let y=Number(z.getAttribute("data-qty-step"))||0;k((Number(n.state.calcTokenQty)||5)+y)})});let H=u.querySelector("#calc-token-qty");if(H?.addEventListener("input",(z)=>{let y=Number(z.target.value);if(!Number.isFinite(y)||y<1)return;k(y)}),H?.addEventListener("blur",()=>{k(n.state.calcTokenQty)}),u.querySelector("#calc-base-price")?.addEventListener("input",(z)=>{let y=Number(z.target.value);if(!Number.isFinite(y)||y<1000)return;k(n.state.calcTokenQty,y,n.state.calcDiscountPercent)}),u.querySelector("#calc-discount-pct")?.addEventListener("input",(z)=>{let y=Number(z.target.value);if(!Number.isFinite(y)||y<0||y>90)return;k(n.state.calcTokenQty,n.state.calcBaseTokenPrice,y)}),(n.state.financeSubTab||"pnl")==="ledger")O=Z2(u,n)||(()=>{});return()=>{clearTimeout(i),f(),O()}}var M2=10;function Y1(I,n=[]){if(!I||!Array.isArray(n))return!1;return n.some((u)=>u?.type==="PRIVE"&&(u.orderId===I||String(u.description||"").includes(I)))}function g2(I,n,u){let i=String(n||"").trim();if(!i)return u;if(!I||i.includes(I))return i;return`${i} (${I})`}var W1=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function c0(I){if(!I)return!1;return I.status==="REFUND_REQUESTED"||Boolean(I.refundRequestedAt)&&I.status!=="REFUNDED"&&I.status!=="SUCCESS"}function S2(I){if(!I)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(I.status)||c0(I)}function a0(I=[]){return I.filter(S2).length}var w2={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function v2(I){let n=[t(I.status)];if(c0(I)&&I.status!=="REFUND_REQUESTED")n.push('<span class="badge badge-danger">REFUND REQ</span>');return n.join("")}function _1(I){let n=I.orderFilter||"ALL",u=(I.orderSearch||"").trim().toLowerCase(),i=I.orderSort||"NEEDS_FIRST";return[...I.orders.filter(($)=>{if(n==="NEEDS_ACTION"){if(!S2($))return!1}else if(n==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes($.status))return!1}else if(n==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes($.status))return!1}else if(n==="REFUND_REQUESTED"){if(!c0($))return!1}else if(n!=="ALL"&&$.status!==n)return!1;if(u){if(![$.id,$.gamertag,$.itemName,$.platformUserId,$.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(u))return!1}return!0})].sort(($,f)=>{let k=new Date($.createdAt||0).getTime()||0,H=new Date(f.createdAt||0).getTime()||0;if(i==="HIGHEST")return(Number(f.totalNominal)||0)-(Number($.totalNominal)||0)||H-k;if(i==="NEEDS_FIRST"){let z=c0($)&&$.status!=="REFUND_REQUESTED"?2:w2[$.status]||9,y=c0(f)&&f.status!=="REFUND_REQUESTED"?2:w2[f.status]||9;return z-y||H-k}return H-k})}function J1(I,n={}){let u=[],i=I.status,O=Y1(I.id,n.ledgerEntries);if(i==="PENDING_PAYMENT")u.push(`<button type="button" data-order-act="paid" data-order-id="${h(I.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),u.push(`<button type="button" data-order-act="paid_prive" data-order-id="${h(I.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`),u.push(`<button type="button" data-order-act="cancel" data-order-id="${h(I.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="retry" data-order-id="${h(I.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),u.push(`<button type="button" data-order-act="fixtag" data-order-id="${h(I.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),u.push(`<button type="button" data-order-act="complete" data-order-id="${h(I.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((c0(I)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(i))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(i))u.push(`<button type="button" data-order-act="refund" data-order-id="${h(I.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(i))u.push(`<button type="button" data-order-act="cancel" data-order-id="${h(I.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(i==="SUCCESS"){if(u.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>'),O)u.push('<span class="badge badge-warning">PRIVE LOGGED</span>');else if(Number(I.totalNominal)>0)u.push(`<button type="button" data-order-act="mark_prive" data-order-id="${h(I.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`)}return u.join("")}function P2(I){let n=I?.ledgerEntries||[],u=I?.ledgerRates||I?.financeSummary?.weightedRates;if(n.length>0)return B0(n,u).tokenRateIdr;if(!u||i0(u))return null;return Number(u.tokenRateIdr)||null}function vn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return String(I);return n.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function Hn(I,n){if(!I||!n)return"";let u=new Date(I).getTime(),i=new Date(n).getTime();if(!Number.isFinite(u)||!Number.isFinite(i)||i<u)return"";let O=Math.round((i-u)/1000);if(O<60)return`+${O}s`;let $=Math.floor(O/60),f=O%60;if($<60)return f>0?`+${$}m ${f}s`:`+${$}m`;return`+${Math.floor($/60)}h ${$%60}m`}function B2(I){if(!I)return!1;if(I.initialFailureReason)return!0;return(Array.isArray(I.retryHistory)?I.retryHistory:[]).some((u)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String(u?.type||"").toUpperCase()))}function j1(I){let n=String(I?.type||"").toUpperCase(),u=I?.actor?` · ${I.actor}`:"";if(n==="PAID")return{label:`Paid${u}`,color:"var(--info)"};if(n==="GIFTING_STARTED")return{label:"Gifting Started",color:"var(--accent-text)"};if(n==="FAILED")return{label:`Failed${u}`,color:"var(--danger)"};if(n==="ADMIN_RETRY")return{label:"Admin Manual Retry",color:"var(--warning)"};if(n==="BUYER_RETRY")return{label:"Buyer Self-Retry",color:"var(--warning)"};if(n==="GAMERTAG_UPDATED")return{label:`Gamertag Updated${u}`,color:"var(--purple)"};if(n==="MANUAL_COMPLETE")return{label:"Completed Manually (Admin)",color:"var(--success)"};if(n==="COMPLETED")return{label:"Gifting Completed",color:"var(--success)"};return{label:n||"Event",color:"var(--text-secondary)"}}function X1(I){let n=I.paidAt||I.payments?.[0]?.receivedAt||null,u=I.giftingStartedAt||null,i=I.completedAt||null;return`
      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="font-weight:800;font-size:12px;color:var(--text-primary);">Order Lifecycle Timeline</div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${[{label:"Created",ts:I.createdAt,gap:"",done:Boolean(I.createdAt),tone:"var(--text-primary)",extra:I.buyerGamertag&&I.buyerGamertag.toLowerCase()!==String(I.gamertag||"").toLowerCase()?`Buyer: ${I.buyerGamertag}`:""},{label:"Paid At",ts:n,gap:Hn(I.createdAt,n),done:Boolean(n),tone:"var(--info)",extra:""},{label:"Gifting",ts:u,gap:Hn(n||I.createdAt,u),done:Boolean(u),tone:"var(--accent-text)",extra:I.fulfilledAccountGamertag?`Bot: ${I.fulfilledAccountGamertag}`:""},{label:I.status==="REFUNDED"?"Refunded At":I.status==="CANCELLED"?"Cancelled At":"Completed At",ts:I.status==="REFUNDED"?I.refundedAt:I.status==="CANCELLED"?I.cancelledAt:i,gap:i&&n?`${Hn(n,i)} total`:i&&u?Hn(u,i):"",done:Boolean(i||I.refundedAt||I.cancelledAt),tone:I.status==="REFUNDED"||I.status==="CANCELLED"?"var(--danger)":"var(--success)",extra:""}].map(($)=>`
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                        <span style="width:8px;height:8px;border-radius:99px;flex-shrink:0;background:${$.done?$.tone:"var(--border-strong)"};"></span>
                        <span style="font-weight:700;color:${$.done?"var(--text-primary)":"var(--text-muted)"};">${h($.label)}</span>
                        ${$.extra?`<span class="mono" style="font-size:11px;color:var(--text-muted);">(${h($.extra)})</span>`:""}
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                        ${$.gap?`<span class="badge badge-muted mono" style="font-size:10px;padding:1px 6px;">${h($.gap)}</span>`:""}
                        <span class="mono" style="color:${$.done?"var(--text-secondary)":"var(--text-muted)"};">${$.ts?h(vn($.ts)):"Pending"}</span>
                      </div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function q1(I){let n=Array.isArray(I.retryHistory)?I.retryHistory:[],u=Boolean(I.initialFailureReason),i=n.some(($)=>["FAILED","ADMIN_RETRY","BUYER_RETRY","GAMERTAG_UPDATED","MANUAL_COMPLETE"].includes(String($?.type||"").toUpperCase()));if(!u&&!i)return"";return`
      <div style="padding:12px;border-radius:14px;background:var(--warning-soft);border:1px solid rgba(251,191,36,0.3);display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong style="color:var(--warning);font-size:12.5px;">
            ${I.status==="SUCCESS"?"Initial Failure Preserved (Recovered After Retry)":"Failure &amp; Retry Audit"}
          </strong>
          ${I.initialFailedAt?`<span class="mono" style="font-size:11px;color:var(--text-secondary);">First failed: ${h(vn(I.initialFailedAt))}</span>`:""}
        </div>
        ${u?`<div style="padding:8px 10px;border-radius:10px;background:var(--bg-surface);color:var(--text-primary);font-size:12px;">
                     <span style="color:var(--danger);font-weight:700;">Initial Failure:</span> ${h(I.initialFailureReason)}
                   </div>`:""}
        ${n.length>0?`<div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px solid rgba(251,191,36,0.2);">
                     ${n.map(($)=>{let f=j1($),k=$.fromGamertag&&$.toGamertag&&$.fromGamertag!==$.toGamertag?` (${$.fromGamertag} → ${$.toGamertag})`:"",H=$.accountGamertag?` via ${$.accountGamertag}`:"";return`
                               <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                                 <div style="min-width:0;">
                                   <strong style="color:${f.color};">${h(f.label)}${h(k)}${h(H)}</strong>
                                   ${$.reason?`<div style="color:var(--text-secondary);font-size:11.5px;margin-top:1px;">${h($.reason)}</div>`:""}
                                 </div>
                                 <span class="mono" style="font-size:11px;color:var(--text-muted);flex-shrink:0;">${h(vn($.at))}</span>
                               </div>
                             `}).join("")}
                   </div>`:""}
      </div>
    `}function d2(I,n){if(!I)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let u=Boolean(n.orderActionSilent),i=_0(I,P2(n)),O=B2(I)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(I.status||"").toUpperCase());return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${h(I.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${h(I.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          ${O?'<span class="badge badge-warning">RETRIED</span>':""}
          <span class="badge ${i.era.badgeCls}">${h(i.era.shortLabel)}</span>
          ${v2(I)}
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
          <strong class="mono">${q(I.totalNominal)}</strong>
        </div>
        ${I.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${h(I.voucherCode)} (-${q(I.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(I.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${h(i.sourceLabel)})</span>
          <span class="mono">${q(i.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${i.profitIdr>=0?"var(--success)":"var(--danger)"};">${q(i.profitIdr)} (${i.marginPercent}%)</strong>
        </div>
      </div>

      ${X1(I)}
      ${q1(I)}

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
        ${P({id:"switch-order-silent",checked:u,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${J1(I,n)}
      </div>
    `}function p2(I){let n=_1(I),u=p(n,I.orderPage||1,M2);I.orderPage=u.page;let i=u.items,O=i.find((f)=>f.id===I.selectedOrderId)||n.find((f)=>f.id===I.selectedOrderId)||i[0]||null;if(O&&I.selectedOrderId!==O.id)I.selectedOrderId=O.id;if(n.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;let $=P2(I);return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${j(u.startIdx+1)}&ndash;${j(u.endIdx)} of ${j(n.length)} matching orders</span>
            <span class="mono">Page ${u.page}/${u.totalPages} &middot; Total: ${j((I.orders||[]).length)}</span>
          </div>
          ${i.map((f)=>{let k=O&&O.id===f.id,H=_0(f,$),z=B2(f)&&!["FAILED","INSUFFICIENT_TOKENS"].includes(String(f.status||"").toUpperCase());return`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${k?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${h(f.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${h(f.id)}</strong>
                            ${v2(f)}
                            ${z?'<span class="badge badge-warning">RETRIED</span>':""}
                            <span class="badge ${H.era.badgeCls}">${h(H.era.shortLabel)}</span>
                            <span class="badge badge-muted">${h(f.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${h(f.itemName)} &rarr; <span style="color:var(--accent-text);">${h(f.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${h(M(f.createdAt))} &middot; ${h(f.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${q(f.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(f.tokenCost||0)} tok &middot; COGS ${q(H.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${H.profitIdr>=0?"var(--success)":"var(--danger)"};">${H.profitIdr>=0?"+":""}${q(H.profitIdr)} (${H.marginPercent}%)</div>
                        </div>
                      </div>
                      ${f.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${h(f.failureReason)}</div>`:z&&f.initialFailureReason?`<div style="margin-top:8px;font-size:11.5px;color:var(--warning);font-weight:600;" class="truncate">Initial fail: ${h(f.initialFailureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${h(f.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `}).join("")}
          ${B({page:u.page,totalPages:u.totalPages,total:u.total,pageSize:M2,action:"orders-page",label:"orders",hideIfSingle:!0})}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${d2(O,I)}
        </div>
      </div>
    `}function K1(I){let n=String(I?.orderId||I?.id||"").trim(),u=n.startsWith("HIVE-");return{id:n,platform:u?"manual_excel":"whatsapp",platformUserId:I.buyer||"-",gamertag:I.recipient||I.buyer||"-",itemName:I.itemName||"Hive Gift",tokenCost:Number(I.tokenCost)||0,uniqueCode:0,totalNominal:Number(I.grossRevenue)||0,capitalCostIdr:Number(I.capitalCostIdr)||0,fulfilledAccountGamertag:I.accountName||null,status:"SUCCESS",createdAt:I.occurredAt}}async function $0(I,n={}){let[u,i]=await Promise.all([D("/api/orders?limit=50",n),D("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",n).catch(()=>null)]),O=[],$=new Set;for(let f of Array.isArray(u?.orders)?u.orders:[]){if(!f?.id||$.has(f.id))continue;$.add(f.id),O.push(f)}if(i&&Array.isArray(i.items)){let f=[...i.items],k=Math.min(20,Math.max(1,Number(i.pagination?.totalPages)||1));if(k>1){let H=[];for(let y=2;y<=k;y+=1)H.push(D(`/api/admin/finance/transactions?range=all&category=HIVE&page=${y}&limit=200`,n).catch(()=>null));let z=await Promise.all(H);for(let y of z)if(Array.isArray(y?.items))f.push(...y.items)}for(let H of f){let z=String(H?.orderId||H?.id||"").trim();if(!z||$.has(z))continue;$.add(z),O.push(K1(H))}}return I.state.orders=O,I.state.orders}function c2(I){let{state:n}=I,u=Array.isArray(n.orders)?n.orders:[],i=a0(u),O=u.filter((E)=>String(E.status||"").toUpperCase()==="SUCCESS"),$=u.filter((E)=>["SUCCESS","FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(String(E.status||"").toUpperCase())).length,f=$>0?Math.round(O.length/$*1000)/10:0,k=O.length>0?Math.round(O.reduce((E,V)=>E+(Number(V.totalNominal)||0),0)/O.length):0,H=u.filter((E)=>E.buyerGamertag&&E.gamertag&&String(E.buyerGamertag).toLowerCase()!==String(E.gamertag).toLowerCase()&&!["CANCELLED","EXPIRED"].includes(String(E.status||"").toUpperCase())).length,z=[{value:"ALL",label:`All (${u.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${i})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],y=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Orders Queue</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Live fulfillment health, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${Q.refresh}<span>${n.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div class="grid-4">
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Success Rate</div>
            <div class="mono kpi-val" style="color:var(--success);">${f}%</div>
            <div class="mono kpi-sub">${j(O.length)} fulfilled</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Needs Action</div>
            <div class="mono kpi-val" style="color:${i>0?"var(--warning)":"var(--success)"};">${j(i)}</div>
            <div class="kpi-sub">${i>0?"Failed / Pending / Refund":"Queue healthy"}</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Avg Order Value</div>
            <div class="mono kpi-val">${q(k)}</div>
            <div class="kpi-sub">Across completed orders</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Gifted Orders</div>
            <div class="mono kpi-val" style="color:var(--purple);">${j(H)}</div>
            <div class="mono kpi-sub">Of ${j(u.length)} loaded</div>
          </div>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="orders-filter">
          ${d({options:z,value:n.orderFilter||"ALL",action:"order-filter"})}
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
            ${x({id:"order-sort",options:y,value:n.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results" data-anim-panel="orders-list">
          ${p2(n)}
        </div>
      </div>
    `}function Z1(I,n){let u=Boolean(n.state.orderActionSilent),i=`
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
          ${P({id:"switch-fixtag-silent",checked:u,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;w(i,(O)=>{let $=O.querySelector("#edit-gamertag-input");$?.focus(),$?.select();let f=O.querySelector("#switch-fixtag-silent");f?.addEventListener("click",()=>{u=!u,f.setAttribute("aria-checked",u?"true":"false")});let k=O.querySelector("#edit-gamertag-form"),H=O.querySelector("#btn-save-gamertag");k?.addEventListener("submit",async(z)=>{z.preventDefault();let y=($?.value||"").trim();if(!W1.test(y)){X("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}H.disabled=!0;try{await C(`/api/orders/${encodeURIComponent(I.id)}/update-gamertag`,{gamertag:y,silent:u}),F(),X(`Updated gamertag for ${I.id} to ${y}`,"success"),await $0(n),n.render()}catch(E){X(E?.message||"Failed updating gamertag","error"),H.disabled=!1}})})}function G1(I,n){let u=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${d2(I,n.state)}
      </div>
    `;w(u,(i)=>{i.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(O)=>{n.state.orderActionSilent=!n.state.orderActionSilent,O.currentTarget.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false")}),i.querySelectorAll("[data-order-act]").forEach((O)=>{O.addEventListener("click",()=>{let $=O.getAttribute("data-order-act"),f=O.getAttribute("data-order-id");F(),R2(f,$,n)})})})}async function R2(I,n,u){let i=u.state.orders.find(($)=>$.id===I);if(!i)return;let O=Boolean(u.state.orderActionSilent);if(n==="fixtag"){Z1(i,u);return}if(n==="retry"){try{await C(`/api/orders/${encodeURIComponent(i.id)}/retry`,{silent:O}),X(`Order ${i.id} re-enqueued for gifting`,"success"),await $0(u),u.render()}catch($){X($?.message||"Retry failed","error")}return}if(n==="paid"){R({title:`Mark ${i.id} Paid?`,message:`This records manual payment for ${i.itemName} (${q(i.totalNominal)}) and queues gifting to ${i.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:$})=>{if(await C(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:$}),X(`Order ${i.id} marked paid`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await $0(u),u.render()}});return}if(n==="paid_prive"){R({title:`Mark ${i.id} Paid as Prive?`,message:`Marks ${i.id} (${q(i.totalNominal)}) as paid & queues gifting to ${i.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,confirmLabel:"Mark Paid (Prive)",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Skipped Payment · ${i.id})`,showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:$,silent:f})=>{await C(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:f});let k=Math.max(0,Math.round(Number(i.totalNominal)||0));if(k>0)await C("/api/admin/ledger",{type:"PRIVE",description:g2(i.id,$,`Prive (Skipped Payment · ${i.id})`),accountName:null,paymentChannel:"QRIS",cashOut:k});if(X(`Order ${i.id} marked paid as Prive (bank unchanged)`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else await $0(u),u.render()}});return}if(n==="mark_prive"){R({title:`Mark ${i.id} as Prive?`,message:`Logs a Prive offset of ${q(i.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,confirmLabel:"Log as Prive",confirmTone:"btn-primary",noteLabel:"Prive Note (optional)",notePlaceholder:`Prive (Order ${i.id} · skipped payment)`,onConfirm:async({note:$})=>{let f=Math.max(0,Math.round(Number(i.totalNominal)||0));if(f>0)await C("/api/admin/ledger",{type:"PRIVE",description:g2(i.id,$,`Prive (Order ${i.id} · skipped payment)`),accountName:null,paymentChannel:"QRIS",cashOut:f});if(X(`Logged ${i.id} as Prive`,"success"),typeof u.refreshDashboardData==="function")await u.refreshDashboardData({quiet:!0});else u.render()}});return}if(n==="complete"){R({title:`Complete ${i.id} Manually?`,message:`Marks ${i.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:O,onConfirm:async({silent:$})=>{await C(`/api/orders/${encodeURIComponent(i.id)}/manual-complete`,{silent:$}),X(`Order ${i.id} marked SUCCESS`,"success"),await $0(u),u.render()}});return}if(n==="refund"){R({title:`Mark ${i.id} Refunded?`,message:`Marks ${i.id} (${q(i.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:$,silent:f})=>{await C(`/api/orders/${encodeURIComponent(i.id)}/refund`,{note:$||void 0,silent:f}),X(`Order ${i.id} marked REFUNDED`,"info"),await $0(u),u.render()}});return}if(n==="cancel")R({title:`Cancel ${i.id}?`,message:`Cancels order ${i.id} (${i.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:O,onConfirm:async({note:$,silent:f})=>{await C(`/api/orders/${encodeURIComponent(i.id)}/cancel`,{reason:$||"Cancelled by admin",force:!0,silent:f}),X(`Order ${i.id} cancelled`,"info"),await $0(u),u.render()}})}function m2(I,n){let u=I.querySelector("#orders-view-root");if(!u)return()=>{};let i=u.querySelector("#orders-results"),O=({animate:z=!1}={})=>{if(!i)return;if(i.innerHTML=p2(n.state),z)i.classList.remove("zw-panel-enter"),i.offsetWidth,i.classList.add("zw-panel-enter")},$=l(u,(z,y)=>{if(z==="set-order-sort")n.state.orderSort=y,n.state.orderPage=1,O({animate:!0})});u.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{n.state.ordersLoading=!0,n.render();try{await $0(n),X("Orders synced","success")}catch(z){X(z?.message||"Failed loading orders","error")}finally{n.state.ordersLoading=!1,n.render()}}),u.querySelectorAll("[data-pill-action='order-filter']").forEach((z)=>{z.addEventListener("click",()=>{n.state.orderFilter=z.getAttribute("data-pill-val"),n.state.orderPage=1,n.markPanelChange?.("orders-list"),n.render()})}),u.querySelector("#order-search-input")?.addEventListener("input",(z)=>{n.state.orderSearch=z.target.value,n.state.orderPage=1,O()});let H=(z)=>{let y=z.target.closest("[data-page-action='orders-page']");if(y&&!y.disabled){let Y=Math.max(1,Number(y.getAttribute("data-page"))||1);if(Y!==(n.state.orderPage||1))n.state.orderPage=Y,O({animate:!0}),i?.scrollIntoView?.({behavior:"smooth",block:"nearest"});return}let E=z.target.closest("[data-inspect-order]");if(E){let Y=E.getAttribute("data-inspect-order");n.state.selectedOrderId=Y;let W=n.state.orders.find((J)=>J.id===Y);if(W)G1(W,n);return}let V=z.target.closest("[data-order-act]");if(V){let Y=V.getAttribute("data-order-act"),W=V.getAttribute("data-order-id");R2(W,Y,n);return}let N=z.target.closest("[data-zw-switch='toggle-order-silent']");if(N){n.state.orderActionSilent=!n.state.orderActionSilent,N.setAttribute("aria-checked",n.state.orderActionSilent?"true":"false");return}let A=z.target.closest("[data-select-order]");if(A&&!z.target.closest("button"))n.state.selectedOrderId=A.getAttribute("data-select-order"),O()};return i?.addEventListener("click",H),()=>{$(),i?.removeEventListener("click",H)}}var En=[{key:"1h",label:"1H",fullLabel:"1 Hour",trendTitle:"Last 60 Minutes (10m steps)"},{key:"24h",label:"24H",fullLabel:"24 Hours",trendTitle:"Last 24 Hours (WIB)"},{key:"7d",label:"7D",fullLabel:"7 Days",trendTitle:"Last 7 Days (WIB)"},{key:"30d",label:"1M",fullLabel:"1 Month",trendTitle:"Last 30 Days (WIB)"},{key:"1y",label:"1Y",fullLabel:"1 Year",trendTitle:"Last 12 Months (WIB)"},{key:"all",label:"All",fullLabel:"All Time",trendTitle:"All Time (12-Month Trend)"}];function C1(I){let n=Math.max(0,Math.floor(Number(I||0)/1000));if(n<60)return`${n}s`;let u=Math.floor(n/60),i=n%60;if(u<60)return i>0?`${u}m ${i}s`:`${u}m`;return`${Math.floor(u/60)}h ${u%60}m`}function Nn(I,n){let u=Math.max(0,Math.floor((n-Number(I||n))/1000));if(u<=2)return"just now";if(u<60)return`${u}s ago`;let i=Math.floor(u/60);if(i<60)return`${i}m ago`;let O=Math.floor(i/60);if(O<24)return`${O}h ago`;return`${Math.floor(O/24)}d ago`}function Bn(I){if(!I)return"-";let n=new Date(I);if(Number.isNaN(n.getTime()))return"-";try{return n.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit",timeZone:"Asia/Jakarta"})}catch{return I.slice(0,10)}}function Q1(I){let n=String(I.action||"").toLowerCase(),u=String(I.section||"").toLowerCase(),i=String(I.stage||"browsing").toLowerCase();if(i==="qris"||n==="paying_qris")return{badge:"Paying QRIS",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Waiting QRIS payment: ${I.itemName}`:"Waiting for QRIS payment"};if(i==="checkout"||n==="opening_checkout")return{badge:"In Checkout",badgeCls:"badge-warning",accent:"var(--warning)",headline:I.itemName?`Checkout form: ${I.itemName}`:"Filling checkout form"};if(i==="done"||n==="order_completed")return{badge:"Order Done",badgeCls:"badge-success",accent:"var(--success)",headline:I.itemName?`Order completed: ${I.itemName}`:"Viewing completed receipt"};if(i==="history"||n==="viewing_history")return{badge:"History",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Checking order history"};if(n==="searching"&&I.detail)return{badge:"Searching",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Searching catalog: "${I.detail}"`};if(n==="filtering_category"&&I.detail)return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:`Browsing category: ${I.detail}`};if(u==="catalog"||n==="viewing_catalog")return{badge:"Catalog",badgeCls:"badge-accent",accent:"var(--accent)",headline:I.storeMode==="minecoins"?"Browsing Minecoins catalog":"Browsing Hive catalog"};if(u==="compare"||n==="viewing_compare")return{badge:"Compare",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Comparing store prices"};if(u==="promo"||n==="viewing_promo")return{badge:"Promo",badgeCls:"badge-accent",accent:"var(--accent)",headline:"Viewing promo banner"};if(u==="steps"||n==="viewing_steps")return{badge:"Guide",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:"Reading how to order"};return{badge:"Hero",badgeCls:"badge-neutral",accent:"var(--text-secondary)",headline:I.storeMode==="minecoins"?"Viewing Minecoins landing":"Viewing storefront hero"}}async function A0(I){let{state:n}=I;n.presenceLoading=!0;try{let u=await D("/api/admin/presence");if(u&&u.success)n.presence={totalOnline:Number(u.totalOnline)||0,byStage:u.byStage||{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:u.byDevice||{mobile:0,desktop:0},byStoreMode:u.byStoreMode||{hive:0,minecoins:0},visitors:Array.isArray(u.visitors)?u.visitors:[],ttlSeconds:Number(u.ttlSeconds)||120,serverTime:u.serverTime||new Date().toISOString()},n.presenceError=null}catch(u){n.presenceError=u?.message||"Failed loading live presence"}finally{n.presenceLoading=!1}}async function g0(I,n){let{state:u}=I,i=n||u.visitorStatsRange||"24h";u.visitorStatsRange=i,u.visitorStatsLoading=!0;try{let O=await D(`/api/admin/presence/stats?range=${encodeURIComponent(i)}`);if(O&&O.success)u.visitorStats={range:O.range||i,uniqueVisitors:Number(O.uniqueVisitors)||0,newVisitors:Number(O.newVisitors)||0,returningVisitors:Number(O.returningVisitors)||0,frequentVisitors:Number(O.frequentVisitors)||0,returnRatePercent:Number(O.returnRatePercent)||0,todayWibUnique:Number(O.todayWibUnique)||0,byDevice:O.byDevice||{mobile:0,desktop:0},topRegions:Array.isArray(O.topRegions)?O.topRegions:[],windows:O.windows||{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:Array.isArray(O.trend)?O.trend:[],frequentList:Array.isArray(O.frequentList)?O.frequentList:[],serverTime:O.serverTime||new Date().toISOString()},u.visitorStatsError=null}catch(O){u.visitorStatsError=O?.message||"Failed loading visitor analytics"}finally{u.visitorStatsLoading=!1}}async function Y0(I){let{state:n}=I,u=n.visitorProfileFilter||"all",i=n.visitorProfileSearch||"";n.visitorProfilesLoading=!0;try{let O=new URLSearchParams({filter:u,limit:"500"});if(i.trim())O.set("search",i.trim());let $=await D(`/api/admin/presence/profiles?${O.toString()}`);if($&&$.success)n.visitorProfiles={knownCount:Number($.knownCount)||0,guestBuyerCount:Number($.guestBuyerCount)||0,guest24hCount:Number($.guest24hCount)||0,profiles:Array.isArray($.profiles)?$.profiles:[],serverTime:$.serverTime||new Date().toISOString()},n.visitorProfilesError=null}catch(O){n.visitorProfilesError=O?.message||"Failed loading Last Seen profiles"}finally{n.visitorProfilesLoading=!1}}function b2(I){let n=I?.profileType||(I?.isPermanent?"saved":"guest_24h");if(n==="inferred")return{label:"Inferred",longLabel:"Inferred from Order",cls:"badge-accent",border:"var(--accent)"};if(n==="order_history")return{label:"Order History",longLabel:"From Order History",cls:"badge-info",border:"var(--info)"};if(n==="guest_buyer")return{label:"Guest Buyer",longLabel:"Permanent Guest Buyer",cls:"badge-purple",border:"var(--purple)"};if(n==="saved"||I?.isPermanent)return{label:"Permanent",longLabel:"Permanent Gamertag",cls:"badge-success",border:"var(--success)"};return{label:"24h Guest",longLabel:"24h Web Guest",cls:"badge-neutral",border:"var(--border-strong)"}}function s2(I){if(I==="desktop")return"Desktop";if(I==="mobile")return"Mobile";if(I==="whatsapp")return"WhatsApp";return"Orders"}function Pn(I,n){if(!I||I.length===0)return'<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>';return`
      <div style="display:grid;gap:7px;">
        ${I.map((u)=>`
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${h(u.itemName)}</span>
                        ${t(u.status)}
                        ${n?`<span class="badge badge-warning mono">To: ${h(u.gamertag)}</span>`:""}
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${h(u.id)} &middot; ${h(M(u.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${q(u.totalNominal)}
                    </div>
                  </div>
                `).join("")}
      </div>
    `}async function x1(I){w(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);try{let n=await D(`/api/admin/presence/profiles/${encodeURIComponent(I)}`);if(!n||!n.success||!n.profile){F(),X("Visitor profile not found","error");return}let u=n.profile,i=Array.isArray(n.selfOrders)?n.selfOrders:[],O=Array.isArray(n.giftedOrders)?n.giftedOrders:[],$=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),f=String(u.visitorIds?.[0]||u.profileKey||"").slice(-6).toUpperCase(),k=u.gamertag?u.gamertag:`Guest #${f}`,H=Nn(new Date(u.lastSeenAt).getTime(),$),z=b2(u),y=!u.gamertag,E=u.visitorIds?.length||0;w(`
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${h(k)}</h2>
                      <span class="badge ${z.cls}">
                        ${h(z.longLabel)}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${h(H)} (${h(M(u.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" data-modal-close class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">WEB VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${u.visitCount>0?`${j(u.visitCount)}x`:"Orders only"}</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${h(Bn(u.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">${y?"ORDERS PLACED":"BOUGHT FOR SELF"}</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${j(u.selfPaidCount)}/${j(u.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${q(u.selfSpendIdr)}</div>
                  </div>
                  ${!y?`
                            <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                              <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                              <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${u.giftOrderCount>0?"var(--warning)":"var(--text-primary)"};">${j(u.giftPaidCount)}/${j(u.giftOrderCount)}</div>
                              <div class="mono" style="font-size:11px;color:var(--text-secondary);">${q(u.giftSpendIdr)}</div>
                            </div>
                          `:""}
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">SOURCE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${h(s2(u.device))} &middot; ${h(u.country||u.region||"ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${E>0?`${j(E)} browser${E>1?"s":""}`:"Historical order"}</div>
                  </div>
                </div>

                ${y?`
                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--purple);">Guest Orders (${j(i.length)})</span>
                              ${u.orderedTargets?.length?`<span class="badge badge-purple mono">Targets: ${h(u.orderedTargets.join(", "))}</span>`:""}
                            </div>
                            ${Pn(i,!0)}
                          </div>
                        `:`
                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${j(O.length)})</span>
                              ${u.giftedRecipients?.length?`<span class="badge badge-warning mono">${h(u.giftedRecipients.join(", "))}</span>`:""}
                            </div>
                            ${Pn(O,!0)}
                          </div>

                          <div>
                            <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                              Purchased for Self (${j(i.length)})
                            </div>
                            ${Pn(i,!1)}
                          </div>
                        `}
              </div>
            `)}catch(n){F(),X(n?.message||"Failed loading profile details","error")}}function U1(I,n){let u=I.liveFilter||"ALL",i=n.serverTime?new Date(n.serverTime).getTime()||Date.now():Date.now(),O=n.visitors.filter((H)=>{if(u==="CHECKOUT")return H.stage==="checkout"||H.stage==="qris"||H.stage==="done";if(u==="BROWSING")return H.stage==="browsing"||H.stage==="history";if(u==="MOBILE")return H.device==="mobile";if(u==="DESKTOP")return H.device==="desktop";return!0}),$=[{key:"ALL",label:`All (${n.totalOnline})`},{key:"CHECKOUT",label:`Checkout / QRIS (${(n.byStage?.checkout||0)+(n.byStage?.qris||0)+(n.byStage?.done||0)})`},{key:"BROWSING",label:`Browsing (${(n.byStage?.browsing||0)+(n.byStage?.history||0)})`},{key:"MOBILE",label:`Mobile (${n.byDevice?.mobile||0})`},{key:"DESKTOP",label:`Desktop (${n.byDevice?.desktop||0})`}],f=p(O,I.liveNowPage||1,10);I.liveNowPage=f.page;let k=f.total===0?`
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
                ${f.items.map((H)=>{let z=Q1(H),y=String(H.sessionId||"").slice(-6).toUpperCase(),E=H.gamertag?H.gamertag:`Visitor #${y}`,V=C1(i-(H.firstSeenAt||i)),N=Nn(H.lastSeenAt,i),A=H.device==="desktop"?"Desktop":"Mobile",Y=H.storeMode==="minecoins"?"Minecoins":"The Hive",W=`${H.region||"ID"} • ${H.currency||"IDR"}`,J=H.country&&H.country!==H.region?`<span class="badge badge-neutral mono">${h(H.country)}</span>`:"";return`
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${z.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${h(E)}</span>
                                  <span class="badge ${z.badgeCls}">${h(z.badge)}</span>
                                  ${H.orderId?`<span class="badge badge-neutral mono">#${h(H.orderId)}</span>`:""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${h(z.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${h(N)}</div>
                                <div>On site ${h(V)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${h(Y)}</span>
                              <span class="badge badge-neutral mono">${h(W)}</span>
                              ${J}
                              <span class="badge badge-neutral">${h(A)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${h(y)}</span>
                            </div>
                          </div>
                        `}).join("")}
                ${B({page:f.page,totalPages:f.totalPages,total:f.total,pageSize:10,action:"live-now-page",label:"active visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.presenceError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${h(I.presenceError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${n.totalOnline>0?"var(--success)":"var(--text-primary)"};">${j(n.totalOnline)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${j(n.byDevice?.mobile||0)} mobile &middot; ${j(n.byDevice?.desktop||0)} desktop</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${j((n.byStage?.browsing||0)+(n.byStage?.history||0))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${j(n.byStoreMode?.hive||0)} Hive &middot; ${j(n.byStoreMode?.minecoins||0)} Minecoins</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.checkout||0)>0?"var(--warning)":"var(--text-primary)"};">${j(n.byStage?.checkout||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(n.byStage?.qris||0)>0?"var(--success)":"var(--text-primary)"};">${j(n.byStage?.qris||0)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${j(n.byStage?.done||0)} just completed</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${$.map((H)=>`
                  <button
                    type="button"
                    data-live-filter="${H.key}"
                    class="btn btn-sm btn-pill ${u===H.key?"btn-primary":"btn-secondary"}"
                  >${h(H.label)}</button>
                `).join("")}
      </div>

      ${k}
    `}function F1(I){let n=I.visitorStatsRange||"24h",u=En.find((W)=>W.key===n)||En[1],i=I.visitorStats;if(!i&&I.visitorStatsLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;let O=i||{range:n,uniqueVisitors:0,newVisitors:0,returningVisitors:0,frequentVisitors:0,returnRatePercent:0,todayWibUnique:0,byDevice:{mobile:0,desktop:0},topRegions:[],windows:{"1h":0,"24h":0,"7d":0,"30d":0,"1y":0,all:0},trend:[],frequentList:[],serverTime:new Date().toISOString()},$=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),f=Array.isArray(O.trend)?O.trend:[],k=Math.max(1,...f.map((W)=>Number(W.uniqueVisitors)||0)),H=f.length>20?5:f.length>12?3:f.length>8?2:1,z=(O.byDevice?.mobile||0)+(O.byDevice?.desktop||0),y=z>0?Math.round((O.byDevice?.mobile||0)/z*100):0,E=z>0?100-y:0,V=Math.max(0,O.uniqueVisitors-O.returningVisitors),N=f.length===0?'<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>':`
              <div style="display:flex;align-items:flex-end;gap:${f.length>20?"3px":"6px"};height:132px;padding-top:16px;">
                ${f.map((W,J)=>{let K=Number(W.uniqueVisitors)||0,Z=K>0?Math.max(8,Math.round(K/k*100)):3,G=J===0||J===f.length-1||J%H===0,U=K>0?"var(--accent)":"var(--border-subtle)";return`
                          <div
                            title="${h(W.label)}: ${K} unique visitor${K===1?"":"s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${K>0&&f.length<=12?`<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${K}</span>`:""}
                            <div style="width:100%;max-width:28px;height:${Z}%;border-radius:4px 4px 2px 2px;background:${U};opacity:${K>0?"0.92":"0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${G?h(W.label):""}</span>
                          </div>
                        `}).join("")}
              </div>
            `,A=p(O.frequentList||[],I.liveFrequentPage||1,10);I.liveFrequentPage=A.page;let Y=A.total===0?`
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `:`
              <div data-anim-panel="live-freq-list" style="display:grid;gap:8px;">
                ${A.items.map((W)=>{let J=String(W.visitorId||"").slice(-6).toUpperCase(),K=W.gamertag?W.gamertag:`Guest #${J}`,Z=Number(W.visitCount)>=3,G=Nn(new Date(W.lastSeenAt).getTime(),$),U=Bn(W.firstSeenAt),V0=W.country||W.region||"ID",r=W.device==="desktop"?"Desktop":"Mobile",e=W.profileKey||W.visitorId;return`
                          <button
                            type="button"
                            data-open-profile="${h(e)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${h(K)}</span>
                                <span class="badge ${Z?"badge-warning":"badge-accent"} mono">${Z?"Frequent":"Returning"} &middot; ${j(W.visitCount)}x</span>
                                ${W.qrisCount>0?`<span class="badge badge-success mono">${j(W.qrisCount)} QRIS</span>`:""}
                                ${W.checkoutCount>0?`<span class="badge badge-neutral mono">${j(W.checkoutCount)} checkout</span>`:""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${h(V0)}</span>
                                <span class="badge badge-neutral">${h(r)}</span>
                                <span class="mono">First seen ${h(U)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${h(G)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `}).join("")}
                ${B({page:A.page,totalPages:A.totalPages,total:A.total,pageSize:10,action:"live-frequent-page",label:"visitors",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.visitorStatsError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${h(I.visitorStatsError)}</div>`:""}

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
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${j(O.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${En.map((W)=>{let J=Number(O.windows?.[W.key])||0,K=n===W.key;return`
              <button
                type="button"
                data-stats-range="${W.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${K?"var(--accent)":"var(--border-subtle)"};background:${K?"var(--accent-soft)":"var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${K?"var(--accent-text)":"var(--text-muted)"};letter-spacing:0.03em;">${W.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${j(J)}</div>
              </button>
            `}).join("")}
      </div>

      <div data-anim-panel="live-stats-body" style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${h(u.label)})</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--accent-text);">${j(O.uniqueVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Today WIB: ${j(O.todayWibUnique)}</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">RETURNING (2+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.returningVisitors>0?"var(--success)":"var(--text-primary)"};">${j(O.returningVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${O.returnRatePercent}% return rate</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">FREQUENT (3+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${O.frequentVisitors>0?"var(--warning)":"var(--text-primary)"};">${j(O.frequentVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Regular visitors</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${n==="all"?"ONE-TIME (1x)":"NEW VISITORS"}</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${j(n==="all"?V:O.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${y}% mobile &middot; ${E}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${h(u.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${j(f.length?Math.max(...f.map((W)=>W.uniqueVisitors||0)):0)}</span>
        </div>
        ${N}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${h(u.label)})</div>
          ${O.topRegions.length===0?'<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>':`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${O.topRegions.map((W)=>`<span class="badge badge-neutral mono">${h(W.region)} &middot; ${j(W.count)}</span>`).join("")}
                    </div>`}
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${h(u.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${j(O.byDevice?.mobile||0)}</strong> (${y}%)</span>
            <span>Desktop <strong class="mono">${j(O.byDevice?.desktop||0)}</strong> (${E}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${y}%;background:var(--accent);"></div>
            <div style="width:${E}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs Gifted purchases (${h(u.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${j(O.frequentList.length)} shown</span>
        </div>
        ${Y}
      </div>
      </div>
    `}function T1(I){let n=I.visitorProfiles,u=I.visitorProfileFilter||"all",i=I.visitorProfileSearch||"";if(!n&&I.visitorProfilesLoading)return`
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;let O=n||{knownCount:0,guestBuyerCount:0,guest24hCount:0,profiles:[],serverTime:new Date().toISOString()},$=Number(O.guestBuyerCount)||0,f=$+(Number(O.guest24hCount)||0),k=O.serverTime?new Date(O.serverTime).getTime()||Date.now():Date.now(),H=[{key:"all",label:`All (${j((Number(O.knownCount)||0)+f)})`},{key:"known",label:`Gamertags (${j(O.knownCount)})`},{key:"guests",label:$>0?`Guests (${j(f)} · ${j($)} buyers)`:`Web Guests (${j(f)})`}],z=p(O.profiles||[],I.visitorProfilePage||1,10);I.visitorProfilePage=z.page;let y=z.total===0?`
              <div data-anim-panel="live-profiles-list" class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Saved gamertags, inferred single-target buyers, historical orders, and multi-target guest buyers are kept permanently. Un-ordered web guests are kept for 24 hours.
                </div>
              </div>
            `:`
              <div data-anim-panel="live-profiles-list" style="display:grid;gap:10px;">
                ${z.items.map((E)=>{let V=String(E.visitorIds?.[0]||E.profileKey||"").slice(-6).toUpperCase(),N=E.gamertag?E.gamertag:`Guest #${V}`,A=Nn(new Date(E.lastSeenAt).getTime(),k),Y=M(E.lastSeenAt),W=Bn(E.firstSeenAt),J=E.country||E.region||"ID",K=s2(E.device),Z=b2(E),G=!E.gamertag,U=E.visitCount>=3?"badge-warning":E.visitCount>=2?"badge-accent":"badge-neutral",V0=E.giftedRecipients&&E.giftedRecipients.length>0?E.giftedRecipients.slice(0,3).join(", ")+(E.giftedRecipients.length>3?` +${E.giftedRecipients.length-3}`:""):"",r=E.orderedTargets&&E.orderedTargets.length>0?E.orderedTargets.slice(0,3).join(", ")+(E.orderedTargets.length>3?` +${E.orderedTargets.length-3}`:""):"";return`
                          <button
                            type="button"
                            data-open-profile="${h(E.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${Z.border};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${h(N)}</span>
                                  <span class="badge ${Z.cls}">
                                    ${h(Z.label)}
                                  </span>
                                  ${E.visitCount>0?`<span class="badge ${U} mono">${j(E.visitCount)}x visits</span>`:'<span class="badge badge-neutral">From orders</span>'}
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${G?`
                                            ${E.totalOrderCount>0?`<span class="badge badge-success mono">Orders: ${j(E.selfPaidCount)}/${j(E.selfOrderCount)} (${q(E.selfSpendIdr)})</span>`:""}
                                            ${r?`<span class="badge badge-purple mono">For: ${h(r)}</span>`:""}
                                          `:`
                                            ${E.selfOrderCount>0?`<span class="badge badge-success mono">Self: ${j(E.selfPaidCount)}/${j(E.selfOrderCount)} (${q(E.selfSpendIdr)})</span>`:""}
                                            ${E.giftOrderCount>0?`<span class="badge badge-warning mono">For Others: ${j(E.giftOrderCount)} &rarr; ${h(V0)}</span>`:""}
                                          `}
                                  ${E.totalOrderCount===0?'<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>':""}
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${h(A)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${h(Y)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${h(J)}</span>
                              <span class="badge badge-neutral">${h(K)}</span>
                              <span class="mono">First seen ${h(W)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `}).join("")}
                ${B({page:z.page,totalPages:z.totalPages,total:z.total,pageSize:10,action:"live-profiles-page",label:"profiles",hideIfSingle:!0})}
              </div>
            `;return`
      ${I.visitorProfilesError?`<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${h(I.visitorProfilesError)}</div>`:""}

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAGS (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${j(O.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved, inferred &amp; all order history</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GUEST BUYERS (KEPT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${$>0?"var(--purple)":"var(--text-primary)"};">${j($)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Multi-target anonymous buyers</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${j(O.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Browse-only cleared after 24h</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${H.map((E)=>`
                    <button
                      type="button"
                      data-profile-filter="${E.key}"
                      class="btn btn-sm btn-pill ${u===E.key?"btn-primary":"btn-secondary"}"
                    >${h(E.label)}</button>
                  `).join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="field-input"
          value="${h(i)}"
          placeholder="Search gamertag, target, or guest ID..."
          style="flex:1;min-width:210px;max-width:340px;"
        />
      </div>

      ${y}
    `}function l2(I){let{state:n}=I,u=n.presence||{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},i=n.liveSubTab==="stats"?"stats":n.liveSubTab==="profiles"?"profiles":"live",O=n.liveRefreshMs??5000,$=[{ms:5000,label:"5s"},{ms:1e4,label:"10s"},{ms:0,label:"Paused"}],f=i==="stats"?n.visitorStatsLoading:i==="profiles"?n.visitorProfilesLoading:n.presenceLoading,k=i==="stats"?"First-party unique visitors, WIB daily totals, and returning repeat visitor analytics":i==="profiles"?"Permanent Last Seen for Gamertag players (Self vs Gifted purchases) & 24h recent web guests":`Real-time 60s heartbeats + instant action updates from zwush.store (auto-expires after ${u.ttlSeconds}s)`;return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="${u.totalOnline>0?"live-pulse-dot":""}" style="width:9px;height:9px;border-radius:999px;background:${u.totalOnline>0?"var(--success)":"var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
              <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Live Storefront &amp; Traffic</h1>
            </div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${h(k)}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${i==="live"?`
                      <div class="surface" style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;">
                        ${$.map((H)=>`
                                  <button
                                    type="button"
                                    data-live-refresh="${H.ms}"
                                    class="btn btn-sm btn-pill ${O===H.ms?"btn-primary":"btn-ghost"}"
                                    style="min-height:28px;padding:3px 10px;font-size:11.5px;"
                                  >${H.label}</button>
                                `).join("")}
                      </div>
                    `:""}
            <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary btn-pill" ${f?"disabled":""}>
              ${Q.refresh}<span>${f?"Syncing...":"Refresh"}</span>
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
          >Live Now (${j(u.totalOnline)})</button>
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
        ${i==="stats"?F1(n):i==="profiles"?T1(n):U1(n,u)}
        </div>
      </div>
    `}function o2(I,n){let{state:u,render:i}=n,O=null,$=async(z)=>{let y=z.target.closest("[data-page-action]");if(y&&!y.disabled){let J=y.getAttribute("data-page-action"),K=Math.max(1,Number(y.getAttribute("data-page"))||1);if(J==="live-now-page"){u.liveNowPage=K,n.markPanelChange?.("live-now-list"),i();return}if(J==="live-frequent-page"){u.liveFrequentPage=K,n.markPanelChange?.("live-freq-list"),i();return}if(J==="live-profiles-page"){u.visitorProfilePage=K,n.markPanelChange?.("live-profiles-list"),i();return}}let E=z.target.closest("[data-open-profile]");if(E){let J=E.getAttribute("data-open-profile");if(J)x1(J);return}let V=z.target.closest("[data-live-subtab]");if(V){let J=V.getAttribute("data-live-subtab"),K=J==="stats"?"stats":J==="profiles"?"profiles":"live";if(u.liveSubTab!==K){if(u.liveSubTab=K,n.pushHistoryState?.(),i(),K==="stats")await g0(n);else if(K==="profiles")await Y0(n);else await A0(n);if(u.authenticated&&u.activeTab==="live")i()}return}let N=z.target.closest("[data-stats-range]");if(N){let J=N.getAttribute("data-stats-range")||"24h";if(u.visitorStatsRange!==J||!u.visitorStats){if(u.visitorStatsRange=J,u.liveFrequentPage=1,i(),await g0(n,J),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-stats-body"),i()}return}let A=z.target.closest("[data-profile-filter]");if(A){let J=A.getAttribute("data-profile-filter")||"all";if(u.visitorProfileFilter!==J){if(u.visitorProfileFilter=J,u.visitorProfilePage=1,i(),await Y0(n),u.authenticated&&u.activeTab==="live")n.markPanelChange?.("live-profiles-list"),i()}return}let Y=z.target.closest("[data-live-filter]");if(Y){u.liveFilter=Y.getAttribute("data-live-filter")||"ALL",u.liveNowPage=1,n.markPanelChange?.("live-now-list"),i();return}let W=z.target.closest("[data-live-refresh]");if(W){u.liveRefreshMs=Number(W.getAttribute("data-live-refresh"))||0,i();return}if(z.target.closest("#btn-live-refresh-now")){if(u.liveSubTab==="stats"){if(await Promise.all([g0(n),A0(n)]),i(),u.visitorStatsError)X(u.visitorStatsError,"error")}else if(u.liveSubTab==="profiles"){if(await Promise.all([Y0(n),A0(n)]),i(),u.visitorProfilesError)X(u.visitorProfilesError,"error")}else if(await A0(n),i(),u.presenceError)X(u.presenceError,"error")}},f=(z)=>{if(z.target&&z.target.id==="last-seen-search"){if(u.visitorProfileSearch=z.target.value||"",u.visitorProfilePage=1,O)clearTimeout(O);O=setTimeout(async()=>{if(await Y0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="profiles"){i();let y=document.getElementById("last-seen-search");if(y)y.focus(),y.setSelectionRange(y.value.length,y.value.length)}},320)}};I.addEventListener("click",$),I.addEventListener("input",f);let k=null,H=u.liveRefreshMs??5000;if(H>0&&u.liveSubTab==="live")k=setInterval(async()=>{if(typeof document!=="undefined"&&document.visibilityState!=="visible")return;if(!u.authenticated||u.activeTab!=="live"||u.liveSubTab!=="live")return;if(await A0(n),u.authenticated&&u.activeTab==="live"&&u.liveSubTab==="live")i()},H);return()=>{if(I.removeEventListener("click",$),I.removeEventListener("input",f),O)clearTimeout(O);if(k)clearInterval(k)}}function r2(I=[]){let n=Array.isArray(I)?I:[],u=n.length;if(u===0)return{total:0,successCount:0,failedOrRefunded:0,successRate:0,refundFailRate:0,giftedCount:0,giftedRate:0,repeatRate:0,topProducts:[],allProducts:[],topBuyers:[],allOrderBuyers:[],avgDailyTokens:0};let i=0,O=0,$=0,f=0,k=0,z=Date.now()-2592000000,y=new Map,E=new Map;for(let Z of n){let G=String(Z?.status||"").toUpperCase(),U=G==="SUCCESS",V0=["FAILED","INSUFFICIENT_TOKENS","REFUNDED","REFUND_REQUESTED"].includes(G),r=["CANCELLED","EXPIRED","REFUNDED"].includes(G);if(U)i+=1;if(V0)$+=1;if(U||V0)O+=1;let e=String(Z?.gamertag||"").trim(),S0=String(Z?.buyerGamertag||"").trim(),b0=Boolean(S0&&e&&S0.toLowerCase()!==e.toLowerCase());if(b0&&!r)f+=1;let Z0=new Date(Z?.createdAt||0).getTime()||0,G0=Number(Z?.totalNominal)||0,C0=Number(Z?.tokenCost)||0;if(U&&Z0>=z&&C0>0)k+=C0;if(!r&&G0>0){let y0=String(Z?.itemName||"Unknown Item").trim(),m=y.get(y0)||{itemName:y0,qty:0,revenue:0,lastAt:Z?.createdAt||null,orders:[]};if(m.qty+=1,m.revenue+=G0,m.orders.push(Z),Z0>(new Date(m.lastAt||0).getTime()||0))m.lastAt=Z?.createdAt||m.lastAt;y.set(y0,m)}if(U){let y0=(S0||e||String(Z?.platformUserId||"Guest")).trim(),m=y0.toLowerCase(),a=E.get(m)||{gamertag:y0,selfCount:0,giftCount:0,totalSpend:0,lastAt:Z?.createdAt||null,recipients:new Set,orders:[]};if(b0){if(a.giftCount+=1,e)a.recipients.add(e)}else a.selfCount+=1;if(a.totalSpend+=G0,a.orders.push(Z),Z0>(new Date(a.lastAt||0).getTime()||0))a.lastAt=Z?.createdAt||a.lastAt;E.set(m,a)}}let V=Array.from(y.values()).reduce((Z,G)=>Z+G.revenue,0),N=Array.from(y.values()).sort((Z,G)=>G.revenue-Z.revenue||G.qty-Z.qty).map((Z)=>({...Z,avgPrice:Z.qty>0?Math.round(Z.revenue/Z.qty):0,share:V>0?Math.max(4,Math.round(Z.revenue/V*100)):0,orders:[...Z.orders].sort((G,U)=>(new Date(U.createdAt||0).getTime()||0)-(new Date(G.createdAt||0).getTime()||0))})),A=N.slice(0,5),Y=Array.from(E.values()).map((Z)=>({...Z,recipients:Array.from(Z.recipients),orders:[...Z.orders].sort((G,U)=>(new Date(U.createdAt||0).getTime()||0)-(new Date(G.createdAt||0).getTime()||0))})).sort((Z,G)=>G.totalSpend-Z.totalSpend||G.selfCount+G.giftCount-(Z.selfCount+Z.giftCount)),W=Y.filter((Z)=>Z.selfCount+Z.giftCount>=2).length,J=Y.slice(0,5),K=n.filter((Z)=>!["CANCELLED","EXPIRED","REFUNDED"].includes(String(Z?.status||"").toUpperCase())).length;return{total:u,successCount:i,failedOrRefunded:$,successRate:O>0?Math.round(i/O*1000)/10:0,refundFailRate:O>0?Math.round($/O*1000)/10:0,giftedCount:f,giftedRate:K>0?Math.round(f/K*1000)/10:0,repeatRate:Y.length>0?Math.round(W/Y.length*1000)/10:0,topProducts:A,allProducts:N,topBuyers:J,allOrderBuyers:Y,avgDailyTokens:k/30}}function D1(I,n,u){let i=I?.windows||{},O={day:{key:"24h",label:"24H Unique",val:Number(I?.todayWibUnique??i["24h"])||0},week:{key:"7d",label:"7D Unique",val:Number(i["7d"])||0},month:{key:"30d",label:"30D Unique",val:Number(i["30d"])||0},year:{key:"1y",label:"1Y Unique",val:Number(i["1y"])||0},all:{key:"all",label:"All-Time Unique",val:Number(i.all)||0}},$=O[n]||O.all,f=$.val,k=f>0&&u>0?Math.min(100,Math.round(u/f*1000)/10):0;return{label:$.label,unique:f,cvr:k,returnRate:Number(I?.returnRatePercent)||0}}function a2(I,n=[]){let u=new Map;for(let O of n){let $=String(O.gamertag||"").trim().toLowerCase();if(!$)continue;u.set($,{gamertag:O.gamertag,online:!1,selfCount:Number(O.selfCount)||0,giftCount:Number(O.giftCount)||0,totalSpend:Number(O.totalSpend)||0,visits:0,lastAt:O.lastAt||null,recipients:Array.isArray(O.recipients)?O.recipients:[],orders:Array.isArray(O.orders)?O.orders:[]})}let i=(I.visitorProfiles?.profiles||[]).filter((O)=>(O?.isKnown||O?.isPermanent)&&O?.gamertag);for(let O of i){let $=String(O.gamertag||"").trim().toLowerCase();if(!$)continue;let f=u.get($),k=Number(O.selfOrderCount)||0,H=Number(O.giftOrderCount??O.giftedOrderCount)||0,z=(Number(O.selfSpendIdr??O.selfTotalNominal)||0)+(Number(O.giftSpendIdr??O.giftedTotalNominal)||0),y=Array.isArray(O.giftedRecipients)?O.giftedRecipients:[];if(f){f.online=Boolean(O.isOnline),f.visits=Math.max(f.visits,Number(O.visitCount)||0),f.selfCount=Math.max(f.selfCount,k),f.giftCount=Math.max(f.giftCount,H),f.totalSpend=Math.max(f.totalSpend,z);let E=new Set([...f.recipients,...y]);if(f.recipients=Array.from(E),O.lastSeenAt){let V=new Date(O.lastSeenAt).getTime()||0,N=new Date(f.lastAt||0).getTime()||0;if(V>N)f.lastAt=O.lastSeenAt}}else u.set($,{gamertag:O.gamertag,online:Boolean(O.isOnline),selfCount:k,giftCount:H,totalSpend:z,visits:Number(O.visitCount)||0,lastAt:O.lastSeenAt||null,recipients:y,orders:[]})}return Array.from(u.values()).sort((O,$)=>$.totalSpend-O.totalSpend||$.selfCount+$.giftCount-(O.selfCount+O.giftCount)||$.visits-O.visits)}function L1(I,n,u){if(u)return"Brazil Era";return{day:"Today",week:"7 Days",month:"30 Days",year:"1 Year",all:"All Time"}[n]||String(I||"All Time").split("(")[0].trim()}function t2(I,n,{onBackToList:u=null}={}){if(!I)return;let i=1,O=()=>{let f=p(I.orders||[],i,10);return i=f.page,`
          <div id="home-product-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${u?'<button type="button" id="btn-prod-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Products</button>':""}
                  <span class="badge badge-accent mono">${I.share}% share</span>
                </div>
                <h3 style="margin:6px 0 0;font-size:17px;font-weight:900;word-break:break-word;">${h(I.itemName)}</h3>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Units Sold</div>
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${j(I.qty)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Revenue</div>
                <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${q(I.revenue)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Avg Price</div>
                <div class="mono" style="font-size:15px;font-weight:900;margin-top:2px;">${q(I.avgPrice)}</div>
              </div>
            </div>

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Orders (${j(f.total)})</div>
              ${f.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No matching order rows loaded.</div>':f.items.map((k)=>`
                                  <button type="button" data-jump-order="${h(k.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono" style="font-size:12.5px;">${h(k.gamertag||"-")}</strong>
                                        ${t(k.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${h(k.id)} &middot; ${h(M(k.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${q(k.totalNominal)}</strong>
                                  </button>
                                `).join("")}
              ${B({page:f.page,totalPages:f.totalPages,total:f.total,pageSize:10,action:"prod-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},$=(f,{animateList:k=!1}={})=>{if(f.innerHTML=O(),k)f.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");f.querySelector("#btn-prod-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),f.querySelectorAll("[data-jump-order]").forEach((H)=>{H.addEventListener("click",()=>{let z=H.getAttribute("data-jump-order");F({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:z})})}),f.querySelectorAll("[data-page-action='prod-detail-page']").forEach((H)=>{H.addEventListener("click",()=>{if(H.disabled)return;i=Math.max(1,Number(H.getAttribute("data-page"))||1),$(f,{animateList:!0})})})};w(O(),$,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function dn(I,n,{skipHistory:u=!1}={}){let i="",O="revenue",$=1,f=()=>{let H=i.trim().toLowerCase(),z=(I||[]).filter((E)=>!H||String(E.itemName||"").toLowerCase().includes(H)).sort((E,V)=>O==="qty"?V.qty-E.qty||V.revenue-E.revenue:V.revenue-E.revenue||V.qty-E.qty),y=p(z,$,10);return $=y.page,`
          <div id="home-all-products" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Selling Products</h3>
                <div style="font-size:12px;color:var(--text-muted);">${j(I.length)} unique items &middot; Tap any item for order breakdown</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-products-search"
                type="search"
                class="field-input"
                value="${h(i)}"
                placeholder="Search item name..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-prod-sort="revenue" class="btn btn-sm btn-pill ${O==="revenue"?"btn-primary":"btn-secondary"}">Revenue</button>
                <button type="button" data-prod-sort="qty" class="btn btn-sm btn-pill ${O==="qty"?"btn-primary":"btn-secondary"}">Units</button>
              </div>
            </div>

            ${y.total===0?`<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No products match "${h(i)}".</div>`:`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${y.items.map((E,V)=>`
                                   <button type="button" data-pick-product="${h(E.itemName)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;">
                                       <div class="truncate" style="min-width:0;font-size:13px;">
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;">#${y.startIdx+V+1}</span>
                                         <strong style="margin-left:4px;">${h(E.itemName)}</strong>
                                       </div>
                                       <span class="mono" style="font-weight:800;font-size:13px;color:var(--accent-text);flex-shrink:0;">${q(E.revenue)}</span>
                                     </div>
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:11.5px;color:var(--text-muted);">
                                       <span class="mono">${j(E.qty)} sold &middot; Avg ${q(E.avgPrice)}</span>
                                       <span class="mono">${E.share}% share &rarr;</span>
                                     </div>
                                     <div style="width:100%;height:5px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${E.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${B({page:y.page,totalPages:y.totalPages,total:y.total,pageSize:10,action:"all-products-page",label:"products",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},k=(H,z=!1,y=null,E=!1)=>{if(H.innerHTML=f(),E&&!z)H.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let V=H.querySelector("#modal-products-search");if(z&&V){if(V.focus(),y!==null)V.setSelectionRange(y,y)}V?.addEventListener("input",(N)=>{i=N.target.value||"",$=1,k(H,!0,N.target.selectionStart,!1)}),H.querySelectorAll("[data-prod-sort]").forEach((N)=>{N.addEventListener("click",()=>{O=N.getAttribute("data-prod-sort")||"revenue",$=1,k(H,!1,null,!0)})}),H.querySelectorAll("[data-pick-product]").forEach((N)=>{N.addEventListener("click",()=>{let A=N.getAttribute("data-pick-product"),Y=(I||[]).find((W)=>W.itemName===A);if(Y)t2(Y,n,{onBackToList:(W)=>dn(I,n,W)})})}),H.querySelectorAll("[data-page-action='all-products-page']").forEach((N)=>{N.addEventListener("click",()=>{if(N.disabled)return;$=Math.max(1,Number(N.getAttribute("data-page"))||1),k(H,!1,null,!0)})})};w(f(),k,{skipHistory:u})}function e2(I,n,{onBackToList:u=null}={}){if(!I)return;let i=1,O=(Number(I.selfCount)||0)+(Number(I.giftCount)||0),$=I.orders&&I.orders.length>0?I.orders:(n.state.orders||[]).filter((H)=>{let z=String(I.gamertag||"").toLowerCase();return String(H?.buyerGamertag||"").toLowerCase()===z||String(H?.gamertag||"").toLowerCase()===z}),f=()=>{let H=p($,i,10);return i=H.page,`
          <div id="home-buyer-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${u?'<button type="button" id="btn-buyer-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Buyers</button>':""}
                  ${I.online?'<span class="badge badge-success">ONLINE NOW</span>':""}
                  ${I.visits>0?`<span class="badge badge-neutral mono">${j(I.visits)} visits</span>`:""}
                </div>
                <h3 class="mono" style="margin:6px 0 0;font-size:18px;font-weight:900;word-break:break-word;">${h(I.gamertag)}</h3>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                  Last activity: ${h(H0(I.lastAt))}${I.lastAt?` (${h(M(I.lastAt))})`:""}
                </div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Total Spend</div>
                <div class="mono" style="font-size:14.5px;font-weight:900;color:var(--accent-text);margin-top:2px;">${q(I.totalSpend)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Self Orders</div>
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${j(I.selfCount)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Gifted Others</div>
                <div class="mono" style="font-size:16px;font-weight:900;color:var(--purple);margin-top:2px;">${j(I.giftCount)}x</div>
              </div>
            </div>

            ${I.recipients&&I.recipients.length>0?`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                         <span style="color:var(--text-muted);font-weight:700;">Gifted to:</span>
                         ${I.recipients.map((z)=>`<span class="badge badge-purple mono">${h(z)}</span>`).join("")}
                       </div>`:""}

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Order History (${j(Math.max(O,H.total))})</div>
              ${H.total===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No loaded order rows for this buyer yet.</div>':H.items.map((z)=>{let y=Boolean(z.buyerGamertag&&z.gamertag&&String(z.buyerGamertag).toLowerCase()!==String(z.gamertag).toLowerCase());return`
                                  <button type="button" data-jump-order="${h(z.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="truncate" style="font-size:13px;">${h(z.itemName)}</strong>
                                        ${y?`<span class="badge badge-purple">GIFT &rarr; ${h(z.gamertag)}</span>`:""}
                                        ${t(z.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${h(z.id)} &middot; ${h(M(z.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${q(z.totalNominal)}</strong>
                                  </button>
                                `}).join("")}
              ${B({page:H.page,totalPages:H.totalPages,total:H.total,pageSize:10,action:"buyer-detail-page",label:"orders",hideIfSingle:!0})}
            </div>
          </div>
        `},k=(H,{animateList:z=!1}={})=>{if(H.innerHTML=f(),z)H.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");H.querySelector("#btn-buyer-back")?.addEventListener("click",()=>{if(typeof window!=="undefined"&&window.history?.state?.overlay==="modal"&&u)window.history.back();else u?.()}),H.querySelectorAll("[data-jump-order]").forEach((y)=>{y.addEventListener("click",()=>{let E=y.getAttribute("data-jump-order");F({fromPopstate:!0}),n.navigateTo?.("orders",{orderId:E})})}),H.querySelectorAll("[data-page-action='buyer-detail-page']").forEach((y)=>{y.addEventListener("click",()=>{if(y.disabled)return;i=Math.max(1,Number(y.getAttribute("data-page"))||1),k(H,{animateList:!0})})})};w(f(),k,{pushEvenIfOpen:Boolean(u),onBack:u?()=>u({skipHistory:!0}):null})}function pn(I,n,{skipHistory:u=!1}={}){let i="",O="ALL",$="spend",f=1,k=()=>{let z=i.trim().toLowerCase(),y=(I||[]).filter((V)=>{if(O==="REPEAT"&&V.selfCount+V.giftCount<2)return!1;if(O==="GIFTED"&&V.giftCount<=0)return!1;if(z&&!String(V.gamertag||"").toLowerCase().includes(z))return!1;return!0}).sort((V,N)=>$==="orders"?N.selfCount+N.giftCount-(V.selfCount+V.giftCount)||N.totalSpend-V.totalSpend:N.totalSpend-V.totalSpend||N.selfCount+N.giftCount-(V.selfCount+V.giftCount)),E=p(y,f,10);return f=E.page,`
          <div id="home-all-buyers" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Buyers &amp; LTV Directory</h3>
                <div style="font-size:12px;color:var(--text-muted);">${j(I.length)} total buyers &middot; Tap any buyer to view full history</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-buyers-search"
                type="search"
                class="field-input"
                value="${h(i)}"
                placeholder="Search buyer gamertag..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-buyer-sort="spend" class="btn btn-sm btn-pill ${$==="spend"?"btn-primary":"btn-secondary"}">Spend</button>
                <button type="button" data-buyer-sort="orders" class="btn btn-sm btn-pill ${$==="orders"?"btn-primary":"btn-secondary"}">Orders</button>
              </div>
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" data-buyer-filter="ALL" class="btn btn-sm btn-pill ${O==="ALL"?"btn-primary":"btn-secondary"}">All (${j(I.length)})</button>
              <button type="button" data-buyer-filter="REPEAT" class="btn btn-sm btn-pill ${O==="REPEAT"?"btn-primary":"btn-secondary"}">Repeat 2+ (${j(I.filter((V)=>V.selfCount+V.giftCount>=2).length)})</button>
              <button type="button" data-buyer-filter="GIFTED" class="btn btn-sm btn-pill ${O==="GIFTED"?"btn-primary":"btn-secondary"}">Gifted Others (${j(I.filter((V)=>V.giftCount>0).length)})</button>
            </div>

            ${E.total===0?'<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No buyers match this filter.</div>':`<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${E.items.map((V,N)=>`
                                   <button type="button" data-pick-buyer="${h(V.gamertag)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <span class="mono" style="font-size:11px;color:var(--text-muted);">#${E.startIdx+N+1}</span>
                                         ${V.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${h(V.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${j(V.selfCount)}x &middot; Gifted ${j(V.giftCount)}x${V.visits>0?` &middot; ${j(V.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13px;color:var(--accent-text);">${q(V.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${h(H0(V.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                         </div>
                         ${B({page:E.page,totalPages:E.totalPages,total:E.total,pageSize:10,action:"all-buyers-page",label:"buyers",hideIfSingle:!0})}
                       </div>`}
          </div>
        `},H=(z,y=!1,E=null,V=!1)=>{if(z.innerHTML=k(),V&&!y)z.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");let N=z.querySelector("#modal-buyers-search");if(y&&N){if(N.focus(),E!==null)N.setSelectionRange(E,E)}N?.addEventListener("input",(A)=>{i=A.target.value||"",f=1,H(z,!0,A.target.selectionStart,!1)}),z.querySelectorAll("[data-buyer-filter]").forEach((A)=>{A.addEventListener("click",()=>{O=A.getAttribute("data-buyer-filter")||"ALL",f=1,H(z,!1,null,!0)})}),z.querySelectorAll("[data-buyer-sort]").forEach((A)=>{A.addEventListener("click",()=>{$=A.getAttribute("data-buyer-sort")||"spend",f=1,H(z,!1,null,!0)})}),z.querySelectorAll("[data-pick-buyer]").forEach((A)=>{A.addEventListener("click",()=>{let Y=A.getAttribute("data-pick-buyer"),W=(I||[]).find((J)=>J.gamertag===Y);if(W)e2(W,n,{onBackToList:(J)=>pn(I,n,J)})})}),z.querySelectorAll("[data-page-action='all-buyers-page']").forEach((A)=>{A.addEventListener("click",()=>{if(A.disabled)return;f=Math.max(1,Number(A.getAttribute("data-page"))||1),H(z,!1,null,!0)})})};w(k(),H,{skipHistory:u})}function nI(I){let{state:n}=I,u=N0(n),i=u?.performance||{label:"All Time",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0},O=a0(n.orders||[]),$=Number(u?.channels?.QRIS)||0,f=D0(u,n.accounts,n.ledgerEntries),k=r2(n.orders||[]),H=Number(n.presence?.totalOnline)||0,z=(Number(n.presence?.byStage?.checkout)||0)+(Number(n.presence?.byStage?.qris)||0),y=D1(n.visitorStats,n.financeRange||"all",Number(i.salesCount)||0),E=k.avgDailyTokens>0&&f.totalTokens>0?Math.round(f.totalTokens/k.avgDailyTokens):null,V=f.totalCostumeTokens>0?` + ${j(f.totalCostumeTokens)} cos`:"",N=f.totalAllTokens<=0?"0 tok":E!==null?`~${E}d runway (${j(f.totalTokens)} tok${V})`:`${j(f.totalTokens)} tok${V} ready`,A=[...n.orders||[]].sort((G,U)=>(new Date(U.createdAt||0).getTime()||0)-(new Date(G.createdAt||0).getTime()||0)).slice(0,5),Y=a2(n,k.allOrderBuyers),W=Y.slice(0,5),J=(u?.categories||[]).filter((G)=>G.code==="HIVE"||G.code==="COIN"),K=n.hiveEventSale||null,Z=L1(i.label,n.financeRange||"all",Boolean(n.brazilEraOnly));return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!u?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}

        <!-- Executive Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Business Overview</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${h(i.label)} &middot; ${n.maintenance?.active?"Maintenance Mode":"Storefront Live"} &middot;
              <span class="mono" style="color:var(--accent-text);font-weight:700;">${j(H)} online</span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
              ${Q.refresh}<span>${n.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${Q.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <!-- Operational Alerts Strip -->
        <div class="no-scrollbar" data-scroll-preserve="home-alerts" style="display:flex;align-items:center;gap:8px;overflow-x:auto;padding-bottom:2px;">
          ${O>0?`<button type="button" data-nav="orders" data-nav-order-filter="NEEDS_ACTION" class="badge badge-warning" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--warning);flex-shrink:0;"></span>
                       <span>${j(O)} Order(s) Need Action</span>
                     </button>`:`<button type="button" data-nav="orders" class="badge badge-success" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>
                       <span>All Orders Clear</span>
                     </button>`}
          ${$>0?`<button type="button" data-open-balance-sync="transfer" class="badge badge-accent mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       GoPay QRIS ${q($)} ready to settle
                     </button>`:`<button type="button" data-nav="finance" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Treasury: ${q(u?.bankBalance||0)}
                     </button>`}
          <button type="button" data-nav-finance-subtab="wallets" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            Stock: ${h(N)}
          </button>
          <button type="button" data-nav="live" class="badge badge-info" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            <span class="${H>0?"live-pulse-dot":""}" style="width:7px;height:7px;border-radius:99px;background:var(--info);flex-shrink:0;"></span>
            <span>${j(H)} Live${z>0?` · ${z} Checkout`:""}</span>
          </button>
          ${K?.enabled?`<button type="button" data-nav-store-subtab="promos" class="badge badge-purple" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Event: ${h(K.eventName||"Hive Sale")} (-${Number(K.discountPercent)||0}%)
                     </button>`:""}
        </div>

        <!-- Core Business KPI Strip -->
        <div class="grid-4">
          <div class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Gross Revenue</span>
              <span class="badge badge-muted" style="font-size:10.5px;">${h(Z)}</span>
            </div>
            <div class="mono kpi-val">${q(i.grossRevenue)}</div>
            <div class="mono kpi-sub">AOV <strong style="color:var(--text-secondary);">${q(i.aov)}</strong></div>
          </div>

          <button type="button" data-nav="finance" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Net Profit</span>
              <span class="badge ${i.netProfit>=0?"badge-success":"badge-danger"} mono" style="font-size:10.5px;">${i.marginPercent}%</span>
            </div>
            <div class="mono kpi-val" style="color:${i.netProfit>=0?"var(--success)":"var(--danger)"};">${q(i.netProfit)}</div>
            <div class="mono kpi-sub">COGS ${q(i.capitalCost)}</div>
          </button>

          <button type="button" data-nav="orders" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Completed Sales</span>
              <span class="badge badge-info mono" style="font-size:10.5px;">${k.successRate}% ok</span>
            </div>
            <div class="mono kpi-val">${j(i.salesCount)}</div>
            <div class="mono kpi-sub">Repeat ${k.repeatRate}% &middot; Gifted ${k.giftedRate}%</div>
          </button>

          <button type="button" data-nav="live" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${h(y.label)}</span>
              <span class="badge badge-purple mono" style="font-size:10.5px;">${y.cvr}% CVR</span>
            </div>
            <div class="mono kpi-val">${j(y.unique)}</div>
            <div class="mono kpi-sub">${y.returnRate}% returning &middot; ${j(H)} live</div>
          </button>
        </div>

        <!-- Business Intelligence Row: Sales Performance + Top Products & Mix -->
        <div class="grid-split">
          <div style="display:flex;flex-direction:column;gap:14px;min-width:0;">
            ${T2(I)}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Selling Products</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap any item or view all (${j(k.allProducts.length)})</div>
              </div>
              <button type="button" id="btn-home-all-products" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${j(k.allProducts.length)}) &rarr;</button>
            </div>

            ${k.topProducts.length===0?'<div class="recessed" style="padding:16px;font-size:12.5px;color:var(--text-muted);text-align:center;">No completed orders yet to rank products.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${k.topProducts.map((G)=>`
                                   <button type="button" data-home-product="${h(G.itemName)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:12.5px;">
                                       <div class="truncate" style="min-width:0;">
                                         <strong>${h(G.itemName)}</strong>
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;"> &middot; ${j(G.qty)}x</span>
                                       </div>
                                       <span class="mono" style="font-weight:800;flex-shrink:0;">${q(G.revenue)}</span>
                                     </div>
                                     <div style="width:100%;height:6px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${G.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}

            ${J.length>0?`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--border);">
                         ${J.map((G)=>`
                                   <div class="recessed" style="padding:10px 12px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11.5px;color:var(--text-muted);">
                                       <span class="truncate">${h(G.label)}</span>
                                       <strong class="mono">${G.revenueSharePercent}%</strong>
                                     </div>
                                     <div class="mono" style="font-size:14px;font-weight:800;margin-top:3px;">${q(G.grossRevenue)}</div>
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
                         ${A.map((G)=>{let U=Boolean(G.buyerGamertag&&G.gamertag&&String(G.buyerGamertag).toLowerCase()!==String(G.gamertag).toLowerCase());return`
                                   <button type="button" data-nav-order-id="${h(G.id)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <strong class="truncate" style="font-size:13.5px;">${h(G.itemName)}</strong>
                                         ${U?'<span class="badge badge-purple" style="font-size:10px;padding:1px 7px;">GIFT</span>':""}
                                       </div>
                                       <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         ${h(G.gamertag)} &middot; ${h(G.id)} &middot; ${h(H0(G.createdAt))}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                                       <strong class="mono" style="font-size:13.5px;">${q(G.totalNominal)}</strong>
                                       ${t(G.status)}
                                     </div>
                                   </button>
                                 `}).join("")}
                       </div>`}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Repeat Buyers</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap a buyer or view all (${j(Y.length)})</div>
              </div>
              <button type="button" id="btn-home-all-buyers" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${j(Y.length)}) &rarr;</button>
            </div>

            ${W.length===0?'<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No buyer profiles recorded yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                         ${W.map((G)=>`
                                   <button type="button" data-home-buyer="${h(G.gamertag)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;">
                                         ${G.online?'<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>':""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${h(G.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${j(G.selfCount)}x &middot; Gifted ${j(G.giftCount)}x${G.visits>0?` &middot; ${j(G.visits)} visits`:""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13.5px;color:var(--accent-text);">${q(G.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${h(H0(G.lastAt))}</div>
                                     </div>
                                   </button>
                                 `).join("")}
                       </div>`}
          </div>
        </div>
      </div>
    `}function II(I,n){let u=I.querySelector("#home-view-root");if(!u)return()=>{};Sn(u,n);let i=()=>{let O=r2(n.state.orders||[]),$=a2(n.state,O.allOrderBuyers);return{orderStats:O,allBuyers:$}};return u.querySelector("#btn-home-all-products")?.addEventListener("click",()=>{let{orderStats:O}=i();dn(O.allProducts,n)}),u.querySelectorAll("[data-home-product]").forEach((O)=>{O.addEventListener("click",()=>{let $=O.getAttribute("data-home-product"),{orderStats:f}=i(),k=f.allProducts.find((H)=>H.itemName===$);if(k)t2(k,n,{onBackToList:()=>dn(f.allProducts,n)})})}),u.querySelector("#btn-home-all-buyers")?.addEventListener("click",()=>{let{allBuyers:O}=i();pn(O,n)}),u.querySelectorAll("[data-home-buyer]").forEach((O)=>{O.addEventListener("click",()=>{let $=O.getAttribute("data-home-buyer"),{allBuyers:f}=i(),k=f.find((H)=>H.gamertag===$);if(k)e2(k,n,{onBackToList:()=>pn(f,n)})})}),u.querySelectorAll("[data-open-quicklog]").forEach((O)=>{O.addEventListener("click",()=>{j0(n,O.getAttribute("data-open-quicklog"))})}),u.querySelectorAll("[data-open-balance-sync]").forEach((O)=>{O.addEventListener("click",()=>{l0(n,O.getAttribute("data-open-balance-sync")||"sync")})}),u.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{n.state.financeLoading=!0;try{await Promise.allSettled([p0(n),A0(n),g0(n),Y0(n)]),X("Business overview synced","success")}catch(O){X(O?.message||"Failed syncing business overview","error")}finally{n.state.financeLoading=!1,n.render()}}),()=>{}}var uI=5242880,M1=new Set(["image/jpeg","image/png","image/webp"]),cn="https://zwush.store",iI=[{value:"ITEM",label:"Item Glow"},{value:"BANNER",label:"Promo Banner"},{value:"CATEGORY",label:"Category / Search"},{value:"VOUCHER_ONLY",label:"Voucher Only"}],g1=[{value:"",label:"Default (Popular)"},{value:"price-asc",label:"Price: Low to High"},{value:"price-desc",label:"Price: High to Low"},{value:"discount-desc",label:"Biggest Discount"},{value:"name-asc",label:"Name: A – Z"},{value:"name-desc",label:"Name: Z – A"}];function VI(I){return String(I||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,32)}function t0(I={},n=cn){let u=String(n||cn).trim().replace(/\/+$/,"")||cn,i=String(I?.targetMode||"ITEM").toUpperCase(),O=new URLSearchParams;if(i==="ITEM"){let k=String(I?.itemName||"").trim();if(k)O.set("item",k)}else if(i==="BANNER"){let k=String(I?.bannerId||"1").trim()||"1";O.set("banner",k)}else if(i==="CATEGORY"){let k=String(I?.category||"").trim(),H=String(I?.searchQuery||"").trim(),z=String(I?.sort||"").trim();if(k&&k!=="all")O.set("category",k);if(H)O.set("q",H);if(z)O.set("sort",z)}let $=VI(I?.voucherCode);if($)O.set("voucher",$);if(I?.openCheckout&&i==="ITEM")O.set("checkout","1");let f=O.toString();return f?`${u}/?${f}`:`${u}/`}function yI(I={}){let n=Array.isArray(I.catalogItems)?I.catalogItems:[],u=Array.isArray(I.banners)?I.banners:[],i=u.find((O)=>O?.enabled)||u[0]||null;return{targetMode:"ITEM",itemName:n[0]?.name||"",itemSearch:"",bannerId:i?.id||"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1}}function h0(I){let n=yI(I);if(!I.linkGen||typeof I.linkGen!=="object")I.linkGen=n;let u=I.linkGen;if(!u.itemName&&!u._itemEdited&&n.itemName)u.itemName=n.itemName;if(!u.bannerId&&n.bannerId)u.bannerId=n.bannerId;return u}async function OI(I,n="Copied to clipboard"){try{await navigator.clipboard.writeText(I),X(n,"success")}catch{X("Copy failed; select URL manually","warning")}}function w1(I){let n="=".repeat((4-I.length%4)%4),u=(I+n).replace(/-/g,"+").replace(/_/g,"/"),i=window.atob(u),O=new Uint8Array(i.length);for(let $=0;$<i.length;++$)O[$]=i.charCodeAt($);return O}function fI(I){if(!I)return"";let n=new Uint8Array(I),u="";for(let i=0;i<n.byteLength;i++)u+=String.fromCharCode(n[i]);return window.btoa(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function S1(I){return new Promise((n,u)=>{let i=new FileReader;i.onload=()=>{let O=String(i.result||""),$=O.indexOf(","),f=$>=0?O.slice($+1):O;n({imageBase64:f,imageMimetype:I.type,previewUrl:O})},i.onerror=()=>u(new Error("Failed reading image file")),i.readAsDataURL(I)})}async function Rn(I,n={}){if(!I)throw new Error("No file selected");if(!M1.has(I.type))throw new Error("Image must be JPEG, PNG, or WebP");if(I.size>uI)throw new Error("Image exceeds 5 MB limit");let u=Math.max(320,Number(n.maxDimension)||1280),i=Number(n.quality)||0.84;if(typeof document!=="undefined"&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function"){let O="";try{O=URL.createObjectURL(I);let $=await new Promise((H,z)=>{let y=new Image;y.onload=()=>H(y),y.onerror=()=>z(new Error("Image decode failed")),y.src=O}),f=$.naturalWidth||$.width||0,k=$.naturalHeight||$.height||0;if(f>0&&k>0){let H=Math.min(1,u/Math.max(f,k)),z=Math.max(1,Math.round(f*H)),y=Math.max(1,Math.round(k*H)),E=H<1,V=document.createElement("canvas");V.width=z,V.height=y;let N=V.getContext("2d");if(N){N.imageSmoothingEnabled=!0,N.imageSmoothingQuality="high",N.drawImage($,0,0,z,y);let A=V.toDataURL("image/webp",i);if(A.startsWith("data:image/webp;base64,")){let Y=A.slice(23),W=Math.floor(Y.length*3/4);if((E||W<I.size*0.95)&&W<=uI)return{imageBase64:Y,imageMimetype:"image/webp",previewUrl:A}}}}}catch{}finally{if(O)URL.revokeObjectURL(O)}}return S1(I)}function v1(){if(typeof navigator==="undefined")return"Admin Browser";let I=navigator.userAgent||"";if(/Android/i.test(I))return"Android PWA";if(/iPhone|iPad/i.test(I))return"iOS Device";if(/Linux/i.test(I))return"Linux Desktop";if(/Windows/i.test(I))return"Windows Desktop";if(/Mac/i.test(I))return"Mac Desktop";return"Admin Browser"}async function P1(){if(typeof window==="undefined"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let I=await navigator.serviceWorker.getRegistration();if(!I)return null;let n=await I.pushManager.getSubscription();return n?n.endpoint:null}catch{return null}}async function g(I){let[n,u,i,O,$,f,k,H,z,y,E,V,N]=await Promise.allSettled([D("/api/accounts?includeArchived=true"),D("/api/admin/maintenance"),D("/api/vouchers/status"),D("/api/vouchers"),D("/api/banners/admin"),D("/api/catalog"),D("/api/admin/push/vapid-public-key"),D("/api/admin/push/subscriptions"),P1(),D("/api/admin/theme"),D("/api/admin/catalog/minecoins"),D("/api/admin/catalog/hive"),D("/api/admin/hive-sale")]),{state:A}=I;if(n.status==="fulfilled")A.accounts=Array.isArray(n.value.accounts)?n.value.accounts:[],A.accountsSummary={totalTokens:Number(n.value.totalTokens)||0,totalCostumeTokens:Number(n.value.totalCostumeTokens)||0,archivedCount:Number(n.value.archivedCount)||0};if(u.status==="fulfilled")A.maintenance=u.value.maintenance||{active:!1,reason:null};if(i.status==="fulfilled")A.globalDiscount=Number(i.value.discountPercent)||0;if(O.status==="fulfilled")A.vouchers=Array.isArray(O.value.vouchers)?O.value.vouchers:[];if($.status==="fulfilled")A.banners=Array.isArray($.value.banners)?$.value.banners:[];if(f.status==="fulfilled")A.catalogItems=Array.isArray(f.value.items)?f.value.items:[];if(k.status==="fulfilled")A.vapid={publicKey:k.value.publicKey||"",configured:Boolean(k.value.configured)};if(H.status==="fulfilled")A.pushSubscriptions=Array.isArray(H.value.subscriptions)?H.value.subscriptions:[];if(z.status==="fulfilled")A.localPushEndpoint=z.value;if(y.status==="fulfilled")A.storefrontTheme=y.value.theme||{event:"default",fxEnabled:!0,updatedAt:null};if(E.status==="fulfilled")A.minecoinProducts=Array.isArray(E.value.products)?E.value.products:[],A.minecoinsError=null;else A.minecoinsError=E.reason?.message||"Failed loading Minecoins catalog";if(V.status==="fulfilled")A.adminHiveItems=Array.isArray(V.value.items)?V.value.items:[],A.adminHiveSummary=V.value.summary||null,A.adminHiveError=null;else A.adminHiveError=V.reason?.message||"Failed loading Hive catalog";if(N.status==="fulfilled"&&N.value?.hiveSale)A.hiveEventSale=N.value.hiveSale}function B1(I){let n=Boolean(I.showArchivedAccounts),u=I.accounts.filter((k)=>n?!0:k.status!=="RETIRED"&&k.status!=="BANNED"),i=p(u,I.accountsPage||1,10);I.accountsPage=i.page;let O=I.accountsSummary?.totalTokens??0,$=I.accountsSummary?.totalCostumeTokens??(I.accounts||[]).filter((k)=>k.status!=="RETIRED"&&k.status!=="BANNED").reduce((k,H)=>k+(Number(H.costumeTokens)||0),0),f=I.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${j(O)} tok</strong>
              ${$>0?`&middot; <strong class="mono" style="color:var(--accent-text);">${j($)} costume tok</strong>`:""}
              &middot; ${f} archived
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
                                      <strong class="mono" style="font-size:14px;">${h(k.gamertag)}</strong>
                                      ${t(k.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${h(H0(k.lastSyncedAt))}
                                    </div>
                                    ${k.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${h(k.statusNote)}</div>`:""}
                                  </div>
                                  <div style="text-align:right;flex-shrink:0;">
                                    <strong class="mono" style="font-size:16px;color:var(--accent-text);">${j(k.tokenBalance)} tok</strong>
                                    ${k.costumeTokens>0?`<div class="mono" style="font-size:12px;font-weight:700;color:var(--accent-text);margin-top:2px;">+${j(k.costumeTokens)} costume tok</div>`:""}
                                  </div>
                                </div>
                                ${!H?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${h(k.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${h(k.id)}" class="btn btn-sm btn-secondary">${k.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${h(k.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${h(k.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${h(M(k.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                     </div>
                     ${B({page:i.page,totalPages:i.totalPages,total:i.total,pageSize:10,action:"accounts-page",label:"accounts",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function d1(I){let n=I.maintenance||{active:!1,reason:null},i=[0,5,10,15,20,25,30].map((O)=>({value:String(O),label:`${O}%`}));return`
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
            ${P({id:"switch-maintenance",checked:Boolean(n.active),label:"Maintenance Mode"})}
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
    `}function p1(I){let n=p(I.vouchers||[],I.vouchersPage||1,10);return I.vouchersPage=n.page,`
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
                    ${n.items.map((u)=>{let i=u.discountType==="PERCENT"?`${u.discountValue}%`:q(u.discountValue),O=u.maxUses?`${u.usedCount}/${u.maxUses}`:`${u.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${h(u.code)}</strong>
                                      <span class="badge badge-accent mono">${h(i)}</span>
                                      <span class="badge ${u.active?"badge-success":"badge-muted"}">${u.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${h(O)}
                                      ${u.expiresAt?` &middot; Expires ${h(M(u.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${P({checked:Boolean(u.active),label:`Toggle voucher ${u.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${h(u.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${h(t0({targetMode:"VOUCHER_ONLY",voucherCode:u.code}))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${h(u.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${h(u.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                     </div>
                     ${B({page:n.page,totalPages:n.totalPages,total:n.total,pageSize:10,action:"vouchers-page",label:"vouchers",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function c1(I){return`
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
                                  ${P({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${h(n.id)}"`})}
                                  <button type="button" data-copy-store-url="${h(t0({targetMode:"BANNER",bannerId:n.id}))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${h(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${h(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function R1(I){let n=h0(I),u=iI.some((J)=>J.value===n.targetMode)?n.targetMode:"ITEM",i=Array.isArray(I.catalogItems)?I.catalogItems:[],O=Array.isArray(I.banners)?I.banners:[],$=Array.isArray(I.vouchers)?I.vouchers:[],f=String(n.itemSearch||"").trim().toLowerCase(),k=f?i.filter((J)=>String(J?.name||"").toLowerCase().includes(f)):i,H=k.length>0?k.slice(0,60).map((J)=>({value:J.name,label:`${J.name} (${J.tokenCost} tok)`})):[{value:"",label:i.length===0?"Catalog not loaded yet":"No matching catalog items"}],z=[{value:"1",label:"First Active Banner (1)"},...O.map((J)=>({value:J.id,label:`#${J.sortOrder} · ${J.title}${J.enabled?"":" (DISABLED)"}`}))],y=new Set;for(let J of i){let K=String(J?.categoryId||J?.category||"").trim().toLowerCase();if(K)y.add(K)}let E=[{value:"",label:"All Categories"},...Array.from(y).sort().map((J)=>({value:J,label:J.charAt(0).toUpperCase()+J.slice(1)}))],V=[...$].sort((J,K)=>Number(Boolean(K?.active))-Number(Boolean(J?.active))),N=[{value:"",label:"No voucher"},...V.map((J)=>{let K=J.discountType==="PERCENT"?`${J.discountValue}%`:q(J.discountValue);return{value:J.code,label:`${J.code} (${K})${J.active?"":" · INACTIVE"}`}})],A=VI(n.voucherCode);if(A&&!N.some((J)=>J.value===A))N.push({value:A,label:`${A} (Custom)`});let Y=t0(n),W="";if(u==="ITEM")W=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${h(n.itemSearch||"")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${x({id:"lg-item-select",options:H,value:n.itemName||H[0]?.value||"",action:"lg-set-item",placeholder:"Choose catalog item..."})}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${h(n.itemName||"")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;else if(u==="BANNER")W=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${x({id:"lg-banner-select",options:z,value:n.bannerId||"1",action:"lg-set-banner"})}
          </div>
        `;else if(u==="CATEGORY")W=`
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${x({id:"lg-category-select",options:E,value:n.category||"",action:"lg-set-category"})}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${h(n.searchQuery||"")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${x({id:"lg-sort-select",options:g1,value:n.sort||"",action:"lg-set-sort"})}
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
          ${d({options:iI,value:u,action:"lg-mode"})}
        </div>

        ${W}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${x({id:"lg-voucher-select",options:N,value:A,action:"lg-set-voucher"})}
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
                     ${P({id:"lg-switch-checkout",checked:Boolean(n.openCheckout),label:"Auto-Open Checkout Modal"})}
                   </div>`:""}

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${h(Y)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${h(Y)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `}function m1(I){let n=F0(),u=I.vapid||{configured:!1,publicKey:""},i=typeof window!=="undefined"&&"serviceWorker"in navigator&&"PushManager"in window,O=Boolean(I.localPushEndpoint);return`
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
            ${I.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':I.pushSubscriptions.map(($)=>{let f=I.localPushEndpoint&&$.endpoint===I.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${h($.deviceLabel)}</strong>
                                      ${f?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${h($.lastUsedAt?H0($.lastUsedAt):H0($.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${h($.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!u.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}var b1=[{value:"default",label:"Default",icon:"\uD83D\uDC1D",desc:"Dark Charcoal + Hive Gold",swatch:"linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)"},{value:"christmas",label:"Natal",icon:"❄",desc:"Salju, Fairy Lights & Pohon Natal",swatch:"linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)"},{value:"summer",label:"Summer",icon:"☀",desc:"Matahari Voxel, Palem & Tropis",swatch:"linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)"},{value:"halloween",label:"Halloween",icon:"\uD83C\uDF83",desc:"Labu, Bulan, Kelelawar & Jaring",swatch:"linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)"}];function kI(I){let n=String(I||"AVAILABLE").toUpperCase();if(n==="AVAILABLE")return'<span class="badge badge-success">AVAILABLE</span>';if(n==="EXPIRED")return'<span class="badge badge-warning">EXPIRED</span>';if(n==="SOLD_OUT")return'<span class="badge badge-danger">SOLD OUT</span>';return'<span class="badge badge-muted">HIDDEN</span>'}function s1(I){let n=I.storefrontTheme||{event:"default",fxEnabled:!0,updatedAt:null},u=String(n.event||"default").toLowerCase(),i=n.fxEnabled!==!1;return`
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
          ${b1.map((O)=>{let $=u===O.value;return`
                <button
                  type="button"
                  data-sf-theme-event="${h(O.value)}"
                  class="theme-option-card ${$?"is-selected":""}"
                  aria-pressed="${$?"true":"false"}"
                >
                  <span class="theme-swatch-bar" style="background:${O.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${O.icon} ${h(O.label)}</strong>
                    ${$?'<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>':""}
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
          ${P({id:"switch-sf-theme-fx",checked:i,label:"Enable Storefront Particle Effects"})}
        </div>
      </div>
    `}function l1(I){let n=Array.isArray(I.minecoinProducts)?I.minecoinProducts:[],u=n.filter((i)=>i.active&&i.availabilityStatus==="AVAILABLE").length;return`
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
                                        ${kI(i.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${i.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${j(i.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${q(i.rupiahPrice)}</strong>
                                        ${O?`<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${q(i.originalPrice)}</span>`:""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${P({checked:Boolean(i.active&&i.availabilityStatus==="AVAILABLE"),label:`Toggle Minecoins ${i.name}`,action:"toggle-minecoin",extraAttr:`data-mc-id="${h(i.id)}"`})}
                                    <button type="button" data-mc-edit="${h(i.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${h(i.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function o1(I){let n=Array.isArray(I.adminHiveItems)?I.adminHiveItems:[],u=I.adminHiveSummary||{total:n.length,active:n.filter((y)=>y.active&&y.availabilityStatus==="AVAILABLE").length,expired:n.filter((y)=>y.availabilityStatus==="EXPIRED").length,soldOut:n.filter((y)=>y.availabilityStatus==="SOLD_OUT").length,hidden:n.filter((y)=>y.availabilityStatus==="HIDDEN").length,customized:n.filter((y)=>y.hasCustomImage||y.customName||y.customCategory||y.customNote).length},i=I.hiveCatalogFilter||"ALL",O=String(I.hiveCatalogSearch||"").trim().toLowerCase(),$=Number(I.hiveCatalogLimit)||24,f=n.filter((y)=>{if(i==="AVAILABLE"&&!(y.active&&y.availabilityStatus==="AVAILABLE"))return!1;if(i==="EXPIRED"&&y.availabilityStatus!=="EXPIRED")return!1;if(i==="SOLD_OUT"&&y.availabilityStatus!=="SOLD_OUT")return!1;if(i==="HIDDEN"&&y.availabilityStatus!=="HIDDEN")return!1;if(i==="CUSTOMIZED"&&!(y.hasCustomImage||y.customName||y.customCategory||y.customNote))return!1;if(O){if(!`${y.name} ${y.displayName||""} ${y.category} ${y.effectiveCategory||""} ${y.customNote||""}`.toLowerCase().includes(O))return!1}return!0}),k=p(f,I.hiveCatalogPage||1,10);I.hiveCatalogPage=k.page;let H=k.items,z=[{value:"ALL",label:`All (${u.total})`},{value:"AVAILABLE",label:`Live (${u.active})`},{value:"EXPIRED",label:`Expired (${u.expired})`},{value:"SOLD_OUT",label:`Sold Out (${u.soldOut})`},{value:"HIDDEN",label:`Hidden (${u.hidden})`},{value:"CUSTOMIZED",label:`Customized (${u.customized})`}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${f.length} matching</span>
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

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-archive-status">
          ${d({options:z,value:i,action:"hive-cat-filter"})}
        </div>

        ${I.adminHiveError?`<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${h(I.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`:H.length===0?`<div data-anim-panel="hive-archive-list" class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`:`<div data-anim-panel="hive-archive-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${H.map((y)=>{let E=Boolean(y.hasCustomImage||y.customName||y.customCategory||y.customNote);return`
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!y.active?"opacity:0.84;":""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${y.resolvedImageUrl?`<img src="${h(y.resolvedImageUrl)}" alt="${h(y.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:'<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">\uD83D\uDC1D</div>'}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${h(y.displayName)}</strong>
                                      ${kI(y.availabilityStatus)}
                                      ${E?'<span class="badge badge-accent">CUSTOM</span>':""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${y.customName?`<span class="mono">Hive: ${h(y.name)}</span> &middot; `:""}
                                      <span>${h(y.effectiveCategory)}</span> &middot;
                                      <span class="mono">${j(y.tokenCost)} tok</span> &middot;
                                      <span class="mono">${q(y.rupiahPrice)}</span>
                                      ${y.soldCount>0?` &middot; ${j(y.soldCount)} sold`:""}
                                    </div>
                                    ${y.deactivatedAt&&y.availabilityStatus==="EXPIRED"?`<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${h(M(y.deactivatedAt))}</div>`:""}
                                    ${y.customNote?`<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${h(y.customNote)}</div>`:""}
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${h(y.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `}).join("")}
                     </div>
                     ${B({page:k.page,totalPages:k.totalPages,total:k.total,pageSize:10,action:"hive-cat-page",label:"items",hideIfSingle:!0})}
                   </div>`}
      </div>
    `}function HI(I){let n=Math.max(0,Math.floor(Number(I)||0)),u=Math.floor(n/86400),i=Math.floor(n%86400/3600),O=Math.floor(n%3600/60);if(u>0)return`${u}d ${i}h`;if(i>0)return`${i}h ${O}m`;return`${O}m ${n%60}s`}function EI(I){let n=String(I.level||"info").toLowerCase(),u=n==="error"?"#f87171":n==="warn"?"#fbbf24":"#94a3b8",i=n==="error"?"rgba(239,68,68,0.16)":n==="warn"?"rgba(245,158,11,0.16)":"rgba(56,189,248,0.12)",O=n==="error"?"#fca5a5":n==="warn"?"#fcd34d":"#7dd3fc",$="";try{$=new Date(I.timestamp).toLocaleTimeString("en-GB",{hour12:!1})}catch{$=String(I.timestamp||"").slice(11,19)}return`<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${h($)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${i};color:${O};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${h(n)}</span>
      <span style="color:${n==="info"?"#e2e8f0":u};white-space:pre-wrap;word-break:break-word;flex:1;">${h(I.message||"")}</span>
    </div>`}function r1(I){let n=Array.isArray(I.serverLogs)?I.serverLogs:[],u=I.serverLogsLevel||"all",i=(I.serverLogsQuery||"").trim().toLowerCase(),O=Boolean(I.serverLogsLive),$=I.serverLogsMeta||null,f=n.filter((H)=>{if(u!=="all"&&String(H.level||"info").toLowerCase()!==u)return!1;if(i&&!String(H.message||"").toLowerCase().includes(i))return!1;return!0}),k=[{value:"all",label:`All (${n.length})`},{value:"info",label:"Info"},{value:"warn",label:"Warn"},{value:"error",label:"Error"}];return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${O?"badge-success":"badge-muted"}">${O?"LIVE · 2.5s":"PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${$?`Uptime ${h(HI($.uptimeSec))} · RAM ${h(String($.memoryMb??"-"))} MB · ${h(String($.totalBuffered??n.length))} lines buffered (secrets redacted)`:"Authenticated live container stdout/stderr stream — no SSH needed"}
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
          ${f.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${I.serverLogsLoading?"Loading server logs...":n.length===0?'Click "Start Live" or "Refresh" to load live zwush-core logs.':"No log lines match your filter."}</div>`:f.map(EI).join("")}
        </div>
      </div>
    `}function a1(I){let n=I.hiveEventSale||{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},u=Array.isArray(n.itemNames)?n.itemNames:[],i=n.itemDisplayPrices&&typeof n.itemDisplayPrices==="object"?n.itemDisplayPrices:{},O=new Set(u.map((V)=>String(V).toLowerCase())),$=Array.isArray(I.adminHiveItems)&&I.adminHiveItems.length>0?I.adminHiveItems.filter((V)=>V.active):Array.isArray(I.catalogItems)?I.catalogItems:[],f=new Map($.map((V)=>[String(V.name||"").toLowerCase(),V])),k=String(I.hiveSaleSearch||"").trim().toLowerCase(),H=k?$.filter((V)=>String(V.name||"").toLowerCase().includes(k)):$,z=["Hive Christmas Sale","Block Friday Sale","Hive Summer Sale","Hive Halloween Sale"],y=[20,25,33,50],E=Math.max(0,Math.min(80,Math.round(Number(n.discountPercent)||0)));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Sale (Display Harga Normal &amp; Diskon Event)</h3>
              <span class="badge ${n.enabled&&u.length>0?"badge-warning":"badge-muted"}">
                ${n.enabled&&u.length>0?`LIVE · -${E}% (${u.length} item)`:"OFF"}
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
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${h(n.eventName||"Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${z.map((V)=>`<button type="button" data-hive-sale-preset-name="${h(V)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${h(V)}</button>`).join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${E}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${y.map((V)=>`<button type="button" data-hive-sale-preset-pct="${V}" class="btn btn-sm ${E===V?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${V}%</button>`).join("")}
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
                       ${u.map((V)=>{let N=f.get(String(V).toLowerCase())||null,A=N?.tokenCost??null,Y=Number(N?.originalPrice)||0,W=Number(N?.rupiahPrice)||0,J=Y>0&&E>0&&E<80?Math.round(Y/(1-E/100)/1000)*1000:Y,K=i[V]??i[Object.keys(i).find((Z)=>Z.toLowerCase()===V.toLowerCase())||""]??"";return`
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${h(V)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${A!==null?`Synced: ${A} tok · `:""}${W>0?`Real Zwush: ${q(W)}`:"Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${h(V)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${K!==""&&Number(K)>0?Number(K):""}"
                                         placeholder="${J>0?`Auto ${J}`:"Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${h(V)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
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
            ${H.length===0?'<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>':H.slice(0,60).map((V)=>{let N=O.has(String(V.name||"").toLowerCase());return`<button type="button" data-hive-sale-toggle-item="${h(V.name)}" class="btn btn-sm ${N?"btn-primary":"btn-secondary"}" style="font-size:11px;padding:4px 9px;">${N?"✓ ":"+ "}${h(V.displayName||V.name)}</button>`}).join("")}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Kosongkan Harga Normal untuk hitung otomatis dari % event. Harga jual asli QRIS tetap dari backend (tidak pernah diubah).
          </span>
          <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Diskon Event</button>
        </div>
      </div>
    `}var t1=[{key:"catalog",label:"Catalog & Accounts"},{key:"promos",label:"Theme & Promos"},{key:"controls",label:"Store Controls"},{key:"system",label:"Logs & Security"}];function NI(I){let{state:n}=I,u=n.storeSubTab||"catalog",i=u==="promos"?`
              ${s1(n)}
              ${a1(n)}
              <div class="grid-2">
                ${p1(n)}
                ${c1(n)}
              </div>
              ${R1(n)}
            `:u==="controls"?d1(n):u==="system"?`
              ${r1(n)}
              ${m1(n)}
            `:`
              ${B1(n)}
              ${l1(n)}
              ${o1(n)}
            `;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Store &amp; Settings</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Catalog, gift accounts, seasonal themes, promos, live Docker logs &amp; security</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${Q.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="store-subtabs" role="tablist" aria-label="Store sections">
          ${t1.map((O)=>{let $=u===O.key;return`<button type="button" role="tab" aria-selected="${$?"true":"false"}" data-store-subtab="${O.key}" class="subtab-pill ${$?"is-active":""}">${h(O.label)}</button>`}).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
          ${i}
        </div>
      </div>
    `}function e1(I){w(`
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
        `,async(n)=>{let u=n.querySelector("#ms-login-status");try{let i=await C("/api/accounts/login",{});if(!n.isConnected)return;let O=i.fullUrl||i.verificationUri||"https://www.microsoft.com/link",$=typeof i.loginBrowserUrl==="string"&&i.loginBrowserUrl?i.loginBrowserUrl:"";u.innerHTML=`
                  ${$?`<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${h($)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`:""}
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${h(i.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${h(O)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${$?"btn-secondary":"btn-primary"}">${$?"Direct Microsoft Link (Exposes Own IP)":"Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,n.querySelector("#btn-copy-proxied-url")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText($),X("Proxied login link copied","success")}catch{X("Copy failed; open link directly","warning")}}),n.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.userCode||""),X("Device code copied","success")}catch{X("Copy failed; select code manually","warning")}}),n.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await g(I),I.render(),F(),X("Accounts refreshed","success")})}catch(i){if(!n.isConnected)return;u.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${h(i?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function $I(I,n){let u=Boolean(I),i=I?.discountType||"PERCENT",O=I?Boolean(I.active):!0,$=U0(I?.expiresAt),f=`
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
            ${d({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:i,action:"v-type"})}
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
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${h($)}" />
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
    `;w(f,(k)=>{let H=k.querySelector("#v-val-label");s(k,"v-type",(z)=>{if(i=z,H)H.textContent=i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),k.querySelector("#v-active-switch")?.addEventListener("click",(z)=>{O=!O,z.currentTarget.setAttribute("aria-checked",O?"true":"false")}),k.querySelector("#voucher-modal-form")?.addEventListener("submit",async(z)=>{z.preventDefault();let y=k.querySelector("#v-code").value.trim().toUpperCase(),E=Number(k.querySelector("#v-val").value),V=k.querySelector("#v-max").value.trim(),N=k.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(y)){X("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(i==="PERCENT"&&(E<1||E>90)){X("Percentage discount must be 1–90%","error");return}if(i==="FLAT"&&E<1000){X("Flat discount must be at least Rp 1.000","error");return}let A={discountType:i,discountValue:E,maxUses:V?Number(V):null,expiresAt:N?new Date(N).toISOString():null},Y=k.querySelector("#v-submit");Y.disabled=!0;try{if(u)await n0(`/api/vouchers/${encodeURIComponent(y)}`,{...A,active:O}),X(`Updated voucher ${y}`,"success");else await C("/api/vouchers",{code:y,...A}),X(`Created voucher ${y}`,"success");F(),await g(n),n.render()}catch(W){X(W?.message||"Failed saving voucher","error"),Y.disabled=!1}})})}function hI(I,n){let u=Boolean(I),i=I?.actionType||"NONE",O=I?Boolean(I.enabled):!0,$=I?.imageUrl?"url":"upload",f=null,k=[{value:"NONE",label:"None (Display only)"},{value:"EVENT_SALE",label:"Scroll ke Etalase Diskon Event"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],H=(n.state.catalogItems||[]).map((y)=>({value:y.name,label:`${y.name} (${y.tokenCost} tok)`})),z=`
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
            ${x({id:"b-action-type",options:k,value:i,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${h(I?.actionValue||"")}" placeholder="${i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher"}" ${i==="EVENT_SALE"||i==="NONE"?"disabled":""} />
            ${H.length>0?`<div id="b-item-picker-wrap" style="display:${i==="ITEM"?"block":"none"};margin-top:4px;">
                         ${x({id:"b-item-picker",options:H,value:I?.actionValue||H[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${u?"(leave blank to keep current)":"(required)"}</span>
            ${d({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:$,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${$==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${$==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${h(I?.imageUrl||"")}" placeholder="https://..." />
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
    `;w(z,(y)=>{let E=y.querySelector("#b-item-picker-wrap"),V=y.querySelector("#b-action-val"),N=y.querySelector("#b-img-upload-box"),A=y.querySelector("#b-img-url-box"),Y=l(y,(W,J)=>{if(W==="set-banner-act"){if(i=J,E)E.style.display=i==="ITEM"?"block":"none";if(V){let K=i==="NONE"||i==="EVENT_SALE";if(V.disabled=K,V.placeholder=i==="EVENT_SALE"?"Otomatis scroll ke Etalase Diskon Event":"Item name / URL / voucher",K)V.value=""}}else if(W==="pick-banner-item"&&V)V.value=J});return s(y,"b-img-mode",(W)=>{if($=W,N)N.style.display=$==="upload"?"block":"none";if(A)A.style.display=$==="url"?"block":"none"}),y.querySelector("#b-img-file")?.addEventListener("change",async(W)=>{let J=W.target.files?.[0];if(!J){f=null;return}try{f=await Rn(J),X(`Image ready (${Math.round(J.size/1024)} KB)`,"info")}catch(K){f=null,W.target.value="",X(K?.message||"Invalid image","error")}}),y.querySelector("#b-enabled-switch")?.addEventListener("click",(W)=>{O=!O,W.currentTarget.setAttribute("aria-checked",O?"true":"false")}),y.querySelector("#banner-modal-form")?.addEventListener("submit",async(W)=>{W.preventDefault();let J={title:y.querySelector("#b-title").value.trim(),subtitle:y.querySelector("#b-subtitle").value.trim()||null,badge:y.querySelector("#b-badge").value.trim()||null,ctaLabel:y.querySelector("#b-cta").value.trim()||null,actionType:i,actionValue:i==="NONE"||i==="EVENT_SALE"?null:V.value.trim()||null,sortOrder:Number(y.querySelector("#b-sort").value)||0,enabled:O};if($==="upload"){if(f)J.imageBase64=f.imageBase64,J.imageMimetype=f.imageMimetype;else if(!u){X("Please upload a banner image or switch to HTTPS URL","error");return}}else{let Z=y.querySelector("#b-img-url").value.trim();if(Z)J.imageUrl=Z;else if(!u){X("Please enter an https:// image URL","error");return}}let K=y.querySelector("#b-submit");K.disabled=!0;try{if(u)await n0(`/api/banners/${encodeURIComponent(I.id)}`,J),X("Banner updated","success");else await C("/api/banners",J),X("Banner created","success");F(),await g(n),n.render()}catch(Z){X(Z?.message||"Failed saving banner","error"),K.disabled=!1}}),Y})}async function nu(I){let{state:n}=I;if(!("serviceWorker"in navigator)||!("PushManager"in window)){X("Web Push is not supported in this browser","error");return}n.pushBusy=!0,I.render();try{let u=await navigator.serviceWorker.ready,i=await u.pushManager.getSubscription();if(i){let O=i.endpoint;await i.unsubscribe();let $=n.pushSubscriptions.find((f)=>f.endpoint===O);if($)await W0(`/api/admin/push/subscriptions/${encodeURIComponent($.id)}`);n.localPushEndpoint=null,X("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){X("Notification permission denied by browser","warning");return}let $=n.vapid?.publicKey;if(!$){X("VAPID public key is not configured on backend","error");return}let f=await u.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:w1($)}),k=fI(f.getKey("p256dh")),H=fI(f.getKey("auth"));await C("/api/admin/push/subscribe",{endpoint:f.endpoint,keys:{p256dh:k,auth:H},deviceLabel:v1(),userAgent:navigator.userAgent}),n.localPushEndpoint=f.endpoint,X("Web Push enabled on this device","success")}await g(I)}catch(u){X(u?.message||"Push subscription update failed","error")}finally{n.pushBusy=!1,I.render()}}async function Iu(I,n,u){let i=u.state.accounts.find((O)=>O.id===I);if(!i)return;if(n==="refresh"){try{await C(`/api/accounts/${encodeURIComponent(I)}/refresh`,{}),X(`Refreshed ${i.gamertag}`,"success"),await g(u),u.render()}catch(O){X(O?.message||`Failed refreshing ${i.gamertag}`,"error")}return}if(n==="toggle"){let O=i.status==="DISABLED"?"ACTIVE":"DISABLED";try{await n0(`/api/accounts/${encodeURIComponent(I)}`,{status:O}),X(`${i.gamertag} set to ${O}`,"success"),await g(u),u.render()}catch($){X($?.message||"Failed updating account status","error")}return}if(n==="retire"){R({title:`Archive ${i.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:O})=>{await C(`/api/accounts/${encodeURIComponent(I)}/retire`,O?{note:O}:{}),X(`${i.gamertag} archived (RETIRED)`,"info"),await g(u),u.render()}});return}if(n==="ban")R({title:`Ban ${i.gamertag} (BANNED)?`,message:`Marks ${i.gamertag} BANNED, zeros its token balance (${i.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:O})=>{await C(`/api/accounts/${encodeURIComponent(I)}/ban`,O?{note:O}:{}),X(`${i.gamertag} marked BANNED`,"info"),await g(u),u.render()}})}function AI(I,n){let u=I.querySelector("#store-view-root");if(!u)return()=>{};u.querySelectorAll("[data-store-subtab]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-store-subtab")||"catalog";if(N===(n.state.storeSubTab||"catalog"))return;n.state.storeSubTab=N,n.pushHistoryState?.(),n.render()})});let i=()=>{let V=h0(n.state),N=t0(V),A=u.querySelector("#lg-url-preview");if(A)A.textContent=N;let Y=u.querySelector("#btn-lg-open");if(Y)Y.setAttribute("href",N)},O=l(u,(V,N)=>{let A=h0(n.state);if(V==="lg-set-item"){A.itemName=N||"",A._itemEdited=!0;let Y=u.querySelector("#lg-item-input");if(Y)Y.value=A.itemName;i()}else if(V==="lg-set-banner")A.bannerId=N||"1",i();else if(V==="lg-set-category")A.category=N||"",i();else if(V==="lg-set-sort")A.sort=N||"",i();else if(V==="lg-set-voucher"){A.voucherCode=N||"";let Y=u.querySelector("#lg-voucher-input");if(Y)Y.value=A.voucherCode;i()}});s(u,"lg-mode",(V)=>{let N=h0(n.state);N.targetMode=V||"ITEM",n.render()}),u.querySelector("#lg-item-search")?.addEventListener("input",(V)=>{let N=h0(n.state),A=V.target.selectionStart,Y=V.target.selectionEnd;N.itemSearch=V.target.value,n.render();let W=I.querySelector("#lg-item-search");if(W){if(W.focus(),A!==null&&Y!==null)W.setSelectionRange(A,Y)}}),u.querySelector("#lg-item-input")?.addEventListener("input",(V)=>{let N=h0(n.state);N.itemName=V.target.value,N._itemEdited=!0,i()}),u.querySelector("#lg-search-input")?.addEventListener("input",(V)=>{let N=h0(n.state);N.searchQuery=V.target.value,i()}),u.querySelector("#lg-voucher-input")?.addEventListener("input",(V)=>{let N=h0(n.state);N.voucherCode=V.target.value,i()}),u.querySelector("#lg-switch-checkout")?.addEventListener("click",()=>{let V=h0(n.state);V.openCheckout=!V.openCheckout,n.render()}),u.querySelector("#btn-lg-copy")?.addEventListener("click",()=>{let V=t0(h0(n.state));OI(V,"Storefront link copied")}),u.querySelector("#btn-lg-reset")?.addEventListener("click",()=>{n.state.linkGen=yI(n.state),n.render()}),u.querySelectorAll("[data-copy-store-url]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-copy-store-url");if(N)OI(N,"Storefront link copied")})}),u.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await g(n),n.render(),X("Store settings synced","success")}catch(V){X(V?.message||"Refresh failed","error")}}),u.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{n.state.accountsRefreshing=!0,n.render();try{let V=await C("/api/accounts/refresh-all?includeArchived=true",{});X(`Refreshed ${V.refreshed??0} account(s)${V.failed?` (${V.failed} failed)`:""}`,"success"),await g(n)}catch(V){X(V?.message||"Account refresh failed","error")}finally{n.state.accountsRefreshing=!1,n.render()}}),u.querySelector("#btn-add-account")?.addEventListener("click",()=>{e1(n)}),u.querySelector("#switch-show-archived")?.addEventListener("click",()=>{n.state.showArchivedAccounts=!n.state.showArchivedAccounts,n.render()}),u.querySelectorAll("[data-acc-act]").forEach((V)=>{V.addEventListener("click",()=>{Iu(V.getAttribute("data-acc-id"),V.getAttribute("data-acc-act"),n)})}),u.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let V=!n.state.maintenance?.active,N=u.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let A=await C("/api/admin/maintenance",{active:V,reason:N});n.state.maintenance=A.maintenance,n.render(),X(`Maintenance mode ${V?"ON":"OFF"}`,V?"warning":"success")}catch(A){X(A?.message||"Failed updating maintenance","error")}}),u.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let V=Boolean(n.state.maintenance?.active),N=u.querySelector("#input-maint-reason")?.value.trim()||"";try{let A=await C("/api/admin/maintenance",{active:V,reason:N});n.state.maintenance=A.maintenance,n.render(),X("Maintenance reason saved","success")}catch(A){X(A?.message||"Failed saving reason","error")}});let $=async(V)=>{let N=Math.trunc(Number(V));if(!Number.isFinite(N)||N<0||N>90){X("Discount must be 0% to 90%","error");return}try{let A=await C("/api/vouchers/discount",{percent:N});n.state.globalDiscount=Number(A.discountPercent??N),n.render(),X(`Global discount set to ${n.state.globalDiscount}%`,"success")}catch(A){X(A?.message||"Failed setting discount","error")}};u.querySelectorAll("[data-pill-action='set-discount']").forEach((V)=>{V.addEventListener("click",()=>{$(V.getAttribute("data-pill-val"))})}),u.querySelector("#form-custom-discount")?.addEventListener("submit",(V)=>{V.preventDefault();let N=u.querySelector("#input-custom-discount")?.value;$(N)}),u.querySelector("#btn-sync-catalog")?.addEventListener("click",async(V)=>{let N=V.currentTarget;N.disabled=!0;try{let A=await D("/api/catalog/sync");X(A.message||"Catalog sync started","success")}catch(A){X(A?.message||"Catalog sync failed","error")}finally{N.disabled=!1}}),u.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(V)=>{let N=V.currentTarget;N.disabled=!0;try{await C("/api/catalog/sync-marketplace",{}),X("Marketplace images enriched","success"),await g(n),n.render()}catch(A){X(A?.message||"Marketplace sync failed","error")}finally{N.disabled=!1}}),u.querySelector("#btn-new-voucher")?.addEventListener("click",()=>$I(null,n)),u.querySelectorAll("[data-voucher-edit]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-voucher-edit"),A=n.state.vouchers.find((Y)=>Y.code===N);if(A)$I(A,n)})}),u.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((V)=>{V.addEventListener("click",async()=>{let N=V.getAttribute("data-voucher-code"),A=n.state.vouchers.find((Y)=>Y.code===N);if(!A)return;try{await n0(`/api/vouchers/${encodeURIComponent(N)}`,{active:!A.active}),X(`Voucher ${N} ${!A.active?"activated":"deactivated"}`,"success"),await g(n),n.render()}catch(Y){X(Y?.message||"Failed toggling voucher","error")}})}),u.querySelectorAll("[data-voucher-del]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-voucher-del");R({title:`Delete Voucher ${N}?`,message:`Permanently deletes voucher ${N} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await W0(`/api/vouchers/${encodeURIComponent(N)}`),X(`Voucher ${N} deleted`,"info"),await g(n),n.render()}})})}),u.querySelector("#btn-new-banner")?.addEventListener("click",()=>hI(null,n)),u.querySelectorAll("[data-banner-edit]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-banner-edit"),A=n.state.banners.find((Y)=>Y.id===N);if(A)hI(A,n)})}),u.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((V)=>{V.addEventListener("click",async()=>{let N=V.getAttribute("data-banner-id"),A=n.state.banners.find((Y)=>Y.id===N);if(!A)return;try{await n0(`/api/banners/${encodeURIComponent(N)}`,{enabled:!A.enabled}),X(`Banner "${A.title}" ${!A.enabled?"enabled":"disabled"}`,"success"),await g(n),n.render()}catch(Y){X(Y?.message||"Failed updating banner","error")}})}),u.querySelectorAll("[data-banner-del]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-banner-del"),A=n.state.banners.find((Y)=>Y.id===N);R({title:`Delete Banner "${A?.title||N}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await W0(`/api/banners/${encodeURIComponent(N)}`),X("Banner deleted","info"),await g(n),n.render()}})})}),u.querySelector("#switch-store-theme")?.addEventListener("click",()=>{Zn(F0()==="light"?"dark":"light"),n.render()}),u.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{n.lockVault()}),u.querySelector("#form-change-pin")?.addEventListener("submit",async(V)=>{V.preventDefault();let N=u.querySelector("#pin-current").value.trim(),A=u.querySelector("#pin-next").value.trim(),Y=u.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(N)||!/^\d{4,8}$/.test(A)){X("PIN must be 4 to 8 digits","error");return}if(A!==Y){X("New PIN and confirmation do not match","error");return}let W=u.querySelector("#btn-change-pin");W.disabled=!0;try{await C("/api/admin/auth/change-pin",{currentPin:N,newPin:A}),X("Admin PIN updated (session renewed)","success"),u.querySelector("#form-change-pin").reset()}catch(J){X(J?.message||"Failed changing PIN","error")}finally{W.disabled=!1}}),u.querySelector("#switch-push-device")?.addEventListener("click",()=>{nu(n)}),u.querySelectorAll("[data-push-del]").forEach((V)=>{V.addEventListener("click",async()=>{let N=V.getAttribute("data-push-del");try{await W0(`/api/admin/push/subscriptions/${encodeURIComponent(N)}`),X("Removed push subscription","info"),await g(n),n.render()}catch(A){X(A?.message||"Failed removing subscription","error")}})}),u.querySelector("#btn-send-test-push")?.addEventListener("click",async(V)=>{let N=V.currentTarget;N.disabled=!0;try{let A=await C("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});X(`Test push dispatched (${A.sent??0} sent, ${A.failed??0} failed)`,"success")}catch(A){X(A?.message||"Failed sending test push","error")}finally{N.disabled=!1}}),u.querySelectorAll("[data-sf-theme-event]").forEach((V)=>{V.addEventListener("click",async()=>{let N=V.getAttribute("data-sf-theme-event")||"default",A=n.state.storefrontTheme?.fxEnabled!==!1;try{let Y=await C("/api/admin/theme",{event:N,fxEnabled:A});n.state.storefrontTheme=Y.theme||{event:N,fxEnabled:A},n.render(),X(`Storefront theme set to ${N.toUpperCase()}`,"success")}catch(Y){X(Y?.message||"Failed updating storefront theme","error")}})}),u.querySelector("#switch-sf-theme-fx")?.addEventListener("click",async()=>{let V=n.state.storefrontTheme?.event||"default",N=n.state.storefrontTheme?.fxEnabled===!1;try{let A=await C("/api/admin/theme",{event:V,fxEnabled:N});n.state.storefrontTheme=A.theme||{event:V,fxEnabled:N},n.render(),X(`Storefront particle FX ${N?"enabled":"disabled"}`,"success")}catch(A){X(A?.message||"Failed updating particle FX setting","error")}}),u.querySelector("#btn-new-minecoin")?.addEventListener("click",()=>zI(null,n)),u.querySelectorAll("[data-mc-edit]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-mc-edit"),A=(n.state.minecoinProducts||[]).find((Y)=>Y.id===N);if(A)zI(A,n)})}),u.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((V)=>{V.addEventListener("click",async()=>{let N=V.getAttribute("data-mc-id"),A=(n.state.minecoinProducts||[]).find((W)=>W.id===N);if(!A)return;let Y=!(A.active&&A.availabilityStatus==="AVAILABLE");try{await n0(`/api/admin/catalog/minecoins/${encodeURIComponent(N)}`,{active:Y,availabilityStatus:Y?"AVAILABLE":"HIDDEN"}),X(`Minecoins "${A.name}" ${Y?"published":"hidden"}`,"success"),await g(n),n.render()}catch(W){X(W?.message||"Failed toggling Minecoins product","error")}})}),u.querySelectorAll("[data-mc-del]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-mc-del"),A=(n.state.minecoinProducts||[]).find((Y)=>Y.id===N);R({title:`Delete Minecoins "${A?.name||N}"?`,message:"Permanently deletes this custom Minecoins product and any uploaded image.",confirmLabel:"Delete Product",confirmTone:"btn-danger",onConfirm:async()=>{await W0(`/api/admin/catalog/minecoins/${encodeURIComponent(N)}`),X("Minecoins product deleted","info"),await g(n),n.render()}})})}),s(u,"hive-cat-filter",(V)=>{n.state.hiveCatalogFilter=V||"ALL",n.state.hiveCatalogPage=1,n.markPanelChange?.("hive-archive-list"),n.render()}),u.querySelector("#input-hive-catalog-search")?.addEventListener("input",(V)=>{let N=V.target.selectionStart,A=V.target.selectionEnd;n.state.hiveCatalogSearch=V.target.value,n.state.hiveCatalogPage=1,n.render();let Y=I.querySelector("#input-hive-catalog-search");if(Y){if(Y.focus(),N!==null&&A!==null)Y.setSelectionRange(N,A)}}),E0(u,"hive-cat-page",(V)=>{n.state.hiveCatalogPage=V,n.markPanelChange?.("hive-archive-list"),n.render()}),E0(u,"vouchers-page",(V)=>{n.state.vouchersPage=V,n.markPanelChange?.("vouchers-list"),n.render()}),E0(u,"accounts-page",(V)=>{n.state.accountsPage=V,n.markPanelChange?.("accounts-list"),n.render()}),u.querySelectorAll("[data-hive-item-edit]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-hive-item-edit"),A=(n.state.adminHiveItems||[]).find((Y)=>Y.id===N);if(A)uu(A,n)})});let f=null,k=!1,H=!1,z=()=>{let V=u.querySelector("#server-logs-terminal"),N=u.querySelector("#logs-meta-line"),A=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],Y=n.state.serverLogsLevel||"all",W=(n.state.serverLogsQuery||"").trim().toLowerCase(),J=A.filter((K)=>{if(Y!=="all"&&String(K.level||"info").toLowerCase()!==Y)return!1;if(W&&!String(K.message||"").toLowerCase().includes(W))return!1;return!0});if(N&&n.state.serverLogsMeta){let K=n.state.serverLogsMeta;N.textContent=`Uptime ${HI(K.uptimeSec)} · RAM ${K.memoryMb??"-"} MB · ${K.totalBuffered??A.length} lines buffered (secrets redacted)`}if(V){let K=V.scrollHeight-V.scrollTop-V.clientHeight<48;if(V.innerHTML=J.length===0?`<div style="color:#64748b;padding:24px 8px;text-align:center;">${A.length===0?"No log entries buffered yet.":"No log lines match your filter."}</div>`:J.map(EI).join(""),K)V.scrollTop=V.scrollHeight}},y=async({incremental:V=!1}={})=>{if(k||H)return;H=!0;try{let N=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[],A=V&&N.length>0?N[N.length-1].id||0:0,Y=new URLSearchParams({limit:"300"});if(A>0)Y.set("after",String(A));let W=await D(`/api/admin/logs?${Y.toString()}`);if(k)return;let J=Array.isArray(W.logs)?W.logs:[];if(V&&A>0){if(J.length>0){let K=[...N,...J];n.state.serverLogs=K.length>600?K.slice(K.length-600):K}}else n.state.serverLogs=J;n.state.serverLogsMeta={latestId:W.latestId||0,totalBuffered:W.totalBuffered??n.state.serverLogs.length,uptimeSec:W.uptimeSec??0,memoryMb:W.memoryMb??0},n.state.serverLogsError=null,n.state.serverLogsLoading=!1,z()}catch(N){if(!k){if(n.state.serverLogsLoading=!1,n.state.serverLogsError=N?.message||"Failed loading live server logs",n.state.serverLogsLive=!1,f)clearInterval(f),f=null;n.render()}}finally{H=!1}};if(n.state.serverLogsLive)y({incremental:n.state.serverLogs.length>0}),f=setInterval(()=>{if(document.visibilityState==="visible")y({incremental:!0})},2500);s(u,"logs-level",(V)=>{n.state.serverLogsLevel=V||"all",n.render()}),u.querySelector("#input-logs-search")?.addEventListener("input",(V)=>{n.state.serverLogsQuery=V.target.value,z()}),u.querySelector("#btn-logs-toggle-live")?.addEventListener("click",()=>{if(n.state.serverLogsLive=!n.state.serverLogsLive,n.state.serverLogsError=null,n.state.serverLogsLive&&n.state.serverLogs.length===0)n.state.serverLogsLoading=!0;n.render()}),u.querySelector("#btn-logs-refresh")?.addEventListener("click",async()=>{if(n.state.serverLogsLoading=!0,n.state.serverLogsError=null,await y({incremental:!1}),!k)n.render()}),u.querySelector("#btn-logs-copy")?.addEventListener("click",async()=>{let V=Array.isArray(n.state.serverLogs)?n.state.serverLogs:[];if(V.length===0){X("No logs to copy","info");return}let N=V.map((Y)=>`[${Y.timestamp}] [${String(Y.level||"info").toUpperCase()}] ${Y.message}`).join(`
`),A=await copyText(N);X(A?`Copied ${V.length} log line(s)`:"Clipboard blocked",A?"success":"error")}),u.querySelector("#btn-logs-clear")?.addEventListener("click",async()=>{try{if(await C("/api/admin/logs/clear",{}),n.state.serverLogs=[],n.state.serverLogsMeta)n.state.serverLogsMeta.totalBuffered=0;X("Server log buffer cleared","info"),n.render()}catch(V){X(V?.message||"Failed clearing server logs","error")}});let E=()=>{if(!n.state.hiveEventSale)n.state.hiveEventSale={enabled:!1,showShowcase:!0,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null};if(n.state.hiveEventSale.showShowcase===void 0)n.state.hiveEventSale.showShowcase=!0;if(!n.state.hiveEventSale.itemDisplayPrices||typeof n.state.hiveEventSale.itemDisplayPrices!=="object")n.state.hiveEventSale.itemDisplayPrices={};return n.state.hiveEventSale};return u.querySelector("#switch-hive-sale-enabled")?.addEventListener("click",()=>{let V=E();V.enabled=!V.enabled,n.render()}),u.querySelector("#switch-hive-sale-showcase")?.addEventListener("click",()=>{let V=E();V.showShowcase=V.showShowcase===!1,n.render()}),u.querySelector("#input-hive-sale-name")?.addEventListener("input",(V)=>{E().eventName=V.target.value}),u.querySelector("#input-hive-sale-subtitle")?.addEventListener("input",(V)=>{E().showcaseSubtitle=V.target.value}),u.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click",()=>{E().showcaseSubtitle="",n.render()}),u.querySelector("#input-hive-sale-pct")?.addEventListener("input",(V)=>{let N=Math.max(0,Math.min(80,Math.round(Number(V.target.value)||0)));E().discountPercent=N}),u.querySelectorAll("[data-hive-sale-preset-name]").forEach((V)=>{V.addEventListener("click",()=>{E().eventName=V.getAttribute("data-hive-sale-preset-name")||"Hive Event Sale",n.render()})}),u.querySelectorAll("[data-hive-sale-preset-pct]").forEach((V)=>{V.addEventListener("click",()=>{E().discountPercent=Number(V.getAttribute("data-hive-sale-preset-pct"))||33,n.render()})}),u.querySelector("#input-hive-sale-search")?.addEventListener("input",(V)=>{let N=V.target.selectionStart,A=V.target.selectionEnd;n.state.hiveSaleSearch=V.target.value,n.render();let Y=I.querySelector("#input-hive-sale-search");if(Y){if(Y.focus(),N!==null&&A!==null)Y.setSelectionRange(N,A)}}),u.querySelectorAll("[data-hive-sale-item-price]").forEach((V)=>{V.addEventListener("input",(N)=>{let A=V.getAttribute("data-hive-sale-item-price")||"";if(!A)return;let Y=E(),W=Math.round(Number(N.target.value)||0);if(W>=1000)Y.itemDisplayPrices[A]=W;else delete Y.itemDisplayPrices[A]})}),u.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click",()=>{let V=E(),A=(Array.isArray(n.state.adminHiveItems)&&n.state.adminHiveItems.length>0?n.state.adminHiveItems.filter((J)=>J.active):n.state.catalogItems||[]).filter((J)=>/\b(rank|upgrade)\b/i.test(String(J.name||""))||String(J.categoryId||"").toLowerCase()==="rank").map((J)=>J.name),Y=new Set((V.itemNames||[]).map((J)=>J.toLowerCase())),W=[...V.itemNames||[]];for(let J of A)if(!Y.has(J.toLowerCase()))W.push(J),Y.add(J.toLowerCase());V.itemNames=W,n.render()}),u.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click",()=>{let V=E();V.itemNames=[],V.itemDisplayPrices={},n.render()}),u.querySelectorAll("[data-hive-sale-toggle-item]").forEach((V)=>{V.addEventListener("click",()=>{let N=V.getAttribute("data-hive-sale-toggle-item")||"";if(!N)return;let A=E(),Y=Array.isArray(A.itemNames)?[...A.itemNames]:[],W=Y.findIndex((J)=>J.toLowerCase()===N.toLowerCase());if(W>=0)Y.splice(W,1),delete A.itemDisplayPrices[N];else Y.push(N);A.itemNames=Y,n.render()})}),u.querySelector("#btn-save-hive-sale")?.addEventListener("click",async(V)=>{let N=V.currentTarget,A=E(),Y=(u.querySelector("#input-hive-sale-name")?.value||A.eventName||"Hive Event Sale").trim(),W=String(u.querySelector("#input-hive-sale-subtitle")?.value??A.showcaseSubtitle??"").trim().slice(0,180),J=Math.max(0,Math.min(80,Math.round(Number(u.querySelector("#input-hive-sale-pct")?.value??A.discountPercent)||0))),K={};u.querySelectorAll("[data-hive-sale-item-price]").forEach((Z)=>{let G=Z.getAttribute("data-hive-sale-item-price")||"",U=Math.round(Number(Z.value)||0);if(G&&U>=1000)K[G]=U}),N.disabled=!0;try{let Z=await C("/api/admin/hive-sale",{enabled:Boolean(A.enabled),showShowcase:A.showShowcase!==!1,eventName:Y||"Hive Event Sale",showcaseSubtitle:W,discountPercent:J,itemNames:Array.isArray(A.itemNames)?A.itemNames:[],itemDisplayPrices:K});n.state.hiveEventSale=Z.hiveSale||{...A,showShowcase:A.showShowcase!==!1,eventName:Y,showcaseSubtitle:W,discountPercent:J,itemDisplayPrices:K},X(n.state.hiveEventSale.enabled?`Hive Event Sale aktif: ${Y} (-${J}%)`:"Hive Event Sale dinonaktifkan","success"),await g(n),n.render()}catch(Z){X(Z?.message||"Gagal menyimpan Hive Event Sale","error"),N.disabled=!1}}),()=>{if(k=!0,f)clearInterval(f),f=null;O()}}function zI(I,n){let u=Boolean(I),i=I?.availabilityStatus||"AVAILABLE",O=I?.imageUrl?"url":"upload",$=null,f=!1,k=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Storefront)"},{value:"HIDDEN",label:"HIDDEN (Draft / Disabled)"}],H=`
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
            ${x({id:"mc-status-select",options:k,value:i,action:"mc-set-status"})}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${h(I?.description||"")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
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
    `;w(H,(z)=>{let y=l(z,(E,V)=>{if(E==="mc-set-status")i=V||"AVAILABLE"});s(z,"mc-img-mode",(E)=>{O=E,z.querySelector("#mc-img-upload-box").style.display=E==="upload"?"flex":"none",z.querySelector("#mc-img-url-box").style.display=E==="url"?"block":"none"}),z.querySelector("#btn-mc-clear-img")?.addEventListener("click",()=>{f=!0,$=null;let E=z.querySelector("#mc-img-url");if(E)E.value="";z.querySelector("#mc-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>'}),z.querySelector("#mc-img-file")?.addEventListener("change",async(E)=>{let V=E.target.files?.[0];if(!V)return;try{$=await Rn(V),f=!1,z.querySelector("#mc-img-preview").innerHTML=`<img src="${$.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(N){$=null,X(N?.message||"Invalid image file","error")}}),z.querySelector("#minecoin-modal-form")?.addEventListener("submit",async(E)=>{E.preventDefault();let V=z.querySelector("#mc-name").value.trim(),N=Math.trunc(Number(z.querySelector("#mc-amount").value)),A=Math.trunc(Number(z.querySelector("#mc-price").value)),Y=Math.max(0,Math.trunc(Number(z.querySelector("#mc-orig").value)||0)),W=z.querySelector("#mc-badge").value.trim()||null,J=Math.max(0,Math.trunc(Number(z.querySelector("#mc-sort").value)||0)),K=z.querySelector("#mc-desc").value.trim()||null;if(!V||N<1||A<1000){X("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required","error");return}let Z={name:V,minecoinAmount:N,originalPrice:Y,rupiahPrice:A,badge:W,description:K,sortOrder:J,availabilityStatus:i,active:i==="AVAILABLE"};if(f)Z.clearImage=!0;else if(O==="upload"&&$)Z.imageBase64=$.imageBase64,Z.imageMimetype=$.imageMimetype;else if(O==="url"){let U=z.querySelector("#mc-img-url").value.trim();if(U)Z.imageUrl=U}let G=z.querySelector("#mc-submit");G.disabled=!0;try{if(u)await n0(`/api/admin/catalog/minecoins/${encodeURIComponent(I.id)}`,Z),X(`Updated Minecoins "${V}"`,"success");else await C("/api/admin/catalog/minecoins",Z),X(`Created Minecoins "${V}"`,"success");y(),F(),await g(n),n.render()}catch(U){X(U?.message||"Failed saving Minecoins product","error"),G.disabled=!1}})})}function uu(I,n){let u=I.availabilityStatus||(I.active?"AVAILABLE":"EXPIRED"),i=I.customImageUrl?"url":"upload",O=null,$=!1,f=[{value:"AVAILABLE",label:"AVAILABLE (Live on Storefront)"},{value:"EXPIRED",label:"EXPIRED (Archived / Hidden on Web)"},{value:"SOLD_OUT",label:"SOLD OUT (Hidden on Web)"},{value:"HIDDEN",label:"HIDDEN (Hidden on Web)"}],k=`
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
          ${x({id:"hi-status-select",options:f,value:u,action:"hi-set-status"})}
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
            ${d({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:i,action:"hi-img-mode"})}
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
    `;w(k,(H)=>{let z=l(H,(y,E)=>{if(y==="hi-set-status")u=E||"AVAILABLE"});s(H,"hi-img-mode",(y)=>{i=y,H.querySelector("#hi-img-upload-box").style.display=y==="upload"?"flex":"none",H.querySelector("#hi-img-url-box").style.display=y==="url"?"block":"none"}),H.querySelector("#btn-hi-reset-img")?.addEventListener("click",()=>{$=!0,O=null;let y=H.querySelector("#hi-img-url");if(y)y.value="";H.querySelector("#hi-img-preview").innerHTML='<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>'}),H.querySelector("#hi-img-file")?.addEventListener("change",async(y)=>{let E=y.target.files?.[0];if(!E)return;try{O=await Rn(E),$=!1,H.querySelector("#hi-img-preview").innerHTML=`<img src="${O.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`}catch(V){O=null,X(V?.message||"Invalid image file","error")}}),H.querySelector("#hive-item-modal-form")?.addEventListener("submit",async(y)=>{y.preventDefault();let E={customName:H.querySelector("#hi-custom-name").value.trim()||null,customCategory:H.querySelector("#hi-custom-cat").value.trim()||null,customNote:H.querySelector("#hi-note").value.trim()||null,availabilityStatus:u,active:u==="AVAILABLE"};if($)E.clearCustomImage=!0;else if(i==="upload"&&O)E.imageBase64=O.imageBase64,E.imageMimetype=O.imageMimetype;else if(i==="url"){let N=H.querySelector("#hi-img-url").value.trim();if(N)E.customImageUrl=N;else if(I.customImageUrl)E.customImageUrl=null}let V=H.querySelector("#hi-submit");V.disabled=!0;try{await n0(`/api/admin/catalog/hive/${encodeURIComponent(I.id)}`,E),X(`Saved customization for "${I.name}"`,"success"),z(),F(),await g(n),n.render()}catch(N){X(N?.message||"Failed saving Hive item customization","error"),V.disabled=!1}})})}var iu=15000,Ou=1e4,_={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",mobileMenuOpen:!1,financeSubTab:"pnl",storeSubTab:"catalog",pushBanner:null,presence:{totalOnline:0,byStage:{browsing:0,checkout:0,qris:0,done:0,history:0},byDevice:{mobile:0,desktop:0},byStoreMode:{hive:0,minecoins:0},visitors:[],ttlSeconds:120,serverTime:null},presenceLoading:!1,presenceError:null,liveSubTab:"live",liveFilter:"ALL",liveRefreshMs:5000,visitorStats:null,visitorStatsRange:"24h",visitorStatsLoading:!1,visitorStatsError:null,visitorProfiles:null,visitorProfileFilter:"all",visitorProfileSearch:"",visitorProfilesLoading:!1,visitorProfilesError:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",orderVisibleCount:50,selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],serverLogs:[],serverLogsMeta:null,serverLogsLevel:"all",serverLogsQuery:"",serverLogsLive:!1,serverLogsLoading:!1,serverLogsError:null,hiveEventSale:{enabled:!1,eventName:"Hive Event Sale",discountPercent:33,itemNames:[],itemDisplayPrices:{},updatedAt:null},hiveSaleSearch:"",catalogItems:[],linkGen:{targetMode:"ITEM",itemName:"",itemSearch:"",bannerId:"",category:"",searchQuery:"",sort:"",voucherCode:"",openCheckout:!1},vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,brazilEraOnly:!1,activeChartIdx:null,calcTokenQty:5,calcBaseTokenPrice:20000,calcDiscountPercent:35,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:10,total:0,totalPages:1},txLoading:!1,opExpPage:1,ledgerEntries:[],ledgerPagination:{page:1,limit:10,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerMethodTab:"BRAZIL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1,orderPage:1,liveNowPage:1,liveFrequentPage:1,visitorProfilePage:1,hiveCatalogPage:1,vouchersPage:1,accountsPage:1},X0=null,WI=0,e0=null;function _n(I){try{let n=new URL(I,window.location.origin),u=n.pathname.replace(/\/+$/,"")||"/",i=n.searchParams.get("id"),O="home",$=null;if(u.startsWith("/orders"))O="orders";else if(u.startsWith("/live")||u.startsWith("/visitors"))O="live";else if(u.startsWith("/finance"))O="finance";else if(u.startsWith("/ledger")||u.startsWith("/inventory"))O="finance",$="ledger";else if(u.startsWith("/store")||u.startsWith("/settings"))O="store";return{tab:O,orderId:i,financeSubTab:$}}catch{return{tab:"home",orderId:null,financeSubTab:null}}}var Jn=!1,q0=0;function fu(I){return I==="home"?"/":`/${I}`}function $u(I=null){return{zwushVault:!0,tab:_.activeTab||"home",financeSubTab:_.financeSubTab||"pnl",liveSubTab:_.liveSubTab||"live",storeSubTab:_.storeSubTab||"catalog",orderFilter:_.orderFilter||"ALL",selectedOrderId:_.selectedOrderId||null,overlay:I}}function hu(I,n){if(!I||!n||!I.zwushVault||!n.zwushVault)return!1;return I.tab===n.tab&&I.financeSubTab===n.financeSubTab&&I.liveSubTab===n.liveSubTab&&I.storeSubTab===n.storeSubTab&&I.orderFilter===n.orderFilter&&I.selectedOrderId===n.selectedOrderId&&I.overlay===n.overlay}function nn(I=null,{replace:n=!1}={}){if(typeof window==="undefined"||!window.history?.pushState)return;let u=$u(I),i=fu(u.tab),O=window.history.state;if(n||I===null&&O?.zwushVault&&O.overlay){if(I===null&&O?.overlay==="modal")q0=0;window.history.replaceState(u,"",i);return}if(I==="modal"&&O?.zwushVault&&O.overlay==="menu"){q0=1,window.history.replaceState(u,"",i);return}if(I===null&&hu(O,u))return;if(I==="modal")q0+=1;window.history.pushState(u,"",i)}function R0(I){if(typeof window==="undefined"||!window.history?.back)return;let n=window.history.state;if(!n?.zwushVault||n.overlay!==I){if(I==="modal")q0=0;return}if(I==="modal"){let u=Math.max(1,q0);if(q0=0,Jn=!0,u>1&&typeof window.history.go==="function")window.history.go(-u);else window.history.back();return}Jn=!0,window.history.back()}async function K0({quiet:I=!1}={}){if(!_.authenticated)return;if(e0)return e0;return e0=(async()=>{try{let n=[$0(S)];if(_.activeTab==="live"||_.activeTab==="home")n.push(A0(S)),n.push(g0(S));if(_.activeTab==="home"&&!_.visitorProfiles)n.push(Y0(S));if(_.activeTab==="live"&&_.liveSubTab==="profiles")n.push(Y0(S));if(_.activeTab==="store"||_.activeTab==="home"||_.accounts.length===0)n.push(g(S));if(_.activeTab==="home"||_.activeTab==="finance")n.push(p0(S));if(_.activeTab==="finance")n.push(o0(S)),n.push(M0(S));else if(_.ledgerEntries.length===0)n.push(M0(S));await Promise.allSettled(n),WI=Date.now();let u=typeof document!=="undefined"?document.activeElement:null,i=u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"),O=typeof document!=="undefined"&&document.getElementById("modal-root")?.classList.contains("is-open");if(_.authenticated&&!(I&&(i||O)))v()}catch(n){if(!I)X(n?.message||"Failed syncing data","error")}finally{e0=null}})(),e0}async function _I(){F();try{await C("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}_.authenticated=!1,_.pinDigits="",_.pinError="",v(),X("Vault locked","info")}function JI(){if(!_.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${Q.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${h(_.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${h(_.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}var zu='<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>';function jI(I){let n=Math.max(4,Math.min(8,Number(I)||0));return Array.from({length:n},(u,i)=>{let O=i<I;return`<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${O?"var(--accent)":"var(--border-strong)"};background:${O?"var(--accent)":"transparent"};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`}).join("")}function XI(I){if(!I)return"";return`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${h(I)}</div>`}function Vu(){let I=_.pinDigits.length,n=I>=4&&I<=8&&!_.pinSubmitting;return`
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${JI()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${hn(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${jI(I)}
            </div>

            <div id="pin-error-slot" style="${_.pinError?"":"display:none;"}">${XI(_.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((u)=>{let i=_.pinSubmitting?"disabled":"";if(u==="Clear")return`<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${i}>Clear</button>`;if(u==="Back")return`<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${i}>${zu}</button>`;return`<button type="button" data-pin-key="${u}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${i}>${u}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${n?"":"disabled"}>
              ${_.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function w0(){if(typeof document==="undefined")return;let I=document.getElementById("pin-lock-view");if(!I){v();return}let n=_.pinDigits.length,u=n>=4&&n<=8&&!_.pinSubmitting,i=I.querySelector("#pin-dots");if(i)i.innerHTML=jI(n);let O=I.querySelector("#pin-error-slot");if(O)O.style.display=_.pinError?"":"none",O.innerHTML=XI(_.pinError);I.querySelectorAll("[data-pin-key]").forEach((f)=>{f.disabled=Boolean(_.pinSubmitting)});let $=I.querySelector("#btn-pin-submit");if($)$.disabled=!u,$.textContent=_.pinSubmitting?"Verifying...":"Unlock Vault"}function yu(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${hn(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function YI(){if(_.pinSubmitting)return;if(!/^\d{4,8}$/.test(_.pinDigits)){_.pinError="PIN must be 4 to 8 digits",w0();return}_.pinSubmitting=!0,_.pinError="",w0();try{await C("/api/admin/auth/login",{pin:_.pinDigits},{skipAuthRedirect:!0}),_.authenticated=!0,_.pinDigits="",_.pinError="",_.pinSubmitting=!1,v(),await K0({quiet:!0}),v(),X("Zwush Vault unlocked","success")}catch(I){_.pinSubmitting=!1,_.pinDigits="",_.pinError=I?.message||"Invalid PIN",w0()}}function ku(I){let n=Number(I)||0;if(Math.abs(n)>=1e6)return`${n<0?"-":""}Rp ${(Math.abs(n)/1e6).toFixed(2)}M`;if(Math.abs(n)>=1000)return`${n<0?"-":""}Rp ${Math.round(Math.abs(n)/1000)}k`;return q(n)}var mn=new Map,An="",Yn="",Wn="",bn=!1,m0=null;function Hu(I){if(!I)return;I.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(u)mn.set(u,n.scrollLeft||0)})}function Eu(I){if(!I)return;I.querySelectorAll("[data-scroll-preserve]").forEach((n)=>{let u=n.getAttribute("data-scroll-preserve");if(!u)return;let i=mn.get(u);if(typeof i==="number"&&i>0)n.scrollLeft=i;let O=n.querySelector('.is-active, [aria-selected="true"], [aria-pressed="true"]');if(O&&typeof n.getBoundingClientRect==="function"&&typeof O.getBoundingClientRect==="function"){let $=n.getBoundingClientRect(),f=O.getBoundingClientRect();if($.width>0&&f.width>0){let k=f.left<$.left+8,H=f.right>$.right-8;if(k||H){let z=n.scrollLeft+(f.left-$.left)-($.width-f.width)/2;n.scrollLeft=Math.max(0,z),mn.set(u,n.scrollLeft)}}}})}function Nu(I){let n=a0(_.orders),u=_.presence?.totalOnline||0,i=_.accountsSummary?.totalTokens??0,O=F0()==="light",f=N0(_)?.bankBalance||0,k=_.activeTab,H=`${_.activeTab}:${_.financeSubTab}:${_.storeSubTab}:${_.liveSubTab}`,z=_.activeTab==="store",y=_.mobileMenuOpen||z?"menu":_.activeTab,E=Boolean(An&&An!==k),V=Boolean(!E&&Yn&&Yn!==H),N=Boolean(Wn&&Wn!==y),A=Boolean(!bn&&_.mobileMenuOpen);An=k,Yn=H,Wn=y,bn=Boolean(_.mobileMenuOpen);let Y=[{key:"home",label:"Home",icon:Q.home},{key:"orders",label:"Orders",icon:Q.orders,badge:n,badgeTone:"warning"},{key:"finance",label:"Finance",icon:Q.finance},{key:"live",label:"Live",icon:Q.live,badge:u,badgeTone:"success",pulse:u>0},{key:"store",label:"Store",icon:Q.store}],W=[{key:"home",label:"Home",icon:Q.home},{key:"orders",label:"Orders",icon:Q.orders,badge:n},{key:"finance",label:"Finance",icon:Q.finance},{key:"live",label:"Live",icon:Q.live,pulse:u>0},{key:"menu",label:"Menu",icon:_.mobileMenuOpen?Q.close:Q.menu}],J=_.activeTab==="home"?nI(S):_.activeTab==="orders"?c2(S):_.activeTab==="live"?l2(S):_.activeTab==="finance"?D2(S):NI(S);if(I.innerHTML=`
      <div class="vault-shell-bg">
        ${JI()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${hn(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.15;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11px;color:var(--text-muted);">
                  ${j(i)} tok &middot; <span style="color:${_.maintenance?.active?"var(--danger)":"var(--accent-text)"};font-weight:700;">${_.maintenance?.active?"MAINTENANCE":"LIVE"}</span>
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Desktop navigation">
              ${Y.map((K)=>{let Z=_.activeTab===K.key;return`
                        <button type="button" data-nav="${K.key}" class="btn btn-sm btn-pill ${Z?"btn-primary":"btn-ghost"}" style="gap:6px;">
                          ${K.icon}<span>${K.label}</span>
                          ${K.badge?`<span class="mono" style="padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:800;${Z?"background:rgba(0,0,0,0.18);color:inherit;":K.badgeTone==="success"?"background:var(--success-soft);color:var(--success);":"background:var(--warning-soft);color:var(--warning);"}">${K.badge}</span>`:K.pulse?`<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:999px;background:${Z?"var(--accent-fg)":"var(--success)"};"></span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div class="desktop-only" style="align-items:center;gap:6px;">
              <button type="button" data-global-quicklog class="btn btn-sm btn-pill" style="background:var(--accent-soft);color:var(--accent-text);">
                ${Q.plus}<span>Log</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${O?Q.moon:Q.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;color:var(--danger);" title="Lock Vault" aria-label="Lock Vault">
                ${Q.lock}
              </button>
            </div>

            <div class="mobile-only" style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="finance" class="badge badge-accent mono" style="padding:5px 10px;font-size:11.5px;">
                ${h(ku(f))}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main${E?" is-entering":""}">${J}</main>

        <div id="mobile-nav-root" class="mobile-only">
          ${_.mobileMenuOpen?`<div class="vault-mobile-menu${A?" is-opening":""}" role="menu" aria-label="More options">
                       <button type="button" data-nav="store" class="vault-mobile-menu-item ${z?"is-active":""}" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${Q.store}<span>Store &amp; Settings</span></span>
                         <span class="mono" style="font-size:11px;color:var(--text-muted);">${j(i)} tok</span>
                       </button>
                       <button type="button" data-global-quicklog class="vault-mobile-menu-item" style="color:var(--accent-text);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${Q.plus}<span>Quick Log Entry</span></span>
                         <span style="font-size:11px;color:var(--text-muted);">Cash / Stock</span>
                       </button>
                       <div style="height:1px;background:var(--border);margin:4px 6px;"></div>
                       <button type="button" id="btn-mobile-theme-toggle" class="vault-mobile-menu-item" style="color:var(--text-secondary);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${O?Q.moon:Q.sun}<span>${O?"Dark Mode":"Light Mode"}</span></span>
                       </button>
                       <button type="button" id="btn-mobile-lock-session" class="vault-mobile-menu-item" style="color:var(--danger);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${Q.lock}<span>Lock Vault (PIN)</span></span>
                       </button>
                     </div>`:""}

          <nav class="vault-floating-dock" aria-label="Primary navigation">
            ${W.map((K)=>{let Z=K.key==="menu",G=Z?_.mobileMenuOpen||z:!_.mobileMenuOpen&&_.activeTab===K.key;return`
                      <button
                        type="button"
                        class="vault-dock-btn${G?" is-active":""}${G&&N?" is-popping":""}"
                        ${Z?`data-dock-menu="1" aria-expanded="${_.mobileMenuOpen?"true":"false"}"`:`data-nav="${K.key}"`}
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
    `,Eu(I),V)I.querySelector('[data-anim-panel="subtab"]')?.classList.add("zw-panel-enter"),m0=null;else if(m0)I.querySelector(`[data-anim-panel="${m0}"]`)?.classList.add("zw-panel-enter"),m0=null;if(_.activeTab==="home")X0=II(I,S);else if(_.activeTab==="orders")X0=m2(I,S);else if(_.activeTab==="live")X0=o2(I,S);else if(_.activeTab==="finance")X0=L2(I,S);else if(_.activeTab==="store")X0=AI(I,S)}function v(){let I=document.getElementById("app-root");if(!I)return;if(Hu(I),X0)X0(),X0=null;if(_.checkingAuth){I.innerHTML=yu();return}if(!_.authenticated){An="",Yn="",Wn="",bn=!1,m0=null,I.innerHTML=Vu();return}Nu(I)}function z0(I,n=null){let u=typeof n==="string"?{orderId:n}:n&&typeof n==="object"?n:{};F({fromPopstate:!0});let i=I==="ledger"?"finance":I;if(_.activeTab=i,_.mobileMenuOpen=!1,I==="ledger")_.financeSubTab="ledger";if(u.financeSubTab)_.financeSubTab=u.financeSubTab;if(u.storeSubTab)_.storeSubTab=u.storeSubTab;if(u.liveSubTab)_.liveSubTab=u.liveSubTab;if(u.orderFilter)_.orderFilter=u.orderFilter;if(u.orderId)_.selectedOrderId=u.orderId;if(!u.fromPopstate)nn(null,{replace:Boolean(u.replace)});if(v(),window.scrollTo({top:0,behavior:"smooth"}),_.authenticated)K0({quiet:!0})}var S={state:_,render:v,lockVault:_I,navigateTo:z0,pushHistoryState:()=>nn(null),markPanelChange:(I)=>{m0=I||null},refreshDashboardData:K0};function Au(){let I=typeof window!=="undefined"?window.scrollY||0:0;if(typeof window!=="undefined")window.addEventListener("popstate",(n)=>{if(Jn){Jn=!1;return}if(P0()){if(q0=Math.max(0,q0-1),V2(),!P0()&&n.state?.zwushVault&&n.state.overlay==="menu")_.mobileMenuOpen=!0,v();return}if(_.mobileMenuOpen){_.mobileMenuOpen=!1,v();return}if(!_.authenticated)return;let u=n.state?.zwushVault?n.state:null;if(u)_.activeTab=u.tab||"home",_.financeSubTab=u.financeSubTab||"pnl",_.liveSubTab=u.liveSubTab||"live",_.storeSubTab=u.storeSubTab||"catalog",_.orderFilter=u.orderFilter||"ALL",_.selectedOrderId=u.selectedOrderId||null,_.mobileMenuOpen=u.overlay==="menu";else{let i=_n(window.location.href);if(_.activeTab=i.tab||"home",i.financeSubTab)_.financeSubTab=i.financeSubTab;if(i.orderId)_.selectedOrderId=i.orderId;_.mobileMenuOpen=!1}v(),K0({quiet:!0})}),window.addEventListener("scroll",()=>{let n=document.getElementById("vault-topbar-wrap");if(!n)return;let u=window.scrollY||0,i=u-I;if(_.mobileMenuOpen||u<=32||i<-4)n.classList.remove("is-hidden");else if(i>6&&u>64)n.classList.add("is-hidden");I=u},{passive:!0});document.addEventListener("click",(n)=>{let u=n.target,i=u.closest("[data-pin-key]");if(i&&!_.authenticated){if(_.pinSubmitting)return;let z=i.getAttribute("data-pin-key");if(_.pinError="",z==="Clear")_.pinDigits="";else if(z==="Back")_.pinDigits=_.pinDigits.slice(0,-1);else if(/^\d$/.test(z)&&_.pinDigits.length<8)_.pinDigits+=z;w0();return}if(u.closest("#btn-pin-submit")&&!_.authenticated){YI();return}if(u.closest("#btn-push-banner-close")){_.pushBanner=null,v();return}if(u.closest("#btn-push-banner-open")){let z=_.pushBanner;if(_.pushBanner=null,z?.url){let{tab:y,orderId:E,financeSubTab:V}=_n(z.url);z0(y,{orderId:E||z.orderId||null,financeSubTab:V})}else if(z?.orderId)z0("orders",{orderId:z.orderId});else z0("orders");return}if(u.closest("[data-dock-menu]")&&_.authenticated){let z=!_.mobileMenuOpen;if(_.mobileMenuOpen=z,z)nn("menu");else R0("menu");v();return}if(u.closest("[data-global-quicklog]")&&_.authenticated){_.mobileMenuOpen=!1,v(),j0(S,"COIN_SALE");return}if(u.closest("#btn-theme-toggle")||u.closest("#btn-mobile-theme-toggle")){let z=_.mobileMenuOpen;if(_.mobileMenuOpen=!1,z)R0("menu");H2(),v();return}if(u.closest("#btn-lock-session")||u.closest("#btn-mobile-lock-session")){let z=_.mobileMenuOpen;if(_.mobileMenuOpen=!1,z)R0("menu");_I();return}let O=u.closest("[data-nav-finance-subtab]");if(O&&_.authenticated){z0("finance",{financeSubTab:O.getAttribute("data-nav-finance-subtab")});return}let $=u.closest("[data-nav-store-subtab]");if($&&_.authenticated){z0("store",{storeSubTab:$.getAttribute("data-nav-store-subtab")});return}let f=u.closest("[data-nav-live-subtab]");if(f&&_.authenticated){z0("live",{liveSubTab:f.getAttribute("data-nav-live-subtab")});return}let k=u.closest("[data-nav-order-id]");if(k&&_.authenticated){z0("orders",{orderId:k.getAttribute("data-nav-order-id")});return}let H=u.closest("[data-nav]");if(H&&_.authenticated){let z=H.getAttribute("data-nav"),y=H.getAttribute("data-nav-order-filter")||null;if(z)z0(z,{orderFilter:y});return}if(_.mobileMenuOpen&&!u.closest("#mobile-nav-root"))_.mobileMenuOpen=!1,R0("menu"),v()}),document.addEventListener("keydown",(n)=>{if(!_.checkingAuth&&!_.authenticated){if(n.ctrlKey||n.metaKey||n.altKey||_.pinSubmitting)return;if(/^\d$/.test(n.key)&&_.pinDigits.length<8)_.pinDigits+=n.key,_.pinError="",w0();else if(n.key==="Backspace")n.preventDefault(),_.pinDigits=_.pinDigits.slice(0,-1),w0();else if(n.key==="Escape")_.pinDigits="",w0();else if(n.key==="Enter"&&_.pinDigits.length>=4)n.preventDefault(),YI()}else if(n.key==="Escape"&&_.mobileMenuOpen)_.mobileMenuOpen=!1,R0("menu"),v()}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&_.authenticated&&Date.now()-WI>Ou)K0({quiet:!0})})}function Yu(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(I)=>{if(I.data?.type==="ZWUSH_NAVIGATE"&&I.data.url){let{tab:n,orderId:u,financeSubTab:i}=_n(I.data.url);z0(n,{orderId:u,financeSubTab:i})}});if(typeof BroadcastChannel!=="undefined")try{new BroadcastChannel("zwush-admin").addEventListener("message",(n)=>{if(n.data?.type==="ZWUSH_PUSH_EVENT")if(_.pushBanner={title:n.data.title||"Zwush Vault Notification",body:n.data.body||"",url:n.data.url||"/orders",orderId:n.data.orderId||null},_.authenticated)K0({quiet:!0});else v()})}catch{}}async function Wu(){k2();let I=_n(window.location.href);if(_.activeTab=I.tab,I.financeSubTab)_.financeSubTab=I.financeSubTab;if(I.orderId)_.selectedOrderId=I.orderId;nn(null,{replace:!0}),z2({onModalOpen:()=>nn("modal"),onModalClose:()=>R0("modal")}),h2(()=>{if(F({fromPopstate:!0}),_.authenticated)_.authenticated=!1,_.mobileMenuOpen=!1,_.pinDigits="",_.pinError="Session expired or locked. Enter PIN to continue.",v()}),Au(),Yu(),v();try{let n=await D("/api/admin/auth/session",{skipAuthRedirect:!0});_.authenticated=Boolean(n?.authenticated)}catch{_.authenticated=!1}finally{_.checkingAuth=!1}if(v(),_.authenticated)await K0({quiet:!0}),v();setInterval(()=>{if(document.visibilityState==="visible"&&_.authenticated)K0({quiet:!0})},iu)}if(typeof window!=="undefined"&&typeof document!=="undefined")Wu();export{Vu as renderPinLockView,jI as renderPinDotsHtml};
