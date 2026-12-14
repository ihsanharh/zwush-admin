var te=null;function re(t){te=typeof t==="function"?t:null}async function G(t,e={}){let{method:n="GET",headers:s={},body:a,skipAuthRedirect:i=!1,fetcher:r=globalThis.fetch}=e,l=new Headers(s);if(!l.has("Accept"))l.set("Accept","application/json");let g=a;if(a!==void 0&&a!==null&&typeof a==="object"&&!(a instanceof FormData)&&!(a instanceof ArrayBuffer)&&!ArrayBuffer.isView(a)&&!(a instanceof Blob)){if(!l.has("Content-Type"))l.set("Content-Type","application/json");g=JSON.stringify(a)}let u=await r(t,{method:n,headers:l,body:g,credentials:"same-origin"}),p=await u.json().catch(()=>null);if(u.status===401&&!i&&te)te(p);if(!u.ok){let v=p&&typeof p.message==="string"&&p.message||`Request failed (${u.status})`,m=Error(v);throw m.status=u.status,m.code=p&&p.code||"HTTP_ERROR",m.data=p,m}return p??{}}function k(t,e={}){return G(t,{...e,method:"GET"})}function b(t,e,n={}){return G(t,{...n,method:"POST",body:e})}function oe(t,e,n={}){return G(t,{...n,method:"PUT",body:e})}function B(t,e,n={}){return G(t,{...n,method:"PATCH",body:e})}function _(t,e={}){return G(t,{...e,method:"DELETE"})}function o(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function z(t){let e=Math.round(Number(t)||0);return(e<0?"-Rp ":"Rp ")+Math.abs(e).toLocaleString("id-ID")}function I(t){return Number(t||0).toLocaleString("id-ID")}function P(t){if(!t)return"-";let e=new Date(t);if(Number.isNaN(e.getTime()))return String(t);return e.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function le(t){if(!t)return"";let e=new Date(t);if(Number.isNaN(e.getTime()))return"";let n=(s)=>String(s).padStart(2,"0");return`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`}function X(t){if(!t)return"Never";let e=new Date(t).getTime();if(Number.isNaN(e))return String(t);let n=Math.max(0,Math.floor((Date.now()-e)/1000));if(n<60)return"just now";let s=Math.floor(n/60);if(s<60)return`${s}m ago`;let a=Math.floor(s/60);if(a<24)return`${a}h ago`;return`${Math.floor(a/24)}d ago`}var T={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function J(t=32){return`<img src="/assets/icon.svg" alt="Zwush Vault" width="${t}" height="${t}" style="width:${t}px;height:${t}px;border-radius:10px;flex-shrink:0;display:block;" />`}var Le={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function q(t){let e=String(t||"").toUpperCase(),n=Le[e]||{label:e||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${n.cls}">${o(n.label)}</span>`}function O(t,e,n,s,a=null){let i=typeof t==="object"&&t!==null?t:{id:t,options:e||[],value:n,action:s,openSelectId:a},{id:r,options:l=[],value:g,action:f="",placeholder:u="Select...",openSelectId:p=null}=i,v=l.find((y)=>String(y.value)===String(g))||l[0]||null,m=p===r;return`
      <div class="zw-select" data-zw-select="${o(r)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${o(r)}" aria-haspopup="listbox" aria-expanded="${m?"true":"false"}">
          <span class="truncate" data-zw-label>${o(v?v.label:u)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${m?"is-open":""} zwush-popover">
          ${l.map((y)=>{let E=String(y.value)===String(g);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${E?"true":"false"}"
                      class="zw-option ${E?"is-selected":""}"
                      data-zw-action="${o(f)}"
                      data-zw-val="${o(y.value)}"
                    >
                      <span class="truncate">${o(y.label)}</span>
                      ${E?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function A(t,e,n=""){let s=typeof t==="object"&&t!==null?t:{id:t,checked:e,label:n},{id:a="",checked:i=!1,label:r="",action:l="",disabled:g=!1,extraAttr:f=""}=s,u=Boolean(i);return`
      <button
        type="button"
        ${a?`id="${o(a)}"`:""}
        role="switch"
        aria-checked="${u?"true":"false"}"
        aria-label="${o(r)}"
        class="zw-switch"
        ${l?`data-zw-switch="${o(l)}"`:""}
        ${g?"disabled":""}
        ${f}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function j(t,e,n){let s=Array.isArray(t)?{options:t,value:e,action:n}:t||{},{options:a=[],value:i,action:r="pill",size:l="sm",className:g=""}=s,f=l==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${o(g)}" role="group">
        ${a.map((u)=>{let p=String(u.value)===String(i);return`
                  <button
                    type="button"
                    aria-pressed="${p?"true":"false"}"
                    class="btn ${f} btn-pill ${p?"btn-primary":"btn-secondary"}"
                    data-pill-action="${o(r)}"
                    data-pill-val="${o(u.value)}"
                  >
                    ${o(u.label)}
                  </button>
                `}).join("")}
      </div>
    `}function ne(t,e,n){if(!t)return;let s=`[data-pill-action="${e}"]`;t.querySelectorAll(s).forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-pill-val");if(t.querySelectorAll(s).forEach((r)=>{let l=r===a;r.classList.toggle("btn-primary",l),r.classList.toggle("btn-secondary",!l),r.setAttribute("aria-pressed",l?"true":"false")}),typeof n==="function")n(i,a)})})}function H(t,e){if(!t)return()=>{};let n=(a=null)=>{t.querySelectorAll("[data-zw-select]").forEach((i)=>{if(a&&i.getAttribute("data-zw-select")===a)return;i.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),i.querySelector(".zw-popover")?.classList.remove("is-open")})},s=(a)=>{let i=a.target.closest("[data-zw-trigger]");if(i&&t.contains(i)){a.stopPropagation();let l=i.getAttribute("data-zw-trigger"),f=i.closest("[data-zw-select]")?.querySelector(".zw-popover"),u=!f?.classList.contains("is-open");n(u?l:null),i.setAttribute("aria-expanded",u?"true":"false"),f?.classList.toggle("is-open",u);return}let r=a.target.closest("[data-zw-action]");if(r&&t.contains(r)){let l=r.getAttribute("data-zw-action"),g=r.getAttribute("data-zw-val"),f=r.closest("[data-zw-select]");if(f){let u=f.querySelector("[data-zw-label]"),p=r.querySelector("span")?.textContent||g;if(u)u.textContent=p;f.querySelectorAll(".zw-option").forEach((v)=>{let m=v===r;v.classList.toggle("is-selected",m),v.setAttribute("aria-selected",m?"true":"false")}),f.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),f.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof e==="function")e(l,g,r);return}if(!a.target.closest("[data-zw-select]"))n()};return document.addEventListener("click",s),()=>document.removeEventListener("click",s)}var Z=null;function S(){if(typeof document>"u")return;if(Z)Z(),Z=null;let t=document.getElementById("modal-root");if(t)t.classList.remove("is-open"),t.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function L(t,e){if(typeof document>"u")return;S();let n=document.getElementById("modal-root");if(!n)return;n.innerHTML=`<div class="modal-panel">${t}</div>`,n.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let s=n.querySelector(".modal-panel"),a=(l)=>{if(l.target===n)S()},i=(l)=>{if(l.key==="Escape")S()};n.addEventListener("click",a),document.addEventListener("keydown",i),n.querySelectorAll("[data-modal-close]").forEach((l)=>{l.addEventListener("click",()=>S())});let r=typeof e==="function"?e(s,S):null;Z=()=>{if(n.removeEventListener("click",a),document.removeEventListener("keydown",i),typeof r==="function")r()}}function R({title:t,message:e,confirmLabel:n="Confirm",confirmTone:s="btn-primary",noteLabel:a="",notePlaceholder:i="",noteRequired:r=!1,defaultNote:l="",showSilentToggle:g=!1,defaultSilent:f=!1,onConfirm:u}){let p=Boolean(f),v=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${o(t)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${e?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${o(e)}</p>`:""}
        ${a?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${o(a)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${o(l)}" placeholder="${o(i)}" ${r?"required":""} />
                   </label>`:""}
        ${g?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${A({id:"zw-confirm-silent",checked:p,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${o(s)}">${o(n)}</button>
        </div>
      </form>
    `;L(v,(m)=>{let y=m.querySelector("#zw-confirm-silent");if(y)y.addEventListener("click",()=>{p=!p,y.setAttribute("aria-checked",p?"true":"false")});let E=m.querySelector("#zw-confirm-form"),w=m.querySelector("#zw-confirm-submit");E?.addEventListener("submit",async(N)=>{N.preventDefault();let M=m.querySelector("#zw-confirm-note"),F=M?M.value.trim():"";w.disabled=!0;try{await u({note:F,silent:p}),S()}catch(Re){d(Re?.message||"Action failed","error"),w.disabled=!1}})})}function d(t,e="info"){if(typeof document>"u")return;let n=document.getElementById("toast-root");if(!n)return;let s=e==="success"?"var(--success)":e==="error"?"var(--danger)":e==="warning"?"var(--warning)":"var(--accent)",a=document.createElement("div");a.className="surface",a.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",a.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${s};flex-shrink:0;"></span><span>${o(t)}</span>`,n.appendChild(a),setTimeout(()=>{a.style.opacity="0",setTimeout(()=>a.remove(),200)},3200)}var ze={dark:"#050D1E",light:"#F4F7FC"};function U(){if(typeof window>"u")return"dark";try{let t=window.localStorage?.getItem("zwush_admin_theme");if(t==="light"||t==="dark")return t}catch{}return"dark"}function de(t){let e=t==="light"?"light":"dark";if(typeof document<"u"){let n=document.documentElement;n.setAttribute("data-theme",e),n.style.colorScheme=e;let s=document.querySelector('meta[name="theme-color"]');if(s)s.setAttribute("content",ze[e])}return e}function ae(t){let e=de(t);if(typeof window<"u")try{window.localStorage?.setItem("zwush_admin_theme",e)}catch{}return e}function ce(){return de(U())}function ue(){let t=U()==="light"?"dark":"light";return ae(t)}function pe(t){let{state:e}=t,n=e.accounts.filter((r)=>r.status==="ACTIVE"),s=n.reduce((r,l)=>r+(Number(l.tokenBalance)||0),0),a=e.accounts.reduce((r,l)=>l.status==="ACTIVE"||l.status==="DRAINED"&&(Number(l.costumeTokens)||0)>0?r+(Number(l.costumeTokens)||0):r,0),i=e.orders.filter((r)=>["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(r.status)||Boolean(r.refundRequestedAt)&&r.status!=="REFUNDED"&&r.status!=="SUCCESS").length;return`
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface hero-vault-glow" style="padding:20px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Zwush Vault Operations</div>
              <h2 style="margin:4px 0 0;font-size:22px;font-weight:900;">Live Store Overview</h2>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" data-nav="orders" class="btn btn-primary btn-pill">Orders (${i} Action)</button>
              <button type="button" data-nav="store" class="btn btn-secondary btn-pill">Store &amp; Settings</button>
            </div>
          </div>

          <div class="grid-3">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:12px;color:var(--text-muted);">Active Gift Token Pool</div>
              <div class="mono" style="font-size:22px;font-weight:900;color:var(--accent-text);margin-top:3px;">${I(s)} tok</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${n.length} active account(s) &middot; ${I(a)} costume</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:12px;color:var(--text-muted);">Orders Needing Action</div>
              <div class="mono" style="font-size:22px;font-weight:900;color:${i>0?"var(--warning)":"var(--success)"};margin-top:3px;">${i}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Out of ${e.orders.length} recent orders</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:12px;color:var(--text-muted);">Store Maintenance</div>
              <div style="margin-top:6px;">
                ${e.maintenance?.active?'<span class="badge badge-danger">ACTIVE</span>':'<span class="badge badge-success">ONLINE</span>'}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${o(e.maintenance?.reason||"Storefront checkout accepting orders")}</div>
            </div>
          </div>
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${e.accounts.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No GiftAccounts found yet. Add an account in Store &amp; Settings.</div>':`<div class="grid-2">
                      ${e.accounts.filter((r)=>r.status!=="RETIRED"&&r.status!=="BANNED").map((r)=>`
                                <div class="recessed" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div>
                                    <div style="display:flex;align-items:center;gap:8px;">
                                      <strong class="mono">${o(r.gamertag)}</strong>
                                      ${q(r.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">${I(r.costumeTokens)} costume tokens</div>
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);">${I(r.tokenBalance)} tok</strong>
                                </div>
                              `).join("")}
                     </div>`}
        </div>
      </div>
    `}function fe(){return`
      <div class="surface" style="padding:20px;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div>
            <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Finance &amp; Analytics</div>
            <h2 style="margin:4px 0 0;font-size:19px;font-weight:900;">Revenue, Margins &amp; Ratios</h2>
          </div>
          <span class="badge badge-accent">Coming in Task 10</span>
        </div>
        <p style="margin:0;font-size:13px;color:var(--text-secondary);">
          Sales performance charts, BRL weighted valuation, monthly matrix, Prive calculator, and category breakdowns (HIVE &amp; COIN) will appear here once the finance ledger engine is wired.
        </p>
        <div style="display:flex;gap:8px;padding-top:4px;">
          <button type="button" data-nav="orders" class="btn btn-sm btn-primary">Go to Orders</button>
          <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Store &amp; Settings</button>
        </div>
      </div>
    `}function ge(){return`
      <div class="surface" style="padding:20px;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div>
            <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Inventory &amp; Cash Ledger</div>
            <h2 style="margin:4px 0 0;font-size:19px;font-weight:900;">Cash, BRL, Minecoins &amp; Gift Tokens</h2>
          </div>
          <span class="badge badge-accent">Coming in Task 10</span>
        </div>
        <p style="margin:0;font-size:13px;color:var(--text-secondary);">
          Quick Log entry drawer (Coin Sale, BRL Deposit, Buy Minecoins, Buy Tokens, OP Cost, Prive) and historical TRY read-only audit ledger will appear here in Task 10.
        </p>
        <div style="display:flex;gap:8px;padding-top:4px;">
          <button type="button" data-nav="orders" class="btn btn-sm btn-primary">Go to Orders</button>
          <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Store &amp; Settings</button>
        </div>
      </div>
    `}var Pe=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function V(t){if(!t)return!1;return t.status==="REFUND_REQUESTED"||Boolean(t.refundRequestedAt)&&t.status!=="REFUNDED"&&t.status!=="SUCCESS"}function ve(t){if(!t)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(t.status)||V(t)}function ie(t=[]){return t.filter(ve).length}var me={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function be(t){let e=[q(t.status)];if(V(t)&&t.status!=="REFUND_REQUESTED")e.push('<span class="badge badge-danger">REFUND REQ</span>');return e.join("")}function Me(t){let e=t.orderFilter||"ALL",n=(t.orderSearch||"").trim().toLowerCase(),s=t.orderSort||"NEEDS_FIRST";return[...t.orders.filter((i)=>{if(e==="NEEDS_ACTION"){if(!ve(i))return!1}else if(e==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(i.status))return!1}else if(e==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(i.status))return!1}else if(e==="REFUND_REQUESTED"){if(!V(i))return!1}else if(e!=="ALL"&&i.status!==e)return!1;if(n){if(![i.id,i.gamertag,i.itemName,i.platformUserId,i.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(n))return!1}return!0})].sort((i,r)=>{let l=new Date(i.createdAt||0).getTime()||0,g=new Date(r.createdAt||0).getTime()||0;if(s==="HIGHEST")return(Number(r.totalNominal)||0)-(Number(i.totalNominal)||0)||g-l;if(s==="NEEDS_FIRST"){let f=V(i)&&i.status!=="REFUND_REQUESTED"?2:me[i.status]||9,u=V(r)&&r.status!=="REFUND_REQUESTED"?2:me[r.status]||9;return f-u||g-l}return g-l})}function Be(t){let e=[],n=t.status;if(n==="PENDING_PAYMENT")e.push(`<button type="button" data-order-act="paid" data-order-id="${o(t.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),e.push(`<button type="button" data-order-act="cancel" data-order-id="${o(t.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))e.push(`<button type="button" data-order-act="retry" data-order-id="${o(t.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),e.push(`<button type="button" data-order-act="fixtag" data-order-id="${o(t.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),e.push(`<button type="button" data-order-act="complete" data-order-id="${o(t.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((V(t)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(n))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(n))e.push(`<button type="button" data-order-act="refund" data-order-id="${o(t.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))e.push(`<button type="button" data-order-act="cancel" data-order-id="${o(t.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(n==="SUCCESS")e.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>');return e.join("")}function ye(t,e){if(!t)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let n=Boolean(e.orderActionSilent);return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${o(t.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${o(t.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          ${be(t)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${o(t.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${o(t.platform)})</span>
          <span class="mono truncate" style="max-width:210px;">${o(t.platformUserId||"-")}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${o(t.uniqueCode)})</span>
          <strong class="mono">${z(t.totalNominal)}</strong>
        </div>
        ${t.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${o(t.voucherCode)} (-${z(t.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(t.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${o(P(t.createdAt))}</span>
        </div>
      </div>

      ${t.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${o(t.failureReason)}</div>`:""}
      ${t.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${o(P(t.refundRequestedAt))}): ${o(t.refundRequestedReason)}</div>`:""}
      ${t.refundNote||t.cancelReason?`<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${t.refundNote?`Refund Note: ${o(t.refundNote)}`:`Cancel Reason: ${o(t.cancelReason)}`}
                 </div>`:""}

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${A({id:"switch-order-silent",checked:n,label:"Silent Mode",action:"toggle-order-silent"})}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);">
        ${Be(t)}
      </div>
    `}function he(t){let e=Me(t),n=e.find((s)=>s.id===t.selectedOrderId)||e[0]||null;if(n&&t.selectedOrderId!==n.id)t.selectedOrderId=n.id;if(e.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${e.map((s)=>`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${n&&n.id===s.id?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${o(s.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${o(s.id)}</strong>
                            ${be(s)}
                            <span class="badge badge-muted">${o(s.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${o(s.itemName)} &rarr; <span style="color:var(--accent-text);">${o(s.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${o(P(s.createdAt))} &middot; ${o(s.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${z(s.totalNominal)}</div>
                          <div class="mono" style="font-size:12px;color:var(--text-muted);">${Number(s.tokenCost||0)} tok</div>
                        </div>
                      </div>
                      ${s.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${o(s.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${o(s.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `).join("")}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${ye(n,t)}
        </div>
      </div>
    `}async function D(t){let e=await k("/api/orders?limit=50");return t.state.orders=Array.isArray(e.orders)?e.orders:[],t.state.orders}function xe(t){let{state:e}=t,n=ie(e.orders),s=[{value:"ALL",label:`All (${e.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${n})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],a=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${T.refresh}<span>${e.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${j({options:s,value:e.orderFilter||"ALL",action:"order-filter"})}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${o(e.orderSearch||"")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:230px;">
            ${O({id:"order-sort",options:a,value:e.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${he(e)}
        </div>
      </div>
    `}function Ue(t,e){let n=Boolean(e.state.orderActionSilent),s=`
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${o(t.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${o(t.itemName)}</strong> &middot; Current: <strong class="mono">${o(t.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${o(t.gamertag)}"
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
          ${A({id:"switch-fixtag-silent",checked:n,label:"Silent Mode"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;L(s,(a)=>{let i=a.querySelector("#edit-gamertag-input");i?.focus(),i?.select();let r=a.querySelector("#switch-fixtag-silent");r?.addEventListener("click",()=>{n=!n,r.setAttribute("aria-checked",n?"true":"false")});let l=a.querySelector("#edit-gamertag-form"),g=a.querySelector("#btn-save-gamertag");l?.addEventListener("submit",async(f)=>{f.preventDefault();let u=(i?.value||"").trim();if(!Pe.test(u)){d("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}g.disabled=!0;try{await b(`/api/orders/${encodeURIComponent(t.id)}/update-gamertag`,{gamertag:u,silent:n}),S(),d(`Updated gamertag for ${t.id} to ${u}`,"success"),await D(e),e.render()}catch(p){d(p?.message||"Failed updating gamertag","error"),g.disabled=!1}})})}function Fe(t,e){let n=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${ye(t,e.state)}
      </div>
    `;L(n,(s)=>{s.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(a)=>{e.state.orderActionSilent=!e.state.orderActionSilent,a.currentTarget.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false")}),s.querySelectorAll("[data-order-act]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-order-act"),r=a.getAttribute("data-order-id");S(),we(r,i,e)})})})}async function we(t,e,n){let s=n.state.orders.find((i)=>i.id===t);if(!s)return;let a=Boolean(n.state.orderActionSilent);if(e==="fixtag"){Ue(s,n);return}if(e==="retry"){try{await b(`/api/orders/${encodeURIComponent(s.id)}/retry`,{silent:a}),d(`Order ${s.id} re-enqueued for gifting`,"success"),await D(n),n.render()}catch(i){d(i?.message||"Retry failed","error")}return}if(e==="paid"){R({title:`Mark ${s.id} Paid?`,message:`This records manual payment for ${s.itemName} (${z(s.totalNominal)}) and queues gifting to ${s.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:i})=>{await b(`/api/orders/${encodeURIComponent(s.id)}/paid`,{silent:i}),d(`Order ${s.id} marked paid`,"success"),await D(n),n.render()}});return}if(e==="complete"){R({title:`Complete ${s.id} Manually?`,message:`Marks ${s.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:i})=>{await b(`/api/orders/${encodeURIComponent(s.id)}/manual-complete`,{silent:i}),d(`Order ${s.id} marked SUCCESS`,"success"),await D(n),n.render()}});return}if(e==="refund"){R({title:`Mark ${s.id} Refunded?`,message:`Marks ${s.id} (${z(s.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:i,silent:r})=>{await b(`/api/orders/${encodeURIComponent(s.id)}/refund`,{note:i||void 0,silent:r}),d(`Order ${s.id} marked REFUNDED`,"info"),await D(n),n.render()}});return}if(e==="cancel")R({title:`Cancel ${s.id}?`,message:`Cancels order ${s.id} (${s.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:i,silent:r})=>{await b(`/api/orders/${encodeURIComponent(s.id)}/cancel`,{reason:i||"Cancelled by admin",force:!0,silent:r}),d(`Order ${s.id} cancelled`,"info"),await D(n),n.render()}})}function Ee(t,e){let n=t.querySelector("#orders-view-root");if(!n)return()=>{};let s=n.querySelector("#orders-results"),a=()=>{if(s)s.innerHTML=he(e.state)},i=H(n,(f,u)=>{if(f==="set-order-sort")e.state.orderSort=u,a()});n.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{e.state.ordersLoading=!0,e.render();try{await D(e),d("Orders synced","success")}catch(f){d(f?.message||"Failed loading orders","error")}finally{e.state.ordersLoading=!1,e.render()}}),n.querySelectorAll("[data-pill-action='order-filter']").forEach((f)=>{f.addEventListener("click",()=>{e.state.orderFilter=f.getAttribute("data-pill-val"),e.render()})}),n.querySelector("#order-search-input")?.addEventListener("input",(f)=>{e.state.orderSearch=f.target.value,a()});let g=(f)=>{let u=f.target.closest("[data-inspect-order]");if(u){let y=u.getAttribute("data-inspect-order");e.state.selectedOrderId=y;let E=e.state.orders.find((w)=>w.id===y);if(E)Fe(E,e);return}let p=f.target.closest("[data-order-act]");if(p){let y=p.getAttribute("data-order-act"),E=p.getAttribute("data-order-id");we(E,y,e);return}let v=f.target.closest("[data-zw-switch='toggle-order-silent']");if(v){e.state.orderActionSilent=!e.state.orderActionSilent,v.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false");return}let m=f.target.closest("[data-select-order]");if(m&&!f.target.closest("button"))e.state.selectedOrderId=m.getAttribute("data-select-order"),a()};return s?.addEventListener("click",g),()=>{i(),s?.removeEventListener("click",g)}}var qe=5242880,Oe=new Set(["image/jpeg","image/png","image/webp"]);function je(t){let e="=".repeat((4-t.length%4)%4),n=(t+e).replace(/-/g,"+").replace(/_/g,"/"),s=window.atob(n),a=new Uint8Array(s.length);for(let i=0;i<s.length;++i)a[i]=s.charCodeAt(i);return a}function Se(t){if(!t)return"";let e=new Uint8Array(t),n="";for(let s=0;s<e.byteLength;s++)n+=String.fromCharCode(e[s]);return window.btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Ae(t){return new Promise((e,n)=>{if(!t){n(Error("No file selected"));return}if(!Oe.has(t.type)){n(Error("Image must be JPEG, PNG, or WebP"));return}if(t.size>qe){n(Error("Image exceeds 5 MB limit"));return}let s=new FileReader;s.onload=()=>{let a=String(s.result||""),i=a.indexOf(","),r=i>=0?a.slice(i+1):a;e({imageBase64:r,imageMimetype:t.type,previewUrl:a})},s.onerror=()=>n(Error("Failed reading image file")),s.readAsDataURL(t)})}function Ve(){if(typeof navigator>"u")return"Admin Browser";let t=navigator.userAgent||"";if(/Android/i.test(t))return"Android PWA";if(/iPhone|iPad/i.test(t))return"iOS Device";if(/Linux/i.test(t))return"Linux Desktop";if(/Windows/i.test(t))return"Windows Desktop";if(/Mac/i.test(t))return"Mac Desktop";return"Admin Browser"}async function Ge(){if(typeof window>"u"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let t=await navigator.serviceWorker.getRegistration();if(!t)return null;let e=await t.pushManager.getSubscription();return e?e.endpoint:null}catch{return null}}async function h(t){let[e,n,s,a,i,r,l,g,f,u]=await Promise.allSettled([k("/api/accounts?includeArchived=true"),k("/api/admin/maintenance"),k("/api/vouchers/status"),k("/api/vouchers"),k("/api/banners/admin"),k("/api/featured"),k("/api/catalog"),k("/api/admin/push/vapid-public-key"),k("/api/admin/push/subscriptions"),Ge()]),{state:p}=t;if(e.status==="fulfilled")p.accounts=Array.isArray(e.value.accounts)?e.value.accounts:[],p.accountsSummary={totalTokens:Number(e.value.totalTokens)||0,totalCostumeTokens:Number(e.value.totalCostumeTokens)||0,archivedCount:Number(e.value.archivedCount)||0};if(n.status==="fulfilled")p.maintenance=n.value.maintenance||{active:!1,reason:null};if(s.status==="fulfilled")p.globalDiscount=Number(s.value.discountPercent)||0;if(a.status==="fulfilled")p.vouchers=Array.isArray(a.value.vouchers)?a.value.vouchers:[];if(i.status==="fulfilled")p.banners=Array.isArray(i.value.banners)?i.value.banners:[];if(r.status==="fulfilled")p.featured=r.value.featured||null;if(l.status==="fulfilled")p.catalogItems=Array.isArray(l.value.items)?l.value.items:[];if(g.status==="fulfilled")p.vapid={publicKey:g.value.publicKey||"",configured:Boolean(g.value.configured)};if(f.status==="fulfilled")p.pushSubscriptions=Array.isArray(f.value.subscriptions)?f.value.subscriptions:[];if(u.status==="fulfilled")p.localPushEndpoint=u.value}function _e(t){let e=Boolean(t.showArchivedAccounts),n=t.accounts.filter((i)=>e?!0:i.status!=="RETIRED"&&i.status!=="BANNED"),s=t.accountsSummary?.totalTokens??0,a=t.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${I(s)} tok</strong>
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
          ${A({id:"switch-show-archived",checked:e,label:"Show Archived Accounts"})}
        </div>

        ${n.length===0?`<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`:`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${n.map((i)=>{let r=i.status==="RETIRED"||i.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${r?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${o(i.gamertag)}</strong>
                                      ${q(i.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${o(X(i.lastSyncedAt))}
                                      ${i.costumeTokens>0?` &middot; ${I(i.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${i.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${o(i.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${I(i.tokenBalance)} tok</strong>
                                </div>
                                ${!r?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${o(i.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${o(i.id)}" class="btn btn-sm btn-secondary">${i.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${o(i.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${o(i.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${o(P(i.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function He(t){let e=t.maintenance||{active:!1,reason:null},s=[0,5,10,15,20,25,30].map((a)=>({value:String(a),label:`${a}%`}));return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${e.active?`Active (${o(e.source||"manual")})`:"Checkout live on zwush.store"}
              </div>
            </div>
            ${A({id:"switch-maintenance",checked:Boolean(e.active),label:"Maintenance Mode"})}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${o(e.reason||"")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${e.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${o(P(e.nextScheduledSyncAt))} (${o(e.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(t.globalDiscount)||0}%</strong>
          </div>
          ${j({options:s,value:String(t.globalDiscount||0),action:"set-discount"})}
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
    `}function We(t){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${t.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${t.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${t.vouchers.map((e)=>{let n=e.discountType==="PERCENT"?`${e.discountValue}%`:z(e.discountValue),s=e.maxUses?`${e.usedCount}/${e.maxUses}`:`${e.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${o(e.code)}</strong>
                                      <span class="badge badge-accent mono">${o(n)}</span>
                                      <span class="badge ${e.active?"badge-success":"badge-muted"}">${e.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${o(s)}
                                      ${e.expiresAt?` &middot; Expires ${o(P(e.expiresAt))}`:" &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${A({checked:Boolean(e.active),label:`Toggle voucher ${e.code}`,action:"toggle-voucher",extraAttr:`data-voucher-code="${o(e.code)}"`})}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;">
                                  <button type="button" data-voucher-edit="${o(e.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${o(e.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function Ke(t){let e=t.featured||{};return`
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
                ${e.configured?`<span class="badge ${e.available&&e.enabled?"badge-success":"badge-warning"}">${e.enabled?e.available?"LIVE":o(e.unavailableReason||"UNAVAILABLE"):"DISABLED"}</span>`:'<span class="badge badge-muted">NOT SET</span>'}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                ${e.itemName?`${o(e.itemName)} — ${o(e.customMessage||"")}`:"Configure a featured item & promo banner for storefront/bot."}
              </div>
            </div>
            ${e.configured?A({id:"switch-featured-enabled",checked:Boolean(e.enabled),label:"Toggle Featured Bundle"}):""}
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
                                  ${n.resolvedImageUrl?`<img src="${o(n.resolvedImageUrl)}" alt="${o(n.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`:""}
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${o(n.title)}</strong>
                                      ${n.badge?`<span class="badge badge-accent">${o(n.badge)}</span>`:""}
                                      <span class="badge badge-muted mono">#${n.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${o(n.actionType)}${n.actionValue?`: ${o(n.actionValue)}`:""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${A({checked:Boolean(n.enabled),label:`Toggle banner ${n.title}`,action:"toggle-banner",extraAttr:`data-banner-id="${o(n.id)}"`})}
                                  <button type="button" data-banner-edit="${o(n.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${o(n.id)}" class="btn btn-sm btn-danger">&times;</button>
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Qe(t){let e=U(),n=t.vapid||{configured:!1,publicKey:""},s=typeof window<"u"&&"serviceWorker"in navigator&&"PushManager"in window,a=Boolean(t.localPushEndpoint);return`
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
            ${A({id:"switch-store-theme",checked:e==="light",label:"Light Theme"})}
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
            ${A({id:"switch-push-device",checked:a,label:"Toggle Push Alerts on This Device",disabled:!n.configured||!s||Boolean(t.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${t.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':t.pushSubscriptions.map((i)=>{let r=t.localPushEndpoint&&i.endpoint===t.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${o(i.deviceLabel)}</strong>
                                      ${r?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${o(i.lastUsedAt?X(i.lastUsedAt):X(i.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${o(i.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!n.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}function Ne(t){let{state:e}=t;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">GiftAccounts, maintenance, discounts, vouchers, banners, PIN &amp; Web Push</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${T.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="grid-2">
          ${_e(e)}
          ${He(e)}
        </div>

        <div class="grid-2">
          ${We(e)}
          ${Ke(e)}
        </div>

        ${Qe(e)}
      </div>
    `}function Ye(t){L(`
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
        `,async(e)=>{let n=e.querySelector("#ms-login-status");try{let s=await b("/api/accounts/login",{});if(!e.isConnected)return;let a=s.fullUrl||s.verificationUri||"https://www.microsoft.com/link";n.innerHTML=`
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">ENTER THIS DEVICE CODE AT MICROSOFT</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${o(s.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${o(a)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Open Microsoft Link &rarr;</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once you approve in your browser, click below to check the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `,e.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(s.userCode||""),d("Device code copied","success")}catch{d("Copy failed; select code manually","warning")}}),e.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await h(t),t.render(),S(),d("Accounts refreshed","success")})}catch(s){if(!e.isConnected)return;n.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${o(s?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function $e(t,e){let n=Boolean(t),s=t?.discountType||"PERCENT",a=t?Boolean(t.active):!0,i=le(t?.expiresAt),r=`
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${n?`Edit Voucher ${o(t.code)}`:"Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${o(t?.code||"")}" ${n?"readonly":"required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${j({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:s,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${s==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${o(t?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${t?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${o(i)}" />
        </label>

        ${n?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${A({id:"v-active-switch",checked:a,label:"Voucher Active"})}
                   </div>`:""}

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${n?"Save Changes":"Create Voucher"}</button>
        </div>
      </form>
    `;L(r,(l)=>{let g=l.querySelector("#v-val-label");ne(l,"v-type",(f)=>{if(s=f,g)g.textContent=s==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),l.querySelector("#v-active-switch")?.addEventListener("click",(f)=>{a=!a,f.currentTarget.setAttribute("aria-checked",a?"true":"false")}),l.querySelector("#voucher-modal-form")?.addEventListener("submit",async(f)=>{f.preventDefault();let u=l.querySelector("#v-code").value.trim().toUpperCase(),p=Number(l.querySelector("#v-val").value),v=l.querySelector("#v-max").value.trim(),m=l.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(u)){d("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(s==="PERCENT"&&(p<1||p>90)){d("Percentage discount must be 1–90%","error");return}if(s==="FLAT"&&p<1000){d("Flat discount must be at least Rp 1.000","error");return}let y={discountType:s,discountValue:p,maxUses:v?Number(v):null,expiresAt:m?new Date(m).toISOString():null},E=l.querySelector("#v-submit");E.disabled=!0;try{if(n)await B(`/api/vouchers/${encodeURIComponent(u)}`,{...y,active:a}),d(`Updated voucher ${u}`,"success");else await b("/api/vouchers",{code:u,...y}),d(`Created voucher ${u}`,"success");S(),await h(e),e.render()}catch(w){d(w?.message||"Failed saving voucher","error"),E.disabled=!1}})})}function ke(t,e){let n=Boolean(t),s=t?.actionType||"NONE",a=t?Boolean(t.enabled):!0,i=t?.imageUrl?"url":"upload",r=null,l=[{value:"NONE",label:"None (Display only)"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],g=(e.state.catalogItems||[]).map((u)=>({value:u.name,label:`${u.name} (${u.tokenCost} tok)`})),f=`
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${n?"Edit Banner":"Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${o(t?.title||"")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${o(t?.subtitle||"")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${o(t?.badge||"")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${o(t?.ctaLabel||"")}" placeholder="Shop Now" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${t?.sortOrder??0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${O({id:"b-action-type",options:l,value:s,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${o(t?.actionValue||"")}" placeholder="Item name / URL / voucher" />
            ${g.length>0?`<div id="b-item-picker-wrap" style="display:${s==="ITEM"?"block":"none"};margin-top:4px;">
                         ${O({id:"b-item-picker",options:g,value:t?.actionValue||g[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${n?"(leave blank to keep current)":"(required)"}</span>
            ${j({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:i,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${i==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${i==="url"?"block":"none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${o(t?.imageUrl||"")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${A({id:"b-enabled-switch",checked:a,label:"Banner Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${n?"Save Banner":"Create Banner"}</button>
        </div>
      </form>
    `;L(f,(u)=>{let p=u.querySelector("#b-item-picker-wrap"),v=u.querySelector("#b-action-val"),m=u.querySelector("#b-img-upload-box"),y=u.querySelector("#b-img-url-box"),E=H(u,(w,N)=>{if(w==="set-banner-act"){if(s=N,p)p.style.display=s==="ITEM"?"block":"none"}else if(w==="pick-banner-item"&&v)v.value=N});return ne(u,"b-img-mode",(w)=>{if(i=w,m)m.style.display=i==="upload"?"block":"none";if(y)y.style.display=i==="url"?"block":"none"}),u.querySelector("#b-img-file")?.addEventListener("change",async(w)=>{let N=w.target.files?.[0];if(!N){r=null;return}try{r=await Ae(N),d(`Image ready (${Math.round(N.size/1024)} KB)`,"info")}catch(M){r=null,w.target.value="",d(M?.message||"Invalid image","error")}}),u.querySelector("#b-enabled-switch")?.addEventListener("click",(w)=>{a=!a,w.currentTarget.setAttribute("aria-checked",a?"true":"false")}),u.querySelector("#banner-modal-form")?.addEventListener("submit",async(w)=>{w.preventDefault();let N={title:u.querySelector("#b-title").value.trim(),subtitle:u.querySelector("#b-subtitle").value.trim()||null,badge:u.querySelector("#b-badge").value.trim()||null,ctaLabel:u.querySelector("#b-cta").value.trim()||null,actionType:s,actionValue:s==="NONE"?null:v.value.trim()||null,sortOrder:Number(u.querySelector("#b-sort").value)||0,enabled:a};if(i==="upload"){if(r)N.imageBase64=r.imageBase64,N.imageMimetype=r.imageMimetype;else if(!n){d("Please upload a banner image or switch to HTTPS URL","error");return}}else{let F=u.querySelector("#b-img-url").value.trim();if(F)N.imageUrl=F;else if(!n){d("Please enter an https:// image URL","error");return}}let M=u.querySelector("#b-submit");M.disabled=!0;try{if(n)await B(`/api/banners/${encodeURIComponent(t.id)}`,N),d("Banner updated","success");else await b("/api/banners",N),d("Banner created","success");S(),await h(e),e.render()}catch(F){d(F?.message||"Failed saving banner","error"),M.disabled=!1}}),E})}function Ze(t){let e=t.state.featured||{},n=(t.state.catalogItems||[]).map((l)=>({value:l.name,label:`${l.name} (${l.tokenCost} tok)`})),s=e.itemName||n[0]?.value||"",a=e.configured?Boolean(e.enabled):!0,i=null,r=`
      <form id="featured-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">Configure Featured Bundle</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Featured Item Name</span>
          ${n.length>0?O({id:"f-item-select",options:n,value:s,action:"pick-featured-item",placeholder:"Choose catalog item..."}):""}
          <input id="f-item-input" type="text" class="field-input" value="${o(s)}" maxlength="200" required placeholder="Exact active catalog item name" />
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Message</span>
          <textarea id="f-message" class="field-input" maxlength="1000" required placeholder="Featured bundle description...">${o(e.customMessage||"")}</textarea>
        </label>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Image ${e.hasImage?"(optional to replace current)":"(required on first setup)"}</span>
          <input id="f-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Featured Bundle Enabled</span>
          ${A({id:"f-enabled-switch",checked:a,label:"Featured Bundle Enabled"})}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="f-submit" class="btn btn-primary">Save Featured</button>
        </div>
      </form>
    `;L(r,(l)=>{let g=l.querySelector("#f-item-input"),f=H(l,(u,p)=>{if(u==="pick-featured-item"){if(s=p,g)g.value=p}});return l.querySelector("#f-img-file")?.addEventListener("change",async(u)=>{let p=u.target.files?.[0];if(!p){i=null;return}try{i=await Ae(p),d("Featured image ready","info")}catch(v){i=null,u.target.value="",d(v?.message||"Invalid image","error")}}),l.querySelector("#f-enabled-switch")?.addEventListener("click",(u)=>{a=!a,u.currentTarget.setAttribute("aria-checked",a?"true":"false")}),l.querySelector("#featured-modal-form")?.addEventListener("submit",async(u)=>{u.preventDefault();let p=g.value.trim(),v=l.querySelector("#f-message").value.trim();if(!p||!v){d("Item name and promo message are required","error");return}let m={itemName:p,customMessage:v,enabled:a};if(i)m.imageBase64=i.imageBase64,m.imageMimetype=i.imageMimetype;let y=l.querySelector("#f-submit");y.disabled=!0;try{await oe("/api/featured",m),S(),d("Featured bundle updated","success"),await h(t),t.render()}catch(E){d(E?.message||"Failed saving featured bundle","error"),y.disabled=!1}}),f})}async function Xe(t){let{state:e}=t;if(!("serviceWorker"in navigator)||!("PushManager"in window)){d("Web Push is not supported in this browser","error");return}e.pushBusy=!0,t.render();try{let n=await navigator.serviceWorker.ready,s=await n.pushManager.getSubscription();if(s){let a=s.endpoint;await s.unsubscribe();let i=e.pushSubscriptions.find((r)=>r.endpoint===a);if(i)await _(`/api/admin/push/subscriptions/${encodeURIComponent(i.id)}`);e.localPushEndpoint=null,d("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){d("Notification permission denied by browser","warning");return}let i=e.vapid?.publicKey;if(!i){d("VAPID public key is not configured on backend","error");return}let r=await n.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:je(i)}),l=Se(r.getKey("p256dh")),g=Se(r.getKey("auth"));await b("/api/admin/push/subscribe",{endpoint:r.endpoint,keys:{p256dh:l,auth:g},deviceLabel:Ve(),userAgent:navigator.userAgent}),e.localPushEndpoint=r.endpoint,d("Web Push enabled on this device","success")}await h(t)}catch(n){d(n?.message||"Push subscription update failed","error")}finally{e.pushBusy=!1,t.render()}}async function Je(t,e,n){let s=n.state.accounts.find((a)=>a.id===t);if(!s)return;if(e==="refresh"){try{await b(`/api/accounts/${encodeURIComponent(t)}/refresh`,{}),d(`Refreshed ${s.gamertag}`,"success"),await h(n),n.render()}catch(a){d(a?.message||`Failed refreshing ${s.gamertag}`,"error")}return}if(e==="toggle"){let a=s.status==="DISABLED"?"ACTIVE":"DISABLED";try{await B(`/api/accounts/${encodeURIComponent(t)}`,{status:a}),d(`${s.gamertag} set to ${a}`,"success"),await h(n),n.render()}catch(i){d(i?.message||"Failed updating account status","error")}return}if(e==="retire"){R({title:`Archive ${s.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:a})=>{await b(`/api/accounts/${encodeURIComponent(t)}/retire`,a?{note:a}:{}),d(`${s.gamertag} archived (RETIRED)`,"info"),await h(n),n.render()}});return}if(e==="ban")R({title:`Ban ${s.gamertag} (BANNED)?`,message:`Marks ${s.gamertag} BANNED, zeros its token balance (${s.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:a})=>{await b(`/api/accounts/${encodeURIComponent(t)}/ban`,a?{note:a}:{}),d(`${s.gamertag} marked BANNED`,"info"),await h(n),n.render()}})}function Te(t,e){let n=t.querySelector("#store-view-root");if(!n)return()=>{};n.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await h(e),e.render(),d("Store settings synced","success")}catch(a){d(a?.message||"Refresh failed","error")}}),n.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{e.state.accountsRefreshing=!0,e.render();try{let a=await b("/api/accounts/refresh-all?includeArchived=true",{});d(`Refreshed ${a.refreshed??0} account(s)${a.failed?` (${a.failed} failed)`:""}`,"success"),await h(e)}catch(a){d(a?.message||"Account refresh failed","error")}finally{e.state.accountsRefreshing=!1,e.render()}}),n.querySelector("#btn-add-account")?.addEventListener("click",()=>{Ye(e)}),n.querySelector("#switch-show-archived")?.addEventListener("click",()=>{e.state.showArchivedAccounts=!e.state.showArchivedAccounts,e.render()}),n.querySelectorAll("[data-acc-act]").forEach((a)=>{a.addEventListener("click",()=>{Je(a.getAttribute("data-acc-id"),a.getAttribute("data-acc-act"),e)})}),n.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let a=!e.state.maintenance?.active,i=n.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let r=await b("/api/admin/maintenance",{active:a,reason:i});e.state.maintenance=r.maintenance,e.render(),d(`Maintenance mode ${a?"ON":"OFF"}`,a?"warning":"success")}catch(r){d(r?.message||"Failed updating maintenance","error")}}),n.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let a=Boolean(e.state.maintenance?.active),i=n.querySelector("#input-maint-reason")?.value.trim()||"";try{let r=await b("/api/admin/maintenance",{active:a,reason:i});e.state.maintenance=r.maintenance,e.render(),d("Maintenance reason saved","success")}catch(r){d(r?.message||"Failed saving reason","error")}});let s=async(a)=>{let i=Math.trunc(Number(a));if(!Number.isFinite(i)||i<0||i>90){d("Discount must be 0% to 90%","error");return}try{let r=await b("/api/vouchers/discount",{percent:i});e.state.globalDiscount=Number(r.discountPercent??i),e.render(),d(`Global discount set to ${e.state.globalDiscount}%`,"success")}catch(r){d(r?.message||"Failed setting discount","error")}};return n.querySelectorAll("[data-pill-action='set-discount']").forEach((a)=>{a.addEventListener("click",()=>{s(a.getAttribute("data-pill-val"))})}),n.querySelector("#form-custom-discount")?.addEventListener("submit",(a)=>{a.preventDefault();let i=n.querySelector("#input-custom-discount")?.value;s(i)}),n.querySelector("#btn-sync-catalog")?.addEventListener("click",async(a)=>{let i=a.currentTarget;i.disabled=!0;try{let r=await k("/api/catalog/sync");d(r.message||"Catalog sync started","success")}catch(r){d(r?.message||"Catalog sync failed","error")}finally{i.disabled=!1}}),n.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(a)=>{let i=a.currentTarget;i.disabled=!0;try{await b("/api/catalog/sync-marketplace",{}),d("Marketplace images enriched","success"),await h(e),e.render()}catch(r){d(r?.message||"Marketplace sync failed","error")}finally{i.disabled=!1}}),n.querySelector("#btn-new-voucher")?.addEventListener("click",()=>$e(null,e)),n.querySelectorAll("[data-voucher-edit]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-voucher-edit"),r=e.state.vouchers.find((l)=>l.code===i);if(r)$e(r,e)})}),n.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-voucher-code"),r=e.state.vouchers.find((l)=>l.code===i);if(!r)return;try{await B(`/api/vouchers/${encodeURIComponent(i)}`,{active:!r.active}),d(`Voucher ${i} ${!r.active?"activated":"deactivated"}`,"success"),await h(e),e.render()}catch(l){d(l?.message||"Failed toggling voucher","error")}})}),n.querySelectorAll("[data-voucher-del]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-voucher-del");R({title:`Delete Voucher ${i}?`,message:`Permanently deletes voucher ${i} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await _(`/api/vouchers/${encodeURIComponent(i)}`),d(`Voucher ${i} deleted`,"info"),await h(e),e.render()}})})}),n.querySelector("#btn-new-banner")?.addEventListener("click",()=>ke(null,e)),n.querySelectorAll("[data-banner-edit]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-banner-edit"),r=e.state.banners.find((l)=>l.id===i);if(r)ke(r,e)})}),n.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-banner-id"),r=e.state.banners.find((l)=>l.id===i);if(!r)return;try{await B(`/api/banners/${encodeURIComponent(i)}`,{enabled:!r.enabled}),d(`Banner "${r.title}" ${!r.enabled?"enabled":"disabled"}`,"success"),await h(e),e.render()}catch(l){d(l?.message||"Failed updating banner","error")}})}),n.querySelectorAll("[data-banner-del]").forEach((a)=>{a.addEventListener("click",()=>{let i=a.getAttribute("data-banner-del"),r=e.state.banners.find((l)=>l.id===i);R({title:`Delete Banner "${r?.title||i}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await _(`/api/banners/${encodeURIComponent(i)}`),d("Banner deleted","info"),await h(e),e.render()}})})}),n.querySelector("#btn-edit-featured")?.addEventListener("click",()=>Ze(e)),n.querySelector("#switch-featured-enabled")?.addEventListener("click",async()=>{let a=!e.state.featured?.enabled;try{await B("/api/featured/toggle",{enabled:a}),d(`Featured bundle ${a?"enabled":"disabled"}`,"success"),await h(e),e.render()}catch(i){d(i?.message||"Failed toggling featured bundle","error")}}),n.querySelector("#switch-store-theme")?.addEventListener("click",()=>{ae(U()==="light"?"dark":"light"),e.render()}),n.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{e.lockVault()}),n.querySelector("#form-change-pin")?.addEventListener("submit",async(a)=>{a.preventDefault();let i=n.querySelector("#pin-current").value.trim(),r=n.querySelector("#pin-next").value.trim(),l=n.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(i)||!/^\d{4,8}$/.test(r)){d("PIN must be 4 to 8 digits","error");return}if(r!==l){d("New PIN and confirmation do not match","error");return}let g=n.querySelector("#btn-change-pin");g.disabled=!0;try{await b("/api/admin/auth/change-pin",{currentPin:i,newPin:r}),d("Admin PIN updated (session renewed)","success"),n.querySelector("#form-change-pin").reset()}catch(f){d(f?.message||"Failed changing PIN","error")}finally{g.disabled=!1}}),n.querySelector("#switch-push-device")?.addEventListener("click",()=>{Xe(e)}),n.querySelectorAll("[data-push-del]").forEach((a)=>{a.addEventListener("click",async()=>{let i=a.getAttribute("data-push-del");try{await _(`/api/admin/push/subscriptions/${encodeURIComponent(i)}`),d("Removed push subscription","info"),await h(e),e.render()}catch(r){d(r?.message||"Failed removing subscription","error")}})}),n.querySelector("#btn-send-test-push")?.addEventListener("click",async(a)=>{let i=a.currentTarget;i.disabled=!0;try{let r=await b("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});d(`Test push dispatched (${r.sent??0} sent, ${r.failed??0} failed)`,"success")}catch(r){d(r?.message||"Failed sending test push","error")}finally{i.disabled=!1}}),()=>{}}var et=15000,tt=1e4,c={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],featured:null,catalogItems:[],vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1},Q=null,ee=0,W=null;function se(t){try{let e=new URL(t,window.location.origin),n=e.pathname.replace(/\/+$/,"")||"/",s=e.searchParams.get("id"),a="home";if(n.startsWith("/orders"))a="orders";else if(n.startsWith("/finance"))a="finance";else if(n.startsWith("/ledger")||n.startsWith("/inventory"))a="ledger";else if(n.startsWith("/store")||n.startsWith("/settings"))a="store";return{tab:a,orderId:s}}catch{return{tab:"home",orderId:null}}}function nt(t){if(typeof window>"u"||!window.history?.replaceState)return;let e=t==="home"?"/":`/${t}`;if(window.location.pathname!==e)window.history.replaceState(null,"",e)}async function Y({quiet:t=!1}={}){if(!c.authenticated)return;if(W)return W;return W=(async()=>{try{let e=[D(C)];if(c.activeTab==="store"||c.activeTab==="home")e.push(h(C));await Promise.allSettled(e),ee=Date.now();let n=typeof document<"u"?document.activeElement:null,s=n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA");if(c.authenticated&&!(t&&s))x()}catch(e){if(!t)d(e?.message||"Failed syncing data","error")}finally{W=null}})(),W}async function Ie(){S();try{await b("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}c.authenticated=!1,c.pinDigits="",c.pinError="",x(),d("Vault locked","info")}function De(){if(!c.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${T.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${o(c.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${o(c.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}function at(){let t=c.pinDigits.length,e=t>=4&&t<=8&&!c.pinSubmitting,n=Array.from({length:8},(s,a)=>{let i=a<t,r=a<4,l=i?"var(--accent)":r?"var(--border-strong)":"var(--border)",g=i?"var(--accent)":"transparent",f=a<Math.max(4,t)?13:9;return`<span style="width:${f}px;height:${f}px;border-radius:99px;border:2px solid ${l};background:${g};display:inline-block;transition:all 120ms ease;"></span>`}).join("");return`
      <div class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${De()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:20px;">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${J(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${n}
            </div>

            ${c.pinError?`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${o(c.pinError)}</div>`:""}

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((s)=>{let a=s==="Back"?"⌫":s;return`<button type="button" data-pin-key="${s}" class="btn btn-secondary mono" style="min-height:48px;font-size:15px;" ${c.pinSubmitting?"disabled":""}>${a}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="min-height:44px;font-size:14px;" ${e?"":"disabled"}>
              ${c.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function it(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${J(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function Ce(){if(c.pinSubmitting)return;if(!/^\d{4,8}$/.test(c.pinDigits)){c.pinError="PIN must be 4 to 8 digits",x();return}c.pinSubmitting=!0,c.pinError="",x();try{await b("/api/admin/auth/login",{pin:c.pinDigits},{skipAuthRedirect:!0}),c.authenticated=!0,c.pinDigits="",c.pinError="",c.pinSubmitting=!1,x(),await Promise.allSettled([D(C),h(C)]),ee=Date.now(),x(),d("Zwush Vault unlocked","success")}catch(t){c.pinSubmitting=!1,c.pinDigits="",c.pinError=t?.message||"Invalid PIN",x()}}function st(t){let e=ie(c.orders),n=c.accountsSummary?.totalTokens??0,s=U()==="light",a=[{key:"home",label:"Home",icon:T.home},{key:"orders",label:"Orders",icon:T.orders,badge:e},{key:"finance",label:"Finance",icon:T.finance},{key:"ledger",label:"Ledger",icon:T.ledger},{key:"store",label:"Store",icon:T.store}],i=c.activeTab==="home"?pe(C):c.activeTab==="orders"?xe(C):c.activeTab==="finance"?fe(C):c.activeTab==="ledger"?ge(C):Ne(C);if(t.innerHTML=`
      <div class="vault-shell-bg">
        ${De()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${J(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${I(n)} tok &middot; ${c.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${a.map((r)=>{let l=c.activeTab===r.key;return`
                        <button type="button" data-nav="${r.key}" class="btn btn-sm btn-pill ${l?"btn-primary":"btn-ghost"}">
                          ${r.icon}<span>${r.label}</span>
                          ${r.badge?`<span class="badge badge-danger" style="padding:1px 6px;">${r.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${s?T.moon:T.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${T.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${i}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${a.map((r)=>{let l=c.activeTab===r.key;return`
                    <button
                      type="button"
                      data-nav="${r.key}"
                      style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border-radius:9999px;font-size:11.5px;font-weight:700;position:relative;${l?"background:var(--accent-soft);color:var(--accent-text);":"color:var(--text-muted);"}"
                    >
                      ${r.icon}<span>${r.label}</span>
                      ${r.badge?`<span style="position:absolute;top:2px;right:10px;background:var(--danger);color:#FFF;border-radius:99px;padding:0 5px;font-size:11px;font-weight:800;">${r.badge}</span>`:""}
                    </button>
                  `}).join("")}
        </nav>
      </div>
    `,c.activeTab==="orders")Q=Ee(t,C);else if(c.activeTab==="store")Q=Te(t,C)}function x(){let t=document.getElementById("app-root");if(!t)return;if(Q)Q(),Q=null;if(c.checkingAuth){t.innerHTML=it();return}if(!c.authenticated){t.innerHTML=at();return}st(t)}var C={state:c,render:x,lockVault:Ie,refreshDashboardData:Y};function K(t,e=null){if(c.activeTab=t,e)c.selectedOrderId=e;if(nt(t),x(),window.scrollTo({top:0,behavior:"smooth"}),c.authenticated)Y({quiet:!0})}function rt(){document.addEventListener("click",(t)=>{let e=t.target,n=e.closest("[data-pin-key]");if(n&&!c.authenticated){let a=n.getAttribute("data-pin-key");if(c.pinError="",a==="Clear")c.pinDigits="";else if(a==="Back")c.pinDigits=c.pinDigits.slice(0,-1);else if(/^\d$/.test(a)&&c.pinDigits.length<8)c.pinDigits+=a;x();return}if(e.closest("#btn-pin-submit")&&!c.authenticated){Ce();return}if(e.closest("#btn-push-banner-close")){c.pushBanner=null,x();return}if(e.closest("#btn-push-banner-open")){let a=c.pushBanner;if(c.pushBanner=null,a?.url){let{tab:i,orderId:r}=se(a.url);K(i,r||a.orderId||null)}else if(a?.orderId)K("orders",a.orderId);else K("orders");return}if(e.closest("#btn-theme-toggle")){ue(),x();return}if(e.closest("#btn-lock-session")){Ie();return}let s=e.closest("[data-nav]");if(s&&c.authenticated){let a=s.getAttribute("data-nav");if(a)K(a)}}),document.addEventListener("keydown",(t)=>{if(!c.checkingAuth&&!c.authenticated){if(/^\d$/.test(t.key)&&c.pinDigits.length<8)c.pinDigits+=t.key,c.pinError="",x();else if(t.key==="Backspace")c.pinDigits=c.pinDigits.slice(0,-1),x();else if(t.key==="Escape")c.pinDigits="",x();else if(t.key==="Enter"&&c.pinDigits.length>=4)Ce()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&c.authenticated&&Date.now()-ee>tt)Y({quiet:!0})})}function ot(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(t)=>{if(t.data?.type==="ZWUSH_NAVIGATE"&&t.data.url){let{tab:e,orderId:n}=se(t.data.url);K(e,n)}});if(typeof BroadcastChannel<"u")try{new BroadcastChannel("zwush-admin").addEventListener("message",(e)=>{if(e.data?.type==="ZWUSH_PUSH_EVENT")if(c.pushBanner={title:e.data.title||"Zwush Vault Notification",body:e.data.body||"",url:e.data.url||"/orders",orderId:e.data.orderId||null},c.authenticated)Y({quiet:!0});else x()})}catch{}}async function lt(){ce();let t=se(window.location.href);if(c.activeTab=t.tab,t.orderId)c.selectedOrderId=t.orderId;re(()=>{if(S(),c.authenticated)c.authenticated=!1,c.pinDigits="",c.pinError="Session expired or locked. Enter PIN to continue.",x()}),rt(),ot(),x();try{let e=await k("/api/admin/auth/session",{skipAuthRedirect:!0});c.authenticated=Boolean(e?.authenticated)}catch{c.authenticated=!1}finally{c.checkingAuth=!1}if(x(),c.authenticated)await Promise.allSettled([D(C),h(C)]),ee=Date.now(),x();setInterval(()=>{if(document.visibilityState==="visible"&&c.authenticated)Y({quiet:!0})},et)}lt();
