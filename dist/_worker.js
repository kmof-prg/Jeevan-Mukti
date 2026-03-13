var Et=Object.defineProperty;var Ke=e=>{throw TypeError(e)};var St=(e,t,a)=>t in e?Et(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var f=(e,t,a)=>St(e,typeof t!="symbol"?t+"":t,a),Ne=(e,t,a)=>t.has(e)||Ke("Cannot "+a);var l=(e,t,a)=>(Ne(e,t,"read from private field"),a?a.call(e):t.get(e)),b=(e,t,a)=>t.has(e)?Ke("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),g=(e,t,a,s)=>(Ne(e,t,"write to private field"),s?s.call(e,a):t.set(e,a),a),v=(e,t,a)=>(Ne(e,t,"access private method"),a);var Je=(e,t,a,s)=>({set _(r){g(e,t,r,a)},get _(){return l(e,t,s)}});var ze=(e,t,a)=>(s,r)=>{let o=-1;return n(0);async function n(i){if(i<=o)throw new Error("next() called multiple times");o=i;let d,c=!1,u;if(e[i]?(u=e[i][0][0],s.req.routeIndex=i):u=i===e.length&&r||void 0,u)try{d=await u(s,()=>n(i+1))}catch(p){if(p instanceof Error&&t)s.error=p,d=await t(p,s),c=!0;else throw p}else s.finalized===!1&&a&&(d=await a(s));return d&&(s.finalized===!1||c)&&(s.res=d),s}},Pt=Symbol(),Ct=async(e,t=Object.create(null))=>{const{all:a=!1,dot:s=!1}=t,o=(e instanceof ct?e.raw.headers:e.headers).get("Content-Type");return o!=null&&o.startsWith("multipart/form-data")||o!=null&&o.startsWith("application/x-www-form-urlencoded")?It(e,{all:a,dot:s}):{}};async function It(e,t){const a=await e.formData();return a?$t(a,t):{}}function $t(e,t){const a=Object.create(null);return e.forEach((s,r)=>{t.all||r.endsWith("[]")?Tt(a,r,s):a[r]=s}),t.dot&&Object.entries(a).forEach(([s,r])=>{s.includes(".")&&(Dt(a,s,r),delete a[s])}),a}var Tt=(e,t,a)=>{e[t]!==void 0?Array.isArray(e[t])?e[t].push(a):e[t]=[e[t],a]:t.endsWith("[]")?e[t]=[a]:e[t]=a},Dt=(e,t,a)=>{if(/(?:^|\.)__proto__\./.test(t))return;let s=e;const r=t.split(".");r.forEach((o,n)=>{n===r.length-1?s[o]=a:((!s[o]||typeof s[o]!="object"||Array.isArray(s[o])||s[o]instanceof File)&&(s[o]=Object.create(null)),s=s[o])})},rt=e=>{const t=e.split("/");return t[0]===""&&t.shift(),t},At=e=>{const{groups:t,path:a}=Ot(e),s=rt(a);return Rt(s,t)},Ot=e=>{const t=[];return e=e.replace(/\{[^}]+\}/g,(a,s)=>{const r=`@${s}`;return t.push([r,a]),r}),{groups:t,path:e}},Rt=(e,t)=>{for(let a=t.length-1;a>=0;a--){const[s]=t[a];for(let r=e.length-1;r>=0;r--)if(e[r].includes(s)){e[r]=e[r].replace(s,t[a][1]);break}}return e},$e={},jt=(e,t)=>{if(e==="*")return"*";const a=e.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(a){const s=`${e}#${t}`;return $e[s]||(a[2]?$e[s]=t&&t[0]!==":"&&t[0]!=="*"?[s,a[1],new RegExp(`^${a[2]}(?=/${t})`)]:[e,a[1],new RegExp(`^${a[2]}$`)]:$e[s]=[e,a[1],!0]),$e[s]}return null},Fe=(e,t)=>{try{return t(e)}catch{return e.replace(/(?:%[0-9A-Fa-f]{2})+/g,a=>{try{return t(a)}catch{return a}})}},ot=e=>Fe(e,decodeURI),it=e=>{const t=e.url,a=t.indexOf("/",t.indexOf(":")+4);let s=a;for(;s<t.length;s++){const r=t.charCodeAt(s);if(r===37){const o=t.indexOf("?",s),n=t.indexOf("#",s),i=o===-1?n===-1?void 0:n:n===-1?o:Math.min(o,n),d=t.slice(a,i);return ot(d.includes("%25")?d.replace(/%25/g,"%2525"):d)}else if(r===63||r===35)break}return t.slice(a,s)},Bt=e=>{const t=it(e);return t.length>1&&t.at(-1)==="/"?t.slice(0,-1):t},ie=(e,t,...a)=>(a.length&&(t=ie(t,...a)),`${(e==null?void 0:e[0])==="/"?"":"/"}${e}${t==="/"?"":`${(e==null?void 0:e.at(-1))==="/"?"":"/"}${(t==null?void 0:t[0])==="/"?t.slice(1):t}`}`),nt=e=>{if(e.charCodeAt(e.length-1)!==63||!e.includes(":"))return null;const t=e.split("/"),a=[];let s="";return t.forEach(r=>{if(r!==""&&!/\:/.test(r))s+="/"+r;else if(/\:/.test(r))if(/\?/.test(r)){a.length===0&&s===""?a.push("/"):a.push(s);const o=r.replace("?","");s+="/"+o,a.push(s)}else s+="/"+r}),a.filter((r,o,n)=>n.indexOf(r)===o)},Me=e=>/[%+]/.test(e)?(e.indexOf("+")!==-1&&(e=e.replace(/\+/g," ")),e.indexOf("%")!==-1?Fe(e,lt):e):e,dt=(e,t,a)=>{let s;if(!a&&t&&!/[%+]/.test(t)){let n=e.indexOf("?",8);if(n===-1)return;for(e.startsWith(t,n+1)||(n=e.indexOf(`&${t}`,n+1));n!==-1;){const i=e.charCodeAt(n+t.length+1);if(i===61){const d=n+t.length+2,c=e.indexOf("&",d);return Me(e.slice(d,c===-1?void 0:c))}else if(i==38||isNaN(i))return"";n=e.indexOf(`&${t}`,n+1)}if(s=/[%+]/.test(e),!s)return}const r={};s??(s=/[%+]/.test(e));let o=e.indexOf("?",8);for(;o!==-1;){const n=e.indexOf("&",o+1);let i=e.indexOf("=",o);i>n&&n!==-1&&(i=-1);let d=e.slice(o+1,i===-1?n===-1?void 0:n:i);if(s&&(d=Me(d)),o=n,d==="")continue;let c;i===-1?c="":(c=e.slice(i+1,n===-1?void 0:n),s&&(c=Me(c))),a?(r[d]&&Array.isArray(r[d])||(r[d]=[]),r[d].push(c)):r[d]??(r[d]=c)}return t?r[t]:r},Lt=dt,Nt=(e,t)=>dt(e,t,!0),lt=decodeURIComponent,Ve=e=>Fe(e,lt),le,D,H,ut,pt,He,U,Qe,ct=(Qe=class{constructor(e,t="/",a=[[]]){b(this,H);f(this,"raw");b(this,le);b(this,D);f(this,"routeIndex",0);f(this,"path");f(this,"bodyCache",{});b(this,U,e=>{const{bodyCache:t,raw:a}=this,s=t[e];if(s)return s;const r=Object.keys(t)[0];return r?t[r].then(o=>(r==="json"&&(o=JSON.stringify(o)),new Response(o)[e]())):t[e]=a[e]()});this.raw=e,this.path=t,g(this,D,a),g(this,le,{})}param(e){return e?v(this,H,ut).call(this,e):v(this,H,pt).call(this)}query(e){return Lt(this.url,e)}queries(e){return Nt(this.url,e)}header(e){if(e)return this.raw.headers.get(e)??void 0;const t={};return this.raw.headers.forEach((a,s)=>{t[s]=a}),t}async parseBody(e){var t;return(t=this.bodyCache).parsedBody??(t.parsedBody=await Ct(this,e))}json(){return l(this,U).call(this,"text").then(e=>JSON.parse(e))}text(){return l(this,U).call(this,"text")}arrayBuffer(){return l(this,U).call(this,"arrayBuffer")}blob(){return l(this,U).call(this,"blob")}formData(){return l(this,U).call(this,"formData")}addValidatedData(e,t){l(this,le)[e]=t}valid(e){return l(this,le)[e]}get url(){return this.raw.url}get method(){return this.raw.method}get[Pt](){return l(this,D)}get matchedRoutes(){return l(this,D)[0].map(([[,e]])=>e)}get routePath(){return l(this,D)[0].map(([[,e]])=>e)[this.routeIndex].path}},le=new WeakMap,D=new WeakMap,H=new WeakSet,ut=function(e){const t=l(this,D)[0][this.routeIndex][1][e],a=v(this,H,He).call(this,t);return a&&/\%/.test(a)?Ve(a):a},pt=function(){const e={},t=Object.keys(l(this,D)[0][this.routeIndex][1]);for(const a of t){const s=v(this,H,He).call(this,l(this,D)[0][this.routeIndex][1][a]);s!==void 0&&(e[a]=/\%/.test(s)?Ve(s):s)}return e},He=function(e){return l(this,D)[1]?l(this,D)[1][e]:e},U=new WeakMap,Qe),Mt={Stringify:1},mt=async(e,t,a,s,r)=>{typeof e=="object"&&!(e instanceof String)&&(e instanceof Promise||(e=e.toString()),e instanceof Promise&&(e=await e));const o=e.callbacks;return o!=null&&o.length?(r?r[0]+=e:r=[e],Promise.all(o.map(i=>i({phase:t,buffer:r,context:s}))).then(i=>Promise.all(i.filter(Boolean).map(d=>mt(d,t,!1,s,r))).then(()=>r[0]))):Promise.resolve(e)},qt="text/plain; charset=UTF-8",qe=(e,t)=>({"Content-Type":e,...t}),ye=(e,t)=>new Response(e,t),_e,Ee,L,ce,N,$,Se,ue,pe,X,Pe,Ce,W,ne,Ze,Ht=(Ze=class{constructor(e,t){b(this,W);b(this,_e);b(this,Ee);f(this,"env",{});b(this,L);f(this,"finalized",!1);f(this,"error");b(this,ce);b(this,N);b(this,$);b(this,Se);b(this,ue);b(this,pe);b(this,X);b(this,Pe);b(this,Ce);f(this,"render",(...e)=>(l(this,ue)??g(this,ue,t=>this.html(t)),l(this,ue).call(this,...e)));f(this,"setLayout",e=>g(this,Se,e));f(this,"getLayout",()=>l(this,Se));f(this,"setRenderer",e=>{g(this,ue,e)});f(this,"header",(e,t,a)=>{this.finalized&&g(this,$,ye(l(this,$).body,l(this,$)));const s=l(this,$)?l(this,$).headers:l(this,X)??g(this,X,new Headers);t===void 0?s.delete(e):a!=null&&a.append?s.append(e,t):s.set(e,t)});f(this,"status",e=>{g(this,ce,e)});f(this,"set",(e,t)=>{l(this,L)??g(this,L,new Map),l(this,L).set(e,t)});f(this,"get",e=>l(this,L)?l(this,L).get(e):void 0);f(this,"newResponse",(...e)=>v(this,W,ne).call(this,...e));f(this,"body",(e,t,a)=>v(this,W,ne).call(this,e,t,a));f(this,"text",(e,t,a)=>!l(this,X)&&!l(this,ce)&&!t&&!a&&!this.finalized?new Response(e):v(this,W,ne).call(this,e,t,qe(qt,a)));f(this,"json",(e,t,a)=>v(this,W,ne).call(this,JSON.stringify(e),t,qe("application/json",a)));f(this,"html",(e,t,a)=>{const s=r=>v(this,W,ne).call(this,r,t,qe("text/html; charset=UTF-8",a));return typeof e=="object"?mt(e,Mt.Stringify,!1,{}).then(s):s(e)});f(this,"redirect",(e,t)=>{const a=String(e);return this.header("Location",/[^\x00-\xFF]/.test(a)?encodeURI(a):a),this.newResponse(null,t??302)});f(this,"notFound",()=>(l(this,pe)??g(this,pe,()=>ye()),l(this,pe).call(this,this)));g(this,_e,e),t&&(g(this,N,t.executionCtx),this.env=t.env,g(this,pe,t.notFoundHandler),g(this,Ce,t.path),g(this,Pe,t.matchResult))}get req(){return l(this,Ee)??g(this,Ee,new ct(l(this,_e),l(this,Ce),l(this,Pe))),l(this,Ee)}get event(){if(l(this,N)&&"respondWith"in l(this,N))return l(this,N);throw Error("This context has no FetchEvent")}get executionCtx(){if(l(this,N))return l(this,N);throw Error("This context has no ExecutionContext")}get res(){return l(this,$)||g(this,$,ye(null,{headers:l(this,X)??g(this,X,new Headers)}))}set res(e){if(l(this,$)&&e){e=ye(e.body,e);for(const[t,a]of l(this,$).headers.entries())if(t!=="content-type")if(t==="set-cookie"){const s=l(this,$).headers.getSetCookie();e.headers.delete("set-cookie");for(const r of s)e.headers.append("set-cookie",r)}else e.headers.set(t,a)}g(this,$,e),this.finalized=!0}get var(){return l(this,L)?Object.fromEntries(l(this,L)):{}}},_e=new WeakMap,Ee=new WeakMap,L=new WeakMap,ce=new WeakMap,N=new WeakMap,$=new WeakMap,Se=new WeakMap,ue=new WeakMap,pe=new WeakMap,X=new WeakMap,Pe=new WeakMap,Ce=new WeakMap,W=new WeakSet,ne=function(e,t,a){const s=l(this,$)?new Headers(l(this,$).headers):l(this,X)??new Headers;if(typeof t=="object"&&"headers"in t){const o=t.headers instanceof Headers?t.headers:new Headers(t.headers);for(const[n,i]of o)n.toLowerCase()==="set-cookie"?s.append(n,i):s.set(n,i)}if(a)for(const[o,n]of Object.entries(a))if(typeof n=="string")s.set(o,n);else{s.delete(o);for(const i of n)s.append(o,i)}const r=typeof t=="number"?t:(t==null?void 0:t.status)??l(this,ce);return ye(e,{status:r,headers:s})},Ze),S="ALL",Ft="all",Ut=["get","post","put","delete","options","patch"],gt="Can not add a route since the matcher is already built.",ft=class extends Error{},Wt="__COMPOSED_HANDLER",Kt=e=>e.text("404 Not Found",404),Ye=(e,t)=>{if("getResponse"in e){const a=e.getResponse();return t.newResponse(a.body,a)}return console.error(e),t.text("Internal Server Error",500)},A,P,ht,O,Y,Te,De,me,Jt=(me=class{constructor(t={}){b(this,P);f(this,"get");f(this,"post");f(this,"put");f(this,"delete");f(this,"options");f(this,"patch");f(this,"all");f(this,"on");f(this,"use");f(this,"router");f(this,"getPath");f(this,"_basePath","/");b(this,A,"/");f(this,"routes",[]);b(this,O,Kt);f(this,"errorHandler",Ye);f(this,"onError",t=>(this.errorHandler=t,this));f(this,"notFound",t=>(g(this,O,t),this));f(this,"fetch",(t,...a)=>v(this,P,De).call(this,t,a[1],a[0],t.method));f(this,"request",(t,a,s,r)=>t instanceof Request?this.fetch(a?new Request(t,a):t,s,r):(t=t.toString(),this.fetch(new Request(/^https?:\/\//.test(t)?t:`http://localhost${ie("/",t)}`,a),s,r)));f(this,"fire",()=>{addEventListener("fetch",t=>{t.respondWith(v(this,P,De).call(this,t.request,t,void 0,t.request.method))})});[...Ut,Ft].forEach(o=>{this[o]=(n,...i)=>(typeof n=="string"?g(this,A,n):v(this,P,Y).call(this,o,l(this,A),n),i.forEach(d=>{v(this,P,Y).call(this,o,l(this,A),d)}),this)}),this.on=(o,n,...i)=>{for(const d of[n].flat()){g(this,A,d);for(const c of[o].flat())i.map(u=>{v(this,P,Y).call(this,c.toUpperCase(),l(this,A),u)})}return this},this.use=(o,...n)=>(typeof o=="string"?g(this,A,o):(g(this,A,"*"),n.unshift(o)),n.forEach(i=>{v(this,P,Y).call(this,S,l(this,A),i)}),this);const{strict:s,...r}=t;Object.assign(this,r),this.getPath=s??!0?t.getPath??it:Bt}route(t,a){const s=this.basePath(t);return a.routes.map(r=>{var n;let o;a.errorHandler===Ye?o=r.handler:(o=async(i,d)=>(await ze([],a.errorHandler)(i,()=>r.handler(i,d))).res,o[Wt]=r.handler),v(n=s,P,Y).call(n,r.method,r.path,o)}),this}basePath(t){const a=v(this,P,ht).call(this);return a._basePath=ie(this._basePath,t),a}mount(t,a,s){let r,o;s&&(typeof s=="function"?o=s:(o=s.optionHandler,s.replaceRequest===!1?r=d=>d:r=s.replaceRequest));const n=o?d=>{const c=o(d);return Array.isArray(c)?c:[c]}:d=>{let c;try{c=d.executionCtx}catch{}return[d.env,c]};r||(r=(()=>{const d=ie(this._basePath,t),c=d==="/"?0:d.length;return u=>{const p=new URL(u.url);return p.pathname=p.pathname.slice(c)||"/",new Request(p,u)}})());const i=async(d,c)=>{const u=await a(r(d.req.raw),...n(d));if(u)return u;await c()};return v(this,P,Y).call(this,S,ie(t,"*"),i),this}},A=new WeakMap,P=new WeakSet,ht=function(){const t=new me({router:this.router,getPath:this.getPath});return t.errorHandler=this.errorHandler,g(t,O,l(this,O)),t.routes=this.routes,t},O=new WeakMap,Y=function(t,a,s){t=t.toUpperCase(),a=ie(this._basePath,a);const r={basePath:this._basePath,path:a,method:t,handler:s};this.router.add(t,a,[s,r]),this.routes.push(r)},Te=function(t,a){if(t instanceof Error)return this.errorHandler(t,a);throw t},De=function(t,a,s,r){if(r==="HEAD")return(async()=>new Response(null,await v(this,P,De).call(this,t,a,s,"GET")))();const o=this.getPath(t,{env:s}),n=this.router.match(r,o),i=new Ht(t,{path:o,matchResult:n,env:s,executionCtx:a,notFoundHandler:l(this,O)});if(n[0].length===1){let c;try{c=n[0][0][0][0](i,async()=>{i.res=await l(this,O).call(this,i)})}catch(u){return v(this,P,Te).call(this,u,i)}return c instanceof Promise?c.then(u=>u||(i.finalized?i.res:l(this,O).call(this,i))).catch(u=>v(this,P,Te).call(this,u,i)):c??l(this,O).call(this,i)}const d=ze(n[0],this.errorHandler,l(this,O));return(async()=>{try{const c=await d(i);if(!c.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return c.res}catch(c){return v(this,P,Te).call(this,c,i)}})()},me),bt=[];function zt(e,t){const a=this.buildAllMatchers(),s=((r,o)=>{const n=a[r]||a[S],i=n[2][o];if(i)return i;const d=o.match(n[0]);if(!d)return[[],bt];const c=d.indexOf("",1);return[n[1][c],d]});return this.match=s,s(e,t)}var Oe="[^/]+",we=".*",ke="(?:|/.*)",de=Symbol(),Vt=new Set(".\\+*[^]$()");function Yt(e,t){return e.length===1?t.length===1?e<t?-1:1:-1:t.length===1||e===we||e===ke?1:t===we||t===ke?-1:e===Oe?1:t===Oe?-1:e.length===t.length?e<t?-1:1:t.length-e.length}var Q,Z,R,ae,Gt=(ae=class{constructor(){b(this,Q);b(this,Z);b(this,R,Object.create(null))}insert(t,a,s,r,o){if(t.length===0){if(l(this,Q)!==void 0)throw de;if(o)return;g(this,Q,a);return}const[n,...i]=t,d=n==="*"?i.length===0?["","",we]:["","",Oe]:n==="/*"?["","",ke]:n.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let c;if(d){const u=d[1];let p=d[2]||Oe;if(u&&d[2]&&(p===".*"||(p=p.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(p))))throw de;if(c=l(this,R)[p],!c){if(Object.keys(l(this,R)).some(m=>m!==we&&m!==ke))throw de;if(o)return;c=l(this,R)[p]=new ae,u!==""&&g(c,Z,r.varIndex++)}!o&&u!==""&&s.push([u,l(c,Z)])}else if(c=l(this,R)[n],!c){if(Object.keys(l(this,R)).some(u=>u.length>1&&u!==we&&u!==ke))throw de;if(o)return;c=l(this,R)[n]=new ae}c.insert(i,a,s,r,o)}buildRegExpStr(){const a=Object.keys(l(this,R)).sort(Yt).map(s=>{const r=l(this,R)[s];return(typeof l(r,Z)=="number"?`(${s})@${l(r,Z)}`:Vt.has(s)?`\\${s}`:s)+r.buildRegExpStr()});return typeof l(this,Q)=="number"&&a.unshift(`#${l(this,Q)}`),a.length===0?"":a.length===1?a[0]:"(?:"+a.join("|")+")"}},Q=new WeakMap,Z=new WeakMap,R=new WeakMap,ae),Re,Ie,et,Xt=(et=class{constructor(){b(this,Re,{varIndex:0});b(this,Ie,new Gt)}insert(e,t,a){const s=[],r=[];for(let n=0;;){let i=!1;if(e=e.replace(/\{[^}]+\}/g,d=>{const c=`@\\${n}`;return r[n]=[c,d],n++,i=!0,c}),!i)break}const o=e.match(/(?::[^\/]+)|(?:\/\*$)|./g)||[];for(let n=r.length-1;n>=0;n--){const[i]=r[n];for(let d=o.length-1;d>=0;d--)if(o[d].indexOf(i)!==-1){o[d]=o[d].replace(i,r[n][1]);break}}return l(this,Ie).insert(o,t,s,l(this,Re),a),s}buildRegExp(){let e=l(this,Ie).buildRegExpStr();if(e==="")return[/^$/,[],[]];let t=0;const a=[],s=[];return e=e.replace(/#(\d+)|@(\d+)|\.\*\$/g,(r,o,n)=>o!==void 0?(a[++t]=Number(o),"$()"):(n!==void 0&&(s[Number(n)]=++t),"")),[new RegExp(`^${e}`),a,s]}},Re=new WeakMap,Ie=new WeakMap,et),Qt=[/^$/,[],Object.create(null)],Ae=Object.create(null);function xt(e){return Ae[e]??(Ae[e]=new RegExp(e==="*"?"":`^${e.replace(/\/\*$|([.\\+*[^\]$()])/g,(t,a)=>a?`\\${a}`:"(?:|/.*)")}$`))}function Zt(){Ae=Object.create(null)}function ea(e){var c;const t=new Xt,a=[];if(e.length===0)return Qt;const s=e.map(u=>[!/\*|\/:/.test(u[0]),...u]).sort(([u,p],[m,x])=>u?1:m?-1:p.length-x.length),r=Object.create(null);for(let u=0,p=-1,m=s.length;u<m;u++){const[x,y,k]=s[u];x?r[y]=[k.map(([_])=>[_,Object.create(null)]),bt]:p++;let w;try{w=t.insert(y,p,x)}catch(_){throw _===de?new ft(y):_}x||(a[p]=k.map(([_,E])=>{const j=Object.create(null);for(E-=1;E>=0;E--){const[he,Be]=w[E];j[he]=Be}return[_,j]}))}const[o,n,i]=t.buildRegExp();for(let u=0,p=a.length;u<p;u++)for(let m=0,x=a[u].length;m<x;m++){const y=(c=a[u][m])==null?void 0:c[1];if(!y)continue;const k=Object.keys(y);for(let w=0,_=k.length;w<_;w++)y[k[w]]=i[y[k[w]]]}const d=[];for(const u in n)d[u]=a[n[u]];return[o,d,r]}function oe(e,t){if(e){for(const a of Object.keys(e).sort((s,r)=>r.length-s.length))if(xt(a).test(t))return[...e[a]]}}var K,J,je,yt,tt,ta=(tt=class{constructor(){b(this,je);f(this,"name","RegExpRouter");b(this,K);b(this,J);f(this,"match",zt);g(this,K,{[S]:Object.create(null)}),g(this,J,{[S]:Object.create(null)})}add(e,t,a){var i;const s=l(this,K),r=l(this,J);if(!s||!r)throw new Error(gt);s[e]||[s,r].forEach(d=>{d[e]=Object.create(null),Object.keys(d[S]).forEach(c=>{d[e][c]=[...d[S][c]]})}),t==="/*"&&(t="*");const o=(t.match(/\/:/g)||[]).length;if(/\*$/.test(t)){const d=xt(t);e===S?Object.keys(s).forEach(c=>{var u;(u=s[c])[t]||(u[t]=oe(s[c],t)||oe(s[S],t)||[])}):(i=s[e])[t]||(i[t]=oe(s[e],t)||oe(s[S],t)||[]),Object.keys(s).forEach(c=>{(e===S||e===c)&&Object.keys(s[c]).forEach(u=>{d.test(u)&&s[c][u].push([a,o])})}),Object.keys(r).forEach(c=>{(e===S||e===c)&&Object.keys(r[c]).forEach(u=>d.test(u)&&r[c][u].push([a,o]))});return}const n=nt(t)||[t];for(let d=0,c=n.length;d<c;d++){const u=n[d];Object.keys(r).forEach(p=>{var m;(e===S||e===p)&&((m=r[p])[u]||(m[u]=[...oe(s[p],u)||oe(s[S],u)||[]]),r[p][u].push([a,o-c+d+1]))})}}buildAllMatchers(){const e=Object.create(null);return Object.keys(l(this,J)).concat(Object.keys(l(this,K))).forEach(t=>{e[t]||(e[t]=v(this,je,yt).call(this,t))}),g(this,K,g(this,J,void 0)),Zt(),e}},K=new WeakMap,J=new WeakMap,je=new WeakSet,yt=function(e){const t=[];let a=e===S;return[l(this,K),l(this,J)].forEach(s=>{const r=s[e]?Object.keys(s[e]).map(o=>[o,s[e][o]]):[];r.length!==0?(a||(a=!0),t.push(...r)):e!==S&&t.push(...Object.keys(s[S]).map(o=>[o,s[S][o]]))}),a?ea(t):null},tt),z,M,at,aa=(at=class{constructor(e){f(this,"name","SmartRouter");b(this,z,[]);b(this,M,[]);g(this,z,e.routers)}add(e,t,a){if(!l(this,M))throw new Error(gt);l(this,M).push([e,t,a])}match(e,t){if(!l(this,M))throw new Error("Fatal error");const a=l(this,z),s=l(this,M),r=a.length;let o=0,n;for(;o<r;o++){const i=a[o];try{for(let d=0,c=s.length;d<c;d++)i.add(...s[d]);n=i.match(e,t)}catch(d){if(d instanceof ft)continue;throw d}this.match=i.match.bind(i),g(this,z,[i]),g(this,M,void 0);break}if(o===r)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,n}get activeRouter(){if(l(this,M)||l(this,z).length!==1)throw new Error("No active router has been determined yet.");return l(this,z)[0]}},z=new WeakMap,M=new WeakMap,at),ve=Object.create(null),sa=e=>{for(const t in e)return!0;return!1},V,I,ee,ge,C,q,G,fe,ra=(fe=class{constructor(t,a,s){b(this,q);b(this,V);b(this,I);b(this,ee);b(this,ge,0);b(this,C,ve);if(g(this,I,s||Object.create(null)),g(this,V,[]),t&&a){const r=Object.create(null);r[t]={handler:a,possibleKeys:[],score:0},g(this,V,[r])}g(this,ee,[])}insert(t,a,s){g(this,ge,++Je(this,ge)._);let r=this;const o=At(a),n=[];for(let i=0,d=o.length;i<d;i++){const c=o[i],u=o[i+1],p=jt(c,u),m=Array.isArray(p)?p[0]:c;if(m in l(r,I)){r=l(r,I)[m],p&&n.push(p[1]);continue}l(r,I)[m]=new fe,p&&(l(r,ee).push(p),n.push(p[1])),r=l(r,I)[m]}return l(r,V).push({[t]:{handler:s,possibleKeys:n.filter((i,d,c)=>c.indexOf(i)===d),score:l(this,ge)}}),r}search(t,a){var u;const s=[];g(this,C,ve);let o=[this];const n=rt(a),i=[],d=n.length;let c=null;for(let p=0;p<d;p++){const m=n[p],x=p===d-1,y=[];for(let w=0,_=o.length;w<_;w++){const E=o[w],j=l(E,I)[m];j&&(g(j,C,l(E,C)),x?(l(j,I)["*"]&&v(this,q,G).call(this,s,l(j,I)["*"],t,l(E,C)),v(this,q,G).call(this,s,j,t,l(E,C))):y.push(j));for(let he=0,Be=l(E,ee).length;he<Be;he++){const Ue=l(E,ee)[he],F=l(E,C)===ve?{}:{...l(E,C)};if(Ue==="*"){const se=l(E,I)["*"];se&&(v(this,q,G).call(this,s,se,t,l(E,C)),g(se,C,F),y.push(se));continue}const[_t,We,be]=Ue;if(!m&&!(be instanceof RegExp))continue;const B=l(E,I)[_t];if(be instanceof RegExp){if(c===null){c=new Array(d);let re=a[0]==="/"?1:0;for(let xe=0;xe<d;xe++)c[xe]=re,re+=n[xe].length+1}const se=a.substring(c[p]),Le=be.exec(se);if(Le){if(F[We]=Le[0],v(this,q,G).call(this,s,B,t,l(E,C),F),sa(l(B,I))){g(B,C,F);const re=((u=Le[0].match(/\//))==null?void 0:u.length)??0;(i[re]||(i[re]=[])).push(B)}continue}}(be===!0||be.test(m))&&(F[We]=m,x?(v(this,q,G).call(this,s,B,t,F,l(E,C)),l(B,I)["*"]&&v(this,q,G).call(this,s,l(B,I)["*"],t,F,l(E,C))):(g(B,C,F),y.push(B)))}}const k=i.shift();o=k?y.concat(k):y}return s.length>1&&s.sort((p,m)=>p.score-m.score),[s.map(({handler:p,params:m})=>[p,m])]}},V=new WeakMap,I=new WeakMap,ee=new WeakMap,ge=new WeakMap,C=new WeakMap,q=new WeakSet,G=function(t,a,s,r,o){for(let n=0,i=l(a,V).length;n<i;n++){const d=l(a,V)[n],c=d[s]||d[S],u={};if(c!==void 0&&(c.params=Object.create(null),t.push(c),r!==ve||o&&o!==ve))for(let p=0,m=c.possibleKeys.length;p<m;p++){const x=c.possibleKeys[p],y=u[c.score];c.params[x]=o!=null&&o[x]&&!y?o[x]:r[x]??(o==null?void 0:o[x]),u[c.score]=!0}}},fe),te,st,oa=(st=class{constructor(){f(this,"name","TrieRouter");b(this,te);g(this,te,new ra)}add(e,t,a){const s=nt(t);if(s){for(let r=0,o=s.length;r<o;r++)l(this,te).insert(e,s[r],a);return}l(this,te).insert(e,t,a)}match(e,t){return l(this,te).search(e,t)}},te=new WeakMap,st),vt=class extends Jt{constructor(e={}){super(e),this.router=e.router??new aa({routers:[new ta,new oa]})}},ia=e=>{const a={...{origin:"*",allowMethods:["GET","HEAD","PUT","POST","DELETE","PATCH"],allowHeaders:[],exposeHeaders:[]},...e},s=(o=>typeof o=="string"?o==="*"?()=>o:n=>o===n?n:null:typeof o=="function"?o:n=>o.includes(n)?n:null)(a.origin),r=(o=>typeof o=="function"?o:Array.isArray(o)?()=>o:()=>[])(a.allowMethods);return async function(n,i){var u;function d(p,m){n.res.headers.set(p,m)}const c=await s(n.req.header("origin")||"",n);if(c&&d("Access-Control-Allow-Origin",c),a.credentials&&d("Access-Control-Allow-Credentials","true"),(u=a.exposeHeaders)!=null&&u.length&&d("Access-Control-Expose-Headers",a.exposeHeaders.join(",")),n.req.method==="OPTIONS"){a.origin!=="*"&&d("Vary","Origin"),a.maxAge!=null&&d("Access-Control-Max-Age",a.maxAge.toString());const p=await r(n.req.header("origin")||"",n);p.length&&d("Access-Control-Allow-Methods",p.join(","));let m=a.allowHeaders;if(!(m!=null&&m.length)){const x=n.req.header("Access-Control-Request-Headers");x&&(m=x.split(/\s*,\s*/))}return m!=null&&m.length&&(d("Access-Control-Allow-Headers",m.join(",")),n.res.headers.append("Vary","Access-Control-Request-Headers")),n.res.headers.delete("Content-Length"),n.res.headers.delete("Content-Type"),new Response(null,{headers:n.res.headers,status:204,statusText:"No Content"})}await i(),a.origin!=="*"&&n.header("Vary","Origin",{append:!0})}},na=/^\s*(?:text\/(?!event-stream(?:[;\s]|$))[^;\s]+|application\/(?:javascript|json|xml|xml-dtd|ecmascript|dart|postscript|rtf|tar|toml|vnd\.dart|vnd\.ms-fontobject|vnd\.ms-opentype|wasm|x-httpd-php|x-javascript|x-ns-proxy-autoconfig|x-sh|x-tar|x-virtualbox-hdd|x-virtualbox-ova|x-virtualbox-ovf|x-virtualbox-vbox|x-virtualbox-vdi|x-virtualbox-vhd|x-virtualbox-vmdk|x-www-form-urlencoded)|font\/(?:otf|ttf)|image\/(?:bmp|vnd\.adobe\.photoshop|vnd\.microsoft\.icon|vnd\.ms-dds|x-icon|x-ms-bmp)|message\/rfc822|model\/gltf-binary|x-shader\/x-fragment|x-shader\/x-vertex|[^;\s]+?\+(?:json|text|xml|yaml))(?:[;\s]|$)/i,Ge=(e,t=la)=>{const a=/\.([a-zA-Z0-9]+?)$/,s=e.match(a);if(!s)return;let r=t[s[1]];return r&&r.startsWith("text")&&(r+="; charset=utf-8"),r},da={aac:"audio/aac",avi:"video/x-msvideo",avif:"image/avif",av1:"video/av1",bin:"application/octet-stream",bmp:"image/bmp",css:"text/css",csv:"text/csv",eot:"application/vnd.ms-fontobject",epub:"application/epub+zip",gif:"image/gif",gz:"application/gzip",htm:"text/html",html:"text/html",ico:"image/x-icon",ics:"text/calendar",jpeg:"image/jpeg",jpg:"image/jpeg",js:"text/javascript",json:"application/json",jsonld:"application/ld+json",map:"application/json",mid:"audio/x-midi",midi:"audio/x-midi",mjs:"text/javascript",mp3:"audio/mpeg",mp4:"video/mp4",mpeg:"video/mpeg",oga:"audio/ogg",ogv:"video/ogg",ogx:"application/ogg",opus:"audio/opus",otf:"font/otf",pdf:"application/pdf",png:"image/png",rtf:"application/rtf",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",ts:"video/mp2t",ttf:"font/ttf",txt:"text/plain",wasm:"application/wasm",webm:"video/webm",weba:"audio/webm",webmanifest:"application/manifest+json",webp:"image/webp",woff:"font/woff",woff2:"font/woff2",xhtml:"application/xhtml+xml",xml:"application/xml",zip:"application/zip","3gp":"video/3gpp","3g2":"video/3gpp2",gltf:"model/gltf+json",glb:"model/gltf-binary"},la=da,ca=(...e)=>{let t=e.filter(r=>r!=="").join("/");t=t.replace(new RegExp("(?<=\\/)\\/+","g"),"");const a=t.split("/"),s=[];for(const r of a)r===".."&&s.length>0&&s.at(-1)!==".."?s.pop():r!=="."&&s.push(r);return s.join("/")||"."},wt={br:".br",zstd:".zst",gzip:".gz"},ua=Object.keys(wt),pa="index.html",ma=e=>{const t=e.root??"./",a=e.path,s=e.join??ca;return async(r,o)=>{var u,p,m,x;if(r.finalized)return o();let n;if(e.path)n=e.path;else try{if(n=ot(r.req.path),/(?:^|[\/\\])\.\.(?:$|[\/\\])/.test(n))throw new Error}catch{return await((u=e.onNotFound)==null?void 0:u.call(e,r.req.path,r)),o()}let i=s(t,!a&&e.rewriteRequestPath?e.rewriteRequestPath(n):n);e.isDir&&await e.isDir(i)&&(i=s(i,pa));const d=e.getContent;let c=await d(i,r);if(c instanceof Response)return r.newResponse(c.body,c);if(c){const y=e.mimes&&Ge(i,e.mimes)||Ge(i);if(r.header("Content-Type",y||"application/octet-stream"),e.precompressed&&(!y||na.test(y))){const k=new Set((p=r.req.header("Accept-Encoding"))==null?void 0:p.split(",").map(w=>w.trim()));for(const w of ua){if(!k.has(w))continue;const _=await d(i+wt[w],r);if(_){c=_,r.header("Content-Encoding",w),r.header("Vary","Accept-Encoding",{append:!0});break}}}return await((m=e.onFound)==null?void 0:m.call(e,i,r)),r.body(c)}await((x=e.onNotFound)==null?void 0:x.call(e,i,r)),await o()}},ga=async(e,t)=>{let a;t&&t.manifest?typeof t.manifest=="string"?a=JSON.parse(t.manifest):a=t.manifest:typeof __STATIC_CONTENT_MANIFEST=="string"?a=JSON.parse(__STATIC_CONTENT_MANIFEST):a=__STATIC_CONTENT_MANIFEST;let s;t&&t.namespace?s=t.namespace:s=__STATIC_CONTENT;const r=a[e];if(!r)return null;const o=await s.get(r,{type:"stream"});return o||null},fa=e=>async function(a,s){return ma({...e,getContent:async o=>ga(o,{manifest:e.manifest,namespace:e.namespace?e.namespace:a.env?a.env.__STATIC_CONTENT:void 0})})(a,s)},ha=e=>fa(e);const h=new vt;h.use("/api/*",ia());h.use("/static/*",ha({root:"./public"}));h.get("/api/products",async e=>{const{DB:t}=e.env,a=e.req.query("category"),s=e.req.query("type"),r=e.req.query("featured"),o=parseInt(e.req.query("limit")||"50"),n=parseInt(e.req.query("offset")||"0");let i="SELECT * FROM products WHERE is_active = 1";const d=[];a&&(i+=" AND category_id = ?",d.push(a)),s&&(i+=" AND product_type = ?",d.push(s)),r==="true"&&(i+=" AND is_featured = 1"),i+=" ORDER BY display_order DESC, is_featured DESC, created_at DESC LIMIT ? OFFSET ?",d.push(o,n);const{results:c}=await t.prepare(i).bind(...d).all();return e.json({success:!0,products:c})});h.get("/api/products/:slug",async e=>{const{DB:t}=e.env,a=e.req.param("slug"),s=await t.prepare("SELECT * FROM products WHERE slug = ? AND is_active = 1").bind(a).first();return s?(await t.prepare("UPDATE products SET view_count = view_count + 1 WHERE id = ?").bind(s.id).run(),e.json({success:!0,product:s})):e.json({success:!1,error:"Product not found"},404)});h.get("/api/categories",async e=>{const{DB:t}=e.env,{results:a}=await t.prepare("SELECT * FROM categories WHERE is_active = 1 ORDER BY display_order ASC").all();return e.json({success:!0,categories:a})});h.post("/api/orders",async e=>{const{DB:t}=e.env,a=await e.req.json(),{customer_email:s,customer_name:r,customer_phone:o,shipping_address:n,billing_address:i,items:d,payment_method:c}=a;if(!s||!r||!d||d.length===0)return e.json({success:!1,error:"Missing required fields"},400);const u=`KKS-${Date.now()}-${Math.random().toString(36).substr(2,9).toUpperCase()}`;let p=0;for(const k of d)p+=k.price*k.quantity;const m=p*0,x=d.some(k=>k.product_type==="physical")?5.99:0,y=p+m+x;try{const w=(await t.prepare(`
      INSERT INTO orders (
        order_number, customer_email, customer_name, customer_phone,
        shipping_address, billing_address, subtotal, tax, shipping_cost, total,
        payment_method, payment_status, order_status, invoice_token
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'processing', ?)
    `).bind(u,s,r,o||null,n||null,i||null,p,m,x,y,c||"pending",invoiceToken).run()).meta.last_row_id;for(const _ of d)await t.prepare(`
        INSERT INTO order_items (
          order_id, product_id, product_name, product_type,
          quantity, unit_price, total_price
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).bind(w,_.product_id,_.product_name,_.product_type,_.quantity,_.price,_.price*_.quantity).run();return e.json({success:!0,order:{id:w,order_number:u,total:y,payment_status:"pending",invoice_token:invoiceToken}})}catch(k){return e.json({success:!1,error:k.message},500)}});h.post("/api/orders/:orderId/payment",async e=>{const{DB:t}=e.env,a=e.req.param("orderId"),s=await e.req.json(),{payment_id:r,payment_status:o,payment_details:n}=s;try{const i=o==="completed"?"confirmed":"processing";if(await t.prepare(`
      UPDATE orders 
      SET payment_id = ?, payment_status = ?, payment_details = ?, order_status = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(r,o,JSON.stringify(n),i,a).run(),o==="completed"){const d=await t.prepare("SELECT * FROM order_items WHERE order_id = ?").bind(a).all();for(const c of d.results){const u=c;if(u.product_type.startsWith("digital_")){const p=`${Date.now()}-${Math.random().toString(36).substr(2,16)}`,m=new Date(Date.now()+720*60*60*1e3).toISOString();await t.prepare(`
            INSERT INTO digital_downloads (
              order_item_id, download_token, product_id, file_url,
              expires_at, max_downloads
            ) VALUES (?, ?, ?, ?, ?, 5)
          `).bind(u.id,p,u.product_id,"placeholder_url",m).run(),await t.prepare(`
            UPDATE order_items SET digital_download_token = ?, digital_download_expires_at = ?
            WHERE id = ?
          `).bind(p,m,u.id).run()}}}return e.json({success:!0})}catch(i){return e.json({success:!1,error:i.message},500)}});h.post("/api/orders/:orderId/update-status",async e=>{const{DB:t}=e.env,a=e.req.param("orderId"),s=await e.req.json(),{payment_status:r,order_status:o}=s;try{return await t.prepare(`
      UPDATE orders 
      SET payment_status = ?, order_status = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(r,o,a).run(),e.json({success:!0,message:"Order status updated successfully"})}catch(n){return e.json({success:!1,error:n.message},500)}});h.get("/api/orders/:orderId",async e=>{const{DB:t}=e.env,a=e.req.param("orderId"),s=await t.prepare("SELECT * FROM orders WHERE id = ?").bind(a).first();if(!s)return e.json({success:!1,error:"Order not found"},404);const{results:r}=await t.prepare("SELECT * FROM order_items WHERE order_id = ?").bind(a).all();return e.json({success:!0,order:s,items:r})});h.get("/invoice/:orderId",async e=>{const{DB:t,ADMIN_PASSWORD:a}=e.env,s=e.req.param("orderId"),r=e.req.query("token");let o=!1;const n=a||"KpT@2026$ecure!",i=e.req.header("cookie");if(i&&i.includes(`admin_auth=${n}`)&&(o=!0),!o&&r&&await t.prepare("SELECT id FROM orders WHERE id = ? AND invoice_token = ?").bind(s,r).first()&&(o=!0),!o)return e.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Access Denied - Jeevanmukthi</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
          }
          .container {
            background: white;
            padding: 50px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            text-align: center;
            max-width: 500px;
          }
          h1 { color: #8B2635; font-size: 36px; margin-bottom: 20px; }
          p { font-size: 18px; color: #333; margin: 15px 0; }
          ul { list-style: none; padding: 0; margin: 20px 0; }
          li { margin: 10px 0; font-size: 16px; color: #666; }
          a { 
            display: inline-block;
            background: #8B2635; 
            color: white; 
            padding: 15px 30px; 
            text-decoration: none; 
            border-radius: 10px; 
            margin: 10px;
            font-weight: bold;
            transition: all 0.3s;
          }
          a:hover { background: #D4AF37; transform: translateY(-2px); }
          .icon { font-size: 48px; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="icon">🔒</div>
          <h1>Access Denied</h1>
          <p>This invoice requires authentication.</p>
          <p style="color: #666; font-size: 14px;">You need either:</p>
          <ul>
            <li>✅ Valid invoice token (sent after purchase)</li>
            <li>✅ Admin panel login</li>
          </ul>
          <div style="margin-top: 30px;">
            <a href="/admin">🔑 Admin Login</a>
            <a href="/products">🛍️ Shop Products</a>
          </div>
        </div>
      </body>
      </html>
    `,403);const d=await t.prepare("SELECT * FROM orders WHERE id = ?").bind(s).first();if(!d)return e.html("<h1>Invoice not found</h1>",404);const{results:c}=await t.prepare("SELECT * FROM order_items WHERE order_id = ?").bind(s).all();return e.html(ka(d,c))});h.get("/api/debug/env",async e=>{var a,s;const t=e.env;return e.json({hasDB:!!t.DB,hasPublicKey:!!t.Business_Public_Key,hasPrivateKey:!!t.Business_Private_Key,hasTerNO:!!t.TerNO,hasAdminPassword:!!t.ADMIN_PASSWORD,envKeys:Object.keys(t).filter(r=>!r.startsWith("__")),publicKeyLength:((a=t.Business_Public_Key)==null?void 0:a.length)||0,privateKeyLength:((s=t.Business_Private_Key)==null?void 0:s.length)||0,terNOValue:t.TerNO||"not set"})});h.post("/api/paywb/initiate",async e=>{try{console.log("=== PayWB Initiate Handler Started ===");const{DB:t,Business_Public_Key:a,Business_Private_Key:s,TerNO:r}=e.env;if(console.log("Checking PayWB credentials..."),console.log("Has DB:",!!t),console.log("Has Business_Public_Key:",!!a),console.log("Has Business_Private_Key:",!!s),console.log("Has TerNO:",!!r),!a||!s||!r)return e.json({success:!1,error:"PayWB credentials not configured",debug:{hasPublicKey:!!a,hasPrivateKey:!!s,hasTerNO:!!r}},500);const o=await e.req.json(),{orderId:n}=o;console.log("Processing payment for order ID:",n);const i=await t.prepare("SELECT * FROM orders WHERE id = ?").bind(n).first();if(!i)return e.json({success:!1,error:"Order not found"},404);const d=e.req.header("cf-connecting-ip")||e.req.header("x-forwarded-for")||"0.0.0.0";if(!i.customer_name||!i.customer_email||!i.total)return console.error("Order validation failed:",{hasName:!!i.customer_name,hasEmail:!!i.customer_email,hasTotal:!!i.total}),e.json({success:!1,error:"Order missing required billing fields (name, email, or total)"},400);const c={private_key:s,public_key:a,terNO:r,"integration-type":"Encode-Checkout",bill_ip:d,source_url:"https://jeevanmukthi.com",bill_amt:i.total.toFixed(2),bill_currency:i.currency||"USD",product_name:`Order ${i.order_number}`,reference:i.order_number,fullname:i.customer_name,bill_email:i.customer_email,bill_address:i.shipping_address||i.billing_address||"N/A",bill_city:i.billing_city||"N/A",bill_state:i.billing_state||"N/A",bill_country:"US",bill_zip:i.billing_zip||"00000",bill_phone:i.customer_phone||"+10000000000",webhook_url:"https://jeevanmukthi.com/api/paywb/callback",return_url:`https://jeevanmukthi.com/payment/callback?order_id=${i.id}`,checkout_url:"https://jeevanmukthi.com/checkout"};console.log("=== PayWB Payment Initiation ==="),console.log("Order:",i.order_number,"Amount:",i.total,"Currency:",c.bill_currency),console.log("Customer:",c.fullname,c.bill_email),console.log("PayWB Public Key:",a),console.log("PayWB TerNO:",r);const u=new URLSearchParams;return Object.entries(c).forEach(([p,m])=>{m==null&&console.warn(`PayWB field '${p}' is ${m}, converting to empty string`),u.append(p,String(m))}),console.log("Returning PayWB payment data to frontend for direct submission"),e.json({success:!0,paymentData:c,paywbEndpoint:"https://gw.paywb.co/directapi",message:"Submit this form to PayWB from frontend"})}catch(t){return console.error("=== PayWB CRITICAL ERROR ==="),console.error("Error type:",t==null?void 0:t.name),console.error("Error message:",t==null?void 0:t.message),console.error("Error stack:",t==null?void 0:t.stack),e.json({success:!1,error:(t==null?void 0:t.message)||"Failed to initiate payment",errorType:t==null?void 0:t.name,debug:{hasStack:!!(t!=null&&t.stack),errorString:String(t)}},500)}});h.get("/api/paywb/callback",async e=>{const{DB:t}=e.env,a=e.req.query();console.log("=== PayWB Webhook Callback Received ==="),console.log("PayWB callback query params:",JSON.stringify(a));const s=e.req.query("transID"),r=e.req.query("order_status"),o=e.req.query("reference"),n=e.req.query("status"),i=e.req.query("bill_amt"),d=e.req.query("bill_currency");if(console.log("Parsed:",{transID:s,orderStatus:r,reference:o,status:n,bill_amt:i,bill_currency:d}),!s||!o)return console.error("PayWB callback missing required params"),e.json({success:!1,error:"Missing required parameters"},400);try{const u={0:"pending",1:"completed",2:"failed",9:"completed"}[r||"0"]||"pending";if(await t.prepare(`
      UPDATE orders 
      SET 
        payment_status = ?,
        payment_details = ?,
        order_status = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE order_number = ?
    `).bind(u,JSON.stringify({transID:s,order_status:r}),u==="completed"?"confirmed":"processing",o).run(),u==="completed"){const p=await t.prepare("SELECT id FROM orders WHERE order_number = ?").bind(o).first();if(p){const m=await t.prepare("SELECT * FROM order_items WHERE order_id = ?").bind(p.id).all();for(const x of m.results){const y=x;if(y.product_type.startsWith("digital_")){const k=`${Date.now()}-${Math.random().toString(36).substr(2,16)}`,w=new Date(Date.now()+720*60*60*1e3).toISOString();await t.prepare(`
              INSERT INTO digital_downloads (
                order_item_id, download_token, product_id, file_url,
                expires_at, max_downloads
              ) VALUES (?, ?, ?, ?, ?, 5)
            `).bind(y.id,k,y.product_id,"placeholder_url",w).run()}}}}return e.json({success:!0,status:u,message:"Payment status updated"})}catch(c){return console.error("PayWB callback error:",c),e.json({success:!1,error:c.message},500)}});h.get("/api/admin/orders",async e=>{const{DB:t}=e.env,a=parseInt(e.req.query("limit")||"50"),s=parseInt(e.req.query("offset")||"0"),{results:r}=await t.prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT ? OFFSET ?").bind(a,s).all();return e.json({success:!0,orders:r})});h.get("/api/admin/customers",async e=>{const{DB:t}=e.env;try{const{results:a}=await t.prepare(`
      SELECT 
        customer_email as email,
        MAX(customer_name) as customer_name,
        MAX(customer_phone) as phone,
        MAX(billing_address) as billing_address,
        MAX(shipping_address) as shipping_address,
        COUNT(*) as total_orders,
        SUM(total) as total_spent,
        MAX(created_at) as last_order_date
      FROM orders
      GROUP BY customer_email
      ORDER BY total_spent DESC
    `).all();return e.json({success:!0,customers:a})}catch(a){return console.error("Error fetching customers:",a),e.json({success:!1,error:"Failed to fetch customers"},500)}});h.get("/api/admin/customers/:email",async e=>{const{DB:t}=e.env,a=decodeURIComponent(e.req.param("email"));try{const s=await t.prepare(`
      SELECT 
        customer_email as email,
        MAX(customer_name) as customer_name,
        MAX(customer_phone) as phone,
        MAX(billing_address) as billing_address,
        MAX(shipping_address) as shipping_address,
        COUNT(*) as total_orders,
        SUM(total) as total_spent,
        MAX(created_at) as last_order_date
      FROM orders
      WHERE customer_email = ?
      GROUP BY customer_email
    `).bind(a).first();if(!s)return e.json({success:!1,error:"Customer not found"},404);const{results:r}=await t.prepare(`
      SELECT * FROM orders
      WHERE customer_email = ?
      ORDER BY created_at DESC
    `).bind(a).all();return e.json({success:!0,customer:s,orders:r})}catch(s){return console.error("Error fetching customer details:",s),e.json({success:!1,error:"Failed to fetch customer details"},500)}});h.get("/api/admin/analytics",async e=>{const{DB:t}=e.env,a=e.req.query("days");try{let s="";a&&a!=="all"&&(s=`WHERE o.created_at >= '${new Date(Date.now()-parseInt(a)*24*60*60*1e3).toISOString()}'`);const r=await t.prepare(`
      SELECT 
        COALESCE(SUM(total), 0) as total_revenue,
        COUNT(*) as total_orders
      FROM orders o
      ${s}
      ${s?"AND":"WHERE"} payment_status = 'completed'
    `).first(),{results:o}=await t.prepare(`
      SELECT 
        oi.product_name,
        oi.product_type,
        SUM(oi.quantity) as total_quantity,
        SUM(oi.unit_price * oi.quantity) as total_revenue
      FROM order_items oi
      JOIN orders o ON oi.order_id = o.id
      ${s}
      ${s?"AND":"WHERE"} o.payment_status = 'completed'
      GROUP BY oi.product_name, oi.product_type
      ORDER BY total_revenue DESC
    `).all(),n=o.length>0?o[0].product_name:null,i=await t.prepare(`
      SELECT customer_name, SUM(total) as total_spent
      FROM orders o
      ${s}
      ${s?"AND":"WHERE"} payment_status = 'completed'
      GROUP BY customer_email
      ORDER BY total_spent DESC
      LIMIT 1
    `).first(),d=await t.prepare(`
      SELECT COUNT(*) as count FROM orders ${s} ${s?"AND":"WHERE"} payment_status = 'completed'
    `).first(),c=await t.prepare(`
      SELECT COUNT(*) as count FROM orders ${s} ${s?"AND":"WHERE"} payment_status = 'pending'
    `).first(),u=await t.prepare(`
      SELECT COUNT(*) as count FROM orders ${s} ${s?"AND":"WHERE"} payment_status = 'failed'
    `).first(),p=await t.prepare(`
      SELECT COUNT(*) as count FROM orders ${s} ${s?"AND":"WHERE"} order_status = 'confirmed'
    `).first(),m=await t.prepare(`
      SELECT COUNT(*) as count FROM orders ${s} ${s?"AND":"WHERE"} order_status = 'processing'
    `).first(),x=await t.prepare(`
      SELECT COUNT(*) as count FROM orders ${s} ${s?"AND":"WHERE"} order_status = 'shipped'
    `).first(),y=await t.prepare(`
      SELECT COUNT(*) as count FROM orders ${s} ${s?"AND":"WHERE"} order_status = 'delivered'
    `).first(),k=await t.prepare(`
      SELECT COUNT(*) as count FROM orders ${s} ${s?"AND":"WHERE"} order_status = 'pending'
    `).first(),w=await t.prepare(`
      SELECT COUNT(*) as count FROM orders ${s} ${s?"AND":"WHERE"} order_status = 'cancelled'
    `).first();return e.json({success:!0,totalRevenue:r.total_revenue,totalOrders:r.total_orders,products:o,bestProduct:n,topCustomer:i?i.customer_name:null,paymentStatusCounts:{completed:(d==null?void 0:d.count)||0,pending:(c==null?void 0:c.count)||0,failed:(u==null?void 0:u.count)||0},orderStatusCounts:{confirmed:(p==null?void 0:p.count)||0,processing:(m==null?void 0:m.count)||0,shipped:(x==null?void 0:x.count)||0,delivered:(y==null?void 0:y.count)||0,pending:(k==null?void 0:k.count)||0,cancelled:(w==null?void 0:w.count)||0}})}catch(s){return console.error("Error fetching analytics:",s),e.json({success:!1,error:"Failed to fetch analytics"},500)}});h.post("/api/admin/products",async e=>{const{DB:t}=e.env;try{const a=await e.req.json();if(console.log("Received product data:",a),a.id)return await t.prepare(`
        UPDATE products SET
          name = ?, slug = ?, description = ?, short_description = ?,
          price = ?, compare_at_price = ?, category_id = ?, product_type = ?,
          digital_file_url = ?, image_url = ?, stock_quantity = ?,
          is_featured = ?, is_active = ?, sku = ?, tags = ?, display_order = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).bind(a.name,a.slug,a.description,a.short_description,a.price,a.compare_at_price,a.category_id,a.product_type,a.digital_file_url,a.image_url,a.stock_quantity,a.is_featured?1:0,a.is_active?1:0,a.sku,a.tags,a.display_order||0,a.id).run(),e.json({success:!0,message:"Product updated"});{const s=await t.prepare(`
        INSERT INTO products (
          name, slug, description, short_description, price, compare_at_price,
          category_id, product_type, digital_file_url, image_url,
          stock_quantity, is_featured, is_active, sku, tags, display_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(a.name,a.slug,a.description,a.short_description,a.price,a.compare_at_price,a.category_id,a.product_type,a.digital_file_url,a.image_url,a.stock_quantity||0,a.is_featured?1:0,a.is_active?1:0,a.sku,a.tags,a.display_order||0).run();return e.json({success:!0,message:"Product created",id:s.meta.last_row_id})}}catch(a){return console.error("Product save error:",a),e.json({success:!1,error:a.message,stack:a.stack},500)}});h.delete("/api/admin/products/:id",async e=>{const{DB:t}=e.env,a=e.req.param("id");return await t.prepare("UPDATE products SET is_active = 0 WHERE id = ?").bind(a).run(),e.json({success:!0})});h.delete("/api/admin/orders/:id",async e=>{const{DB:t}=e.env,a=e.req.param("id");return await t.prepare("DELETE FROM order_items WHERE order_id = ?").bind(a).run(),await t.prepare("DELETE FROM orders WHERE id = ?").bind(a).run(),e.json({success:!0,message:"Order deleted successfully"})});h.get("/api/admin/contact-submissions",async e=>{const{DB:t}=e.env,a=e.req.query("limit")||"50",s=await t.prepare(`
    SELECT * FROM contact_submissions 
    ORDER BY created_at DESC 
    LIMIT ?
  `).bind(parseInt(a)).all();return e.json({submissions:s.results})});h.patch("/api/admin/contact-submissions/:id",async e=>{const{DB:t}=e.env,a=e.req.param("id"),s=await e.req.json(),{status:r,notes:o}=s;return await t.prepare(`
    UPDATE contact_submissions 
    SET status = ?, notes = ?, responded_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).bind(r,o||null,a).run(),e.json({success:!0})});h.delete("/api/admin/contact-submissions/:id",async e=>{const{DB:t}=e.env,a=e.req.param("id");return await t.prepare("DELETE FROM contact_submissions WHERE id = ?").bind(a).run(),e.json({success:!0,message:"Contact submission deleted"})});h.get("/",e=>e.html(T("Home",ba())));h.get("/products",e=>e.html(T("Products",xa())));h.get("/products/:slug",e=>{const t=e.req.param("slug");return e.html(T("Product Detail",ya(t)))});h.get("/cart",e=>e.html(T("Shopping Cart",va())));h.get("/checkout",e=>e.html(T("Checkout",wa())));h.get("/payment/callback",e=>{const t=e.req.query("order_id");if((e.req.header("host")||"").includes("pages.dev")){const s=new URLSearchParams(e.req.url.split("?")[1]||"");return e.redirect(`https://jeevanmukthi.com/payment/callback?${s.toString()}`)}return e.html(T("Payment Processing",_a(t||"")))});h.get("/about",e=>e.html(T("About Jeevanmukthi",Ea())));h.get("/contact",e=>e.html(T("Contact Us",Ca())));h.get("/terms",e=>e.html(T("Terms and Conditions",Ia())));h.get("/privacy",e=>e.html(T("Privacy Policy",$a())));h.get("/refund-policy",e=>e.html(T("Refund and Cancellation Policy",Ta())));h.post("/api/contact",async e=>{const{DB:t}=e.env,a=await e.req.json(),{name:s,email:r,phone:o,subject:n,message:i}=a;if(!s||!r||!i)return e.json({success:!1,error:"Name, email, and message are required"},400);const d=await t.prepare(`
    INSERT INTO contact_submissions (name, email, phone, subject, message, status)
    VALUES (?, ?, ?, ?, ?, 'new')
  `).bind(s,r,o||null,n||"General Inquiry",i).run();return e.json({success:!0,message:"Thank you for contacting us! We will respond within 24-48 hours.",id:d.meta.last_row_id})});h.get("/admin/login",e=>e.html(T("Admin Login",Sa())));h.get("/admin",e=>{var s;const t=e.env.ADMIN_PASSWORD||"KpT@2026$ecure!";return((s=e.req.header("cookie"))==null?void 0:s.includes(`admin_auth=${t}`))?e.html(T("Admin Dashboard",Pa())):e.redirect("/admin/login")});h.post("/api/admin/login",async e=>{const t=await e.req.json(),{email:a,password:s}=t,r=["ma.pragnyana@uskservice.org","info@hindufinancialservices.com"],o=e.env.ADMIN_PASSWORD||"KpT@2026$ecure!",n=a==null?void 0:a.toLowerCase().trim(),i=r.map(d=>d.toLowerCase());return i.includes(n)&&s===o?e.json({success:!0,password:o,email:a}):i.includes(n)?e.json({success:!1,error:"Invalid password"},401):e.json({success:!1,error:"Email not authorized for admin access"},401)});function T(e,t){return`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${e} - Jeevanmukthi</title>
    <meta name="description" content="Jeevanmukthi - Liberation Through Living. Spiritual products, books, programs, SEVA, and digital content for your enlightenment journey">
    <script src="https://cdn.tailwindcss.com"><\/script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"><\/script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              kailasa: {
                gold: '#f59e0b',
                saffron: '#f59e0b',
                burgundy: '#1e3a5f',
                cream: '#f8fafc',
                sage: '#94a3b8',
                lotus: '#7c3aed',
                divine: '#fef3c7',
                sacred: '#2563eb'
              }
            }
          }
        }
      }
    <\/script>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
      
      body {
        font-family: 'Lora', serif;
        background: linear-gradient(135deg, #f8fafc 0%, #fef3c7 100%);
      }
      
      h1, h2, h3, h4, h5, h6, .heading-font {
        font-family: 'Cinzel', serif;
      }
      
      .gradient-gold {
        background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%);
      }
      
      .gradient-divine {
        background: linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #059669 100%);
      }
      
      .sacred-border {
        border: 2px solid #D4AF37;
        box-shadow: 0 4px 6px rgba(245, 158, 11, 0.2);
      }
      
      .lotus-pattern {
        background-image: 
          radial-gradient(circle at 20% 50%, rgba(124, 58, 237, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 50%, rgba(37, 99, 235, 0.1) 0%, transparent 50%);
      }
      
      .btn-primary {
        background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%);
        color: #1e3a5f;
        font-weight: 600;
        transition: all 0.3s ease;
      }
      
      .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(245, 158, 11, 0.4);
      }
      
      .card-hover {
        transition: all 0.3s ease;
      }
      
      .card-hover:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 30px rgba(245, 158, 11, 0.3);
      }
      
      .mandala-bg {
        background-image: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" stroke="%23f59e0b" stroke-width="1" fill="none" opacity="0.1"/><circle cx="50" cy="50" r="30" stroke="%23f59e0b" stroke-width="1" fill="none" opacity="0.1"/><circle cx="50" cy="50" r="20" stroke="%23f59e0b" stroke-width="1" fill="none" opacity="0.1"/></svg>');
        background-size: 100px 100px;
      }
    </style>
</head>
<body class="lotus-pattern min-h-screen">
    <!-- Navigation -->
    <nav class="bg-gradient-to-r from-kailasa-burgundy to-kailasa-sacred text-white shadow-lg sticky top-0 z-50">
        <div class="container mx-auto px-4">
            <div class="flex items-center justify-between py-4">
                <div class="flex items-center space-x-4">
                    <a href="/" class="flex items-center space-x-3">
                        <img src="/logo.png" alt="Jeevanmukthi" class="w-12 h-12 object-contain">
                        <div>
                            <h1 class="heading-font text-xl font-bold text-kailasa-gold">Jeevanmukthi</h1>
                            <p class="text-xs text-kailasa-cream">Liberation Through Living</p>
                        </div>
                    </a>
                </div>
                
                <div class="hidden md:flex items-center space-x-6">
                    <a href="/" class="hover:text-kailasa-gold transition"><i class="fas fa-home mr-2"></i>Home</a>
                    <a href="/products" class="hover:text-kailasa-gold transition"><i class="fas fa-store mr-2"></i>Products</a>
                    <a href="/about" class="hover:text-kailasa-gold transition"><i class="fas fa-info-circle mr-2"></i>About</a>
                    <a href="/contact" class="hover:text-kailasa-gold transition"><i class="fas fa-envelope mr-2"></i>Contact</a>
                    <a href="/cart" class="hover:text-kailasa-gold transition relative">
                        <i class="fas fa-shopping-cart mr-2"></i>Cart
                        <span id="cart-count" class="absolute -top-2 -right-2 bg-kailasa-gold text-kailasa-burgundy rounded-full w-5 h-5 text-xs flex items-center justify-center font-bold">0</span>
                    </a>
                    <a href="/admin" class="hover:text-kailasa-gold transition"><i class="fas fa-user-shield mr-2"></i>Admin</a>
                </div>
                
                <button id="mobile-menu-btn" class="md:hidden">
                    <i class="fas fa-bars text-2xl"></i>
                </button>
            </div>
            
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden pb-4 space-y-2">
                <a href="/" class="block py-2 hover:text-kailasa-gold transition"><i class="fas fa-home mr-2"></i>Home</a>
                <a href="/products" class="block py-2 hover:text-kailasa-gold transition"><i class="fas fa-store mr-2"></i>Products</a>
                <a href="/about" class="block py-2 hover:text-kailasa-gold transition"><i class="fas fa-info-circle mr-2"></i>About</a>
                <a href="/contact" class="block py-2 hover:text-kailasa-gold transition"><i class="fas fa-envelope mr-2"></i>Contact</a>
                <a href="/cart" class="block py-2 hover:text-kailasa-gold transition"><i class="fas fa-shopping-cart mr-2"></i>Cart</a>
                <a href="/admin" class="block py-2 hover:text-kailasa-gold transition"><i class="fas fa-user-shield mr-2"></i>Admin</a>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main>
        ${t}
    </main>

    <!-- Footer -->
    <footer class="bg-gradient-to-r from-kailasa-burgundy to-kailasa-sacred text-white mt-16">
        <div class="container mx-auto px-4 py-12">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 class="heading-font text-xl font-bold text-kailasa-gold mb-4">Jeevanmukthi</h3>
                    <p class="text-kailasa-cream text-sm leading-relaxed">
                        Liberation Through Living through the sacred wisdom of SPH Nithyananda Paramashivam.
                    </p>
                </div>
                
                <div>
                    <h4 class="heading-font text-lg font-bold text-kailasa-gold mb-4">Quick Links</h4>
                    <ul class="space-y-2 text-sm">
                        <li><a href="/" class="hover:text-kailasa-gold transition">Home</a></li>
                        <li><a href="/products" class="hover:text-kailasa-gold transition">Products</a></li>
                        <li><a href="/about" class="hover:text-kailasa-gold transition">About Us</a></li>
                        <li><a href="/contact" class="hover:text-kailasa-gold transition">Contact Us</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="heading-font text-lg font-bold text-kailasa-gold mb-4">Policies</h4>
                    <ul class="space-y-2 text-sm">
                        <li><a href="/terms" class="hover:text-kailasa-gold transition">Terms & Conditions</a></li>
                        <li><a href="/privacy" class="hover:text-kailasa-gold transition">Privacy Policy</a></li>
                        <li><a href="/refund-policy" class="hover:text-kailasa-gold transition">Refund Policy</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="heading-font text-lg font-bold text-kailasa-gold mb-4">Customer Service</h4>
                    <ul class="space-y-2 text-sm text-kailasa-cream">
                        <li>
                            <i class="fas fa-phone mr-2"></i>
                            <a href="tel:+17138321213" class="hover:text-kailasa-gold transition">+1 713 832 1213</a>
                        </li>
                        <li>
                            <i class="fas fa-envelope mr-2"></i>
                            <a href="mailto:support@jeevanmukthi.com" class="hover:text-kailasa-gold transition">support@jeevanmukthi.com</a>
                        </li>
                    </ul>
                    <div class="flex space-x-4 mt-4">
                        <a href="#" class="text-2xl hover:text-kailasa-gold transition"><i class="fab fa-facebook"></i></a>
                        <a href="#" class="text-2xl hover:text-kailasa-gold transition"><i class="fab fa-youtube"></i></a>
                        <a href="#" class="text-2xl hover:text-kailasa-gold transition"><i class="fab fa-instagram"></i></a>
                        <a href="#" class="text-2xl hover:text-kailasa-gold transition"><i class="fab fa-twitter"></i></a>
                    </div>
                </div>
            </div>
            
            <div class="border-t border-kailasa-gold mt-8 pt-8 text-center text-sm text-kailasa-cream">
                <p>&copy; 2026 Jeevanmukthi. All rights reserved. | Blessed by SPH Nithyananda Paramashivam</p>
            </div>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"><\/script>
    <script src="/static/app.js"><\/script>
    <script>
      // Mobile menu toggle
      document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
        document.getElementById('mobile-menu')?.classList.toggle('hidden');
      });
      
      // Update cart count from localStorage
      function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        const badge = document.getElementById('cart-count');
        if (badge) {
          badge.textContent = count;
          badge.style.display = count > 0 ? 'flex' : 'none';
        }
      }
      updateCartCount();
      
      // Listen for cart updates
      window.addEventListener('storage', updateCartCount);
      window.addEventListener('cartUpdated', updateCartCount);
    <\/script>
</body>
</html>
  `}function ba(){return`
    <!-- Hero Section -->
    <section class="mandala-bg py-20">
        <div class="container mx-auto px-4">
            <div class="text-center max-w-4xl mx-auto">
                <div class="mb-6">
                    <img src="/logo.png" alt="Jeevanmukthi" class="mx-auto w-64 h-64 object-contain">
                </div>
                <p class="text-3xl text-kailasa-sacred mb-4 italic font-bold">
                    Liberation Through Living
                </p>
                <p class="text-lg text-gray-700 mb-8 leading-relaxed">
                    <strong>You have it!</strong> Welcome to the sacred marketplace of spiritual treasures. Discover books, digital content, programs, SEVA, and blessed items that nurture your journey to enlightenment under the divine guidance of SPH Nithyananda Paramashivam.
                </p>
                <div class="flex flex-wrap justify-center gap-4">
                    <a href="/products" class="btn-primary px-8 py-4 rounded-full shadow-lg">
                        <i class="fas fa-shopping-bag mr-2"></i>Explore Products
                    </a>
                    <a href="/about" class="bg-white text-kailasa-burgundy px-8 py-4 rounded-full shadow-lg border-2 border-kailasa-gold hover:bg-kailasa-cream transition">
                        <i class="fas fa-heart mr-2"></i>Our Mission
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Divine Inspiration Section with Images -->
    <section class="py-16 bg-gradient-to-b from-kailasa-divine to-white">
        <div class="container mx-auto px-4">
            <div class="text-center mb-12">
                <h2 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-4">
                    <i class="fas fa-om text-kailasa-gold mr-2"></i>
                    Divine Blessings of SPH Nithyananda Paramashivam
                </h2>
                <p class="text-lg text-gray-700 max-w-3xl mx-auto">
                    Experience the grace and wisdom of His Divine Holiness through these sacred moments
                </p>
            </div>
            
            <!-- Image Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                <div class="rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-300">
                    <img src="/images/sph-1.jpg" alt="SPH Nithyananda Paramashivam" class="w-full h-80 object-cover">
                    <div class="bg-gradient-to-r from-kailasa-gold to-kailasa-saffron p-4">
                        <p class="text-center text-white font-bold">Divine Grace</p>
                    </div>
                </div>
                
                <div class="rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-300">
                    <img src="/images/sph-2.jpg" alt="SPH Nithyananda Paramashivam Blessing" class="w-full h-80 object-cover">
                    <div class="bg-gradient-to-r from-kailasa-burgundy to-kailasa-sacred p-4">
                        <p class="text-center text-white font-bold">Sacred Blessings</p>
                    </div>
                </div>
                
                <div class="rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-300">
                    <img src="/images/sph-3.jpg" alt="SPH in Divine Meditation" class="w-full h-80 object-cover">
                    <div class="bg-gradient-to-r from-kailasa-sage to-kailasa-lotus p-4">
                        <p class="text-center text-white font-bold">Divine Meditation</p>
                    </div>
                </div>
            </div>
            
            <!-- Quote Section -->
            <div class="max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-8 border-4 border-kailasa-gold">
                <div class="flex items-center gap-6">
                    <div class="hidden md:block">
                        <img src="/images/sph-4.jpg" alt="SPH Smiling" class="w-32 h-32 rounded-full object-cover border-4 border-kailasa-gold shadow-lg">
                    </div>
                    <div class="flex-1">
                        <p class="text-xl italic text-kailasa-burgundy mb-4">
                            "Every product in this sacred store carries the energy of Kalpataru - the divine wish-fulfilling tree. May these offerings manifest your highest possibilities and spiritual abundance."
                        </p>
                        <p class="text-right text-kailasa-sacred font-bold">
                            - SPH Nithyananda Paramashivam
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Featured Products Section -->
    <section class="py-16">
        <div class="container mx-auto px-4">
            <div class="text-center mb-12">
                <h2 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-4">
                    <i class="fas fa-star text-kailasa-gold mr-2"></i>
                    Featured Offerings
                </h2>
                <p class="text-lg text-gray-700">Specially blessed products for your spiritual journey</p>
            </div>
            
            <!-- Carousel Container -->
            <div class="relative overflow-hidden">
                <!-- Carousel Track -->
                <div id="carousel-track" class="flex transition-transform duration-700 ease-in-out gap-8">
                    <!-- Products will be loaded here dynamically -->
                </div>
                
                <!-- Carousel Controls -->
                <button id="carousel-prev" class="absolute left-4 top-1/2 -translate-y-1/2 bg-kailasa-burgundy text-white w-12 h-12 rounded-full shadow-lg hover:bg-kailasa-gold hover:text-kailasa-burgundy transition z-10">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button id="carousel-next" class="absolute right-4 top-1/2 -translate-y-1/2 bg-kailasa-burgundy text-white w-12 h-12 rounded-full shadow-lg hover:bg-kailasa-gold hover:text-kailasa-burgundy transition z-10">
                    <i class="fas fa-chevron-right"></i>
                </button>
                
                <!-- Carousel Indicators -->
                <div id="carousel-indicators" class="flex justify-center gap-2 mt-6">
                    <!-- Dots will be added dynamically -->
                </div>
            </div>
            
            <div class="text-center mt-12">
                <a href="/products" class="btn-primary px-8 py-3 rounded-full inline-block">
                    View All Products <i class="fas fa-arrow-right ml-2"></i>
                </a>
            </div>
        </div>
    </section>

    <!-- Categories Section -->
    <section class="py-16 bg-white bg-opacity-70">
        <div class="container mx-auto px-4">
            <div class="text-center mb-12">
                <h2 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-4">
                    Sacred Categories
                </h2>
                <p class="text-lg text-gray-700">Explore our divine collections</p>
            </div>
            
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                <a href="/products?category=books" class="card-hover bg-white p-6 rounded-lg text-center sacred-border">
                    <i class="fas fa-book text-5xl text-kailasa-gold mb-3"></i>
                    <h3 class="heading-font font-bold text-kailasa-burgundy">Books</h3>
                </a>
                <a href="/products?type=digital_audio" class="card-hover bg-white p-6 rounded-lg text-center sacred-border">
                    <i class="fas fa-headphones text-5xl text-kailasa-gold mb-3"></i>
                    <h3 class="heading-font font-bold text-kailasa-burgundy">Audio</h3>
                </a>
                <a href="/products?type=digital_video" class="card-hover bg-white p-6 rounded-lg text-center sacred-border">
                    <i class="fas fa-video text-5xl text-kailasa-gold mb-3"></i>
                    <h3 class="heading-font font-bold text-kailasa-burgundy">Videos</h3>
                </a>
                <a href="/products?type=digital_pdf" class="card-hover bg-white p-6 rounded-lg text-center sacred-border">
                    <i class="fas fa-file-pdf text-5xl text-kailasa-gold mb-3"></i>
                    <h3 class="heading-font font-bold text-kailasa-burgundy">PDFs</h3>
                </a>
                <a href="/products?type=physical" class="card-hover bg-white p-6 rounded-lg text-center sacred-border">
                    <i class="fas fa-box text-5xl text-kailasa-gold mb-3"></i>
                    <h3 class="heading-font font-bold text-kailasa-burgundy">Physical</h3>
                </a>
                <a href="/products?featured=true" class="card-hover bg-white p-6 rounded-lg text-center sacred-border">
                    <i class="fas fa-star text-5xl text-kailasa-gold mb-3"></i>
                    <h3 class="heading-font font-bold text-kailasa-burgundy">Featured</h3>
                </a>
            </div>
        </div>
    </section>

    <!-- About Preview -->
    <section class="py-16">
        <div class="container mx-auto px-4">
            <div class="max-w-4xl mx-auto bg-white bg-opacity-90 p-8 rounded-2xl sacred-border">
                <div class="text-center mb-8">
                    <i class="fas fa-om text-6xl text-kailasa-gold mb-4"></i>
                    <h2 class="heading-font text-3xl font-bold text-kailasa-burgundy mb-4">
                        The Sacred Mission of Kalpataru
                    </h2>
                </div>
                <p class="text-lg text-gray-700 leading-relaxed mb-6 text-center">
                    Kalpataru, the wish-fulfilling tree of Hindu tradition, represents the divine power to manifest every desire and aspiration. Through the grace of SPH Nithyananda Paramashivam and the eternal wisdom of Kailasa, we bring you products and teachings that awaken your inner divinity and help you manifest your highest reality.
                </p>
                <div class="text-center">
                    <a href="/about" class="btn-primary px-8 py-3 rounded-full inline-block">
                        Learn More About Our Mission <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <script>
      // Carousel state
      let currentSlide = 0;
      let autoplayInterval;
      let allProducts = [];
      const itemsPerPage = 3; // Show 3 products at a time
      
      // Load featured products
      console.log('Loading featured products...');
      axios.get('/api/products?featured=true&limit=12')
        .then(response => {
          console.log('Products loaded:', response.data.products.length);
          allProducts = response.data.products;
          const container = document.getElementById('carousel-track');
          
          if (allProducts.length === 0) {
            container.innerHTML = '<div class="w-full text-center py-12"><p class="text-xl text-gray-600">No featured products yet. Add some from the admin panel!</p></div>';
            return;
          }
          
          // Display all products
          container.innerHTML = allProducts.map(product => \`
            <div class="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4">
              <div class="card-hover bg-white rounded-lg shadow-lg overflow-hidden sacred-border h-full">
                <div class="h-64 bg-gradient-to-br from-kailasa-divine to-kailasa-lotus flex items-center justify-center overflow-hidden relative">
                    \${product.image_url ? 
                      \`<img src="\${product.image_url}" alt="\${product.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                       <i class="fas fa-\${getProductIcon(product.product_type)} text-8xl text-kailasa-gold opacity-50 hidden absolute inset-0 flex items-center justify-center"></i>\` :
                      \`<i class="fas fa-\${getProductIcon(product.product_type)} text-8xl text-kailasa-gold opacity-50"></i>\`
                    }
                </div>
                <div class="p-6">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-xs px-3 py-1 rounded-full bg-kailasa-gold text-kailasa-burgundy font-bold">\${formatProductType(product.product_type)}</span>
                        \${product.compare_at_price ? \`<span class="text-sm text-gray-500 line-through">$\${product.compare_at_price}</span>\` : ''}
                    </div>
                    <h3 class="heading-font text-xl font-bold text-kailasa-burgundy mb-2">\${product.name}</h3>
                    <p class="text-gray-600 text-sm mb-4 line-clamp-2">\${product.short_description}</p>
                    <div class="flex items-center justify-between">
                        <span class="text-2xl font-bold text-kailasa-gold">$\${product.price}</span>
                        <button onclick="addToCart(\${product.id}, '\${product.name}', \${product.price}, '\${product.product_type}')" 
                                class="bg-kailasa-burgundy text-white px-4 py-2 rounded-full hover:bg-kailasa-sacred transition">
                            <i class="fas fa-cart-plus mr-2"></i>Add to Cart
                        </button>
                    </div>
                    <a href="/products/\${product.slug}" class="block mt-4 text-center text-kailasa-burgundy hover:text-kailasa-gold transition">
                        View Details <i class="fas fa-arrow-right ml-1"></i>
                    </a>
                </div>
              </div>
            </div>
          \`).join('');
          
          // Initialize carousel
          initCarousel();
        })
        .catch(error => {
          console.error('Error loading products:', error);
          const container = document.getElementById('carousel-track');
          container.innerHTML = \`
            <div class="w-full text-center py-12">
              <i class="fas fa-exclamation-circle text-6xl text-red-500 mb-4"></i>
              <p class="text-xl text-gray-700 font-bold mb-2">Failed to load products</p>
              <p class="text-gray-600 mb-4">Error: \${error.message}</p>
              <button onclick="location.reload()" class="btn-primary px-6 py-3 rounded-full">
                <i class="fas fa-redo mr-2"></i>Retry
              </button>
            </div>
          \`;
        });
      
      // Initialize carousel
      function initCarousel() {
        const track = document.getElementById('carousel-track');
        const prevBtn = document.getElementById('carousel-prev');
        const nextBtn = document.getElementById('carousel-next');
        const indicatorsContainer = document.getElementById('carousel-indicators');
        
        if (!track || allProducts.length === 0) return;
        
        const totalSlides = Math.ceil(allProducts.length / itemsPerPage);
        
        // Create indicators
        indicatorsContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
          const dot = document.createElement('button');
          dot.className = 'w-3 h-3 rounded-full transition-colors ' + (i === 0 ? 'bg-kailasa-gold' : 'bg-gray-300');
          dot.onclick = () => goToSlide(i);
          indicatorsContainer.appendChild(dot);
        }
        
        // Button click handlers
        prevBtn.onclick = () => {
          currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
          updateCarousel();
          restartAutoplay();
        };
        
        nextBtn.onclick = () => {
          currentSlide = (currentSlide + 1) % totalSlides;
          updateCarousel();
          restartAutoplay();
        };
        
        // Start autoplay
        startAutoplay();
      }
      
      function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
        restartAutoplay();
      }
      
      function updateCarousel() {
        const track = document.getElementById('carousel-track');
        const indicatorsContainer = document.getElementById('carousel-indicators');
        
        if (!track) return;
        
        // Calculate translateX based on screen size
        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth < 1024;
        
        let itemsVisible = 3;
        if (isMobile) itemsVisible = 1;
        else if (isTablet) itemsVisible = 2;
        
        const translatePercent = -(currentSlide * (100 / itemsVisible));
        track.style.transform = \`translateX(\${translatePercent}%)\`;
        
        // Update indicators
        const dots = indicatorsContainer.children;
        for (let i = 0; i < dots.length; i++) {
          dots[i].className = 'w-3 h-3 rounded-full transition-colors ' + 
            (i === currentSlide ? 'bg-kailasa-gold' : 'bg-gray-300');
        }
      }
      
      function startAutoplay() {
        autoplayInterval = setInterval(() => {
          const totalSlides = Math.ceil(allProducts.length / itemsPerPage);
          currentSlide = (currentSlide + 1) % totalSlides;
          updateCarousel();
        }, 4000); // Change every 4 seconds
      }
      
      function restartAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
      }
      
      // Pause autoplay on hover
      document.addEventListener('DOMContentLoaded', () => {
        const section = document.querySelector('#carousel-track');
        if (section) {
          section.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
          section.addEventListener('mouseleave', () => startAutoplay());
        }
      });

      function getProductIcon(type) {
        const icons = {
          'physical': 'box',
          'book': 'book',
          'digital_pdf': 'file-pdf',
          'digital_audio': 'headphones',
          'digital_video': 'video',
          'program': 'graduation-cap',
          'seva': 'hands-praying'
        };
        return icons[type] || 'shopping-bag';
      }

      function formatProductType(type) {
        return type.replace('digital_', '').replace('_', ' ').toUpperCase();
      }

      function addToCart(id, name, price, type) {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => item.product_id === id);
        
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({
            product_id: id,
            product_name: name,
            price: price,
            quantity: 1,
            product_type: type
          });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        
        alert(\`\${name} added to cart!\`);
      }
    <\/script>
  `}function xa(){return`
    <div class="container mx-auto px-4 py-8">
        <div class="text-center mb-12">
            <h1 class="heading-font text-4xl md:text-5xl font-bold text-kailasa-burgundy mb-4">
                <i class="fas fa-store text-kailasa-gold mr-2"></i>
                Our Sacred Offerings
            </h1>
            <p class="text-lg text-gray-700">Discover products that nurture your spiritual journey</p>
        </div>

        <!-- Filters -->
        <div class="bg-white bg-opacity-90 p-6 rounded-lg sacred-border mb-8">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label class="block text-kailasa-burgundy font-bold mb-2">Category</label>
                    <select id="filter-category" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        <option value="">All Categories</option>
                    </select>
                </div>
                <div>
                    <label class="block text-kailasa-burgundy font-bold mb-2">Product Type</label>
                    <select id="filter-type" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        <option value="">All Types</option>
                        <option value="physical">Physical Products</option>
                        <option value="book">Books</option>
                        <option value="digital_audio">Digital Audio</option>
                        <option value="digital_video">Digital Video</option>
                        <option value="digital_pdf">PDFs & E-Books</option>
                    </select>
                </div>
                <div>
                    <label class="block text-kailasa-burgundy font-bold mb-2">Filter</label>
                    <select id="filter-featured" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        <option value="">All Products</option>
                        <option value="true">Featured Only</option>
                    </select>
                </div>
            </div>
        </div>

        <!-- Products Grid -->
        <div id="products-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <!-- Products loaded here -->
        </div>

        <!-- Loading -->
        <div id="loading" class="text-center py-12">
            <i class="fas fa-spinner fa-spin text-4xl text-kailasa-gold"></i>
            <p class="text-kailasa-burgundy mt-4">Loading sacred offerings...</p>
        </div>

        <!-- No Results -->
        <div id="no-results" class="hidden text-center py-12">
            <i class="fas fa-search text-6xl text-kailasa-gold mb-4"></i>
            <p class="text-xl text-kailasa-burgundy">No products found</p>
        </div>
    </div>

    <script>
      let allProducts = [];

      // Load categories
      axios.get('/api/categories')
        .then(response => {
          const select = document.getElementById('filter-category');
          response.data.categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = cat.name;
            select.appendChild(option);
          });
        });

      // Load products
      function loadProducts() {
        const category = document.getElementById('filter-category').value;
        const type = document.getElementById('filter-type').value;
        const featured = document.getElementById('filter-featured').value;

        let url = '/api/products?limit=100';
        if (category) url += \`&category=\${category}\`;
        if (type) url += \`&type=\${type}\`;
        if (featured) url += \`&featured=\${featured}\`;

        document.getElementById('loading').style.display = 'block';
        document.getElementById('products-grid').innerHTML = '';
        document.getElementById('no-results').classList.add('hidden');

        axios.get(url)
          .then(response => {
            allProducts = response.data.products;
            displayProducts(allProducts);
            document.getElementById('loading').style.display = 'none';
          })
          .catch(error => {
            console.error('Error loading products:', error);
            document.getElementById('loading').style.display = 'none';
          });
      }

      function displayProducts(products) {
        const grid = document.getElementById('products-grid');
        
        if (products.length === 0) {
          document.getElementById('no-results').classList.remove('hidden');
          return;
        }

        grid.innerHTML = products.map(product => \`
          <div class="card-hover bg-white rounded-lg shadow-lg overflow-hidden sacred-border">
              <div class="h-48 bg-gradient-to-br from-kailasa-divine to-kailasa-lotus flex items-center justify-center overflow-hidden relative">
                  \${product.image_url ? 
                    \`<img src="\${product.image_url}" alt="\${product.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                     <i class="fas fa-\${getProductIcon(product.product_type)} text-6xl text-kailasa-gold opacity-50 hidden absolute inset-0 flex items-center justify-center"></i>\` :
                    \`<i class="fas fa-\${getProductIcon(product.product_type)} text-6xl text-kailasa-gold opacity-50"></i>\`
                  }
              </div>
              <div class="p-4">
                  <div class="flex items-center justify-between mb-2">
                      <span class="text-xs px-2 py-1 rounded-full bg-kailasa-gold text-kailasa-burgundy font-bold">\${formatProductType(product.product_type)}</span>
                      \${product.compare_at_price ? \`<span class="text-sm text-gray-500 line-through">$\${product.compare_at_price}</span>\` : ''}
                  </div>
                  <h3 class="heading-font text-lg font-bold text-kailasa-burgundy mb-2 line-clamp-2">\${product.name}</h3>
                  <p class="text-gray-600 text-sm mb-3 line-clamp-2">\${product.short_description}</p>
                  <div class="flex items-center justify-between mb-3">
                      <span class="text-xl font-bold text-kailasa-gold">$\${product.price}</span>
                  </div>
                  <div class="space-y-2">
                      <button onclick="addToCart(\${product.id}, '\${product.name.replace(/'/g, "\\'")}', \${product.price}, '\${product.product_type}')" 
                              class="w-full bg-kailasa-burgundy text-white px-4 py-2 rounded-full hover:bg-kailasa-sacred transition">
                          <i class="fas fa-cart-plus mr-2"></i>Add to Cart
                      </button>
                      <a href="/products/\${product.slug}" class="block text-center text-kailasa-burgundy hover:text-kailasa-gold transition">
                          View Details <i class="fas fa-arrow-right ml-1"></i>
                      </a>
                  </div>
              </div>
          </div>
        \`).join('');
      }

      // Event listeners
      document.getElementById('filter-category').addEventListener('change', loadProducts);
      document.getElementById('filter-type').addEventListener('change', loadProducts);
      document.getElementById('filter-featured').addEventListener('change', loadProducts);

      // Load products on page load
      loadProducts();

      // Reuse functions from home page
      function getProductIcon(type) {
        const icons = {
          'physical': 'box',
          'book': 'book',
          'digital_pdf': 'file-pdf',
          'digital_audio': 'headphones',
          'digital_video': 'video'
        };
        return icons[type] || 'shopping-bag';
      }

      function formatProductType(type) {
        return type.replace('digital_', '').replace('_', ' ').toUpperCase();
      }

      function addToCart(id, name, price, type) {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => item.product_id === id);
        
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({
            product_id: id,
            product_name: name,
            price: price,
            quantity: 1,
            product_type: type
          });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        
        alert(\`\${name} added to cart!\`);
      }
    <\/script>
  `}function ya(e){return`
    <div class="container mx-auto px-4 py-8">
        <div id="product-detail">
            <div class="text-center py-12">
                <i class="fas fa-spinner fa-spin text-4xl text-kailasa-gold"></i>
                <p class="text-kailasa-burgundy mt-4">Loading product details...</p>
            </div>
        </div>
    </div>

    <script>
      const slug = '${e}';
      
      axios.get(\`/api/products/\${slug}\`)
        .then(response => {
          const product = response.data.product;
          document.getElementById('product-detail').innerHTML = \`
            <div class="bg-white bg-opacity-90 rounded-2xl sacred-border overflow-hidden">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                    <div>
                        <div class="h-96 bg-gradient-to-br from-kailasa-divine to-kailasa-lotus rounded-lg flex items-center justify-center mb-4 overflow-hidden relative">
                            \${product.image_url ? 
                              \`<img src="\${product.image_url}" alt="\${product.name}" class="w-full h-full object-contain" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                               <i class="fas fa-\${getProductIcon(product.product_type)} text-9xl text-kailasa-gold opacity-50 hidden absolute inset-0 flex items-center justify-center"></i>\` :
                              \`<i class="fas fa-\${getProductIcon(product.product_type)} text-9xl text-kailasa-gold opacity-50"></i>\`
                            }
                        </div>
                        <div class="flex items-center justify-between text-sm text-gray-600">
                            <span><i class="fas fa-eye mr-2"></i>\${product.view_count} views</span>
                            <span><i class="fas fa-clock mr-2"></i>SKU: \${product.sku || 'N/A'}</span>
                        </div>
                    </div>
                    
                    <div>
                        <div class="mb-4">
                            <span class="px-3 py-1 rounded-full bg-kailasa-gold text-kailasa-burgundy font-bold text-sm">
                                \${formatProductType(product.product_type)}
                            </span>
                        </div>
                        
                        <h1 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-4">\${product.name}</h1>
                        
                        <div class="flex items-center gap-4 mb-6">
                            <span class="text-4xl font-bold text-kailasa-gold">$\${product.price}</span>
                            \${product.compare_at_price ? \`
                                <span class="text-2xl text-gray-500 line-through">$\${product.compare_at_price}</span>
                                <span class="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-bold">
                                    SAVE \${Math.round((1 - product.price / product.compare_at_price) * 100)}%
                                </span>
                            \` : ''}
                        </div>
                        
                        <p class="text-lg text-gray-700 mb-6 leading-relaxed">\${product.description}</p>
                        
                        <div class="space-y-4 mb-8">
                            <div class="flex items-center">
                                <i class="fas fa-check-circle text-green-500 mr-3"></i>
                                <span>Instant access for digital products</span>
                            </div>
                            <div class="flex items-center">
                                <i class="fas fa-check-circle text-green-500 mr-3"></i>
                                <span>Blessed by spiritual masters</span>
                            </div>
                            <div class="flex items-center">
                                <i class="fas fa-check-circle text-green-500 mr-3"></i>
                                <span>Lifetime support and guidance</span>
                            </div>
                        </div>
                        
                        <div class="flex gap-4">
                            <button onclick="addToCart(\${product.id}, '\${product.name.replace(/'/g, "\\'")}', \${product.price}, '\${product.product_type}')" 
                                    class="flex-1 btn-primary px-8 py-4 rounded-full text-lg">
                                <i class="fas fa-cart-plus mr-2"></i>Add to Cart
                            </button>
                            <a href="/checkout?product=\${product.id}" 
                               class="flex-1 bg-kailasa-burgundy text-white px-8 py-4 rounded-full text-lg text-center hover:bg-kailasa-sacred transition">
                                <i class="fas fa-bolt mr-2"></i>Buy Now
                            </a>
                        </div>
                        
                        <div class="mt-8 p-4 bg-kailasa-divine rounded-lg">
                            <h3 class="heading-font font-bold text-kailasa-burgundy mb-2">
                                <i class="fas fa-info-circle mr-2"></i>Product Information
                            </h3>
                            <ul class="text-sm space-y-1">
                                <li><strong>Type:</strong> \${formatProductType(product.product_type)}</li>
                                <li><strong>Category:</strong> Category #\${product.category_id}</li>
                                \${product.product_type.startsWith('digital_') ? 
                                  '<li><strong>Delivery:</strong> Instant digital download</li>' :
                                  '<li><strong>Shipping:</strong> 5-7 business days</li>'
                                }
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="mt-8 bg-white bg-opacity-90 rounded-2xl sacred-border p-8">
                <h2 class="heading-font text-3xl font-bold text-kailasa-burgundy mb-6">
                    <i class="fas fa-book-open text-kailasa-gold mr-2"></i>
                    Description
                </h2>
                <div class="prose prose-lg max-w-none text-gray-700">
                    \${product.description}
                </div>
            </div>
          \`;
        })
        .catch(error => {
          console.error('Error loading product:', error);
          document.getElementById('product-detail').innerHTML = \`
            <div class="text-center py-12">
                <i class="fas fa-exclamation-circle text-6xl text-red-500 mb-4"></i>
                <h2 class="text-2xl font-bold text-kailasa-burgundy mb-2">Product Not Found</h2>
                <p class="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
                <a href="/products" class="btn-primary px-8 py-3 rounded-full inline-block">
                    <i class="fas fa-arrow-left mr-2"></i>Back to Products
                </a>
            </div>
          \`;
        });

      function getProductIcon(type) {
        const icons = {
          'physical': 'box',
          'book': 'book',
          'digital_pdf': 'file-pdf',
          'digital_audio': 'headphones',
          'digital_video': 'video'
        };
        return icons[type] || 'shopping-bag';
      }

      function formatProductType(type) {
        return type.replace('digital_', '').replace('_', ' ').toUpperCase();
      }

      function addToCart(id, name, price, type) {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => item.product_id === id);
        
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({
            product_id: id,
            product_name: name,
            price: price,
            quantity: 1,
            product_type: type
          });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        
        alert(\`\${name} added to cart!\`);
      }
    <\/script>
  `}function va(){return`
    <div class="container mx-auto px-4 py-8">
        <h1 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-8 text-center">
            <i class="fas fa-shopping-cart text-kailasa-gold mr-2"></i>
            Your Shopping Cart
        </h1>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2">
                <div id="cart-items" class="space-y-4">
                    <!-- Cart items loaded here -->
                </div>
                <div id="empty-cart" class="hidden text-center py-12 bg-white bg-opacity-90 rounded-lg sacred-border">
                    <i class="fas fa-shopping-cart text-6xl text-kailasa-gold mb-4"></i>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-2">Your cart is empty</h2>
                    <p class="text-gray-600 mb-6">Add some spiritual treasures to your cart!</p>
                    <a href="/products" class="btn-primary px-8 py-3 rounded-full inline-block">
                        <i class="fas fa-store mr-2"></i>Continue Shopping
                    </a>
                </div>
            </div>

            <div>
                <div class="bg-white bg-opacity-90 rounded-lg sacred-border p-6 sticky top-24">
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-6">Order Summary</h2>
                    
                    <div class="space-y-3 mb-6">
                        <div class="flex justify-between">
                            <span class="text-gray-600">Subtotal:</span>
                            <span class="font-bold" id="cart-subtotal">$0.00</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Shipping:</span>
                            <span class="font-bold" id="cart-shipping">$0.00</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Tax:</span>
                            <span class="font-bold">$0.00</span>
                        </div>
                        <div class="border-t-2 border-kailasa-gold pt-3 flex justify-between">
                            <span class="heading-font text-xl font-bold text-kailasa-burgundy">Total:</span>
                            <span class="heading-font text-2xl font-bold text-kailasa-gold" id="cart-total">$0.00</span>
                        </div>
                    </div>

                    <a href="/checkout" id="checkout-btn" class="block w-full btn-primary text-center px-6 py-4 rounded-full text-lg mb-3">
                        <i class="fas fa-lock mr-2"></i>Proceed to Checkout
                    </a>
                    <a href="/products" class="block w-full text-center text-kailasa-burgundy hover:text-kailasa-gold transition">
                        <i class="fas fa-arrow-left mr-2"></i>Continue Shopping
                    </a>
                </div>
            </div>
        </div>
    </div>

    <script>
      function loadCart() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const cartItems = document.getElementById('cart-items');
        const emptyCart = document.getElementById('empty-cart');
        const checkoutBtn = document.getElementById('checkout-btn');

        if (cart.length === 0) {
          cartItems.innerHTML = '';
          emptyCart.classList.remove('hidden');
          checkoutBtn.classList.add('opacity-50', 'pointer-events-none');
          updateCartSummary(cart);
          return;
        }

        emptyCart.classList.add('hidden');
        checkoutBtn.classList.remove('opacity-50', 'pointer-events-none');

        cartItems.innerHTML = cart.map((item, index) => \`
          <div class="bg-white bg-opacity-90 rounded-lg sacred-border p-6">
              <div class="flex items-center gap-4">
                  <div class="w-20 h-20 bg-gradient-to-br from-kailasa-divine to-kailasa-lotus rounded-lg flex items-center justify-center flex-shrink-0">
                      <i class="fas fa-\${getProductIcon(item.product_type)} text-3xl text-kailasa-gold"></i>
                  </div>
                  
                  <div class="flex-1">
                      <h3 class="heading-font text-lg font-bold text-kailasa-burgundy mb-1">\${item.product_name}</h3>
                      <p class="text-sm text-gray-600 mb-2">\${formatProductType(item.product_type)}</p>
                      <div class="flex items-center gap-4">
                          <div class="flex items-center gap-2">
                              <button onclick="updateQuantity(\${index}, -1)" class="w-8 h-8 rounded-full bg-kailasa-gold text-kailasa-burgundy font-bold hover:bg-yellow-600 transition">
                                  <i class="fas fa-minus"></i>
                              </button>
                              <span class="font-bold text-lg">\${item.quantity}</span>
                              <button onclick="updateQuantity(\${index}, 1)" class="w-8 h-8 rounded-full bg-kailasa-gold text-kailasa-burgundy font-bold hover:bg-yellow-600 transition">
                                  <i class="fas fa-plus"></i>
                              </button>
                          </div>
                          <span class="text-xl font-bold text-kailasa-gold">$\${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                  </div>
                  
                  <button onclick="removeFromCart(\${index})" class="text-red-500 hover:text-red-700 transition">
                      <i class="fas fa-trash text-2xl"></i>
                  </button>
              </div>
          </div>
        \`).join('');

        updateCartSummary(cart);
      }

      function updateCartSummary(cart) {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const hasPhysical = cart.some(item => item.product_type === 'physical' || item.product_type === 'book');
        const shipping = hasPhysical ? 5.99 : 0;
        const total = subtotal + shipping;

        document.getElementById('cart-subtotal').textContent = \`$\${subtotal.toFixed(2)}\`;
        document.getElementById('cart-shipping').textContent = \`$\${shipping.toFixed(2)}\`;
        document.getElementById('cart-total').textContent = \`$\${total.toFixed(2)}\`;
      }

      function updateQuantity(index, change) {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
          cart.splice(index, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        loadCart();
      }

      function removeFromCart(index) {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        loadCart();
      }

      function getProductIcon(type) {
        const icons = {
          'physical': 'box',
          'book': 'book',
          'digital_pdf': 'file-pdf',
          'digital_audio': 'headphones',
          'digital_video': 'video'
        };
        return icons[type] || 'shopping-bag';
      }

      function formatProductType(type) {
        return type.replace('digital_', '').replace('_', ' ').toUpperCase();
      }

      loadCart();
    <\/script>
  `}function wa(){return`
    <div class="container mx-auto px-4 py-8">
        <h1 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-8 text-center">
            <i class="fas fa-lock text-kailasa-gold mr-2"></i>
            Secure Checkout
        </h1>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2">
                <form id="checkout-form" class="space-y-6">
                    <!-- Customer Information -->
                    <div class="bg-white bg-opacity-90 rounded-lg sacred-border p-6">
                        <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-4">
                            <i class="fas fa-user mr-2"></i>Customer Information
                        </h2>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-kailasa-burgundy font-bold mb-2">Full Name *</label>
                                <input type="text" name="customer_name" required 
                                       class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy">
                            </div>
                            <div>
                                <label class="block text-kailasa-burgundy font-bold mb-2">Email *</label>
                                <input type="email" name="customer_email" required 
                                       class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy">
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-kailasa-burgundy font-bold mb-2">Phone</label>
                                <input type="tel" name="customer_phone" 
                                       class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy">
                            </div>
                        </div>
                    </div>

                    <!-- Shipping Address (only if physical products) -->
                    <div id="shipping-section" class="bg-white bg-opacity-90 rounded-lg sacred-border p-6 hidden">
                        <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-4">
                            <i class="fas fa-shipping-fast mr-2"></i>Shipping Address
                        </h2>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-kailasa-burgundy font-bold mb-2">Address *</label>
                                <textarea name="shipping_address" rows="3" 
                                          class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy"></textarea>
                            </div>
                        </div>
                    </div>

                    <!-- Payment Method -->
                    <div class="bg-white bg-opacity-90 rounded-lg sacred-border p-6">
                        <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-4">
                            <i class="fas fa-credit-card mr-2"></i>Payment Method
                        </h2>
                        <div class="space-y-3">
                            <div class="flex items-center p-4 border-2 border-kailasa-gold rounded-lg bg-kailasa-divine">
                                <input type="hidden" name="payment_method" value="paywb">
                                <i class="fas fa-credit-card text-2xl text-kailasa-gold mr-3"></i>
                                <div class="flex-1">
                                    <div class="font-bold text-lg">Secure Payment Gateway</div>
                                    <div class="text-sm text-gray-600">Secure payment gateway - Credit/Debit Cards, Mobile Money & More</div>
                                </div>
                            </div>
                            <div class="text-center text-sm text-gray-600 mt-3">
                                <i class="fas fa-shield-alt text-green-500 mr-2"></i>
                                All transactions are secured with 256-bit encryption
                            </div>
                        </div>
                    </div>

                    <button type="submit" class="w-full btn-primary px-8 py-4 rounded-full text-lg">
                        <i class="fas fa-lock mr-2"></i>Place Order & Pay
                    </button>
                </form>
            </div>

            <!-- Order Summary -->
            <div>
                <div class="bg-white bg-opacity-90 rounded-lg sacred-border p-6 sticky top-24">
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-4">Order Summary</h2>
                    
                    <div id="checkout-items" class="space-y-3 mb-6 max-h-64 overflow-y-auto">
                        <!-- Items loaded here -->
                    </div>

                    <div class="space-y-3 mb-6 border-t-2 border-kailasa-gold pt-4">
                        <div class="flex justify-between">
                            <span class="text-gray-600">Subtotal:</span>
                            <span class="font-bold" id="checkout-subtotal">$0.00</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Shipping:</span>
                            <span class="font-bold" id="checkout-shipping">$0.00</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Tax:</span>
                            <span class="font-bold">$0.00</span>
                        </div>
                        <div class="border-t-2 border-kailasa-gold pt-3 flex justify-between">
                            <span class="heading-font text-xl font-bold text-kailasa-burgundy">Total:</span>
                            <span class="heading-font text-2xl font-bold text-kailasa-gold" id="checkout-total">$0.00</span>
                        </div>
                    </div>

                    <div class="text-sm text-gray-600 space-y-2">
                        <div class="flex items-start">
                            <i class="fas fa-shield-alt text-green-500 mr-2 mt-1"></i>
                            <span>Secure SSL encrypted payment</span>
                        </div>
                        <div class="flex items-start">
                            <i class="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                            <span>Digital products delivered instantly</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
      async function loadCheckoutSummary() {
        // Check if this is a "Buy Now" direct purchase
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('product');
        
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        
        // If Buy Now, fetch product and create cart
        if (productId && cart.length === 0) {
          try {
            const response = await axios.get('/api/products');
            const product = response.data.products.find(p => p.id == productId);
            
            if (product) {
              cart = [{
                id: product.id,
                product_name: product.name,
                price: product.price,
                quantity: 1,
                product_type: product.product_type,
                product_id: product.id
              }];
              // Don't save to localStorage for Buy Now (temporary cart)
            } else {
              window.location.href = '/products';
              return;
            }
          } catch (error) {
            console.error('Error loading product:', error);
            window.location.href = '/products';
            return;
          }
        }
        
        if (cart.length === 0) {
          window.location.href = '/products';
          return;
        }

        const checkoutItems = document.getElementById('checkout-items');
        checkoutItems.innerHTML = cart.map(item => \`
          <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-\${getProductIcon(item.product_type)} text-kailasa-gold"></i>
              <div class="flex-1">
                  <div class="font-bold text-kailasa-burgundy">\${item.product_name}</div>
                  <div class="text-gray-600">Qty: \${item.quantity}</div>
              </div>
              <span class="font-bold">$\${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        \`).join('');

        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const hasPhysical = cart.some(item => item.product_type === 'physical' || item.product_type === 'book');
        const shipping = hasPhysical ? 5.99 : 0;
        const total = subtotal + shipping;

        document.getElementById('checkout-subtotal').textContent = \`$\${subtotal.toFixed(2)}\`;
        document.getElementById('checkout-shipping').textContent = \`$\${shipping.toFixed(2)}\`;
        document.getElementById('checkout-total').textContent = \`$\${total.toFixed(2)}\`;

        // Store cart for form submission
        window.checkoutCart = cart;

        // Show/hide shipping section
        if (hasPhysical) {
          document.getElementById('shipping-section').classList.remove('hidden');
          document.querySelector('[name="shipping_address"]').required = true;
        }
      }

      document.getElementById('checkout-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = e.target.querySelector('[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Processing...';
        
        const formData = new FormData(e.target);
        const cart = window.checkoutCart || JSON.parse(localStorage.getItem('cart') || '[]');
        
        const orderData = {
          customer_name: formData.get('customer_name'),
          customer_email: formData.get('customer_email'),
          customer_phone: formData.get('customer_phone'),
          shipping_address: formData.get('shipping_address'),
          billing_address: formData.get('shipping_address'),
          payment_method: formData.get('payment_method'),
          items: cart
        };

        try {
          // Step 1: Create order
          const orderResponse = await axios.post('/api/orders', orderData);
          
          if (orderResponse.data.success) {
            const orderId = orderResponse.data.order.id;
            const orderNumber = orderResponse.data.order.order_number;
            
            // Step 2: Get PayWB payment data from backend
            const paymentResponse = await axios.post('/api/paywb/initiate', {
              orderId: orderId
            });
            
            if (paymentResponse.data.success) {
              // Clear cart before redirect
              localStorage.removeItem('cart');
              window.dispatchEvent(new Event('cartUpdated'));
              
              // DEBUG: Log the response
              console.log('=== PAYWB PAYMENT RESPONSE ===');
              console.log('Full response:', paymentResponse.data);
              console.log('paywbEndpoint:', paymentResponse.data.paywbEndpoint);
              console.log('paymentData:', paymentResponse.data.paymentData);
              
              // Create a form and submit directly to PayWB
              // This avoids server-side timeout issues
              const form = document.createElement('form');
              form.method = 'POST';
              form.action = paymentResponse.data.paywbEndpoint;
              
              console.log('Form action set to:', form.action);
              
              // Add all PayWB fields as hidden inputs
              Object.entries(paymentResponse.data.paymentData).forEach(([key, value]) => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = key;
                input.value = String(value);
                form.appendChild(input);
              });
              
              console.log('Form ready with', form.children.length, 'inputs');
              console.log('Submitting to PayWB...');
              
              // Submit form
              document.body.appendChild(form);
              form.submit();
            } else {
              throw new Error(paymentResponse.data.error || 'Failed to initiate payment');
            }
          } else {
            throw new Error(orderResponse.data.error || 'Failed to create order');
          }
        } catch (error) {
          console.error('Error placing order:', error);
          alert('Error: ' + (error.response?.data?.error || error.message || 'Failed to process order'));
          
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fas fa-lock mr-2"></i>Place Order & Pay';
        }
      });

      function getProductIcon(type) {
        const icons = {
          'physical': 'box',
          'book': 'book',
          'digital_pdf': 'file-pdf',
          'digital_audio': 'headphones',
          'digital_video': 'video'
        };
        return icons[type] || 'shopping-bag';
      }

      loadCheckoutSummary();
    <\/script>
  `}function ka(e,t){const a=new Date(e.created_at).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});return`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Invoice ${e.order_number} - Jeevanmukthi</title>
      <script src="https://cdn.tailwindcss.com"><\/script>
      <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
      <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"><\/script>
      <style>
        @media print {
          .no-print { display: none !important; }
        }
        .brand-color-burgundy { color: #8B2635; }
      </style>
    </head>
    <body class="bg-gray-50 p-4">
    
    <div id="invoice-content" class="bg-white p-8 max-w-4xl mx-auto" style="font-family: Arial, sans-serif;">
      <!-- Header -->
      <div class="flex justify-between items-start mb-8 pb-6 border-b-2 border-gray-300">
        <div>
          <h1 class="text-3xl font-bold text-kailasa-burgundy mb-2">Jeevanmukthi</h1>
          <p class="text-sm text-gray-600">Liberation Through Living</p>
          <p class="text-sm text-gray-600 mt-2">
            support@jeevanmukthi.com<br/>
            +1 713 832 1213
          </p>
        </div>
        <div class="text-right">
          <h2 class="text-2xl font-bold text-gray-800 mb-2">INVOICE</h2>
          <p class="text-sm text-gray-600">Invoice #: <strong>${e.order_number}</strong></p>
          <p class="text-sm text-gray-600">Date: ${a}</p>
          ${e.payment_id?`<p class="text-sm text-gray-600">Transaction ID: ${e.payment_id}</p>`:""}
        </div>
      </div>

      <!-- Customer Information -->
      <div class="mb-8">
        <h3 class="text-lg font-bold text-gray-800 mb-3">Bill To:</h3>
        <div class="text-sm text-gray-700">
          <p class="font-semibold">${e.customer_name}</p>
          <p>${e.customer_email}</p>
          ${e.customer_phone?`<p>${e.customer_phone}</p>`:""}
          ${e.billing_address?`<p class="mt-2">${e.billing_address}</p>`:""}
        </div>
      </div>

      <!-- Items Table -->
      <table class="w-full mb-8" style="border-collapse: collapse;">
        <thead>
          <tr class="bg-gray-100 border-b-2 border-gray-300">
            <th class="text-left p-3 font-semibold text-gray-800">Item</th>
            <th class="text-left p-3 font-semibold text-gray-800">Type</th>
            <th class="text-center p-3 font-semibold text-gray-800">Qty</th>
            <th class="text-right p-3 font-semibold text-gray-800">Unit Price</th>
            <th class="text-right p-3 font-semibold text-gray-800">Total</th>
          </tr>
        </thead>
        <tbody>
          ${t.map(s=>`
            <tr class="border-b border-gray-200">
              <td class="p-3 text-sm">${s.product_name}</td>
              <td class="p-3 text-sm text-gray-600">${s.product_type.replace("_"," ")}</td>
              <td class="p-3 text-sm text-center">${s.quantity}</td>
              <td class="p-3 text-sm text-right">$${s.unit_price.toFixed(2)}</td>
              <td class="p-3 text-sm text-right font-semibold">$${(s.unit_price*s.quantity).toFixed(2)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <!-- Totals -->
      <div class="flex justify-end mb-8">
        <div class="w-64">
          <div class="flex justify-between py-2 text-sm border-b border-gray-200">
            <span class="text-gray-600">Subtotal:</span>
            <span class="font-semibold">$${e.subtotal.toFixed(2)}</span>
          </div>
          ${e.tax>0?`
            <div class="flex justify-between py-2 text-sm border-b border-gray-200">
              <span class="text-gray-600">Tax:</span>
              <span class="font-semibold">$${e.tax.toFixed(2)}</span>
            </div>
          `:""}
          ${e.shipping_cost>0?`
            <div class="flex justify-between py-2 text-sm border-b border-gray-200">
              <span class="text-gray-600">Shipping:</span>
              <span class="font-semibold">$${e.shipping_cost.toFixed(2)}</span>
            </div>
          `:""}
          <div class="flex justify-between py-3 text-lg font-bold border-t-2 border-gray-800">
            <span>Total Paid:</span>
            <span class="text-green-600">$${e.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <!-- Payment Info -->
      <div class="bg-gray-50 p-4 rounded mb-8">
        <h3 class="text-sm font-bold text-gray-800 mb-2">Payment Information</h3>
        <div class="text-sm text-gray-700 space-y-1">
          <p><strong>Payment Method:</strong> ${e.payment_method==="paywb"?"Credit/Debit Card (PayWB)":e.payment_method}</p>
          <p><strong>Payment Status:</strong> <span class="text-green-600 font-semibold">${e.payment_status.toUpperCase()}</span></p>
          ${e.payment_id?`<p><strong>Transaction ID:</strong> ${e.payment_id}</p>`:""}
        </div>
      </div>

      <!-- Footer -->
      <div class="text-center text-sm text-gray-600 pt-6 border-t border-gray-300">
        <p class="mb-2">Thank you for your purchase from Jeevanmukthi!</p>
        <p>For questions or support, contact us at support@jeevanmukthi.com or +1 713 832 1213</p>
        <p class="mt-4 text-xs">This is a computer-generated invoice and does not require a signature.</p>
      </div>
    </div>
    
    <!-- Action Buttons (no-print) -->
    <div class="text-center mt-8 space-x-4 no-print">
      <button onclick="downloadPDF()" class="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 font-semibold shadow-lg">
        <i class="fas fa-download mr-2"></i>Download PDF Invoice
      </button>
      <button onclick="window.print()" class="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-semibold shadow-lg">
        <i class="fas fa-print mr-2"></i>Print Invoice
      </button>
      <a href="/products" class="inline-block bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 font-semibold shadow-lg">
        <i class="fas fa-shopping-bag mr-2"></i>Continue Shopping
      </a>
    </div>
    
    <script>
      function downloadPDF() {
        const element = document.getElementById('invoice-content');
        const opt = {
          margin: 0.5,
          filename: 'Invoice_${e.order_number}.pdf',
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        // Show loading
        const btn = event.target.closest('button');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Generating PDF...';
        btn.disabled = true;
        
        html2pdf().set(opt).from(element).save().then(() => {
          btn.innerHTML = originalHTML;
          btn.disabled = false;
        });
      }
    <\/script>
    </body>
    </html>
  `}function _a(e){return`
    <div class="container mx-auto px-4 py-16">
        <div class="max-w-2xl mx-auto text-center">
            <div id="payment-status" class="space-y-6">
                <!-- Loading state -->
                <div id="loading-state">
                    <i class="fas fa-spinner fa-spin text-6xl text-kailasa-gold mb-6"></i>
                    <h1 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-4">
                        Processing Your Payment...
                    </h1>
                    <p class="text-lg text-gray-700 mb-8">
                        Please wait while we confirm your payment.
                    </p>
                </div>

                <!-- Success state -->
                <div id="success-state" class="hidden">
                    <i class="fas fa-check-circle text-6xl text-green-500 mb-6"></i>
                    <h1 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-4">
                        Payment Confirmed! 🙏
                    </h1>
                    <p class="text-lg text-gray-700 mb-4">
                        Thank you for your purchase from Jeevanmukthi.
                    </p>
                    
                    <!-- Order Details -->
                    <div class="bg-white border-2 border-kailasa-gold rounded-lg p-6 mb-6 text-left">
                        <h3 class="font-bold text-xl text-kailasa-burgundy mb-4">Order Summary</h3>
                        <div class="space-y-3">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Order Number:</span>
                                <span id="order-number-display" class="font-bold text-kailasa-burgundy"></span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Amount Paid:</span>
                                <span id="amount-display" class="font-bold text-green-600"></span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Transaction ID:</span>
                                <span id="transaction-display" class="font-mono text-sm"></span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Payment Method:</span>
                                <span class="font-semibold">Credit/Debit Card</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Products Purchased -->
                    <div class="bg-kailasa-divine rounded-lg p-6 mb-6 text-left" id="items-container">
                        <h3 class="font-bold text-lg text-kailasa-burgundy mb-3">Items Purchased</h3>
                        <div id="items-list" class="space-y-2"></div>
                    </div>
                    
                    <!-- Important Information -->
                    <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 text-left">
                        <div class="flex items-start">
                            <i class="fas fa-info-circle text-blue-500 mt-1 mr-3"></i>
                            <div class="space-y-2 text-sm">
                                <p class="font-semibold text-blue-900">
                                    <i class="fas fa-envelope mr-2"></i>Payment receipt has been sent to your email
                                </p>
                                <p class="text-blue-800">
                                    <i class="fas fa-download mr-2"></i>Digital products are now available for download
                                </p>
                                <p class="text-blue-800">
                                    <i class="fas fa-headset mr-2"></i>For support: support@jeevanmukthi.com or +1 713 832 1213
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="mt-8 space-x-4">
                        <a href="#" id="invoice-link-btn" class="bg-kailasa-burgundy text-white px-8 py-3 rounded-full inline-block hover:bg-kailasa-sacred">
                            <i class="fas fa-file-pdf mr-2"></i>Download Invoice PDF
                        </a>
                        <a href="/products" class="btn-primary px-8 py-3 rounded-full inline-block">
                            <i class="fas fa-shopping-bag mr-2"></i>Continue Shopping
                        </a>
                    </div>
                </div>

                <!-- Failed state -->
                <div id="failed-state" class="hidden">
                    <i class="fas fa-exclamation-circle text-6xl text-red-500 mb-6"></i>
                    <h1 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-4">
                        Payment Not Completed
                    </h1>
                    <p class="text-lg text-gray-700 mb-8">
                        Your payment was not completed. Please try again or contact support if you need assistance.
                    </p>
                    <div class="mt-8 space-x-4">
                        <a href="/checkout" class="btn-primary px-8 py-3 rounded-full inline-block">
                            <i class="fas fa-redo mr-2"></i>Try Again
                        </a>
                        <a href="/products" class="bg-white text-kailasa-burgundy px-8 py-3 rounded-full inline-block border-2 border-kailasa-gold">
                            <i class="fas fa-arrow-left mr-2"></i>Back to Products
                        </a>
                    </div>
                </div>

                <!-- Pending state -->
                <div id="pending-state" class="hidden">
                    <i class="fas fa-clock text-6xl text-yellow-500 mb-6"></i>
                    <h1 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-4">
                        Payment Pending
                    </h1>
                    <p class="text-lg text-gray-700 mb-8">
                        Your payment is being processed. We'll notify you once it's confirmed.
                    </p>
                    <div class="bg-kailasa-divine rounded-lg p-6 mb-8">
                        <p class="text-sm text-gray-600 mb-2">Order Number:</p>
                        <p id="order-number-pending-display" class="text-2xl font-bold text-kailasa-burgundy"></p>
                    </div>
                    <div class="mt-8">
                        <a href="/products" class="btn-primary px-8 py-3 rounded-full inline-block">
                            <i class="fas fa-shopping-bag mr-2"></i>Continue Shopping
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
      const orderId = '${e}';
      const urlParams = new URLSearchParams(window.location.search);
      const status = urlParams.get('status');
      const transID = urlParams.get('transID');
      const orderStatus = urlParams.get('order_status'); // PayWB parameter
      const reference = urlParams.get('reference'); // PayWB parameter
      
      async function checkPaymentStatus() {
        try {
          // If PayWB sent status parameters, update order first
          if (transID && orderStatus) {
            console.log('PayWB callback detected:', { transID, orderStatus, reference });
            
            // Map PayWB status: 0=pending, 1=completed, 2=failed, 9=completed(test)
            let paymentStatus = 'pending';
            if (orderStatus === '1' || orderStatus === '9') {
              paymentStatus = 'completed';
            } else if (orderStatus === '2') {
              paymentStatus = 'failed';
            }
            
            // Update order via API
            try {
              await axios.post(\`/api/orders/\${orderId}/payment\`, {
                payment_id: transID,
                payment_status: paymentStatus,
                payment_details: JSON.stringify({ 
                  transID, 
                  order_status: orderStatus,
                  source: 'return_url'
                })
              });
              console.log('Order updated with PayWB status');
            } catch (updateError) {
              console.error('Error updating order:', updateError);
            }
          }
          
          // Get order details
          const orderResponse = await axios.get(\`/api/orders/\${orderId}\`);
          
          if (orderResponse.data.success) {
            const order = orderResponse.data.order;
            const items = orderResponse.data.items || [];
            const orderNumber = order.order_number;
            const paymentStatus = order.payment_status;
            
            // Hide loading
            document.getElementById('loading-state').classList.add('hidden');
            
            // Show appropriate state based on actual payment status
            if (paymentStatus === 'completed' || orderStatus === '1' || orderStatus === '9') {
              document.getElementById('success-state').classList.remove('hidden');
              document.getElementById('order-number-display').textContent = orderNumber;
              document.getElementById('amount-display').textContent = '$' + order.total;
              document.getElementById('transaction-display').textContent = transID || order.payment_id || 'N/A';
              
              // Set secure invoice link with token
              const invoiceBtn = document.getElementById('invoice-link-btn');
              if (order.invoice_token) {
                invoiceBtn.href = \`/invoice/\${orderId}?token=\${order.invoice_token}\`;
                invoiceBtn.onclick = null; // Remove old onclick
              }
              
              // Display items
              if (items.length > 0) {
                const itemsList = document.getElementById('items-list');
                itemsList.innerHTML = items.map(item => \`
                  <div class="flex justify-between">
                    <span>\${item.quantity}x \${item.product_name}</span>
                    <span class="font-semibold">$\${(item.unit_price * item.quantity).toFixed(2)}</span>
                  </div>
                \`).join('');
              }
            } else if (paymentStatus === 'failed' || orderStatus === '2') {
              document.getElementById('failed-state').classList.remove('hidden');
            } else {
              // Pending
              document.getElementById('pending-state').classList.remove('hidden');
              document.getElementById('order-number-pending-display').textContent = orderNumber;
            }
          }
        } catch (error) {
          console.error('Error checking payment status:', error);
          document.getElementById('loading-state').classList.add('hidden');
          document.getElementById('pending-state').classList.remove('hidden');
        }
      }
      
      // Check status immediately
      checkPaymentStatus();
    <\/script>
  `}function Ea(){return`
    <div class="mandala-bg py-16">
        <div class="container mx-auto px-4">
            <!-- Hero Section -->
            <div class="text-center mb-16">
                <i class="fas fa-om text-8xl text-kailasa-gold mb-6"></i>
                <h1 class="heading-font text-5xl md:text-6xl font-bold text-kailasa-burgundy mb-6">
                    About Jeevanmukthi
                </h1>
                <p class="text-2xl text-kailasa-sacred italic mb-4">
                    The Divine Wish-Fulfilling Tree
                </p>
            </div>

            <!-- Main Content -->
            <div class="max-w-4xl mx-auto space-y-8">
                <div class="bg-white bg-opacity-90 rounded-2xl sacred-border p-8">
                    <h2 class="heading-font text-3xl font-bold text-kailasa-burgundy mb-4">
                        <i class="fas fa-tree text-kailasa-gold mr-2"></i>
                        What is Kalpataru?
                    </h2>
                    <p class="text-lg text-gray-700 leading-relaxed mb-4">
                        Kalpataru, meaning "wish-fulfilling tree" in Sanskrit, is one of the most sacred concepts in Hindu mythology. It is said to be a divine tree capable of providing whatever is desired - whether material wealth, spiritual knowledge, or divine fulfillment.
                    </p>
                    <p class="text-lg text-gray-700 leading-relaxed">
                        Through the grace of <strong>SPH Nithyananda Paramashivam</strong>, this ancient science has been revived and made accessible to sincere seekers worldwide. The Kalpataru phenomenon is not mere mythology - it is a living reality experienced by thousands who have received His divine blessings.
                    </p>
                </div>

                <div class="bg-white bg-opacity-90 rounded-2xl sacred-border p-8">
                    <h2 class="heading-font text-3xl font-bold text-kailasa-burgundy mb-4">
                        <i class="fas fa-dharmachakra text-kailasa-gold mr-2"></i>
                        About SPH Nithyananda Paramashivam
                    </h2>
                    <p class="text-lg text-gray-700 leading-relaxed mb-4">
                        His Divine Holiness Bhagavan Sri Nithyananda Paramashivam is the reviver of <strong>KAILASA</strong> - the ancient enlightened Hindu civilizational nation. As the Supreme Pontiff of Hinduism (Jagadguru Mahasannidhanam), SPH represents the living embodiment of the Hindu spiritual tradition.
                    </p>
                    <p class="text-lg text-gray-700 leading-relaxed mb-4">
                        SPH has initiated the revival of numerous ancient sciences including:
                    </p>
                    <ul class="list-disc list-inside text-lg text-gray-700 space-y-2 ml-4">
                        <li>The Science of Kalpataru - Manifesting Reality</li>
                        <li>Third Eye Awakening and Intuitive Powers</li>
                        <li>Kundalini Awakening and Energy Sciences</li>
                        <li>Ancient Yoga and Meditation Techniques</li>
                        <li>Ayurveda and Traditional Healing</li>
                    </ul>
                </div>

                <div class="bg-white bg-opacity-90 rounded-2xl sacred-border p-8">
                    <h2 class="heading-font text-3xl font-bold text-kailasa-burgundy mb-4">
                        <i class="fas fa-globe text-kailasa-gold mr-2"></i>
                        About KAILASA Nation
                    </h2>
                    <p class="text-lg text-gray-700 leading-relaxed mb-4">
                        <strong>KAILASA</strong> is the revival of the ancient enlightened Hindu civilizational nation, created to preserve and protect the Hindu way of life. Unlike any other sovereign nation, KAILASA represents:
                    </p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div class="p-4 bg-kailasa-divine rounded-lg">
                            <h3 class="heading-font font-bold text-kailasa-burgundy mb-2">
                                <i class="fas fa-hands-helping mr-2"></i>Humanitarian Services
                            </h3>
                            <p class="text-gray-700">Serving displaced Hindus worldwide and preserving their religious freedom</p>
                        </div>
                        <div class="p-4 bg-kailasa-divine rounded-lg">
                            <h3 class="heading-font font-bold text-kailasa-burgundy mb-2">
                                <i class="fas fa-book-open mr-2"></i>Knowledge Revival
                            </h3>
                            <p class="text-gray-700">Reviving ancient Hindu sciences, arts, and spiritual practices</p>
                        </div>
                        <div class="p-4 bg-kailasa-divine rounded-lg">
                            <h3 class="heading-font font-bold text-kailasa-burgundy mb-2">
                                <i class="fas fa-university mr-2"></i>Education
                            </h3>
                            <p class="text-gray-700">Temple-based universities offering authentic Hindu education</p>
                        </div>
                        <div class="p-4 bg-kailasa-divine rounded-lg">
                            <h3 class="heading-font font-bold text-kailasa-burgundy mb-2">
                                <i class="fas fa-balance-scale mr-2"></i>Justice & Rights
                            </h3>
                            <p class="text-gray-700">Protecting Hindu rights and addressing historical injustices</p>
                        </div>
                    </div>
                </div>

                <div class="bg-white bg-opacity-90 rounded-2xl sacred-border p-8">
                    <h2 class="heading-font text-3xl font-bold text-kailasa-burgundy mb-4">
                        <i class="fas fa-heart text-kailasa-gold mr-2"></i>
                        Our Mission
                    </h2>
                    <p class="text-lg text-gray-700 leading-relaxed mb-4">
                        Jeevanmukthi exists to fulfill the divine mandate: <strong>"Fulfilling Everyone's Desires and Riches"</strong>. Our mission is multifaceted:
                    </p>
                    <div class="space-y-4">
                        <div class="flex items-start gap-4">
                            <div class="w-12 h-12 rounded-full bg-kailasa-gold flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-star text-2xl text-kailasa-burgundy"></i>
                            </div>
                            <div>
                                <h3 class="heading-font text-xl font-bold text-kailasa-burgundy mb-2">Spiritual Empowerment</h3>
                                <p class="text-gray-700">Provide access to sacred knowledge, teachings, and blessed products that accelerate spiritual growth</p>
                            </div>
                        </div>
                        <div class="flex items-start gap-4">
                            <div class="w-12 h-12 rounded-full bg-kailasa-gold flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-gift text-2xl text-kailasa-burgundy"></i>
                            </div>
                            <div>
                                <h3 class="heading-font text-xl font-bold text-kailasa-burgundy mb-2">Material Abundance</h3>
                                <p class="text-gray-700">Help seekers manifest material prosperity while remaining spiritually rooted</p>
                            </div>
                        </div>
                        <div class="flex items-start gap-4">
                            <div class="w-12 h-12 rounded-full bg-kailasa-gold flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-seedling text-2xl text-kailasa-burgundy"></i>
                            </div>
                            <div>
                                <h3 class="heading-font text-xl font-bold text-kailasa-burgundy mb-2">Continuous Growth</h3>
                                <p class="text-gray-700">Support ongoing spiritual practice with books, courses, and sacred items</p>
                            </div>
                        </div>
                        <div class="flex items-start gap-4">
                            <div class="w-12 h-12 rounded-full bg-kailasa-gold flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-users text-2xl text-kailasa-burgundy"></i>
                            </div>
                            <div>
                                <h3 class="heading-font text-xl font-bold text-kailasa-burgundy mb-2">Community Building</h3>
                                <p class="text-gray-700">Create a global community of conscious individuals living enlightened lifestyles</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Divine Image Feature Section -->
                <div class="bg-gradient-to-br from-kailasa-gold to-kailasa-saffron rounded-2xl overflow-hidden shadow-2xl">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-0">
                        <div class="flex items-center justify-center p-8 bg-white">
                            <div class="text-center">
                                <h2 class="heading-font text-3xl font-bold text-kailasa-burgundy mb-4">
                                    <i class="fas fa-prayer-hands text-kailasa-gold mr-2"></i>
                                    Living Enlightenment
                                </h2>
                                <p class="text-lg text-gray-700 mb-4 leading-relaxed">
                                    Experience the divine presence of SPH Nithyananda Paramashivam, whose very existence radiates the energy of Paramashiva - the ultimate cosmic consciousness.
                                </p>
                                <p class="text-md text-kailasa-sacred italic">
                                    "In His presence, impossibilities become possibilities, and desires manifest into reality."
                                </p>
                            </div>
                        </div>
                        <div class="relative h-96 md:h-auto">
                            <img src="/images/sph-about.jpg" alt="SPH Nithyananda Paramashivam - Divine Presence" class="absolute inset-0 w-full h-full object-cover">
                            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                                <p class="text-white text-center font-bold text-xl">His Divine Holiness SPH Nithyananda Paramashivam</p>
                                <p class="text-white/90 text-center text-sm">Supreme Pontiff of Hinduism</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-gradient-to-r from-kailasa-burgundy to-kailasa-sacred text-white rounded-2xl p-8 text-center">
                    <h2 class="heading-font text-3xl font-bold mb-4">
                        <i class="fas fa-hands-praying mr-2"></i>
                        Join Our Divine Mission
                    </h2>
                    <p class="text-lg mb-6">
                        Every product you purchase supports the revival of ancient Hindu wisdom and the work of KAILASA in serving humanity.
                    </p>
                    <div class="flex flex-wrap justify-center gap-4">
                        <a href="/products" class="btn-primary px-8 py-3 rounded-full">
                            <i class="fas fa-store mr-2"></i>Explore Products
                        </a>
                        <a href="https://kailaasa.org" target="_blank" class="bg-white text-kailasa-burgundy px-8 py-3 rounded-full hover:bg-kailasa-cream transition">
                            <i class="fas fa-external-link-alt mr-2"></i>Visit KAILASA.org
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `}function Sa(){return`
    <div class="min-h-screen flex items-center justify-center py-12 px-4">
        <div class="max-w-md w-full">
            <div class="bg-white bg-opacity-95 rounded-2xl sacred-border p-8">
                <div class="text-center mb-8">
                    <i class="fas fa-user-shield text-6xl text-kailasa-gold mb-4"></i>
                    <h1 class="heading-font text-3xl font-bold text-kailasa-burgundy mb-2">
                        Admin Login
                    </h1>
                    <p class="text-gray-600">Enter password to access admin dashboard</p>
                </div>

                <form id="admin-login-form" class="space-y-6">
                    <div>
                        <label class="block text-kailasa-burgundy font-bold mb-2">
                            <i class="fas fa-envelope mr-2"></i>Admin Email
                        </label>
                        <input 
                            type="email" 
                            id="admin-email" 
                            required 
                            placeholder="Enter your admin email"
                            class="w-full px-4 py-3 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy text-lg"
                        >
                    </div>
                    
                    <div>
                        <label class="block text-kailasa-burgundy font-bold mb-2">
                            <i class="fas fa-lock mr-2"></i>Admin Password
                        </label>
                        <input 
                            type="password" 
                            id="admin-password" 
                            required 
                            placeholder="Enter admin password"
                            class="w-full px-4 py-3 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy text-lg"
                        >
                    </div>

                    <div id="login-error" class="hidden bg-red-100 border-2 border-red-500 text-red-700 px-4 py-3 rounded-lg">
                        <i class="fas fa-exclamation-circle mr-2"></i>
                        <span id="error-message">Invalid credentials</span>
                    </div>

                    <button type="submit" class="w-full btn-primary px-6 py-4 rounded-full text-lg">
                        <i class="fas fa-sign-in-alt mr-2"></i>Login to Dashboard
                    </button>

                    <div class="text-center">
                        <a href="/" class="text-kailasa-burgundy hover:text-kailasa-gold transition">
                            <i class="fas fa-arrow-left mr-2"></i>Back to Home
                        </a>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <script>
      document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('admin-email').value;
        const password = document.getElementById('admin-password').value;
        const errorDiv = document.getElementById('login-error');
        
        try {
          const response = await axios.post('/api/admin/login', { email, password });
          
          if (response.data.success) {
            // Set cookie with the correct password from server
            document.cookie = 'admin_auth=' + response.data.password + '; path=/; max-age=86400'; // 24 hours
            // Redirect to admin dashboard
            window.location.href = '/admin';
          }
        } catch (error) {
          errorDiv.classList.remove('hidden');
          document.getElementById('error-message').textContent = 
            error.response?.data?.error || 'Invalid password';
        }
      });
    <\/script>
  `}function Pa(){return`
    <div class="container mx-auto px-4 py-8">
        <div class="mb-8">
            <h1 class="heading-font text-4xl font-bold text-kailasa-burgundy mb-2">
                <i class="fas fa-user-shield text-kailasa-gold mr-2"></i>
                Admin Dashboard
            </h1>
            <p class="text-gray-600">Manage products, orders, and store settings</p>
        </div>

        <!-- Quick Stats -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div class="bg-white bg-opacity-90 rounded-lg sacred-border p-6">
                <div class="flex items-center justify-between mb-2">
                    <i class="fas fa-shopping-cart text-3xl text-kailasa-gold"></i>
                    <span class="text-2xl font-bold text-kailasa-burgundy" id="total-orders">0</span>
                </div>
                <h3 class="text-gray-600">Total Orders</h3>
            </div>
            <div class="bg-white bg-opacity-90 rounded-lg sacred-border p-6">
                <div class="flex items-center justify-between mb-2">
                    <i class="fas fa-box text-3xl text-kailasa-gold"></i>
                    <span class="text-2xl font-bold text-kailasa-burgundy" id="total-products">0</span>
                </div>
                <h3 class="text-gray-600">Total Products</h3>
            </div>
            <div class="bg-white bg-opacity-90 rounded-lg sacred-border p-6">
                <div class="flex items-center justify-between mb-2">
                    <i class="fas fa-dollar-sign text-3xl text-kailasa-gold"></i>
                    <span class="text-2xl font-bold text-kailasa-burgundy" id="total-revenue">$0</span>
                </div>
                <h3 class="text-gray-600">Total Revenue</h3>
            </div>
            <div class="bg-white bg-opacity-90 rounded-lg sacred-border p-6 cursor-pointer hover:shadow-lg transition-shadow" onclick="viewCustomers()">
                <div class="flex items-center justify-between mb-2">
                    <i class="fas fa-users text-3xl text-kailasa-gold"></i>
                    <span class="text-2xl font-bold text-kailasa-burgundy" id="total-customers">0</span>
                </div>
                <h3 class="text-gray-600">Customers</h3>
            </div>
        </div>

        <!-- Tabs -->
        <div class="bg-white bg-opacity-90 rounded-lg sacred-border overflow-hidden">
            <div class="flex border-b-2 border-kailasa-gold">
                <button class="tab-btn active px-6 py-4 font-bold" data-tab="orders">
                    <i class="fas fa-shopping-cart mr-2"></i>Orders
                </button>
                <button class="tab-btn px-6 py-4 font-bold" data-tab="products">
                    <i class="fas fa-box mr-2"></i>Products
                </button>
                <button class="tab-btn px-6 py-4 font-bold" data-tab="analytics">
                    <i class="fas fa-chart-pie mr-2"></i>Analytics
                </button>
                <button class="tab-btn px-6 py-4 font-bold" data-tab="contact">
                    <i class="fas fa-envelope mr-2"></i>Contact
                </button>
                <button class="tab-btn px-6 py-4 font-bold" data-tab="add-product">
                    <i class="fas fa-plus mr-2"></i>Add Product
                </button>
            </div>

            <!-- Orders Tab -->
            <div id="tab-orders" class="tab-content p-6">
                <div class="flex justify-between items-center mb-4">
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy">Recent Orders</h2>
                    <div class="flex gap-2">
                        <input type="text" id="orders-search" placeholder="🔍 Search orders..." class="px-4 py-2 border-2 border-kailasa-gold rounded-lg">
                        <div class="relative">
                            <button onclick="document.getElementById('export-menu').classList.toggle('hidden')" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-semibold">
                                <i class="fas fa-download mr-2"></i>Export Orders ▼
                            </button>
                            <div id="export-menu" class="hidden absolute right-0 mt-2 bg-white border-2 border-kailasa-gold rounded-lg shadow-lg z-10">
                                <button onclick="exportOrders('current'); document.getElementById('export-menu').classList.add('hidden')" class="block w-full text-left px-4 py-3 hover:bg-gray-100">
                                    <i class="fas fa-file-export mr-2"></i>Export Current Page (50)
                                </button>
                                <button onclick="exportOrders('all'); document.getElementById('export-menu').classList.add('hidden')" class="block w-full text-left px-4 py-3 hover:bg-gray-100 border-t">
                                    <i class="fas fa-database mr-2"></i>Export All Orders
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="orders-list" class="space-y-4">
                    <div class="text-center py-8 text-gray-500">
                        <i class="fas fa-spinner fa-spin text-4xl mb-2"></i>
                        <p>Loading orders...</p>
                    </div>
                </div>
            </div>

            <!-- Products Tab -->
            <div id="tab-products" class="tab-content p-6 hidden">
                <div class="flex justify-between items-center mb-4">
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy">Manage Products</h2>
                    <input type="text" id="products-search" placeholder="🔍 Search products..." class="px-4 py-2 border-2 border-kailasa-gold rounded-lg">
                </div>
                <div id="products-list" class="space-y-4">
                    <div class="text-center py-8 text-gray-500">
                        <i class="fas fa-spinner fa-spin text-4xl mb-2"></i>
                        <p>Loading products...</p>
                    </div>
                </div>
            </div>

            <!-- Analytics Tab -->
            <div id="tab-analytics" class="tab-content p-6 hidden">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy">Sales Analytics</h2>
                    <select id="analytics-date-filter" class="px-4 py-2 border-2 border-kailasa-gold rounded-lg font-semibold" onchange="loadAnalytics()">
                        <option value="all">All Time</option>
                        <option value="7">Last 7 Days</option>
                        <option value="30">Last 30 Days</option>
                        <option value="90">Last 90 Days</option>
                    </select>
                </div>
                
                <!-- Analytics Stats -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div class="bg-gradient-to-br from-green-100 to-green-200 rounded-lg p-6 sacred-border">
                        <div class="text-sm text-gray-700 font-semibold mb-1">Total Revenue</div>
                        <div id="analytics-total-revenue" class="text-3xl font-bold text-green-700">$0</div>
                    </div>
                    <div class="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg p-6 sacred-border">
                        <div class="text-sm text-gray-700 font-semibold mb-1">Total Orders</div>
                        <div id="analytics-total-orders" class="text-3xl font-bold text-blue-700">0</div>
                    </div>
                    <div class="bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg p-6 sacred-border">
                        <div class="text-sm text-gray-700 font-semibold mb-1">Best Selling Product</div>
                        <div id="analytics-best-product" class="text-lg font-bold text-purple-700">-</div>
                    </div>
                    <div class="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-lg p-6 sacred-border">
                        <div class="text-sm text-gray-700 font-semibold mb-1">Top Customer</div>
                        <div id="analytics-top-customer" class="text-lg font-bold text-yellow-700">-</div>
                    </div>
                </div>
                
                <!-- Payment & Order Status Summary -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <!-- Payment Status Summary -->
                    <div class="bg-white rounded-lg sacred-border p-6">
                        <h3 class="text-lg font-bold text-kailasa-burgundy mb-4">
                            <i class="fas fa-credit-card mr-2"></i>Payment Status Summary
                        </h3>
                        <div class="grid grid-cols-3 gap-4">
                            <div class="text-center">
                                <div id="payment-completed" class="text-3xl font-bold text-green-600">0</div>
                                <div class="text-sm text-gray-600">✅ Completed</div>
                            </div>
                            <div class="text-center">
                                <div id="payment-pending" class="text-3xl font-bold text-yellow-600">0</div>
                                <div class="text-sm text-gray-600">⏳ Pending</div>
                            </div>
                            <div class="text-center">
                                <div id="payment-failed" class="text-3xl font-bold text-red-600">0</div>
                                <div class="text-sm text-gray-600">❌ Failed</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Order Status Summary -->
                    <div class="bg-white rounded-lg sacred-border p-6">
                        <h3 class="text-lg font-bold text-kailasa-burgundy mb-4">
                            <i class="fas fa-box mr-2"></i>Order Status Summary
                        </h3>
                        <div class="grid grid-cols-3 gap-3">
                            <div class="text-center">
                                <div id="order-confirmed" class="text-2xl font-bold text-blue-600">0</div>
                                <div class="text-xs text-gray-600">Confirmed</div>
                            </div>
                            <div class="text-center">
                                <div id="order-processing" class="text-2xl font-bold text-indigo-600">0</div>
                                <div class="text-xs text-gray-600">Processing</div>
                            </div>
                            <div class="text-center">
                                <div id="order-shipped" class="text-2xl font-bold text-purple-600">0</div>
                                <div class="text-xs text-gray-600">Shipped</div>
                            </div>
                            <div class="text-center">
                                <div id="order-delivered" class="text-2xl font-bold text-green-600">0</div>
                                <div class="text-xs text-gray-600">Delivered</div>
                            </div>
                            <div class="text-center">
                                <div id="order-pending" class="text-2xl font-bold text-yellow-600">0</div>
                                <div class="text-xs text-gray-600">Pending</div>
                            </div>
                            <div class="text-center">
                                <div id="order-cancelled" class="text-2xl font-bold text-red-600">0</div>
                                <div class="text-xs text-gray-600">Cancelled</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Charts -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Product Sales Count Chart -->
                    <div class="bg-white rounded-lg sacred-border p-6">
                        <h3 class="text-xl font-bold text-kailasa-burgundy mb-4">Product Sales (Units Sold)</h3>
                        <canvas id="product-sales-chart" style="max-height: 300px;"></canvas>
                    </div>
                    
                    <!-- Product Revenue Chart -->
                    <div class="bg-white rounded-lg sacred-border p-6">
                        <h3 class="text-xl font-bold text-kailasa-burgundy mb-4">Revenue by Product</h3>
                        <canvas id="product-revenue-chart" style="max-height: 300px;"></canvas>
                    </div>
                </div>
                
                <!-- Top Products Table -->
                <div class="mt-6 bg-white rounded-lg sacred-border p-6">
                    <h3 class="text-xl font-bold text-kailasa-burgundy mb-4">Top Products</h3>
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead class="bg-kailasa-gold bg-opacity-20">
                                <tr>
                                    <th class="py-3 px-4 text-left font-bold">Product Name</th>
                                    <th class="py-3 px-4 text-center font-bold">Type</th>
                                    <th class="py-3 px-4 text-center font-bold">Units Sold</th>
                                    <th class="py-3 px-4 text-right font-bold">Revenue</th>
                                </tr>
                            </thead>
                            <tbody id="analytics-products-table">
                                <!-- Populated by JS -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Contact Submissions Tab -->
            <div id="tab-contact" class="tab-content p-6 hidden">
                <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-4">Contact Form Submissions</h2>
                <div id="contact-list" class="space-y-4">
                    <div class="text-center py-8 text-gray-500">
                        <i class="fas fa-spinner fa-spin text-4xl mb-2"></i>
                        <p>Loading submissions...</p>
                    </div>
                </div>
            </div>

            <!-- Add Product Tab -->
            <div id="tab-add-product" class="tab-content p-6 hidden">
                <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-4">Add New Product</h2>
                <form id="add-product-form" class="space-y-4">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Product Name *</label>
                            <input type="text" name="name" required class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Slug *</label>
                            <input type="text" name="slug" required class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Price *</label>
                            <input type="number" name="price" step="0.01" required class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Compare Price</label>
                            <input type="number" name="compare_at_price" step="0.01" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Product Type *</label>
                            <select name="product_type" required class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                                <option value="physical">Physical</option>
                                <option value="book">Book</option>
                                <option value="digital_pdf">Digital PDF</option>
                                <option value="digital_audio">Digital Audio</option>
                                <option value="digital_video">Digital Video</option>
                                <option value="program">Program</option>
                                <option value="seva">SEVA</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Category ID</label>
                            <input type="number" name="category_id" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">SKU</label>
                            <input type="text" name="sku" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Stock Quantity</label>
                            <input type="number" name="stock_quantity" value="0" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">
                                Display Order
                                <span class="text-sm font-normal text-gray-600">(Higher = shows first)</span>
                            </label>
                            <input type="number" name="display_order" value="0" placeholder="0" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                            <p class="text-xs text-gray-600 mt-1">
                                <i class="fas fa-sort mr-1"></i>
                                100 = Top priority (shows first), 0 = Default (shows last)
                            </p>
                        </div>
                    </div>

                    <div class="p-4 bg-kailasa-divine rounded-lg">
                        <h3 class="heading-font text-lg font-bold text-kailasa-burgundy mb-3">
                            <i class="fas fa-image mr-2"></i>Product Images
                        </h3>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">
                                Main Image URL
                                <span class="text-sm font-normal text-gray-600">(Enter direct URL to image)</span>
                            </label>
                            <input 
                                type="url" 
                                name="image_url" 
                                placeholder="https://example.com/product-image.jpg"
                                class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                            <p class="text-xs text-gray-600 mt-1">
                                <i class="fas fa-info-circle mr-1"></i>
                                You can use free image hosting like imgur.com, cloudinary.com, or upload to your own server
                            </p>
                        </div>
                    </div>

                    <div class="p-4 bg-blue-50 rounded-lg">
                        <h3 class="heading-font text-lg font-bold text-kailasa-burgundy mb-3">
                            <i class="fas fa-download mr-2"></i>Digital Product Download
                        </h3>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">
                                Digital Download/Redirect URL
                                <span class="text-sm font-normal text-gray-600">(For digital products only)</span>
                            </label>
                            <input 
                                type="url" 
                                name="digital_file_url" 
                                placeholder="https://partner-site.com/redirect-link or https://yourdomain.com/file.pdf"
                                class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                            <p class="text-xs text-gray-600 mt-1">
                                <i class="fas fa-info-circle mr-1"></i>
                                For digital products, enter the redirect URL (e.g., affiliate partner link) or direct download link. This will be shown to customers after successful payment.
                            </p>
                        </div>
                    </div>

                    <div class="p-4 bg-yellow-50 border-2 border-yellow-400 rounded-lg">
                        <h3 class="font-bold text-gray-800 mb-2">
                            <i class="fas fa-question-circle text-yellow-600 mr-2"></i>What is Slug and SKU?
                        </h3>
                        <div class="text-sm text-gray-700 space-y-2">
                            <p><strong>Slug:</strong> URL-friendly version of product name (e.g., "science-of-kalpataru"). Used in product page URLs.</p>
                            <p><strong>SKU:</strong> Stock Keeping Unit - unique product code for inventory tracking (e.g., "BOOK-001").</p>
                        </div>
                    </div>
                    
                    <div>
                        <label class="block text-kailasa-burgundy font-bold mb-2">Short Description</label>
                        <input type="text" name="short_description" placeholder="Brief one-line description" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold">
                    </div>
                    
                    <div>
                        <label class="block text-kailasa-burgundy font-bold mb-2">Full Description</label>
                        <textarea name="description" rows="4" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold"></textarea>
                    </div>

                    <div class="flex items-center gap-4">
                        <label class="flex items-center">
                            <input type="checkbox" name="is_featured" class="mr-2">
                            <span class="font-bold">Featured Product</span>
                        </label>
                        <label class="flex items-center">
                            <input type="checkbox" name="is_active" checked class="mr-2">
                            <span class="font-bold">Active</span>
                        </label>
                    </div>

                    <button type="submit" class="btn-primary px-8 py-3 rounded-full">
                        <i class="fas fa-plus mr-2"></i>Add Product
                    </button>
                </form>
            </div>
        </div>
    </div>

    <script>
      // Tab switching
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const tabName = btn.dataset.tab;
          
          document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active', 'text-kailasa-burgundy', 'border-b-4', 'border-kailasa-gold'));
          btn.classList.add('active', 'text-kailasa-burgundy', 'border-b-4', 'border-kailasa-gold');
          
          document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
          document.getElementById(\`tab-\${tabName}\`).classList.remove('hidden');
          
          if (tabName === 'orders') loadOrders();
          if (tabName === 'products') loadProducts();
          if (tabName === 'contact') loadContactSubmissions();
          if (tabName === 'analytics') loadAnalytics();
        });
      });

      // Load initial data
      loadStats();
      loadOrders();

      function loadStats() {
        axios.get('/api/admin/orders?limit=1000')
          .then(response => {
            const orders = response.data.orders;
            document.getElementById('total-orders').textContent = orders.length;
            
            // Only count completed payments in revenue
            const completedOrders = orders.filter(o => o.payment_status === 'completed');
            const revenue = completedOrders.reduce((sum, o) => sum + o.total, 0);
            document.getElementById('total-revenue').textContent = \`$\${revenue.toFixed(2)}\`;
            
            const customers = new Set(orders.map(o => o.customer_email)).size;
            document.getElementById('total-customers').textContent = customers;
          });

        axios.get('/api/products?limit=1000')
          .then(response => {
            document.getElementById('total-products').textContent = response.data.products.length;
          });
      }

      async function loadOrders() {
        try {
          const response = await axios.get('/api/admin/orders?limit=50');
          const orders = response.data.orders;
          const list = document.getElementById('orders-list');
          
          if (orders.length === 0) {
            list.innerHTML = '<p class="text-center text-gray-500">No orders yet</p>';
            return;
          }

          // Fetch items for each order
          const ordersWithItems = await Promise.all(
            orders.map(async (order) => {
              try {
                const itemsResponse = await axios.get(\`/api/orders/\${order.id}\`);
                return {
                  ...order,
                  items: itemsResponse.data.items || []
                };
              } catch (error) {
                console.error('Error loading items for order ' + order.id + ':', error);
                return { ...order, items: [] };
              }
            })
          );
          
          // Save to window for export and search
          window.currentOrders = ordersWithItems;

          list.innerHTML = ordersWithItems.map(order => \`
            <div class="border-2 border-kailasa-gold rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition" onclick="viewOrderDetail(\${order.id})">
                <div class="flex items-center justify-between mb-2">
                    <div>
                        <span class="font-bold text-kailasa-burgundy">\${order.order_number}</span>
                        <span class="text-sm text-gray-600 ml-2">\${new Date(order.created_at).toLocaleDateString()}</span>
                        <span class="text-xs text-blue-600 ml-2"><i class="fas fa-mouse-pointer mr-1"></i>Click for details</span>
                    </div>
                    <div class="flex gap-2">
                        <span class="px-3 py-1 rounded-full text-sm font-bold \${order.payment_status === 'completed' ? 'bg-green-100 text-green-700' : order.payment_status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}">
                            \${order.payment_status === 'completed' ? '✅ Completed' : order.payment_status === 'pending' ? '⏳ Pending' : '❌ Failed'}
                        </span>
                        <span class="px-3 py-1 rounded-full text-sm font-bold bg-blue-100 text-blue-700">
                            \${order.order_status}
                        </span>
                        <button onclick="event.stopPropagation(); deleteOrder(\${order.id}, '\${order.order_number}')" class="px-3 py-1 bg-red-500 text-white rounded-full text-sm hover:bg-red-600" title="Delete Order">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="text-sm text-gray-700 mb-3">
                    <p><strong>Customer:</strong> \${order.customer_name} (\${order.customer_email})</p>
                    \${order.customer_phone ? \`<p><strong>Phone:</strong> \${order.customer_phone}</p>\` : ''}
                    <p><strong>Total:</strong> <span class="text-green-600 font-bold">$\${order.total}</span></p>
                    \${order.payment_id ? \`<p class="text-xs text-gray-500 mt-1"><strong>Payment ID:</strong> \${order.payment_id}</p>\` : ''}
                </div>
                
                \${order.items && order.items.length > 0 ? \`
                  <div class="bg-gray-50 rounded p-3 mt-2">
                      <p class="font-semibold text-sm text-kailasa-burgundy mb-2"><i class="fas fa-shopping-bag mr-1"></i>Items Ordered:</p>
                      <div class="space-y-1">
                          \${order.items.map(item => \`
                              <div class="flex justify-between text-xs">
                                  <span>\${item.quantity}x \${item.product_name}</span>
                                  <span class="font-semibold">$\${(item.unit_price * item.quantity).toFixed(2)}</span>
                              </div>
                          \`).join('')}
                      </div>
                  </div>
                \` : '<p class="text-xs text-gray-500 italic">No items found</p>'}
            </div>
          \`).join('');
        } catch (error) {
          console.error('Error loading orders:', error);
          document.getElementById('orders-list').innerHTML = '<p class="text-center text-red-500">Error loading orders</p>';
        }
      }

      function loadProducts() {
        axios.get('/api/products?limit=100')
          .then(response => {
            const products = response.data.products;
            const list = document.getElementById('products-list');
            
            // Save to window for search
            window.currentProducts = products;
            
            list.innerHTML = products.map(product => \`
              <div class="border-2 border-kailasa-gold rounded-lg p-4">
                  <div class="flex items-center justify-between">
                      <div class="flex-1">
                          <h3 class="font-bold text-kailasa-burgundy">\${product.name}</h3>
                          <p class="text-sm text-gray-600">
                              \${product.product_type} | $\${product.price} | 
                              Stock: \${product.stock_quantity} | 
                              Order: \${product.display_order || 0}
                          </p>
                          <p class="text-xs text-gray-500 mt-1">SKU: \${product.sku || 'N/A'} | ID: \${product.id}</p>
                      </div>
                      <div class="flex gap-2">
                          <span class="px-3 py-1 rounded-full text-sm \${product.is_featured ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}">
                              \${product.is_featured ? '⭐ Featured' : 'Regular'}
                          </span>
                          <button onclick="editProduct(\${product.id})" class="px-3 py-1 bg-blue-500 text-white rounded-full text-sm hover:bg-blue-600">
                              <i class="fas fa-edit"></i> Edit
                          </button>
                          <button onclick="deleteProduct(\${product.id})" class="px-3 py-1 bg-red-500 text-white rounded-full text-sm hover:bg-red-600">
                              <i class="fas fa-trash"></i> Delete
                          </button>
                      </div>
                  </div>
              </div>
            \`).join('');
          });
      }

      function deleteOrder(id, orderNumber) {
        if (!confirm(\`Delete order \${orderNumber}?\\n\\nThis action cannot be undone!\`)) return;
        
        axios.delete(\`/api/admin/orders/\${id}\`)
          .then(() => {
            alert('Order deleted successfully');
            loadOrders();
            loadStats();
          })
          .catch(error => {
            alert('Error deleting order: ' + error.message);
          });
      }

      function deleteProduct(id) {
        if (!confirm('Delete this product?')) return;
        
        axios.delete(\`/api/admin/products/\${id}\`)
          .then(() => {
            alert('Product deleted');
            loadProducts();
            loadStats();
          });
      }

      function loadContactSubmissions() {
        axios.get('/api/admin/contact-submissions?limit=50')
          .then(response => {
            const submissions = response.data.submissions;
            const list = document.getElementById('contact-list');
            
            if (submissions.length === 0) {
              list.innerHTML = '<p class="text-center text-gray-500">No contact submissions yet</p>';
              return;
            }

            list.innerHTML = submissions.map(sub => \`
              <div class="border-2 border-kailasa-gold rounded-lg p-4">
                  <div class="flex items-center justify-between mb-2">
                      <div>
                          <span class="font-bold text-kailasa-burgundy">\${sub.name}</span>
                          <span class="text-sm text-gray-600 ml-2">\${new Date(sub.created_at).toLocaleDateString()}</span>
                      </div>
                      <div class="flex gap-2">
                          <span class="px-3 py-1 rounded-full text-sm font-bold \${sub.status === 'responded' ? 'bg-green-100 text-green-700' : sub.status === 'new' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}">
                              \${sub.status}
                          </span>
                          <button onclick="deleteContactSubmission(\${sub.id})" class="px-3 py-1 bg-red-500 text-white rounded-full text-sm hover:bg-red-600" title="Delete">
                              <i class="fas fa-trash"></i>
                          </button>
                      </div>
                  </div>
                  <div class="text-sm text-gray-600">
                      <p><strong>Email:</strong> <a href="mailto:\${sub.email}" class="text-kailasa-gold hover:underline">\${sub.email}</a></p>
                      \${sub.phone ? \`<p><strong>Phone:</strong> <a href="tel:\${sub.phone}" class="text-kailasa-gold hover:underline">\${sub.phone}</a></p>\` : ''}
                      <p><strong>Subject:</strong> \${sub.subject || 'General Inquiry'}</p>
                      <p class="mt-2"><strong>Message:</strong></p>
                      <p class="bg-gray-50 p-3 rounded">\${sub.message}</p>
                      \${sub.notes ? \`<p class="mt-2 text-xs text-gray-500"><strong>Notes:</strong> \${sub.notes}</p>\` : ''}
                  </div>
                  <div class="mt-3 flex gap-2">
                      <button onclick="markAsResponded(\${sub.id})" class="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                          <i class="fas fa-check mr-1"></i>Mark as Responded
                      </button>
                      <a href="mailto:\${sub.email}?subject=Re: \${encodeURIComponent(sub.subject || 'Your Inquiry')}" class="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                          <i class="fas fa-reply mr-1"></i>Reply via Email
                      </a>
                  </div>
              </div>
            \`).join('');
          });
      }

      function markAsResponded(id) {
        const notes = prompt('Add notes (optional):');
        
        axios.patch(\`/api/admin/contact-submissions/\${id}\`, {
          status: 'responded',
          notes: notes || ''
        })
          .then(() => {
            alert('Marked as responded');
            loadContactSubmissions();
          });
      }

      function deleteContactSubmission(id) {
        if (!confirm('Delete this contact submission?')) return;
        
        axios.delete(\`/api/admin/contact-submissions/\${id}\`)
          .then(() => {
            alert('Submission deleted');
            loadContactSubmissions();
          });
      }

      function editProduct(id) {
        // Fetch product details
        axios.get(\`/api/products?limit=1000\`)
          .then(response => {
            const product = response.data.products.find(p => p.id === id);
            if (!product) {
              alert('Product not found');
              return;
            }
            
            // Scroll to form
            document.getElementById('add-product-form').scrollIntoView({ behavior: 'smooth' });
            
            // Fill form with product data
            const form = document.getElementById('add-product-form');
            form.querySelector('[name="name"]').value = product.name || '';
            form.querySelector('[name="slug"]').value = product.slug || '';
            form.querySelector('[name="price"]').value = product.price || '';
            form.querySelector('[name="compare_at_price"]').value = product.compare_at_price || '';
            form.querySelector('[name="product_type"]').value = product.product_type || 'physical';
            form.querySelector('[name="category_id"]').value = product.category_id || '';
            form.querySelector('[name="sku"]').value = product.sku || '';
            form.querySelector('[name="stock_quantity"]').value = product.stock_quantity || 0;
            form.querySelector('[name="display_order"]').value = product.display_order || 0;
            form.querySelector('[name="image_url"]').value = product.image_url || '';
            form.querySelector('[name="short_description"]').value = product.short_description || '';
            form.querySelector('[name="description"]').value = product.description || '';
            form.querySelector('[name="is_featured"]').checked = product.is_featured === 1;
            form.querySelector('[name="is_active"]').checked = product.is_active === 1;
            
            // Change button text and store product ID
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-save mr-2"></i>Update Product';
            submitBtn.dataset.editId = id;
            
            // Change form title
            const formTitle = form.closest('.card').querySelector('h2');
            formTitle.innerHTML = \`<i class="fas fa-edit mr-2"></i>Edit Product (ID: \${id})\`;
          })
          .catch(error => {
            console.error('Error loading product:', error);
            alert('Error loading product data');
          });
      }

      document.getElementById('add-product-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const editId = submitBtn.dataset.editId;
        
        const formData = new FormData(e.target);
        const product = {
          name: formData.get('name'),
          slug: formData.get('slug'),
          description: formData.get('description') || '',
          short_description: formData.get('short_description') || '',
          price: parseFloat(formData.get('price')),
          compare_at_price: formData.get('compare_at_price') ? parseFloat(formData.get('compare_at_price')) : null,
          category_id: formData.get('category_id') ? parseInt(formData.get('category_id')) : 1,
          product_type: formData.get('product_type'),
          digital_file_url: formData.get('digital_file_url') || null,
          sku: formData.get('sku') || null,
          stock_quantity: parseInt(formData.get('stock_quantity')) || 0,
          display_order: parseInt(formData.get('display_order')) || 0,
          image_url: formData.get('image_url') || null,
          tags: null,
          is_featured: formData.get('is_featured') ? 1 : 0,
          is_active: formData.get('is_active') ? 1 : 0
        };

        // If editing, add the product ID
        if (editId) {
          product.id = parseInt(editId);
        }

        try {
          const response = await axios.post('/api/admin/products', product);
          if (response.data.success) {
            alert(editId ? 'Product updated successfully!' : 'Product added successfully!');
            
            // Reset form
            e.target.reset();
            delete submitBtn.dataset.editId;
            submitBtn.innerHTML = '<i class="fas fa-plus mr-2"></i>Add Product';
            
            // Reset title
            const formTitle = e.target.closest('.card').querySelector('h2');
            formTitle.innerHTML = 'Add New Product';
            
            // Reload data
            loadProducts();
            loadStats();
          }
        } catch (error) {
          console.error('Error saving product:', error);
          const errorMsg = error.response?.data?.error || error.message || 'Unknown error';
          alert('Error saving product: ' + errorMsg);
        }
      });
      
      // View Order Detail Modal
      function viewOrderDetail(orderId) {
        // Store current order ID globally for status updates
        window.currentOrderId = orderId;
        
        axios.get(\`/api/orders/\${orderId}\`)
          .then(response => {
            const { order, items } = response.data;
            
            // Populate modal
            document.getElementById('modal-order-number').textContent = order.order_number;
            document.getElementById('modal-customer-name').textContent = order.customer_name;
            document.getElementById('modal-customer-email').textContent = order.customer_email;
            document.getElementById('modal-customer-phone').textContent = order.customer_phone || 'N/A';
            document.getElementById('modal-billing-address').textContent = order.billing_address || 'N/A';
            document.getElementById('modal-shipping-address').textContent = order.shipping_address || 'Same as billing';
            document.getElementById('modal-payment-method').textContent = order.payment_method === 'paywb' ? 'Credit/Debit Card (PayWB)' : order.payment_method;
            document.getElementById('modal-payment-id').textContent = order.payment_id || 'N/A';
            
            // Set dropdown values
            document.getElementById('modal-payment-status').value = order.payment_status;
            document.getElementById('modal-order-status').value = order.order_status;
            
            document.getElementById('modal-created-at').textContent = new Date(order.created_at).toLocaleString();
            
            // Populate items table
            const tbody = document.getElementById('modal-items-body');
            tbody.innerHTML = items.map(item => \`
              <tr class="border-b hover:bg-gray-50">
                <td class="py-3 px-2">\${item.product_name}</td>
                <td class="py-3 px-2 text-center text-sm">\${item.product_type}</td>
                <td class="py-3 px-2 text-center">\${item.quantity}</td>
                <td class="py-3 px-2 text-right">$\${item.unit_price.toFixed(2)}</td>
                <td class="py-3 px-2 text-right font-semibold">$\${(item.unit_price * item.quantity).toFixed(2)}</td>
              </tr>
            \`).join('');
            
            // Update totals
            document.getElementById('modal-subtotal').textContent = '$' + order.subtotal.toFixed(2);
            document.getElementById('modal-tax').textContent = '$' + order.tax.toFixed(2);
            document.getElementById('modal-shipping').textContent = '$' + order.shipping_cost.toFixed(2);
            document.getElementById('modal-total').textContent = '$' + order.total.toFixed(2);
            
            // Set invoice link (admin cookie will grant access automatically)
            document.getElementById('download-invoice-btn').onclick = () => {
              window.open(\`/invoice/\${order.id}\`, '_blank');
            };
            
            // Show modal
            document.getElementById('order-detail-modal').classList.remove('hidden');
          })
          .catch(error => {
            console.error('Error loading order details:', error);
            alert('Error loading order details');
          });
      }
      
      // Update Order Status
      async function updateOrderStatus() {
        if (!window.currentOrderId) {
          alert('No order selected');
          return;
        }
        
        const paymentStatus = document.getElementById('modal-payment-status').value;
        const orderStatus = document.getElementById('modal-order-status').value;
        
        try {
          const response = await axios.post(\`/api/orders/\${window.currentOrderId}/update-status\`, {
            payment_status: paymentStatus,
            order_status: orderStatus
          }, {
            headers: { 'X-Admin-Password': localStorage.getItem('admin_password') }
          });
          
          if (response.data.success) {
            // Reload orders list and dashboard stats to reflect changes
            loadOrders();
            loadStats();
            alert('Order status updated successfully!');
          }
        } catch (error) {
          console.error('Error updating order status:', error);
          alert('Error updating order status: ' + (error.response?.data?.error || error.message));
        }
      }
      
      function closeOrderModal() {
        document.getElementById('order-detail-modal').classList.add('hidden');
      }
      
      // Export Orders Function
      async function exportOrders(type) {
        try {
          let orders = [];
          
          if (type === 'current') {
            // Export current page (visible orders)
            orders = window.currentOrders || [];
          } else {
            // Export all orders from API
            const response = await axios.get('/api/admin/orders', {
              headers: { 'X-Admin-Password': localStorage.getItem('admin_password') }
            });
            orders = response.data.orders;
          }
          
          if (orders.length === 0) {
            alert('No orders to export');
            return;
          }
          
          // Create CSV content
          const headers = ['Order Number', 'Customer Name', 'Email', 'Phone', 'Billing Address', 'Shipping Address', 'Payment Method', 'Payment Status', 'Order Status', 'Transaction ID', 'Subtotal', 'Tax', 'Shipping', 'Total', 'Date', 'Items'];
          
          const csvRows = [headers.join(',')];
          
          for (const order of orders) {
            // Fetch items for each order
            let itemsText = 'N/A';
            try {
              const itemsResponse = await axios.get(\`/api/orders/\${order.id}\`, {
                headers: { 'X-Admin-Password': localStorage.getItem('admin_password') }
              });
              const items = itemsResponse.data.items || [];
              itemsText = items.map(item => \`\${item.quantity}x \${item.product_name} ($\${item.unit_price})\`).join('; ');
            } catch (e) {
              console.error('Error fetching items for order', order.id);
            }
            
            const row = [
              \`"\${order.order_number}"\`,
              \`"\${order.customer_name}"\`,
              \`"\${order.customer_email}"\`,
              \`"\${order.customer_phone || 'N/A'}"\`,
              \`"\${(order.billing_address || 'N/A').replace(/"/g, '""')}"\`,
              \`"\${(order.shipping_address || 'Same as billing').replace(/"/g, '""')}"\`,
              \`"\${order.payment_method}"\`,
              \`"\${order.payment_status}"\`,
              \`"\${order.order_status}"\`,
              \`"\${order.payment_id || 'N/A'}"\`,
              order.subtotal,
              order.tax,
              order.shipping_cost,
              order.total,
              \`"\${new Date(order.created_at).toLocaleString()}"\`,
              \`"\${itemsText.replace(/"/g, '""')}"\`
            ];
            csvRows.push(row.join(','));
          }
          
          // Download CSV
          const csvContent = csvRows.join('\\n');
          const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.download = \`orders_export_\${type}_\${Date.now()}.csv\`;
          link.click();
          
        } catch (error) {
          console.error('Error exporting orders:', error);
          alert('Error exporting orders: ' + (error.message || 'Unknown error'));
        }
      }
      
      // View Customers Page
      function viewCustomers() {
        // Hide tabs, show customers page
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
        document.getElementById('customers-page').classList.remove('hidden');
        loadCustomers();
      }
      
      // Load all customers
      async function loadCustomers() {
        const container = document.getElementById('customers-list');
        container.innerHTML = '<div class="text-center py-8"><i class="fas fa-spinner fa-spin text-4xl text-kailasa-gold"></i></div>';
        
        try {
          const response = await axios.get('/api/admin/customers', {
            headers: { 'X-Admin-Password': localStorage.getItem('admin_password') }
          });
          
          window.currentCustomers = response.data.customers;
          displayCustomers(response.data.customers);
        } catch (error) {
          console.error('Error loading customers:', error);
          container.innerHTML = '<div class="text-center text-red-600 py-8">Error loading customers</div>';
        }
      }
      
      function displayCustomers(customers) {
        const container = document.getElementById('customers-list');
        
        if (customers.length === 0) {
          container.innerHTML = '<div class="text-center text-gray-500 py-8">No customers found</div>';
          return;
        }
        
        container.innerHTML = customers.map(customer => \`
          <div class="bg-white sacred-border rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer" onclick="viewCustomerDetail('\${customer.email}')">
            <div class="flex justify-between items-start">
              <div class="flex-1">
                <h3 class="text-lg font-bold text-kailasa-burgundy">\${customer.customer_name}</h3>
                <p class="text-gray-600"><i class="fas fa-envelope mr-2"></i>\${customer.email}</p>
                <p class="text-gray-600"><i class="fas fa-phone mr-2"></i>\${customer.phone || 'N/A'}</p>
                <p class="text-sm text-gray-500 mt-2"><i class="fas fa-map-marker-alt mr-2"></i>\${customer.billing_address || 'No address'}</p>
              </div>
              <div class="text-right">
                <div class="text-2xl font-bold text-kailasa-gold">\${customer.total_orders}</div>
                <div class="text-sm text-gray-600">Orders</div>
                <div class="text-lg font-bold text-green-600 mt-2">$\${customer.total_spent.toFixed(2)}</div>
                <div class="text-xs text-gray-500">Total Spent</div>
                <div class="text-xs text-gray-400 mt-2">Last: \${new Date(customer.last_order_date).toLocaleDateString()}</div>
              </div>
            </div>
          </div>
        \`).join('');
      }
      
      // Export Customers
      async function exportCustomers() {
        try {
          const customers = window.currentCustomers || [];
          
          if (customers.length === 0) {
            alert('No customers to export');
            return;
          }
          
          const headers = ['Name', 'Email', 'Phone', 'Billing Address', 'Shipping Address', 'Total Orders', 'Total Spent', 'Last Order Date'];
          const csvRows = [headers.join(',')];
          
          customers.forEach(customer => {
            const row = [
              \`"\${customer.customer_name}"\`,
              \`"\${customer.email}"\`,
              \`"\${customer.phone || 'N/A'}"\`,
              \`"\${(customer.billing_address || 'N/A').replace(/"/g, '""')}"\`,
              \`"\${(customer.shipping_address || 'Same as billing').replace(/"/g, '""')}"\`,
              customer.total_orders,
              customer.total_spent.toFixed(2),
              \`"\${new Date(customer.last_order_date).toLocaleString()}"\`
            ];
            csvRows.push(row.join(','));
          });
          
          const csvContent = csvRows.join('\\n');
          const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.download = \`customers_export_\${Date.now()}.csv\`;
          link.click();
        } catch (error) {
          console.error('Error exporting customers:', error);
          alert('Error exporting customers');
        }
      }
      
      // View customer detail and order history
      async function viewCustomerDetail(email) {
        try {
          const response = await axios.get(\`/api/admin/customers/\${encodeURIComponent(email)}\`, {
            headers: { 'X-Admin-Password': localStorage.getItem('admin_password') }
          });
          
          const { customer, orders } = response.data;
          
          // Populate modal
          document.getElementById('customer-modal-name').textContent = customer.customer_name;
          document.getElementById('customer-modal-email').textContent = customer.email;
          document.getElementById('customer-modal-phone').textContent = customer.phone || 'N/A';
          document.getElementById('customer-modal-address').textContent = customer.billing_address || 'No address';
          document.getElementById('customer-modal-total-orders').textContent = customer.total_orders;
          document.getElementById('customer-modal-total-spent').textContent = '$' + customer.total_spent.toFixed(2);
          
          // Populate orders table
          const tbody = document.getElementById('customer-orders-body');
          tbody.innerHTML = orders.map(order => \`
            <tr class="border-b hover:bg-gray-50">
              <td class="py-3 px-2 font-mono text-sm">\${order.order_number}</td>
              <td class="py-3 px-2 text-center">
                <span class="px-2 py-1 rounded text-xs \${order.payment_status === 'completed' ? 'bg-green-100 text-green-800' : order.payment_status === 'failed' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}">
                  \${order.payment_status}
                </span>
              </td>
              <td class="py-3 px-2 text-center">\${order.order_status}</td>
              <td class="py-3 px-2 text-right font-bold">$\${order.total.toFixed(2)}</td>
              <td class="py-3 px-2 text-center text-sm">\${new Date(order.created_at).toLocaleDateString()}</td>
              <td class="py-3 px-2 text-center">
                <button onclick="viewOrderDetail(\${order.id}); closeCustomerModal();" class="text-kailasa-burgundy hover:text-kailasa-gold">
                  <i class="fas fa-eye"></i>
                </button>
              </td>
            </tr>
          \`).join('');
          
          // Show modal
          document.getElementById('customer-detail-modal').classList.remove('hidden');
        } catch (error) {
          console.error('Error loading customer details:', error);
          alert('Error loading customer details');
        }
      }
      
      function closeCustomerModal() {
        document.getElementById('customer-detail-modal').classList.add('hidden');
      }
      
      // Search functionality
      function setupSearch() {
        // Orders search
        const ordersSearch = document.getElementById('orders-search');
        if (ordersSearch) {
          ordersSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = (window.currentOrders || []).filter(order => 
              order.order_number.toLowerCase().includes(query) ||
              order.customer_name.toLowerCase().includes(query) ||
              order.customer_email.toLowerCase().includes(query)
            );
            displayOrders(filtered);
          });
        }
        
        // Products search
        const productsSearch = document.getElementById('products-search');
        if (productsSearch) {
          productsSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = (window.currentProducts || []).filter(product => 
              product.name.toLowerCase().includes(query) ||
              (product.sku && product.sku.toLowerCase().includes(query))
            );
            displayProducts(filtered);
          });
        }
        
        // Customers search
        const customersSearch = document.getElementById('customers-search');
        if (customersSearch) {
          customersSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = (window.currentCustomers || []).filter(customer => 
              customer.customer_name.toLowerCase().includes(query) ||
              customer.email.toLowerCase().includes(query)
            );
            displayCustomers(filtered);
          });
        }
      }
      
      function displayOrders(orders) {
        const container = document.getElementById('orders-list');
        
        if (orders.length === 0) {
          container.innerHTML = '<div class="text-center text-gray-500 py-8">No orders found</div>';
          return;
        }
        
        container.innerHTML = orders.map(order => \`
          <div class="bg-white sacred-border rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer" onclick="viewOrderDetail(\${order.id})">
            <div class="flex justify-between items-start">
              <div>
                <h3 class="text-lg font-bold text-kailasa-burgundy">\${order.order_number}</h3>
                <p class="text-gray-600">\${order.customer_name} - \${order.customer_email}</p>
                <p class="text-sm text-gray-500">\${new Date(order.created_at).toLocaleString()}</p>
              </div>
              <div class="text-right">
                <div class="text-2xl font-bold text-kailasa-gold">$\${order.total.toFixed(2)}</div>
                <div class="flex gap-2 mt-2">
                  <span class="px-2 py-1 rounded text-xs \${order.payment_status === 'completed' ? 'bg-green-100 text-green-800' : order.payment_status === 'failed' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}">
                    \${order.payment_status}
                  </span>
                  <span class="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                    \${order.order_status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        \`).join('');
      }
      
      function displayProducts(products) {
        const container = document.getElementById('products-list');
        
        if (products.length === 0) {
          container.innerHTML = '<div class="text-center text-gray-500 py-8">No products found</div>';
          return;
        }
        
        // Re-render products (simplified version)
        loadProducts();
      }
      
      // Initialize search on page load
      setupSearch();
      
      // Load Analytics
      let salesChart = null;
      let revenueChart = null;
      
      async function loadAnalytics() {
        const dateFilter = document.getElementById('analytics-date-filter').value;
        
        try {
          const response = await axios.get(\`/api/admin/analytics?days=\${dateFilter}\`, {
            headers: { 'X-Admin-Password': localStorage.getItem('admin_password') }
          });
          
          const { totalRevenue, totalOrders, products, topCustomer, bestProduct, paymentStatusCounts, orderStatusCounts } = response.data;
          
          // Update stats
          document.getElementById('analytics-total-revenue').textContent = '$' + totalRevenue.toFixed(2);
          document.getElementById('analytics-total-orders').textContent = totalOrders;
          document.getElementById('analytics-best-product').textContent = bestProduct || 'N/A';
          document.getElementById('analytics-top-customer').textContent = topCustomer || 'N/A';
          
          // Update payment status counts
          document.getElementById('payment-completed').textContent = paymentStatusCounts.completed || 0;
          document.getElementById('payment-pending').textContent = paymentStatusCounts.pending || 0;
          document.getElementById('payment-failed').textContent = paymentStatusCounts.failed || 0;
          
          // Update order status counts
          document.getElementById('order-confirmed').textContent = orderStatusCounts.confirmed || 0;
          document.getElementById('order-processing').textContent = orderStatusCounts.processing || 0;
          document.getElementById('order-shipped').textContent = orderStatusCounts.shipped || 0;
          document.getElementById('order-delivered').textContent = orderStatusCounts.delivered || 0;
          document.getElementById('order-pending').textContent = orderStatusCounts.pending || 0;
          document.getElementById('order-cancelled').textContent = orderStatusCounts.cancelled || 0;
          
          // Populate products table
          const tbody = document.getElementById('analytics-products-table');
          tbody.innerHTML = products.slice(0, 10).map(p => \`
            <tr class="border-b hover:bg-gray-50">
              <td class="py-3 px-4">\${p.product_name}</td>
              <td class="py-3 px-4 text-center text-sm">\${p.product_type}</td>
              <td class="py-3 px-4 text-center font-bold">\${p.total_quantity}</td>
              <td class="py-3 px-4 text-right font-bold text-green-600">$\${p.total_revenue.toFixed(2)}</td>
            </tr>
          \`).join('');
          
          // Prepare chart data (top 10 products)
          const topProducts = products.slice(0, 10);
          const labels = topProducts.map(p => p.product_name.length > 20 ? p.product_name.substring(0, 20) + '...' : p.product_name);
          const salesData = topProducts.map(p => p.total_quantity);
          const revenueData = topProducts.map(p => p.total_revenue);
          
          // Destroy old charts if they exist
          if (salesChart) salesChart.destroy();
          if (revenueChart) revenueChart.destroy();
          
          // Create Product Sales Chart (Pie)
          const salesCtx = document.getElementById('product-sales-chart').getContext('2d');
          salesChart = new Chart(salesCtx, {
            type: 'pie',
            data: {
              labels: labels,
              datasets: [{
                data: salesData,
                backgroundColor: [
                  '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                  '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384'
                ]
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              plugins: {
                legend: {
                  position: 'right',
                  labels: {
                    font: { size: 10 }
                  }
                }
              }
            }
          });
          
          // Create Product Revenue Chart (Bar)
          const revenueCtx = document.getElementById('product-revenue-chart').getContext('2d');
          revenueChart = new Chart(revenueCtx, {
            type: 'bar',
            data: {
              labels: labels,
              datasets: [{
                label: 'Revenue ($)',
                data: revenueData,
                backgroundColor: '#4CAF50',
                borderColor: '#2E7D32',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: {
                    callback: function(value) {
                      return '$' + value;
                    }
                  }
                }
              }
            }
          });
          
        } catch (error) {
          console.error('Error loading analytics:', error);
          alert('Error loading analytics data');
        }
      }
      
    <\/script>
    
    <!-- Customers Page (Full Screen) -->
    <div id="customers-page" class="hidden tab-content p-6">
        <div class="max-w-7xl mx-auto">
            <div class="flex justify-between items-center mb-6">
                <div>
                    <button onclick="document.getElementById('customers-page').classList.add('hidden'); document.getElementById('tab-orders').classList.remove('hidden');" class="text-kailasa-burgundy hover:text-kailasa-gold mb-2">
                        <i class="fas fa-arrow-left mr-2"></i>Back to Dashboard
                    </button>
                    <h2 class="heading-font text-3xl font-bold text-kailasa-burgundy">All Customers</h2>
                </div>
                <div class="flex gap-2">
                    <input type="text" id="customers-search" placeholder="🔍 Search customers..." class="px-4 py-2 border-2 border-kailasa-gold rounded-lg">
                    <button onclick="exportCustomers()" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-semibold">
                        <i class="fas fa-download mr-2"></i>Export Customers
                    </button>
                </div>
            </div>
            
            <div id="customers-list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div class="text-center py-8 text-gray-500 col-span-full">
                    <i class="fas fa-spinner fa-spin text-4xl mb-2"></i>
                    <p>Loading customers...</p>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Customer Detail Modal -->
    <div id="customer-detail-modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onclick="if(event.target === this) closeCustomerModal()">
        <div class="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div class="sticky top-0 bg-kailasa-burgundy text-white p-6 flex justify-between items-center rounded-t-lg">
                <div>
                    <h2 class="text-2xl font-bold" id="customer-modal-name">Customer Name</h2>
                    <p class="text-sm opacity-90" id="customer-modal-email">email@example.com</p>
                </div>
                <button onclick="closeCustomerModal()" class="text-white hover:text-gray-200 text-3xl">&times;</button>
            </div>
            
            <div class="p-6 space-y-6">
                <!-- Customer Info -->
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <h3 class="text-sm font-bold text-gray-600 uppercase mb-1">Phone</h3>
                        <p id="customer-modal-phone" class="text-lg">-</p>
                    </div>
                    <div>
                        <h3 class="text-sm font-bold text-gray-600 uppercase mb-1">Address</h3>
                        <p id="customer-modal-address" class="text-sm">-</p>
                    </div>
                    <div>
                        <h3 class="text-sm font-bold text-gray-600 uppercase mb-1">Total Orders</h3>
                        <p id="customer-modal-total-orders" class="text-2xl font-bold text-kailasa-gold">0</p>
                    </div>
                    <div>
                        <h3 class="text-sm font-bold text-gray-600 uppercase mb-1">Total Spent</h3>
                        <p id="customer-modal-total-spent" class="text-2xl font-bold text-green-600">$0.00</p>
                    </div>
                </div>
                
                <!-- Order History -->
                <div>
                    <h3 class="text-xl font-bold text-kailasa-burgundy mb-4">Order History</h3>
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead class="bg-kailasa-gold bg-opacity-20">
                                <tr>
                                    <th class="py-3 px-2 text-left font-bold">Order Number</th>
                                    <th class="py-3 px-2 text-center font-bold">Payment</th>
                                    <th class="py-3 px-2 text-center font-bold">Status</th>
                                    <th class="py-3 px-2 text-right font-bold">Total</th>
                                    <th class="py-3 px-2 text-center font-bold">Date</th>
                                    <th class="py-3 px-2 text-center font-bold">Action</th>
                                </tr>
                            </thead>
                            <tbody id="customer-orders-body">
                                <!-- Orders will be populated by JS -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Order Detail Modal -->
    <div id="order-detail-modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onclick="if(event.target === this) closeOrderModal()">
        <div class="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div class="sticky top-0 bg-kailasa-burgundy text-white p-6 flex justify-between items-center rounded-t-lg">
                <h2 class="text-2xl font-bold">
                    <i class="fas fa-file-invoice mr-2"></i>Order Details
                </h2>
                <button onclick="closeOrderModal()" class="text-white hover:text-gray-200 text-2xl">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="p-6 space-y-6">
                <!-- Order Info -->
                <div class="grid grid-cols-2 gap-4 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border-2 border-kailasa-gold">
                    <div>
                        <p class="text-sm text-gray-600 font-semibold">Order Number</p>
                        <p id="modal-order-number" class="font-bold text-kailasa-burgundy text-xl"></p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 font-semibold">Order Date</p>
                        <p id="modal-created-at" class="font-semibold"></p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 font-semibold">Payment Status</p>
                        <select id="modal-payment-status" class="w-full px-3 py-2 border-2 border-kailasa-gold rounded-lg font-semibold" onchange="updateOrderStatus()">
                            <option value="pending">⏳ Pending</option>
                            <option value="completed">✅ Completed</option>
                            <option value="failed">❌ Failed</option>
                        </select>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600 font-semibold">Order Status</p>
                        <select id="modal-order-status" class="w-full px-3 py-2 border-2 border-kailasa-gold rounded-lg font-semibold capitalize" onchange="updateOrderStatus()">
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>
                
                <!-- Customer Info -->
                <div class="border-2 border-kailasa-gold rounded-lg p-4 bg-gray-50">
                    <h3 class="font-bold text-lg text-kailasa-burgundy mb-3">
                        <i class="fas fa-user mr-2"></i>Customer Information
                    </h3>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <p class="text-sm text-gray-600">Name</p>
                            <p id="modal-customer-name" class="font-semibold"></p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600">Email</p>
                            <p id="modal-customer-email" class="font-semibold text-blue-600"></p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600">Phone</p>
                            <p id="modal-customer-phone" class="font-semibold"></p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600">Payment Method</p>
                            <p id="modal-payment-method" class="font-semibold"></p>
                        </div>
                        <div class="col-span-2">
                            <p class="text-sm text-gray-600 mb-1">Payment ID / Transaction ID</p>
                            <p id="modal-payment-id" class="font-mono text-sm bg-gray-100 p-2 rounded"></p>
                        </div>
                        <div class="col-span-2">
                            <p class="text-sm text-gray-600 mb-1">Billing Address</p>
                            <p id="modal-billing-address" class="text-sm whitespace-pre-line bg-white p-2 rounded"></p>
                        </div>
                        <div class="col-span-2">
                            <p class="text-sm text-gray-600 mb-1">Shipping Address</p>
                            <p id="modal-shipping-address" class="text-sm whitespace-pre-line bg-white p-2 rounded"></p>
                        </div>
                    </div>
                </div>
                
                <!-- Items Table -->
                <div class="border-2 border-kailasa-gold rounded-lg overflow-hidden">
                    <h3 class="font-bold text-lg text-white bg-kailasa-burgundy p-4">
                        <i class="fas fa-shopping-cart mr-2"></i>All Items Purchased (Complete List)
                    </h3>
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead class="bg-gray-800 text-white text-sm">
                                <tr>
                                    <th class="p-3 text-left">Product Name</th>
                                    <th class="p-3 text-center">Type</th>
                                    <th class="p-3 text-center">Qty</th>
                                    <th class="p-3 text-right">Unit Price</th>
                                    <th class="p-3 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody id="modal-items-body" class="text-sm">
                                <!-- Populated by JavaScript -->
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <!-- Totals -->
                <div class="flex justify-end bg-gray-50 rounded-lg p-4">
                    <div class="w-80 space-y-2">
                        <div class="flex justify-between text-gray-700">
                            <span>Subtotal:</span>
                            <span id="modal-subtotal" class="font-semibold"></span>
                        </div>
                        <div class="flex justify-between text-gray-700">
                            <span>Tax:</span>
                            <span id="modal-tax" class="font-semibold"></span>
                        </div>
                        <div class="flex justify-between text-gray-700">
                            <span>Shipping:</span>
                            <span id="modal-shipping" class="font-semibold"></span>
                        </div>
                        <div class="flex justify-between text-2xl font-bold text-kailasa-burgundy pt-3 border-t-2 border-gray-300">
                            <span>TOTAL:</span>
                            <span id="modal-total"></span>
                        </div>
                    </div>
                </div>
                
                <!-- Action Buttons -->
                <div class="flex justify-between gap-4 border-t-2 pt-6">
                    <button onclick="closeOrderModal()" class="flex-1 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-semibold">
                        <i class="fas fa-times mr-2"></i>Close
                    </button>
                    <button id="download-invoice-btn" class="flex-1 px-6 py-3 bg-kailasa-burgundy text-white rounded-lg hover:bg-kailasa-sacred font-semibold">
                        <i class="fas fa-file-pdf mr-2"></i>View/Download Invoice PDF
                    </button>
                </div>
            </div>
        </div>
    </div>
  `}function Ca(){return`
    <div class="mandala-bg py-16">
        <div class="container mx-auto px-4 max-w-4xl">
            <div class="text-center mb-12">
                <i class="fas fa-envelope-open-text text-6xl text-kailasa-gold mb-4"></i>
                <h1 class="heading-font text-5xl font-bold text-kailasa-burgundy mb-4">
                    Contact Us
                </h1>
                <p class="text-xl text-gray-700">
                    We're here to assist you on your spiritual journey
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div class="bg-white bg-opacity-90 rounded-2xl sacred-border p-8">
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-6">
                        <i class="fas fa-phone text-kailasa-gold mr-2"></i>
                        Customer Service
                    </h2>
                    <div class="space-y-4 text-gray-700">
                        <div>
                            <p class="font-bold text-kailasa-burgundy">Phone:</p>
                            <a href="tel:+17138321213" class="text-lg hover:text-kailasa-gold transition">
                                +1 713 832 1213
                            </a>
                        </div>
                        <div>
                            <p class="font-bold text-kailasa-burgundy">Email:</p>
                            <a href="mailto:support@jeevanmukthi.com" class="text-lg hover:text-kailasa-gold transition">
                                support@jeevanmukthi.com
                            </a>
                        </div>

                    </div>
                </div>

                <div class="bg-white bg-opacity-90 rounded-2xl sacred-border p-8">
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-6">
                        <i class="fas fa-paper-plane text-kailasa-gold mr-2"></i>
                        Send Us a Message
                    </h2>
                    <form id="contact-form" class="space-y-4">
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Name *</label>
                            <input type="text" name="name" required class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Email *</label>
                            <input type="email" name="email" required class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Phone</label>
                            <input type="tel" name="phone" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Subject</label>
                            <input type="text" name="subject" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy">
                        </div>
                        <div>
                            <label class="block text-kailasa-burgundy font-bold mb-2">Message *</label>
                            <textarea name="message" required rows="5" class="w-full px-4 py-2 rounded-lg border-2 border-kailasa-gold focus:outline-none focus:border-kailasa-burgundy"></textarea>
                        </div>
                        <button type="submit" class="w-full btn-primary py-3 rounded-full text-lg font-bold">
                            <i class="fas fa-paper-plane mr-2"></i>Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <script>
      document.getElementById('contact-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        try {
          const response = await axios.post('/api/contact', data);
          if (response.data.success) {
            alert(response.data.message);
            form.reset();
          }
        } catch (error) {
          alert('Error sending message. Please try again or email us directly.');
        }
      });
    <\/script>
  `}function Ia(){return`
    <div class="mandala-bg py-16">
        <div class="container mx-auto px-4 max-w-4xl">
            <h1 class="heading-font text-5xl font-bold text-kailasa-burgundy mb-8 text-center">
                Terms of Service
            </h1>
            <div class="bg-white bg-opacity-90 rounded-2xl sacred-border p-8 space-y-6 text-gray-700">
                <p class="text-sm text-gray-500">Last Updated: ${new Date().toLocaleDateString()}</p>
                
                <div class="bg-kailasa-cream border-2 border-kailasa-gold rounded-lg p-6 mb-6">
                    <p class="text-lg font-bold text-kailasa-burgundy">
                        By accessing or using Jeevanmukthi.com, you agree to be bound by these Terms of Service.
                    </p>
                </div>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">1. Services</h2>
                    <p>Jeevanmukthi.com provides spiritual, educational, and devotional digital services and offerings. All services are provided "as is" and are intended for personal and spiritual development only.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">2. Eligibility</h2>
                    <p>You must be at least 18 years old or have legal guardian consent to use this website.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">3. Payments</h2>
                    <p>All payments are processed securely through third-party payment gateways. Jeevanmukthi.com does not store sensitive payment information.</p>
                    <div class="bg-red-50 border-2 border-red-300 rounded-lg p-4 mt-4">
                        <p class="font-bold text-red-700 mb-2">All purchases made on Jeevanmukthi.com are FINAL:</p>
                        <ul class="list-disc ml-6 space-y-1">
                            <li><strong>No refunds</strong></li>
                            <li><strong>No cancellations</strong></li>
                            <li><strong>No chargebacks</strong></li>
                        </ul>
                        <p class="mt-3">Due to the nature of spiritual and digital services, once a payment is completed, it cannot be reversed.</p>
                        <p class="mt-2 font-bold">By completing a purchase, you explicitly agree to this policy.</p>
                    </div>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">4. User Responsibilities</h2>
                    <p>You agree not to misuse the website, attempt unauthorized access, or violate applicable laws.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">5. Intellectual Property</h2>
                    <p>All content on this website is the property of Jeevanmukthi.com and may not be copied, reproduced, or distributed without written permission.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">6. Limitation of Liability</h2>
                    <p>Jeevanmukthi.com shall not be liable for any indirect, incidental, or consequential damages arising from the use of its services.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">7. Modifications</h2>
                    <p>We reserve the right to update these terms at any time. Continued use constitutes acceptance of the revised terms.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">8. Contact Information</h2>
                    <p>For questions about these Terms, please contact us at:</p>
                    <p class="mt-2">Email: <a href="mailto:support@jeevanmukthi.com" class="text-kailasa-gold hover:underline">support@jeevanmukthi.com</a></p>
                    <p>Phone: <a href="tel:+17138321213" class="text-kailasa-gold hover:underline">+1 713 832 1213</a></p>
                </section>
            </div>
        </div>
    </div>
  `}function $a(){return`
    <div class="mandala-bg py-16">
        <div class="container mx-auto px-4 max-w-4xl">
            <h1 class="heading-font text-5xl font-bold text-kailasa-burgundy mb-8 text-center">
                Privacy Policy
            </h1>
            <div class="bg-white bg-opacity-90 rounded-2xl sacred-border p-8 space-y-6 text-gray-700">
                <p class="text-sm text-gray-500">Last Updated: ${new Date().toLocaleDateString()}</p>
                
                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">1. Information We Collect</h2>
                    <p>We collect information that you provide directly to us when you make a purchase or contact us, including:</p>
                    <ul class="list-disc ml-6 mt-2 space-y-1">
                        <li>Name and contact information</li>
                        <li>Email address</li>
                        <li>Phone number</li>
                        <li>Payment information (processed securely through third-party gateways)</li>
                        <li>Communication preferences</li>
                    </ul>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">2. Use of Information</h2>
                    <p>Collected information is used solely to:</p>
                    <ul class="list-disc ml-6 mt-2 space-y-1">
                        <li><strong>Provide services</strong></li>
                        <li><strong>Process transactions</strong></li>
                        <li><strong>Communicate service-related updates</strong></li>
                    </ul>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">3. Data Protection</h2>
                    <p>Reasonable security measures are implemented to protect personal data. We take the security of your information seriously and use industry-standard practices to safeguard it.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">4. Third-Party Services</h2>
                    <p><strong>Payment processing is handled by third-party gateways.</strong> Jeevanmukthi.com is not responsible for their privacy practices. We do not store sensitive payment information on our servers.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">5. Consent</h2>
                    <p><strong>By using this website, you consent to this Privacy Policy.</strong></p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">6. Your Rights</h2>
                    <p>You have the right to:</p>
                    <ul class="list-disc ml-6 mt-2 space-y-1">
                        <li>Access your personal data</li>
                        <li>Request correction of inaccurate data</li>
                        <li>Request deletion of your data</li>
                        <li>Opt-out of marketing communications</li>
                    </ul>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">7. Contact Us</h2>
                    <p>If you have questions about this Privacy Policy, please contact us:</p>
                    <p class="mt-2">Email: <a href="mailto:support@jeevanmukthi.com" class="text-kailasa-gold hover:underline">support@jeevanmukthi.com</a></p>
                    <p>Phone: <a href="tel:+17138321213" class="text-kailasa-gold hover:underline">+1 713 832 1213</a></p>
                </section>
            </div>
        </div>
    </div>
  `}function Ta(){return`
    <div class="mandala-bg py-16">
        <div class="container mx-auto px-4 max-w-4xl">
            <h1 class="heading-font text-5xl font-bold text-kailasa-burgundy mb-8 text-center">
                Refund and Cancellation Policy
            </h1>
            <div class="bg-white bg-opacity-90 rounded-2xl sacred-border p-8 space-y-6 text-gray-700">
                <p class="text-sm text-gray-500">Last Updated: ${new Date().toLocaleDateString()}</p>
                
                <div class="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-kailasa-gold rounded-xl p-8 mb-6">
                    <div class="text-center mb-4">
                        <i class="fas fa-info-circle text-5xl text-kailasa-burgundy mb-3"></i>
                        <h2 class="heading-font text-3xl font-bold text-kailasa-burgundy mb-4">
                            Important Purchase Policy
                        </h2>
                    </div>
                    <div class="bg-white rounded-lg p-6 mb-4">
                        <p class="text-xl font-bold text-center text-kailasa-burgundy mb-4">
                            All Purchases Made on Jeevanmukthi.com are Final
                        </p>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                            <div class="p-3 bg-red-50 rounded-lg">
                                <i class="fas fa-ban text-2xl text-red-600 mb-2"></i>
                                <p class="font-bold text-red-700">No Refunds</p>
                            </div>
                            <div class="p-3 bg-red-50 rounded-lg">
                                <i class="fas fa-times-circle text-2xl text-red-600 mb-2"></i>
                                <p class="font-bold text-red-700">No Cancellations</p>
                            </div>
                            <div class="p-3 bg-red-50 rounded-lg">
                                <i class="fas fa-hand-paper text-2xl text-red-600 mb-2"></i>
                                <p class="font-bold text-red-700">No Chargebacks</p>
                            </div>
                        </div>
                    </div>
                    <div class="text-center space-y-3">
                        <p class="text-base text-gray-700">
                            Due to the sacred and immediate nature of spiritual and digital services, once a payment is completed, it cannot be reversed.
                        </p>
                        <p class="text-base font-bold text-kailasa-burgundy">
                            By completing your purchase, you explicitly acknowledge and agree to this policy.
                        </p>
                    </div>
                </div>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">
                        <i class="fas fa-scroll text-kailasa-gold mr-2"></i>
                        Understanding Our Policy
                    </h2>
                    <p class="text-lg mb-3">We want to be completely transparent with you. All products and services offered through Jeevanmukthi.com are <strong>strictly non-refundable and non-cancellable</strong>.</p>
                    <p class="mb-3">This policy applies to all offerings, including:</p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 ml-6">
                        <div class="flex items-start">
                            <i class="fas fa-check-circle text-kailasa-gold mt-1 mr-2"></i>
                            <span>Digital products and downloads</span>
                        </div>
                        <div class="flex items-start">
                            <i class="fas fa-check-circle text-kailasa-gold mt-1 mr-2"></i>
                            <span>Physical products and sacred items</span>
                        </div>
                        <div class="flex items-start">
                            <i class="fas fa-check-circle text-kailasa-gold mt-1 mr-2"></i>
                            <span>Spiritual programs and courses</span>
                        </div>
                        <div class="flex items-start">
                            <i class="fas fa-check-circle text-kailasa-gold mt-1 mr-2"></i>
                            <span>Seva (service) offerings and events</span>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">
                        <i class="fas fa-download text-kailasa-gold mr-2"></i>
                        Digital Products
                    </h2>
                    <p>All digital offerings are non-refundable once access has been granted or download has been initiated. This includes:</p>
                    <ul class="list-disc ml-6 mt-2 space-y-1">
                        <li>Sacred texts, e-books, and PDF documents</li>
                        <li>Audio recordings and video content</li>
                        <li>Online spiritual programs and courses</li>
                        <li>Any digital downloads or streaming content</li>
                    </ul>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">
                        <i class="fas fa-box-open text-kailasa-gold mr-2"></i>
                        Physical Products
                    </h2>
                    <p>Once shipped, all physical items including books, sacred objects, and blessed materials are non-refundable. All sales are final upon shipment.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">
                        <i class="fas fa-hands-praying text-kailasa-gold mr-2"></i>
                        Spiritual Programs & Seva
                    </h2>
                    <p>Enrollment in spiritual programs, seva (service) opportunities, and event registrations are non-refundable and non-transferable under any circumstances.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">
                        <i class="fas fa-shield-alt text-kailasa-gold mr-2"></i>
                        Why This Policy Exists
                    </h2>
                    <p>This policy protects the integrity of our spiritual offerings and ensures fair access for all devotees. Once spiritual content is accessed or sacred items are blessed and shipped, the exchange is complete and cannot be undone.</p>
                    <p class="mt-3">We do not offer refunds for any reason, including but not limited to:</p>
                    <ul class="list-disc ml-6 mt-2 space-y-1">
                        <li>Change of heart or mind</li>
                        <li>Scheduling conflicts or personal circumstances</li>
                        <li>Technical difficulties on your device or network</li>
                        <li>Expectations not met</li>
                    </ul>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">
                        <i class="fas fa-credit-card text-kailasa-gold mr-2"></i>
                        Important: Chargeback Policy
                    </h2>
                    <p class="mb-3">By making a purchase, you agree not to dispute the transaction with your bank or credit card company. <strong>Initiating a chargeback is strictly prohibited</strong> and considered a violation of these terms.</p>
                    <p>Payment disputes should be directed to our customer service team first. Unauthorized chargebacks may result in account suspension and potential legal action to recover costs and damages.</p>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">
                        <i class="fas fa-life-ring text-kailasa-gold mr-2"></i>
                        We're Here to Help
                    </h2>
                    <p class="mb-3">While we cannot offer refunds, we are committed to your satisfaction and spiritual journey:</p>
                    <ul class="list-disc ml-6 space-y-2">
                        <li><strong>Technical Support:</strong> If you experience any technical difficulties accessing digital content, please contact us immediately. We will work diligently to resolve any access issues.</li>
                        <li><strong>Questions Before Purchase:</strong> We encourage you to reach out with any questions or concerns before making a purchase. Our team is here to help you make an informed decision.</li>
                        <li><strong>Product Information:</strong> All product pages contain detailed descriptions. Please review them carefully before purchasing.</li>
                    </ul>
                </section>

                <section>
                    <h2 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">
                        <i class="fas fa-envelope text-kailasa-gold mr-2"></i>
                        Contact Our Support Team
                    </h2>
                    <p class="mb-3">Before making a purchase, please ensure you fully understand this policy. If you have any questions or concerns:</p>
                    <div class="bg-kailasa-cream rounded-lg p-4 space-y-2">
                        <p><strong>Email:</strong> <a href="mailto:support@jeevanmukthi.com" class="text-kailasa-gold hover:underline font-bold">support@jeevanmukthi.com</a></p>
                        <p><strong>Phone:</strong> <a href="tel:+17138321213" class="text-kailasa-gold hover:underline font-bold">+1 713 832 1213</a></p>
                        <p class="text-sm text-gray-600 mt-2">We typically respond within 24-48 hours</p>
                    </div>
                </section>

                <div class="bg-gradient-to-r from-kailasa-cream to-kailasa-lotus border-2 border-kailasa-gold rounded-xl p-8 mt-8 text-center">
                    <i class="fas fa-om text-4xl text-kailasa-burgundy mb-4"></i>
                    <h3 class="heading-font text-2xl font-bold text-kailasa-burgundy mb-3">
                        Our Sacred Commitment
                    </h3>
                    <p class="text-base leading-relaxed">
                        While all sales are final, we are deeply committed to your spiritual growth and satisfaction. Every product and service we offer is blessed with the divine grace of SPH Nithyananda Paramashivam and designed to support your journey toward enlightenment.
                    </p>
                    <p class="mt-4 text-base font-semibold text-kailasa-burgundy">
                        We welcome your questions and are honored to serve you. Please don't hesitate to reach out before making any purchase.
                    </p>
                    <p class="mt-3 text-sm italic text-gray-600">
                        🙏 Nithyanandam 🙏
                    </p>
                </div>
            </div>
        </div>
    </div>
  `}const Xe=new vt,Da=Object.assign({"/src/index.tsx":h});let kt=!1;for(const[,e]of Object.entries(Da))e&&(Xe.all("*",t=>{let a;try{a=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,a)}),Xe.notFound(t=>{let a;try{a=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,a)}),kt=!0);if(!kt)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");export{Xe as default};
