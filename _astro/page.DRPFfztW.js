const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/mermaid.core.DZNPqA34.js","_astro/chunk-DU6HZSFF.HSEIG0x9.js","_astro/chunk-X3CZISLH.DKbib_Fn.js","_astro/rolldown-runtime.9C0vUP4u.js","_astro/chunk-Y2CYZVJY.DsF7k-Jl.js","_astro/src.Wi8jfEzq.js","_astro/chunk-L3NEJ4N5.ru1dKq9s.js","_astro/chunk-GVQU2GXP.BRDImO0C.js","_astro/chunk-4HAMMTFA.BW52B2Fv.js","_astro/chunk-P2QGCYS3.DIMgaEQK.js","_astro/chunk-GMAD6QVW.BRMT-DYY.js","_astro/chunk-PWAF6VOD.DAo593nk.js","_astro/chunk-75Z2AOVW.BqUc_aL_.js","_astro/dist.C8eNYc97.js","_astro/rough.esm.BH_YAUxl.js","_astro/chunk-OSK3NFVY.Btyp4NQN.js","_astro/graphlib.WsYofjV7.js","_astro/mermaid-layout-elk.core.D_ftoBXf.js"])))=>i.map(i=>d[i]);
var e=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),t=function(e){return`/`+e},n={},r={},i=function(e){return e.pathname.endsWith(`.css`)},a=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},o=function(o,s,c){let l=Promise.resolve();if(s&&s.length>0){let o,u=document.querySelector(`meta[property=csp-nonce]`),d=u?.nonce||u?.getAttribute(`nonce`);l=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(s.map(s=>{s=t(s,c);let l=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}(s),u=i(l);return a(n,l.href,()=>{if(o===void 0){o={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];o.all.add(n.href),n.rel===`stylesheet`&&o.styles.add(n.href)}}let t=u?o.styles:o.all,n=u?r[l.href]:void 0;if(!n&&t.has(l.href))return;let i=document.createElement(`link`);if(i.rel=u?`stylesheet`:e,u||(i.as=`script`),i.crossOrigin=``,i.href=l.href,d&&i.setAttribute(`nonce`,d),n&&delete r[l.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),u)return new Promise((e,t)=>{let n=a=>{i.removeEventListener(`load`,n),i.removeEventListener(`error`,n),a.type===`error`?(r[l.href]=i,t(Error(`Unable to preload CSS for ${l}`))):e(a)};i.addEventListener(`load`,n),i.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function u(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return l.then(e=>{for(let t of e||[])t.status===`rejected`&&u(t.reason);return o().catch(u)})},s=(...e)=>console.log(`[astro-mermaid]`,...e),c=(...e)=>console.error(`[astro-mermaid]`,...e),l=()=>document.querySelectorAll(`pre.mermaid`).length>0,u=null;async function d(){return u||=(s(`Loading mermaid.js...`),o(async()=>{let{default:e}=await import(`./mermaid.core.DZNPqA34.js`);return{default:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16])).then(async({default:e})=>{let t=[];if(t&&t.length>0){s(`Registering`,t.length,`icon packs`);let n=t.map(e=>e.icons?{name:e.name,icons:e.icons}:{name:e.name,loader:()=>fetch(e.url).then(e=>e.json())});await e.registerIconPacks(n)}let n=await o(()=>import(`./mermaid-layout-elk.core.D_ftoBXf.js`).then(e=>e.t),__vite__mapDeps([17,3])).catch(()=>null);return n?.default&&(s(`Registering elk layouts`),e.registerLayoutLoaders(n.default)),e}).catch(e=>{throw c(`Failed to load mermaid:`,e),u=null,e}))}var f={startOnLoad:!1,theme:`neutral`};async function p(){s(`Initializing mermaid diagrams...`);let e=document.querySelectorAll(`pre.mermaid`);if(s(`Found`,e.length,`mermaid diagrams`),e.length===0)return;let t=await d(),n=f.theme;t.initialize({...f,theme:n,gitGraph:{mainBranchName:`main`,showCommitLabel:!0,showBranches:!0,rotateCommitLabel:!0}});for(let n of e){if(n.hasAttribute(`data-processed`))continue;n.hasAttribute(`data-diagram`)||n.setAttribute(`data-diagram`,n.textContent||``);let e=n.getAttribute(`data-diagram`)||``,r=`mermaid-`+Math.random().toString(36).slice(2,11);s(`Rendering diagram:`,r);try{let i=document.getElementById(r);i&&i.remove();let{svg:a}=await t.render(r,e);n.innerHTML=a,n.setAttribute(`data-processed`,`true`),s(`Successfully rendered diagram:`,r)}catch(e){c(`Mermaid rendering error for diagram:`,r,e);let t=document.createElement(`div`);t.style.cssText=`color: red; padding: 1rem; border: 1px solid red; border-radius: 0.5rem;`;let i=document.createElement(`strong`);i.textContent=`Error rendering diagram:`;let a=document.createElement(`span`);a.textContent=` `+(e.message||`Unknown error`),t.appendChild(i),t.appendChild(a),n.textContent=``,n.appendChild(t),n.setAttribute(`data-processed`,`true`)}}}l()?(s(`Mermaid diagrams detected on initial load`),p()):s(`No mermaid diagrams found on initial load`),document.addEventListener(`astro:after-swap`,()=>{s(`View transition detected`),l()&&p()});var m=document.createElement(`style`);m.textContent=`
            /* Prevent layout shifts by setting minimum height */
            pre.mermaid {
              display: flex;
              justify-content: center;
              align-items: center;
              margin: 2rem 0;
              padding: 1rem;
              background-color: transparent;
              border: none;
              overflow: auto;
              min-height: 200px; /* Prevent layout shift */
              position: relative;
            }
            
            /* Loading state with skeleton loader */
            pre.mermaid:not([data-processed]) {
              background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
              background-size: 200% 100%;
              animation: shimmer 1.5s infinite;
            }
            
            /* Dark mode skeleton loader */
            [data-theme="dark"] pre.mermaid:not([data-processed]) {
              background: linear-gradient(90deg, #2a2a2a 25%, #3a3a3a 50%, #2a2a2a 75%);
              background-size: 200% 100%;
            }
            
            @keyframes shimmer {
              0% {
                background-position: -200% 0;
              }
              100% {
                background-position: 200% 0;
              }
            }
            
            /* Show processed diagrams with smooth transition */
            pre.mermaid[data-processed] {
              animation: none;
              background: transparent;
              min-height: auto; /* Allow natural height after render */
            }
            
            /* Ensure responsive sizing for mermaid SVGs */
            pre.mermaid svg {
              max-width: 100%;
              height: auto;
            }
            
            /* Optional: Add subtle background for better visibility */
            @media (prefers-color-scheme: dark) {
              pre.mermaid[data-processed] {
                background-color: rgba(255, 255, 255, 0.02);
                border-radius: 0.5rem;
              }
            }
            
            @media (prefers-color-scheme: light) {
              pre.mermaid[data-processed] {
                background-color: rgba(0, 0, 0, 0.02);
                border-radius: 0.5rem;
              }
            }
            
            /* Respect user's color scheme preference */
            [data-theme="dark"] pre.mermaid[data-processed] {
              background-color: rgba(255, 255, 255, 0.02);
              border-radius: 0.5rem;
            }
            
            [data-theme="light"] pre.mermaid[data-processed] {
              background-color: rgba(0, 0, 0, 0.02);
              border-radius: 0.5rem;
            }
          `,document.head.appendChild(m);export{o as t};