var ce=null;function Se(t){ce=typeof t==="function"?t:null}async function J(t,e={}){let{method:n="GET",headers:i={},body:a,skipAuthRedirect:s=!1,fetcher:o=globalThis.fetch}=e,r=new Headers(i);if(!r.has("Accept"))r.set("Accept","application/json");let d=a;if(a!==void 0&&a!==null&&typeof a==="object"&&!(a instanceof FormData)&&!(a instanceof ArrayBuffer)&&!ArrayBuffer.isView(a)&&!(a instanceof Blob)){if(!r.has("Content-Type"))r.set("Content-Type","application/json");d=JSON.stringify(a)}let c=await o(t,{method:n,headers:r,body:d,credentials:"same-origin"}),m=await c.json().catch(()=>null);if(c.status===401&&!s&&ce)ce(m);if(!c.ok){let b=m&&typeof m.message==="string"&&m.message||`Request failed (${c.status})`,g=Error(b);throw g.status=c.status,g.code=m&&m.code||"HTTP_ERROR",g.data=m,g}return m??{}}function k(t,e={}){return J(t,{...e,method:"GET"})}function w(t,e,n={}){return J(t,{...n,method:"POST",body:e})}function Ae(t,e,n={}){return J(t,{...n,method:"PUT",body:e})}function V(t,e,n={}){return J(t,{...n,method:"PATCH",body:e})}function G(t,e={}){return J(t,{...e,method:"DELETE"})}function l(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function y(t){let e=Math.round(Number(t)||0);return(e<0?"-Rp ":"Rp ")+Math.abs(e).toLocaleString("id-ID")}function x(t){return Number(t||0).toLocaleString("id-ID")}function P(t){if(!t)return"-";let e=new Date(t);if(Number.isNaN(e.getTime()))return String(t);return e.toLocaleString("en-GB",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1})}function ke(t){if(!t)return"";let e=new Date(t);if(Number.isNaN(e.getTime()))return"";let n=(i)=>String(i).padStart(2,"0");return`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`}function le(t){if(!t)return"Never";let e=new Date(t).getTime();if(Number.isNaN(e))return String(t);let n=Math.max(0,Math.floor((Date.now()-e)/1000));if(n<60)return"just now";let i=Math.floor(n/60);if(i<60)return`${i}m ago`;let a=Math.floor(i/60);if(a<24)return`${a}h ago`;return`${Math.floor(a/24)}d ago`}var A={home:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',orders:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>',finance:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',ledger:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',store:'<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',bell:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',lock:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',sun:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',moon:'<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',refresh:'<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>',plus:'<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>'};function de(t=32){return`<img src="/assets/icon.svg" alt="Zwush Vault" width="${t}" height="${t}" style="width:${t}px;height:${t}px;border-radius:10px;flex-shrink:0;display:block;" />`}var lt={SUCCESS:{label:"SUCCESS",cls:"badge-success"},ACTIVE:{label:"ACTIVE",cls:"badge-success"},PROCESSING:{label:"PROCESSING",cls:"badge-accent"},QUEUED:{label:"QUEUED",cls:"badge-accent"},GIFTING:{label:"GIFTING",cls:"badge-accent"},PENDING_PAYMENT:{label:"PENDING",cls:"badge-warning"},DRAINED:{label:"DRAINED",cls:"badge-warning"},AUTH_EXPIRED:{label:"AUTH EXPIRED",cls:"badge-danger"},FAILED:{label:"FAILED",cls:"badge-danger"},INSUFFICIENT_TOKENS:{label:"NO TOKENS",cls:"badge-danger"},REFUND_REQUESTED:{label:"REFUND REQ",cls:"badge-danger"},BANNED:{label:"BANNED",cls:"badge-danger"},DISABLED:{label:"DISABLED",cls:"badge-muted"},RETIRED:{label:"RETIRED",cls:"badge-muted"},CANCELLED:{label:"CANCELLED",cls:"badge-muted"},EXPIRED:{label:"EXPIRED",cls:"badge-muted"},EXCHANGED:{label:"EXCHANGED",cls:"badge-muted"},REFUNDED:{label:"REFUNDED",cls:"badge-muted"}};function K(t){let e=String(t||"").toUpperCase(),n=lt[e]||{label:e||"UNKNOWN",cls:"badge-muted"};return`<span class="badge ${n.cls}">${l(n.label)}</span>`}function S(t,e,n,i,a=null){let s=typeof t==="object"&&t!==null?t:{id:t,options:e||[],value:n,action:i,openSelectId:a},{id:o,options:r=[],value:d,action:p="",placeholder:c="Select...",openSelectId:m=null}=s,b=r.find((v)=>String(v.value)===String(d))||r[0]||null,g=m===o;return`
      <div class="zw-select" data-zw-select="${l(o)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${l(o)}" aria-haspopup="listbox" aria-expanded="${g?"true":"false"}">
          <span class="truncate" data-zw-label>${l(b?b.label:c)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${g?"is-open":""} zwush-popover">
          ${r.map((v)=>{let h=String(v.value)===String(d);return`
                    <button
                      type="button"
                      role="option"
                      aria-selected="${h?"true":"false"}"
                      class="zw-option ${h?"is-selected":""}"
                      data-zw-action="${l(p)}"
                      data-zw-val="${l(v.value)}"
                    >
                      <span class="truncate">${l(v.label)}</span>
                      ${h?'<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>':""}
                    </button>
                  `}).join("")}
        </div>
      </div>
    `}function O(t,e,n=""){let i=typeof t==="object"&&t!==null?t:{id:t,checked:e,label:n},{id:a="",checked:s=!1,label:o="",action:r="",disabled:d=!1,extraAttr:p=""}=i,c=Boolean(s);return`
      <button
        type="button"
        ${a?`id="${l(a)}"`:""}
        role="switch"
        aria-checked="${c?"true":"false"}"
        aria-label="${l(o)}"
        class="zw-switch"
        ${r?`data-zw-switch="${l(r)}"`:""}
        ${d?"disabled":""}
        ${p}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `}function M(t,e,n){let i=Array.isArray(t)?{options:t,value:e,action:n}:t||{},{options:a=[],value:s,action:o="pill",size:r="sm",className:d=""}=i,p=r==="sm"?"btn-sm":"";return`
      <div class="zw-pill-group ${l(d)}" role="group">
        ${a.map((c)=>{let m=String(c.value)===String(s);return`
                  <button
                    type="button"
                    aria-pressed="${m?"true":"false"}"
                    class="btn ${p} btn-pill ${m?"btn-primary":"btn-secondary"}"
                    data-pill-action="${l(o)}"
                    data-pill-val="${l(c.value)}"
                  >
                    ${l(c.label)}
                  </button>
                `}).join("")}
      </div>
    `}function U(t,e,n){if(!t)return;let i=`[data-pill-action="${e}"]`;t.querySelectorAll(i).forEach((a)=>{a.addEventListener("click",()=>{let s=a.getAttribute("data-pill-val");if(t.querySelectorAll(i).forEach((o)=>{let r=o===a;o.classList.toggle("btn-primary",r),o.classList.toggle("btn-secondary",!r),o.setAttribute("aria-pressed",r?"true":"false")}),typeof n==="function")n(s,a)})})}function q(t,e){if(!t)return()=>{};let n=(a=null)=>{t.querySelectorAll("[data-zw-select]").forEach((s)=>{if(a&&s.getAttribute("data-zw-select")===a)return;s.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),s.querySelector(".zw-popover")?.classList.remove("is-open")})},i=(a)=>{let s=a.target.closest("[data-zw-trigger]");if(s&&t.contains(s)){a.stopPropagation();let r=s.getAttribute("data-zw-trigger"),p=s.closest("[data-zw-select]")?.querySelector(".zw-popover"),c=!p?.classList.contains("is-open");n(c?r:null),s.setAttribute("aria-expanded",c?"true":"false"),p?.classList.toggle("is-open",c);return}let o=a.target.closest("[data-zw-action]");if(o&&t.contains(o)){let r=o.getAttribute("data-zw-action"),d=o.getAttribute("data-zw-val"),p=o.closest("[data-zw-select]");if(p){let c=p.querySelector("[data-zw-label]"),m=o.querySelector("span")?.textContent||d;if(c)c.textContent=m;p.querySelectorAll(".zw-option").forEach((b)=>{let g=b===o;b.classList.toggle("is-selected",g),b.setAttribute("aria-selected",g?"true":"false")}),p.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded","false"),p.querySelector(".zw-popover")?.classList.remove("is-open")}if(typeof e==="function")e(r,d,o);return}if(!a.target.closest("[data-zw-select]"))n()};return document.addEventListener("click",i),()=>document.removeEventListener("click",i)}var re=null;function C(){if(typeof document>"u")return;if(re)re(),re=null;let t=document.getElementById("modal-root");if(t)t.classList.remove("is-open"),t.innerHTML="";document.documentElement.classList.remove("modal-locked"),document.body.classList.remove("modal-locked")}function B(t,e){if(typeof document>"u")return;C();let n=document.getElementById("modal-root");if(!n)return;n.innerHTML=`<div class="modal-panel">${t}</div>`,n.classList.add("is-open"),document.documentElement.classList.add("modal-locked"),document.body.classList.add("modal-locked");let i=n.querySelector(".modal-panel"),a=(r)=>{if(r.target===n)C()},s=(r)=>{if(r.key==="Escape")C()};n.addEventListener("click",a),document.addEventListener("keydown",s),n.querySelectorAll("[data-modal-close]").forEach((r)=>{r.addEventListener("click",()=>C())});let o=typeof e==="function"?e(i,C):null;re=()=>{if(n.removeEventListener("click",a),document.removeEventListener("keydown",s),typeof o==="function")o()}}function D({title:t,message:e,confirmLabel:n="Confirm",confirmTone:i="btn-primary",noteLabel:a="",notePlaceholder:s="",noteRequired:o=!1,defaultNote:r="",showSilentToggle:d=!1,defaultSilent:p=!1,onConfirm:c}){let m=Boolean(p),b=`
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${l(t)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${e?`<p style="margin:0;font-size:13px;color:var(--text-secondary);">${l(e)}</p>`:""}
        ${a?`<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${l(a)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${l(r)}" placeholder="${l(s)}" ${o?"required":""} />
                   </label>`:""}
        ${d?`<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${O({id:"zw-confirm-silent",checked:m,label:"Silent Mode"})}
                   </div>`:""}
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${l(i)}">${l(n)}</button>
        </div>
      </form>
    `;B(b,(g)=>{let v=g.querySelector("#zw-confirm-silent");if(v)v.addEventListener("click",()=>{m=!m,v.setAttribute("aria-checked",m?"true":"false")});let h=g.querySelector("#zw-confirm-form"),E=g.querySelector("#zw-confirm-submit");h?.addEventListener("submit",async(R)=>{R.preventDefault();let z=g.querySelector("#zw-confirm-note"),_=z?z.value.trim():"";E.disabled=!0;try{await c({note:_,silent:m}),C()}catch(oe){u(oe?.message||"Action failed","error"),E.disabled=!1}})})}function u(t,e="info"){if(typeof document>"u")return;let n=document.getElementById("toast-root");if(!n)return;let i=e==="success"?"var(--success)":e==="error"?"var(--danger)":e==="warning"?"var(--warning)":"var(--accent)",a=document.createElement("div");a.className="surface",a.style.cssText="pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;",a.innerHTML=`<span style="width:8px;height:8px;border-radius:99px;background:${i};flex-shrink:0;"></span><span>${l(t)}</span>`,n.appendChild(a),setTimeout(()=>{a.style.opacity="0",setTimeout(()=>a.remove(),200)},3200)}var dt={dark:"#050D1E",light:"#F4F7FC"};function H(){if(typeof window>"u")return"dark";try{let t=window.localStorage?.getItem("zwush_admin_theme");if(t==="light"||t==="dark")return t}catch{}return"dark"}function Ie(t){let e=t==="light"?"light":"dark";if(typeof document<"u"){let n=document.documentElement;n.setAttribute("data-theme",e),n.style.colorScheme=e;let i=document.querySelector('meta[name="theme-color"]');if(i)i.setAttribute("content",dt[e])}return e}function pe(t){let e=Ie(t);if(typeof window<"u")try{window.localStorage?.setItem("zwush_admin_theme",e)}catch{}return e}function Ne(){return Ie(H())}function Ce(){let t=H()==="light"?"dark":"light";return pe(t)}var ct=new Set(["HIVE_SALE","REFUND_REVERSAL"]),Re=[{id:"COIN_SALE",label:"Coin Sale"},{id:"FX_DEPOSIT",label:"BRL Deposit"},{id:"MINECOIN_BUY",label:"Buy Minecoins"},{id:"TOKEN_CONVERT",label:"Buy Tokens"},{id:"GIVEAWAY",label:"Giveaway"},{id:"OP_COST",label:"OP Cost"},{id:"PRIVE",label:"Prive"},{id:"BANK_ADJUST",label:"Cashback / Bank Adjust"},{id:"TOKEN_WRITE_OFF",label:"Token Write-Off"}],me=[{id:"mc_1020",label:"49K / 1,020 MC",minecoins:1020,idrCost:49000,fxOut:0,itemName:"1020 Minecoins"},{id:"mc_1720",label:"70K / 1,720 MC",minecoins:1720,idrCost:70000,fxOut:0,itemName:"1720 Minecoins"},{id:"mc_320",label:"40K / 320 MC",minecoins:320,idrCost:40000,fxOut:0,itemName:"320 Minecoins"},{id:"mc_brl_3500",label:"BRL 3,500 MC",minecoins:3500,idrCost:0,fxOut:60,itemName:"3500 Minecoins"}],Oe=[{id:"tok_1",label:"1 tok / 160 MC",tokens:1,minecoinsOut:160,description:"1 gift token"},{id:"tok_5",label:"5 tok / 745 MC",tokens:5,minecoinsOut:745,description:"5 gift tokens"},{id:"tok_10",label:"10 tok / 1,340 MC",tokens:10,minecoinsOut:1340,description:"10 gift tokens"},{id:"tok_20",label:"20 tok / 2,635 MC",tokens:20,minecoinsOut:2635,description:"20 gift tokens"},{id:"tok_50",label:"50 tok / 5,990 MC",tokens:50,minecoinsOut:5990,description:"50 gift tokens"}],pt={coin:"COIN_SALE",brl:"FX_DEPOSIT",buy_mc:"MINECOIN_BUY",buy_tok:"TOKEN_CONVERT",giveaway:"GIVEAWAY",op:"OP_COST",prive:"PRIVE",cashback:"BANK_ADJUST",writeoff:"TOKEN_WRITE_OFF"},Z=[{value:"QRIS",label:"QRIS"},{value:"DANA",label:"DANA"},{value:"GOPAY",label:"GOPAY"},{value:"BANK",label:"BANK"}],ut=[{value:"CASHBACK_INTEREST",label:"Cashback / Interest (+)"},{value:"BANK_IN",label:"Bank Adjust (+)"},{value:"BANK_OUT",label:"Bank Adjust (-)"},{value:"CAPITAL_INJECTION",label:"Capital Injection (+)"}],ft=[{value:"ALL",label:"All Entries"},{value:"TOKEN_WRITE_OFF",label:"Banned / Write-Off"},{value:"COIN_SALE",label:"Coin Sales"},{value:"FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT",label:"FX & Stock"},{value:"OP_COST,GIVEAWAY,PRIVE",label:"Expenses & Prive"}],mt={HIVE_SALE:{label:"HIVE SALE",cls:"badge-accent"},COIN_SALE:{label:"COIN SALE",cls:"badge-success"},FX_DEPOSIT:{label:"FX DEPOSIT",cls:"badge-accent"},MINECOIN_BUY:{label:"BUY MC",cls:"badge-warning"},TOKEN_CONVERT:{label:"BUY TOK",cls:"badge-accent"},GIVEAWAY:{label:"GIVEAWAY",cls:"badge-warning"},OP_COST:{label:"OP COST",cls:"badge-danger"},PRIVE:{label:"PRIVE",cls:"badge-warning"},CAPITAL_INJECTION:{label:"CAPITAL IN",cls:"badge-success"},CASHBACK_INTEREST:{label:"CASHBACK",cls:"badge-success"},BANK_ADJUSTMENT:{label:"BANK ADJ",cls:"badge-muted"},TOKEN_WRITE_OFF:{label:"WRITE-OFF",cls:"badge-danger"},REFUND_REVERSAL:{label:"REFUND",cls:"badge-danger"}};function T(t){let e=Math.round(Number(t)||0);return e>0?e:0}function Te(t){let e=Number(t)||0;return e>0?Math.round(e*100)/100:0}function ue(t,e){if(!t)return"-";return`${t>0?"+":"-"}${e(Math.abs(t))}`}function ge(t){if(!t)return"COIN_SALE";if(Re.some((e)=>e.id===t))return t;return pt[String(t).toLowerCase()]||"COIN_SALE"}function ye(t=[],e=[],n="filter"){let i=new Map;for(let o of[...t,...e]){let r=String(o?.gamertag||"").trim();if(!r||i.has(r.toLowerCase()))continue;i.set(r.toLowerCase(),{gamertag:r,status:String(o?.status||"ACTIVE").toUpperCase()})}let a=Array.from(i.values()).sort((o,r)=>{let d=o.status==="RETIRED"||o.status==="BANNED"?1:0,p=r.status==="RETIRED"||r.status==="BANNED"?1:0;if(d!==p)return d-p;return o.gamertag.localeCompare(r.gamertag)}),s=n==="filter"?[{value:"ALL",label:"Account: All Accounts"}]:[{value:"__NONE__",label:"General / Bank (No Account)"}];for(let o of a){let r=o.status==="RETIRED"||o.status==="BANNED";s.push({value:o.gamertag,label:n==="filter"?`Account: ${o.gamertag}${r?` (${o.status})`:""}`:`${o.gamertag}${r?` (${o.status})`:""}`})}return s}function gt(t){let e=String(t||"").trim();if(!e)return;let n=/^\d{4}-\d{2}-\d{2}$/.test(e)?`${e}T12:00:00+07:00`:e,i=new Date(n);if(Number.isNaN(i.getTime()))throw Error("Invalid backdate selected");return i.toISOString()}function yt(t){let e=String(t||"").trim();if(!e||e==="__NONE__"||e==="ALL"||e==="-")return null;return e}function vt(t,e={}){let n=ge(t),i=gt(e.backdate),a=yt(e.accountName),s=e.paymentChannel?String(e.paymentChannel).toUpperCase():null,o=i?{occurredAt:i}:{};switch(n){case"COIN_SALE":{let r=String(e.itemName||"").trim()||"Minecoins",d=String(e.buyer||"").trim()||null,p=String(e.recipient||"").trim()||d,c=T(e.cashIn),m=T(e.cashOut),b=T(e.minecoinsIn),g=T(e.minecoinsOut),v=T(e.capitalCostIdr),h=String(e.description||"").trim()||`${r}${d?` -> ${d}`:""}`;return{...o,type:"COIN_SALE",description:h,buyer:d,recipient:p,itemName:r,accountName:a,paymentChannel:s||"QRIS",cashIn:c,cashOut:m,minecoinsIn:b,minecoinsOut:g,...m===0&&v>0?{capitalCostIdr:v}:{}}}case"FX_DEPOSIT":{let r=Te(e.fxIn),d=T(e.cashOut),p=String(e.description||"").trim()||`DEPOSIT BRL (R$ ${r})`;return{...o,type:"FX_DEPOSIT",description:p,accountName:a,paymentChannel:s||"BANK",fxCurrency:"BRL",fxIn:r,cashOut:d}}case"MINECOIN_BUY":{let r=T(e.minecoinsIn),d=Te(e.fxOut),p=T(e.cashOut),c=String(e.description||"").trim()||`Buy ${x(r)} Minecoins`;return{...o,type:"MINECOIN_BUY",description:c,accountName:a,minecoinsIn:r,cashOut:p,fxCurrency:d>0?"BRL":null,fxOut:d}}case"TOKEN_CONVERT":{let r=T(e.tokensIn),d=T(e.minecoinsOut),p=String(e.description||"").trim()||`${r} gift tokens`;return{...o,type:"TOKEN_CONVERT",description:p,accountName:a,tokensIn:r,minecoinsOut:d}}case"GIVEAWAY":{let r=T(e.tokensOut),d=T(e.cashOut),p=T(e.capitalCostIdr),c=String(e.recipient||"").trim()||null,m=String(e.description||"").trim()||"Giveaway / Promo";return{...o,type:"GIVEAWAY",description:m,accountName:a,recipient:c,tokensOut:r,cashOut:d,...p>0?{capitalCostIdr:p}:{}}}case"OP_COST":{let r=T(e.cashOut),d=T(e.minecoinsOut),p=String(e.description||"").trim()||"OP Cost";return{...o,type:"OP_COST",description:p,accountName:a,paymentChannel:s,cashOut:r,minecoinsOut:d}}case"PRIVE":{let r=T(e.cashOut),d=String(e.description||"").trim()||"Prive Withdrawal";return{...o,type:"PRIVE",description:d,accountName:a,paymentChannel:s||"BANK",cashOut:r}}case"BANK_ADJUST":{let r=e.adjustKind||"CASHBACK_INTEREST",d=T(e.amount),p=r==="BANK_OUT",c=r==="CAPITAL_INJECTION"?"CAPITAL_INJECTION":r==="BANK_IN"||r==="BANK_OUT"?"BANK_ADJUSTMENT":"CASHBACK_INTEREST",m=c==="CAPITAL_INJECTION"?"Capital Injection":c==="BANK_ADJUSTMENT"?p?"Bank Adjustment (-)":"Bank Adjustment (+)":"Cashback / Bank Interest";return{...o,type:c,description:String(e.description||"").trim()||m,accountName:a,paymentChannel:s||"BANK",cashIn:p?0:d,cashOut:p?d:0}}case"TOKEN_WRITE_OFF":{let r=T(e.tokensOut),d=T(e.capitalCostIdr),p=String(e.description||"").trim()||"Token Write-Off";return{...o,type:"TOKEN_WRITE_OFF",description:p,accountName:a,tokensOut:r,...d>0?{capitalCostIdr:d}:{}}}}}function fe(t,e){return`
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${t.map((n)=>`<button type="button" data-${e}="${l(n.id)}" class="btn btn-sm btn-secondary btn-pill mono">${l(n.label)}</button>`).join("")}
      </div>
    `}function bt(t){let e=ge(t.mode),n=ye(t.accounts||[],[],"picker"),i=t.accountName||n.find((r)=>r.value!=="__NONE__")?.value||"__NONE__",a=t.paymentChannel||(e==="FX_DEPOSIT"||e==="PRIVE"?"BANK":"QRIS"),s=Number(t.rates?.tokenRateIdr)||1773.05,o="";if(e==="COIN_SALE")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${fe(me,"mc-preset")}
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
              ${S({id:"ql-channel",options:Z,value:a,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${S({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
            </div>
          </div>
        `;else if(e==="FX_DEPOSIT")o=`
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>BRL Deposited (R$)</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${l(t.fxIn??50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${l(t.cashOut??156000)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${l(t.description??"DEPOSIT BRL")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${S({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${S({id:"ql-channel",options:Z,value:a,action:"ql-set-channel"})}
            </div>
          </div>
        `;else if(e==="MINECOIN_BUY")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${fe(me,"mc-preset")}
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
            ${S({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
          </div>
        `;else if(e==="TOKEN_CONVERT")o=`
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${fe(Oe,"tok-preset")}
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
            ${S({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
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
            ${S({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${l(x(Math.round(s)))} / tok).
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
              ${S({id:"ql-channel",options:Z,value:a,action:"ql-set-channel"})}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${S({id:"ql-account",options:n,value:"__NONE__",action:"ql-set-account"})}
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
            ${S({id:"ql-channel",options:Z,value:a,action:"ql-set-channel"})}
          </div>
        `;else if(e==="BANK_ADJUST"){let r=t.adjustKind||"CASHBACK_INTEREST";o=`
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${M({options:ut,value:r,action:"ql-adjust-kind"})}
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
            ${S({id:"ql-channel",options:Z,value:a,action:"ql-set-channel"})}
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
              ${S({id:"ql-account",options:n,value:i,action:"ql-set-account"})}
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
          ${Re.map((r)=>`<button type="button" data-ql-mode="${l(r.id)}" class="btn btn-sm btn-pill ${e===r.id?"btn-primary":"btn-secondary"}">${l(r.label)}</button>`).join("")}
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
    `}function ht(t,e,n){let i=(a,s)=>{let o=t.querySelector(a);if(o)o.value=String(s)};if(e==="COIN_SALE")if(i("#ql-item",n.itemName),i("#ql-cash-out",n.idrCost),n.fxOut>0)i("#ql-mc-in",0),i("#ql-mc-out",n.minecoins);else i("#ql-mc-in",n.minecoins),i("#ql-mc-out",n.minecoins),i("#ql-cap-cost","");else if(e==="MINECOIN_BUY")i("#ql-mc-in",n.minecoins),i("#ql-cash-out",n.idrCost),i("#ql-fx-out",n.fxOut),i("#ql-desc",n.fxOut>0?`Buy ${x(n.minecoins)} Minecoins (BRL)`:`Buy ${x(n.minecoins)} Minecoins`)}function xt(t,e){let n=(i,a)=>{let s=t.querySelector(i);if(s)s.value=String(a)};n("#ql-tok-in",e.tokens),n("#ql-mc-out",e.minecoinsOut),n("#ql-desc",e.description)}function ee(t,e="COIN_SALE"){let{state:n}=t,a=ye(n.accounts||[],n.financeSummary?.accountWallets||[],"picker").find((r)=>r.value!=="__NONE__")?.value||"__NONE__",s={mode:ge(e),accounts:n.accounts||[],accountName:a,paymentChannel:"QRIS",adjustKind:"CASHBACK_INTEREST",backdate:"",rates:n.ledgerRates||n.financeSummary?.weightedRates||null},o=()=>{let r=bt(s);B(r,(d)=>{let p=q(d,(b,g)=>{if(b==="ql-set-account")s.accountName=g;if(b==="ql-set-channel")s.paymentChannel=g});U(d,"ql-adjust-kind",(b)=>{s.adjustKind=b;let g=d.querySelector("#ql-desc");if(g){let v={CASHBACK_INTEREST:"Cashback / Bank Interest",BANK_IN:"Bank Adjustment (+)",BANK_OUT:"Bank Adjustment (-)",CAPITAL_INJECTION:"Capital Injection"};g.value=v[b]||g.value}}),d.querySelectorAll("[data-ql-mode]").forEach((b)=>{b.addEventListener("click",()=>{s.mode=b.getAttribute("data-ql-mode"),s.backdate=d.querySelector("#ql-backdate")?.value||"",s.paymentChannel=s.mode==="FX_DEPOSIT"||s.mode==="PRIVE"?"BANK":"QRIS",o()})}),d.querySelectorAll("[data-mc-preset]").forEach((b)=>{b.addEventListener("click",()=>{let g=me.find((v)=>v.id===b.getAttribute("data-mc-preset"));if(!g)return;if(ht(d,s.mode,g),s.mode==="COIN_SALE"&&g.fxOut>0){let v=Number(s.rates?.minecoinRateIdr)||14.8,h=d.querySelector("#ql-cap-cost");if(h)h.value=String(Math.round(g.minecoins*v))}u(`Applied ${g.label}`,"info")})}),d.querySelectorAll("[data-tok-preset]").forEach((b)=>{b.addEventListener("click",()=>{let g=Oe.find((v)=>v.id===b.getAttribute("data-tok-preset"));if(!g)return;xt(d,g),u(`Applied ${g.label}`,"info")})});let c=d.querySelector("#ql-form"),m=d.querySelector("#ql-submit");return c?.addEventListener("submit",async(b)=>{b.preventDefault();let g=(h)=>d.querySelector(h)?.value??"",v;try{v=vt(s.mode,{accountName:s.accountName,paymentChannel:s.paymentChannel,adjustKind:s.adjustKind,backdate:g("#ql-backdate"),buyer:g("#ql-buyer"),itemName:g("#ql-item"),description:g("#ql-desc"),recipient:g("#ql-recipient"),cashIn:g("#ql-cash-in"),cashOut:g("#ql-cash-out"),fxIn:g("#ql-fx-in"),fxOut:g("#ql-fx-out"),minecoinsIn:g("#ql-mc-in"),minecoinsOut:g("#ql-mc-out"),tokensIn:g("#ql-tok-in"),tokensOut:g("#ql-tok-out"),capitalCostIdr:g("#ql-cap-cost"),amount:g("#ql-amount")})}catch(h){u(h?.message||"Invalid input","error");return}if(v.type==="GIVEAWAY"&&v.tokensOut<=0&&v.cashOut<=0){u("Enter tokens out or cash out for giveaway","error");return}if(v.type==="OP_COST"&&v.cashOut<=0&&v.minecoinsOut<=0){u("Enter cash out or minecoins out for OP cost","error");return}m.disabled=!0;try{let h=await w("/api/admin/ledger",v);C();let E=h?.entry?.orderId||h?.entry?.type||"Entry";if(u(`Saved ${E}`,"success"),typeof t.refreshDashboardData==="function")await t.refreshDashboardData({quiet:!0})}catch(h){u(h?.message||"Failed saving ledger entry","error"),m.disabled=!1}}),p})};o()}async function ve(t,e={}){let{state:n}=t,i=new URLSearchParams;if(n.ledgerAccountFilter&&n.ledgerAccountFilter!=="ALL")i.set("account",n.ledgerAccountFilter);if(n.ledgerTypeFilter&&n.ledgerTypeFilter!=="ALL")i.set("type",n.ledgerTypeFilter);if(i.set("showTryHistory",n.ledgerShowTryHistory?"true":"false"),n.ledgerSearch&&n.ledgerSearch.trim())i.set("search",n.ledgerSearch.trim());i.set("page",String(n.ledgerPage||1)),i.set("limit","25");let a=await k(`/api/admin/ledger?${i.toString()}`,e);if(n.ledgerEntries=Array.isArray(a.entries)?a.entries:[],n.ledgerPagination=a.pagination||{page:1,limit:25,total:0,totalPages:1},a.rates)n.ledgerRates=a.rates;return a}function wt(t){if(!t||t.length===0)return`
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;return t.map((e)=>{let n=(Number(e.cashIn)||0)-(Number(e.cashOut)||0),i=Math.round(((Number(e.fxIn)||0)-(Number(e.fxOut)||0))*100)/100,a=(Number(e.minecoinsIn)||0)-(Number(e.minecoinsOut)||0),s=(Number(e.tokensIn)||0)-(Number(e.tokensOut)||0),o=e.fxCurrency==="TRY"&&i!==0,r=e.fxCurrency==="BRL"&&i!==0,d=mt[e.type]||{label:e.type,cls:"badge-muted"},p=ct.has(e.type)&&Boolean(e.orderId);return`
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
                    ${l(P(e.occurredAt))}
                    ${e.recipient?` &middot; &rarr; ${l(e.recipient)}`:""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${n>0?"var(--success)":n<0?"var(--danger)":"var(--text-muted)"};">
                  ${l(ue(n,y))}
                </td>
                <td class="num-right mono" style="color:${r?"var(--success)":"var(--text-muted)"};">
                  ${i===0?"-":`${i>0?"+":"-"}${l(x(Math.abs(i)))} ${l(e.fxCurrency||"")}`}
                </td>
                <td class="num-right mono" style="color:${a>0?"var(--accent-text)":a<0?"var(--warning)":"var(--text-muted)"};">
                  ${l(ue(a,x))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${s>0?"var(--success)":s<0?"var(--danger)":"var(--text-muted)"};">
                  ${l(ue(s,x))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${l(e.accountName||"-")}</div>
                  ${e.paymentChannel?`<div style="font-size:11px;color:var(--text-muted);">${l(e.paymentChannel)}</div>`:""}
                </td>
                <td class="num-right">
                  ${p?'<span style="font-size:11px;color:var(--text-muted);">Auto</span>':`<button type="button" data-ledger-del="${l(e.id)}" class="btn btn-sm btn-danger" title="Delete manual entry">Del</button>`}
                </td>
              </tr>
            `}).join("")}function Le(t){let{state:e}=t,n=ye(e.accounts||[],e.financeSummary?.accountWallets||[],"filter"),i=e.ledgerRates||e.financeSummary?.weightedRates,a=e.ledgerPagination||{page:1,limit:25,total:0,totalPages:1},s=e.ledgerEntries||[];return`
      <div id="ledger-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Inventory &amp; Cash Ledger</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Tracks Bank Cash, BRL (Active), TRY (History), Minecoins &amp; Gift Tokens</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-ledger" class="btn btn-sm btn-secondary btn-pill">
              ${A.refresh}<span>${e.ledgerLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${A.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        ${i?`<div class="grid-3">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Weighted BRL Rate</span>
                       <strong class="mono" style="color:var(--success);">${y(i.brlRateIdr)} / R$</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Weighted Minecoin Rate</span>
                       <strong class="mono">Rp ${l(Number(i.minecoinRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / MC</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">
                       <span style="font-size:12px;color:var(--text-muted);">Weighted Token Rate</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${l(Number(i.tokenRateIdr||0).toLocaleString("id-ID",{maximumFractionDigits:2}))} / tok</strong>
                     </div>
                   </div>`:""}

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="width:240px;">
              ${S({id:"ledger-account",options:n,value:e.ledgerAccountFilter||"ALL",action:"set-ledger-account"})}
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:12.5px;font-weight:700;">Show TRY History</span>
              ${O({id:"switch-try-history",checked:Boolean(e.ledgerShowTryHistory),label:"Show TRY History"})}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar">
              ${M({options:ft,value:e.ledgerTypeFilter||"ALL",action:"ledger-type"})}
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
                ${wt(s)}
              </tbody>
            </table>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
            <span class="mono" style="color:var(--text-muted);">
              Page ${a.page} of ${a.totalPages} &middot; ${x(a.total)} entries
            </span>
            <div style="display:flex;gap:8px;">
              <button type="button" id="btn-ledger-prev" class="btn btn-sm btn-secondary" ${a.page<=1?"disabled":""}>Prev</button>
              <button type="button" id="btn-ledger-next" class="btn btn-sm btn-secondary" ${a.page>=a.totalPages?"disabled":""}>Next</button>
            </div>
          </div>
        </div>
      </div>
    `}function Pe(t,e){let n=t.querySelector("#ledger-view-root");if(!n)return()=>{};let i=null,a=async()=>{let r=typeof document<"u"?document.activeElement:null,d=r?.id==="ledger-search-input",p=d?r.selectionStart:null,c=d?r.selectionEnd:null;e.state.ledgerLoading=!0;try{await ve(e)}catch(m){u(m?.message||"Failed loading ledger","error")}finally{if(e.state.ledgerLoading=!1,e.render(),d){let m=t.querySelector("#ledger-search-input");if(m){if(m.focus(),p!==null&&c!==null)m.setSelectionRange(p,c)}}}},s=q(n,(r,d)=>{if(r==="set-ledger-account")e.state.ledgerAccountFilter=d,e.state.ledgerPage=1,a()});return n.querySelector("#btn-open-quicklog")?.addEventListener("click",()=>{ee(e,"COIN_SALE")}),n.querySelector("#btn-refresh-ledger")?.addEventListener("click",()=>{a()}),n.querySelector("#switch-try-history")?.addEventListener("click",()=>{e.state.ledgerShowTryHistory=!e.state.ledgerShowTryHistory,e.state.ledgerPage=1,a()}),U(n,"ledger-type",(r)=>{e.state.ledgerTypeFilter=r,e.state.ledgerPage=1,a()}),n.querySelector("#ledger-search-input")?.addEventListener("input",(r)=>{e.state.ledgerSearch=r.target.value,e.state.ledgerPage=1,clearTimeout(i),i=setTimeout(()=>{a()},280)}),n.querySelector("#btn-ledger-prev")?.addEventListener("click",()=>{if((e.state.ledgerPage||1)>1)e.state.ledgerPage-=1,a()}),n.querySelector("#btn-ledger-next")?.addEventListener("click",()=>{let r=e.state.ledgerPagination?.totalPages||1;if((e.state.ledgerPage||1)<r)e.state.ledgerPage=(e.state.ledgerPage||1)+1,a()}),n.querySelectorAll("[data-ledger-del]").forEach((r)=>{r.addEventListener("click",()=>{let d=r.getAttribute("data-ledger-del"),p=(e.state.ledgerEntries||[]).find((c)=>c.id===d);if(!p)return;D({title:"Delete Manual Ledger Entry?",message:`Removes "${p.description}" (${P(p.occurredAt)}) from the ledger and recalculates cash/asset balances.`,confirmLabel:"Delete Entry",confirmTone:"btn-danger",onConfirm:async()=>{if(await G(`/api/admin/ledger/${encodeURIComponent(d)}`),u("Ledger entry deleted","info"),typeof e.refreshDashboardData==="function")await e.refreshDashboardData({quiet:!0});else await a()}})})}),()=>{clearTimeout(i),s()}}var $t=[{key:"day",label:"Day"},{key:"week",label:"Week"},{key:"month",label:"Month"},{key:"year",label:"Year"},{key:"all",label:"All"}],Et=[{value:"ALL",label:"All"},{value:"HIVE",label:"HIVE"},{value:"COIN",label:"COIN"}],St=[{value:"ALL",label:"Method: All"},{value:"QRIS",label:"Method: QRIS"},{value:"DANA",label:"Method: DANA"},{value:"GOPAY",label:"Method: GOPAY"},{value:"BANK",label:"Method: BANK"}];function At(t="all"){return{range:t,label:"Loading...",grossRevenue:0,capitalCost:0,opCost:0,grossProfit:0,netProfit:0,marginPercent:0,salesCount:0,aov:0}}function ze(t){if(t>=1e6)return`${(t/1e6).toFixed(1)}M`;if(t>=1000)return`${Math.round(t/1000)}k`;return String(Math.round(t))}function kt(t,e){if(!t||t.length===0)return{label:"-",revenue:0,netProfit:0,sales:0,idx:-1};if(e!==null&&e!==void 0&&t[e])return{...t[e],idx:e};let n=0;for(let i=1;i<t.length;i++)if((t[i].revenue||0)>=(t[n].revenue||0))n=i;return{...t[n],idx:n}}function qe(t){let e=Number(t.revenue)||0,n=Number(t.netProfit)||0,i=e>0?Math.round(n/e*100):0;return`
      <span><strong>${l(t.label)}</strong> &middot; ${x(t.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${y(e)}</strong> &middot;
        <span style="color:${n>=0?"var(--success)":"var(--danger)"};">Net <strong>${y(n)}</strong> (${i}%)</span>
      </span>
    `}function It(t,e){let n=Array.isArray(t)&&t.length>0?t:[{label:"-",revenue:0,netProfit:0,sales:0}],i=Math.max(1e5,...n.map((v)=>Math.max(0,Number(v.revenue)||0))),a=n.length>14?30:48,s=Math.max(520,62+n.length*a),o=198,r=48,d=30,p=152,c=(s-48-12)/n.length,m=Math.max(6,Math.min(15,Math.floor(c*0.34))),b=Math.max(24,Math.floor(c*0.92)),g=kt(n,e);return`
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${s} 198" style="width:100%;min-width:${Math.min(s,560)}px;height:auto;display:block;">
            <line x1="48" y1="14" x2="${s-10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="90" x2="${s-10}" y2="90" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="48" y1="166" x2="${s-10}" y2="166" stroke="var(--border-strong)"/>
            <text x="42" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${l(ze(i))}</text>
            <text x="42" y="94" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${l(ze(i/2))}</text>
            <text x="42" y="170" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${n.map((v,h)=>{let E=48+c*h+c/2,R=Math.max(0,Number(v.revenue)||0),z=Number(v.netProfit)||0,_=R>0?Math.max(6,Math.round(R/i*152)):3,oe=z>0?Math.max(6,Math.round(z/i*152)):3,Ee=g.idx===h&&e!==null&&e!==void 0,rt=z<0?"var(--danger)":"var(--success)";return`
                      <g data-chart-idx="${h}" style="cursor:pointer;">
                        <rect data-chart-bg="${h}" x="${E-b/2}" y="10" width="${b}" height="162" rx="8" fill="${Ee?"var(--accent-soft)":"transparent"}"/>
                        <rect x="${E-m-1.5}" y="${166-_}" width="${m}" height="${_}" rx="3" fill="var(--accent)" opacity="${R>0?0.92:0.24}"/>
                        <rect x="${E+1.5}" y="${166-oe}" width="${m}" height="${oe}" rx="3" fill="${rt}" opacity="${z!==0?0.92:0.24}"/>
                        <text x="${E}" y="190" text-anchor="middle" fill="${Ee?"var(--accent-text)":"var(--text-muted)"}" font-size="${n.length>20?"9.5":"11"}" font-weight="700">${l(v.label)}</text>
                      </g>
                    `}).join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${qe(g)}
        </div>
      </div>
    `}async function Y(t,e={}){let{state:n}=t,i=n.financeRange||"all",a=await k(`/api/admin/finance/summary?range=${encodeURIComponent(i)}`,e);if(a.summary){n.financeSummary=a.summary,n.ledgerRates=a.summary.weightedRates||n.ledgerRates;let s=a.summary.monthlyMatrix||[];if(s.length>0&&(!n.priveMonth||!s.some((o)=>o.month===n.priveMonth)))n.priveMonth=s[0].month}return a}async function te(t,e={}){let{state:n}=t,i=new URLSearchParams;if(i.set("range",n.financeRange||"all"),i.set("category",n.txCategoryFilter||"ALL"),i.set("method",n.txMethodFilter||"ALL"),n.txSearch&&n.txSearch.trim())i.set("search",n.txSearch.trim());i.set("page",String(n.txPage||1)),i.set("limit","25");let a=await k(`/api/admin/finance/transactions?${i.toString()}`,e);return n.txItems=Array.isArray(a.items)?a.items:[],n.txPagination=a.pagination||{page:1,limit:25,total:0,totalPages:1},a}function be(t){let{state:e}=t,n=e.financeRange||"all",i=e.financeSummary,a=i?.performance||At(n),s=i?.chartBuckets||[];return`
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
            <div style="font-size:12px;color:var(--text-muted);">${l(a.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${$t.map((o)=>{let r=n===o.key;return`<button type="button" data-set-range="${o.key}" aria-pressed="${r?"true":"false"}" class="btn btn-sm btn-pill ${r?"btn-primary":"btn-ghost"}" style="min-height:30px;padding:4px 12px;">${o.label}</button>`}).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${y(a.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${y(a.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${y(a.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${a.netProfit>=0?"var(--success)":"var(--danger)"};margin-top:3px;">
              ${y(a.netProfit)} <span style="font-size:12px;">(${a.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${x(a.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${y(a.aov)})</span>
            </div>
          </div>
        </div>

        ${It(s,e.activeChartIdx)}
      </div>
    `}function he(t,e,n){t.querySelectorAll("[data-set-range]").forEach((a)=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-set-range");if(!s||s===e.state.financeRange)return;e.state.financeRange=s,e.state.activeChartIdx=null,e.state.txPage=1,e.state.financeLoading=!0;try{let o=[Y(e)];if(typeof n==="function")o.push(n());await Promise.all(o)}catch(o){u(o?.message||"Failed loading range data","error")}finally{e.state.financeLoading=!1,e.render()}})});let i=(a)=>{let s=e.state.financeSummary?.chartBuckets||[];if(!s[a])return;e.state.activeChartIdx=a;let o=t.querySelector("#chart-readout-bar");if(o)o.innerHTML=qe({...s[a],idx:a});t.querySelectorAll("[data-chart-bg]").forEach((r)=>{let d=Number(r.getAttribute("data-chart-bg"));r.setAttribute("fill",d===a?"var(--accent-soft)":"transparent")})};t.querySelectorAll("[data-chart-idx]").forEach((a)=>{let s=Number(a.getAttribute("data-chart-idx"));a.addEventListener("click",()=>i(s)),a.addEventListener("mouseenter",()=>i(s))})}function Nt(t){let e=t?.ratios||{roi:0,capitalMultiplier:0,cashLiquidityRatio:0,aov:0,grossMargin:0,netMargin:0},n=Number(t?.capitalInjected)||0;return`
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${[{label:"ROI",val:n>0?`${e.roi}%`:"INFINITE",sub:n>0?`On ${y(n)}`:"Rp 0 net capital",color:"var(--success)"},{label:"Capital Multiplier",val:n>0?`${e.capitalMultiplier}x`:"INFINITE",sub:n>0?"Worth + Prive / Cap":"Zero injection",color:"var(--accent-text)"},{label:"Cash Liquidity",val:`${e.cashLiquidityRatio}%`,sub:"Bank / Net Worth",color:"var(--accent-text)"},{label:"Avg Order Value",val:y(e.aov),sub:"All-time AOV",color:"var(--text-primary)"},{label:"Gross Margin",val:`${e.grossMargin}%`,sub:"Pre-OP profit",color:"var(--success)"},{label:"Net Margin",val:`${e.netMargin}%`,sub:"After OP & promo",color:e.netMargin>=0?"var(--success)":"var(--danger)"}].map((a)=>`
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${l(a.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${a.color};margin-top:3px;">${l(a.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${l(a.sub)}</div>
                    </div>
                  `).join("")}
        </div>
      </div>
    `}function Ct(t){let e=(t?.categories||[]).filter((i)=>i.code==="HIVE"||i.code==="COIN");return`
      <div class="grid-2">
        ${(e.length>0?e:[{code:"HIVE",label:"Hive Gifting",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0},{code:"COIN",label:"Minecoin",salesCount:0,grossRevenue:0,capitalCost:0,grossProfit:0,marginPercent:0,revenueSharePercent:0}]).map((i)=>`
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${i.code==="HIVE"?"badge-accent":"badge-success"}">${l(i.code)}</span>
                        <strong style="font-size:14px;">${l(i.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${x(i.salesCount)} sales &middot; ${i.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${y(i.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${y(i.capitalCost)}</span>
                      <strong style="color:var(--success);">+${y(i.grossProfit)} (${i.marginPercent}%)</strong>
                    </div>
                  </div>
                `).join("")}
      </div>
    `}function Tt(t){let e=t?.opExpenses||{totalIdr:0,opCostIdr:0,giveawayIdr:0,giveawayTokensBurned:0,tokenWriteOffCount:0,tokenWriteOffTokens:0,tokenWriteOffIdr:0,items:[]};return`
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
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${y(e.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${x(e.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${y(e.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${x(e.tokenWriteOffTokens)} tok (${e.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${y(t?.totalWithdrawn||0)}</span>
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
                                    ${l(P(n.occurredAt))}
                                    ${n.accountName?` &middot; ${l(n.accountName)}`:""}
                                    ${n.recipient?` &middot; &rarr; ${l(n.recipient)}`:""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${y(n.costIdr)}</strong>
                                  ${n.tokensOut>0?`<div style="font-size:11px;color:var(--warning);">${x(n.tokensOut)} tok</div>`:""}
                                </div>
                              </div>
                            `).join("")}
                   </div>`}
      </div>
    `}function Rt(t){let e=t.txItems||[],n=t.txPagination||{page:1,limit:25,total:0,totalPages:1};return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${M({options:Et,value:t.txCategoryFilter||"ALL",action:"tx-category"})}
            <div style="width:165px;">
              ${S({id:"tx-method",options:St,value:t.txMethodFilter||"ALL",action:"set-tx-method"})}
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
              ${e.length===0?'<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>':e.map((i)=>`
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${l(i.orderId)}</strong>
                                        <span class="badge ${i.category==="HIVE"?"badge-accent":"badge-success"}">${l(i.category)}</span>
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${l(P(i.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${l(i.buyer)}</strong>
                                      ${i.recipient?`<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${l(i.recipient)}</div>`:""}
                                    </td>
                                    <td>
                                      <div>${l(i.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${i.accountName?l(i.accountName):"-"}
                                        ${i.tokenCost>0?` &middot; ${x(i.tokenCost)} tok`:""}
                                        ${i.minecoinsOut>0?` &middot; ${x(i.minecoinsOut)} MC`:""}
                                      </div>
                                    </td>
                                    <td class="mono">${l(i.paymentChannel)}</td>
                                    <td class="num-right mono">${y(i.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${y(i.capitalCostIdr)}</td>
                                    <td class="num-right mono" style="color:${i.profitIdr>=0?"var(--success)":"var(--danger)"};font-weight:800;">${y(i.profitIdr)}</td>
                                  </tr>
                                `).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${n.page} of ${n.totalPages} &middot; ${x(n.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${n.page<=1?"disabled":""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${n.page>=n.totalPages?"disabled":""}>Next</button>
          </div>
        </div>
      </div>
    `}function De(t){let{state:e}=t,n=e.financeSummary;return`
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Finance &amp; Analytics</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">HIVE orders auto-sync &middot; manual sales are COIN only</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${A.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${A.plus}<span>Log Coin Order</span>
            </button>
          </div>
        </div>

        ${be(t)}
        ${Nt(n)}
        ${Ct(n)}
        ${Tt(n)}
        ${Rt(e)}
      </div>
    `}function Me(t,e){let n=t.querySelector("#finance-view-root");if(!n)return()=>{};let i=null,a=async()=>{let o=typeof document<"u"?document.activeElement:null,r=o?.id==="tx-search-input",d=r?o.selectionStart:null,p=r?o.selectionEnd:null;e.state.txLoading=!0;try{await te(e)}catch(c){u(c?.message||"Failed loading transactions","error")}finally{if(e.state.txLoading=!1,e.render(),r){let c=t.querySelector("#tx-search-input");if(c){if(c.focus(),d!==null&&p!==null)c.setSelectionRange(d,p)}}}};he(n,e,()=>te(e));let s=q(n,(o,r)=>{if(o==="set-tx-method")e.state.txMethodFilter=r,e.state.txPage=1,a()});return U(n,"tx-category",(o)=>{e.state.txCategoryFilter=o,e.state.txPage=1,a()}),n.querySelector("#btn-refresh-finance")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await Promise.all([Y(e),te(e)]),u("Finance synced","success")}catch(o){u(o?.message||"Failed syncing finance","error")}finally{e.state.financeLoading=!1,e.render()}}),n.querySelectorAll("[data-open-quicklog]").forEach((o)=>{o.addEventListener("click",()=>{ee(e,o.getAttribute("data-open-quicklog"))})}),n.querySelector("#tx-search-input")?.addEventListener("input",(o)=>{e.state.txSearch=o.target.value,e.state.txPage=1,clearTimeout(i),i=setTimeout(()=>{a()},280)}),n.querySelector("#btn-tx-prev")?.addEventListener("click",()=>{if((e.state.txPage||1)>1)e.state.txPage-=1,a()}),n.querySelector("#btn-tx-next")?.addEventListener("click",()=>{let o=e.state.txPagination?.totalPages||1;if((e.state.txPage||1)<o)e.state.txPage=(e.state.txPage||1)+1,a()}),()=>{clearTimeout(i),s()}}var Ot=/^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;function Q(t){if(!t)return!1;return t.status==="REFUND_REQUESTED"||Boolean(t.refundRequestedAt)&&t.status!=="REFUNDED"&&t.status!=="SUCCESS"}function _e(t){if(!t)return!1;return["FAILED","INSUFFICIENT_TOKENS","PENDING_PAYMENT","REFUND_REQUESTED"].includes(t.status)||Q(t)}function ne(t=[]){return t.filter(_e).length}var Be={FAILED:1,INSUFFICIENT_TOKENS:1,REFUND_REQUESTED:2,PENDING_PAYMENT:3,QUEUED:4,PROCESSING:4,GIFTING:4,SUCCESS:5,EXCHANGED:6,CANCELLED:7,EXPIRED:7,REFUNDED:8};function Fe(t){let e=[K(t.status)];if(Q(t)&&t.status!=="REFUND_REQUESTED")e.push('<span class="badge badge-danger">REFUND REQ</span>');return e.join("")}function Lt(t){let e=t.orderFilter||"ALL",n=(t.orderSearch||"").trim().toLowerCase(),i=t.orderSort||"NEEDS_FIRST";return[...t.orders.filter((s)=>{if(e==="NEEDS_ACTION"){if(!_e(s))return!1}else if(e==="PROCESSING"){if(!["QUEUED","PROCESSING","GIFTING"].includes(s.status))return!1}else if(e==="FAILED"){if(!["FAILED","INSUFFICIENT_TOKENS"].includes(s.status))return!1}else if(e==="REFUND_REQUESTED"){if(!Q(s))return!1}else if(e!=="ALL"&&s.status!==e)return!1;if(n){if(![s.id,s.gamertag,s.itemName,s.platformUserId,s.voucherCode].filter(Boolean).join(" ").toLowerCase().includes(n))return!1}return!0})].sort((s,o)=>{let r=new Date(s.createdAt||0).getTime()||0,d=new Date(o.createdAt||0).getTime()||0;if(i==="HIGHEST")return(Number(o.totalNominal)||0)-(Number(s.totalNominal)||0)||d-r;if(i==="NEEDS_FIRST"){let p=Q(s)&&s.status!=="REFUND_REQUESTED"?2:Be[s.status]||9,c=Q(o)&&o.status!=="REFUND_REQUESTED"?2:Be[o.status]||9;return p-c||d-r}return d-r})}function Pt(t){let e=[],n=t.status;if(n==="PENDING_PAYMENT")e.push(`<button type="button" data-order-act="paid" data-order-id="${l(t.id)}" class="btn btn-sm btn-success">Mark Paid</button>`),e.push(`<button type="button" data-order-act="cancel" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))e.push(`<button type="button" data-order-act="retry" data-order-id="${l(t.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`),e.push(`<button type="button" data-order-act="fixtag" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`),e.push(`<button type="button" data-order-act="complete" data-order-id="${l(t.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);if((Q(t)||["FAILED","INSUFFICIENT_TOKENS","CANCELLED"].includes(n))&&!["REFUNDED","SUCCESS","PENDING_PAYMENT","EXPIRED"].includes(n))e.push(`<button type="button" data-order-act="refund" data-order-id="${l(t.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);if(["FAILED","INSUFFICIENT_TOKENS","QUEUED","PROCESSING","GIFTING"].includes(n))e.push(`<button type="button" data-order-act="cancel" data-order-id="${l(t.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);if(n==="SUCCESS")e.push('<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>');return e.join("")}function Ue(t,e){if(!t)return'<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>';let n=Boolean(e.orderActionSilent);return`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${l(t.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${l(t.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          ${Fe(t)}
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
          <strong class="mono">${y(t.totalNominal)}</strong>
        </div>
        ${t.voucherCode?`<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${l(t.voucherCode)} (-${y(t.voucherDiscountNominal)})</span>
                   </div>`:""}
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(t.tokenCost||0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Created</span>
          <span class="mono">${l(P(t.createdAt))}</span>
        </div>
      </div>

      ${t.failureReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Failure: ${l(t.failureReason)}</div>`:""}
      ${t.refundRequestedReason?`<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${l(P(t.refundRequestedAt))}): ${l(t.refundRequestedReason)}</div>`:""}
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

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);">
        ${Pt(t)}
      </div>
    `}function je(t){let e=Lt(t),n=e.find((i)=>i.id===t.selectedOrderId)||e[0]||null;if(n&&t.selectedOrderId!==n.id)t.selectedOrderId=n.id;if(e.length===0)return`
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;return`
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${e.map((i)=>`
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${n&&n.id===i.id?"border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);":""}"
                      data-select-order="${l(i.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${l(i.id)}</strong>
                            ${Fe(i)}
                            <span class="badge badge-muted">${l(i.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${l(i.itemName)} &rarr; <span style="color:var(--accent-text);">${l(i.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${l(P(i.createdAt))} &middot; ${l(i.platformUserId||"-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${y(i.totalNominal)}</div>
                          <div class="mono" style="font-size:12px;color:var(--text-muted);">${Number(i.tokenCost||0)} tok</div>
                        </div>
                      </div>
                      ${i.failureReason?`<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${l(i.failureReason)}</div>`:""}
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${l(i.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `).join("")}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${Ue(n,t)}
        </div>
      </div>
    `}async function F(t){let e=await k("/api/orders?limit=50");return t.state.orders=Array.isArray(e.orders)?e.orders:[],t.state.orders}function Ve(t){let{state:e}=t,n=ne(e.orders),i=[{value:"ALL",label:`All (${e.orders.length})`},{value:"NEEDS_ACTION",label:`Needs Action (${n})`},{value:"PENDING_PAYMENT",label:"Pending"},{value:"PROCESSING",label:"Processing"},{value:"FAILED",label:"Failed"},{value:"REFUND_REQUESTED",label:"Refund Req"},{value:"SUCCESS",label:"Success"}],a=[{value:"NEEDS_FIRST",label:"Sort: Needs Action First"},{value:"NEWEST",label:"Sort: Newest First"},{value:"HIGHEST",label:"Sort: Highest Nominal"}];return`
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Orders Queue</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live order status, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${A.refresh}<span>${e.ordersLoading?"Syncing...":"Refresh"}</span>
          </button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
          ${M({options:i,value:e.orderFilter||"ALL",action:"order-filter"})}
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
            ${S({id:"order-sort",options:a,value:e.orderSort||"NEEDS_FIRST",action:"set-order-sort"})}
          </div>
        </div>

        <div id="orders-results">
          ${je(e)}
        </div>
      </div>
    `}function zt(t,e){let n=Boolean(e.state.orderActionSilent),i=`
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
    `;B(i,(a)=>{let s=a.querySelector("#edit-gamertag-input");s?.focus(),s?.select();let o=a.querySelector("#switch-fixtag-silent");o?.addEventListener("click",()=>{n=!n,o.setAttribute("aria-checked",n?"true":"false")});let r=a.querySelector("#edit-gamertag-form"),d=a.querySelector("#btn-save-gamertag");r?.addEventListener("submit",async(p)=>{p.preventDefault();let c=(s?.value||"").trim();if(!Ot.test(c)){u("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).","error");return}d.disabled=!0;try{await w(`/api/orders/${encodeURIComponent(t.id)}/update-gamertag`,{gamertag:c,silent:n}),C(),u(`Updated gamertag for ${t.id} to ${c}`,"success"),await F(e),e.render()}catch(m){u(m?.message||"Failed updating gamertag","error"),d.disabled=!1}})})}function qt(t,e){let n=`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${Ue(t,e.state)}
      </div>
    `;B(n,(i)=>{i.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click",(a)=>{e.state.orderActionSilent=!e.state.orderActionSilent,a.currentTarget.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false")}),i.querySelectorAll("[data-order-act]").forEach((a)=>{a.addEventListener("click",()=>{let s=a.getAttribute("data-order-act"),o=a.getAttribute("data-order-id");C(),Ge(o,s,e)})})})}async function Ge(t,e,n){let i=n.state.orders.find((s)=>s.id===t);if(!i)return;let a=Boolean(n.state.orderActionSilent);if(e==="fixtag"){zt(i,n);return}if(e==="retry"){try{await w(`/api/orders/${encodeURIComponent(i.id)}/retry`,{silent:a}),u(`Order ${i.id} re-enqueued for gifting`,"success"),await F(n),n.render()}catch(s){u(s?.message||"Retry failed","error")}return}if(e==="paid"){D({title:`Mark ${i.id} Paid?`,message:`This records manual payment for ${i.itemName} (${y(i.totalNominal)}) and queues gifting to ${i.gamertag}.`,confirmLabel:"Mark Paid & Queue",confirmTone:"btn-success",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:s})=>{await w(`/api/orders/${encodeURIComponent(i.id)}/paid`,{silent:s}),u(`Order ${i.id} marked paid`,"success"),await F(n),n.render()}});return}if(e==="complete"){D({title:`Complete ${i.id} Manually?`,message:`Marks ${i.id} as SUCCESS without waiting for automated bot delivery.`,confirmLabel:"Mark SUCCESS",confirmTone:"btn-primary",showSilentToggle:!0,defaultSilent:a,onConfirm:async({silent:s})=>{await w(`/api/orders/${encodeURIComponent(i.id)}/manual-complete`,{silent:s}),u(`Order ${i.id} marked SUCCESS`,"success"),await F(n),n.render()}});return}if(e==="refund"){D({title:`Mark ${i.id} Refunded?`,message:`Marks ${i.id} (${y(i.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,confirmLabel:"Confirm Refunded",confirmTone:"btn-danger",noteLabel:"Refund Note (optional)",notePlaceholder:"e.g. Refunded via QRIS/Bank transfer",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:s,silent:o})=>{await w(`/api/orders/${encodeURIComponent(i.id)}/refund`,{note:s||void 0,silent:o}),u(`Order ${i.id} marked REFUNDED`,"info"),await F(n),n.render()}});return}if(e==="cancel")D({title:`Cancel ${i.id}?`,message:`Cancels order ${i.id} (${i.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,confirmLabel:"Cancel Order",confirmTone:"btn-danger",noteLabel:"Reason (optional)",notePlaceholder:"Cancelled by admin",showSilentToggle:!0,defaultSilent:a,onConfirm:async({note:s,silent:o})=>{await w(`/api/orders/${encodeURIComponent(i.id)}/cancel`,{reason:s||"Cancelled by admin",force:!0,silent:o}),u(`Order ${i.id} cancelled`,"info"),await F(n),n.render()}})}function He(t,e){let n=t.querySelector("#orders-view-root");if(!n)return()=>{};let i=n.querySelector("#orders-results"),a=()=>{if(i)i.innerHTML=je(e.state)},s=q(n,(p,c)=>{if(p==="set-order-sort")e.state.orderSort=c,a()});n.querySelector("#btn-refresh-orders")?.addEventListener("click",async()=>{e.state.ordersLoading=!0,e.render();try{await F(e),u("Orders synced","success")}catch(p){u(p?.message||"Failed loading orders","error")}finally{e.state.ordersLoading=!1,e.render()}}),n.querySelectorAll("[data-pill-action='order-filter']").forEach((p)=>{p.addEventListener("click",()=>{e.state.orderFilter=p.getAttribute("data-pill-val"),e.render()})}),n.querySelector("#order-search-input")?.addEventListener("input",(p)=>{e.state.orderSearch=p.target.value,a()});let d=(p)=>{let c=p.target.closest("[data-inspect-order]");if(c){let v=c.getAttribute("data-inspect-order");e.state.selectedOrderId=v;let h=e.state.orders.find((E)=>E.id===v);if(h)qt(h,e);return}let m=p.target.closest("[data-order-act]");if(m){let v=m.getAttribute("data-order-act"),h=m.getAttribute("data-order-id");Ge(h,v,e);return}let b=p.target.closest("[data-zw-switch='toggle-order-silent']");if(b){e.state.orderActionSilent=!e.state.orderActionSilent,b.setAttribute("aria-checked",e.state.orderActionSilent?"true":"false");return}let g=p.target.closest("[data-select-order]");if(g&&!p.target.closest("button"))e.state.selectedOrderId=g.getAttribute("data-select-order"),a()};return i?.addEventListener("click",d),()=>{s(),i?.removeEventListener("click",d)}}var ae={brlRateIdr:3120,tryRateIdr:null,minecoinRateIdr:14.8,tokenRateIdr:1773.05};function X(t){return Number(t||0).toLocaleString("id-ID",{minimumFractionDigits:0,maximumFractionDigits:2})}function Dt(t=[]){let e=(Array.isArray(t)?t:[]).slice(-12).map((r)=>Math.max(0,Number(r.revenue)||0));if(e.length<2)return`
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;let n=Math.max(1,...e),i=e.map((r,d)=>{let p=8+d/(e.length-1)*244,c=52-r/n*40;return{x:Math.round(p*10)/10,y:Math.round(c*10)/10}}),a=i.map((r,d)=>`${d===0?"M":"L"}${r.x},${r.y}`).join(" "),s=`${a} L252,58 L8,58 Z`,o=i[i.length-1];return`
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${s}" fill="url(#zwSparkArea)"/>
        <path d="${a}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${o.x}" cy="${o.y}" r="4" fill="var(--success)"/>
      </svg>
    `}function xe(t,e){let n=Math.max(1,Math.min(500,Math.round(Number(t)||5))),i=n*7000,a=Math.round(i*0.9),s=Math.round(n*(Number(e)||ae.tokenRateIdr)),o=i-s,r=i>0?Math.round(o/i*100):0;return{cleanQty:n,finalPrice:i,specialPrice:a,capitalCost:s,estProfit:o,estMargin:r}}function we(t){return`
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price</span><strong>${y(t.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10%)</span><strong style="color:var(--accent-text);">${y(t.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost</span><span>${y(t.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:var(--success);">${y(t.estProfit)} (${t.estMargin}%)</strong></div>
    `}function We(t,e){let n=(t||[]).find((o)=>o.month===e)||(t||[])[0]||{month:"No Data",netProfit:0},i=Number(n.netProfit)||0,a=i>0?Math.round(i*0.7):0,s=i-a;return{month:n.month,net:i,prive70:a,retained30:s}}function Ke(t){return`
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${y(t.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${y(t.retained30)}</div>
      </div>
    `}function Mt(t,e){let n=e?.accountWallets||(t.accounts||[]).filter((s)=>s.status!=="RETIRED"&&s.status!=="BANNED").map((s)=>({id:s.id,gamertag:s.gamertag,status:s.status,brl:0,tryHist:0,minecoins:0,tokens:s.tokenBalance||0,costumeTokens:s.costumeTokens||0})),i=e?.weightedRates||ae,a=e?.assetValuation||{minecoinsCount:0,minecoinsIdr:0,tokensCount:n.reduce((s,o)=>s+(Number(o.tokens)||0),0),tokensIdr:0,brlCount:0,brlIdr:0,totalIdr:0};return`
      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${n.length===0?'<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>':n.map((s)=>`
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${l(s.gamertag)}</strong>
                                    ${K(s.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${s.costumeTokens>0?`${x(s.costumeTokens)} costume &middot; `:""}TRY Hist: ${x(s.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${l(X(s.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${x(s.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${x(s.tokens)}</div>
                                  </div>
                                </div>
                              </div>
                            `).join("")}
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Asset Valuation &amp; Weighted Rates</h3>
            <div style="font-size:12px;color:var(--text-muted);">Live inventory value formula from weighted ledger cost</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${x(a.minecoinsCount)} &times; Rp ${l(X(i.minecoinRateIdr))})</span></span>
              <strong class="mono">${y(a.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${x(a.tokensCount)} &times; Rp ${l(X(i.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${y(a.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${l(X(a.brlCount))} &times; Rp ${l(X(i.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${y(a.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${i.tryRateIdr!==null&&i.tryRateIdr!==void 0?`Rp ${l(X(i.tryRateIdr))}`:"Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${y(a.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `}function Bt(t,e){let n=e?.monthlyMatrix||[],i=e?.weightedRates?.tokenRateIdr||ae.tokenRateIdr,a=xe(t.calcTokenQty,i),s=We(n,t.priveMonth),o=n.length>0?n.map((r)=>({value:r.month,label:`${r.month} · Net ${y(r.netProfit)}`})):[{value:"",label:"No monthly history yet"}];return`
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
                                      <td style="font-family:var(--font-sans);font-weight:700;">${l(r.month)} (${x(r.sales)})</td>
                                      <td class="num-right">${y(r.grossRevenue)}</td>
                                      <td class="num-right" style="color:var(--danger);">${y(r.opCost)}</td>
                                      <td class="num-right" style="color:${r.netProfit>=0?"var(--success)":"var(--danger)"};font-weight:800;">${y(r.netProfit)}</td>
                                      <td class="num-right"><strong>${r.marginPercent}%</strong></td>
                                    </tr>
                                  `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="surface" style="padding:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <h3 style="margin:0;font-size:14.5px;font-weight:800;">Price Calculator</h3>
              <span class="badge badge-accent mono">Rp 7.000 / tok</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Decrease token quantity">-</button>
              <input id="calc-token-qty" type="number" min="1" max="500" value="${a.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
              <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Increase token quantity">+</button>
            </div>
            <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
              ${we(a)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${S({id:"prive-month",options:o,value:s.month,action:"set-prive-month"})}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${Ke(s)}
            </div>
          </div>
        </div>
      </div>
    `}function Ye(t){let{state:e}=t,n=e.financeSummary,i=ne(e.orders||[]),a=n?.channels||{QRIS:0,DANA:0,GOPAY:0,BANK:0},s=[{name:"QRIS",tag:"Auto",amount:a.QRIS||0,color:"var(--text-primary)"},{name:"DANA",tag:"Wallet",amount:a.DANA||0,color:"var(--text-primary)"},{name:"GOPAY",tag:"Wallet",amount:a.GOPAY||0,color:"var(--text-primary)"},{name:"BANK",tag:"Transfer",amount:a.BANK||0,color:"var(--text-primary)"},{name:"Capital Injected",tag:"Equity",amount:n?.capitalInjected||0,color:"var(--text-primary)"},{name:"Total Prive",tag:"Drawn",amount:n?.totalWithdrawn||0,color:"var(--warning)"}];return`
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!n?'<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>':""}
        ${i>0?`<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${A.bell}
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
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${y(n?.bankBalance||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${y(n?.netWorth||0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${y(n?.assetValuation?.totalIdr||0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${Dt(n?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${y(n?.cashbackInterest||0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip -->
          <div class="grid-6">
            ${s.map((o)=>`
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${l(o.name)}</span>
                          <span>${l(o.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${o.color};margin-top:3px;">${y(o.amount)}</div>
                      </div>
                    `).join("")}
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;border-top:1px solid var(--border);">
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">+ Coin Sale</button>
              <button type="button" data-open-quicklog="FX_DEPOSIT" class="btn btn-sm btn-secondary btn-pill">+ Deposit BRL</button>
              <button type="button" data-open-quicklog="TOKEN_CONVERT" class="btn btn-sm btn-secondary btn-pill">+ Buy Tokens</button>
              <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary btn-pill">+ OP / Prive</button>
              <button type="button" data-open-quicklog="BANK_ADJUST" class="btn btn-sm btn-secondary btn-pill" style="border-color:var(--accent);color:var(--accent-text);">+ Reconcile Bank</button>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
                ${A.refresh}<span>${e.financeLoading?"Syncing...":"Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${be(t)}
        ${Mt(e,n)}
        ${Bt(e,n)}
      </div>
    `}function Qe(t,e){let n=t.querySelector("#home-view-root");if(!n)return()=>{};he(n,e);let i=q(n,(o,r)=>{if(o==="set-prive-month"){e.state.priveMonth=r;let d=We(e.state.financeSummary?.monthlyMatrix||[],r),p=n.querySelector("#prive-calc-results");if(p)p.innerHTML=Ke(d)}});n.querySelectorAll("[data-open-quicklog]").forEach((o)=>{o.addEventListener("click",()=>{ee(e,o.getAttribute("data-open-quicklog"))})}),n.querySelector("#btn-refresh-home")?.addEventListener("click",async()=>{e.state.financeLoading=!0;try{await Y(e),u("Vault summary synced","success")}catch(o){u(o?.message||"Failed syncing vault summary","error")}finally{e.state.financeLoading=!1,e.render()}});let a=(o)=>{let r=e.state.financeSummary?.weightedRates?.tokenRateIdr||ae.tokenRateIdr,d=xe(o,r);e.state.calcTokenQty=d.cleanQty;let p=n.querySelector("#calc-token-qty");if(p&&Number(p.value)!==d.cleanQty)p.value=String(d.cleanQty);let c=n.querySelector("#price-calc-results");if(c)c.innerHTML=we(d)};n.querySelectorAll("[data-qty-step]").forEach((o)=>{o.addEventListener("click",()=>{let r=Number(o.getAttribute("data-qty-step"))||0;a((Number(e.state.calcTokenQty)||5)+r)})});let s=n.querySelector("#calc-token-qty");return s?.addEventListener("input",(o)=>{let r=Number(o.target.value);if(!Number.isFinite(r)||r<1)return;let d=e.state.financeSummary?.weightedRates?.tokenRateIdr||ae.tokenRateIdr,p=xe(r,d);e.state.calcTokenQty=p.cleanQty;let c=n.querySelector("#price-calc-results");if(c)c.innerHTML=we(p)}),s?.addEventListener("blur",()=>{a(e.state.calcTokenQty)}),()=>{i()}}var _t=5242880,Ft=new Set(["image/jpeg","image/png","image/webp"]);function Ut(t){let e="=".repeat((4-t.length%4)%4),n=(t+e).replace(/-/g,"+").replace(/_/g,"/"),i=window.atob(n),a=new Uint8Array(i.length);for(let s=0;s<i.length;++s)a[s]=i.charCodeAt(s);return a}function Xe(t){if(!t)return"";let e=new Uint8Array(t),n="";for(let i=0;i<e.byteLength;i++)n+=String.fromCharCode(e[i]);return window.btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function et(t){return new Promise((e,n)=>{if(!t){n(Error("No file selected"));return}if(!Ft.has(t.type)){n(Error("Image must be JPEG, PNG, or WebP"));return}if(t.size>_t){n(Error("Image exceeds 5 MB limit"));return}let i=new FileReader;i.onload=()=>{let a=String(i.result||""),s=a.indexOf(","),o=s>=0?a.slice(s+1):a;e({imageBase64:o,imageMimetype:t.type,previewUrl:a})},i.onerror=()=>n(Error("Failed reading image file")),i.readAsDataURL(t)})}function jt(){if(typeof navigator>"u")return"Admin Browser";let t=navigator.userAgent||"";if(/Android/i.test(t))return"Android PWA";if(/iPhone|iPad/i.test(t))return"iOS Device";if(/Linux/i.test(t))return"Linux Desktop";if(/Windows/i.test(t))return"Windows Desktop";if(/Mac/i.test(t))return"Mac Desktop";return"Admin Browser"}async function Vt(){if(typeof window>"u"||!("serviceWorker"in navigator)||!("PushManager"in window))return null;try{let t=await navigator.serviceWorker.getRegistration();if(!t)return null;let e=await t.pushManager.getSubscription();return e?e.endpoint:null}catch{return null}}async function I(t){let[e,n,i,a,s,o,r,d,p,c]=await Promise.allSettled([k("/api/accounts?includeArchived=true"),k("/api/admin/maintenance"),k("/api/vouchers/status"),k("/api/vouchers"),k("/api/banners/admin"),k("/api/featured"),k("/api/catalog"),k("/api/admin/push/vapid-public-key"),k("/api/admin/push/subscriptions"),Vt()]),{state:m}=t;if(e.status==="fulfilled")m.accounts=Array.isArray(e.value.accounts)?e.value.accounts:[],m.accountsSummary={totalTokens:Number(e.value.totalTokens)||0,totalCostumeTokens:Number(e.value.totalCostumeTokens)||0,archivedCount:Number(e.value.archivedCount)||0};if(n.status==="fulfilled")m.maintenance=n.value.maintenance||{active:!1,reason:null};if(i.status==="fulfilled")m.globalDiscount=Number(i.value.discountPercent)||0;if(a.status==="fulfilled")m.vouchers=Array.isArray(a.value.vouchers)?a.value.vouchers:[];if(s.status==="fulfilled")m.banners=Array.isArray(s.value.banners)?s.value.banners:[];if(o.status==="fulfilled")m.featured=o.value.featured||null;if(r.status==="fulfilled")m.catalogItems=Array.isArray(r.value.items)?r.value.items:[];if(d.status==="fulfilled")m.vapid={publicKey:d.value.publicKey||"",configured:Boolean(d.value.configured)};if(p.status==="fulfilled")m.pushSubscriptions=Array.isArray(p.value.subscriptions)?p.value.subscriptions:[];if(c.status==="fulfilled")m.localPushEndpoint=c.value}function Gt(t){let e=Boolean(t.showArchivedAccounts),n=t.accounts.filter((s)=>e?!0:s.status!=="RETIRED"&&s.status!=="BANNED"),i=t.accountsSummary?.totalTokens??0,a=t.accountsSummary?.archivedCount??0;return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${x(i)} tok</strong>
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
                    ${n.map((s)=>{let o=s.status==="RETIRED"||s.status==="BANNED";return`
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${o?"opacity:0.78;":""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${l(s.gamertag)}</strong>
                                      ${K(s.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${l(le(s.lastSyncedAt))}
                                      ${s.costumeTokens>0?` &middot; ${x(s.costumeTokens)} costume tok`:""}
                                    </div>
                                    ${s.statusNote?`<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${l(s.statusNote)}</div>`:""}
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${x(s.tokenBalance)} tok</strong>
                                </div>
                                ${!o?`<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${l(s.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${l(s.id)}" class="btn btn-sm btn-secondary">${s.status==="DISABLED"?"Enable":"Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${l(s.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${l(s.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`:`<div style="font-size:11.5px;color:var(--text-muted);">Archived ${l(P(s.retiredAt))}</div>`}
                              </div>
                            `}).join("")}
                   </div>`}
      </div>
    `}function Ht(t){let e=t.maintenance||{active:!1,reason:null},i=[0,5,10,15,20,25,30].map((a)=>({value:String(a),label:`${a}%`}));return`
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
          ${e.nextScheduledSyncAt?`<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${l(P(e.nextScheduledSyncAt))} (${l(e.timezone||"UTC+7")})</div>`:""}
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(t.globalDiscount)||0}%</strong>
          </div>
          ${M({options:i,value:String(t.globalDiscount||0),action:"set-discount"})}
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
    `}function Wt(t){return`
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${t.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${t.vouchers.length===0?'<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>':`<div style="display:flex;flex-direction:column;gap:8px;">
                    ${t.vouchers.map((e)=>{let n=e.discountType==="PERCENT"?`${e.discountValue}%`:y(e.discountValue),i=e.maxUses?`${e.usedCount}/${e.maxUses}`:`${e.usedCount}/∞`;return`
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${l(e.code)}</strong>
                                      <span class="badge badge-accent mono">${l(n)}</span>
                                      <span class="badge ${e.active?"badge-success":"badge-muted"}">${e.active?"ACTIVE":"INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${l(i)}
                                      ${e.expiresAt?` &middot; Expires ${l(P(e.expiresAt))}`:" &middot; No expiry"}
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
    `}function Kt(t){let e=t.featured||{};return`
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
    `}function Yt(t){let e=H(),n=t.vapid||{configured:!1,publicKey:""},i=typeof window<"u"&&"serviceWorker"in navigator&&"PushManager"in window,a=Boolean(t.localPushEndpoint);return`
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
                ${!n.configured?"Server VAPID keys not configured":!i?"Browser PushManager unavailable":a?"This device is subscribed to push alerts":"Enable push alerts for paid, failed & refund orders"}
              </div>
            </div>
            ${O({id:"switch-push-device",checked:a,label:"Toggle Push Alerts on This Device",disabled:!n.configured||!i||Boolean(t.pushBusy)})}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${t.pushSubscriptions.length===0?'<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>':t.pushSubscriptions.map((s)=>{let o=t.localPushEndpoint&&s.endpoint===t.localPushEndpoint;return`
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${l(s.deviceLabel)}</strong>
                                      ${o?'<span class="badge badge-success">This Device</span>':""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${l(s.lastUsedAt?le(s.lastUsedAt):le(s.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${l(s.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `}).join("")}
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!n.configured?"disabled":""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `}function tt(t){let{state:e}=t;return`
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">GiftAccounts, maintenance, discounts, vouchers, banners, PIN &amp; Web Push</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${A.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="grid-2">
          ${Gt(e)}
          ${Ht(e)}
        </div>

        <div class="grid-2">
          ${Wt(e)}
          ${Kt(e)}
        </div>

        ${Yt(e)}
      </div>
    `}function Qt(t){B(`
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
        `,async(e)=>{let n=e.querySelector("#ms-login-status");try{let i=await w("/api/accounts/login",{});if(!e.isConnected)return;let a=i.fullUrl||i.verificationUri||"https://www.microsoft.com/link";n.innerHTML=`
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">ENTER THIS DEVICE CODE AT MICROSOFT</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${l(i.userCode)}</div>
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
                `,e.querySelector("#btn-copy-device-code")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.userCode||""),u("Device code copied","success")}catch{u("Copy failed; select code manually","warning")}}),e.querySelector("#btn-check-ms-done")?.addEventListener("click",async()=>{await I(t),t.render(),C(),u("Accounts refreshed","success")})}catch(i){if(!e.isConnected)return;n.innerHTML=`
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${l(i?.message||"Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `}})}function Je(t,e){let n=Boolean(t),i=t?.discountType||"PERCENT",a=t?Boolean(t.active):!0,s=ke(t?.expiresAt),o=`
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
            ${M({options:[{value:"PERCENT",label:"Percentage (%)"},{value:"FLAT",label:"Flat (Rp)"}],value:i,action:"v-type"})}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${l(t?.discountValue??10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${t?.maxUses??""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${l(s)}" />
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
    `;B(o,(r)=>{let d=r.querySelector("#v-val-label");U(r,"v-type",(p)=>{if(i=p,d)d.textContent=i==="PERCENT"?"Percent (1–90)":"Flat Amount (Rp >= 1000)"}),r.querySelector("#v-active-switch")?.addEventListener("click",(p)=>{a=!a,p.currentTarget.setAttribute("aria-checked",a?"true":"false")}),r.querySelector("#voucher-modal-form")?.addEventListener("submit",async(p)=>{p.preventDefault();let c=r.querySelector("#v-code").value.trim().toUpperCase(),m=Number(r.querySelector("#v-val").value),b=r.querySelector("#v-max").value.trim(),g=r.querySelector("#v-exp").value.trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(c)){u("Code must be 3–20 alphanumeric, '-' or '_' chars","error");return}if(i==="PERCENT"&&(m<1||m>90)){u("Percentage discount must be 1–90%","error");return}if(i==="FLAT"&&m<1000){u("Flat discount must be at least Rp 1.000","error");return}let v={discountType:i,discountValue:m,maxUses:b?Number(b):null,expiresAt:g?new Date(g).toISOString():null},h=r.querySelector("#v-submit");h.disabled=!0;try{if(n)await V(`/api/vouchers/${encodeURIComponent(c)}`,{...v,active:a}),u(`Updated voucher ${c}`,"success");else await w("/api/vouchers",{code:c,...v}),u(`Created voucher ${c}`,"success");C(),await I(e),e.render()}catch(E){u(E?.message||"Failed saving voucher","error"),h.disabled=!1}})})}function Ze(t,e){let n=Boolean(t),i=t?.actionType||"NONE",a=t?Boolean(t.enabled):!0,s=t?.imageUrl?"url":"upload",o=null,r=[{value:"NONE",label:"None (Display only)"},{value:"ITEM",label:"Open Store Item"},{value:"CATEGORY",label:"Filter Category"},{value:"VOUCHER",label:"Apply Voucher"},{value:"URL",label:"External HTTPS URL"}],d=(e.state.catalogItems||[]).map((c)=>({value:c.name,label:`${c.name} (${c.tokenCost} tok)`})),p=`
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
            ${S({id:"b-action-type",options:r,value:i,action:"set-banner-act"})}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${l(t?.actionValue||"")}" placeholder="Item name / URL / voucher" />
            ${d.length>0?`<div id="b-item-picker-wrap" style="display:${i==="ITEM"?"block":"none"};margin-top:4px;">
                         ${S({id:"b-item-picker",options:d,value:t?.actionValue||d[0]?.value,action:"pick-banner-item",placeholder:"Pick catalog item..."})}
                       </div>`:""}
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${n?"(leave blank to keep current)":"(required)"}</span>
            ${M({options:[{value:"upload",label:"Upload File"},{value:"url",label:"HTTPS URL"}],value:s,action:"b-img-mode"})}
          </div>
          <div id="b-img-upload-box" style="display:${s==="upload"?"block":"none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${s==="url"?"block":"none"};">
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
    `;B(p,(c)=>{let m=c.querySelector("#b-item-picker-wrap"),b=c.querySelector("#b-action-val"),g=c.querySelector("#b-img-upload-box"),v=c.querySelector("#b-img-url-box"),h=q(c,(E,R)=>{if(E==="set-banner-act"){if(i=R,m)m.style.display=i==="ITEM"?"block":"none"}else if(E==="pick-banner-item"&&b)b.value=R});return U(c,"b-img-mode",(E)=>{if(s=E,g)g.style.display=s==="upload"?"block":"none";if(v)v.style.display=s==="url"?"block":"none"}),c.querySelector("#b-img-file")?.addEventListener("change",async(E)=>{let R=E.target.files?.[0];if(!R){o=null;return}try{o=await et(R),u(`Image ready (${Math.round(R.size/1024)} KB)`,"info")}catch(z){o=null,E.target.value="",u(z?.message||"Invalid image","error")}}),c.querySelector("#b-enabled-switch")?.addEventListener("click",(E)=>{a=!a,E.currentTarget.setAttribute("aria-checked",a?"true":"false")}),c.querySelector("#banner-modal-form")?.addEventListener("submit",async(E)=>{E.preventDefault();let R={title:c.querySelector("#b-title").value.trim(),subtitle:c.querySelector("#b-subtitle").value.trim()||null,badge:c.querySelector("#b-badge").value.trim()||null,ctaLabel:c.querySelector("#b-cta").value.trim()||null,actionType:i,actionValue:i==="NONE"?null:b.value.trim()||null,sortOrder:Number(c.querySelector("#b-sort").value)||0,enabled:a};if(s==="upload"){if(o)R.imageBase64=o.imageBase64,R.imageMimetype=o.imageMimetype;else if(!n){u("Please upload a banner image or switch to HTTPS URL","error");return}}else{let _=c.querySelector("#b-img-url").value.trim();if(_)R.imageUrl=_;else if(!n){u("Please enter an https:// image URL","error");return}}let z=c.querySelector("#b-submit");z.disabled=!0;try{if(n)await V(`/api/banners/${encodeURIComponent(t.id)}`,R),u("Banner updated","success");else await w("/api/banners",R),u("Banner created","success");C(),await I(e),e.render()}catch(_){u(_?.message||"Failed saving banner","error"),z.disabled=!1}}),h})}function Xt(t){let e=t.state.featured||{},n=(t.state.catalogItems||[]).map((r)=>({value:r.name,label:`${r.name} (${r.tokenCost} tok)`})),i=e.itemName||n[0]?.value||"",a=e.configured?Boolean(e.enabled):!0,s=null,o=`
      <form id="featured-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">Configure Featured Bundle</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Featured Item Name</span>
          ${n.length>0?S({id:"f-item-select",options:n,value:i,action:"pick-featured-item",placeholder:"Choose catalog item..."}):""}
          <input id="f-item-input" type="text" class="field-input" value="${l(i)}" maxlength="200" required placeholder="Exact active catalog item name" />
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
    `;B(o,(r)=>{let d=r.querySelector("#f-item-input"),p=q(r,(c,m)=>{if(c==="pick-featured-item"){if(i=m,d)d.value=m}});return r.querySelector("#f-img-file")?.addEventListener("change",async(c)=>{let m=c.target.files?.[0];if(!m){s=null;return}try{s=await et(m),u("Featured image ready","info")}catch(b){s=null,c.target.value="",u(b?.message||"Invalid image","error")}}),r.querySelector("#f-enabled-switch")?.addEventListener("click",(c)=>{a=!a,c.currentTarget.setAttribute("aria-checked",a?"true":"false")}),r.querySelector("#featured-modal-form")?.addEventListener("submit",async(c)=>{c.preventDefault();let m=d.value.trim(),b=r.querySelector("#f-message").value.trim();if(!m||!b){u("Item name and promo message are required","error");return}let g={itemName:m,customMessage:b,enabled:a};if(s)g.imageBase64=s.imageBase64,g.imageMimetype=s.imageMimetype;let v=r.querySelector("#f-submit");v.disabled=!0;try{await Ae("/api/featured",g),C(),u("Featured bundle updated","success"),await I(t),t.render()}catch(h){u(h?.message||"Failed saving featured bundle","error"),v.disabled=!1}}),p})}async function Jt(t){let{state:e}=t;if(!("serviceWorker"in navigator)||!("PushManager"in window)){u("Web Push is not supported in this browser","error");return}e.pushBusy=!0,t.render();try{let n=await navigator.serviceWorker.ready,i=await n.pushManager.getSubscription();if(i){let a=i.endpoint;await i.unsubscribe();let s=e.pushSubscriptions.find((o)=>o.endpoint===a);if(s)await G(`/api/admin/push/subscriptions/${encodeURIComponent(s.id)}`);e.localPushEndpoint=null,u("Web Push disabled on this device","info")}else{if(await Notification.requestPermission()!=="granted"){u("Notification permission denied by browser","warning");return}let s=e.vapid?.publicKey;if(!s){u("VAPID public key is not configured on backend","error");return}let o=await n.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Ut(s)}),r=Xe(o.getKey("p256dh")),d=Xe(o.getKey("auth"));await w("/api/admin/push/subscribe",{endpoint:o.endpoint,keys:{p256dh:r,auth:d},deviceLabel:jt(),userAgent:navigator.userAgent}),e.localPushEndpoint=o.endpoint,u("Web Push enabled on this device","success")}await I(t)}catch(n){u(n?.message||"Push subscription update failed","error")}finally{e.pushBusy=!1,t.render()}}async function Zt(t,e,n){let i=n.state.accounts.find((a)=>a.id===t);if(!i)return;if(e==="refresh"){try{await w(`/api/accounts/${encodeURIComponent(t)}/refresh`,{}),u(`Refreshed ${i.gamertag}`,"success"),await I(n),n.render()}catch(a){u(a?.message||`Failed refreshing ${i.gamertag}`,"error")}return}if(e==="toggle"){let a=i.status==="DISABLED"?"ACTIVE":"DISABLED";try{await V(`/api/accounts/${encodeURIComponent(t)}`,{status:a}),u(`${i.gamertag} set to ${a}`,"success"),await I(n),n.render()}catch(s){u(s?.message||"Failed updating account status","error")}return}if(e==="retire"){D({title:`Archive ${i.gamertag} (RETIRED)?`,message:"Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",confirmLabel:"Archive Account",confirmTone:"btn-warning",noteLabel:"Archive Note (optional)",notePlaceholder:"e.g. Drained & retired",onConfirm:async({note:a})=>{await w(`/api/accounts/${encodeURIComponent(t)}/retire`,a?{note:a}:{}),u(`${i.gamertag} archived (RETIRED)`,"info"),await I(n),n.render()}});return}if(e==="ban")D({title:`Ban ${i.gamertag} (BANNED)?`,message:`Marks ${i.gamertag} BANNED, zeros its token balance (${i.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,confirmLabel:"Confirm Ban & Write-Off",confirmTone:"btn-danger",noteLabel:"Ban Reason (optional)",notePlaceholder:"e.g. Microsoft account suspended",onConfirm:async({note:a})=>{await w(`/api/accounts/${encodeURIComponent(t)}/ban`,a?{note:a}:{}),u(`${i.gamertag} marked BANNED`,"info"),await I(n),n.render()}})}function nt(t,e){let n=t.querySelector("#store-view-root");if(!n)return()=>{};n.querySelector("#btn-refresh-store")?.addEventListener("click",async()=>{try{await I(e),e.render(),u("Store settings synced","success")}catch(a){u(a?.message||"Refresh failed","error")}}),n.querySelector("#btn-refresh-accounts")?.addEventListener("click",async()=>{e.state.accountsRefreshing=!0,e.render();try{let a=await w("/api/accounts/refresh-all?includeArchived=true",{});u(`Refreshed ${a.refreshed??0} account(s)${a.failed?` (${a.failed} failed)`:""}`,"success"),await I(e)}catch(a){u(a?.message||"Account refresh failed","error")}finally{e.state.accountsRefreshing=!1,e.render()}}),n.querySelector("#btn-add-account")?.addEventListener("click",()=>{Qt(e)}),n.querySelector("#switch-show-archived")?.addEventListener("click",()=>{e.state.showArchivedAccounts=!e.state.showArchivedAccounts,e.render()}),n.querySelectorAll("[data-acc-act]").forEach((a)=>{a.addEventListener("click",()=>{Zt(a.getAttribute("data-acc-id"),a.getAttribute("data-acc-act"),e)})}),n.querySelector("#switch-maintenance")?.addEventListener("click",async()=>{let a=!e.state.maintenance?.active,s=n.querySelector("#input-maint-reason")?.value.trim()||void 0;try{let o=await w("/api/admin/maintenance",{active:a,reason:s});e.state.maintenance=o.maintenance,e.render(),u(`Maintenance mode ${a?"ON":"OFF"}`,a?"warning":"success")}catch(o){u(o?.message||"Failed updating maintenance","error")}}),n.querySelector("#btn-save-maint-reason")?.addEventListener("click",async()=>{let a=Boolean(e.state.maintenance?.active),s=n.querySelector("#input-maint-reason")?.value.trim()||"";try{let o=await w("/api/admin/maintenance",{active:a,reason:s});e.state.maintenance=o.maintenance,e.render(),u("Maintenance reason saved","success")}catch(o){u(o?.message||"Failed saving reason","error")}});let i=async(a)=>{let s=Math.trunc(Number(a));if(!Number.isFinite(s)||s<0||s>90){u("Discount must be 0% to 90%","error");return}try{let o=await w("/api/vouchers/discount",{percent:s});e.state.globalDiscount=Number(o.discountPercent??s),e.render(),u(`Global discount set to ${e.state.globalDiscount}%`,"success")}catch(o){u(o?.message||"Failed setting discount","error")}};return n.querySelectorAll("[data-pill-action='set-discount']").forEach((a)=>{a.addEventListener("click",()=>{i(a.getAttribute("data-pill-val"))})}),n.querySelector("#form-custom-discount")?.addEventListener("submit",(a)=>{a.preventDefault();let s=n.querySelector("#input-custom-discount")?.value;i(s)}),n.querySelector("#btn-sync-catalog")?.addEventListener("click",async(a)=>{let s=a.currentTarget;s.disabled=!0;try{let o=await k("/api/catalog/sync");u(o.message||"Catalog sync started","success")}catch(o){u(o?.message||"Catalog sync failed","error")}finally{s.disabled=!1}}),n.querySelector("#btn-sync-marketplace")?.addEventListener("click",async(a)=>{let s=a.currentTarget;s.disabled=!0;try{await w("/api/catalog/sync-marketplace",{}),u("Marketplace images enriched","success"),await I(e),e.render()}catch(o){u(o?.message||"Marketplace sync failed","error")}finally{s.disabled=!1}}),n.querySelector("#btn-new-voucher")?.addEventListener("click",()=>Je(null,e)),n.querySelectorAll("[data-voucher-edit]").forEach((a)=>{a.addEventListener("click",()=>{let s=a.getAttribute("data-voucher-edit"),o=e.state.vouchers.find((r)=>r.code===s);if(o)Je(o,e)})}),n.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((a)=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-voucher-code"),o=e.state.vouchers.find((r)=>r.code===s);if(!o)return;try{await V(`/api/vouchers/${encodeURIComponent(s)}`,{active:!o.active}),u(`Voucher ${s} ${!o.active?"activated":"deactivated"}`,"success"),await I(e),e.render()}catch(r){u(r?.message||"Failed toggling voucher","error")}})}),n.querySelectorAll("[data-voucher-del]").forEach((a)=>{a.addEventListener("click",()=>{let s=a.getAttribute("data-voucher-del");D({title:`Delete Voucher ${s}?`,message:`Permanently deletes voucher ${s} and clears its reference from past orders.`,confirmLabel:"Delete Voucher",confirmTone:"btn-danger",onConfirm:async()=>{await G(`/api/vouchers/${encodeURIComponent(s)}`),u(`Voucher ${s} deleted`,"info"),await I(e),e.render()}})})}),n.querySelector("#btn-new-banner")?.addEventListener("click",()=>Ze(null,e)),n.querySelectorAll("[data-banner-edit]").forEach((a)=>{a.addEventListener("click",()=>{let s=a.getAttribute("data-banner-edit"),o=e.state.banners.find((r)=>r.id===s);if(o)Ze(o,e)})}),n.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((a)=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-banner-id"),o=e.state.banners.find((r)=>r.id===s);if(!o)return;try{await V(`/api/banners/${encodeURIComponent(s)}`,{enabled:!o.enabled}),u(`Banner "${o.title}" ${!o.enabled?"enabled":"disabled"}`,"success"),await I(e),e.render()}catch(r){u(r?.message||"Failed updating banner","error")}})}),n.querySelectorAll("[data-banner-del]").forEach((a)=>{a.addEventListener("click",()=>{let s=a.getAttribute("data-banner-del"),o=e.state.banners.find((r)=>r.id===s);D({title:`Delete Banner "${o?.title||s}"?`,message:"Removes this banner and its stored image file from the carousel.",confirmLabel:"Delete Banner",confirmTone:"btn-danger",onConfirm:async()=>{await G(`/api/banners/${encodeURIComponent(s)}`),u("Banner deleted","info"),await I(e),e.render()}})})}),n.querySelector("#btn-edit-featured")?.addEventListener("click",()=>Xt(e)),n.querySelector("#switch-featured-enabled")?.addEventListener("click",async()=>{let a=!e.state.featured?.enabled;try{await V("/api/featured/toggle",{enabled:a}),u(`Featured bundle ${a?"enabled":"disabled"}`,"success"),await I(e),e.render()}catch(s){u(s?.message||"Failed toggling featured bundle","error")}}),n.querySelector("#switch-store-theme")?.addEventListener("click",()=>{pe(H()==="light"?"dark":"light"),e.render()}),n.querySelector("#btn-logout-vault")?.addEventListener("click",()=>{e.lockVault()}),n.querySelector("#form-change-pin")?.addEventListener("submit",async(a)=>{a.preventDefault();let s=n.querySelector("#pin-current").value.trim(),o=n.querySelector("#pin-next").value.trim(),r=n.querySelector("#pin-confirm").value.trim();if(!/^\d{4,8}$/.test(s)||!/^\d{4,8}$/.test(o)){u("PIN must be 4 to 8 digits","error");return}if(o!==r){u("New PIN and confirmation do not match","error");return}let d=n.querySelector("#btn-change-pin");d.disabled=!0;try{await w("/api/admin/auth/change-pin",{currentPin:s,newPin:o}),u("Admin PIN updated (session renewed)","success"),n.querySelector("#form-change-pin").reset()}catch(p){u(p?.message||"Failed changing PIN","error")}finally{d.disabled=!1}}),n.querySelector("#switch-push-device")?.addEventListener("click",()=>{Jt(e)}),n.querySelectorAll("[data-push-del]").forEach((a)=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-push-del");try{await G(`/api/admin/push/subscriptions/${encodeURIComponent(s)}`),u("Removed push subscription","info"),await I(e),e.render()}catch(o){u(o?.message||"Failed removing subscription","error")}})}),n.querySelector("#btn-send-test-push")?.addEventListener("click",async(a)=>{let s=a.currentTarget;s.disabled=!0;try{let o=await w("/api/admin/push/test",{title:"Zwush Vault Admin Test",body:"Native Web Push alerts are working on your device.",url:"/store"});u(`Test push dispatched (${o.sent??0} sent, ${o.failed??0} failed)`,"success")}catch(o){u(o?.message||"Failed sending test push","error")}finally{s.disabled=!1}}),()=>{}}var en=15000,tn=1e4,f={checkingAuth:!0,authenticated:!1,pinDigits:"",pinError:"",pinSubmitting:!1,activeTab:"home",pushBanner:null,orders:[],ordersLoading:!1,orderFilter:"ALL",orderSort:"NEEDS_FIRST",orderSearch:"",selectedOrderId:null,orderActionSilent:!1,accounts:[],accountsSummary:{totalTokens:0,totalCostumeTokens:0,archivedCount:0},showArchivedAccounts:!1,accountsRefreshing:!1,maintenance:{active:!1,reason:null},globalDiscount:0,vouchers:[],banners:[],featured:null,catalogItems:[],vapid:{publicKey:"",configured:!1},pushSubscriptions:[],localPushEndpoint:null,pushBusy:!1,financeRange:"all",financeSummary:null,financeLoading:!1,activeChartIdx:null,calcTokenQty:5,priveMonth:"",txCategoryFilter:"ALL",txMethodFilter:"ALL",txSearch:"",txPage:1,txItems:[],txPagination:{page:1,limit:25,total:0,totalPages:1},txLoading:!1,ledgerEntries:[],ledgerPagination:{page:1,limit:25,total:0,totalPages:1},ledgerRates:null,ledgerAccountFilter:"ALL",ledgerTypeFilter:"ALL",ledgerShowTryHistory:!1,ledgerSearch:"",ledgerPage:1,ledgerLoading:!1},j=null,it=0,ie=null;function $e(t){try{let e=new URL(t,window.location.origin),n=e.pathname.replace(/\/+$/,"")||"/",i=e.searchParams.get("id"),a="home";if(n.startsWith("/orders"))a="orders";else if(n.startsWith("/finance"))a="finance";else if(n.startsWith("/ledger")||n.startsWith("/inventory"))a="ledger";else if(n.startsWith("/store")||n.startsWith("/settings"))a="store";return{tab:a,orderId:i}}catch{return{tab:"home",orderId:null}}}function nn(t){if(typeof window>"u"||!window.history?.replaceState)return;let e=t==="home"?"/":`/${t}`;if(window.location.pathname!==e)window.history.replaceState(null,"",e)}async function W({quiet:t=!1}={}){if(!f.authenticated)return;if(ie)return ie;return ie=(async()=>{try{let e=[F(L)];if(f.activeTab==="store"||f.activeTab==="home"||f.accounts.length===0)e.push(I(L));if(f.activeTab==="home"||f.activeTab==="finance")e.push(Y(L));if(f.activeTab==="finance")e.push(te(L));if(f.activeTab==="ledger")e.push(ve(L));await Promise.allSettled(e),it=Date.now();let n=typeof document<"u"?document.activeElement:null,i=n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"),a=typeof document<"u"&&document.getElementById("modal-root")?.classList.contains("is-open");if(f.authenticated&&!(t&&(i||a)))N()}catch(e){if(!t)u(e?.message||"Failed syncing data","error")}finally{ie=null}})(),ie}async function st(){C();try{await w("/api/admin/auth/logout",{},{skipAuthRedirect:!0})}catch{}f.authenticated=!1,f.pinDigits="",f.pinError="",N(),u("Vault locked","info")}function ot(){if(!f.pushBanner)return"";return`
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${A.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${l(f.pushBanner.title||"Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${l(f.pushBanner.body||"")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `}function an(){let t=f.pinDigits.length,e=t>=4&&t<=8&&!f.pinSubmitting,n=Array.from({length:8},(i,a)=>{let s=a<t,o=a<4,r=s?"var(--accent)":o?"var(--border-strong)":"var(--border)",d=s?"var(--accent)":"transparent",p=a<Math.max(4,t)?13:9;return`<span style="width:${p}px;height:${p}px;border-radius:99px;border:2px solid ${r};background:${d};display:inline-block;transition:all 120ms ease;"></span>`}).join("");return`
      <div class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${ot()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:20px;">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${de(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${n}
            </div>

            ${f.pinError?`<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${l(f.pinError)}</div>`:""}

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;">
              ${[1,2,3,4,5,6,7,8,9,"Clear",0,"Back"].map((i)=>{let a=i==="Back"?"⌫":i;return`<button type="button" data-pin-key="${i}" class="btn btn-secondary mono" style="min-height:48px;font-size:15px;" ${f.pinSubmitting?"disabled":""}>${a}</button>`}).join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="min-height:44px;font-size:14px;" ${e?"":"disabled"}>
              ${f.pinSubmitting?"Verifying...":"Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `}function sn(){return`
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${de(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `}async function at(){if(f.pinSubmitting)return;if(!/^\d{4,8}$/.test(f.pinDigits)){f.pinError="PIN must be 4 to 8 digits",N();return}f.pinSubmitting=!0,f.pinError="",N();try{await w("/api/admin/auth/login",{pin:f.pinDigits},{skipAuthRedirect:!0}),f.authenticated=!0,f.pinDigits="",f.pinError="",f.pinSubmitting=!1,N(),await W({quiet:!0}),N(),u("Zwush Vault unlocked","success")}catch(t){f.pinSubmitting=!1,f.pinDigits="",f.pinError=t?.message||"Invalid PIN",N()}}function on(t){let e=ne(f.orders),n=f.accountsSummary?.totalTokens??0,i=H()==="light",a=[{key:"home",label:"Home",icon:A.home},{key:"orders",label:"Orders",icon:A.orders,badge:e},{key:"finance",label:"Finance",icon:A.finance},{key:"ledger",label:"Ledger",icon:A.ledger},{key:"store",label:"Store",icon:A.store}],s=f.activeTab==="home"?Ye(L):f.activeTab==="orders"?Ve(L):f.activeTab==="finance"?De(L):f.activeTab==="ledger"?Le(L):tt(L);if(t.innerHTML=`
      <div class="vault-shell-bg">
        ${ot()}
        <div class="vault-topbar-wrap">
          <header class="vault-topbar">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${de(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${x(n)} tok &middot; ${f.maintenance?.active?"MAINTENANCE":"LIVE"}
                </div>
              </div>
            </div>

            <nav class="desktop-only" style="align-items:center;gap:4px;">
              ${a.map((o)=>{let r=f.activeTab===o.key;return`
                        <button type="button" data-nav="${o.key}" class="btn btn-sm btn-pill ${r?"btn-primary":"btn-ghost"}">
                          ${o.icon}<span>${o.label}</span>
                          ${o.badge?`<span class="badge badge-danger" style="padding:1px 6px;">${o.badge}</span>`:""}
                        </button>
                      `}).join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${i?A.moon:A.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Lock Vault" aria-label="Lock Vault">
                ${A.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${s}</main>

        <nav class="vault-floating-dock mobile-only" aria-label="Primary navigation">
          ${a.map((o)=>{let r=f.activeTab===o.key;return`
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
    `,f.activeTab==="home")j=Qe(t,L);else if(f.activeTab==="orders")j=He(t,L);else if(f.activeTab==="finance")j=Me(t,L);else if(f.activeTab==="ledger")j=Pe(t,L);else if(f.activeTab==="store")j=nt(t,L)}function N(){let t=document.getElementById("app-root");if(!t)return;if(j)j(),j=null;if(f.checkingAuth){t.innerHTML=sn();return}if(!f.authenticated){t.innerHTML=an();return}on(t)}var L={state:f,render:N,lockVault:st,refreshDashboardData:W};function se(t,e=null){if(f.activeTab=t,e)f.selectedOrderId=e;if(nn(t),N(),window.scrollTo({top:0,behavior:"smooth"}),f.authenticated)W({quiet:!0})}function rn(){document.addEventListener("click",(t)=>{let e=t.target,n=e.closest("[data-pin-key]");if(n&&!f.authenticated){let a=n.getAttribute("data-pin-key");if(f.pinError="",a==="Clear")f.pinDigits="";else if(a==="Back")f.pinDigits=f.pinDigits.slice(0,-1);else if(/^\d$/.test(a)&&f.pinDigits.length<8)f.pinDigits+=a;N();return}if(e.closest("#btn-pin-submit")&&!f.authenticated){at();return}if(e.closest("#btn-push-banner-close")){f.pushBanner=null,N();return}if(e.closest("#btn-push-banner-open")){let a=f.pushBanner;if(f.pushBanner=null,a?.url){let{tab:s,orderId:o}=$e(a.url);se(s,o||a.orderId||null)}else if(a?.orderId)se("orders",a.orderId);else se("orders");return}if(e.closest("#btn-theme-toggle")){Ce(),N();return}if(e.closest("#btn-lock-session")){st();return}let i=e.closest("[data-nav]");if(i&&f.authenticated){let a=i.getAttribute("data-nav");if(a)se(a)}}),document.addEventListener("keydown",(t)=>{if(!f.checkingAuth&&!f.authenticated){if(/^\d$/.test(t.key)&&f.pinDigits.length<8)f.pinDigits+=t.key,f.pinError="",N();else if(t.key==="Backspace")f.pinDigits=f.pinDigits.slice(0,-1),N();else if(t.key==="Escape")f.pinDigits="",N();else if(t.key==="Enter"&&f.pinDigits.length>=4)at()}}),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&f.authenticated&&Date.now()-it>tn)W({quiet:!0})})}function ln(){if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{}),navigator.serviceWorker.addEventListener("message",(t)=>{if(t.data?.type==="ZWUSH_NAVIGATE"&&t.data.url){let{tab:e,orderId:n}=$e(t.data.url);se(e,n)}});if(typeof BroadcastChannel<"u")try{new BroadcastChannel("zwush-admin").addEventListener("message",(e)=>{if(e.data?.type==="ZWUSH_PUSH_EVENT")if(f.pushBanner={title:e.data.title||"Zwush Vault Notification",body:e.data.body||"",url:e.data.url||"/orders",orderId:e.data.orderId||null},f.authenticated)W({quiet:!0});else N()})}catch{}}async function dn(){Ne();let t=$e(window.location.href);if(f.activeTab=t.tab,t.orderId)f.selectedOrderId=t.orderId;Se(()=>{if(C(),f.authenticated)f.authenticated=!1,f.pinDigits="",f.pinError="Session expired or locked. Enter PIN to continue.",N()}),rn(),ln(),N();try{let e=await k("/api/admin/auth/session",{skipAuthRedirect:!0});f.authenticated=Boolean(e?.authenticated)}catch{f.authenticated=!1}finally{f.checkingAuth=!1}if(N(),f.authenticated)await W({quiet:!0}),N();setInterval(()=>{if(document.visibilityState==="visible"&&f.authenticated)W({quiet:!0})},en)}dn();
