const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Reader-v7Esd28f.js","assets/Reader-BEHUn5zE.css"])))=>i.map(i=>d[i]);
(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))o(h);new MutationObserver(h=>{for(const d of h)if(d.type==="childList")for(const w of d.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&o(w)}).observe(document,{childList:!0,subtree:!0});function f(h){const d={};return h.integrity&&(d.integrity=h.integrity),h.referrerPolicy&&(d.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?d.credentials="include":h.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function o(h){if(h.ep)return;h.ep=!0;const d=f(h);fetch(h.href,d)}})();var Uo={exports:{}},Ol={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yh;function Wy(){if(Yh)return Ol;Yh=1;var r=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function f(o,h,d){var w=null;if(d!==void 0&&(w=""+d),h.key!==void 0&&(w=""+h.key),"key"in h){d={};for(var x in h)x!=="key"&&(d[x]=h[x])}else d=h;return h=d.ref,{$$typeof:r,type:o,key:w,ref:h!==void 0?h:null,props:d}}return Ol.Fragment=c,Ol.jsx=f,Ol.jsxs=f,Ol}var qh;function Fy(){return qh||(qh=1,Uo.exports=Wy()),Uo.exports}var A=Fy(),Ro={exports:{}},Ml={},Oo={exports:{}},Mo={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xh;function $y(){return Xh||(Xh=1,function(r){function c(O,G){var P=O.length;O.push(G);e:for(;0<P;){var ge=P-1>>>1,g=O[ge];if(0<h(g,G))O[ge]=G,O[P]=g,P=ge;else break e}}function f(O){return O.length===0?null:O[0]}function o(O){if(O.length===0)return null;var G=O[0],P=O.pop();if(P!==G){O[0]=P;e:for(var ge=0,g=O.length,j=g>>>1;ge<j;){var Q=2*(ge+1)-1,H=O[Q],W=Q+1,oe=O[W];if(0>h(H,P))W<g&&0>h(oe,H)?(O[ge]=oe,O[W]=P,ge=W):(O[ge]=H,O[Q]=P,ge=Q);else if(W<g&&0>h(oe,P))O[ge]=oe,O[W]=P,ge=W;else break e}}return G}function h(O,G){var P=O.sortIndex-G.sortIndex;return P!==0?P:O.id-G.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;r.unstable_now=function(){return d.now()}}else{var w=Date,x=w.now();r.unstable_now=function(){return w.now()-x}}var v=[],m=[],k=1,L=null,R=3,q=!1,z=!1,Y=!1,X=!1,B=typeof setTimeout=="function"?setTimeout:null,Z=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function te(O){for(var G=f(m);G!==null;){if(G.callback===null)o(m);else if(G.startTime<=O)o(m),G.sortIndex=G.expirationTime,c(v,G);else break;G=f(m)}}function K(O){if(Y=!1,te(O),!z)if(f(v)!==null)z=!0,Oe||(Oe=!0,Xe());else{var G=f(m);G!==null&&Qe(K,G.startTime-O)}}var Oe=!1,Ee=-1,De=5,be=-1;function Je(){return X?!0:!(r.unstable_now()-be<De)}function ht(){if(X=!1,Oe){var O=r.unstable_now();be=O;var G=!0;try{e:{z=!1,Y&&(Y=!1,Z(Ee),Ee=-1),q=!0;var P=R;try{t:{for(te(O),L=f(v);L!==null&&!(L.expirationTime>O&&Je());){var ge=L.callback;if(typeof ge=="function"){L.callback=null,R=L.priorityLevel;var g=ge(L.expirationTime<=O);if(O=r.unstable_now(),typeof g=="function"){L.callback=g,te(O),G=!0;break t}L===f(v)&&o(v),te(O)}else o(v);L=f(v)}if(L!==null)G=!0;else{var j=f(m);j!==null&&Qe(K,j.startTime-O),G=!1}}break e}finally{L=null,R=P,q=!1}G=void 0}}finally{G?Xe():Oe=!1}}}var Xe;if(typeof N=="function")Xe=function(){N(ht)};else if(typeof MessageChannel<"u"){var kn=new MessageChannel,An=kn.port2;kn.port1.onmessage=ht,Xe=function(){An.postMessage(null)}}else Xe=function(){B(ht,0)};function Qe(O,G){Ee=B(function(){O(r.unstable_now())},G)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(O){O.callback=null},r.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):De=0<O?Math.floor(1e3/O):5},r.unstable_getCurrentPriorityLevel=function(){return R},r.unstable_next=function(O){switch(R){case 1:case 2:case 3:var G=3;break;default:G=R}var P=R;R=G;try{return O()}finally{R=P}},r.unstable_requestPaint=function(){X=!0},r.unstable_runWithPriority=function(O,G){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var P=R;R=O;try{return G()}finally{R=P}},r.unstable_scheduleCallback=function(O,G,P){var ge=r.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?ge+P:ge):P=ge,O){case 1:var g=-1;break;case 2:g=250;break;case 5:g=1073741823;break;case 4:g=1e4;break;default:g=5e3}return g=P+g,O={id:k++,callback:G,priorityLevel:O,startTime:P,expirationTime:g,sortIndex:-1},P>ge?(O.sortIndex=P,c(m,O),f(v)===null&&O===f(m)&&(Y?(Z(Ee),Ee=-1):Y=!0,Qe(K,P-ge))):(O.sortIndex=g,c(v,O),z||q||(z=!0,Oe||(Oe=!0,Xe()))),O},r.unstable_shouldYield=Je,r.unstable_wrapCallback=function(O){var G=R;return function(){var P=R;R=G;try{return O.apply(this,arguments)}finally{R=P}}}}(Mo)),Mo}var Qh;function Py(){return Qh||(Qh=1,Oo.exports=$y()),Oo.exports}var _o={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zh;function Iy(){if(Zh)return ne;Zh=1;var r=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),w=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),k=Symbol.for("react.lazy"),L=Symbol.iterator;function R(g){return g===null||typeof g!="object"?null:(g=L&&g[L]||g["@@iterator"],typeof g=="function"?g:null)}var q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},z=Object.assign,Y={};function X(g,j,Q){this.props=g,this.context=j,this.refs=Y,this.updater=Q||q}X.prototype.isReactComponent={},X.prototype.setState=function(g,j){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,j,"setState")},X.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function B(){}B.prototype=X.prototype;function Z(g,j,Q){this.props=g,this.context=j,this.refs=Y,this.updater=Q||q}var N=Z.prototype=new B;N.constructor=Z,z(N,X.prototype),N.isPureReactComponent=!0;var te=Array.isArray,K={H:null,A:null,T:null,S:null,V:null},Oe=Object.prototype.hasOwnProperty;function Ee(g,j,Q,H,W,oe){return Q=oe.ref,{$$typeof:r,type:g,key:j,ref:Q!==void 0?Q:null,props:oe}}function De(g,j){return Ee(g.type,j,void 0,void 0,void 0,g.props)}function be(g){return typeof g=="object"&&g!==null&&g.$$typeof===r}function Je(g){var j={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(Q){return j[Q]})}var ht=/\/+/g;function Xe(g,j){return typeof g=="object"&&g!==null&&g.key!=null?Je(""+g.key):j.toString(36)}function kn(){}function An(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(kn,kn):(g.status="pending",g.then(function(j){g.status==="pending"&&(g.status="fulfilled",g.value=j)},function(j){g.status==="pending"&&(g.status="rejected",g.reason=j)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function Qe(g,j,Q,H,W){var oe=typeof g;(oe==="undefined"||oe==="boolean")&&(g=null);var ee=!1;if(g===null)ee=!0;else switch(oe){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(g.$$typeof){case r:case c:ee=!0;break;case k:return ee=g._init,Qe(ee(g._payload),j,Q,H,W)}}if(ee)return W=W(g),ee=H===""?"."+Xe(g,0):H,te(W)?(Q="",ee!=null&&(Q=ee.replace(ht,"$&/")+"/"),Qe(W,j,Q,"",function(It){return It})):W!=null&&(be(W)&&(W=De(W,Q+(W.key==null||g&&g.key===W.key?"":(""+W.key).replace(ht,"$&/")+"/")+ee)),j.push(W)),1;ee=0;var nt=H===""?".":H+":";if(te(g))for(var we=0;we<g.length;we++)H=g[we],oe=nt+Xe(H,we),ee+=Qe(H,j,Q,oe,W);else if(we=R(g),typeof we=="function")for(g=we.call(g),we=0;!(H=g.next()).done;)H=H.value,oe=nt+Xe(H,we++),ee+=Qe(H,j,Q,oe,W);else if(oe==="object"){if(typeof g.then=="function")return Qe(An(g),j,Q,H,W);throw j=String(g),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return ee}function O(g,j,Q){if(g==null)return g;var H=[],W=0;return Qe(g,H,"","",function(oe){return j.call(Q,oe,W++)}),H}function G(g){if(g._status===-1){var j=g._result;j=j(),j.then(function(Q){(g._status===0||g._status===-1)&&(g._status=1,g._result=Q)},function(Q){(g._status===0||g._status===-1)&&(g._status=2,g._result=Q)}),g._status===-1&&(g._status=0,g._result=j)}if(g._status===1)return g._result.default;throw g._result}var P=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)};function ge(){}return ne.Children={map:O,forEach:function(g,j,Q){O(g,function(){j.apply(this,arguments)},Q)},count:function(g){var j=0;return O(g,function(){j++}),j},toArray:function(g){return O(g,function(j){return j})||[]},only:function(g){if(!be(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},ne.Component=X,ne.Fragment=f,ne.Profiler=h,ne.PureComponent=Z,ne.StrictMode=o,ne.Suspense=v,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=K,ne.__COMPILER_RUNTIME={__proto__:null,c:function(g){return K.H.useMemoCache(g)}},ne.cache=function(g){return function(){return g.apply(null,arguments)}},ne.cloneElement=function(g,j,Q){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var H=z({},g.props),W=g.key,oe=void 0;if(j!=null)for(ee in j.ref!==void 0&&(oe=void 0),j.key!==void 0&&(W=""+j.key),j)!Oe.call(j,ee)||ee==="key"||ee==="__self"||ee==="__source"||ee==="ref"&&j.ref===void 0||(H[ee]=j[ee]);var ee=arguments.length-2;if(ee===1)H.children=Q;else if(1<ee){for(var nt=Array(ee),we=0;we<ee;we++)nt[we]=arguments[we+2];H.children=nt}return Ee(g.type,W,void 0,void 0,oe,H)},ne.createContext=function(g){return g={$$typeof:w,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:d,_context:g},g},ne.createElement=function(g,j,Q){var H,W={},oe=null;if(j!=null)for(H in j.key!==void 0&&(oe=""+j.key),j)Oe.call(j,H)&&H!=="key"&&H!=="__self"&&H!=="__source"&&(W[H]=j[H]);var ee=arguments.length-2;if(ee===1)W.children=Q;else if(1<ee){for(var nt=Array(ee),we=0;we<ee;we++)nt[we]=arguments[we+2];W.children=nt}if(g&&g.defaultProps)for(H in ee=g.defaultProps,ee)W[H]===void 0&&(W[H]=ee[H]);return Ee(g,oe,void 0,void 0,null,W)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(g){return{$$typeof:x,render:g}},ne.isValidElement=be,ne.lazy=function(g){return{$$typeof:k,_payload:{_status:-1,_result:g},_init:G}},ne.memo=function(g,j){return{$$typeof:m,type:g,compare:j===void 0?null:j}},ne.startTransition=function(g){var j=K.T,Q={};K.T=Q;try{var H=g(),W=K.S;W!==null&&W(Q,H),typeof H=="object"&&H!==null&&typeof H.then=="function"&&H.then(ge,P)}catch(oe){P(oe)}finally{K.T=j}},ne.unstable_useCacheRefresh=function(){return K.H.useCacheRefresh()},ne.use=function(g){return K.H.use(g)},ne.useActionState=function(g,j,Q){return K.H.useActionState(g,j,Q)},ne.useCallback=function(g,j){return K.H.useCallback(g,j)},ne.useContext=function(g){return K.H.useContext(g)},ne.useDebugValue=function(){},ne.useDeferredValue=function(g,j){return K.H.useDeferredValue(g,j)},ne.useEffect=function(g,j,Q){var H=K.H;if(typeof Q=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return H.useEffect(g,j)},ne.useId=function(){return K.H.useId()},ne.useImperativeHandle=function(g,j,Q){return K.H.useImperativeHandle(g,j,Q)},ne.useInsertionEffect=function(g,j){return K.H.useInsertionEffect(g,j)},ne.useLayoutEffect=function(g,j){return K.H.useLayoutEffect(g,j)},ne.useMemo=function(g,j){return K.H.useMemo(g,j)},ne.useOptimistic=function(g,j){return K.H.useOptimistic(g,j)},ne.useReducer=function(g,j,Q){return K.H.useReducer(g,j,Q)},ne.useRef=function(g){return K.H.useRef(g)},ne.useState=function(g){return K.H.useState(g)},ne.useSyncExternalStore=function(g,j,Q){return K.H.useSyncExternalStore(g,j,Q)},ne.useTransition=function(){return K.H.useTransition()},ne.version="19.1.0",ne}var Vh;function Go(){return Vh||(Vh=1,_o.exports=Iy()),_o.exports}var zo={exports:{}},Ke={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kh;function eg(){if(Kh)return Ke;Kh=1;var r=Go();function c(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var k=2;k<arguments.length;k++)m+="&args[]="+encodeURIComponent(arguments[k])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var o={d:{f,r:function(){throw Error(c(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},h=Symbol.for("react.portal");function d(v,m,k){var L=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:L==null?null:""+L,children:v,containerInfo:m,implementation:k}}var w=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,Ke.createPortal=function(v,m){var k=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(c(299));return d(v,m,null,k)},Ke.flushSync=function(v){var m=w.T,k=o.p;try{if(w.T=null,o.p=2,v)return v()}finally{w.T=m,o.p=k,o.d.f()}},Ke.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,o.d.C(v,m))},Ke.prefetchDNS=function(v){typeof v=="string"&&o.d.D(v)},Ke.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var k=m.as,L=x(k,m.crossOrigin),R=typeof m.integrity=="string"?m.integrity:void 0,q=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;k==="style"?o.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:L,integrity:R,fetchPriority:q}):k==="script"&&o.d.X(v,{crossOrigin:L,integrity:R,fetchPriority:q,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Ke.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var k=x(m.as,m.crossOrigin);o.d.M(v,{crossOrigin:k,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&o.d.M(v)},Ke.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var k=m.as,L=x(k,m.crossOrigin);o.d.L(v,k,{crossOrigin:L,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Ke.preloadModule=function(v,m){if(typeof v=="string")if(m){var k=x(m.as,m.crossOrigin);o.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:k,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else o.d.m(v)},Ke.requestFormReset=function(v){o.d.r(v)},Ke.unstable_batchedUpdates=function(v,m){return v(m)},Ke.useFormState=function(v,m,k){return w.H.useFormState(v,m,k)},Ke.useFormStatus=function(){return w.H.useHostTransitionStatus()},Ke.version="19.1.0",Ke}var Jh;function tg(){if(Jh)return zo.exports;Jh=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(c){console.error(c)}}return r(),zo.exports=eg(),zo.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wh;function ng(){if(Wh)return Ml;Wh=1;var r=Py(),c=Go(),f=tg();function o(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function d(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function w(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(d(e)!==e)throw Error(o(188))}function v(e){var t=e.alternate;if(!t){if(t=d(e),t===null)throw Error(o(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return x(l),e;if(i===a)return x(l),t;i=i.sibling}throw Error(o(188))}if(n.return!==a.return)n=l,a=i;else{for(var u=!1,s=l.child;s;){if(s===n){u=!0,n=l,a=i;break}if(s===a){u=!0,a=l,n=i;break}s=s.sibling}if(!u){for(s=i.child;s;){if(s===n){u=!0,n=i,a=l;break}if(s===a){u=!0,a=i,n=l;break}s=s.sibling}if(!u)throw Error(o(189))}}if(n.alternate!==a)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}var k=Object.assign,L=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),q=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),Y=Symbol.for("react.strict_mode"),X=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),Z=Symbol.for("react.consumer"),N=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),Oe=Symbol.for("react.suspense_list"),Ee=Symbol.for("react.memo"),De=Symbol.for("react.lazy"),be=Symbol.for("react.activity"),Je=Symbol.for("react.memo_cache_sentinel"),ht=Symbol.iterator;function Xe(e){return e===null||typeof e!="object"?null:(e=ht&&e[ht]||e["@@iterator"],typeof e=="function"?e:null)}var kn=Symbol.for("react.client.reference");function An(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===kn?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case z:return"Fragment";case X:return"Profiler";case Y:return"StrictMode";case K:return"Suspense";case Oe:return"SuspenseList";case be:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case q:return"Portal";case N:return(e.displayName||"Context")+".Provider";case Z:return(e._context.displayName||"Context")+".Consumer";case te:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ee:return t=e.displayName||null,t!==null?t:An(e.type)||"Memo";case De:t=e._payload,e=e._init;try{return An(e(t))}catch{}}return null}var Qe=Array.isArray,O=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P={pending:!1,data:null,method:null,action:null},ge=[],g=-1;function j(e){return{current:e}}function Q(e){0>g||(e.current=ge[g],ge[g]=null,g--)}function H(e,t){g++,ge[g]=e.current,e.current=t}var W=j(null),oe=j(null),ee=j(null),nt=j(null);function we(e,t){switch(H(ee,t),H(oe,e),H(W,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?yh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=yh(t),e=gh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Q(W),H(W,e)}function It(){Q(W),Q(oe),Q(ee)}function dr(e){e.memoizedState!==null&&H(nt,e);var t=W.current,n=gh(t,e.type);t!==n&&(H(oe,e),H(W,n))}function Xl(e){oe.current===e&&(Q(W),Q(oe)),nt.current===e&&(Q(nt),Al._currentValue=P)}var mr=Object.prototype.hasOwnProperty,yr=r.unstable_scheduleCallback,gr=r.unstable_cancelCallback,Cd=r.unstable_shouldYield,Dd=r.unstable_requestPaint,At=r.unstable_now,Ud=r.unstable_getCurrentPriorityLevel,Jo=r.unstable_ImmediatePriority,Wo=r.unstable_UserBlockingPriority,Ql=r.unstable_NormalPriority,Rd=r.unstable_LowPriority,Fo=r.unstable_IdlePriority,Od=r.log,Md=r.unstable_setDisableYieldValue,za=null,at=null;function en(e){if(typeof Od=="function"&&Md(e),at&&typeof at.setStrictMode=="function")try{at.setStrictMode(za,e)}catch{}}var lt=Math.clz32?Math.clz32:jd,_d=Math.log,zd=Math.LN2;function jd(e){return e>>>=0,e===0?32:31-(_d(e)/zd|0)|0}var Zl=256,Vl=4194304;function Cn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Kl(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var s=a&134217727;return s!==0?(a=s&~i,a!==0?l=Cn(a):(u&=s,u!==0?l=Cn(u):n||(n=s&~e,n!==0&&(l=Cn(n))))):(s=a&~i,s!==0?l=Cn(s):u!==0?l=Cn(u):n||(n=a&~e,n!==0&&(l=Cn(n)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:l}function ja(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ld(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $o(){var e=Zl;return Zl<<=1,(Zl&4194048)===0&&(Zl=256),e}function Po(){var e=Vl;return Vl<<=1,(Vl&62914560)===0&&(Vl=4194304),e}function pr(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function La(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Nd(e,t,n,a,l,i){var u=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,y=e.expirationTimes,T=e.hiddenUpdates;for(n=u&~n;0<n;){var U=31-lt(n),_=1<<U;s[U]=0,y[U]=-1;var E=T[U];if(E!==null)for(T[U]=null,U=0;U<E.length;U++){var C=E[U];C!==null&&(C.lane&=-536870913)}n&=~_}a!==0&&Io(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function Io(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-lt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&4194090}function es(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-lt(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function vr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function br(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ts(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:jh(e.type))}function Bd(e,t){var n=G.p;try{return G.p=e,t()}finally{G.p=n}}var tn=Math.random().toString(36).slice(2),Ze="__reactFiber$"+tn,$e="__reactProps$"+tn,Kn="__reactContainer$"+tn,wr="__reactEvents$"+tn,Hd="__reactListeners$"+tn,Gd="__reactHandles$"+tn,ns="__reactResources$"+tn,Na="__reactMarker$"+tn;function Sr(e){delete e[Ze],delete e[$e],delete e[wr],delete e[Hd],delete e[Gd]}function Jn(e){var t=e[Ze];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Kn]||n[Ze]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=wh(e);e!==null;){if(n=e[Ze])return n;e=wh(e)}return t}e=n,n=e.parentNode}return null}function Wn(e){if(e=e[Ze]||e[Kn]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Ba(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function Fn(e){var t=e[ns];return t||(t=e[ns]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Le(e){e[Na]=!0}var as=new Set,ls={};function Dn(e,t){$n(e,t),$n(e+"Capture",t)}function $n(e,t){for(ls[e]=t,e=0;e<t.length;e++)as.add(t[e])}var Yd=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),is={},rs={};function qd(e){return mr.call(rs,e)?!0:mr.call(is,e)?!1:Yd.test(e)?rs[e]=!0:(is[e]=!0,!1)}function Jl(e,t,n){if(qd(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Wl(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function jt(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}var xr,us;function Pn(e){if(xr===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);xr=t&&t[1]||"",us=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xr+e+us}var Tr=!1;function Er(e,t){if(!e||Tr)return"";Tr=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(C){var E=C}Reflect.construct(e,[],_)}else{try{_.call()}catch(C){E=C}e.call(_.prototype)}}else{try{throw Error()}catch(C){E=C}(_=e())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(C){if(C&&E&&typeof C.stack=="string")return[C.stack,E.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],s=i[1];if(u&&s){var y=u.split(`
`),T=s.split(`
`);for(l=a=0;a<y.length&&!y[a].includes("DetermineComponentFrameRoot");)a++;for(;l<T.length&&!T[l].includes("DetermineComponentFrameRoot");)l++;if(a===y.length||l===T.length)for(a=y.length-1,l=T.length-1;1<=a&&0<=l&&y[a]!==T[l];)l--;for(;1<=a&&0<=l;a--,l--)if(y[a]!==T[l]){if(a!==1||l!==1)do if(a--,l--,0>l||y[a]!==T[l]){var U=`
`+y[a].replace(" at new "," at ");return e.displayName&&U.includes("<anonymous>")&&(U=U.replace("<anonymous>",e.displayName)),U}while(1<=a&&0<=l);break}}}finally{Tr=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Pn(n):""}function Xd(e){switch(e.tag){case 26:case 27:case 5:return Pn(e.type);case 16:return Pn("Lazy");case 13:return Pn("Suspense");case 19:return Pn("SuspenseList");case 0:case 15:return Er(e.type,!1);case 11:return Er(e.type.render,!1);case 1:return Er(e.type,!0);case 31:return Pn("Activity");default:return""}}function os(e){try{var t="";do t+=Xd(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function dt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ss(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qd(e){var t=ss(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),a=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Fl(e){e._valueTracker||(e._valueTracker=Qd(e))}function cs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=ss(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function $l(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Zd=/[\n"\\]/g;function mt(e){return e.replace(Zd,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function kr(e,t,n,a,l,i,u,s){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+dt(t)):e.value!==""+dt(t)&&(e.value=""+dt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?Ar(e,u,dt(t)):n!=null?Ar(e,u,dt(n)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+dt(s):e.removeAttribute("name")}function fs(e,t,n,a,l,i,u,s){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null))return;n=n!=null?""+dt(n):"",t=t!=null?""+dt(t):n,s||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=s?e.checked:!!a,e.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u)}function Ar(e,t,n){t==="number"&&$l(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function In(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+dt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function hs(e,t,n){if(t!=null&&(t=""+dt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+dt(n):""}function ds(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(o(92));if(Qe(a)){if(1<a.length)throw Error(o(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=dt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a)}function ea(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Vd=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ms(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Vd.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function ys(e,t,n){if(t!=null&&typeof t!="object")throw Error(o(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&ms(e,l,a)}else for(var i in t)t.hasOwnProperty(i)&&ms(e,i,t[i])}function Cr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kd=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Jd=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pl(e){return Jd.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Dr=null;function Ur(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ta=null,na=null;function gs(e){var t=Wn(e);if(t&&(e=t.stateNode)){var n=e[$e]||null;e:switch(e=t.stateNode,t.type){case"input":if(kr(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+mt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[$e]||null;if(!l)throw Error(o(90));kr(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&cs(a)}break e;case"textarea":hs(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&In(e,!!n.multiple,t,!1)}}}var Rr=!1;function ps(e,t,n){if(Rr)return e(t,n);Rr=!0;try{var a=e(t);return a}finally{if(Rr=!1,(ta!==null||na!==null)&&(Ni(),ta&&(t=ta,e=na,na=ta=null,gs(t),e)))for(t=0;t<e.length;t++)gs(e[t])}}function Ha(e,t){var n=e.stateNode;if(n===null)return null;var a=n[$e]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,t,typeof n));return n}var Lt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Or=!1;if(Lt)try{var Ga={};Object.defineProperty(Ga,"passive",{get:function(){Or=!0}}),window.addEventListener("test",Ga,Ga),window.removeEventListener("test",Ga,Ga)}catch{Or=!1}var nn=null,Mr=null,Il=null;function vs(){if(Il)return Il;var e,t=Mr,n=t.length,a,l="value"in nn?nn.value:nn.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var u=n-e;for(a=1;a<=u&&t[n-a]===l[i-a];a++);return Il=l.slice(e,1<a?1-a:void 0)}function ei(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ti(){return!0}function bs(){return!1}function Pe(e){function t(n,a,l,i,u){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ti:bs,this.isPropagationStopped=bs,this}return k(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ti)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ti)},persist:function(){},isPersistent:ti}),t}var Un={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ni=Pe(Un),Ya=k({},Un,{view:0,detail:0}),Wd=Pe(Ya),_r,zr,qa,ai=k({},Ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qa&&(qa&&e.type==="mousemove"?(_r=e.screenX-qa.screenX,zr=e.screenY-qa.screenY):zr=_r=0,qa=e),_r)},movementY:function(e){return"movementY"in e?e.movementY:zr}}),ws=Pe(ai),Fd=k({},ai,{dataTransfer:0}),$d=Pe(Fd),Pd=k({},Ya,{relatedTarget:0}),jr=Pe(Pd),Id=k({},Un,{animationName:0,elapsedTime:0,pseudoElement:0}),em=Pe(Id),tm=k({},Un,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),nm=Pe(tm),am=k({},Un,{data:0}),Ss=Pe(am),lm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},im={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function um(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rm[e])?!!t[e]:!1}function Lr(){return um}var om=k({},Ya,{key:function(e){if(e.key){var t=lm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ei(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?im[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lr,charCode:function(e){return e.type==="keypress"?ei(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ei(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sm=Pe(om),cm=k({},ai,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xs=Pe(cm),fm=k({},Ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lr}),hm=Pe(fm),dm=k({},Un,{propertyName:0,elapsedTime:0,pseudoElement:0}),mm=Pe(dm),ym=k({},ai,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gm=Pe(ym),pm=k({},Un,{newState:0,oldState:0}),vm=Pe(pm),bm=[9,13,27,32],Nr=Lt&&"CompositionEvent"in window,Xa=null;Lt&&"documentMode"in document&&(Xa=document.documentMode);var wm=Lt&&"TextEvent"in window&&!Xa,Ts=Lt&&(!Nr||Xa&&8<Xa&&11>=Xa),Es=" ",ks=!1;function As(e,t){switch(e){case"keyup":return bm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var aa=!1;function Sm(e,t){switch(e){case"compositionend":return Cs(t);case"keypress":return t.which!==32?null:(ks=!0,Es);case"textInput":return e=t.data,e===Es&&ks?null:e;default:return null}}function xm(e,t){if(aa)return e==="compositionend"||!Nr&&As(e,t)?(e=vs(),Il=Mr=nn=null,aa=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ts&&t.locale!=="ko"?null:t.data;default:return null}}var Tm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ds(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Tm[e.type]:t==="textarea"}function Us(e,t,n,a){ta?na?na.push(a):na=[a]:ta=a,t=Xi(t,"onChange"),0<t.length&&(n=new ni("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Qa=null,Za=null;function Em(e){ch(e,0)}function li(e){var t=Ba(e);if(cs(t))return e}function Rs(e,t){if(e==="change")return t}var Os=!1;if(Lt){var Br;if(Lt){var Hr="oninput"in document;if(!Hr){var Ms=document.createElement("div");Ms.setAttribute("oninput","return;"),Hr=typeof Ms.oninput=="function"}Br=Hr}else Br=!1;Os=Br&&(!document.documentMode||9<document.documentMode)}function _s(){Qa&&(Qa.detachEvent("onpropertychange",zs),Za=Qa=null)}function zs(e){if(e.propertyName==="value"&&li(Za)){var t=[];Us(t,Za,e,Ur(e)),ps(Em,t)}}function km(e,t,n){e==="focusin"?(_s(),Qa=t,Za=n,Qa.attachEvent("onpropertychange",zs)):e==="focusout"&&_s()}function Am(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return li(Za)}function Cm(e,t){if(e==="click")return li(t)}function Dm(e,t){if(e==="input"||e==="change")return li(t)}function Um(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var it=typeof Object.is=="function"?Object.is:Um;function Va(e,t){if(it(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!mr.call(t,l)||!it(e[l],t[l]))return!1}return!0}function js(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ls(e,t){var n=js(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=js(n)}}function Ns(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ns(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Bs(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=$l(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=$l(e.document)}return t}function Gr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Rm=Lt&&"documentMode"in document&&11>=document.documentMode,la=null,Yr=null,Ka=null,qr=!1;function Hs(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;qr||la==null||la!==$l(a)||(a=la,"selectionStart"in a&&Gr(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ka&&Va(Ka,a)||(Ka=a,a=Xi(Yr,"onSelect"),0<a.length&&(t=new ni("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=la)))}function Rn(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ia={animationend:Rn("Animation","AnimationEnd"),animationiteration:Rn("Animation","AnimationIteration"),animationstart:Rn("Animation","AnimationStart"),transitionrun:Rn("Transition","TransitionRun"),transitionstart:Rn("Transition","TransitionStart"),transitioncancel:Rn("Transition","TransitionCancel"),transitionend:Rn("Transition","TransitionEnd")},Xr={},Gs={};Lt&&(Gs=document.createElement("div").style,"AnimationEvent"in window||(delete ia.animationend.animation,delete ia.animationiteration.animation,delete ia.animationstart.animation),"TransitionEvent"in window||delete ia.transitionend.transition);function On(e){if(Xr[e])return Xr[e];if(!ia[e])return e;var t=ia[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Gs)return Xr[e]=t[n];return e}var Ys=On("animationend"),qs=On("animationiteration"),Xs=On("animationstart"),Om=On("transitionrun"),Mm=On("transitionstart"),_m=On("transitioncancel"),Qs=On("transitionend"),Zs=new Map,Qr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qr.push("scrollEnd");function Tt(e,t){Zs.set(e,t),Dn(t,[e])}var Vs=new WeakMap;function yt(e,t){if(typeof e=="object"&&e!==null){var n=Vs.get(e);return n!==void 0?n:(t={value:e,source:t,stack:os(t)},Vs.set(e,t),t)}return{value:e,source:t,stack:os(t)}}var gt=[],ra=0,Zr=0;function ii(){for(var e=ra,t=Zr=ra=0;t<e;){var n=gt[t];gt[t++]=null;var a=gt[t];gt[t++]=null;var l=gt[t];gt[t++]=null;var i=gt[t];if(gt[t++]=null,a!==null&&l!==null){var u=a.pending;u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l}i!==0&&Ks(n,l,i)}}function ri(e,t,n,a){gt[ra++]=e,gt[ra++]=t,gt[ra++]=n,gt[ra++]=a,Zr|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Vr(e,t,n,a){return ri(e,t,n,a),ui(e)}function ua(e,t){return ri(e,null,null,t),ui(e)}function Ks(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-lt(n),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),i):null}function ui(e){if(50<vl)throw vl=0,Pu=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var oa={};function zm(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rt(e,t,n,a){return new zm(e,t,n,a)}function Kr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Nt(e,t){var n=e.alternate;return n===null?(n=rt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Js(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function oi(e,t,n,a,l,i){var u=0;if(a=e,typeof e=="function")Kr(e)&&(u=1);else if(typeof e=="string")u=Ly(e,n,W.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case be:return e=rt(31,n,t,l),e.elementType=be,e.lanes=i,e;case z:return Mn(n.children,l,i,t);case Y:u=8,l|=24;break;case X:return e=rt(12,n,t,l|2),e.elementType=X,e.lanes=i,e;case K:return e=rt(13,n,t,l),e.elementType=K,e.lanes=i,e;case Oe:return e=rt(19,n,t,l),e.elementType=Oe,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case B:case N:u=10;break e;case Z:u=9;break e;case te:u=11;break e;case Ee:u=14;break e;case De:u=16,a=null;break e}u=29,n=Error(o(130,e===null?"null":typeof e,"")),a=null}return t=rt(u,n,t,l),t.elementType=e,t.type=a,t.lanes=i,t}function Mn(e,t,n,a){return e=rt(7,e,a,t),e.lanes=n,e}function Jr(e,t,n){return e=rt(6,e,null,t),e.lanes=n,e}function Wr(e,t,n){return t=rt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var sa=[],ca=0,si=null,ci=0,pt=[],vt=0,_n=null,Bt=1,Ht="";function zn(e,t){sa[ca++]=ci,sa[ca++]=si,si=e,ci=t}function Ws(e,t,n){pt[vt++]=Bt,pt[vt++]=Ht,pt[vt++]=_n,_n=e;var a=Bt;e=Ht;var l=32-lt(a)-1;a&=~(1<<l),n+=1;var i=32-lt(t)+l;if(30<i){var u=l-l%5;i=(a&(1<<u)-1).toString(32),a>>=u,l-=u,Bt=1<<32-lt(t)+l|n<<l|a,Ht=i+e}else Bt=1<<i|n<<l|a,Ht=e}function Fr(e){e.return!==null&&(zn(e,1),Ws(e,1,0))}function $r(e){for(;e===si;)si=sa[--ca],sa[ca]=null,ci=sa[--ca],sa[ca]=null;for(;e===_n;)_n=pt[--vt],pt[vt]=null,Ht=pt[--vt],pt[vt]=null,Bt=pt[--vt],pt[vt]=null}var We=null,ke=null,ce=!1,jn=null,Ct=!1,Pr=Error(o(519));function Ln(e){var t=Error(o(418,""));throw Fa(yt(t,e)),Pr}function Fs(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Ze]=e,t[$e]=a,n){case"dialog":re("cancel",t),re("close",t);break;case"iframe":case"object":case"embed":re("load",t);break;case"video":case"audio":for(n=0;n<wl.length;n++)re(wl[n],t);break;case"source":re("error",t);break;case"img":case"image":case"link":re("error",t),re("load",t);break;case"details":re("toggle",t);break;case"input":re("invalid",t),fs(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0),Fl(t);break;case"select":re("invalid",t);break;case"textarea":re("invalid",t),ds(t,a.value,a.defaultValue,a.children),Fl(t)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||mh(t.textContent,n)?(a.popover!=null&&(re("beforetoggle",t),re("toggle",t)),a.onScroll!=null&&re("scroll",t),a.onScrollEnd!=null&&re("scrollend",t),a.onClick!=null&&(t.onclick=Qi),t=!0):t=!1,t||Ln(e)}function $s(e){for(We=e.return;We;)switch(We.tag){case 5:case 13:Ct=!1;return;case 27:case 3:Ct=!0;return;default:We=We.return}}function Ja(e){if(e!==We)return!1;if(!ce)return $s(e),ce=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||yo(e.type,e.memoizedProps)),n=!n),n&&ke&&Ln(e),$s(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){ke=kt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}ke=null}}else t===27?(t=ke,bn(e.type)?(e=bo,bo=null,ke=e):ke=t):ke=We?kt(e.stateNode.nextSibling):null;return!0}function Wa(){ke=We=null,ce=!1}function Ps(){var e=jn;return e!==null&&(tt===null?tt=e:tt.push.apply(tt,e),jn=null),e}function Fa(e){jn===null?jn=[e]:jn.push(e)}var Ir=j(null),Nn=null,Gt=null;function an(e,t,n){H(Ir,t._currentValue),t._currentValue=n}function Yt(e){e._currentValue=Ir.current,Q(Ir)}function eu(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function tu(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;e:for(;i!==null;){var s=i;i=l;for(var y=0;y<t.length;y++)if(s.context===t[y]){i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),eu(i.return,n,e),a||(u=null);break e}i=s.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(o(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),eu(u,n,e),u=null}else u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===e){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function $a(e,t,n,a){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(o(387));if(u=u.memoizedProps,u!==null){var s=l.type;it(l.pendingProps.value,u.value)||(e!==null?e.push(s):e=[s])}}else if(l===nt.current){if(u=l.alternate,u===null)throw Error(o(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Al):e=[Al])}l=l.return}e!==null&&tu(t,e,n,a),t.flags|=262144}function fi(e){for(e=e.firstContext;e!==null;){if(!it(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Bn(e){Nn=e,Gt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ve(e){return Is(Nn,e)}function hi(e,t){return Nn===null&&Bn(e),Is(e,t)}function Is(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Gt===null){if(e===null)throw Error(o(308));Gt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Gt=Gt.next=t;return n}var jm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Lm=r.unstable_scheduleCallback,Nm=r.unstable_NormalPriority,ze={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nu(){return{controller:new jm,data:new Map,refCount:0}}function Pa(e){e.refCount--,e.refCount===0&&Lm(Nm,function(){e.controller.abort()})}var Ia=null,au=0,fa=0,ha=null;function Bm(e,t){if(Ia===null){var n=Ia=[];au=0,fa=io(),ha={status:"pending",value:void 0,then:function(a){n.push(a)}}}return au++,t.then(ec,ec),t}function ec(){if(--au===0&&Ia!==null){ha!==null&&(ha.status="fulfilled");var e=Ia;Ia=null,fa=0,ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Hm(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var tc=O.S;O.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Bm(e,t),tc!==null&&tc(e,t)};var Hn=j(null);function lu(){var e=Hn.current;return e!==null?e:ve.pooledCache}function di(e,t){t===null?H(Hn,Hn.current):H(Hn,t.pool)}function nc(){var e=lu();return e===null?null:{parent:ze._currentValue,pool:e}}var el=Error(o(460)),ac=Error(o(474)),mi=Error(o(542)),iu={then:function(){}};function lc(e){return e=e.status,e==="fulfilled"||e==="rejected"}function yi(){}function ic(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(yi,yi),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,uc(e),e;default:if(typeof t.status=="string")t.then(yi,yi);else{if(e=ve,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,uc(e),e}throw tl=t,el}}var tl=null;function rc(){if(tl===null)throw Error(o(459));var e=tl;return tl=null,e}function uc(e){if(e===el||e===mi)throw Error(o(483))}var ln=!1;function ru(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function uu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function rn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function un(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(fe&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=ui(e),Ks(e,null,n),t}return ri(e,a,t,n),ui(e)}function nl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,es(e,n)}}function ou(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var su=!1;function al(){if(su){var e=ha;if(e!==null)throw e}}function ll(e,t,n,a){su=!1;var l=e.updateQueue;ln=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var y=s,T=y.next;y.next=null,u===null?i=T:u.next=T,u=y;var U=e.alternate;U!==null&&(U=U.updateQueue,s=U.lastBaseUpdate,s!==u&&(s===null?U.firstBaseUpdate=T:s.next=T,U.lastBaseUpdate=y))}if(i!==null){var _=l.baseState;u=0,U=T=y=null,s=i;do{var E=s.lane&-536870913,C=E!==s.lane;if(C?(ue&E)===E:(a&E)===E){E!==0&&E===fa&&(su=!0),U!==null&&(U=U.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var I=e,F=s;E=t;var ye=n;switch(F.tag){case 1:if(I=F.payload,typeof I=="function"){_=I.call(ye,_,E);break e}_=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=F.payload,E=typeof I=="function"?I.call(ye,_,E):I,E==null)break e;_=k({},_,E);break e;case 2:ln=!0}}E=s.callback,E!==null&&(e.flags|=64,C&&(e.flags|=8192),C=l.callbacks,C===null?l.callbacks=[E]:C.push(E))}else C={lane:E,tag:s.tag,payload:s.payload,callback:s.callback,next:null},U===null?(T=U=C,y=_):U=U.next=C,u|=E;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;C=s,s=C.next,C.next=null,l.lastBaseUpdate=C,l.shared.pending=null}}while(!0);U===null&&(y=_),l.baseState=y,l.firstBaseUpdate=T,l.lastBaseUpdate=U,i===null&&(l.shared.lanes=0),yn|=u,e.lanes=u,e.memoizedState=_}}function oc(e,t){if(typeof e!="function")throw Error(o(191,e));e.call(t)}function sc(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)oc(n[e],t)}var da=j(null),gi=j(0);function cc(e,t){e=Jt,H(gi,e),H(da,t),Jt=e|t.baseLanes}function cu(){H(gi,Jt),H(da,da.current)}function fu(){Jt=gi.current,Q(da),Q(gi)}var on=0,ae=null,de=null,Me=null,pi=!1,ma=!1,Gn=!1,vi=0,il=0,ya=null,Gm=0;function Ue(){throw Error(o(321))}function hu(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!it(e[n],t[n]))return!1;return!0}function du(e,t,n,a,l,i){return on=i,ae=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?Kc:Jc,Gn=!1,i=n(a,l),Gn=!1,ma&&(i=hc(t,n,a,l)),fc(e),i}function fc(e){O.H=Ei;var t=de!==null&&de.next!==null;if(on=0,Me=de=ae=null,pi=!1,il=0,ya=null,t)throw Error(o(300));e===null||Ne||(e=e.dependencies,e!==null&&fi(e)&&(Ne=!0))}function hc(e,t,n,a){ae=e;var l=0;do{if(ma&&(ya=null),il=0,ma=!1,25<=l)throw Error(o(301));if(l+=1,Me=de=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}O.H=Km,i=t(n,a)}while(ma);return i}function Ym(){var e=O.H,t=e.useState()[0];return t=typeof t.then=="function"?rl(t):t,e=e.useState()[0],(de!==null?de.memoizedState:null)!==e&&(ae.flags|=1024),t}function mu(){var e=vi!==0;return vi=0,e}function yu(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function gu(e){if(pi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}pi=!1}on=0,Me=de=ae=null,ma=!1,il=vi=0,ya=null}function Ie(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Me===null?ae.memoizedState=Me=e:Me=Me.next=e,Me}function _e(){if(de===null){var e=ae.alternate;e=e!==null?e.memoizedState:null}else e=de.next;var t=Me===null?ae.memoizedState:Me.next;if(t!==null)Me=t,de=e;else{if(e===null)throw ae.alternate===null?Error(o(467)):Error(o(310));de=e,e={memoizedState:de.memoizedState,baseState:de.baseState,baseQueue:de.baseQueue,queue:de.queue,next:null},Me===null?ae.memoizedState=Me=e:Me=Me.next=e}return Me}function pu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function rl(e){var t=il;return il+=1,ya===null&&(ya=[]),e=ic(ya,e,t),t=ae,(Me===null?t.memoizedState:Me.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?Kc:Jc),e}function bi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return rl(e);if(e.$$typeof===N)return Ve(e)}throw Error(o(438,String(e)))}function vu(e){var t=null,n=ae.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ae.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=pu(),ae.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Je;return t.index++,n}function qt(e,t){return typeof t=="function"?t(e):t}function wi(e){var t=_e();return bu(t,de,e)}function bu(e,t,n){var a=e.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}t.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var s=u=null,y=null,T=t,U=!1;do{var _=T.lane&-536870913;if(_!==T.lane?(ue&_)===_:(on&_)===_){var E=T.revertLane;if(E===0)y!==null&&(y=y.next={lane:0,revertLane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),_===fa&&(U=!0);else if((on&E)===E){T=T.next,E===fa&&(U=!0);continue}else _={lane:0,revertLane:T.revertLane,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null},y===null?(s=y=_,u=i):y=y.next=_,ae.lanes|=E,yn|=E;_=T.action,Gn&&n(i,_),i=T.hasEagerState?T.eagerState:n(i,_)}else E={lane:_,revertLane:T.revertLane,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null},y===null?(s=y=E,u=i):y=y.next=E,ae.lanes|=_,yn|=_;T=T.next}while(T!==null&&T!==t);if(y===null?u=i:y.next=s,!it(i,e.memoizedState)&&(Ne=!0,U&&(n=ha,n!==null)))throw n;e.memoizedState=i,e.baseState=u,e.baseQueue=y,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function wu(e){var t=_e(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var u=l=l.next;do i=e(i,u.action),u=u.next;while(u!==l);it(i,t.memoizedState)||(Ne=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function dc(e,t,n){var a=ae,l=_e(),i=ce;if(i){if(n===void 0)throw Error(o(407));n=n()}else n=t();var u=!it((de||l).memoizedState,n);u&&(l.memoizedState=n,Ne=!0),l=l.queue;var s=gc.bind(null,a,l,e);if(ul(2048,8,s,[e]),l.getSnapshot!==t||u||Me!==null&&Me.memoizedState.tag&1){if(a.flags|=2048,ga(9,Si(),yc.bind(null,a,l,n,t),null),ve===null)throw Error(o(349));i||(on&124)!==0||mc(a,t,n)}return n}function mc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ae.updateQueue,t===null?(t=pu(),ae.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function yc(e,t,n,a){t.value=n,t.getSnapshot=a,pc(t)&&vc(e)}function gc(e,t,n){return n(function(){pc(t)&&vc(e)})}function pc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!it(e,n)}catch{return!0}}function vc(e){var t=ua(e,2);t!==null&&ft(t,e,2)}function Su(e){var t=Ie();if(typeof e=="function"){var n=e;if(e=n(),Gn){en(!0);try{n()}finally{en(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:e},t}function bc(e,t,n,a){return e.baseState=n,bu(e,de,typeof a=="function"?a:qt)}function qm(e,t,n,a,l){if(Ti(e))throw Error(o(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};O.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,wc(t,i)):(i.next=n.next,t.pending=n.next=i)}}function wc(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var i=O.T,u={};O.T=u;try{var s=n(l,a),y=O.S;y!==null&&y(u,s),Sc(e,t,s)}catch(T){xu(e,t,T)}finally{O.T=i}}else try{i=n(l,a),Sc(e,t,i)}catch(T){xu(e,t,T)}}function Sc(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){xc(e,t,a)},function(a){return xu(e,t,a)}):xc(e,t,n)}function xc(e,t,n){t.status="fulfilled",t.value=n,Tc(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,wc(e,n)))}function xu(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Tc(t),t=t.next;while(t!==a)}e.action=null}function Tc(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ec(e,t){return t}function kc(e,t){if(ce){var n=ve.formState;if(n!==null){e:{var a=ae;if(ce){if(ke){t:{for(var l=ke,i=Ct;l.nodeType!==8;){if(!i){l=null;break t}if(l=kt(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){ke=kt(l.nextSibling),a=l.data==="F!";break e}}Ln(a)}a=!1}a&&(t=n[0])}}return n=Ie(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ec,lastRenderedState:t},n.queue=a,n=Qc.bind(null,ae,a),a.dispatch=n,a=Su(!1),i=Cu.bind(null,ae,!1,a.queue),a=Ie(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=qm.bind(null,ae,l,i,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Ac(e){var t=_e();return Cc(t,de,e)}function Cc(e,t,n){if(t=bu(e,t,Ec)[0],e=wi(qt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=rl(t)}catch(u){throw u===el?mi:u}else a=t;t=_e();var l=t.queue,i=l.dispatch;return n!==t.memoizedState&&(ae.flags|=2048,ga(9,Si(),Xm.bind(null,l,n),null)),[a,i,e]}function Xm(e,t){e.action=t}function Dc(e){var t=_e(),n=de;if(n!==null)return Cc(t,n,e);_e(),t=t.memoizedState,n=_e();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ga(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ae.updateQueue,t===null&&(t=pu(),ae.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Si(){return{destroy:void 0,resource:void 0}}function Uc(){return _e().memoizedState}function xi(e,t,n,a){var l=Ie();a=a===void 0?null:a,ae.flags|=e,l.memoizedState=ga(1|t,Si(),n,a)}function ul(e,t,n,a){var l=_e();a=a===void 0?null:a;var i=l.memoizedState.inst;de!==null&&a!==null&&hu(a,de.memoizedState.deps)?l.memoizedState=ga(t,i,n,a):(ae.flags|=e,l.memoizedState=ga(1|t,i,n,a))}function Rc(e,t){xi(8390656,8,e,t)}function Oc(e,t){ul(2048,8,e,t)}function Mc(e,t){return ul(4,2,e,t)}function _c(e,t){return ul(4,4,e,t)}function zc(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function jc(e,t,n){n=n!=null?n.concat([e]):null,ul(4,4,zc.bind(null,t,e),n)}function Tu(){}function Lc(e,t){var n=_e();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&hu(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Nc(e,t){var n=_e();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&hu(t,a[1]))return a[0];if(a=e(),Gn){en(!0);try{e()}finally{en(!1)}}return n.memoizedState=[a,t],a}function Eu(e,t,n){return n===void 0||(on&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=Yf(),ae.lanes|=e,yn|=e,n)}function Bc(e,t,n,a){return it(n,t)?n:da.current!==null?(e=Eu(e,n,a),it(e,t)||(Ne=!0),e):(on&42)===0?(Ne=!0,e.memoizedState=n):(e=Yf(),ae.lanes|=e,yn|=e,t)}function Hc(e,t,n,a,l){var i=G.p;G.p=i!==0&&8>i?i:8;var u=O.T,s={};O.T=s,Cu(e,!1,t,n);try{var y=l(),T=O.S;if(T!==null&&T(s,y),y!==null&&typeof y=="object"&&typeof y.then=="function"){var U=Hm(y,a);ol(e,t,U,ct(e))}else ol(e,t,a,ct(e))}catch(_){ol(e,t,{then:function(){},status:"rejected",reason:_},ct())}finally{G.p=i,O.T=u}}function Qm(){}function ku(e,t,n,a){if(e.tag!==5)throw Error(o(476));var l=Gc(e).queue;Hc(e,l,t,P,n===null?Qm:function(){return Yc(e),n(a)})}function Gc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:P,baseState:P,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:P},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Yc(e){var t=Gc(e).next.queue;ol(e,t,{},ct())}function Au(){return Ve(Al)}function qc(){return _e().memoizedState}function Xc(){return _e().memoizedState}function Zm(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ct();e=rn(n);var a=un(t,e,n);a!==null&&(ft(a,t,n),nl(a,t,n)),t={cache:nu()},e.payload=t;return}t=t.return}}function Vm(e,t,n){var a=ct();n={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Ti(e)?Zc(t,n):(n=Vr(e,t,n,a),n!==null&&(ft(n,e,a),Vc(n,t,a)))}function Qc(e,t,n){var a=ct();ol(e,t,n,a)}function ol(e,t,n,a){var l={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ti(e))Zc(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,s=i(u,n);if(l.hasEagerState=!0,l.eagerState=s,it(s,u))return ri(e,t,l,0),ve===null&&ii(),!1}catch{}finally{}if(n=Vr(e,t,l,a),n!==null)return ft(n,e,a),Vc(n,t,a),!0}return!1}function Cu(e,t,n,a){if(a={lane:2,revertLane:io(),action:a,hasEagerState:!1,eagerState:null,next:null},Ti(e)){if(t)throw Error(o(479))}else t=Vr(e,n,a,2),t!==null&&ft(t,e,2)}function Ti(e){var t=e.alternate;return e===ae||t!==null&&t===ae}function Zc(e,t){ma=pi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Vc(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,es(e,n)}}var Ei={readContext:Ve,use:bi,useCallback:Ue,useContext:Ue,useEffect:Ue,useImperativeHandle:Ue,useLayoutEffect:Ue,useInsertionEffect:Ue,useMemo:Ue,useReducer:Ue,useRef:Ue,useState:Ue,useDebugValue:Ue,useDeferredValue:Ue,useTransition:Ue,useSyncExternalStore:Ue,useId:Ue,useHostTransitionStatus:Ue,useFormState:Ue,useActionState:Ue,useOptimistic:Ue,useMemoCache:Ue,useCacheRefresh:Ue},Kc={readContext:Ve,use:bi,useCallback:function(e,t){return Ie().memoizedState=[e,t===void 0?null:t],e},useContext:Ve,useEffect:Rc,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,xi(4194308,4,zc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return xi(4194308,4,e,t)},useInsertionEffect:function(e,t){xi(4,2,e,t)},useMemo:function(e,t){var n=Ie();t=t===void 0?null:t;var a=e();if(Gn){en(!0);try{e()}finally{en(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Ie();if(n!==void 0){var l=n(t);if(Gn){en(!0);try{n(t)}finally{en(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=Vm.bind(null,ae,e),[a.memoizedState,e]},useRef:function(e){var t=Ie();return e={current:e},t.memoizedState=e},useState:function(e){e=Su(e);var t=e.queue,n=Qc.bind(null,ae,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Tu,useDeferredValue:function(e,t){var n=Ie();return Eu(n,e,t)},useTransition:function(){var e=Su(!1);return e=Hc.bind(null,ae,e.queue,!0,!1),Ie().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ae,l=Ie();if(ce){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),ve===null)throw Error(o(349));(ue&124)!==0||mc(a,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,Rc(gc.bind(null,a,i,e),[e]),a.flags|=2048,ga(9,Si(),yc.bind(null,a,i,n,t),null),n},useId:function(){var e=Ie(),t=ve.identifierPrefix;if(ce){var n=Ht,a=Bt;n=(a&~(1<<32-lt(a)-1)).toString(32)+n,t="«"+t+"R"+n,n=vi++,0<n&&(t+="H"+n.toString(32)),t+="»"}else n=Gm++,t="«"+t+"r"+n.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Au,useFormState:kc,useActionState:kc,useOptimistic:function(e){var t=Ie();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Cu.bind(null,ae,!0,n),n.dispatch=t,[e,t]},useMemoCache:vu,useCacheRefresh:function(){return Ie().memoizedState=Zm.bind(null,ae)}},Jc={readContext:Ve,use:bi,useCallback:Lc,useContext:Ve,useEffect:Oc,useImperativeHandle:jc,useInsertionEffect:Mc,useLayoutEffect:_c,useMemo:Nc,useReducer:wi,useRef:Uc,useState:function(){return wi(qt)},useDebugValue:Tu,useDeferredValue:function(e,t){var n=_e();return Bc(n,de.memoizedState,e,t)},useTransition:function(){var e=wi(qt)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:rl(e),t]},useSyncExternalStore:dc,useId:qc,useHostTransitionStatus:Au,useFormState:Ac,useActionState:Ac,useOptimistic:function(e,t){var n=_e();return bc(n,de,e,t)},useMemoCache:vu,useCacheRefresh:Xc},Km={readContext:Ve,use:bi,useCallback:Lc,useContext:Ve,useEffect:Oc,useImperativeHandle:jc,useInsertionEffect:Mc,useLayoutEffect:_c,useMemo:Nc,useReducer:wu,useRef:Uc,useState:function(){return wu(qt)},useDebugValue:Tu,useDeferredValue:function(e,t){var n=_e();return de===null?Eu(n,e,t):Bc(n,de.memoizedState,e,t)},useTransition:function(){var e=wu(qt)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:rl(e),t]},useSyncExternalStore:dc,useId:qc,useHostTransitionStatus:Au,useFormState:Dc,useActionState:Dc,useOptimistic:function(e,t){var n=_e();return de!==null?bc(n,de,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:vu,useCacheRefresh:Xc},pa=null,sl=0;function ki(e){var t=sl;return sl+=1,pa===null&&(pa=[]),ic(pa,e,t)}function cl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ai(e,t){throw t.$$typeof===L?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Wc(e){var t=e._init;return t(e._payload)}function Fc(e){function t(b,p){if(e){var S=b.deletions;S===null?(b.deletions=[p],b.flags|=16):S.push(p)}}function n(b,p){if(!e)return null;for(;p!==null;)t(b,p),p=p.sibling;return null}function a(b){for(var p=new Map;b!==null;)b.key!==null?p.set(b.key,b):p.set(b.index,b),b=b.sibling;return p}function l(b,p){return b=Nt(b,p),b.index=0,b.sibling=null,b}function i(b,p,S){return b.index=S,e?(S=b.alternate,S!==null?(S=S.index,S<p?(b.flags|=67108866,p):S):(b.flags|=67108866,p)):(b.flags|=1048576,p)}function u(b){return e&&b.alternate===null&&(b.flags|=67108866),b}function s(b,p,S,M){return p===null||p.tag!==6?(p=Jr(S,b.mode,M),p.return=b,p):(p=l(p,S),p.return=b,p)}function y(b,p,S,M){var V=S.type;return V===z?U(b,p,S.props.children,M,S.key):p!==null&&(p.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===De&&Wc(V)===p.type)?(p=l(p,S.props),cl(p,S),p.return=b,p):(p=oi(S.type,S.key,S.props,null,b.mode,M),cl(p,S),p.return=b,p)}function T(b,p,S,M){return p===null||p.tag!==4||p.stateNode.containerInfo!==S.containerInfo||p.stateNode.implementation!==S.implementation?(p=Wr(S,b.mode,M),p.return=b,p):(p=l(p,S.children||[]),p.return=b,p)}function U(b,p,S,M,V){return p===null||p.tag!==7?(p=Mn(S,b.mode,M,V),p.return=b,p):(p=l(p,S),p.return=b,p)}function _(b,p,S){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=Jr(""+p,b.mode,S),p.return=b,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case R:return S=oi(p.type,p.key,p.props,null,b.mode,S),cl(S,p),S.return=b,S;case q:return p=Wr(p,b.mode,S),p.return=b,p;case De:var M=p._init;return p=M(p._payload),_(b,p,S)}if(Qe(p)||Xe(p))return p=Mn(p,b.mode,S,null),p.return=b,p;if(typeof p.then=="function")return _(b,ki(p),S);if(p.$$typeof===N)return _(b,hi(b,p),S);Ai(b,p)}return null}function E(b,p,S,M){var V=p!==null?p.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return V!==null?null:s(b,p,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case R:return S.key===V?y(b,p,S,M):null;case q:return S.key===V?T(b,p,S,M):null;case De:return V=S._init,S=V(S._payload),E(b,p,S,M)}if(Qe(S)||Xe(S))return V!==null?null:U(b,p,S,M,null);if(typeof S.then=="function")return E(b,p,ki(S),M);if(S.$$typeof===N)return E(b,p,hi(b,S),M);Ai(b,S)}return null}function C(b,p,S,M,V){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return b=b.get(S)||null,s(p,b,""+M,V);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case R:return b=b.get(M.key===null?S:M.key)||null,y(p,b,M,V);case q:return b=b.get(M.key===null?S:M.key)||null,T(p,b,M,V);case De:var le=M._init;return M=le(M._payload),C(b,p,S,M,V)}if(Qe(M)||Xe(M))return b=b.get(S)||null,U(p,b,M,V,null);if(typeof M.then=="function")return C(b,p,S,ki(M),V);if(M.$$typeof===N)return C(b,p,S,hi(p,M),V);Ai(p,M)}return null}function I(b,p,S,M){for(var V=null,le=null,J=p,$=p=0,He=null;J!==null&&$<S.length;$++){J.index>$?(He=J,J=null):He=J.sibling;var se=E(b,J,S[$],M);if(se===null){J===null&&(J=He);break}e&&J&&se.alternate===null&&t(b,J),p=i(se,p,$),le===null?V=se:le.sibling=se,le=se,J=He}if($===S.length)return n(b,J),ce&&zn(b,$),V;if(J===null){for(;$<S.length;$++)J=_(b,S[$],M),J!==null&&(p=i(J,p,$),le===null?V=J:le.sibling=J,le=J);return ce&&zn(b,$),V}for(J=a(J);$<S.length;$++)He=C(J,b,$,S[$],M),He!==null&&(e&&He.alternate!==null&&J.delete(He.key===null?$:He.key),p=i(He,p,$),le===null?V=He:le.sibling=He,le=He);return e&&J.forEach(function(En){return t(b,En)}),ce&&zn(b,$),V}function F(b,p,S,M){if(S==null)throw Error(o(151));for(var V=null,le=null,J=p,$=p=0,He=null,se=S.next();J!==null&&!se.done;$++,se=S.next()){J.index>$?(He=J,J=null):He=J.sibling;var En=E(b,J,se.value,M);if(En===null){J===null&&(J=He);break}e&&J&&En.alternate===null&&t(b,J),p=i(En,p,$),le===null?V=En:le.sibling=En,le=En,J=He}if(se.done)return n(b,J),ce&&zn(b,$),V;if(J===null){for(;!se.done;$++,se=S.next())se=_(b,se.value,M),se!==null&&(p=i(se,p,$),le===null?V=se:le.sibling=se,le=se);return ce&&zn(b,$),V}for(J=a(J);!se.done;$++,se=S.next())se=C(J,b,$,se.value,M),se!==null&&(e&&se.alternate!==null&&J.delete(se.key===null?$:se.key),p=i(se,p,$),le===null?V=se:le.sibling=se,le=se);return e&&J.forEach(function(Jy){return t(b,Jy)}),ce&&zn(b,$),V}function ye(b,p,S,M){if(typeof S=="object"&&S!==null&&S.type===z&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case R:e:{for(var V=S.key;p!==null;){if(p.key===V){if(V=S.type,V===z){if(p.tag===7){n(b,p.sibling),M=l(p,S.props.children),M.return=b,b=M;break e}}else if(p.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===De&&Wc(V)===p.type){n(b,p.sibling),M=l(p,S.props),cl(M,S),M.return=b,b=M;break e}n(b,p);break}else t(b,p);p=p.sibling}S.type===z?(M=Mn(S.props.children,b.mode,M,S.key),M.return=b,b=M):(M=oi(S.type,S.key,S.props,null,b.mode,M),cl(M,S),M.return=b,b=M)}return u(b);case q:e:{for(V=S.key;p!==null;){if(p.key===V)if(p.tag===4&&p.stateNode.containerInfo===S.containerInfo&&p.stateNode.implementation===S.implementation){n(b,p.sibling),M=l(p,S.children||[]),M.return=b,b=M;break e}else{n(b,p);break}else t(b,p);p=p.sibling}M=Wr(S,b.mode,M),M.return=b,b=M}return u(b);case De:return V=S._init,S=V(S._payload),ye(b,p,S,M)}if(Qe(S))return I(b,p,S,M);if(Xe(S)){if(V=Xe(S),typeof V!="function")throw Error(o(150));return S=V.call(S),F(b,p,S,M)}if(typeof S.then=="function")return ye(b,p,ki(S),M);if(S.$$typeof===N)return ye(b,p,hi(b,S),M);Ai(b,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,p!==null&&p.tag===6?(n(b,p.sibling),M=l(p,S),M.return=b,b=M):(n(b,p),M=Jr(S,b.mode,M),M.return=b,b=M),u(b)):n(b,p)}return function(b,p,S,M){try{sl=0;var V=ye(b,p,S,M);return pa=null,V}catch(J){if(J===el||J===mi)throw J;var le=rt(29,J,null,b.mode);return le.lanes=M,le.return=b,le}finally{}}}var va=Fc(!0),$c=Fc(!1),bt=j(null),Dt=null;function sn(e){var t=e.alternate;H(je,je.current&1),H(bt,e),Dt===null&&(t===null||da.current!==null||t.memoizedState!==null)&&(Dt=e)}function Pc(e){if(e.tag===22){if(H(je,je.current),H(bt,e),Dt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Dt=e)}}else cn()}function cn(){H(je,je.current),H(bt,bt.current)}function Xt(e){Q(bt),Dt===e&&(Dt=null),Q(je)}var je=j(0);function Ci(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||vo(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Du(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:k({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Uu={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=ct(),l=rn(a);l.payload=t,n!=null&&(l.callback=n),t=un(e,l,a),t!==null&&(ft(t,e,a),nl(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=ct(),l=rn(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=un(e,l,a),t!==null&&(ft(t,e,a),nl(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ct(),a=rn(n);a.tag=2,t!=null&&(a.callback=t),t=un(e,a,n),t!==null&&(ft(t,e,n),nl(t,e,n))}};function Ic(e,t,n,a,l,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,u):t.prototype&&t.prototype.isPureReactComponent?!Va(n,a)||!Va(l,i):!0}function ef(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Uu.enqueueReplaceState(t,t.state,null)}function Yn(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=k({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}var Di=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function tf(e){Di(e)}function nf(e){console.error(e)}function af(e){Di(e)}function Ui(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function lf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Ru(e,t,n){return n=rn(n),n.tag=3,n.payload={element:null},n.callback=function(){Ui(e,t)},n}function rf(e){return e=rn(e),e.tag=3,e}function uf(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){lf(t,n,a)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){lf(t,n,a),typeof l!="function"&&(gn===null?gn=new Set([this]):gn.add(this));var s=a.stack;this.componentDidCatch(a.value,{componentStack:s!==null?s:""})})}function Jm(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&$a(t,n,l,!0),n=bt.current,n!==null){switch(n.tag){case 13:return Dt===null?eo():n.alternate===null&&Ae===0&&(Ae=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===iu?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),no(e,a,l)),!1;case 22:return n.flags|=65536,a===iu?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),no(e,a,l)),!1}throw Error(o(435,n.tag))}return no(e,a,l),eo(),!1}if(ce)return t=bt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Pr&&(e=Error(o(422),{cause:a}),Fa(yt(e,n)))):(a!==Pr&&(t=Error(o(423),{cause:a}),Fa(yt(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=yt(a,n),l=Ru(e.stateNode,a,l),ou(e,l),Ae!==4&&(Ae=2)),!1;var i=Error(o(520),{cause:a});if(i=yt(i,n),pl===null?pl=[i]:pl.push(i),Ae!==4&&(Ae=2),t===null)return!0;a=yt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=Ru(n.stateNode,a,e),ou(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(gn===null||!gn.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=rf(l),uf(l,e,n,a),ou(n,l),!1}n=n.return}while(n!==null);return!1}var of=Error(o(461)),Ne=!1;function Ge(e,t,n,a){t.child=e===null?$c(t,null,n,a):va(t,e.child,n,a)}function sf(e,t,n,a,l){n=n.render;var i=t.ref;if("ref"in a){var u={};for(var s in a)s!=="ref"&&(u[s]=a[s])}else u=a;return Bn(t),a=du(e,t,n,u,i,l),s=mu(),e!==null&&!Ne?(yu(e,t,l),Qt(e,t,l)):(ce&&s&&Fr(t),t.flags|=1,Ge(e,t,a,l),t.child)}function cf(e,t,n,a,l){if(e===null){var i=n.type;return typeof i=="function"&&!Kr(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,ff(e,t,i,a,l)):(e=oi(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Bu(e,l)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:Va,n(u,a)&&e.ref===t.ref)return Qt(e,t,l)}return t.flags|=1,e=Nt(i,a),e.ref=t.ref,e.return=t,t.child=e}function ff(e,t,n,a,l){if(e!==null){var i=e.memoizedProps;if(Va(i,a)&&e.ref===t.ref)if(Ne=!1,t.pendingProps=a=i,Bu(e,l))(e.flags&131072)!==0&&(Ne=!0);else return t.lanes=e.lanes,Qt(e,t,l)}return Ou(e,t,n,a,l)}function hf(e,t,n){var a=t.pendingProps,l=a.children,i=e!==null?e.memoizedState:null;if(a.mode==="hidden"){if((t.flags&128)!==0){if(a=i!==null?i.baseLanes|n:n,e!==null){for(l=t.child=e.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;t.childLanes=i&~a}else t.childLanes=0,t.child=null;return df(e,t,a,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&di(t,i!==null?i.cachePool:null),i!==null?cc(t,i):cu(),Pc(t);else return t.lanes=t.childLanes=536870912,df(e,t,i!==null?i.baseLanes|n:n,n)}else i!==null?(di(t,i.cachePool),cc(t,i),cn(),t.memoizedState=null):(e!==null&&di(t,null),cu(),cn());return Ge(e,t,l,n),t.child}function df(e,t,n,a){var l=lu();return l=l===null?null:{parent:ze._currentValue,pool:l},t.memoizedState={baseLanes:n,cachePool:l},e!==null&&di(t,null),cu(),Pc(t),e!==null&&$a(e,t,a,!0),null}function Ri(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ou(e,t,n,a,l){return Bn(t),n=du(e,t,n,a,void 0,l),a=mu(),e!==null&&!Ne?(yu(e,t,l),Qt(e,t,l)):(ce&&a&&Fr(t),t.flags|=1,Ge(e,t,n,l),t.child)}function mf(e,t,n,a,l,i){return Bn(t),t.updateQueue=null,n=hc(t,a,n,l),fc(e),a=mu(),e!==null&&!Ne?(yu(e,t,i),Qt(e,t,i)):(ce&&a&&Fr(t),t.flags|=1,Ge(e,t,n,i),t.child)}function yf(e,t,n,a,l){if(Bn(t),t.stateNode===null){var i=oa,u=n.contextType;typeof u=="object"&&u!==null&&(i=Ve(u)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Uu,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},ru(t),u=n.contextType,i.context=typeof u=="object"&&u!==null?Ve(u):oa,i.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Du(t,n,u,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Uu.enqueueReplaceState(i,i.state,null),ll(t,a,i,l),al(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var s=t.memoizedProps,y=Yn(n,s);i.props=y;var T=i.context,U=n.contextType;u=oa,typeof U=="object"&&U!==null&&(u=Ve(U));var _=n.getDerivedStateFromProps;U=typeof _=="function"||typeof i.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,U||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s||T!==u)&&ef(t,i,a,u),ln=!1;var E=t.memoizedState;i.state=E,ll(t,a,i,l),al(),T=t.memoizedState,s||E!==T||ln?(typeof _=="function"&&(Du(t,n,_,a),T=t.memoizedState),(y=ln||Ic(t,n,y,a,E,T,u))?(U||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=T),i.props=a,i.state=T,i.context=u,a=y):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,uu(e,t),u=t.memoizedProps,U=Yn(n,u),i.props=U,_=t.pendingProps,E=i.context,T=n.contextType,y=oa,typeof T=="object"&&T!==null&&(y=Ve(T)),s=n.getDerivedStateFromProps,(T=typeof s=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==_||E!==y)&&ef(t,i,a,y),ln=!1,E=t.memoizedState,i.state=E,ll(t,a,i,l),al();var C=t.memoizedState;u!==_||E!==C||ln||e!==null&&e.dependencies!==null&&fi(e.dependencies)?(typeof s=="function"&&(Du(t,n,s,a),C=t.memoizedState),(U=ln||Ic(t,n,U,a,E,C,y)||e!==null&&e.dependencies!==null&&fi(e.dependencies))?(T||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,C,y),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,C,y)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&E===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&E===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=C),i.props=a,i.state=C,i.context=y,a=U):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&E===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&E===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,Ri(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=va(t,e.child,null,l),t.child=va(t,null,n,l)):Ge(e,t,n,l),t.memoizedState=i.state,e=t.child):e=Qt(e,t,l),e}function gf(e,t,n,a){return Wa(),t.flags|=256,Ge(e,t,n,a),t.child}var Mu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _u(e){return{baseLanes:e,cachePool:nc()}}function zu(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=wt),e}function pf(e,t,n){var a=t.pendingProps,l=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(je.current&2)!==0),u&&(l=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(ce){if(l?sn(t):cn(),ce){var s=ke,y;if(y=s){e:{for(y=s,s=Ct;y.nodeType!==8;){if(!s){s=null;break e}if(y=kt(y.nextSibling),y===null){s=null;break e}}s=y}s!==null?(t.memoizedState={dehydrated:s,treeContext:_n!==null?{id:Bt,overflow:Ht}:null,retryLane:536870912,hydrationErrors:null},y=rt(18,null,null,0),y.stateNode=s,y.return=t,t.child=y,We=t,ke=null,y=!0):y=!1}y||Ln(t)}if(s=t.memoizedState,s!==null&&(s=s.dehydrated,s!==null))return vo(s)?t.lanes=32:t.lanes=536870912,null;Xt(t)}return s=a.children,a=a.fallback,l?(cn(),l=t.mode,s=Oi({mode:"hidden",children:s},l),a=Mn(a,l,n,null),s.return=t,a.return=t,s.sibling=a,t.child=s,l=t.child,l.memoizedState=_u(n),l.childLanes=zu(e,u,n),t.memoizedState=Mu,a):(sn(t),ju(t,s))}if(y=e.memoizedState,y!==null&&(s=y.dehydrated,s!==null)){if(i)t.flags&256?(sn(t),t.flags&=-257,t=Lu(e,t,n)):t.memoizedState!==null?(cn(),t.child=e.child,t.flags|=128,t=null):(cn(),l=a.fallback,s=t.mode,a=Oi({mode:"visible",children:a.children},s),l=Mn(l,s,n,null),l.flags|=2,a.return=t,l.return=t,a.sibling=l,t.child=a,va(t,e.child,null,n),a=t.child,a.memoizedState=_u(n),a.childLanes=zu(e,u,n),t.memoizedState=Mu,t=l);else if(sn(t),vo(s)){if(u=s.nextSibling&&s.nextSibling.dataset,u)var T=u.dgst;u=T,a=Error(o(419)),a.stack="",a.digest=u,Fa({value:a,source:null,stack:null}),t=Lu(e,t,n)}else if(Ne||$a(e,t,n,!1),u=(n&e.childLanes)!==0,Ne||u){if(u=ve,u!==null&&(a=n&-n,a=(a&42)!==0?1:vr(a),a=(a&(u.suspendedLanes|n))!==0?0:a,a!==0&&a!==y.retryLane))throw y.retryLane=a,ua(e,a),ft(u,e,a),of;s.data==="$?"||eo(),t=Lu(e,t,n)}else s.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=y.treeContext,ke=kt(s.nextSibling),We=t,ce=!0,jn=null,Ct=!1,e!==null&&(pt[vt++]=Bt,pt[vt++]=Ht,pt[vt++]=_n,Bt=e.id,Ht=e.overflow,_n=t),t=ju(t,a.children),t.flags|=4096);return t}return l?(cn(),l=a.fallback,s=t.mode,y=e.child,T=y.sibling,a=Nt(y,{mode:"hidden",children:a.children}),a.subtreeFlags=y.subtreeFlags&65011712,T!==null?l=Nt(T,l):(l=Mn(l,s,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,a=l,l=t.child,s=e.child.memoizedState,s===null?s=_u(n):(y=s.cachePool,y!==null?(T=ze._currentValue,y=y.parent!==T?{parent:T,pool:T}:y):y=nc(),s={baseLanes:s.baseLanes|n,cachePool:y}),l.memoizedState=s,l.childLanes=zu(e,u,n),t.memoizedState=Mu,a):(sn(t),n=e.child,e=n.sibling,n=Nt(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=n,t.memoizedState=null,n)}function ju(e,t){return t=Oi({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Oi(e,t){return e=rt(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Lu(e,t,n){return va(t,e.child,null,n),e=ju(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function vf(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),eu(e.return,t,n)}function Nu(e,t,n,a,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=l)}function bf(e,t,n){var a=t.pendingProps,l=a.revealOrder,i=a.tail;if(Ge(e,t,a.children,n),a=je.current,(a&2)!==0)a=a&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&vf(e,n,t);else if(e.tag===19)vf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}a&=1}switch(H(je,a),l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Ci(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Nu(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Ci(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Nu(t,!0,n,null,i);break;case"together":Nu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Qt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),yn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if($a(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Nt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Nt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Bu(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&fi(e)))}function Wm(e,t,n){switch(t.tag){case 3:we(t,t.stateNode.containerInfo),an(t,ze,e.memoizedState.cache),Wa();break;case 27:case 5:dr(t);break;case 4:we(t,t.stateNode.containerInfo);break;case 10:an(t,t.type,t.memoizedProps.value);break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(sn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?pf(e,t,n):(sn(t),e=Qt(e,t,n),e!==null?e.sibling:null);sn(t);break;case 19:var l=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||($a(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return bf(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),H(je,je.current),a)break;return null;case 22:case 23:return t.lanes=0,hf(e,t,n);case 24:an(t,ze,e.memoizedState.cache)}return Qt(e,t,n)}function wf(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ne=!0;else{if(!Bu(e,n)&&(t.flags&128)===0)return Ne=!1,Wm(e,t,n);Ne=(e.flags&131072)!==0}else Ne=!1,ce&&(t.flags&1048576)!==0&&Ws(t,ci,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var a=t.elementType,l=a._init;if(a=l(a._payload),t.type=a,typeof a=="function")Kr(a)?(e=Yn(a,e),t.tag=1,t=yf(null,t,a,e,n)):(t.tag=0,t=Ou(null,t,a,e,n));else{if(a!=null){if(l=a.$$typeof,l===te){t.tag=11,t=sf(null,t,a,e,n);break e}else if(l===Ee){t.tag=14,t=cf(null,t,a,e,n);break e}}throw t=An(a)||a,Error(o(306,t,""))}}return t;case 0:return Ou(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Yn(a,t.pendingProps),yf(e,t,a,l,n);case 3:e:{if(we(t,t.stateNode.containerInfo),e===null)throw Error(o(387));a=t.pendingProps;var i=t.memoizedState;l=i.element,uu(e,t),ll(t,a,null,n);var u=t.memoizedState;if(a=u.cache,an(t,ze,a),a!==i.cache&&tu(t,[ze],n,!0),al(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=gf(e,t,a,n);break e}else if(a!==l){l=yt(Error(o(424)),t),Fa(l),t=gf(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ke=kt(e.firstChild),We=t,ce=!0,jn=null,Ct=!0,n=$c(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Wa(),a===l){t=Qt(e,t,n);break e}Ge(e,t,a,n)}t=t.child}return t;case 26:return Ri(e,t),e===null?(n=Eh(t.type,null,t.pendingProps,null))?t.memoizedState=n:ce||(n=t.type,e=t.pendingProps,a=Zi(ee.current).createElement(n),a[Ze]=t,a[$e]=e,qe(a,n,e),Le(a),t.stateNode=a):t.memoizedState=Eh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return dr(t),e===null&&ce&&(a=t.stateNode=Sh(t.type,t.pendingProps,ee.current),We=t,Ct=!0,l=ke,bn(t.type)?(bo=l,ke=kt(a.firstChild)):ke=l),Ge(e,t,t.pendingProps.children,n),Ri(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ce&&((l=a=ke)&&(a=Ty(a,t.type,t.pendingProps,Ct),a!==null?(t.stateNode=a,We=t,ke=kt(a.firstChild),Ct=!1,l=!0):l=!1),l||Ln(t)),dr(t),l=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,a=i.children,yo(l,i)?a=null:u!==null&&yo(l,u)&&(t.flags|=32),t.memoizedState!==null&&(l=du(e,t,Ym,null,null,n),Al._currentValue=l),Ri(e,t),Ge(e,t,a,n),t.child;case 6:return e===null&&ce&&((e=n=ke)&&(n=Ey(n,t.pendingProps,Ct),n!==null?(t.stateNode=n,We=t,ke=null,e=!0):e=!1),e||Ln(t)),null;case 13:return pf(e,t,n);case 4:return we(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=va(t,null,a,n):Ge(e,t,a,n),t.child;case 11:return sf(e,t,t.type,t.pendingProps,n);case 7:return Ge(e,t,t.pendingProps,n),t.child;case 8:return Ge(e,t,t.pendingProps.children,n),t.child;case 12:return Ge(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,an(t,t.type,a.value),Ge(e,t,a.children,n),t.child;case 9:return l=t.type._context,a=t.pendingProps.children,Bn(t),l=Ve(l),a=a(l),t.flags|=1,Ge(e,t,a,n),t.child;case 14:return cf(e,t,t.type,t.pendingProps,n);case 15:return ff(e,t,t.type,t.pendingProps,n);case 19:return bf(e,t,n);case 31:return a=t.pendingProps,n=t.mode,a={mode:a.mode,children:a.children},e===null?(n=Oi(a,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=Nt(e.child,a),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return hf(e,t,n);case 24:return Bn(t),a=Ve(ze),e===null?(l=lu(),l===null&&(l=ve,i=nu(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:a,cache:l},ru(t),an(t,ze,l)):((e.lanes&n)!==0&&(uu(e,t),ll(t,null,null,n),al()),l=e.memoizedState,i=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),an(t,ze,a)):(a=i.cache,an(t,ze,a),a!==l.cache&&tu(t,[ze],n,!0))),Ge(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function Zt(e){e.flags|=4}function Sf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Uh(t)){if(t=bt.current,t!==null&&((ue&4194048)===ue?Dt!==null:(ue&62914560)!==ue&&(ue&536870912)===0||t!==Dt))throw tl=iu,ac;e.flags|=8192}}function Mi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Po():536870912,e.lanes|=t,xa|=t)}function fl(e,t){if(!ce)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function xe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Fm(e,t,n){var a=t.pendingProps;switch($r(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xe(t),null;case 1:return xe(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Yt(ze),It(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ja(t)?Zt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ps())),xe(t),null;case 26:return n=t.memoizedState,e===null?(Zt(t),n!==null?(xe(t),Sf(t,n)):(xe(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Zt(t),xe(t),Sf(t,n)):(xe(t),t.flags&=-16777217):(e.memoizedProps!==a&&Zt(t),xe(t),t.flags&=-16777217),null;case 27:Xl(t),n=ee.current;var l=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Zt(t);else{if(!a){if(t.stateNode===null)throw Error(o(166));return xe(t),null}e=W.current,Ja(t)?Fs(t):(e=Sh(l,a,n),t.stateNode=e,Zt(t))}return xe(t),null;case 5:if(Xl(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Zt(t);else{if(!a){if(t.stateNode===null)throw Error(o(166));return xe(t),null}if(e=W.current,Ja(t))Fs(t);else{switch(l=Zi(ee.current),e){case 1:e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e=typeof a.is=="string"?l.createElement(n,{is:a.is}):l.createElement(n)}}e[Ze]=t,e[$e]=a;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=e;e:switch(qe(e,n,a),n){case"button":case"input":case"select":case"textarea":e=!!a.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Zt(t)}}return xe(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Zt(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(o(166));if(e=ee.current,Ja(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=We,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Ze]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||mh(e.nodeValue,n)),e||Ln(t)}else e=Zi(e).createTextNode(a),e[Ze]=t,t.stateNode=e}return xe(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ja(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(o(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(o(317));l[Ze]=t}else Wa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;xe(t),l=!1}else l=Ps(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Xt(t),t):(Xt(t),null)}if(Xt(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=a!==null,e=e!==null&&e.memoizedState!==null,n){a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool);var i=null;a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Mi(t,t.updateQueue),xe(t),null;case 4:return It(),e===null&&so(t.stateNode.containerInfo),xe(t),null;case 10:return Yt(t.type),xe(t),null;case 19:if(Q(je),l=t.memoizedState,l===null)return xe(t),null;if(a=(t.flags&128)!==0,i=l.rendering,i===null)if(a)fl(l,!1);else{if(Ae!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Ci(e),i!==null){for(t.flags|=128,fl(l,!1),e=i.updateQueue,t.updateQueue=e,Mi(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Js(n,e),n=n.sibling;return H(je,je.current&1|2),t.child}e=e.sibling}l.tail!==null&&At()>ji&&(t.flags|=128,a=!0,fl(l,!1),t.lanes=4194304)}else{if(!a)if(e=Ci(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Mi(t,e),fl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!ce)return xe(t),null}else 2*At()-l.renderingStartTime>ji&&n!==536870912&&(t.flags|=128,a=!0,fl(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=At(),t.sibling=null,e=je.current,H(je,a?e&1|2:e&1),t):(xe(t),null);case 22:case 23:return Xt(t),fu(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(xe(t),t.subtreeFlags&6&&(t.flags|=8192)):xe(t),n=t.updateQueue,n!==null&&Mi(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Q(Hn),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Yt(ze),xe(t),null;case 25:return null;case 30:return null}throw Error(o(156,t.tag))}function $m(e,t){switch($r(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Yt(ze),It(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Xl(t),null;case 13:if(Xt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));Wa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Q(je),null;case 4:return It(),null;case 10:return Yt(t.type),null;case 22:case 23:return Xt(t),fu(),e!==null&&Q(Hn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Yt(ze),null;case 25:return null;default:return null}}function xf(e,t){switch($r(t),t.tag){case 3:Yt(ze),It();break;case 26:case 27:case 5:Xl(t);break;case 4:It();break;case 13:Xt(t);break;case 19:Q(je);break;case 10:Yt(t.type);break;case 22:case 23:Xt(t),fu(),e!==null&&Q(Hn);break;case 24:Yt(ze)}}function hl(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var i=n.create,u=n.inst;a=i(),u.destroy=a}n=n.next}while(n!==l)}}catch(s){pe(t,t.return,s)}}function fn(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var u=a.inst,s=u.destroy;if(s!==void 0){u.destroy=void 0,l=t;var y=n,T=s;try{T()}catch(U){pe(l,y,U)}}}a=a.next}while(a!==i)}}catch(U){pe(t,t.return,U)}}function Tf(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{sc(t,n)}catch(a){pe(e,e.return,a)}}}function Ef(e,t,n){n.props=Yn(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){pe(e,t,a)}}function dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){pe(e,t,l)}}function Ut(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){pe(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){pe(e,t,l)}else n.current=null}function kf(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){pe(e,e.return,l)}}function Hu(e,t,n){try{var a=e.stateNode;vy(a,e.type,n,t),a[$e]=t}catch(l){pe(e,e.return,l)}}function Af(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&bn(e.type)||e.tag===4}function Gu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Af(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&bn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Yu(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Qi));else if(a!==4&&(a===27&&bn(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Yu(e,t,n),e=e.sibling;e!==null;)Yu(e,t,n),e=e.sibling}function _i(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&bn(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(_i(e,t,n),e=e.sibling;e!==null;)_i(e,t,n),e=e.sibling}function Cf(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);qe(t,a,n),t[Ze]=e,t[$e]=n}catch(i){pe(e,e.return,i)}}var Vt=!1,Re=!1,qu=!1,Df=typeof WeakSet=="function"?WeakSet:Set,Be=null;function Pm(e,t){if(e=e.containerInfo,ho=$i,e=Bs(e),Gr(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var u=0,s=-1,y=-1,T=0,U=0,_=e,E=null;t:for(;;){for(var C;_!==n||l!==0&&_.nodeType!==3||(s=u+l),_!==i||a!==0&&_.nodeType!==3||(y=u+a),_.nodeType===3&&(u+=_.nodeValue.length),(C=_.firstChild)!==null;)E=_,_=C;for(;;){if(_===e)break t;if(E===n&&++T===l&&(s=u),E===i&&++U===a&&(y=u),(C=_.nextSibling)!==null)break;_=E,E=_.parentNode}_=C}n=s===-1||y===-1?null:{start:s,end:y}}else n=null}n=n||{start:0,end:0}}else n=null;for(mo={focusedElem:e,selectionRange:n},$i=!1,Be=t;Be!==null;)if(t=Be,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,Be=e;else for(;Be!==null;){switch(t=Be,i=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,n=t,l=i.memoizedProps,i=i.memoizedState,a=n.stateNode;try{var I=Yn(n.type,l,n.elementType===n.type);e=a.getSnapshotBeforeUpdate(I,i),a.__reactInternalSnapshotBeforeUpdate=e}catch(F){pe(n,n.return,F)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)po(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":po(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(o(163))}if(e=t.sibling,e!==null){e.return=t.return,Be=e;break}Be=t.return}}function Uf(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:hn(e,n),a&4&&hl(5,n);break;case 1:if(hn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(u){pe(n,n.return,u)}else{var l=Yn(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){pe(n,n.return,u)}}a&64&&Tf(n),a&512&&dl(n,n.return);break;case 3:if(hn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{sc(e,t)}catch(u){pe(n,n.return,u)}}break;case 27:t===null&&a&4&&Cf(n);case 26:case 5:hn(e,n),t===null&&a&4&&kf(n),a&512&&dl(n,n.return);break;case 12:hn(e,n);break;case 13:hn(e,n),a&4&&Mf(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=uy.bind(null,n),ky(e,n))));break;case 22:if(a=n.memoizedState!==null||Vt,!a){t=t!==null&&t.memoizedState!==null||Re,l=Vt;var i=Re;Vt=a,(Re=t)&&!i?dn(e,n,(n.subtreeFlags&8772)!==0):hn(e,n),Vt=l,Re=i}break;case 30:break;default:hn(e,n)}}function Rf(e){var t=e.alternate;t!==null&&(e.alternate=null,Rf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Sr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Se=null,et=!1;function Kt(e,t,n){for(n=n.child;n!==null;)Of(e,t,n),n=n.sibling}function Of(e,t,n){if(at&&typeof at.onCommitFiberUnmount=="function")try{at.onCommitFiberUnmount(za,n)}catch{}switch(n.tag){case 26:Re||Ut(n,t),Kt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Re||Ut(n,t);var a=Se,l=et;bn(n.type)&&(Se=n.stateNode,et=!1),Kt(e,t,n),xl(n.stateNode),Se=a,et=l;break;case 5:Re||Ut(n,t);case 6:if(a=Se,l=et,Se=null,Kt(e,t,n),Se=a,et=l,Se!==null)if(et)try{(Se.nodeType===9?Se.body:Se.nodeName==="HTML"?Se.ownerDocument.body:Se).removeChild(n.stateNode)}catch(i){pe(n,t,i)}else try{Se.removeChild(n.stateNode)}catch(i){pe(n,t,i)}break;case 18:Se!==null&&(et?(e=Se,bh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Rl(e)):bh(Se,n.stateNode));break;case 4:a=Se,l=et,Se=n.stateNode.containerInfo,et=!0,Kt(e,t,n),Se=a,et=l;break;case 0:case 11:case 14:case 15:Re||fn(2,n,t),Re||fn(4,n,t),Kt(e,t,n);break;case 1:Re||(Ut(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Ef(n,t,a)),Kt(e,t,n);break;case 21:Kt(e,t,n);break;case 22:Re=(a=Re)||n.memoizedState!==null,Kt(e,t,n),Re=a;break;default:Kt(e,t,n)}}function Mf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Rl(e)}catch(n){pe(t,t.return,n)}}function Im(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Df),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Df),t;default:throw Error(o(435,e.tag))}}function Xu(e,t){var n=Im(e);t.forEach(function(a){var l=oy.bind(null,e,a);n.has(a)||(n.add(a),a.then(l,l))})}function ut(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],i=e,u=t,s=u;e:for(;s!==null;){switch(s.tag){case 27:if(bn(s.type)){Se=s.stateNode,et=!1;break e}break;case 5:Se=s.stateNode,et=!1;break e;case 3:case 4:Se=s.stateNode.containerInfo,et=!0;break e}s=s.return}if(Se===null)throw Error(o(160));Of(i,u,l),Se=null,et=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)_f(t,e),t=t.sibling}var Et=null;function _f(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ut(t,e),ot(e),a&4&&(fn(3,e,e.return),hl(3,e),fn(5,e,e.return));break;case 1:ut(t,e),ot(e),a&512&&(Re||n===null||Ut(n,n.return)),a&64&&Vt&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=Et;if(ut(t,e),ot(e),a&512&&(Re||n===null||Ut(n,n.return)),a&4){var i=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,l=l.ownerDocument||l;t:switch(a){case"title":i=l.getElementsByTagName("title")[0],(!i||i[Na]||i[Ze]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=l.createElement(a),l.head.insertBefore(i,l.querySelector("head > title"))),qe(i,a,n),i[Ze]=e,Le(i),a=i;break e;case"link":var u=Ch("link","href",l).get(a+(n.href||""));if(u){for(var s=0;s<u.length;s++)if(i=u[s],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){u.splice(s,1);break t}}i=l.createElement(a),qe(i,a,n),l.head.appendChild(i);break;case"meta":if(u=Ch("meta","content",l).get(a+(n.content||""))){for(s=0;s<u.length;s++)if(i=u[s],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){u.splice(s,1);break t}}i=l.createElement(a),qe(i,a,n),l.head.appendChild(i);break;default:throw Error(o(468,a))}i[Ze]=e,Le(i),a=i}e.stateNode=a}else Dh(l,e.type,e.stateNode);else e.stateNode=Ah(l,a,e.memoizedProps);else i!==a?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,a===null?Dh(l,e.type,e.stateNode):Ah(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Hu(e,e.memoizedProps,n.memoizedProps)}break;case 27:ut(t,e),ot(e),a&512&&(Re||n===null||Ut(n,n.return)),n!==null&&a&4&&Hu(e,e.memoizedProps,n.memoizedProps);break;case 5:if(ut(t,e),ot(e),a&512&&(Re||n===null||Ut(n,n.return)),e.flags&32){l=e.stateNode;try{ea(l,"")}catch(C){pe(e,e.return,C)}}a&4&&e.stateNode!=null&&(l=e.memoizedProps,Hu(e,l,n!==null?n.memoizedProps:l)),a&1024&&(qu=!0);break;case 6:if(ut(t,e),ot(e),a&4){if(e.stateNode===null)throw Error(o(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(C){pe(e,e.return,C)}}break;case 3:if(Ji=null,l=Et,Et=Vi(t.containerInfo),ut(t,e),Et=l,ot(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{Rl(t.containerInfo)}catch(C){pe(e,e.return,C)}qu&&(qu=!1,zf(e));break;case 4:a=Et,Et=Vi(e.stateNode.containerInfo),ut(t,e),ot(e),Et=a;break;case 12:ut(t,e),ot(e);break;case 13:ut(t,e),ot(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Wu=At()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Xu(e,a)));break;case 22:l=e.memoizedState!==null;var y=n!==null&&n.memoizedState!==null,T=Vt,U=Re;if(Vt=T||l,Re=U||y,ut(t,e),Re=U,Vt=T,ot(e),a&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(n===null||y||Vt||Re||qn(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){y=n=t;try{if(i=y.stateNode,l)u=i.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{s=y.stateNode;var _=y.memoizedProps.style,E=_!=null&&_.hasOwnProperty("display")?_.display:null;s.style.display=E==null||typeof E=="boolean"?"":(""+E).trim()}}catch(C){pe(y,y.return,C)}}}else if(t.tag===6){if(n===null){y=t;try{y.stateNode.nodeValue=l?"":y.memoizedProps}catch(C){pe(y,y.return,C)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Xu(e,n))));break;case 19:ut(t,e),ot(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Xu(e,a)));break;case 30:break;case 21:break;default:ut(t,e),ot(e)}}function ot(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Af(a)){n=a;break}a=a.return}if(n==null)throw Error(o(160));switch(n.tag){case 27:var l=n.stateNode,i=Gu(e);_i(e,i,l);break;case 5:var u=n.stateNode;n.flags&32&&(ea(u,""),n.flags&=-33);var s=Gu(e);_i(e,s,u);break;case 3:case 4:var y=n.stateNode.containerInfo,T=Gu(e);Yu(e,T,y);break;default:throw Error(o(161))}}catch(U){pe(e,e.return,U)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;zf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function hn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Uf(e,t.alternate,t),t=t.sibling}function qn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:fn(4,t,t.return),qn(t);break;case 1:Ut(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Ef(t,t.return,n),qn(t);break;case 27:xl(t.stateNode);case 26:case 5:Ut(t,t.return),qn(t);break;case 22:t.memoizedState===null&&qn(t);break;case 30:qn(t);break;default:qn(t)}e=e.sibling}}function dn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,l=e,i=t,u=i.flags;switch(i.tag){case 0:case 11:case 15:dn(l,i,n),hl(4,i);break;case 1:if(dn(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(T){pe(a,a.return,T)}if(a=i,l=a.updateQueue,l!==null){var s=a.stateNode;try{var y=l.shared.hiddenCallbacks;if(y!==null)for(l.shared.hiddenCallbacks=null,l=0;l<y.length;l++)oc(y[l],s)}catch(T){pe(a,a.return,T)}}n&&u&64&&Tf(i),dl(i,i.return);break;case 27:Cf(i);case 26:case 5:dn(l,i,n),n&&a===null&&u&4&&kf(i),dl(i,i.return);break;case 12:dn(l,i,n);break;case 13:dn(l,i,n),n&&u&4&&Mf(l,i);break;case 22:i.memoizedState===null&&dn(l,i,n),dl(i,i.return);break;case 30:break;default:dn(l,i,n)}t=t.sibling}}function Qu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Pa(n))}function Zu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e))}function Rt(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)jf(e,t,n,a),t=t.sibling}function jf(e,t,n,a){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Rt(e,t,n,a),l&2048&&hl(9,t);break;case 1:Rt(e,t,n,a);break;case 3:Rt(e,t,n,a),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e)));break;case 12:if(l&2048){Rt(e,t,n,a),e=t.stateNode;try{var i=t.memoizedProps,u=i.id,s=i.onPostCommit;typeof s=="function"&&s(u,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(y){pe(t,t.return,y)}}else Rt(e,t,n,a);break;case 13:Rt(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,u=t.alternate,t.memoizedState!==null?i._visibility&2?Rt(e,t,n,a):ml(e,t):i._visibility&2?Rt(e,t,n,a):(i._visibility|=2,ba(e,t,n,a,(t.subtreeFlags&10256)!==0)),l&2048&&Qu(u,t);break;case 24:Rt(e,t,n,a),l&2048&&Zu(t.alternate,t);break;default:Rt(e,t,n,a)}}function ba(e,t,n,a,l){for(l=l&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var i=e,u=t,s=n,y=a,T=u.flags;switch(u.tag){case 0:case 11:case 15:ba(i,u,s,y,l),hl(8,u);break;case 23:break;case 22:var U=u.stateNode;u.memoizedState!==null?U._visibility&2?ba(i,u,s,y,l):ml(i,u):(U._visibility|=2,ba(i,u,s,y,l)),l&&T&2048&&Qu(u.alternate,u);break;case 24:ba(i,u,s,y,l),l&&T&2048&&Zu(u.alternate,u);break;default:ba(i,u,s,y,l)}t=t.sibling}}function ml(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:ml(n,a),l&2048&&Qu(a.alternate,a);break;case 24:ml(n,a),l&2048&&Zu(a.alternate,a);break;default:ml(n,a)}t=t.sibling}}var yl=8192;function wa(e){if(e.subtreeFlags&yl)for(e=e.child;e!==null;)Lf(e),e=e.sibling}function Lf(e){switch(e.tag){case 26:wa(e),e.flags&yl&&e.memoizedState!==null&&By(Et,e.memoizedState,e.memoizedProps);break;case 5:wa(e);break;case 3:case 4:var t=Et;Et=Vi(e.stateNode.containerInfo),wa(e),Et=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=yl,yl=16777216,wa(e),yl=t):wa(e));break;default:wa(e)}}function Nf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function gl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Be=a,Hf(a,e)}Nf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Bf(e),e=e.sibling}function Bf(e){switch(e.tag){case 0:case 11:case 15:gl(e),e.flags&2048&&fn(9,e,e.return);break;case 3:gl(e);break;case 12:gl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,zi(e)):gl(e);break;default:gl(e)}}function zi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Be=a,Hf(a,e)}Nf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:fn(8,t,t.return),zi(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,zi(t));break;default:zi(t)}e=e.sibling}}function Hf(e,t){for(;Be!==null;){var n=Be;switch(n.tag){case 0:case 11:case 15:fn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Pa(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Be=a;else e:for(n=e;Be!==null;){a=Be;var l=a.sibling,i=a.return;if(Rf(a),a===n){Be=null;break e}if(l!==null){l.return=i,Be=l;break e}Be=i}}}var ey={getCacheForType:function(e){var t=Ve(ze),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},ty=typeof WeakMap=="function"?WeakMap:Map,fe=0,ve=null,ie=null,ue=0,he=0,st=null,mn=!1,Sa=!1,Vu=!1,Jt=0,Ae=0,yn=0,Xn=0,Ku=0,wt=0,xa=0,pl=null,tt=null,Ju=!1,Wu=0,ji=1/0,Li=null,gn=null,Ye=0,pn=null,Ta=null,Ea=0,Fu=0,$u=null,Gf=null,vl=0,Pu=null;function ct(){if((fe&2)!==0&&ue!==0)return ue&-ue;if(O.T!==null){var e=fa;return e!==0?e:io()}return ts()}function Yf(){wt===0&&(wt=(ue&536870912)===0||ce?$o():536870912);var e=bt.current;return e!==null&&(e.flags|=32),wt}function ft(e,t,n){(e===ve&&(he===2||he===9)||e.cancelPendingCommit!==null)&&(ka(e,0),vn(e,ue,wt,!1)),La(e,n),((fe&2)===0||e!==ve)&&(e===ve&&((fe&2)===0&&(Xn|=n),Ae===4&&vn(e,ue,wt,!1)),Ot(e))}function qf(e,t,n){if((fe&6)!==0)throw Error(o(327));var a=!n&&(t&124)===0&&(t&e.expiredLanes)===0||ja(e,t),l=a?ly(e,t):to(e,t,!0),i=a;do{if(l===0){Sa&&!a&&vn(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!ny(n)){l=to(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var s=e;l=pl;var y=s.current.memoizedState.isDehydrated;if(y&&(ka(s,u).flags|=256),u=to(s,u,!1),u!==2){if(Vu&&!y){s.errorRecoveryDisabledLanes|=i,Xn|=i,l=4;break e}i=tt,tt=l,i!==null&&(tt===null?tt=i:tt.push.apply(tt,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){ka(e,0),vn(e,t,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t)break;case 6:vn(a,t,wt,!mn);break e;case 2:tt=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(l=Wu+300-At(),10<l)){if(vn(a,t,wt,!mn),Kl(a,0,!0)!==0)break e;a.timeoutHandle=ph(Xf.bind(null,a,n,tt,Li,Ju,t,wt,Xn,xa,mn,i,2,-0,0),l);break e}Xf(a,n,tt,Li,Ju,t,wt,Xn,xa,mn,i,0,-0,0)}}break}while(!0);Ot(e)}function Xf(e,t,n,a,l,i,u,s,y,T,U,_,E,C){if(e.timeoutHandle=-1,_=t.subtreeFlags,(_&8192||(_&16785408)===16785408)&&(kl={stylesheets:null,count:0,unsuspend:Ny},Lf(t),_=Hy(),_!==null)){e.cancelPendingCommit=_(Ff.bind(null,e,t,i,n,a,l,u,s,y,U,1,E,C)),vn(e,i,u,!T);return}Ff(e,t,i,n,a,l,u,s,y)}function ny(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!it(i(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function vn(e,t,n,a){t&=~Ku,t&=~Xn,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var i=31-lt(l),u=1<<i;a[i]=-1,l&=~u}n!==0&&Io(e,n,t)}function Ni(){return(fe&6)===0?(bl(0),!1):!0}function Iu(){if(ie!==null){if(he===0)var e=ie.return;else e=ie,Gt=Nn=null,gu(e),pa=null,sl=0,e=ie;for(;e!==null;)xf(e.alternate,e),e=e.return;ie=null}}function ka(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,wy(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Iu(),ve=e,ie=n=Nt(e.current,null),ue=t,he=0,st=null,mn=!1,Sa=ja(e,t),Vu=!1,xa=wt=Ku=Xn=yn=Ae=0,tt=pl=null,Ju=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-lt(a),i=1<<l;t|=e[l],a&=~i}return Jt=t,ii(),n}function Qf(e,t){ae=null,O.H=Ei,t===el||t===mi?(t=rc(),he=3):t===ac?(t=rc(),he=4):he=t===of?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,st=t,ie===null&&(Ae=1,Ui(e,yt(t,e.current)))}function Zf(){var e=O.H;return O.H=Ei,e===null?Ei:e}function Vf(){var e=O.A;return O.A=ey,e}function eo(){Ae=4,mn||(ue&4194048)!==ue&&bt.current!==null||(Sa=!0),(yn&134217727)===0&&(Xn&134217727)===0||ve===null||vn(ve,ue,wt,!1)}function to(e,t,n){var a=fe;fe|=2;var l=Zf(),i=Vf();(ve!==e||ue!==t)&&(Li=null,ka(e,t)),t=!1;var u=Ae;e:do try{if(he!==0&&ie!==null){var s=ie,y=st;switch(he){case 8:Iu(),u=6;break e;case 3:case 2:case 9:case 6:bt.current===null&&(t=!0);var T=he;if(he=0,st=null,Aa(e,s,y,T),n&&Sa){u=0;break e}break;default:T=he,he=0,st=null,Aa(e,s,y,T)}}ay(),u=Ae;break}catch(U){Qf(e,U)}while(!0);return t&&e.shellSuspendCounter++,Gt=Nn=null,fe=a,O.H=l,O.A=i,ie===null&&(ve=null,ue=0,ii()),u}function ay(){for(;ie!==null;)Kf(ie)}function ly(e,t){var n=fe;fe|=2;var a=Zf(),l=Vf();ve!==e||ue!==t?(Li=null,ji=At()+500,ka(e,t)):Sa=ja(e,t);e:do try{if(he!==0&&ie!==null){t=ie;var i=st;t:switch(he){case 1:he=0,st=null,Aa(e,t,i,1);break;case 2:case 9:if(lc(i)){he=0,st=null,Jf(t);break}t=function(){he!==2&&he!==9||ve!==e||(he=7),Ot(e)},i.then(t,t);break e;case 3:he=7;break e;case 4:he=5;break e;case 7:lc(i)?(he=0,st=null,Jf(t)):(he=0,st=null,Aa(e,t,i,7));break;case 5:var u=null;switch(ie.tag){case 26:u=ie.memoizedState;case 5:case 27:var s=ie;if(!u||Uh(u)){he=0,st=null;var y=s.sibling;if(y!==null)ie=y;else{var T=s.return;T!==null?(ie=T,Bi(T)):ie=null}break t}}he=0,st=null,Aa(e,t,i,5);break;case 6:he=0,st=null,Aa(e,t,i,6);break;case 8:Iu(),Ae=6;break e;default:throw Error(o(462))}}iy();break}catch(U){Qf(e,U)}while(!0);return Gt=Nn=null,O.H=a,O.A=l,fe=n,ie!==null?0:(ve=null,ue=0,ii(),Ae)}function iy(){for(;ie!==null&&!Cd();)Kf(ie)}function Kf(e){var t=wf(e.alternate,e,Jt);e.memoizedProps=e.pendingProps,t===null?Bi(e):ie=t}function Jf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=mf(n,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=mf(n,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:gu(t);default:xf(n,t),t=ie=Js(t,Jt),t=wf(n,t,Jt)}e.memoizedProps=e.pendingProps,t===null?Bi(e):ie=t}function Aa(e,t,n,a){Gt=Nn=null,gu(t),pa=null,sl=0;var l=t.return;try{if(Jm(e,l,t,n,ue)){Ae=1,Ui(e,yt(n,e.current)),ie=null;return}}catch(i){if(l!==null)throw ie=l,i;Ae=1,Ui(e,yt(n,e.current)),ie=null;return}t.flags&32768?(ce||a===1?e=!0:Sa||(ue&536870912)!==0?e=!1:(mn=e=!0,(a===2||a===9||a===3||a===6)&&(a=bt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Wf(t,e)):Bi(t)}function Bi(e){var t=e;do{if((t.flags&32768)!==0){Wf(t,mn);return}e=t.return;var n=Fm(t.alternate,t,Jt);if(n!==null){ie=n;return}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);Ae===0&&(Ae=5)}function Wf(e,t){do{var n=$m(e.alternate,e);if(n!==null){n.flags&=32767,ie=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ie=e;return}ie=e=n}while(e!==null);Ae=6,ie=null}function Ff(e,t,n,a,l,i,u,s,y){e.cancelPendingCommit=null;do Hi();while(Ye!==0);if((fe&6)!==0)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));if(i=t.lanes|t.childLanes,i|=Zr,Nd(e,n,i,u,s,y),e===ve&&(ie=ve=null,ue=0),Ta=t,pn=e,Ea=n,Fu=i,$u=l,Gf=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,sy(Ql,function(){return th(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=O.T,O.T=null,l=G.p,G.p=2,u=fe,fe|=4;try{Pm(e,t,n)}finally{fe=u,G.p=l,O.T=a}}Ye=1,$f(),Pf(),If()}}function $f(){if(Ye===1){Ye=0;var e=pn,t=Ta,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=O.T,O.T=null;var a=G.p;G.p=2;var l=fe;fe|=4;try{_f(t,e);var i=mo,u=Bs(e.containerInfo),s=i.focusedElem,y=i.selectionRange;if(u!==s&&s&&s.ownerDocument&&Ns(s.ownerDocument.documentElement,s)){if(y!==null&&Gr(s)){var T=y.start,U=y.end;if(U===void 0&&(U=T),"selectionStart"in s)s.selectionStart=T,s.selectionEnd=Math.min(U,s.value.length);else{var _=s.ownerDocument||document,E=_&&_.defaultView||window;if(E.getSelection){var C=E.getSelection(),I=s.textContent.length,F=Math.min(y.start,I),ye=y.end===void 0?F:Math.min(y.end,I);!C.extend&&F>ye&&(u=ye,ye=F,F=u);var b=Ls(s,F),p=Ls(s,ye);if(b&&p&&(C.rangeCount!==1||C.anchorNode!==b.node||C.anchorOffset!==b.offset||C.focusNode!==p.node||C.focusOffset!==p.offset)){var S=_.createRange();S.setStart(b.node,b.offset),C.removeAllRanges(),F>ye?(C.addRange(S),C.extend(p.node,p.offset)):(S.setEnd(p.node,p.offset),C.addRange(S))}}}}for(_=[],C=s;C=C.parentNode;)C.nodeType===1&&_.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<_.length;s++){var M=_[s];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}$i=!!ho,mo=ho=null}finally{fe=l,G.p=a,O.T=n}}e.current=t,Ye=2}}function Pf(){if(Ye===2){Ye=0;var e=pn,t=Ta,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=O.T,O.T=null;var a=G.p;G.p=2;var l=fe;fe|=4;try{Uf(e,t.alternate,t)}finally{fe=l,G.p=a,O.T=n}}Ye=3}}function If(){if(Ye===4||Ye===3){Ye=0,Dd();var e=pn,t=Ta,n=Ea,a=Gf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ye=5:(Ye=0,Ta=pn=null,eh(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(gn=null),br(n),t=t.stateNode,at&&typeof at.onCommitFiberRoot=="function")try{at.onCommitFiberRoot(za,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=O.T,l=G.p,G.p=2,O.T=null;try{for(var i=e.onRecoverableError,u=0;u<a.length;u++){var s=a[u];i(s.value,{componentStack:s.stack})}}finally{O.T=t,G.p=l}}(Ea&3)!==0&&Hi(),Ot(e),l=e.pendingLanes,(n&4194090)!==0&&(l&42)!==0?e===Pu?vl++:(vl=0,Pu=e):vl=0,bl(0)}}function eh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Pa(t)))}function Hi(e){return $f(),Pf(),If(),th()}function th(){if(Ye!==5)return!1;var e=pn,t=Fu;Fu=0;var n=br(Ea),a=O.T,l=G.p;try{G.p=32>n?32:n,O.T=null,n=$u,$u=null;var i=pn,u=Ea;if(Ye=0,Ta=pn=null,Ea=0,(fe&6)!==0)throw Error(o(331));var s=fe;if(fe|=4,Bf(i.current),jf(i,i.current,u,n),fe=s,bl(0,!1),at&&typeof at.onPostCommitFiberRoot=="function")try{at.onPostCommitFiberRoot(za,i)}catch{}return!0}finally{G.p=l,O.T=a,eh(e,t)}}function nh(e,t,n){t=yt(n,t),t=Ru(e.stateNode,t,2),e=un(e,t,2),e!==null&&(La(e,2),Ot(e))}function pe(e,t,n){if(e.tag===3)nh(e,e,n);else for(;t!==null;){if(t.tag===3){nh(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(gn===null||!gn.has(a))){e=yt(n,e),n=rf(2),a=un(t,n,2),a!==null&&(uf(n,a,t,e),La(a,2),Ot(a));break}}t=t.return}}function no(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new ty;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Vu=!0,l.add(n),e=ry.bind(null,e,t,n),t.then(e,e))}function ry(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ve===e&&(ue&n)===n&&(Ae===4||Ae===3&&(ue&62914560)===ue&&300>At()-Wu?(fe&2)===0&&ka(e,0):Ku|=n,xa===ue&&(xa=0)),Ot(e)}function ah(e,t){t===0&&(t=Po()),e=ua(e,t),e!==null&&(La(e,t),Ot(e))}function uy(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ah(e,n)}function oy(e,t){var n=0;switch(e.tag){case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(o(314))}a!==null&&a.delete(t),ah(e,n)}function sy(e,t){return yr(e,t)}var Gi=null,Ca=null,ao=!1,Yi=!1,lo=!1,Qn=0;function Ot(e){e!==Ca&&e.next===null&&(Ca===null?Gi=Ca=e:Ca=Ca.next=e),Yi=!0,ao||(ao=!0,fy())}function bl(e,t){if(!lo&&Yi){lo=!0;do for(var n=!1,a=Gi;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var u=a.suspendedLanes,s=a.pingedLanes;i=(1<<31-lt(42|e)+1)-1,i&=l&~(u&~s),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,uh(a,i))}else i=ue,i=Kl(a,a===ve?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||ja(a,i)||(n=!0,uh(a,i));a=a.next}while(n);lo=!1}}function cy(){lh()}function lh(){Yi=ao=!1;var e=0;Qn!==0&&(by()&&(e=Qn),Qn=0);for(var t=At(),n=null,a=Gi;a!==null;){var l=a.next,i=ih(a,t);i===0?(a.next=null,n===null?Gi=l:n.next=l,l===null&&(Ca=n)):(n=a,(e!==0||(i&3)!==0)&&(Yi=!0)),a=l}bl(e)}function ih(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-lt(i),s=1<<u,y=l[u];y===-1?((s&n)===0||(s&a)!==0)&&(l[u]=Ld(s,t)):y<=t&&(e.expiredLanes|=s),i&=~s}if(t=ve,n=ue,n=Kl(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(he===2||he===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&gr(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ja(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&gr(a),br(n)){case 2:case 8:n=Wo;break;case 32:n=Ql;break;case 268435456:n=Fo;break;default:n=Ql}return a=rh.bind(null,e),n=yr(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&gr(a),e.callbackPriority=2,e.callbackNode=null,2}function rh(e,t){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hi()&&e.callbackNode!==n)return null;var a=ue;return a=Kl(e,e===ve?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(qf(e,a,t),ih(e,At()),e.callbackNode!=null&&e.callbackNode===n?rh.bind(null,e):null)}function uh(e,t){if(Hi())return null;qf(e,t,!0)}function fy(){Sy(function(){(fe&6)!==0?yr(Jo,cy):lh()})}function io(){return Qn===0&&(Qn=$o()),Qn}function oh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Pl(""+e)}function sh(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function hy(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var i=oh((l[$e]||null).action),u=a.submitter;u&&(t=(t=u[$e]||null)?oh(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var s=new ni("action","action",null,a,l);e.push({event:s,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Qn!==0){var y=u?sh(l,u):new FormData(l);ku(n,{pending:!0,data:y,method:l.method,action:i},null,y)}}else typeof i=="function"&&(s.preventDefault(),y=u?sh(l,u):new FormData(l),ku(n,{pending:!0,data:y,method:l.method,action:i},i,y))},currentTarget:l}]})}}for(var ro=0;ro<Qr.length;ro++){var uo=Qr[ro],dy=uo.toLowerCase(),my=uo[0].toUpperCase()+uo.slice(1);Tt(dy,"on"+my)}Tt(Ys,"onAnimationEnd"),Tt(qs,"onAnimationIteration"),Tt(Xs,"onAnimationStart"),Tt("dblclick","onDoubleClick"),Tt("focusin","onFocus"),Tt("focusout","onBlur"),Tt(Om,"onTransitionRun"),Tt(Mm,"onTransitionStart"),Tt(_m,"onTransitionCancel"),Tt(Qs,"onTransitionEnd"),$n("onMouseEnter",["mouseout","mouseover"]),$n("onMouseLeave",["mouseout","mouseover"]),$n("onPointerEnter",["pointerout","pointerover"]),$n("onPointerLeave",["pointerout","pointerover"]),Dn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Dn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Dn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Dn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wl));function ch(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var u=a.length-1;0<=u;u--){var s=a[u],y=s.instance,T=s.currentTarget;if(s=s.listener,y!==i&&l.isPropagationStopped())break e;i=s,l.currentTarget=T;try{i(l)}catch(U){Di(U)}l.currentTarget=null,i=y}else for(u=0;u<a.length;u++){if(s=a[u],y=s.instance,T=s.currentTarget,s=s.listener,y!==i&&l.isPropagationStopped())break e;i=s,l.currentTarget=T;try{i(l)}catch(U){Di(U)}l.currentTarget=null,i=y}}}}function re(e,t){var n=t[wr];n===void 0&&(n=t[wr]=new Set);var a=e+"__bubble";n.has(a)||(fh(t,e,2,!1),n.add(a))}function oo(e,t,n){var a=0;t&&(a|=4),fh(n,e,a,t)}var qi="_reactListening"+Math.random().toString(36).slice(2);function so(e){if(!e[qi]){e[qi]=!0,as.forEach(function(n){n!=="selectionchange"&&(yy.has(n)||oo(n,!1,e),oo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qi]||(t[qi]=!0,oo("selectionchange",!1,t))}}function fh(e,t,n,a){switch(jh(t)){case 2:var l=qy;break;case 8:l=Xy;break;default:l=Eo}n=l.bind(null,t,n,e),l=void 0,!Or||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function co(e,t,n,a,l){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var s=a.stateNode.containerInfo;if(s===l)break;if(u===4)for(u=a.return;u!==null;){var y=u.tag;if((y===3||y===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;s!==null;){if(u=Jn(s),u===null)return;if(y=u.tag,y===5||y===6||y===26||y===27){a=i=u;continue e}s=s.parentNode}}a=a.return}ps(function(){var T=i,U=Ur(n),_=[];e:{var E=Zs.get(e);if(E!==void 0){var C=ni,I=e;switch(e){case"keypress":if(ei(n)===0)break e;case"keydown":case"keyup":C=sm;break;case"focusin":I="focus",C=jr;break;case"focusout":I="blur",C=jr;break;case"beforeblur":case"afterblur":C=jr;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=ws;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=$d;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=hm;break;case Ys:case qs:case Xs:C=em;break;case Qs:C=mm;break;case"scroll":case"scrollend":C=Wd;break;case"wheel":C=gm;break;case"copy":case"cut":case"paste":C=nm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=xs;break;case"toggle":case"beforetoggle":C=vm}var F=(t&4)!==0,ye=!F&&(e==="scroll"||e==="scrollend"),b=F?E!==null?E+"Capture":null:E;F=[];for(var p=T,S;p!==null;){var M=p;if(S=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||S===null||b===null||(M=Ha(p,b),M!=null&&F.push(Sl(p,M,S))),ye)break;p=p.return}0<F.length&&(E=new C(E,I,null,n,U),_.push({event:E,listeners:F}))}}if((t&7)===0){e:{if(E=e==="mouseover"||e==="pointerover",C=e==="mouseout"||e==="pointerout",E&&n!==Dr&&(I=n.relatedTarget||n.fromElement)&&(Jn(I)||I[Kn]))break e;if((C||E)&&(E=U.window===U?U:(E=U.ownerDocument)?E.defaultView||E.parentWindow:window,C?(I=n.relatedTarget||n.toElement,C=T,I=I?Jn(I):null,I!==null&&(ye=d(I),F=I.tag,I!==ye||F!==5&&F!==27&&F!==6)&&(I=null)):(C=null,I=T),C!==I)){if(F=ws,M="onMouseLeave",b="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(F=xs,M="onPointerLeave",b="onPointerEnter",p="pointer"),ye=C==null?E:Ba(C),S=I==null?E:Ba(I),E=new F(M,p+"leave",C,n,U),E.target=ye,E.relatedTarget=S,M=null,Jn(U)===T&&(F=new F(b,p+"enter",I,n,U),F.target=S,F.relatedTarget=ye,M=F),ye=M,C&&I)t:{for(F=C,b=I,p=0,S=F;S;S=Da(S))p++;for(S=0,M=b;M;M=Da(M))S++;for(;0<p-S;)F=Da(F),p--;for(;0<S-p;)b=Da(b),S--;for(;p--;){if(F===b||b!==null&&F===b.alternate)break t;F=Da(F),b=Da(b)}F=null}else F=null;C!==null&&hh(_,E,C,F,!1),I!==null&&ye!==null&&hh(_,ye,I,F,!0)}}e:{if(E=T?Ba(T):window,C=E.nodeName&&E.nodeName.toLowerCase(),C==="select"||C==="input"&&E.type==="file")var V=Rs;else if(Ds(E))if(Os)V=Dm;else{V=Am;var le=km}else C=E.nodeName,!C||C.toLowerCase()!=="input"||E.type!=="checkbox"&&E.type!=="radio"?T&&Cr(T.elementType)&&(V=Rs):V=Cm;if(V&&(V=V(e,T))){Us(_,V,n,U);break e}le&&le(e,E,T),e==="focusout"&&T&&E.type==="number"&&T.memoizedProps.value!=null&&Ar(E,"number",E.value)}switch(le=T?Ba(T):window,e){case"focusin":(Ds(le)||le.contentEditable==="true")&&(la=le,Yr=T,Ka=null);break;case"focusout":Ka=Yr=la=null;break;case"mousedown":qr=!0;break;case"contextmenu":case"mouseup":case"dragend":qr=!1,Hs(_,n,U);break;case"selectionchange":if(Rm)break;case"keydown":case"keyup":Hs(_,n,U)}var J;if(Nr)e:{switch(e){case"compositionstart":var $="onCompositionStart";break e;case"compositionend":$="onCompositionEnd";break e;case"compositionupdate":$="onCompositionUpdate";break e}$=void 0}else aa?As(e,n)&&($="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&($="onCompositionStart");$&&(Ts&&n.locale!=="ko"&&(aa||$!=="onCompositionStart"?$==="onCompositionEnd"&&aa&&(J=vs()):(nn=U,Mr="value"in nn?nn.value:nn.textContent,aa=!0)),le=Xi(T,$),0<le.length&&($=new Ss($,e,null,n,U),_.push({event:$,listeners:le}),J?$.data=J:(J=Cs(n),J!==null&&($.data=J)))),(J=wm?Sm(e,n):xm(e,n))&&($=Xi(T,"onBeforeInput"),0<$.length&&(le=new Ss("onBeforeInput","beforeinput",null,n,U),_.push({event:le,listeners:$}),le.data=J)),hy(_,e,T,n,U)}ch(_,t)})}function Sl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Xi(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Ha(e,n),l!=null&&a.unshift(Sl(e,l,i)),l=Ha(e,t),l!=null&&a.push(Sl(e,l,i))),e.tag===3)return a;e=e.return}return[]}function Da(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function hh(e,t,n,a,l){for(var i=t._reactName,u=[];n!==null&&n!==a;){var s=n,y=s.alternate,T=s.stateNode;if(s=s.tag,y!==null&&y===a)break;s!==5&&s!==26&&s!==27||T===null||(y=T,l?(T=Ha(n,i),T!=null&&u.unshift(Sl(n,T,y))):l||(T=Ha(n,i),T!=null&&u.push(Sl(n,T,y)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var gy=/\r\n?/g,py=/\u0000|\uFFFD/g;function dh(e){return(typeof e=="string"?e:""+e).replace(gy,`
`).replace(py,"")}function mh(e,t){return t=dh(t),dh(e)===t}function Qi(){}function me(e,t,n,a,l,i){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||ea(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&ea(e,""+a);break;case"className":Wl(e,"class",a);break;case"tabIndex":Wl(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Wl(e,n,a);break;case"style":ys(e,a,i);break;case"data":if(t!=="object"){Wl(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Pl(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&me(e,t,"name",l.name,l,null),me(e,t,"formEncType",l.formEncType,l,null),me(e,t,"formMethod",l.formMethod,l,null),me(e,t,"formTarget",l.formTarget,l,null)):(me(e,t,"encType",l.encType,l,null),me(e,t,"method",l.method,l,null),me(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Pl(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Qi);break;case"onScroll":a!=null&&re("scroll",e);break;case"onScrollEnd":a!=null&&re("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Pl(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":re("beforetoggle",e),re("toggle",e),Jl(e,"popover",a);break;case"xlinkActuate":jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":jt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":jt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":jt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":jt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Jl(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Kd.get(n)||n,Jl(e,n,a))}}function fo(e,t,n,a,l,i){switch(n){case"style":ys(e,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"children":typeof a=="string"?ea(e,a):(typeof a=="number"||typeof a=="bigint")&&ea(e,""+a);break;case"onScroll":a!=null&&re("scroll",e);break;case"onScrollEnd":a!=null&&re("scrollend",e);break;case"onClick":a!=null&&(e.onclick=Qi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ls.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),t=n.slice(2,l?n.length-7:void 0),i=e[$e]||null,i=i!=null?i[n]:null,typeof i=="function"&&e.removeEventListener(t,i,l),typeof a=="function")){typeof i!="function"&&i!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,l);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):Jl(e,n,a)}}}function qe(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":re("error",e),re("load",e);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:me(e,t,i,u,n,null)}}l&&me(e,t,"srcSet",n.srcSet,n,null),a&&me(e,t,"src",n.src,n,null);return;case"input":re("invalid",e);var s=i=u=l=null,y=null,T=null;for(a in n)if(n.hasOwnProperty(a)){var U=n[a];if(U!=null)switch(a){case"name":l=U;break;case"type":u=U;break;case"checked":y=U;break;case"defaultChecked":T=U;break;case"value":i=U;break;case"defaultValue":s=U;break;case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(o(137,t));break;default:me(e,t,a,U,n,null)}}fs(e,i,s,y,T,u,l,!1),Fl(e);return;case"select":re("invalid",e),a=u=i=null;for(l in n)if(n.hasOwnProperty(l)&&(s=n[l],s!=null))switch(l){case"value":i=s;break;case"defaultValue":u=s;break;case"multiple":a=s;default:me(e,t,l,s,n,null)}t=i,n=u,e.multiple=!!a,t!=null?In(e,!!a,t,!1):n!=null&&In(e,!!a,n,!0);return;case"textarea":re("invalid",e),i=l=a=null;for(u in n)if(n.hasOwnProperty(u)&&(s=n[u],s!=null))switch(u){case"value":a=s;break;case"defaultValue":l=s;break;case"children":i=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(o(91));break;default:me(e,t,u,s,n,null)}ds(e,a,l,i),Fl(e);return;case"option":for(y in n)if(n.hasOwnProperty(y)&&(a=n[y],a!=null))switch(y){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:me(e,t,y,a,n,null)}return;case"dialog":re("beforetoggle",e),re("toggle",e),re("cancel",e),re("close",e);break;case"iframe":case"object":re("load",e);break;case"video":case"audio":for(a=0;a<wl.length;a++)re(wl[a],e);break;case"image":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"embed":case"source":case"link":re("error",e),re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(T in n)if(n.hasOwnProperty(T)&&(a=n[T],a!=null))switch(T){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:me(e,t,T,a,n,null)}return;default:if(Cr(t)){for(U in n)n.hasOwnProperty(U)&&(a=n[U],a!==void 0&&fo(e,t,U,a,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null&&me(e,t,s,a,n,null))}function vy(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,s=null,y=null,T=null,U=null;for(C in n){var _=n[C];if(n.hasOwnProperty(C)&&_!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":y=_;default:a.hasOwnProperty(C)||me(e,t,C,null,a,_)}}for(var E in a){var C=a[E];if(_=n[E],a.hasOwnProperty(E)&&(C!=null||_!=null))switch(E){case"type":i=C;break;case"name":l=C;break;case"checked":T=C;break;case"defaultChecked":U=C;break;case"value":u=C;break;case"defaultValue":s=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(o(137,t));break;default:C!==_&&me(e,t,E,C,a,_)}}kr(e,u,s,y,T,U,i,l);return;case"select":C=u=s=E=null;for(i in n)if(y=n[i],n.hasOwnProperty(i)&&y!=null)switch(i){case"value":break;case"multiple":C=y;default:a.hasOwnProperty(i)||me(e,t,i,null,a,y)}for(l in a)if(i=a[l],y=n[l],a.hasOwnProperty(l)&&(i!=null||y!=null))switch(l){case"value":E=i;break;case"defaultValue":s=i;break;case"multiple":u=i;default:i!==y&&me(e,t,l,i,a,y)}t=s,n=u,a=C,E!=null?In(e,!!n,E,!1):!!a!=!!n&&(t!=null?In(e,!!n,t,!0):In(e,!!n,n?[]:"",!1));return;case"textarea":C=E=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null&&!a.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:me(e,t,s,null,a,l)}for(u in a)if(l=a[u],i=n[u],a.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":E=l;break;case"defaultValue":C=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(o(91));break;default:l!==i&&me(e,t,u,l,a,i)}hs(e,E,C);return;case"option":for(var I in n)if(E=n[I],n.hasOwnProperty(I)&&E!=null&&!a.hasOwnProperty(I))switch(I){case"selected":e.selected=!1;break;default:me(e,t,I,null,a,E)}for(y in a)if(E=a[y],C=n[y],a.hasOwnProperty(y)&&E!==C&&(E!=null||C!=null))switch(y){case"selected":e.selected=E&&typeof E!="function"&&typeof E!="symbol";break;default:me(e,t,y,E,a,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var F in n)E=n[F],n.hasOwnProperty(F)&&E!=null&&!a.hasOwnProperty(F)&&me(e,t,F,null,a,E);for(T in a)if(E=a[T],C=n[T],a.hasOwnProperty(T)&&E!==C&&(E!=null||C!=null))switch(T){case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(o(137,t));break;default:me(e,t,T,E,a,C)}return;default:if(Cr(t)){for(var ye in n)E=n[ye],n.hasOwnProperty(ye)&&E!==void 0&&!a.hasOwnProperty(ye)&&fo(e,t,ye,void 0,a,E);for(U in a)E=a[U],C=n[U],!a.hasOwnProperty(U)||E===C||E===void 0&&C===void 0||fo(e,t,U,E,a,C);return}}for(var b in n)E=n[b],n.hasOwnProperty(b)&&E!=null&&!a.hasOwnProperty(b)&&me(e,t,b,null,a,E);for(_ in a)E=a[_],C=n[_],!a.hasOwnProperty(_)||E===C||E==null&&C==null||me(e,t,_,E,a,C)}var ho=null,mo=null;function Zi(e){return e.nodeType===9?e:e.ownerDocument}function yh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function gh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function yo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var go=null;function by(){var e=window.event;return e&&e.type==="popstate"?e===go?!1:(go=e,!0):(go=null,!1)}var ph=typeof setTimeout=="function"?setTimeout:void 0,wy=typeof clearTimeout=="function"?clearTimeout:void 0,vh=typeof Promise=="function"?Promise:void 0,Sy=typeof queueMicrotask=="function"?queueMicrotask:typeof vh<"u"?function(e){return vh.resolve(null).then(e).catch(xy)}:ph;function xy(e){setTimeout(function(){throw e})}function bn(e){return e==="head"}function bh(e,t){var n=t,a=0,l=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(0<a&&8>a){n=a;var u=e.ownerDocument;if(n&1&&xl(u.documentElement),n&2&&xl(u.body),n&4)for(n=u.head,xl(n),u=n.firstChild;u;){var s=u.nextSibling,y=u.nodeName;u[Na]||y==="SCRIPT"||y==="STYLE"||y==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=s}}if(l===0){e.removeChild(i),Rl(t);return}l--}else n==="$"||n==="$?"||n==="$!"?l++:a=n.charCodeAt(0)-48;else a=0;n=i}while(n);Rl(t)}function po(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":po(n),Sr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Ty(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Na])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=kt(e.nextSibling),e===null)break}return null}function Ey(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=kt(e.nextSibling),e===null))return null;return e}function vo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function ky(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var bo=null;function wh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function Sh(e,t,n){switch(t=Zi(n),e){case"html":if(e=t.documentElement,!e)throw Error(o(452));return e;case"head":if(e=t.head,!e)throw Error(o(453));return e;case"body":if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function xl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Sr(e)}var St=new Map,xh=new Set;function Vi(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Wt=G.d;G.d={f:Ay,r:Cy,D:Dy,C:Uy,L:Ry,m:Oy,X:_y,S:My,M:zy};function Ay(){var e=Wt.f(),t=Ni();return e||t}function Cy(e){var t=Wn(e);t!==null&&t.tag===5&&t.type==="form"?Yc(t):Wt.r(e)}var Ua=typeof document>"u"?null:document;function Th(e,t,n){var a=Ua;if(a&&typeof t=="string"&&t){var l=mt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),xh.has(l)||(xh.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),qe(t,"link",e),Le(t),a.head.appendChild(t)))}}function Dy(e){Wt.D(e),Th("dns-prefetch",e,null)}function Uy(e,t){Wt.C(e,t),Th("preconnect",e,t)}function Ry(e,t,n){Wt.L(e,t,n);var a=Ua;if(a&&e&&t){var l='link[rel="preload"][as="'+mt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+mt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+mt(n.imageSizes)+'"]')):l+='[href="'+mt(e)+'"]';var i=l;switch(t){case"style":i=Ra(e);break;case"script":i=Oa(e)}St.has(i)||(e=k({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),St.set(i,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(Tl(i))||t==="script"&&a.querySelector(El(i))||(t=a.createElement("link"),qe(t,"link",e),Le(t),a.head.appendChild(t)))}}function Oy(e,t){Wt.m(e,t);var n=Ua;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+mt(a)+'"][href="'+mt(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Oa(e)}if(!St.has(i)&&(e=k({rel:"modulepreload",href:e},t),St.set(i,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(El(i)))return}a=n.createElement("link"),qe(a,"link",e),Le(a),n.head.appendChild(a)}}}function My(e,t,n){Wt.S(e,t,n);var a=Ua;if(a&&e){var l=Fn(a).hoistableStyles,i=Ra(e);t=t||"default";var u=l.get(i);if(!u){var s={loading:0,preload:null};if(u=a.querySelector(Tl(i)))s.loading=5;else{e=k({rel:"stylesheet",href:e,"data-precedence":t},n),(n=St.get(i))&&wo(e,n);var y=u=a.createElement("link");Le(y),qe(y,"link",e),y._p=new Promise(function(T,U){y.onload=T,y.onerror=U}),y.addEventListener("load",function(){s.loading|=1}),y.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Ki(u,t,a)}u={type:"stylesheet",instance:u,count:1,state:s},l.set(i,u)}}}function _y(e,t){Wt.X(e,t);var n=Ua;if(n&&e){var a=Fn(n).hoistableScripts,l=Oa(e),i=a.get(l);i||(i=n.querySelector(El(l)),i||(e=k({src:e,async:!0},t),(t=St.get(l))&&So(e,t),i=n.createElement("script"),Le(i),qe(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function zy(e,t){Wt.M(e,t);var n=Ua;if(n&&e){var a=Fn(n).hoistableScripts,l=Oa(e),i=a.get(l);i||(i=n.querySelector(El(l)),i||(e=k({src:e,async:!0,type:"module"},t),(t=St.get(l))&&So(e,t),i=n.createElement("script"),Le(i),qe(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Eh(e,t,n,a){var l=(l=ee.current)?Vi(l):null;if(!l)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Ra(n.href),n=Fn(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ra(n.href);var i=Fn(l).hoistableStyles,u=i.get(e);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=l.querySelector(Tl(e)))&&!i._p&&(u.instance=i,u.state.loading=5),St.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},St.set(e,n),i||jy(l,e,n,u.state))),t&&a===null)throw Error(o(528,""));return u}if(t&&a!==null)throw Error(o(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Oa(n),n=Fn(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Ra(e){return'href="'+mt(e)+'"'}function Tl(e){return'link[rel="stylesheet"]['+e+"]"}function kh(e){return k({},e,{"data-precedence":e.precedence,precedence:null})}function jy(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),qe(t,"link",n),Le(t),e.head.appendChild(t))}function Oa(e){return'[src="'+mt(e)+'"]'}function El(e){return"script[async]"+e}function Ah(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+mt(n.href)+'"]');if(a)return t.instance=a,Le(a),a;var l=k({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Le(a),qe(a,"style",l),Ki(a,n.precedence,e),t.instance=a;case"stylesheet":l=Ra(n.href);var i=e.querySelector(Tl(l));if(i)return t.state.loading|=4,t.instance=i,Le(i),i;a=kh(n),(l=St.get(l))&&wo(a,l),i=(e.ownerDocument||e).createElement("link"),Le(i);var u=i;return u._p=new Promise(function(s,y){u.onload=s,u.onerror=y}),qe(i,"link",a),t.state.loading|=4,Ki(i,n.precedence,e),t.instance=i;case"script":return i=Oa(n.src),(l=e.querySelector(El(i)))?(t.instance=l,Le(l),l):(a=n,(l=St.get(i))&&(a=k({},n),So(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),Le(l),qe(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(o(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Ki(a,n.precedence,e));return t.instance}function Ki(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,u=0;u<a.length;u++){var s=a[u];if(s.dataset.precedence===t)i=s;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function wo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function So(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ji=null;function Ch(e,t,n){if(Ji===null){var a=new Map,l=Ji=new Map;l.set(n,a)}else l=Ji,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[Na]||i[Ze]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var s=a.get(u);s?s.push(i):a.set(u,[i])}}return a}function Dh(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Ly(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Uh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var kl=null;function Ny(){}function By(e,t,n){if(kl===null)throw Error(o(475));var a=kl;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=Ra(n.href),i=e.querySelector(Tl(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=Wi.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=i,Le(i);return}i=e.ownerDocument||e,n=kh(n),(l=St.get(l))&&wo(n,l),i=i.createElement("link"),Le(i);var u=i;u._p=new Promise(function(s,y){u.onload=s,u.onerror=y}),qe(i,"link",n),t.instance=i}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=Wi.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}function Hy(){if(kl===null)throw Error(o(475));var e=kl;return e.stylesheets&&e.count===0&&xo(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&xo(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Wi(){if(this.count--,this.count===0){if(this.stylesheets)xo(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Fi=null;function xo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Fi=new Map,t.forEach(Gy,e),Fi=null,Wi.call(e))}function Gy(e,t){if(!(t.state.loading&4)){var n=Fi.get(e);if(n)var a=n.get(null);else{n=new Map,Fi.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),a=u)}a&&n.set(null,a)}l=t.instance,u=l.getAttribute("data-precedence"),i=n.get(u)||a,i===a&&n.set(null,l),n.set(u,l),this.count++,a=Wi.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Al={$$typeof:N,Provider:null,Consumer:null,_currentValue:P,_currentValue2:P,_threadCount:0};function Yy(e,t,n,a,l,i,u,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pr(0),this.hiddenUpdates=pr(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Rh(e,t,n,a,l,i,u,s,y,T,U,_){return e=new Yy(e,t,n,u,s,y,T,_),t=1,i===!0&&(t|=24),i=rt(3,null,null,t),e.current=i,i.stateNode=e,t=nu(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},ru(i),e}function Oh(e){return e?(e=oa,e):oa}function Mh(e,t,n,a,l,i){l=Oh(l),a.context===null?a.context=l:a.pendingContext=l,a=rn(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=un(e,a,t),n!==null&&(ft(n,e,t),nl(n,e,t))}function _h(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function To(e,t){_h(e,t),(e=e.alternate)&&_h(e,t)}function zh(e){if(e.tag===13){var t=ua(e,67108864);t!==null&&ft(t,e,67108864),To(e,67108864)}}var $i=!0;function qy(e,t,n,a){var l=O.T;O.T=null;var i=G.p;try{G.p=2,Eo(e,t,n,a)}finally{G.p=i,O.T=l}}function Xy(e,t,n,a){var l=O.T;O.T=null;var i=G.p;try{G.p=8,Eo(e,t,n,a)}finally{G.p=i,O.T=l}}function Eo(e,t,n,a){if($i){var l=ko(a);if(l===null)co(e,t,a,Pi,n),Lh(e,a);else if(Zy(l,e,t,n,a))a.stopPropagation();else if(Lh(e,a),t&4&&-1<Qy.indexOf(e)){for(;l!==null;){var i=Wn(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Cn(i.pendingLanes);if(u!==0){var s=i;for(s.pendingLanes|=2,s.entangledLanes|=2;u;){var y=1<<31-lt(u);s.entanglements[1]|=y,u&=~y}Ot(i),(fe&6)===0&&(ji=At()+500,bl(0))}}break;case 13:s=ua(i,2),s!==null&&ft(s,i,2),Ni(),To(i,2)}if(i=ko(a),i===null&&co(e,t,a,Pi,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else co(e,t,a,null,n)}}function ko(e){return e=Ur(e),Ao(e)}var Pi=null;function Ao(e){if(Pi=null,e=Jn(e),e!==null){var t=d(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=w(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Pi=e,null}function jh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ud()){case Jo:return 2;case Wo:return 8;case Ql:case Rd:return 32;case Fo:return 268435456;default:return 32}default:return 32}}var Co=!1,wn=null,Sn=null,xn=null,Cl=new Map,Dl=new Map,Tn=[],Qy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lh(e,t){switch(e){case"focusin":case"focusout":wn=null;break;case"dragenter":case"dragleave":Sn=null;break;case"mouseover":case"mouseout":xn=null;break;case"pointerover":case"pointerout":Cl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Dl.delete(t.pointerId)}}function Ul(e,t,n,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Wn(t),t!==null&&zh(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Zy(e,t,n,a,l){switch(t){case"focusin":return wn=Ul(wn,e,t,n,a,l),!0;case"dragenter":return Sn=Ul(Sn,e,t,n,a,l),!0;case"mouseover":return xn=Ul(xn,e,t,n,a,l),!0;case"pointerover":var i=l.pointerId;return Cl.set(i,Ul(Cl.get(i)||null,e,t,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,Dl.set(i,Ul(Dl.get(i)||null,e,t,n,a,l)),!0}return!1}function Nh(e){var t=Jn(e.target);if(t!==null){var n=d(t);if(n!==null){if(t=n.tag,t===13){if(t=w(n),t!==null){e.blockedOn=t,Bd(e.priority,function(){if(n.tag===13){var a=ct();a=vr(a);var l=ua(n,a);l!==null&&ft(l,n,a),To(n,a)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ii(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ko(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Dr=a,n.target.dispatchEvent(a),Dr=null}else return t=Wn(n),t!==null&&zh(t),e.blockedOn=n,!1;t.shift()}return!0}function Bh(e,t,n){Ii(e)&&n.delete(t)}function Vy(){Co=!1,wn!==null&&Ii(wn)&&(wn=null),Sn!==null&&Ii(Sn)&&(Sn=null),xn!==null&&Ii(xn)&&(xn=null),Cl.forEach(Bh),Dl.forEach(Bh)}function er(e,t){e.blockedOn===t&&(e.blockedOn=null,Co||(Co=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Vy)))}var tr=null;function Hh(e){tr!==e&&(tr=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){tr===e&&(tr=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Ao(a||n)===null)continue;break}var i=Wn(n);i!==null&&(e.splice(t,3),t-=3,ku(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function Rl(e){function t(y){return er(y,e)}wn!==null&&er(wn,e),Sn!==null&&er(Sn,e),xn!==null&&er(xn,e),Cl.forEach(t),Dl.forEach(t);for(var n=0;n<Tn.length;n++){var a=Tn[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Tn.length&&(n=Tn[0],n.blockedOn===null);)Nh(n),n.blockedOn===null&&Tn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],u=l[$e]||null;if(typeof i=="function")u||Hh(n);else if(u){var s=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[$e]||null)s=u.formAction;else if(Ao(l)!==null)continue}else s=u.action;typeof s=="function"?n[a+1]=s:(n.splice(a,3),a-=3),Hh(n)}}}function Do(e){this._internalRoot=e}nr.prototype.render=Do.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));var n=t.current,a=ct();Mh(n,a,e,t,null,null)},nr.prototype.unmount=Do.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Mh(e.current,2,null,e,null,null),Ni(),t[Kn]=null}};function nr(e){this._internalRoot=e}nr.prototype.unstable_scheduleHydration=function(e){if(e){var t=ts();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Tn.length&&t!==0&&t<Tn[n].priority;n++);Tn.splice(n,0,e),n===0&&Nh(e)}};var Gh=c.version;if(Gh!=="19.1.0")throw Error(o(527,Gh,"19.1.0"));G.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=v(t),e=e!==null?m(e):null,e=e===null?null:e.stateNode,e};var Ky={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ar=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ar.isDisabled&&ar.supportsFiber)try{za=ar.inject(Ky),at=ar}catch{}}return Ml.createRoot=function(e,t){if(!h(e))throw Error(o(299));var n=!1,a="",l=tf,i=nf,u=af,s=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(s=t.unstable_transitionCallbacks)),t=Rh(e,1,!1,null,null,n,a,l,i,u,s,null),e[Kn]=t.current,so(e),new Do(t)},Ml.hydrateRoot=function(e,t,n){if(!h(e))throw Error(o(299));var a=!1,l="",i=tf,u=nf,s=af,y=null,T=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(y=n.unstable_transitionCallbacks),n.formState!==void 0&&(T=n.formState)),t=Rh(e,1,!0,t,n??null,a,l,i,u,s,y,T),t.context=Oh(null),n=t.current,a=ct(),a=vr(a),l=rn(a),l.callback=null,un(n,l,a),n=a,t.current.lanes=n,La(t,n),Ot(t),e[Kn]=t.current,so(e),new nr(t)},Ml.version="19.1.0",Ml}var Fh;function ag(){if(Fh)return Ro.exports;Fh=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(c){console.error(c)}}return r(),Ro.exports=ng(),Ro.exports}var lg=ag(),D=Go(),_l={},$h;function ig(){if($h)return _l;$h=1,Object.defineProperty(_l,"__esModule",{value:!0}),_l.parse=w,_l.serialize=m;const r=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,c=/^[\u0021-\u003A\u003C-\u007E]*$/,f=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,o=/^[\u0020-\u003A\u003D-\u007E]*$/,h=Object.prototype.toString,d=(()=>{const R=function(){};return R.prototype=Object.create(null),R})();function w(R,q){const z=new d,Y=R.length;if(Y<2)return z;const X=(q==null?void 0:q.decode)||k;let B=0;do{const Z=R.indexOf("=",B);if(Z===-1)break;const N=R.indexOf(";",B),te=N===-1?Y:N;if(Z>te){B=R.lastIndexOf(";",Z-1)+1;continue}const K=x(R,B,Z),Oe=v(R,Z,K),Ee=R.slice(K,Oe);if(z[Ee]===void 0){let De=x(R,Z+1,te),be=v(R,te,De);const Je=X(R.slice(De,be));z[Ee]=Je}B=te+1}while(B<Y);return z}function x(R,q,z){do{const Y=R.charCodeAt(q);if(Y!==32&&Y!==9)return q}while(++q<z);return z}function v(R,q,z){for(;q>z;){const Y=R.charCodeAt(--q);if(Y!==32&&Y!==9)return q+1}return z}function m(R,q,z){const Y=(z==null?void 0:z.encode)||encodeURIComponent;if(!r.test(R))throw new TypeError(`argument name is invalid: ${R}`);const X=Y(q);if(!c.test(X))throw new TypeError(`argument val is invalid: ${q}`);let B=R+"="+X;if(!z)return B;if(z.maxAge!==void 0){if(!Number.isInteger(z.maxAge))throw new TypeError(`option maxAge is invalid: ${z.maxAge}`);B+="; Max-Age="+z.maxAge}if(z.domain){if(!f.test(z.domain))throw new TypeError(`option domain is invalid: ${z.domain}`);B+="; Domain="+z.domain}if(z.path){if(!o.test(z.path))throw new TypeError(`option path is invalid: ${z.path}`);B+="; Path="+z.path}if(z.expires){if(!L(z.expires)||!Number.isFinite(z.expires.valueOf()))throw new TypeError(`option expires is invalid: ${z.expires}`);B+="; Expires="+z.expires.toUTCString()}if(z.httpOnly&&(B+="; HttpOnly"),z.secure&&(B+="; Secure"),z.partitioned&&(B+="; Partitioned"),z.priority)switch(typeof z.priority=="string"?z.priority.toLowerCase():void 0){case"low":B+="; Priority=Low";break;case"medium":B+="; Priority=Medium";break;case"high":B+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${z.priority}`)}if(z.sameSite)switch(typeof z.sameSite=="string"?z.sameSite.toLowerCase():z.sameSite){case!0:case"strict":B+="; SameSite=Strict";break;case"lax":B+="; SameSite=Lax";break;case"none":B+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${z.sameSite}`)}return B}function k(R){if(R.indexOf("%")===-1)return R;try{return decodeURIComponent(R)}catch{return R}}function L(R){return h.call(R)==="[object Date]"}return _l}ig();var Ph="popstate";function rg(r={}){function c(h,d){let{pathname:w="/",search:x="",hash:v=""}=Vn(h.location.hash.substring(1));return!w.startsWith("/")&&!w.startsWith(".")&&(w="/"+w),No("",{pathname:w,search:x,hash:v},d.state&&d.state.usr||null,d.state&&d.state.key||"default")}function f(h,d){let w=h.document.querySelector("base"),x="";if(w&&w.getAttribute("href")){let v=h.location.href,m=v.indexOf("#");x=m===-1?v:v.slice(0,m)}return x+"#"+(typeof d=="string"?d:Bl(d))}function o(h,d){xt(h.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(d)})`)}return og(c,f,o,r)}function Te(r,c){if(r===!1||r===null||typeof r>"u")throw new Error(c)}function xt(r,c){if(!r){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function ug(){return Math.random().toString(36).substring(2,10)}function Ih(r,c){return{usr:r.state,key:r.key,idx:c}}function No(r,c,f=null,o){return{pathname:typeof r=="string"?r:r.pathname,search:"",hash:"",...typeof c=="string"?Vn(c):c,state:f,key:c&&c.key||o||ug()}}function Bl({pathname:r="/",search:c="",hash:f=""}){return c&&c!=="?"&&(r+=c.charAt(0)==="?"?c:"?"+c),f&&f!=="#"&&(r+=f.charAt(0)==="#"?f:"#"+f),r}function Vn(r){let c={};if(r){let f=r.indexOf("#");f>=0&&(c.hash=r.substring(f),r=r.substring(0,f));let o=r.indexOf("?");o>=0&&(c.search=r.substring(o),r=r.substring(0,o)),r&&(c.pathname=r)}return c}function og(r,c,f,o={}){let{window:h=document.defaultView,v5Compat:d=!1}=o,w=h.history,x="POP",v=null,m=k();m==null&&(m=0,w.replaceState({...w.state,idx:m},""));function k(){return(w.state||{idx:null}).idx}function L(){x="POP";let X=k(),B=X==null?null:X-m;m=X,v&&v({action:x,location:Y.location,delta:B})}function R(X,B){x="PUSH";let Z=No(Y.location,X,B);f&&f(Z,X),m=k()+1;let N=Ih(Z,m),te=Y.createHref(Z);try{w.pushState(N,"",te)}catch(K){if(K instanceof DOMException&&K.name==="DataCloneError")throw K;h.location.assign(te)}d&&v&&v({action:x,location:Y.location,delta:1})}function q(X,B){x="REPLACE";let Z=No(Y.location,X,B);f&&f(Z,X),m=k();let N=Ih(Z,m),te=Y.createHref(Z);w.replaceState(N,"",te),d&&v&&v({action:x,location:Y.location,delta:0})}function z(X){return sg(X)}let Y={get action(){return x},get location(){return r(h,w)},listen(X){if(v)throw new Error("A history only accepts one active listener");return h.addEventListener(Ph,L),v=X,()=>{h.removeEventListener(Ph,L),v=null}},createHref(X){return c(h,X)},createURL:z,encodeLocation(X){let B=z(X);return{pathname:B.pathname,search:B.search,hash:B.hash}},push:R,replace:q,go(X){return w.go(X)}};return Y}function sg(r,c=!1){let f="http://localhost";typeof window<"u"&&(f=window.location.origin!=="null"?window.location.origin:window.location.href),Te(f,"No window.location.(origin|href) available to create URL");let o=typeof r=="string"?r:Bl(r);return o=o.replace(/ $/,"%20"),!c&&o.startsWith("//")&&(o=f+o),new URL(o,f)}function ud(r,c,f="/"){return cg(r,c,f,!1)}function cg(r,c,f,o){let h=typeof c=="string"?Vn(c):c,d=Pt(h.pathname||"/",f);if(d==null)return null;let w=od(r);fg(w);let x=null;for(let v=0;x==null&&v<w.length;++v){let m=xg(d);x=wg(w[v],m,o)}return x}function od(r,c=[],f=[],o=""){let h=(d,w,x)=>{let v={relativePath:x===void 0?d.path||"":x,caseSensitive:d.caseSensitive===!0,childrenIndex:w,route:d};v.relativePath.startsWith("/")&&(Te(v.relativePath.startsWith(o),`Absolute route path "${v.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(o.length));let m=$t([o,v.relativePath]),k=f.concat(v);d.children&&d.children.length>0&&(Te(d.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${m}".`),od(d.children,c,k,m)),!(d.path==null&&!d.index)&&c.push({path:m,score:vg(m,d.index),routesMeta:k})};return r.forEach((d,w)=>{var x;if(d.path===""||!((x=d.path)!=null&&x.includes("?")))h(d,w);else for(let v of sd(d.path))h(d,w,v)}),c}function sd(r){let c=r.split("/");if(c.length===0)return[];let[f,...o]=c,h=f.endsWith("?"),d=f.replace(/\?$/,"");if(o.length===0)return h?[d,""]:[d];let w=sd(o.join("/")),x=[];return x.push(...w.map(v=>v===""?d:[d,v].join("/"))),h&&x.push(...w),x.map(v=>r.startsWith("/")&&v===""?"/":v)}function fg(r){r.sort((c,f)=>c.score!==f.score?f.score-c.score:bg(c.routesMeta.map(o=>o.childrenIndex),f.routesMeta.map(o=>o.childrenIndex)))}var hg=/^:[\w-]+$/,dg=3,mg=2,yg=1,gg=10,pg=-2,ed=r=>r==="*";function vg(r,c){let f=r.split("/"),o=f.length;return f.some(ed)&&(o+=pg),c&&(o+=mg),f.filter(h=>!ed(h)).reduce((h,d)=>h+(hg.test(d)?dg:d===""?yg:gg),o)}function bg(r,c){return r.length===c.length&&r.slice(0,-1).every((o,h)=>o===c[h])?r[r.length-1]-c[c.length-1]:0}function wg(r,c,f=!1){let{routesMeta:o}=r,h={},d="/",w=[];for(let x=0;x<o.length;++x){let v=o[x],m=x===o.length-1,k=d==="/"?c:c.slice(d.length)||"/",L=or({path:v.relativePath,caseSensitive:v.caseSensitive,end:m},k),R=v.route;if(!L&&m&&f&&!o[o.length-1].route.index&&(L=or({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},k)),!L)return null;Object.assign(h,L.params),w.push({params:h,pathname:$t([d,L.pathname]),pathnameBase:Ag($t([d,L.pathnameBase])),route:R}),L.pathnameBase!=="/"&&(d=$t([d,L.pathnameBase]))}return w}function or(r,c){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[f,o]=Sg(r.path,r.caseSensitive,r.end),h=c.match(f);if(!h)return null;let d=h[0],w=d.replace(/(.)\/+$/,"$1"),x=h.slice(1);return{params:o.reduce((m,{paramName:k,isOptional:L},R)=>{if(k==="*"){let z=x[R]||"";w=d.slice(0,d.length-z.length).replace(/(.)\/+$/,"$1")}const q=x[R];return L&&!q?m[k]=void 0:m[k]=(q||"").replace(/%2F/g,"/"),m},{}),pathname:d,pathnameBase:w,pattern:r}}function Sg(r,c=!1,f=!0){xt(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${r}" will be treated as if it were "${r.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/,"/*")}".`);let o=[],h="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(w,x,v)=>(o.push({paramName:x,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)"));return r.endsWith("*")?(o.push({paramName:"*"}),h+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):f?h+="\\/*$":r!==""&&r!=="/"&&(h+="(?:(?=\\/|$))"),[new RegExp(h,c?void 0:"i"),o]}function xg(r){try{return r.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return xt(!1,`The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),r}}function Pt(r,c){if(c==="/")return r;if(!r.toLowerCase().startsWith(c.toLowerCase()))return null;let f=c.endsWith("/")?c.length-1:c.length,o=r.charAt(f);return o&&o!=="/"?null:r.slice(f)||"/"}function Tg(r,c="/"){let{pathname:f,search:o="",hash:h=""}=typeof r=="string"?Vn(r):r;return{pathname:f?f.startsWith("/")?f:Eg(f,c):c,search:Cg(o),hash:Dg(h)}}function Eg(r,c){let f=c.replace(/\/+$/,"").split("/");return r.split("/").forEach(h=>{h===".."?f.length>1&&f.pop():h!=="."&&f.push(h)}),f.length>1?f.join("/"):"/"}function jo(r,c,f,o){return`Cannot include a '${r}' character in a manually specified \`to.${c}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${f}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function kg(r){return r.filter((c,f)=>f===0||c.route.path&&c.route.path.length>0)}function cd(r){let c=kg(r);return c.map((f,o)=>o===c.length-1?f.pathname:f.pathnameBase)}function fd(r,c,f,o=!1){let h;typeof r=="string"?h=Vn(r):(h={...r},Te(!h.pathname||!h.pathname.includes("?"),jo("?","pathname","search",h)),Te(!h.pathname||!h.pathname.includes("#"),jo("#","pathname","hash",h)),Te(!h.search||!h.search.includes("#"),jo("#","search","hash",h)));let d=r===""||h.pathname==="",w=d?"/":h.pathname,x;if(w==null)x=f;else{let L=c.length-1;if(!o&&w.startsWith("..")){let R=w.split("/");for(;R[0]==="..";)R.shift(),L-=1;h.pathname=R.join("/")}x=L>=0?c[L]:"/"}let v=Tg(h,x),m=w&&w!=="/"&&w.endsWith("/"),k=(d||w===".")&&f.endsWith("/");return!v.pathname.endsWith("/")&&(m||k)&&(v.pathname+="/"),v}var $t=r=>r.join("/").replace(/\/\/+/g,"/"),Ag=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),Cg=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,Dg=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r;function Ug(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}var hd=["POST","PUT","PATCH","DELETE"];new Set(hd);var Rg=["GET",...hd];new Set(Rg);var _a=D.createContext(null);_a.displayName="DataRouter";var cr=D.createContext(null);cr.displayName="DataRouterState";var dd=D.createContext({isTransitioning:!1});dd.displayName="ViewTransition";var Og=D.createContext(new Map);Og.displayName="Fetchers";var Mg=D.createContext(null);Mg.displayName="Await";var Mt=D.createContext(null);Mt.displayName="Navigation";var Hl=D.createContext(null);Hl.displayName="Location";var _t=D.createContext({outlet:null,matches:[],isDataRoute:!1});_t.displayName="Route";var Yo=D.createContext(null);Yo.displayName="RouteError";function _g(r,{relative:c}={}){Te(Gl(),"useHref() may be used only in the context of a <Router> component.");let{basename:f,navigator:o}=D.useContext(Mt),{hash:h,pathname:d,search:w}=Yl(r,{relative:c}),x=d;return f!=="/"&&(x=d==="/"?f:$t([f,d])),o.createHref({pathname:x,search:w,hash:h})}function Gl(){return D.useContext(Hl)!=null}function zt(){return Te(Gl(),"useLocation() may be used only in the context of a <Router> component."),D.useContext(Hl).location}var md="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function yd(r){D.useContext(Mt).static||D.useLayoutEffect(r)}function gd(){let{isDataRoute:r}=D.useContext(_t);return r?Kg():zg()}function zg(){Te(Gl(),"useNavigate() may be used only in the context of a <Router> component.");let r=D.useContext(_a),{basename:c,navigator:f}=D.useContext(Mt),{matches:o}=D.useContext(_t),{pathname:h}=zt(),d=JSON.stringify(cd(o)),w=D.useRef(!1);return yd(()=>{w.current=!0}),D.useCallback((v,m={})=>{if(xt(w.current,md),!w.current)return;if(typeof v=="number"){f.go(v);return}let k=fd(v,JSON.parse(d),h,m.relative==="path");r==null&&c!=="/"&&(k.pathname=k.pathname==="/"?c:$t([c,k.pathname])),(m.replace?f.replace:f.push)(k,m.state,m)},[c,f,d,h,r])}D.createContext(null);function jg(){let{matches:r}=D.useContext(_t),c=r[r.length-1];return c?c.params:{}}function Yl(r,{relative:c}={}){let{matches:f}=D.useContext(_t),{pathname:o}=zt(),h=JSON.stringify(cd(f));return D.useMemo(()=>fd(r,JSON.parse(h),o,c==="path"),[r,h,o,c])}function Lg(r,c){return pd(r,c)}function pd(r,c,f,o){var B;Te(Gl(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:h}=D.useContext(Mt),{matches:d}=D.useContext(_t),w=d[d.length-1],x=w?w.params:{},v=w?w.pathname:"/",m=w?w.pathnameBase:"/",k=w&&w.route;{let Z=k&&k.path||"";vd(v,!k||Z.endsWith("*")||Z.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${Z}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${Z}"> to <Route path="${Z==="/"?"*":`${Z}/*`}">.`)}let L=zt(),R;if(c){let Z=typeof c=="string"?Vn(c):c;Te(m==="/"||((B=Z.pathname)==null?void 0:B.startsWith(m)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${Z.pathname}" was given in the \`location\` prop.`),R=Z}else R=L;let q=R.pathname||"/",z=q;if(m!=="/"){let Z=m.replace(/^\//,"").split("/");z="/"+q.replace(/^\//,"").split("/").slice(Z.length).join("/")}let Y=ud(r,{pathname:z});xt(k||Y!=null,`No routes matched location "${R.pathname}${R.search}${R.hash}" `),xt(Y==null||Y[Y.length-1].route.element!==void 0||Y[Y.length-1].route.Component!==void 0||Y[Y.length-1].route.lazy!==void 0,`Matched leaf route at location "${R.pathname}${R.search}${R.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let X=Yg(Y&&Y.map(Z=>Object.assign({},Z,{params:Object.assign({},x,Z.params),pathname:$t([m,h.encodeLocation?h.encodeLocation(Z.pathname).pathname:Z.pathname]),pathnameBase:Z.pathnameBase==="/"?m:$t([m,h.encodeLocation?h.encodeLocation(Z.pathnameBase).pathname:Z.pathnameBase])})),d,f,o);return c&&X?D.createElement(Hl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...R},navigationType:"POP"}},X):X}function Ng(){let r=Vg(),c=Ug(r)?`${r.status} ${r.statusText}`:r instanceof Error?r.message:JSON.stringify(r),f=r instanceof Error?r.stack:null,o="rgba(200,200,200, 0.5)",h={padding:"0.5rem",backgroundColor:o},d={padding:"2px 4px",backgroundColor:o},w=null;return console.error("Error handled by React Router default ErrorBoundary:",r),w=D.createElement(D.Fragment,null,D.createElement("p",null,"💿 Hey developer 👋"),D.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",D.createElement("code",{style:d},"ErrorBoundary")," or"," ",D.createElement("code",{style:d},"errorElement")," prop on your route.")),D.createElement(D.Fragment,null,D.createElement("h2",null,"Unexpected Application Error!"),D.createElement("h3",{style:{fontStyle:"italic"}},c),f?D.createElement("pre",{style:h},f):null,w)}var Bg=D.createElement(Ng,null),Hg=class extends D.Component{constructor(r){super(r),this.state={location:r.location,revalidation:r.revalidation,error:r.error}}static getDerivedStateFromError(r){return{error:r}}static getDerivedStateFromProps(r,c){return c.location!==r.location||c.revalidation!=="idle"&&r.revalidation==="idle"?{error:r.error,location:r.location,revalidation:r.revalidation}:{error:r.error!==void 0?r.error:c.error,location:c.location,revalidation:r.revalidation||c.revalidation}}componentDidCatch(r,c){console.error("React Router caught the following error during render",r,c)}render(){return this.state.error!==void 0?D.createElement(_t.Provider,{value:this.props.routeContext},D.createElement(Yo.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Gg({routeContext:r,match:c,children:f}){let o=D.useContext(_a);return o&&o.static&&o.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=c.route.id),D.createElement(_t.Provider,{value:r},f)}function Yg(r,c=[],f=null,o=null){if(r==null){if(!f)return null;if(f.errors)r=f.matches;else if(c.length===0&&!f.initialized&&f.matches.length>0)r=f.matches;else return null}let h=r,d=f==null?void 0:f.errors;if(d!=null){let v=h.findIndex(m=>m.route.id&&(d==null?void 0:d[m.route.id])!==void 0);Te(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),h=h.slice(0,Math.min(h.length,v+1))}let w=!1,x=-1;if(f)for(let v=0;v<h.length;v++){let m=h[v];if((m.route.HydrateFallback||m.route.hydrateFallbackElement)&&(x=v),m.route.id){let{loaderData:k,errors:L}=f,R=m.route.loader&&!k.hasOwnProperty(m.route.id)&&(!L||L[m.route.id]===void 0);if(m.route.lazy||R){w=!0,x>=0?h=h.slice(0,x+1):h=[h[0]];break}}}return h.reduceRight((v,m,k)=>{let L,R=!1,q=null,z=null;f&&(L=d&&m.route.id?d[m.route.id]:void 0,q=m.route.errorElement||Bg,w&&(x<0&&k===0?(vd("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),R=!0,z=null):x===k&&(R=!0,z=m.route.hydrateFallbackElement||null)));let Y=c.concat(h.slice(0,k+1)),X=()=>{let B;return L?B=q:R?B=z:m.route.Component?B=D.createElement(m.route.Component,null):m.route.element?B=m.route.element:B=v,D.createElement(Gg,{match:m,routeContext:{outlet:v,matches:Y,isDataRoute:f!=null},children:B})};return f&&(m.route.ErrorBoundary||m.route.errorElement||k===0)?D.createElement(Hg,{location:f.location,revalidation:f.revalidation,component:q,error:L,children:X(),routeContext:{outlet:null,matches:Y,isDataRoute:!0}}):X()},null)}function qo(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function qg(r){let c=D.useContext(_a);return Te(c,qo(r)),c}function Xg(r){let c=D.useContext(cr);return Te(c,qo(r)),c}function Qg(r){let c=D.useContext(_t);return Te(c,qo(r)),c}function Xo(r){let c=Qg(r),f=c.matches[c.matches.length-1];return Te(f.route.id,`${r} can only be used on routes that contain a unique "id"`),f.route.id}function Zg(){return Xo("useRouteId")}function Vg(){var o;let r=D.useContext(Yo),c=Xg("useRouteError"),f=Xo("useRouteError");return r!==void 0?r:(o=c.errors)==null?void 0:o[f]}function Kg(){let{router:r}=qg("useNavigate"),c=Xo("useNavigate"),f=D.useRef(!1);return yd(()=>{f.current=!0}),D.useCallback(async(h,d={})=>{xt(f.current,md),f.current&&(typeof h=="number"?r.navigate(h):await r.navigate(h,{fromRouteId:c,...d}))},[r,c])}var td={};function vd(r,c,f){!c&&!td[r]&&(td[r]=!0,xt(!1,f))}D.memo(Jg);function Jg({routes:r,future:c,state:f}){return pd(r,void 0,f,c)}function Ft(r){Te(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Wg({basename:r="/",children:c=null,location:f,navigationType:o="POP",navigator:h,static:d=!1}){Te(!Gl(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let w=r.replace(/^\/*/,"/"),x=D.useMemo(()=>({basename:w,navigator:h,static:d,future:{}}),[w,h,d]);typeof f=="string"&&(f=Vn(f));let{pathname:v="/",search:m="",hash:k="",state:L=null,key:R="default"}=f,q=D.useMemo(()=>{let z=Pt(v,w);return z==null?null:{location:{pathname:z,search:m,hash:k,state:L,key:R},navigationType:o}},[w,v,m,k,L,R,o]);return xt(q!=null,`<Router basename="${w}"> is not able to match the URL "${v}${m}${k}" because it does not start with the basename, so the <Router> won't render anything.`),q==null?null:D.createElement(Mt.Provider,{value:x},D.createElement(Hl.Provider,{children:c,value:q}))}function Fg({children:r,location:c}){return Lg(Bo(r),c)}function Bo(r,c=[]){let f=[];return D.Children.forEach(r,(o,h)=>{if(!D.isValidElement(o))return;let d=[...c,h];if(o.type===D.Fragment){f.push.apply(f,Bo(o.props.children,d));return}Te(o.type===Ft,`[${typeof o.type=="string"?o.type:o.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Te(!o.props.index||!o.props.children,"An index route cannot have child routes.");let w={id:o.props.id||d.join("-"),caseSensitive:o.props.caseSensitive,element:o.props.element,Component:o.props.Component,index:o.props.index,path:o.props.path,loader:o.props.loader,action:o.props.action,hydrateFallbackElement:o.props.hydrateFallbackElement,HydrateFallback:o.props.HydrateFallback,errorElement:o.props.errorElement,ErrorBoundary:o.props.ErrorBoundary,hasErrorBoundary:o.props.hasErrorBoundary===!0||o.props.ErrorBoundary!=null||o.props.errorElement!=null,shouldRevalidate:o.props.shouldRevalidate,handle:o.props.handle,lazy:o.props.lazy};o.props.children&&(w.children=Bo(o.props.children,d)),f.push(w)}),f}var rr="get",ur="application/x-www-form-urlencoded";function fr(r){return r!=null&&typeof r.tagName=="string"}function $g(r){return fr(r)&&r.tagName.toLowerCase()==="button"}function Pg(r){return fr(r)&&r.tagName.toLowerCase()==="form"}function Ig(r){return fr(r)&&r.tagName.toLowerCase()==="input"}function ep(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function tp(r,c){return r.button===0&&(!c||c==="_self")&&!ep(r)}function Ho(r=""){return new URLSearchParams(typeof r=="string"||Array.isArray(r)||r instanceof URLSearchParams?r:Object.keys(r).reduce((c,f)=>{let o=r[f];return c.concat(Array.isArray(o)?o.map(h=>[f,h]):[[f,o]])},[]))}function np(r,c){let f=Ho(r);return c&&c.forEach((o,h)=>{f.has(h)||c.getAll(h).forEach(d=>{f.append(h,d)})}),f}var lr=null;function ap(){if(lr===null)try{new FormData(document.createElement("form"),0),lr=!1}catch{lr=!0}return lr}var lp=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Lo(r){return r!=null&&!lp.has(r)?(xt(!1,`"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ur}"`),null):r}function ip(r,c){let f,o,h,d,w;if(Pg(r)){let x=r.getAttribute("action");o=x?Pt(x,c):null,f=r.getAttribute("method")||rr,h=Lo(r.getAttribute("enctype"))||ur,d=new FormData(r)}else if($g(r)||Ig(r)&&(r.type==="submit"||r.type==="image")){let x=r.form;if(x==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let v=r.getAttribute("formaction")||x.getAttribute("action");if(o=v?Pt(v,c):null,f=r.getAttribute("formmethod")||x.getAttribute("method")||rr,h=Lo(r.getAttribute("formenctype"))||Lo(x.getAttribute("enctype"))||ur,d=new FormData(x,r),!ap()){let{name:m,type:k,value:L}=r;if(k==="image"){let R=m?`${m}.`:"";d.append(`${R}x`,"0"),d.append(`${R}y`,"0")}else m&&d.append(m,L)}}else{if(fr(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');f=rr,o=null,h=ur,w=r}return d&&h==="text/plain"&&(w=d,d=void 0),{action:o,method:f.toLowerCase(),encType:h,formData:d,body:w}}function Qo(r,c){if(r===!1||r===null||typeof r>"u")throw new Error(c)}async function rp(r,c){if(r.id in c)return c[r.id];try{let f=await import(r.module);return c[r.id]=f,f}catch(f){return console.error(`Error loading route module \`${r.module}\`, reloading page...`),console.error(f),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function up(r){return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}async function op(r,c,f){let o=await Promise.all(r.map(async h=>{let d=c.routes[h.route.id];if(d){let w=await rp(d,f);return w.links?w.links():[]}return[]}));return hp(o.flat(1).filter(up).filter(h=>h.rel==="stylesheet"||h.rel==="preload").map(h=>h.rel==="stylesheet"?{...h,rel:"prefetch",as:"style"}:{...h,rel:"prefetch"}))}function nd(r,c,f,o,h,d){let w=(v,m)=>f[m]?v.route.id!==f[m].route.id:!0,x=(v,m)=>{var k;return f[m].pathname!==v.pathname||((k=f[m].route.path)==null?void 0:k.endsWith("*"))&&f[m].params["*"]!==v.params["*"]};return d==="assets"?c.filter((v,m)=>w(v,m)||x(v,m)):d==="data"?c.filter((v,m)=>{var L;let k=o.routes[v.route.id];if(!k||!k.hasLoader)return!1;if(w(v,m)||x(v,m))return!0;if(v.route.shouldRevalidate){let R=v.route.shouldRevalidate({currentUrl:new URL(h.pathname+h.search+h.hash,window.origin),currentParams:((L=f[0])==null?void 0:L.params)||{},nextUrl:new URL(r,window.origin),nextParams:v.params,defaultShouldRevalidate:!0});if(typeof R=="boolean")return R}return!0}):[]}function sp(r,c,{includeHydrateFallback:f}={}){return cp(r.map(o=>{let h=c.routes[o.route.id];if(!h)return[];let d=[h.module];return h.clientActionModule&&(d=d.concat(h.clientActionModule)),h.clientLoaderModule&&(d=d.concat(h.clientLoaderModule)),f&&h.hydrateFallbackModule&&(d=d.concat(h.hydrateFallbackModule)),h.imports&&(d=d.concat(h.imports)),d}).flat(1))}function cp(r){return[...new Set(r)]}function fp(r){let c={},f=Object.keys(r).sort();for(let o of f)c[o]=r[o];return c}function hp(r,c){let f=new Set;return new Set(c),r.reduce((o,h)=>{let d=JSON.stringify(fp(h));return f.has(d)||(f.add(d),o.push({key:d,link:h})),o},[])}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var dp=new Set([100,101,204,205]);function mp(r,c){let f=typeof r=="string"?new URL(r,typeof window>"u"?"server://singlefetch/":window.location.origin):r;return f.pathname==="/"?f.pathname="_root.data":c&&Pt(f.pathname,c)==="/"?f.pathname=`${c.replace(/\/$/,"")}/_root.data`:f.pathname=`${f.pathname.replace(/\/$/,"")}.data`,f}function bd(){let r=D.useContext(_a);return Qo(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}function yp(){let r=D.useContext(cr);return Qo(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}var Zo=D.createContext(void 0);Zo.displayName="FrameworkContext";function wd(){let r=D.useContext(Zo);return Qo(r,"You must render this element inside a <HydratedRouter> element"),r}function gp(r,c){let f=D.useContext(Zo),[o,h]=D.useState(!1),[d,w]=D.useState(!1),{onFocus:x,onBlur:v,onMouseEnter:m,onMouseLeave:k,onTouchStart:L}=c,R=D.useRef(null);D.useEffect(()=>{if(r==="render"&&w(!0),r==="viewport"){let Y=B=>{B.forEach(Z=>{w(Z.isIntersecting)})},X=new IntersectionObserver(Y,{threshold:.5});return R.current&&X.observe(R.current),()=>{X.disconnect()}}},[r]),D.useEffect(()=>{if(o){let Y=setTimeout(()=>{w(!0)},100);return()=>{clearTimeout(Y)}}},[o]);let q=()=>{h(!0)},z=()=>{h(!1),w(!1)};return f?r!=="intent"?[d,R,{}]:[d,R,{onFocus:zl(x,q),onBlur:zl(v,z),onMouseEnter:zl(m,q),onMouseLeave:zl(k,z),onTouchStart:zl(L,q)}]:[!1,R,{}]}function zl(r,c){return f=>{r&&r(f),f.defaultPrevented||c(f)}}function pp({page:r,...c}){let{router:f}=bd(),o=D.useMemo(()=>ud(f.routes,r,f.basename),[f.routes,r,f.basename]);return o?D.createElement(bp,{page:r,matches:o,...c}):null}function vp(r){let{manifest:c,routeModules:f}=wd(),[o,h]=D.useState([]);return D.useEffect(()=>{let d=!1;return op(r,c,f).then(w=>{d||h(w)}),()=>{d=!0}},[r,c,f]),o}function bp({page:r,matches:c,...f}){let o=zt(),{manifest:h,routeModules:d}=wd(),{basename:w}=bd(),{loaderData:x,matches:v}=yp(),m=D.useMemo(()=>nd(r,c,v,h,o,"data"),[r,c,v,h,o]),k=D.useMemo(()=>nd(r,c,v,h,o,"assets"),[r,c,v,h,o]),L=D.useMemo(()=>{if(r===o.pathname+o.search+o.hash)return[];let z=new Set,Y=!1;if(c.forEach(B=>{var N;let Z=h.routes[B.route.id];!Z||!Z.hasLoader||(!m.some(te=>te.route.id===B.route.id)&&B.route.id in x&&((N=d[B.route.id])!=null&&N.shouldRevalidate)||Z.hasClientLoader?Y=!0:z.add(B.route.id))}),z.size===0)return[];let X=mp(r,w);return Y&&z.size>0&&X.searchParams.set("_routes",c.filter(B=>z.has(B.route.id)).map(B=>B.route.id).join(",")),[X.pathname+X.search]},[w,x,o,h,m,c,r,d]),R=D.useMemo(()=>sp(k,h),[k,h]),q=vp(k);return D.createElement(D.Fragment,null,L.map(z=>D.createElement("link",{key:z,rel:"prefetch",as:"fetch",href:z,...f})),R.map(z=>D.createElement("link",{key:z,rel:"modulepreload",href:z,...f})),q.map(({key:z,link:Y})=>D.createElement("link",{key:z,...Y})))}function wp(...r){return c=>{r.forEach(f=>{typeof f=="function"?f(c):f!=null&&(f.current=c)})}}var Sd=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Sd&&(window.__reactRouterVersion="7.6.2")}catch{}function Sp({basename:r,children:c,window:f}){let o=D.useRef();o.current==null&&(o.current=rg({window:f,v5Compat:!0}));let h=o.current,[d,w]=D.useState({action:h.action,location:h.location}),x=D.useCallback(v=>{D.startTransition(()=>w(v))},[w]);return D.useLayoutEffect(()=>h.listen(x),[h,x]),D.createElement(Wg,{basename:r,children:c,location:d.location,navigationType:d.action,navigator:h})}var xd=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ce=D.forwardRef(function({onClick:c,discover:f="render",prefetch:o="none",relative:h,reloadDocument:d,replace:w,state:x,target:v,to:m,preventScrollReset:k,viewTransition:L,...R},q){let{basename:z}=D.useContext(Mt),Y=typeof m=="string"&&xd.test(m),X,B=!1;if(typeof m=="string"&&Y&&(X=m,Sd))try{let be=new URL(window.location.href),Je=m.startsWith("//")?new URL(be.protocol+m):new URL(m),ht=Pt(Je.pathname,z);Je.origin===be.origin&&ht!=null?m=ht+Je.search+Je.hash:B=!0}catch{xt(!1,`<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let Z=_g(m,{relative:h}),[N,te,K]=gp(o,R),Oe=kp(m,{replace:w,state:x,target:v,preventScrollReset:k,relative:h,viewTransition:L});function Ee(be){c&&c(be),be.defaultPrevented||Oe(be)}let De=D.createElement("a",{...R,...K,href:X||Z,onClick:B||d?c:Ee,ref:wp(q,te),target:v,"data-discover":!Y&&f==="render"?"true":void 0});return N&&!Y?D.createElement(D.Fragment,null,De,D.createElement(pp,{page:Z})):De});Ce.displayName="Link";var xp=D.forwardRef(function({"aria-current":c="page",caseSensitive:f=!1,className:o="",end:h=!1,style:d,to:w,viewTransition:x,children:v,...m},k){let L=Yl(w,{relative:m.relative}),R=zt(),q=D.useContext(cr),{navigator:z,basename:Y}=D.useContext(Mt),X=q!=null&&Op(L)&&x===!0,B=z.encodeLocation?z.encodeLocation(L).pathname:L.pathname,Z=R.pathname,N=q&&q.navigation&&q.navigation.location?q.navigation.location.pathname:null;f||(Z=Z.toLowerCase(),N=N?N.toLowerCase():null,B=B.toLowerCase()),N&&Y&&(N=Pt(N,Y)||N);const te=B!=="/"&&B.endsWith("/")?B.length-1:B.length;let K=Z===B||!h&&Z.startsWith(B)&&Z.charAt(te)==="/",Oe=N!=null&&(N===B||!h&&N.startsWith(B)&&N.charAt(B.length)==="/"),Ee={isActive:K,isPending:Oe,isTransitioning:X},De=K?c:void 0,be;typeof o=="function"?be=o(Ee):be=[o,K?"active":null,Oe?"pending":null,X?"transitioning":null].filter(Boolean).join(" ");let Je=typeof d=="function"?d(Ee):d;return D.createElement(Ce,{...m,"aria-current":De,className:be,ref:k,style:Je,to:w,viewTransition:x},typeof v=="function"?v(Ee):v)});xp.displayName="NavLink";var Tp=D.forwardRef(({discover:r="render",fetcherKey:c,navigate:f,reloadDocument:o,replace:h,state:d,method:w=rr,action:x,onSubmit:v,relative:m,preventScrollReset:k,viewTransition:L,...R},q)=>{let z=Up(),Y=Rp(x,{relative:m}),X=w.toLowerCase()==="get"?"get":"post",B=typeof x=="string"&&xd.test(x),Z=N=>{if(v&&v(N),N.defaultPrevented)return;N.preventDefault();let te=N.nativeEvent.submitter,K=(te==null?void 0:te.getAttribute("formmethod"))||w;z(te||N.currentTarget,{fetcherKey:c,method:K,navigate:f,replace:h,state:d,relative:m,preventScrollReset:k,viewTransition:L})};return D.createElement("form",{ref:q,method:X,action:Y,onSubmit:o?v:Z,...R,"data-discover":!B&&r==="render"?"true":void 0})});Tp.displayName="Form";function Ep(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Td(r){let c=D.useContext(_a);return Te(c,Ep(r)),c}function kp(r,{target:c,replace:f,state:o,preventScrollReset:h,relative:d,viewTransition:w}={}){let x=gd(),v=zt(),m=Yl(r,{relative:d});return D.useCallback(k=>{if(tp(k,c)){k.preventDefault();let L=f!==void 0?f:Bl(v)===Bl(m);x(r,{replace:L,state:o,preventScrollReset:h,relative:d,viewTransition:w})}},[v,x,m,f,o,c,r,h,d,w])}function Ap(r){xt(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let c=D.useRef(Ho(r)),f=D.useRef(!1),o=zt(),h=D.useMemo(()=>np(o.search,f.current?null:c.current),[o.search]),d=gd(),w=D.useCallback((x,v)=>{const m=Ho(typeof x=="function"?x(h):x);f.current=!0,d("?"+m,v)},[d,h]);return[h,w]}var Cp=0,Dp=()=>`__${String(++Cp)}__`;function Up(){let{router:r}=Td("useSubmit"),{basename:c}=D.useContext(Mt),f=Zg();return D.useCallback(async(o,h={})=>{let{action:d,method:w,encType:x,formData:v,body:m}=ip(o,c);if(h.navigate===!1){let k=h.fetcherKey||Dp();await r.fetch(k,f,h.action||d,{preventScrollReset:h.preventScrollReset,formData:v,body:m,formMethod:h.method||w,formEncType:h.encType||x,flushSync:h.flushSync})}else await r.navigate(h.action||d,{preventScrollReset:h.preventScrollReset,formData:v,body:m,formMethod:h.method||w,formEncType:h.encType||x,replace:h.replace,state:h.state,fromRouteId:f,flushSync:h.flushSync,viewTransition:h.viewTransition})},[r,c,f])}function Rp(r,{relative:c}={}){let{basename:f}=D.useContext(Mt),o=D.useContext(_t);Te(o,"useFormAction must be used inside a RouteContext");let[h]=o.matches.slice(-1),d={...Yl(r||".",{relative:c})},w=zt();if(r==null){d.search=w.search;let x=new URLSearchParams(d.search),v=x.getAll("index");if(v.some(k=>k==="")){x.delete("index"),v.filter(L=>L).forEach(L=>x.append("index",L));let k=x.toString();d.search=k?`?${k}`:""}}return(!r||r===".")&&h.route.index&&(d.search=d.search?d.search.replace(/^\?/,"?index&"):"?index"),f!=="/"&&(d.pathname=d.pathname==="/"?f:$t([f,d.pathname])),Bl(d)}function Op(r,c={}){let f=D.useContext(dd);Te(f!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:o}=Td("useViewTransitionState"),h=Yl(r,{relative:c.relative});if(!f.isTransitioning)return!1;let d=Pt(f.currentLocation.pathname,o)||f.currentLocation.pathname,w=Pt(f.nextLocation.pathname,o)||f.nextLocation.pathname;return or(h.pathname,w)!=null||or(h.pathname,d)!=null}[...dp];const Mp="modulepreload",_p=function(r){return"/GhillieStudios/"+r},ad={},zp=function(c,f,o){let h=Promise.resolve();if(f&&f.length>0){let w=function(m){return Promise.all(m.map(k=>Promise.resolve(k).then(L=>({status:"fulfilled",value:L}),L=>({status:"rejected",reason:L}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),v=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));h=w(f.map(m=>{if(m=_p(m),m in ad)return;ad[m]=!0;const k=m.endsWith(".css"),L=k?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${L}`))return;const R=document.createElement("link");if(R.rel=k?"stylesheet":Mp,k||(R.as="script"),R.crossOrigin="",R.href=m,v&&R.setAttribute("nonce",v),document.head.appendChild(R),k)return new Promise((q,z)=>{R.addEventListener("load",q),R.addEventListener("error",()=>z(new Error(`Unable to preload CSS for ${m}`)))})}))}function d(w){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=w,window.dispatchEvent(x),!x.defaultPrevented)throw w}return h.then(w=>{for(const x of w||[])x.status==="rejected"&&d(x.reason);return c().catch(d)})};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Lp=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(c,f,o)=>o?o.toUpperCase():f.toLowerCase()),ld=r=>{const c=Lp(r);return c.charAt(0).toUpperCase()+c.slice(1)},Ed=(...r)=>r.filter((c,f,o)=>!!c&&c.trim()!==""&&o.indexOf(c)===f).join(" ").trim(),Np=r=>{for(const c in r)if(c.startsWith("aria-")||c==="role"||c==="title")return!0};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=D.forwardRef(({color:r="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:o,className:h="",children:d,iconNode:w,...x},v)=>D.createElement("svg",{ref:v,...Bp,width:c,height:c,stroke:r,strokeWidth:o?Number(f)*24/Number(c):f,className:Ed("lucide",h),...!d&&!Np(x)&&{"aria-hidden":"true"},...x},[...w.map(([m,k])=>D.createElement(m,k)),...Array.isArray(d)?d:[d]]));/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=(r,c)=>{const f=D.forwardRef(({className:o,...h},d)=>D.createElement(Hp,{ref:d,iconNode:c,className:Ed(`lucide-${jp(ld(r))}`,`lucide-${r}`,o),...h}));return f.displayName=ld(r),f};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Zn=Fe("arrow-right",Gp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Vo=Fe("arrow-up-right",Yp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Ll=Fe("book-open",qp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],Qp=Fe("boxes",Xp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Vp=Fe("check",Zp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Jp=Fe("copy",Kp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],Fp=Fe("footprints",Wp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21",key:"9csbqa"}],["path",{d:"m14 19 3 3v-5.5",key:"9ldu5r"}],["path",{d:"m17 22 3-3",key:"1nkfve"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],Pp=Fe("image-down",$p);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]],ev=Fe("list-checks",Ip);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Ko=Fe("mail",tv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],av=Fe("menu",nv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],iv=Fe("search",lv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["line",{x1:"3",x2:"21",y1:"9",y2:"9",key:"1vqk6q"}],["line",{x1:"3",x2:"21",y1:"15",y2:"15",key:"o2sbyz"}],["line",{x1:"9",x2:"9",y1:"9",y2:"21",key:"1ib60c"}],["line",{x1:"15",x2:"15",y1:"9",y2:"21",key:"1n26ft"}]],uv=Fe("sheet",rv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=[["path",{d:"M12 4v16",key:"1654pz"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2",key:"e0r10z"}],["path",{d:"M9 20h6",key:"s66wpe"}]],sv=Fe("type",ov);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],fv=Fe("x",cv),hv=`# Batch Anim Events changelog\r
\r
## [1.0.0] – Initial release\r
\r
- Finds footsteps by how the feet move, and adds events and sync markers there.\r
- Adds, copies, changes and removes events in as many animations as you like.\r
- Shows every change on a timeline before it's made.\r
- One undo step for a whole batch.\r
- Example footstep sounds.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,dv=`# Batch Anim Events\r
\r
When a character walks, something has to tell Unreal when to play each footstep sound. That something is an **event**: a small mark on the animation's timeline. Unreal calls them **notifies**.\r
\r
Adding them by hand means opening every animation, finding the exact moment each foot lands, and placing a mark. An animation pack can have hundreds of animations.\r
\r
Batch Anim Events does it for all of them at once. It finds the footsteps for you, shows you what it's going to do, and changes nothing until you say so.\r
\r
![Footsteps are found in a whole folder of animations and added with one click](docs/BatchAnimEvents/hero.gif)\r
\r
## Install the plugin\r
\r
You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.\r
\r
### 1. Install it from the Epic Games Launcher\r
\r
1. Close Unreal.\r
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.\r
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.\r
4. Find **Batch Anim Events** and click **Install to Engine**.\r
5. Pick your Unreal version and click **Install**.\r
\r
If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.\r
\r
You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.\r
\r
### 2. Turn it on in your project\r
\r
1. Open your project.\r
2. Go to **Edit → Plugins**.\r
3. Search for **Batch Anim Events** and tick its box.\r
4. Click **Restart Now** when Unreal asks.\r
\r
![Batch Anim Events is searched for in the Plugins window and ticked](docs/BatchAnimEvents/enable-plugin.gif)\r
\r
You install the plugin once for each Unreal version, and turn it on once for each project.\r
\r
### Install it by hand instead\r
\r
Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.\r
\r
1. Close Unreal.\r
2. Open your project's folder, the one with the \`.uproject\` file in it.\r
3. If there's no folder called \`Plugins\`, make one.\r
4. Copy the \`BatchAnimEvents\` folder for your Unreal version into \`Plugins\`.\r
5. Open your project. The plugin is already on.\r
\r
\`\`\`text\r
MyGame/\r
├── MyGame.uproject\r
├── Content/\r
└── Plugins/\r
    └── BatchAnimEvents/\r
        └── BatchAnimEvents.uplugin\r
\`\`\`\r
\r
## Try it for the first time\r
\r
This takes about two minutes. You'll give a character footstep sounds. The plugin comes with a sound to try, so you don't need your own.\r
\r
You need a project with a character in it. If you don't have one, make a new project from the **Third Person** template.\r
\r
1. Go to **Tools → Batch Anim Events**. It's at the top of the menu.\r
2. Click **Use the example sound**.\r
3. Click **Add animations**, point at **A whole folder**, and click the folder with your animations. In the Third Person template it's **Characters**.\r
4. Look at the list. Every blue and orange mark is a footstep that will be added: blue for the left foot, orange for the right. Grey marks were there before and stay as they are.\r
5. Click the blue button at the bottom. It says how many events it's going to add.\r
6. Click **Save**. The button also says how many files it saves.\r
\r
![The example sound is chosen, a folder is added, and the footsteps are put in and saved](docs/BatchAnimEvents/first-time.gif)\r
\r
Press **Play** and walk around. You'll hear your character's steps.\r
\r
When you have your own footstep sound, [swap it in for all of them at once](/docs/md/BatchAnimEvents---BatchAnimEvents---Docs?section=Change%20events%20you%20already%20have).\r
\r
## The window\r
\r
![The window with options on the left and a list of animations on the right](docs/BatchAnimEvents/window.png)\r
\r
On the left, you choose what to do. On the right is each animation, with its timeline and what will happen to it.\r
\r
| On the timeline | What it means |\r
| --- | --- |\r
| Grey | An event that's already there. |\r
| Blue | Will be added. For footsteps, the left foot. |\r
| Orange | Will be added for the right foot. |\r
| Yellow | Will be changed. |\r
| Red | Will be removed. |\r
| Curved lines | How high each foot is. Only for footsteps. |\r
\r
Hover over a mark to see what it is and when it plays.\r
\r
Only ticked animations are changed. If you search the list, animations hidden by the search are left alone too.\r
\r
### Leave one mark out\r
\r
Click a colored mark to leave out just that one. Click it again to put it back.\r
\r
![A mark is clicked and fades, and the button counts one event less](docs/BatchAnimEvents/leave-out.gif)\r
\r
### Ways to add animations\r
\r
- Drag animations or folders in from the Content Browser.\r
- Click **Add animations**, then pick a folder or what you have selected in the Content Browser.\r
- Select animations or a folder in the Content Browser, right-click, and choose **Edit in Batch Anim Events**.\r
\r
![A folder is right-clicked in the Content Browser and opened in Batch Anim Events](docs/BatchAnimEvents/right-click.gif)\r
\r
## Choose an event\r
\r
Wherever you add an event, you pick what kind it is:\r
\r
| Event | What it does |\r
| --- | --- |\r
| **Play Sound** | Plays a sound. There's nothing else to set up. |\r
| **Play Particle Effect** | Plays a Niagara effect, such as dust under a foot. |\r
| **Named event** | Shows up as an event in your Animation Blueprint, where you decide what happens. |\r
| **Any other notify** | Every other notify in your project, including your own. |\r
\r
The event's settings appear under it, the same ones you'd see in the animation editor.\r
\r
Under **When it plays**, you can set two more things:\r
\r
- **Chance**: 1 plays it every time, 0.5 half of the time.\r
- **Blended in at least**: skips the event while its animation is barely showing. When walk and run play together, 0.5 stops you hearing the steps of both.\r
\r
## Footsteps\r
\r
This finds every moment a foot lands, by looking at how the feet move.\r
\r
| Setting | What it does |\r
| --- | --- |\r
| **Use a different event for the right foot** | Lets you pick a second sound or effect. |\r
| **Play it at the foot** | The sound or effect comes from the foot instead of the middle of the character. |\r
| **Add sync markers too** | Adds marks that let Unreal line up the feet when it blends between animations, such as walking and running. Use the same names in all animations that blend together. |\r
| **Sensitivity** | Move it right to find small steps, such as shuffling. Move it left to keep only clear ones. |\r
| **Shift, seconds** | Moves every new event. Use a negative number to play them earlier. |\r
| **Feet** | Which bones are the feet. They're found by name, and you can pick others. |\r
| **Track** | The row in the animation editor that the events go on. |\r
| **Remove what's on this track first** | Tick this to do the footsteps again with other settings. |\r
\r
![The sensitivity slider is moved, and small steps appear and disappear](docs/BatchAnimEvents/sensitivity.gif)\r
\r
If an animation has none, the list says why. For example, the feet never touch the ground while falling.\r
\r
Montages play the events of the animations inside them, so add footsteps to those animations, not to the montage.\r
\r
## Add one event to many animations\r
\r
Choose **Add** at the top, pick an event, and choose where it goes:\r
\r
- At the start or the end\r
- After a number of seconds\r
- At a frame\r
- At a percentage, so 50 is halfway through every animation\r
- Again and again, for example every 0.5 seconds\r
\r
![An event is added halfway through every animation](docs/BatchAnimEvents/add.gif)\r
\r
If an animation already has the same event at that time, it isn't added again.\r
\r
## Copy events between animations\r
\r
Choose **Copy** at the top. All settings are copied too.\r
\r
**From one animation** gives every ticked animation the events of the one you pick. Untick the kinds you don't want.\r
\r
**From the same names** gives each animation the events of the animation with the same name in another folder. Use this when you've retargeted a pack to another character, or got a new version of it. If the names start differently, such as \`RTG_Walk\` and \`Walk\`, type \`RTG_\` next to **Ignore in names**.\r
\r
![Events are copied from one animation to the others](docs/BatchAnimEvents/copy.gif)\r
\r
When the lengths differ, **Stretch to fit** keeps an event that's halfway through at halfway through. **Keep the seconds** leaves an event at 0.4 seconds at 0.4 seconds.\r
\r
## Change events you already have\r
\r
Choose **Change** at the top, tick the events to change, and pick what to do:\r
\r
| Choice | Example |\r
| --- | --- |\r
| **Change their settings** | Make every footstep quieter. Only the settings you change are used, and the rest stays as it is. |\r
| **Replace with another event** | Swap a pack's own footstep notify for yours. |\r
| **Rename** | Give named events and sync markers another name. |\r
| **Move earlier or later** | Play all sounds 0.05 seconds sooner. |\r
| **Move to a track** | Put all sounds on one row. |\r
| **Change when they play** | Set the chance and how much the animation must be blended in. |\r
\r
![Every footstep's volume is changed at once](docs/BatchAnimEvents/change.gif)\r
\r
If you rename an event, also change any Animation Blueprint that uses the old name.\r
\r
## Remove events\r
\r
Choose **Remove** at the top and tick the kinds to remove. Red marks show what will go.\r
\r
![Ticked events turn red and are removed](docs/BatchAnimEvents/remove.gif)\r
\r
## Undo and save\r
\r
Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to take back a whole batch in one step, however many animations were in it.\r
\r
Nothing is written to your files until you save. Click **Save** in the window, or use **File → Save All**.\r
\r
![A batch is undone with one key press](docs/BatchAnimEvents/undo.gif)\r
\r
## Troubleshooting\r
\r
### Batch Anim Events isn't in the Tools menu\r
\r
The plugin is off. Turn it on under **Edit → Plugins** and restart Unreal. If it isn't in that list, it's probably installed for a different Unreal version.\r
\r
### I can't find the example sound in the list of sounds\r
\r
The quickest way is the **Use the example sound** button. It's there while no sound is chosen.\r
\r
To pick it from the list yourself, look for \`SC_ExampleFootstep\`. Unreal hides plugin content at first. In the list of sounds, click the **Settings** button (a gear) and tick **Plugin Content**. If you installed the plugin from the launcher, tick **Engine Content** too. In older Unreal versions these start with **Show**.\r
\r
### I want to remove the plugin\r
\r
Your events keep working without it. The only thing that goes away is the example sound, because it's part of the plugin. If you used it, change those events to your own sound first.\r
\r
### It says no feet were found\r
\r
Your character's foot bones have unusual names. Open **Feet**, click **Add a foot**, and pick the bone. Do it for each foot.\r
\r
### Some steps are missing, or there are too many\r
\r
Move **Sensitivity** right to find more or left to find fewer. You can also click single marks to leave them out.\r
\r
### The blue button is grey\r
\r
The text next to it says what's missing, such as a sound you haven't chosen. If it says that events can't be changed while playing, press **Stop** first.\r
\r
### I can't hear the footsteps\r
\r
- Did you save, and did you change the animations your character really uses?\r
- For a **Named event**, nothing plays until you add it to your Animation Blueprint. Use **Play Sound** if you only want a sound.\r
\r
### Unreal says the plugin was built with a different version\r
\r
You copied the folder for another Unreal version. Delete \`BatchAnimEvents\` from your project's \`Plugins\` folder and copy the one that matches.\r
\r
### Something else is wrong\r
\r
[Contact support](/support) with your Unreal version, what you did, and what you expected.\r
\r
## Supported versions\r
\r
| What | Supported |\r
| --- | --- |\r
| Unreal Engine | 5.0 to 5.9 |\r
| Editor | Windows 64-bit |\r
| Projects | Blueprint and C++ |\r
| Animations | Animation sequences, montages and composites. Footsteps are found in animation sequences. |\r
| Your finished game | Nothing from the plugin is needed, unless you keep the example sound. The events are normal Unreal events. |\r
`,mv=`# Frequently asked questions\r
\r
## Where can I find a past purchase?\r
\r
Check the Fab library for the Epic account you used to buy the plugin. For account and purchase issues, [contact Fab support](https://support.fab.com/).\r
\r
## Why is there no folder in the Content Browser?\r
\r
Check **Edit → Plugins** and restart the editor after enabling the plugin. In Content Browser settings, enable **Show Plugin Content**. Code-only libraries may expose Blueprint nodes without adding any assets.\r
\r
## Can I upgrade my project?\r
\r
Keep a copy of the working project and its plugin builds. Check each dependency before converting a copy to another engine version.\r
\r
## Where can I report a documentation error?\r
\r
[Contact the studio](/support) with the guide URL and the section that needs attention.\r
`,yv=`# Game Data Sheet changelog\r
\r
## [1.0.0] – Initial release\r
\r
- Edit Data Assets, Data Tables, Blueprints and other assets as rows in one spreadsheet.\r
- Copy and paste to and from Excel and Google Sheets, fill down, and type into many cells at once.\r
- Raise, multiply, round, limit, or find and replace, with every result shown first.\r
- Filters, sorting, column choices and saved sheets you can share with your team.\r
- Export to a \`.csv\` file, and import only the differences you tick.\r
- Undo for whole pastes and bulk changes, and a list of everything you haven't saved.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,gv=`# Game Data Sheet\r
\r
Say your game has 200 items, and you want everything to cost 10% more. In Unreal, that's 200 files to open, change and save, one at a time.\r
\r
Game Data Sheet shows them all in one spreadsheet, inside the Unreal Editor. Each item is a row and each setting is a column. You can type, paste, fill down and change whole columns, as in Excel.\r
\r
![Every price in a weapons table is selected and raised by 10 percent, after a look at the results](docs/GameDataSheet/change-selected.gif)\r
\r
It works with what you already have. Your items, tables and Blueprints stay ordinary Unreal files, and nothing has to be converted.\r
\r
## Install the plugin\r
\r
You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.\r
\r
### 1. Install it from the Epic Games Launcher\r
\r
1. Close Unreal.\r
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.\r
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.\r
4. Find **Game Data Sheet** and click **Install to Engine**.\r
5. Pick your Unreal version and click **Install**.\r
\r
If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.\r
\r
You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.\r
\r
### 2. Turn it on in your project\r
\r
1. Open your project.\r
2. Go to **Edit → Plugins**.\r
3. Search for **Game Data Sheet** and tick its box.\r
4. Click **Restart Now** when Unreal asks.\r
\r
![Game Data Sheet is searched for in the Plugins window and ticked](docs/GameDataSheet/enable-plugin.gif)\r
\r
You install the plugin once for each Unreal version, and turn it on once for each project.\r
\r
### Install it by hand instead\r
\r
Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.\r
\r
1. Close Unreal.\r
2. Open your project's folder, the one with the \`.uproject\` file in it.\r
3. If there's no folder called \`Plugins\`, make one.\r
4. Copy the \`GameDataSheet\` folder for your Unreal version into \`Plugins\`.\r
5. Open your project. The plugin is already on.\r
\r
\`\`\`text\r
MyGame/\r
├── MyGame.uproject\r
├── Content/\r
└── Plugins/\r
    └── GameDataSheet/\r
        └── GameDataSheet.uplugin\r
\`\`\`\r
\r
## Try it for the first time\r
\r
This takes about two minutes. The plugin comes with example data, so you can try everything without touching your own.\r
\r
1. Open the **Tools** menu and click **Game Data Sheet**. It's at the top.\r
2. Under **Examples to try**, click **DT_ExampleWeapons**. It's a table with 18 weapons.\r
3. Click a number in the **Damage** column, type a new one, and press <kbd>Enter</kbd>.\r
4. The cell turns yellow. That means it's changed, but not saved yet.\r
5. Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to undo it, or click **Save** to keep it.\r
\r
![The Tools menu is opened, then Game Data Sheet, then the example weapons](docs/GameDataSheet/open-example.gif)\r
\r
![A weapon's damage is changed, and its cell turns yellow](docs/GameDataSheet/edit-cell.gif)\r
\r
That's how all of it works. The rest of this guide shows how to do more at once.\r
\r
## Open your own data\r
\r
There are two ways to open something.\r
\r
### From the start page\r
\r
**Tools → Game Data Sheet** lists everything in your project that makes a useful sheet. Click one to open it. To pick something else later, click **All sheets** in the top left.\r
\r
![The start page, with Data Assets, Data Tables, Blueprints and examples](docs/GameDataSheet/start-page.png)\r
\r
| Group | Each row is | What's listed |\r
| --- | --- | --- |\r
| Data Assets | One asset | Each kind of Data Asset in your project. |\r
| Data Tables | One row of the table | Each table. |\r
| Blueprints | One Blueprint | Each parent class. **Character Blueprints** opens every Blueprint made from Character. |\r
| Examples to try | | The plugin's own examples. |\r
\r
Tick **All asset types** to list textures, sounds, materials and everything else too. It's a quick way to check the settings of all your textures, for example.\r
\r
### From the Content Browser\r
\r
Use this to edit only certain assets.\r
\r
1. Select them in the Content Browser. Hold <kbd>Ctrl</kbd> or <kbd>Shift</kbd> to select several.\r
2. Right-click and choose **Edit in Game Data Sheet**.\r
\r
![Two Data Tables are selected in the Content Browser and opened together](docs/GameDataSheet/content-browser.gif)\r
\r
You can mix different kinds of assets. If a row doesn't have a setting, its cell is gray and can't be changed. Data Tables can only be mixed with other Data Tables.\r
\r
## Find your way around\r
\r
![The window with a sheet open](docs/GameDataSheet/window.png)\r
\r
| Part | What it does |\r
| --- | --- |\r
| All sheets | Goes back to the start page. Unsaved changes stay in the editor. |\r
| Filter | Shows only the rows you want. See [Find things](/docs/md/GameDataSheet---GameDataSheet---Docs?section=Find%20things). |\r
| Columns | Chooses which settings you see. |\r
| Change selected | Does the same thing to every selected cell, such as raising prices by 10%. |\r
| Row | Adds a row. It's there when one Data Table is open. |\r
| Excel | Exports the sheet and imports changes. |\r
| Saved sheets | Remembers your columns, filter and sorting under a name. |\r
| Save | Saves every file you changed. The number is how many there are. |\r
\r
Hover over a cell to read a long value in full, or over a column's name to see what the setting does.\r
\r
The line at the bottom counts your rows. Select some numbers and it shows their sum and average too:\r
\r
![Prices are selected, and the bottom line shows how many, their sum and their average](docs/GameDataSheet/sum.gif)\r
\r
## Edit a cell\r
\r
Click a cell and type, then press <kbd>Enter</kbd>. Press <kbd>Esc</kbd> to leave it as it was. To change part of a value, double-click the cell or press <kbd>F2</kbd>.\r
\r
| Kind of setting | How to change it |\r
| --- | --- |\r
| Number or text | Type it. Use a point for decimals, as in \`1.5\`. |\r
| Checkbox | Click it, or press <kbd>Space</kbd>. With several cells selected, <kbd>Space</kbd> changes them all. |\r
| Choice, such as a rarity | Double-click it and pick from the list. |\r
| Color | Double-click it to pick one, or copy a code such as \`#FF8800\` and paste it. |\r
| Another asset, such as a mesh | Type its name, or double-click it. |\r
| List, or a setting with several parts | Double-click it. It opens in a window with Unreal's usual controls. |\r
\r
![A rarity is picked from a list, a checkbox is ticked, and a color code is pasted](docs/GameDataSheet/kinds.gif)\r
\r
### If a value doesn't fit\r
\r
You're told why, and the cell stays as it was. It's never quietly turned into zero or left empty.\r
\r
![Typing a word into a price is refused, with the message This isn't a number](docs/GameDataSheet/refuse.gif)\r
\r
## Change many cells at once\r
\r
Drag across cells to select them, or click one and <kbd>Shift</kbd>-click another. To select a whole column, right-click its heading and choose **Select the whole column**.\r
\r
### Type once for all of them\r
\r
Select the cells, type the value, and press <kbd>Ctrl</kbd>+<kbd>Enter</kbd>.\r
\r
![Five prices are selected and all set to 99](docs/GameDataSheet/type-for-all.gif)\r
\r
### Fill down\r
\r
Select a cell and the ones below it, then press <kbd>Ctrl</kbd>+<kbd>D</kbd>. The top value is copied to the rest.\r
\r
![The top rarity is copied to the cells below it](docs/GameDataSheet/fill-down.gif)\r
\r
### Paste from Excel or Google Sheets\r
\r
Copy a block of cells there, click the cell where it should start, and press <kbd>Ctrl</kbd>+<kbd>V</kbd>. Copying works the other way too.\r
\r
![A block of six numbers is pasted into two columns](docs/GameDataSheet/paste.gif)\r
\r
- If you copy one value and select many cells, it goes into all of them.\r
- If the block is too big to fit from where you started, nothing is pasted.\r
- If some of the values don't fit, you see which ones and why before anything changes:\r
\r
![A window lists one price that can't be used, and offers to make the other two changes](docs/GameDataSheet/paste-problem.png)\r
\r
### Do the same sum on every cell\r
\r
1. Select the cells.\r
2. Click **Change selected** and pick what to do.\r
3. Type the number, and click **Show result**. Nothing has changed yet.\r
4. Look over the list. Untick anything you don't want, then click **Make changes**.\r
\r
![Every price is selected and raised by 10 percent, after a look at the results](docs/GameDataSheet/change-selected.gif)\r
\r
| Choice | Example | Result |\r
| --- | --- | --- |\r
| Set to | 5 | Every cell becomes 5. |\r
| Add | -5 | 20 becomes 15. |\r
| Multiply by | 2 | 20 becomes 40. |\r
| Raise by percent | 10 | 200 becomes 220. Use -10 to lower it. |\r
| Round to the nearest | 5 | 63 becomes 65. |\r
| Raise to at least | 10 | 4 becomes 10, and 25 stays. |\r
| Lower to at most | 100 | 250 becomes 100, and 25 stays. |\r
| Put text in front | Old | Sword becomes OldSword. Add a space after the word if you want one. |\r
| Put text at the end | s | Sword becomes Swords. |\r
| Find and replace text | Sword, Blade | Rusty Sword becomes Rusty Blade. |\r
\r
Settings that only hold whole numbers are rounded, so 15 raised by 10% becomes 17.\r
\r
### Find and replace\r
\r
Choose **Find and replace text** under **Change selected**. If you have only one cell selected, it looks in every cell that's shown. Capital letters matter.\r
\r
![Sword is replaced with Blade in every name](docs/GameDataSheet/find-replace.gif)\r
\r
## Find things\r
\r
Type in the filter box to see only rows with that text in them. Press <kbd>Ctrl</kbd>+<kbd>F</kbd> to jump to it.\r
\r
You can also use a column's name to be exact:\r
\r
| You type | You see |\r
| --- | --- |\r
| \`sword\` | Rows with "sword" in any column that's shown. |\r
| \`Damage > 30\` | Damage above 30. \`<\`, \`>=\` and \`<=\` work too. |\r
| \`Rarity = Rare\` | Only Rare. |\r
| \`Rarity != Common\` | Everything except Common. |\r
| \`Display Name : axe\` | Names with "axe" in them. |\r
| \`Damage > 30 AND Two Handed = true\` | Both at once. Write **AND** in capitals. |\r
\r
![The filter shows only two-handed weapons with more than 30 damage](docs/GameDataSheet/filter.gif)\r
\r
For a quick filter, right-click a cell and choose **Show only**.\r
\r
### Sort\r
\r
Click a column's heading to sort by it, and again to turn the order around. A third click goes back to the normal order, and so does **Stop sorting** when you right-click a heading.\r
\r
![Weapons are sorted by price, lowest first and then highest first](docs/GameDataSheet/sort.gif)\r
\r
Sorting only changes what you see. The order of rows in your Data Table stays the same.\r
\r
## Choose your columns\r
\r
When you open a sheet, it shows the settings your game adds and leaves out Unreal's own. Click **Columns** to show or hide any of them.\r
\r
![The Columns list, where Weight is hidden and shown again](docs/GameDataSheet/columns.gif)\r
\r
A column you hide and show again moves to the end. **Suggested** goes back to the columns you started with. To move, fit or hide a column, right-click its heading. To change its width, drag its right edge. Double-click the edge to fit it.\r
\r
### Save a sheet for next time\r
\r
Once you have the columns, filter and sorting you like, click **Saved sheets**, type a name and press <kbd>Enter</kbd>. Open it again from the same menu, or from the start page.\r
\r
![A filtered sheet is saved as Expensive weapons and opened again from the start page](docs/GameDataSheet/saved-sheets.gif)\r
\r
This saves how the sheet looks. Your data is saved separately, with **Save**.\r
\r
Saved sheets are small files in your project's \`Config/GameDataSheets\` folder, so your team gets them too if you share the project. To delete one, delete its file.\r
\r
## Edit Blueprints\r
\r
A Blueprint's row shows its default values, the ones you'd see under **Class Defaults**.\r
\r
![Six enemy Blueprints with their health, damage, speed and gold](docs/GameDataSheet/blueprints.png)\r
\r
You can edit settings of its components too, such as a character's walking speed. Click **Columns** and search for the component or the setting. This adds **Cast Shadow** of the example enemies' **Body**:\r
\r
![Cast Shadow of the Body is found in the Columns list and added to the sheet](docs/GameDataSheet/components.gif)\r
\r
If you change a parent Blueprint, its children change too, as usual in Unreal. A child that has its own value keeps it.\r
\r
You can't change Blueprints while your game is playing in the editor. Press **Stop** first.\r
\r
## Add, copy, rename and delete\r
\r
Right-click a row's name to see what you can do with it.\r
\r
![The menu for a row, with Open in its own editor, Rename, Duplicate and Delete](docs/GameDataSheet/row-menu.png)\r
\r
| To do this | In a Data Table | With assets and Blueprints |\r
| --- | --- | --- |\r
| Add | Click **Row** in the toolbar. | Duplicate one. |\r
| Duplicate | Right-click, **Duplicate** | Right-click, **Duplicate** |\r
| Rename | Select the name and press <kbd>F2</kbd>. | The same. It asks first, because this can't be undone. |\r
| Delete | Right-click, **Delete** | Right-click, **Delete**. Unreal shows its usual delete window, and this can't be undone. |\r
\r
![A row is duplicated and renamed](docs/GameDataSheet/duplicate-rename.gif)\r
\r
If you rename a row in a Data Table, change it anywhere your game looks it up by name too. Unreal doesn't do that for you.\r
\r
## Work in Excel or Google Sheets\r
\r
Pasting is quickest for small things. For bigger jobs, or to let someone work on the numbers without Unreal, use a file.\r
\r
### 1. Export\r
\r
Click **Excel → Export for Excel** and save the file. It contains the rows and columns you see, so filter first if you only want some of them.\r
\r
It looks like this when you open it:\r
\r
| Row ID (do not change) | Name | Display Name | Damage | Price |\r
| --- | --- | --- | --- | --- |\r
| /GameDataSheet/Examples/… | RustySword | Rusty Sword | 8 | 15 |\r
| /GameDataSheet/Examples/… | IronSword | Iron Sword | 14 | 60 |\r
\r
### 2. Change it\r
\r
Change any values you like. You can sort the rows or delete ones you don't need. Leave the first column and the top row as they are, because they tell the plugin where each value belongs.\r
\r
Save it as a CSV file:\r
\r
- **Excel:** choose **File → Save As** and pick **CSV UTF-8**. Plain **CSV** can lose letters such as é and ü.\r
- **Google Sheets:** choose **File → Download → Comma-separated values**.\r
\r
### 3. Import\r
\r
1. Open the same sheet in Unreal.\r
2. Click **Excel → Import changes** and pick your file.\r
3. You see every difference. Untick the ones you don't want, then click **Make changes**.\r
\r
![The differences in a file are listed, one is unticked, and the rest are made](docs/GameDataSheet/import.gif)\r
\r
Importing only changes values. It never adds, renames or deletes rows.\r
\r
## Save, undo and put values back\r
\r
Changes aren't in your files until you save them. Click **Save**, or press <kbd>Ctrl</kbd>+<kbd>S</kbd>. It saves everything you changed, in other sheets too.\r
\r
- <kbd>Ctrl</kbd>+<kbd>Z</kbd> takes back the last thing you did. A whole paste, import or bulk change is one step.\r
- Hover over a yellow cell to see what it was before.\r
- **Review unsaved changes**, at the bottom right, lists everything you changed since the last save. Tick what you want to put back.\r
\r
![Two of three unsaved changes are ticked and put back](docs/GameDataSheet/review.gif)\r
\r
Two things can't be undone with <kbd>Ctrl</kbd>+<kbd>Z</kbd>: renaming an asset and deleting an asset. Both ask you first.\r
\r
## Keyboard shortcuts\r
\r
| Keys | What they do |\r
| --- | --- |\r
| Arrows, <kbd>Tab</kbd>, <kbd>Page Up</kbd>, <kbd>Page Down</kbd> | Move around |\r
| <kbd>Home</kbd>, <kbd>End</kbd> | Go to the first or last column |\r
| <kbd>Ctrl</kbd> + arrow | Go to the edge of the sheet |\r
| <kbd>Shift</kbd> + any of these except <kbd>Tab</kbd> | Select on the way |\r
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select everything |\r
| <kbd>Enter</kbd> or <kbd>F2</kbd> | Edit the cell |\r
| <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | While typing, put the value in every selected cell |\r
| <kbd>Esc</kbd> | Stop typing and keep the old value |\r
| <kbd>Esc</kbd> in the list of results | Cancel, and change nothing |\r
| <kbd>Space</kbd> | Tick or untick |\r
| <kbd>Delete</kbd> | Empty text, names and asset cells |\r
| <kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd> | Copy, paste |\r
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Fill down |\r
| <kbd>Ctrl</kbd>+<kbd>Z</kbd>, <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Undo, redo |\r
| <kbd>Ctrl</kbd>+<kbd>F</kbd> | Go to the filter |\r
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | Save |\r
\r
## Good to know\r
\r
- **Translated games:** when you edit text, it keeps its translation key where Unreal allows it. Text from a String Table can't be typed over by accident. Change it in the String Table, or double-click the cell to unlink it.\r
- **Composite Data Tables:** their rows come from other tables, so change them there.\r
- **Your finished game:** the plugin only runs in the editor. Its code and examples aren't included in your packaged game.\r
\r
## Troubleshooting\r
\r
### Game Data Sheet isn't in the Tools menu\r
\r
The plugin is off in this project. Turn it on under **Edit → Plugins** and restart Unreal.\r
\r
### The plugin isn't in the Plugins window\r
\r
It's probably installed for a different Unreal version. In the launcher, click **Install to Engine** again and pick the version your project uses.\r
\r
### My asset isn't on the start page\r
\r
- Unreal may still be looking through your project. The page says so at the bottom, and fills in by itself.\r
- Tick **All asset types**.\r
- Or select it in the Content Browser, right-click, and choose **Edit in Game Data Sheet**. Levels can't be opened as a sheet.\r
\r
### A setting I need isn't there\r
\r
Click **Columns** and search for it. The settings of a Blueprint's components are in there too.\r
\r
### A cell is gray\r
\r
That row doesn't have the setting, so there's nothing to change.\r
\r
### My filter shows nothing\r
\r
Check that the column's name is spelled as it is in the heading. If it isn't, the plugin looks for what you typed as ordinary text. Clear the box to see everything again.\r
\r
### My file won't export or import\r
\r
If it's open in Excel, close it there and try again.\r
\r
### Importing says some letters can't be read\r
\r
Excel saved the file as plain **CSV**. Open it in Excel, save it again as **CSV UTF-8**, and import that file.\r
\r
### Importing says the file has no Row ID column\r
\r
The first column was deleted or renamed. Export the sheet again, and make your changes in that file.\r
\r
### Unreal says the plugin was built with a different version\r
\r
You copied the folder for another Unreal version. Delete \`GameDataSheet\` from your project's \`Plugins\` folder and copy the one that matches.\r
\r
### Something else is wrong\r
\r
[Contact support](/support) with your Unreal version, what you were editing, and what you expected.\r
\r
## Supported versions\r
\r
| What | Details |\r
| --- | --- |\r
| Unreal Engine | 5.0 to 5.9 |\r
| Editor | Windows 64-bit |\r
| Projects | Blueprint and C++ |\r
| Size | Tested with 10,000 rows. Changing all of them at once took about a second. |\r
`,pv=`# Installation guide\r
\r
Before you start, check the plugin’s supported Unreal Engine versions against the version your project uses.\r
\r
## Find the plugin\r
\r
1. Sign in to the Epic Games Launcher with the account you used for Fab.\r
2. Open **Unreal Engine → Library**.\r
3. Search your **Fab Library** for the plugin.\r
\r
## Install the files\r
\r
For an engine plugin, select **Install to Engine** and choose the matching engine version. If the listing offers **Add to Project** instead, select the target project and confirm.\r
\r
## Enable the plugin\r
\r
1. Open your project and choose **Edit → Plugins**.\r
2. Search for the plugin by name and enable it.\r
3. Restart the editor if prompted.\r
\r
## Troubleshooting\r
\r
If the plugin is missing, check which engine version opened the project. For help with missing assets or purchases, see the [frequently asked questions](/docs/md/Docs---FAQ).\r
`,vv=`# Keep Play Changes changelog\r
\r
## [1.0.0] – Initial release\r
\r
- Lists what you change by hand while playing, with before and after.\r
- Keeps settings, positions, added and deleted actors and components, attachments, names and spline points.\r
- Lets you move Static and Stationary objects while playing.\r
- Saves to the actor in the level or to its Blueprint.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,bv=`# Keep Play Changes\r
\r
While your game is running in the editor, you can still change things: make a light brighter, move a chair, raise a jump height. But when you press Stop, Unreal throws all of it away, and you have to do it again from memory.\r
\r
Keep Play Changes remembers what you changed. When you press Stop, it shows you a list, and you tick what you want to keep.\r
\r
![A character's jump height is changed from 500 to 1100 during play, then kept after pressing Stop](docs/KeepPlayChanges/keep-a-change.gif)\r
\r
## Install the plugin\r
\r
You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.\r
\r
### 1. Install it from the Epic Games Launcher\r
\r
1. Close Unreal.\r
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.\r
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.\r
4. Find **Keep Play Changes** and click **Install to Engine**.\r
5. Pick your Unreal version and click **Install**.\r
\r
If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.\r
\r
You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.\r
\r
### 2. Turn it on in your project\r
\r
1. Open your project.\r
2. Go to **Edit → Plugins**.\r
3. Search for **Keep Play Changes** and tick its box.\r
4. Click **Restart Now** when Unreal asks.\r
\r
![Keep Play Changes ticked in the Plugins window](docs/KeepPlayChanges/plugins-window.png)\r
\r
You install the plugin once for each Unreal version, and turn it on once for each project.\r
\r
### Install it by hand instead\r
\r
Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.\r
\r
1. Close Unreal.\r
2. Open your project's folder, the one with the \`.uproject\` file in it.\r
3. If there's no folder called \`Plugins\`, make one.\r
4. Copy the \`KeepPlayChanges\` folder for your Unreal version into \`Plugins\`.\r
5. Open your project. The plugin is already on.\r
\r
\`\`\`text\r
MyGame/\r
├── MyGame.uproject\r
├── Content/\r
└── Plugins/\r
    └── KeepPlayChanges/\r
        └── KeepPlayChanges.uplugin\r
\`\`\`\r
\r
## Try it for the first time\r
\r
This takes about two minutes. You'll move something while the game is running, and keep it there.\r
\r
1. Open any level, or make one with **File → New Level → Basic**.\r
2. Add a cube: click the **Add** button (a box with a plus) in the toolbar, point at **Shapes**, and drag **Cube** out into the level.\r
3. Press **Play**.\r
4. Press <kbd>F8</kbd>. This lets go of your character, so you can click on things while the game keeps running.\r
5. In the **Outliner**, the list of everything in your level, type \`cube\` in the search box and double-click **Cube**. This takes you to it.\r
6. Drag one of the cube's arrows to move it.\r
7. Press **Stop**. The cube jumps back, and the **Changes from Play** window opens.\r
8. Tick the row for your cube and click **Keep 1 ticked**. The cube moves to where you put it.\r
9. Save your level with **File → Save Current Level**. If it's a new level, Unreal asks you to name it.\r
\r
![A cube is dragged to a new spot during play, then kept after pressing Stop](docs/KeepPlayChanges/move-in-viewport.gif)\r
\r
That's all there is to it. The rest of this guide covers what else you can keep and where it's saved.\r
\r
## The Changes from Play window\r
\r
It opens by itself when you press Stop, if you changed anything.\r
\r
![The Changes from Play window with several changes listed](docs/KeepPlayChanges/changes-window.png)\r
\r
| Part | What it does |\r
| --- | --- |\r
| Tick box | Marks a change to keep. The box at the top ticks every row that can be saved. |\r
| Object | What you changed, and the component if the setting belongs to one. |\r
| Setting | The name of the setting, as shown in the Details panel. |\r
| Before | What it was before you pressed Play. |\r
| After | What you left it at. |\r
| Save to | Where the change goes. See [Choose where a change is saved](/docs/md/KeepPlayChanges---KeepPlayChanges---Docs?section=Choose%20where%20a%20change%20is%20saved). |\r
| Keep ticked | Saves the ticked rows and clears the rest from the list. |\r
| Discard all | Clears the list without saving anything. |\r
\r
If you change the same setting several times, it's listed once with the last value. If text is cut off, hover over it to read all of it.\r
\r
**Keep** puts the changes in your level and Blueprints, but doesn't save the files. Save those yourself, as you normally would.\r
\r
## What you can keep\r
\r
| While playing, you can | Examples |\r
| --- | --- |\r
| Change settings in the Details panel | Numbers, text, colors, curves, lists, materials, meshes, links to other actors |\r
| Move, rotate and scale things | With the arrows in the viewport, or by typing values |\r
| Add actors | Drag them in from the **Add** menu or Content Browser, duplicate them, or copy and paste |\r
| Delete actors | Select one and press <kbd>Delete</kbd> |\r
| Add and delete components | With the **Add** button in the Details panel |\r
| Attach and detach actors | By dragging one onto another in the Outliner |\r
| Rename actors | In the Outliner |\r
| Edit splines | Move, add and delete points |\r
| Change lighting, fog, post-processing and World Settings | Including settings you have to tick before you can edit them |\r
\r
![A lantern is duplicated and another is deleted during play, then both changes are kept](docs/KeepPlayChanges/add-and-delete.gif)\r
\r
While playing, drag things in from the **Add** menu. Clicking them there does nothing, because Unreal turns that off during play.\r
\r
Unreal normally won't let you move scenery set to **Static** or **Stationary** while playing. The plugin does: select it and the arrows appear. Its **Mobility** shows as **Movable** while it's selected, and isn't changed in your level.\r
\r
Changes the game makes by itself, such as an enemy walking around or health going down, aren't listed.\r
\r
An actor you add is saved the way it was after your last edit to it. If it has since rolled down a hill, it's saved at the top.\r
\r
## Choose where a change is saved\r
\r
If you changed an actor that was made from a Blueprint, you can pick where the change goes under **Save to**:\r
\r
- **This actor in the level** changes only that one. This is the default.\r
- **Blueprint (all copies)** changes the Blueprint, so every copy changes too. Copies where you've already set your own value keep it.\r
\r
![One lantern is brightened during play and saved to its Blueprint, and all three lanterns light up](docs/KeepPlayChanges/save-to-blueprint.gif)\r
\r
Things that only exist while playing, such as your player character, aren't in the level. Changes to them always go to their Blueprint.\r
\r
## Undo what you kept\r
\r
Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to take back everything from the last **Keep** in one step.\r
\r
## Come back to it later\r
\r
If you close the window without choosing, the list stays until you close Unreal. Open it again from **Tools → Changes from Play**. If you play again first, new changes are added to the same list.\r
\r
![Changes from Play in the Tools menu](docs/KeepPlayChanges/tools-menu.png)\r
\r
## What can't be saved\r
\r
Some changes have nowhere to go. They're still in the list, but you can't tick them. The reason is under **Save to**, so you know to redo them by hand.\r
\r
![A row that can't be saved, with the reason next to it](docs/KeepPlayChanges/cant-save.png)\r
\r
| You changed | What to do instead |\r
| --- | --- |\r
| Something spawned from a C++ class with no Blueprint | Set the value in its code, or make a Blueprint from the class. |\r
| Something inside a Level Instance | Edit the Level Instance after you stop. |\r
| A component made by a Construction Script | Set the value in the Construction Script. |\r
| A link to something that only exists while playing | Link to something in the level. |\r
| The position of something that was spawned | Change where it spawns. |\r
| Components you added to or deleted from something that was spawned | Make the change in its Blueprint. |\r
| A link to an actor in the level, on something that was spawned | Set it in the level or in your game's logic. A Blueprint can't store it. |\r
| A setting Unreal never saves | Nothing. Unreal resets these every time. |\r
\r
These aren't listed:\r
\r
- Moving actors between folders in the Outliner. Do this after you stop.\r
- Materials, data assets and other files you open and edit while playing. Unreal already keeps those, so save them as usual.\r
\r
## Troubleshooting\r
\r
### The plugin isn't in the Plugins window\r
\r
It's probably installed for a different Unreal version. In the launcher, click **Install to Engine** again and pick the version your project uses.\r
\r
### The window doesn't open after I press Stop\r
\r
It only opens if you changed something yourself. If you did, look for **Tools → Changes from Play**. If that isn't there, the plugin is off: turn it on under **Edit → Plugins** and restart Unreal.\r
\r
### I can't click on anything while playing\r
\r
Press <kbd>F8</kbd> to let go of your character. Press it again to go back to playing.\r
\r
### Unreal says the plugin was built with a different version\r
\r
You copied the folder for another Unreal version. Delete \`KeepPlayChanges\` from your project's \`Plugins\` folder and copy the one that matches.\r
\r
### My change was gone after I restarted Unreal\r
\r
The file wasn't saved. After you click **Keep**, use **File → Save All**.\r
\r
### Something else is wrong\r
\r
[Contact support](/support) with your Unreal version, what you changed, and what you expected.\r
\r
## Supported versions\r
\r
| What | Supported |\r
| --- | --- |\r
| Unreal Engine | 5.0 to 5.9 |\r
| Editor | Windows 64-bit |\r
| Projects | Blueprint and C++ |\r
| Your finished game | Nothing is added to it. The plugin only runs in the editor. |\r
`,wv=`# Lively Text changelog\r
\r
## [1.0.0] – Initial release\r
\r
- 12 effects that keep moving and 9 that play as letters appear.\r
- A typewriter with pauses, speeds, waits, events and a typing sound.\r
- Tags of your own, and effects of your own in Blueprint or C++.\r
- Reduce Motion, for your accessibility options.\r
- Example level with every effect, dialogue and menu buttons.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,Sv=`# Lively Text\r
\r
Lively Text is a text widget with moving letters and a typewriter, for dialogue, menus and anything else in your game's UI. You choose what moves by putting tags around it:\r
\r
\`\`\`text\r
Welcome, traveler! You look <shake>frozen</shake>.\r
\`\`\`\r
\r
![A line of dialogue types itself out, with one word shaking, one waving in gold and one in flowing rainbow colors](docs/LivelyText/hero.gif)\r
\r
It's built on Unreal's own Rich Text Block, so styles, inline images, wrapping and alignment work the way you already know.\r
\r
## Install the plugin\r
\r
You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.\r
\r
### 1. Install it from the Epic Games Launcher\r
\r
1. Close Unreal.\r
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.\r
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.\r
4. Find **Lively Text** and click **Install to Engine**.\r
5. Pick your Unreal version and click **Install**.\r
\r
If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.\r
\r
You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.\r
\r
### 2. Turn it on in your project\r
\r
1. Open your project.\r
2. Go to **Edit → Plugins**.\r
3. Search for **Lively Text** and tick its box.\r
4. Click **Restart Now** when Unreal asks.\r
\r
![Lively Text is searched for in the Plugins window and ticked](docs/LivelyText/enable-plugin.gif)\r
\r
You install the plugin once for each Unreal version, and turn it on once for each project.\r
\r
### Install it by hand instead\r
\r
Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.\r
\r
1. Close Unreal.\r
2. Open your project's folder, the one with the \`.uproject\` file in it.\r
3. If there's no folder called \`Plugins\`, make one.\r
4. Copy the \`LivelyText\` folder for your Unreal version into \`Plugins\`.\r
5. Open your project and turn the plugin on, as in step 2 above.\r
\r
\`\`\`text\r
MyGame/\r
├── MyGame.uproject\r
├── Content/\r
└── Plugins/\r
    └── LivelyText/\r
        └── LivelyText.uplugin\r
\`\`\`\r
\r
## Try it for the first time\r
\r
This takes about two minutes. You'll make a line of text with one shaking word.\r
\r
1. In the Content Browser, right-click and choose **User Interface → Widget Blueprint**. If Unreal asks for a parent class, pick **User Widget**.\r
2. Open it. If the Hierarchy is empty, drag a **Canvas Panel** in from the Palette.\r
3. Type \`lively\` in the Palette's search box and drag **Lively Text** onto the canvas.\r
4. Drag its right edge to make it wider, and zoom in with the mouse wheel if the text looks small.\r
5. In the Details panel, find **Text** under **Content** and type \`I'm <shake>freezing</shake> out here!\`\r
\r
![Lively Text is dragged from the Palette, and a word between shake tags starts to shake in the designer](docs/LivelyText/add-widget.gif)\r
\r
It moves right there in the designer, so you can try things without pressing Play.\r
\r
To see it in your game, show the widget as you would any other: **Create Widget**, then **Add to Viewport**.\r
\r
## Look at the examples\r
\r
The plugin comes with a level that shows every effect, a dialogue box and menu buttons.\r
\r
1. Open the Content Browser and click its **Settings** button.\r
2. Tick **Plugin Content**. It's called **Show Plugin Content** in some Unreal versions. If you installed the plugin from the launcher, tick **Engine Content** too.\r
3. Click **All** at the top of the folder list, and type \`LivelyTextExamples\` in the search box.\r
4. Open the level \`L_LivelyTextExamples\` and press **Play**.\r
\r
The examples are in the folder **Plugins → Lively Text Content → Examples**. If you installed the plugin from the launcher, that's inside **Engine**.\r
\r
![Plugin Content is ticked in the Content Browser settings, then the Examples folder is opened](docs/LivelyText/find-examples.gif)\r
\r
![The example level, with every effect, a dialogue box and menu buttons](docs/LivelyText/example-level.gif)\r
\r
Copy anything you like from it into your own widgets.\r
\r
## How tags work\r
\r
Put a tag before the part you want to change, and close it after:\r
\r
| You type | What happens |\r
| --- | --- |\r
| \`<wave>text</wave>\` | Close a tag with its name. |\r
| \`<wave>text</>\` | Or close whichever tag was opened last. |\r
| \`<wave>A <rainbow>mix</rainbow></wave>\` | Tags can go inside each other, and both work. |\r
| \`<br/>\` | Starts a new line. |\r
| \`&lt;\` | Shows a real \`<\`. |\r
\r
![A wave with a rainbow inside it](docs/LivelyText/nested.gif)\r
\r
Capital letters don't matter: \`<Wave>\` and \`<wave>\` are the same. A \`<\` that isn't part of a tag, as in \`3 < 5\`, shows as it is.\r
\r
If you misspell a tag, the text still shows, and you get a warning when you compile the widget. Widgets with **Decorator Classes** only warn while the game runs, in the Output Log.\r
\r
![The compiler warns that the tag shkae does not exist](docs/LivelyText/misspelled-tag.png)\r
\r
## Effects that keep moving\r
\r
| Tag | What it looks like |\r
| --- | --- |\r
| \`<wave>\` | ![Letters rise and fall in a wave](docs/LivelyText/wave.gif) |\r
| \`<shake>\` | ![Letters jitter](docs/LivelyText/shake.gif) |\r
| \`<bounce>\` | ![Letters hop one after another](docs/LivelyText/bounce.gif) |\r
| \`<wiggle>\` | ![Letters rock from side to side](docs/LivelyText/wiggle.gif) |\r
| \`<swing>\` | ![Letters swing as if hung from their tops](docs/LivelyText/swing.gif) |\r
| \`<pulse>\` | ![Letters grow and shrink](docs/LivelyText/pulse.gif) |\r
| \`<float>\` | ![Letters drift slowly, each on its own path](docs/LivelyText/float.gif) |\r
| \`<jelly>\` | ![Letters squash and stretch](docs/LivelyText/jelly.gif) |\r
| \`<rainbow>\` | ![Colors flow through the letters](docs/LivelyText/rainbow.gif) |\r
| \`<shine>\` | ![A band of light sweeps across](docs/LivelyText/shine.gif) |\r
| \`<blink>\` | ![Letters fade in and out](docs/LivelyText/blink.gif) |\r
| \`<glitch>\` | ![Letters jump, change color and swap at random](docs/LivelyText/glitch.gif) |\r
\r
## Effects as letters appear\r
\r
These play once for each letter as it comes in. They look best with the [typewriter](/docs/md/LivelyText---LivelyText---Docs?section=The%20typewriter).\r
\r
| Tag | What it looks like |\r
| --- | --- |\r
| \`<fade>\` | ![Letters fade in](docs/LivelyText/fade.gif) |\r
| \`<pop>\` | ![Letters pop up from nothing](docs/LivelyText/pop.gif) |\r
| \`<drop>\` | ![Letters fall into place and bounce](docs/LivelyText/drop.gif) |\r
| \`<rise>\` | ![Letters float up into place](docs/LivelyText/rise.gif) |\r
| \`<slide>\` | ![Letters slide in from the side](docs/LivelyText/slide.gif) |\r
| \`<spin>\` | ![Letters spin as they grow](docs/LivelyText/spin.gif) |\r
| \`<slam>\` | ![Letters start huge and slam down to size](docs/LivelyText/slam.gif) |\r
| \`<flip>\` | ![Letters turn over like cards](docs/LivelyText/flip.gif) |\r
| \`<scramble>\` | ![Letters flicker through random characters before settling](docs/LivelyText/scramble.gif) |\r
\r
A letter can only come in one way. If you put one of these inside another, the inner one is used.\r
\r
## Change how an effect looks\r
\r
The quick way is a number after the tag's name. It makes a moving effect weaker or stronger:\r
\r
![The word wave at half, normal and double strength](docs/LivelyText/strength.gif)\r
\r
For effects that play as letters appear, the number is how many seconds each letter takes, as in \`<pop=0.6>\`.\r
\r
For more control, set any of the settings below by name. Put as many as you like in one tag:\r
\r
\`\`\`text\r
<wave height=0.4 spacing=0.2>Big slow swells</wave>\r
\`\`\`\r
\r
![A wave with a height of 0.4 and a spacing of 0.2](docs/LivelyText/settings.gif)\r
\r
### Settings every effect has\r
\r
| Setting | Normally | What it does |\r
| --- | --- | --- |\r
| \`strength\` | 1 | 2 is twice as strong, 0.5 is half. |\r
| \`speed\` | 1 | 2 is twice as fast. |\r
| \`wholewords\` | false | Set it to \`true\` to move each word as one piece. |\r
\r
![Every word hops as one piece](docs/LivelyText/whole-words.gif)\r
\r
Effects that play as letters appear use \`duration\` and \`ease\` instead of these. They're explained below.\r
\r
### Settings of each moving effect\r
\r
Heights and distances are compared with the height of a line of text, so \`0.5\` is half a line at any font size.\r
\r
| Tag | Settings, with their normal values |\r
| --- | --- |\r
| \`<wave>\` | \`height=0.14\` \`spacing=0.5\` |\r
| \`<shake>\` | \`distance=0.05\` \`angle=4\` |\r
| \`<bounce>\` | \`height=0.28\` \`spacing=0.35\` |\r
| \`<wiggle>\` | \`angle=12\` \`spacing=1\` |\r
| \`<swing>\` | \`angle=18\` \`spacing=0.35\` |\r
| \`<pulse>\` | \`amount=0.2\` \`spacing=0.2\` |\r
| \`<float>\` | \`distance=0.07\` |\r
| \`<jelly>\` | \`amount=0.18\` \`spacing=0.6\` |\r
| \`<rainbow>\` | \`width=18\` (letters in one full rainbow), \`saturation=0.75\` |\r
| \`<shine>\` | \`width=3\` (letters lit at once), \`gap=0.8\` (seconds between sweeps), \`color\` |\r
| \`<blink>\` | \`faintest=0.15\` (0 fades out completely), \`spacing=0\` |\r
| \`<glitch>\` | \`chance=0.12\` (how often, from 0 to 1), \`characters\` (letters to swap in), \`colora\`, \`colorb\` |\r
\r
\`spacing\` is how far apart neighboring letters are in the movement. At 0, all the letters move together.\r
\r
### Settings of each appearing effect\r
\r
| Tag | Settings, with their normal values |\r
| --- | --- |\r
| \`<fade>\` | \`duration=0.3\` \`ease=Smooth\` |\r
| \`<pop>\` | \`duration=0.3\` \`ease=Overshoot\` |\r
| \`<drop>\` | \`duration=0.5\` \`ease=Bounce\` \`distance=0.8\` |\r
| \`<rise>\` | \`duration=0.3\` \`ease=Smooth\` \`distance=0.5\` |\r
| \`<slide>\` | \`duration=0.3\` \`ease=Smooth\` \`distance=0.8\` (use a minus number to come from the left) |\r
| \`<spin>\` | \`duration=0.4\` \`ease=Smooth\` \`angle=-180\` |\r
| \`<slam>\` | \`duration=0.2\` \`ease=Smooth\` \`startsize=3\` |\r
| \`<flip>\` | \`duration=0.3\` \`ease=Smooth\` |\r
| \`<scramble>\` | \`duration=0.6\` \`characters\` (what to flicker through) |\r
\r
\`ease\` is how the movement speeds up and slows down. There are four:\r
\r
![Letters rise at a steady speed](docs/LivelyText/ease-linear.gif)\r
![Letters rise and slow down smoothly](docs/LivelyText/ease-smooth.gif)\r
![Letters rise slightly too far, then settle](docs/LivelyText/ease-overshoot.gif)\r
![Letters rise and bounce to a stop](docs/LivelyText/ease-bounce.gif)\r
\r
## Color, size and style\r
\r
| Tag | What it does |\r
| --- | --- |\r
| \`<color=red>\` | A color by name: white, black, gray, red, orange, yellow, gold, green, lime, teal, cyan, blue, purple, pink or brown. |\r
| \`<color=#FF8800>\` | Any color, as a hex code. |\r
| \`<size=1.5>\` | One and a half times the size of the text around it. |\r
| \`<b>\` \`<i>\` \`<u>\` \`<s>\` | Bold, italic, underline and strikethrough. |\r
\r
![Bold, italic, underlined, struck through, colored and larger text](docs/LivelyText/look-tags.png)\r
\r
Bold and italic only work if your font has them. Unreal's Roboto does.\r
\r
To set the font, size and color of the whole text, use **Default Text Style Override** in the Details panel, as on a Rich Text Block.\r
\r
## Effects on the whole text\r
\r
You don't need tags to animate everything in a widget. In the Details panel, under **Lively Effects**:\r
\r
- **Effects** is a list of moving effects for all of the text. Click **+**, then choose one. Click the arrow next to it to change its settings.\r
- **Appear** is how letters come in.\r
\r
![Wave is added to the Effects list, and all of the text starts to wave](docs/LivelyText/effects-list.gif)\r
\r
Tags still work on top of these.\r
\r
## The typewriter\r
\r
Tick **Typewriter** under **Lively Typing**, and the text types itself out when it comes on screen. Tick **Preview Typing** to watch it over and over in the designer. That tick box does nothing in your game.\r
\r
![Typewriter and Preview Typing are ticked, and the text types itself out in the designer](docs/LivelyText/typewriter-setup.gif)\r
\r
It rests briefly after commas and longer after sentences, so it reads like someone talking.\r
\r
![Text types out with a short rest at the comma and a longer one at the full stop](docs/LivelyText/typewriter.gif)\r
\r
Set **Type By** to **Word** to bring in whole words:\r
\r
![Text types out one word at a time](docs/LivelyText/by-word.gif)\r
\r
### Typing settings\r
\r
| Setting | Normally | What it does |\r
| --- | --- | --- |\r
| Typewriter | Off | Types the text out instead of showing it all at once. |\r
| Type By | Letter | Brings in one letter or one word at a time. |\r
| Letters Per Second | 40 | How fast it types. |\r
| Sentence Pause | 0.3 | Extra seconds after \`.\` \`!\` and \`?\`. |\r
| Comma Pause | 0.12 | Extra seconds after \`,\` \`;\` and \`:\`. |\r
| Typing Speed Scale | 1 | Makes typing faster or slower. Use it for a text speed option, or to hurry while a button is held. |\r
| Start Automatically | On | Starts as soon as the text is on screen or changes. Turn it off to keep the text hidden until you call **Start Typing**. |\r
| Typing Sound | None | A sound to play as letters are typed. Short clicks and blips work best. |\r
| Letters Per Sound | 2 | Plays the sound every this many letters. |\r
| Sound Volume | 1 | How loud the sound is. |\r
| Sound Pitch Variation | 0.08 | How much the pitch changes each time, so it doesn't sound like a machine. 0.1 is up to 10% higher or lower. |\r
| Preview Typing | Off | Plays the typing over and over in the designer only. |\r
\r
### Tags that change the timing\r
\r
| Tag | What it does |\r
| --- | --- |\r
| \`<pause=0.5/>\` | Stops typing for half a second. |\r
| \`<speed=2>text</speed>\` | Types this part twice as fast. |\r
| \`<wait/>\` | Stops until you call **Advance**. See [Dialogue](/docs/md/LivelyText---LivelyText---Docs?section=Dialogue). |\r
| \`<event=door/>\` | Calls **On Text Event** with the name \`door\`, so you can open a door or play a sound at that word. |\r
\r
![Text pauses, then types slowly, then quickly](docs/LivelyText/pause-speed.gif)\r
\r
\`\`\`text\r
<speed=0.3>slow</speed> <speed=3>and now really fast to the end!</speed>\r
\`\`\`\r
\r
## Dialogue\r
\r
One function runs a whole conversation: **Advance**. Call it from your Next button.\r
\r
- If the line is still typing, it shows the rest of it.\r
- If the line is stopped at a \`<wait/>\`, it carries on.\r
- If there's nothing left to read, it returns **false**. That's when you show your next line.\r
\r
![Next finishes a line, then shows the next one, and one line waits for Next halfway](docs/LivelyText/dialogue.gif)\r
\r
A \`<wait/>\` holds back the rest of a line until the player is ready:\r
\r
![Typing stops partway through a line, then carries on](docs/LivelyText/wait.gif)\r
\r
### Build a dialogue box\r
\r
1. Add a Lively Text named \`Dialogue\` and a button named \`NextButton\` to your widget. Tick **Typewriter** on the text.\r
2. Add a variable named \`Lines\`. Make it a **Text** array and fill in what your character says.\r
3. Add an **Integer** variable named \`NextLine\`.\r
4. Select the button and click **+** next to **On Clicked**.\r
5. Connect the nodes as in the picture. When **Advance** returns false, **Set Text** shows the next line and \`NextLine\` goes up by one. The \`%\` node goes back to the first line at the end. Set its number to how many lines you have.\r
\r
![On Clicked calls Advance. If it returns false, Set Text shows the next item from Lines](docs/LivelyText/dialogue-blueprint.png)\r
\r
This is the graph from the example level, so you can also open \`WBP_LivelyTextExamples\` and copy it.\r
\r
In a real conversation, you'd close the box after the last line instead of going back to the first.\r
\r
### Take the text away\r
\r
**Hide Text** takes the letters away, playing the appear effect backwards. **On Text Hidden** tells you when the last one is gone.\r
\r
![The text falls away letter by letter](docs/LivelyText/hide-text.gif)\r
\r
### Good to know\r
\r
- Setting the same text again doesn't type it again. Call **Start Typing** for that.\r
- If the player changes the game's language after reading a line, the new text shows at once instead of typing again.\r
- Use **Escape Tags** on names typed by players, so a player called \`<shake>\` doesn't shake your text.\r
\r
## Menu buttons\r
\r
Text can stay still until the player points at it.\r
\r
1. Put a Lively Text inside a **Button**.\r
2. Add something to its **Effects**, such as **Wave**.\r
3. Set **Play Effects** to **When Hovered Or Focused**.\r
\r
![Menu buttons whose text moves only while the mouse is over them](docs/LivelyText/menu-buttons.gif)\r
\r
It works with a mouse, and with a keyboard or gamepad when the button is selected. The movement fades in and out, so it never jumps.\r
\r
In the designer the text always moves, so you can see what you picked.\r
\r
## Make your own tags\r
\r
If angry characters always speak in big, red, shaking letters, make an \`<angry>\` tag.\r
\r
1. In the Content Browser, right-click and choose **Miscellaneous → Data Asset**.\r
2. Pick **Lively Text Tags** and give the new file a name.\r
3. Open it, and click **+** next to **Tags**.\r
4. Type the tag's name without the brackets, such as \`angry\`.\r
5. Add any mix of effects, a color and a size.\r
\r
![A tag named angry is given the Shake effect, a red color and a larger size](docs/LivelyText/make-tag.gif)\r
\r
Then choose the file under **Tags** in your widget, and use the tag like any other. With an \`<angry>\` and a \`<treasure>\` tag, you could write:\r
\r
![I am angry about my treasure, with angry in big red shaking letters and treasure in shining gold](docs/LivelyText/own-tags.gif)\r
\r
This is how you choose the file:\r
\r
![A tags file is chosen, and the word between angry tags turns big, red and shaky](docs/LivelyText/use-tags.gif)\r
\r
To use the same tags in every widget, choose the file once in **Project Settings → Plugins → Lively Text** instead. If a tag is in both, the widget's own is used.\r
\r
If you change what \`<angry>\` looks like later, every line that uses it changes too.\r
\r
## Make your own effects\r
\r
You can make an effect in Blueprint. It decides how one letter looks at one moment, and Lively Text does the rest.\r
\r
![Text rocking from side to side with an effect made in Blueprint](docs/LivelyText/own-effect.gif)\r
\r
1. In the Content Browser, right-click and choose **Blueprint Class**. Under **All Classes**, search for \`LivelyTextEffect\` and pick it.\r
2. Open it. In **My Blueprint**, hover over **Functions**, click **Override** and choose **Animate Letter**.\r
3. Drag from **Letter** and add **Set members in Lively Letter**. In its Details, open **Lively Text** and tick what you want to change, such as **Rotation**.\r
4. Connect the white wire from **Animate Letter** to **Set members**, and on to the **Return Node**. Then connect **Struct Out** to **Return Value**.\r
5. Drag from **Info** and add **Break Lively Letter Info**. Click the small arrow at its bottom to see everything it has, such as **Time**.\r
6. Work out your value, connect it to **Set members**, and click **Compile**.\r
\r
![Time times 6 goes into Sin, then times 20 into Rotation](docs/LivelyText/own-effect-blueprint.png)\r
\r
This one is \`BP_ExampleEffect\` in the examples. It takes the time, makes it swing between −1 and 1 with **Sin**, and turns that into 20 degrees each way.\r
\r
Your effect now shows up wherever you can choose one: in a widget's **Effects**, and in your own tags. Variables you tick as **Instance Editable** become settings there, and work by name in tags too.\r
\r
To make one that plays as letters appear, use \`LivelyTextAppear\` as the parent class. **Shown** goes from 0 to 1 as the letter comes in.\r
\r
**Animate Letter** runs for every letter on every frame, so keep it small. If you have a lot of text on screen, make the effect in C++.\r
\r
### What you know about each letter\r
\r
| Info | What it is |\r
| --- | --- |\r
| Character | The letter itself. |\r
| Index | Its place in the text the effect covers. The first is 0. |\r
| Count | How many letters the effect covers. |\r
| Word | Which word it's in. The first is 0. |\r
| Time | Seconds the widget has been animating. It keeps counting when the text changes. |\r
| Age | Seconds since this letter appeared. |\r
| Shown | How far it has appeared, from 0 to 1. Goes back to 0 while the text hides. |\r
| Random | A number from 0 to 1 that's different for each letter and never changes. |\r
\r
### What you can change\r
\r
| Letter | What it does |\r
| --- | --- |\r
| Offset | Moves it. 1 is the height of a line of text. Down is positive. |\r
| Scale | Resizes it. |\r
| Pivot | The point it turns and resizes around. 0, 0 is its top left and 1, 1 its bottom right. |\r
| Rotation | Turns it, in degrees, clockwise. |\r
| Color | Starts as the color of the text. |\r
| Opacity | 0 is invisible, 1 is solid. |\r
| Character | Draws something else in place of the letter. |\r
\r
### In C++\r
\r
Add \`"LivelyText"\` to your module's dependencies in its \`.Build.cs\`, then override \`Apply\`:\r
\r
\`\`\`cpp\r
#include "LivelyTextEffect.h"\r
#include "MyTiltEffect.generated.h"\r
\r
UCLASS(DisplayName = "Tilt")\r
class UMyTiltEffect : public ULivelyTextEffect\r
{\r
  GENERATED_BODY()\r
\r
public:\r
  UPROPERTY(EditAnywhere, Category = "Tilt")\r
  float Angle = 20.f;\r
\r
  virtual void Apply(const FLivelyLetterInfo& Info,\r
    FLivelyLetter& Letter) const override\r
  {\r
    Letter.Rotation += FMath::Sin(Info.Time * 6.f) * Angle;\r
  }\r
};\r
\`\`\`\r
\r
## Reduce motion\r
\r
Some players feel sick or get headaches from moving text. Call **Set Reduce Motion** from your game's accessibility options, and every Lively Text in the game calms down at once.\r
\r
![Ticking Reduce motion stops the movement, and the colors stay](docs/LivelyText/reduce-motion.gif)\r
\r
The same line as normal, and then with Reduce Motion on:\r
\r
![The words wave, shake, rainbow and glitch each play their effect](docs/LivelyText/reduce-off.gif)\r
![The same words stand still, and rainbow keeps its flowing colors](docs/LivelyText/reduce-on.gif)\r
\r
- Moving and flashing effects stop.\r
- Colors, such as rainbow and shine, stay.\r
- Typing stays, and letters fade in instead of flying in.\r
\r
Your game has to remember the player's choice, for example in a save game, and set it again when it starts.\r
\r
To start your game with it on, tick **Reduce Motion** in the project settings.\r
\r
If you make an effect of your own that only changes color, open its **Class Defaults** and untick **Motion** under Advanced. It then keeps playing.\r
\r
## Styles and images\r
\r
Lively Text can do everything a Rich Text Block can.\r
\r
- **Styles:** choose a table of text styles under **Text Style Set**. A row named \`Loud\` works as \`<Loud>text</>\`. To use the table's \`Default\` row for normal text, untick **Override Default Style**.\r
- **Images:** add your image decorator under **Decorator Classes** and use its tag, such as \`<img id="coin"/>\`. Images take their turn in the typewriter and fade in, but effects don't move them.\r
\r
If one of your styles has the same name as an effect, such as \`wave\`, your style is used.\r
\r
## Project settings\r
\r
Go to **Edit → Project Settings → Plugins → Lively Text**.\r
\r
![Shared Tags and Reduce Motion in the project settings](docs/LivelyText/project-settings.png)\r
\r
| Setting | What it does |\r
| --- | --- |\r
| Shared Tags | Your own tags, for every Lively Text in the game. |\r
| Reduce Motion | Starts the game with moving effects turned off. |\r
\r
## Blueprint reference\r
\r
### Functions\r
\r
| Function | What it does |\r
| --- | --- |\r
| Set Text | Shows new text, and types it if **Typewriter** is on. |\r
| Advance | Finishes the line, or carries on after a \`<wait/>\`. Returns false if there's nothing left to read. |\r
| Start Typing | Starts again from the first letter. |\r
| Skip Typing | Shows all of the text at once, past any \`<wait/>\`. Events in the rest of the text still happen. |\r
| Pause Typing | Stops typing where it is. |\r
| Resume Typing | Carries on after Pause Typing. |\r
| Hide Text | Takes the letters away. |\r
| Is Typing | True until the last letter is typed, including while paused or waiting. |\r
| Is Waiting | True if typing stopped at a \`<wait/>\`. |\r
| Get Typing Progress | How much has been typed, from 0 to 1. |\r
| Get Plain Text | The text without its tags. |\r
| Set Effects | Replaces the effects on the whole text. |\r
| Set Appear | Replaces how letters come in. |\r
| Set Reduce Motion | Turns moving effects off or on in the whole game. |\r
| Is Reduce Motion On | Whether they're off right now. |\r
| Escape Tags | Makes text from players safe to show. |\r
\r
Every setting in the Details panel can also be read, and most can be changed, while the game runs.\r
\r
### Events\r
\r
| Event | When it's called |\r
| --- | --- |\r
| On Letter Typed | Each time a letter is typed. Gives you the letter and its place. |\r
| On Text Event | When typing reaches an \`<event=name/>\` tag. Gives you the name. |\r
| On Waiting | When typing stops at a \`<wait/>\`. A good time to show a "Next" arrow. |\r
| On Typing Finished | When the last letter is typed. |\r
| On Text Hidden | When the last letter is gone after Hide Text. |\r
\r
### Settings under Lively Effects\r
\r
| Setting | Normally | What it does |\r
| --- | --- | --- |\r
| Effects | None | Moving effects on the whole text. |\r
| Appear | None | How letters come in. |\r
| Tags | None | Your own tags, for this widget. |\r
| Play Effects | Always | Or only when the button around the text is hovered or selected. |\r
| Effect Strength | 1 | Fades the moving effects between off (0) and full (1). You can animate it. |\r
| Hide Letters Per Second | 120 | How fast **Hide Text** takes letters away. 0 takes them all at once. |\r
| Stop When Game Paused | Off | Stops typing and moving while the game is paused. Leave it off for pause menus. |\r
\r
## Package your game\r
\r
Lively Text becomes part of your game, so Unreal builds it when you package. For that you need **Visual Studio** with the C++ tools, even if your project only uses Blueprint.\r
\r
Unreal 5.0 and 5.1 can't use the newest C++ compilers. If packaging fails there with errors in Unreal's own files:\r
\r
1. Open the **Visual Studio Installer**, click **Modify** and then **Individual components**.\r
2. Add **MSVC v143** version **14.34** for x64/x86.\r
3. Open \`%APPDATA%\\Unreal Engine\\UnrealBuildTool\\BuildConfiguration.xml\` in a text editor and make it look like this:\r
\r
\`\`\`xml\r
<?xml version="1.0" encoding="utf-8" ?>\r
<Configuration xmlns="https://www.unrealengine.com/BuildConfiguration">\r
  <WindowsPlatform>\r
    <CompilerVersion>14.34.31933</CompilerVersion>\r
  </WindowsPlatform>\r
</Configuration>\r
\`\`\`\r
\r
This changes the compiler for every Unreal version on your computer, so take the line out again when you use a newer one.\r
\r
## Troubleshooting\r
\r
### Lively Text isn't in the Palette\r
\r
The plugin is off in this project. Turn it on under **Edit → Plugins** and restart Unreal.\r
\r
### The plugin isn't in the Plugins window\r
\r
It's probably installed for a different Unreal version. In the launcher, click **Install to Engine** again and pick the version your project uses.\r
\r
### My text doesn't move\r
\r
- Check the spelling of the tag, and look for a warning when you compile.\r
- Check that **Effect Strength** isn't 0.\r
- If **Play Effects** is **When Hovered Or Focused**, it only moves while you point at it.\r
- Check that **Reduce Motion** is off, in the project settings and in your game.\r
\r
### My text doesn't show in the game\r
\r
If **Start Automatically** is off, the text stays hidden until you call **Start Typing**.\r
\r
### Long text runs off the side\r
\r
Tick **Auto Wrap Text** under **Wrapping** in the Details panel, and give the widget a width.\r
\r
### The text doesn't end in "..."\r
\r
While letters are moving, text that's cut off by its box doesn't end in "...". Make the box bigger, or leave more room.\r
\r
### Unreal says the plugin was built with a different version\r
\r
You copied the folder for another Unreal version. Delete \`LivelyText\` from your project's \`Plugins\` folder and copy the one that matches.\r
\r
### Something else is wrong\r
\r
[Contact support](/support) with your Unreal version, the text you typed with its tags, and what you expected.\r
\r
## Supported versions\r
\r
| What | Supported |\r
| --- | --- |\r
| Unreal Engine | 5.0 to 5.9 |\r
| Editor and game | Windows 64-bit |\r
| Projects | Blueprint and C++ |\r
| Performance | Text that isn't moving, or isn't on screen, does no extra work each frame. |\r
`,xv=`# Texture Shrinker changelog\r
\r
## [1.0.0] – Initial release\r
\r
- Makes as many textures smaller at once as you like, in the game only or in the project too.\r
- Before and after preview with a slider, side by side, and zoom.\r
- Different sizes for each kind of texture, and for single textures.\r
- Keeps every original, and brings it back exactly as it was.\r
- One undo step for a whole batch.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,Tv=`# Texture Shrinker

Textures are the pictures on everything in your game: walls, clothes, signs, skin. They are usually the biggest part of a game, and they take up most of the memory on a player's graphics card. Many of them are far bigger than anyone will ever notice.

Texture Shrinker makes as many of them smaller as you like, all at once. You compare every texture before and after first, and you can always get the original back.

![A folder is added, the line is dragged to compare a poster, and all textures are made smaller with one click](docs/TextureShrinker/hero.gif)

## Install the plugin

You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.

### 1. Install it from the Epic Games Launcher

1. Close Unreal.
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.
4. Find **Texture Shrinker** and click **Install to Engine**.
5. Pick your Unreal version and click **Install**.

If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.

You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.

### 2. Turn it on in your project

1. Open your project.
2. Go to **Edit → Plugins**.
3. Search for **Texture Shrinker** and tick its box.
4. Click **Restart Now** when Unreal asks.

![Texture Shrinker is searched for in the Plugins window and ticked](docs/TextureShrinker/enable-plugin.gif)

You install the plugin once for each Unreal version, and turn it on once for each project.

### Install it by hand instead

Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.

1. Close Unreal.
2. Open your project's folder, the one with the \`.uproject\` file in it.
3. If there's no folder called \`Plugins\`, make one.
4. Copy the \`TextureShrinker\` folder for your Unreal version into \`Plugins\`.
5. Open your project. The plugin is already on.

\`\`\`text
MyGame/
├── MyGame.uproject
├── Content/
└── Plugins/
    └── TextureShrinker/
        └── TextureShrinker.uplugin
\`\`\`

## Try it for the first time

This takes about two minutes. You need a project with some textures in it. If you don't have one, make a new project and tick **Starter Content**.

1. Go to **Tools → Texture Shrinker**. It's at the top of the menu.
2. Click **Add textures**, point at **A whole folder**, and click a folder with textures.
3. Under **Biggest size**, choose **1024**. The list shows the new size and memory of every texture. Nothing has changed yet.
4. Click a texture in the list. Drag the white line in the picture below it: left of the line is before, right of it is after.
5. Click the blue button at the bottom. It says how many textures it's going to make smaller.
6. Click **Save**.

![A folder is added, a size is chosen, two textures are compared, and the textures are made smaller and saved](docs/TextureShrinker/first-time.gif)

Changed your mind? Press <kbd>Ctrl</kbd>+<kbd>Z</kbd>, or [bring back the originals](/docs/md/TextureShrinker---TextureShrinker---Docs?section=Bring%20back%20the%20originals) later.

## The window

![The window with settings on the left, a list of textures on the right, and the preview below it](docs/TextureShrinker/window.png)

On the left, you choose how small the textures become. On the right is each texture, with what will happen to it. Below the list, you compare it before and after.

| In the list | What it means |
| --- | --- |
| **Tick** | Only ticked textures are changed. |
| **Size in the game** | The size now, and the size it will get. |
| **Memory in the game** | How much memory it needs on the player's graphics card, now and after. |
| **File**, under the memory | How big its file in your project is, now and after. You see this when you make the project smaller too. |
| **Note** | Why a texture stays as it is, or anything else you should know. |

Click **Size in the game** or **Memory in the game** at the top of the list to see the biggest textures first.

If you search the list, textures hidden by the search are left alone too.

### Ways to add textures

- Drag textures or folders in from the Content Browser.
- Drag in materials, meshes or Blueprints. The textures they use are added.
- Click **Add textures**, then pick a folder, what you have selected, everything in the open level, or everything in the project.
- Select textures or a folder in the Content Browser, right-click, and choose **Make smaller with Texture Shrinker**.

![A folder is right-clicked in the Content Browser and opened in Texture Shrinker](docs/TextureShrinker/right-click.gif)

## Compare before and after

Click any texture in the list. What you see is made by Unreal the same way as in your game, so there are no surprises later.

- Drag the white line to compare the same spot.
- Turn the mouse wheel to zoom in, and drag the picture to move around.
- Click **Side by side** to see both next to each other.
- **Fit** shows the whole texture. **100%** shows every pixel at its real size.

![The line is dragged over small text on a poster, zoomed in, and both pictures are shown side by side](docs/TextureShrinker/compare.gif)

Zoomed in, a smaller texture always looks softer. What matters is how it looks from where your players see it, so also look at it with **Fit**.

## Choose the size

**Biggest size** is the longest side a texture may have, in pixels. Bigger textures are halved until they fit, and smaller ones stay as they are. **Half of what it is now** and **A quarter of what it is now** make every texture smaller, whatever its size.

Halving a texture once saves about three quarters of its memory.

| Good starting point | For |
| --- | --- |
| 2048 | Characters, weapons, and anything the player sees up close |
| 1024 | Most walls, floors, furniture and props |
| 512 | Small props and things far away |

### A different size for each kind

Texture Shrinker looks at how each texture is set up and sorts it into a kind. Under **Biggest size for each kind**, you can make one kind smaller than the rest, or leave it alone.

| Kind | What it is |
| --- | --- |
| **Color** | What you see: wood, skin, posters. |
| **Normal map** | Makes a flat surface look bumpy. Can often be half the size of the color. |
| **Mask** | Holds things like roughness, metal and shadows. Can often be smaller too. |
| **Interface** | Icons and pictures for menus. Left alone at first, because they get blurry quickly. |
| **Data** | Lookup tables, HDR skies, pixel art and textures read by code. Left alone at first, because changing them can break things. |

### A different size for one texture

Click the new size in the list and pick another. If you select several textures first, it counts for all of them. A size you picked yourself is shown in bold.

![One texture gets its own size, and the total at the bottom changes](docs/TextureShrinker/own-size.gif)

## Game only, or game and project

Under **What gets smaller**, you choose between two ways:

| What you get | Game only | Game and project |
| --- | --- | --- |
| Your finished game is smaller | Yes | Yes |
| Your game uses less memory | Yes | Yes |
| The files in your project are smaller | No | Yes |
| Full quality stays inside the texture | Yes | No, but the original is kept in another folder |

**Game only** is the best choice if you're not sure. It sets **Maximum Texture Size** on each texture, which is Unreal's own setting for this. Your files keep their full quality.

**Game and project** also makes the picture inside each texture smaller. Use it when your project itself has become too big to back up, share or upload. The originals first go into a folder called \`TextureOriginals\` in your project. When you're sure you won't need them, delete them or move them to another drive to get that space back.

With **Game and project**, you can also choose the **Sharpness**:

- **Normal** suits almost everything.
- **Sharp** keeps the most detail. Try it for text and fine patterns.
- **Soft** is for textures that shimmer or look too harsh.

![The sharpness is changed and the text on the poster gets softer and crisper](docs/TextureShrinker/sharpness.gif)

Making a texture smaller a second time doesn't blur it twice. It's always made from the original again.

## Bring back the originals

1. Choose **Restore** at the top left. Every texture you made smaller is listed there.
2. Tick the ones you want back. The preview shows what you have now and the original.
3. Click the blue button, then **Save**.

You get back exactly the texture you had. This also works after closing Unreal, and after renaming or moving the texture in the Content Browser.

![The Restore tab is opened, a texture is ticked, and its original comes back](docs/TextureShrinker/restore.gif)

### Look after the TextureOriginals folder

The originals of **Game and project** are in the \`TextureOriginals\` folder, next to your project's \`Content\` folder.

- Back it up together with your project for as long as you may want the originals.
- It never becomes part of your finished game.
- To free up space, tick textures in the **Restore** tab and click **Delete the originals of ticked textures**. This can't be undone. Save your textures first: as long as a ticked texture has unsaved changes, nothing is deleted, because the original could be the only full copy.

If a texture's original can't be stored, for example because the disk is full, that texture isn't touched and a message tells you.

## Undo and save

Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to take back a whole batch in one step, however many textures were in it.

If you imported a new picture into a texture since then, undo leaves that texture alone, so your new picture is safe. To undo **Game and project**, the originals must still be in the \`TextureOriginals\` folder.

Nothing is written to your textures' files until you save. Click **Save** in the window, or use **File → Save All**.

![A batch is undone with one key press](docs/TextureShrinker/undo.gif)

## Troubleshooting

### Texture Shrinker isn't in the Tools menu

The plugin is off. Turn it on under **Edit → Plugins** and restart Unreal. If it isn't in that list, it's probably installed for a different Unreal version.

### A texture stays the same size

The **Note** next to it says why. The most common reasons:

- It's small enough already.
- Its kind is set to **Leave alone** on the left. Interface and data textures start that way. You can still pick a size for a single texture in the list.
- Unreal can't compress it any smaller. Unreal only compresses a texture if both sides can be divided by four. Without that, a smaller texture would need more memory instead of less.

### My project folder didn't get smaller

- With **Game only**, that's how it's meant to be: only the finished game gets smaller.
- With **Game and project**, the originals are still in the \`TextureOriginals\` folder. Your project gets smaller once you delete them or move them somewhere else.
- Did you click **Save**?

### A texture looks blurry now

Pick a bigger size for that one texture. In the **Shrink** tab a texture can only get smaller, so bring it back in the **Restore** tab first, then shrink it to a bigger size.

### "This version of Unreal can't limit the size of a texture like this"

This is a limit of older Unreal versions, and only for textures whose sides aren't 256, 512, 1024, 2048 and so on. In 5.0 it's all of those, and in 5.1 and 5.2 only the ones set to be padded. Choose **Game and project** for them, or use a newer Unreal version.

### The memory is different on a phone or console

The numbers are for Windows. Other devices compress textures in another way, but a texture that is half the size still needs about a quarter of the memory.

### Can I bring back originals without the plugin?

Yes. Close Unreal, open the \`TextureOriginals\` folder, and copy the texture's \`.uasset\` file over the one in your \`Content\` folder. For textures changed with **Game only**, open the texture in Unreal and set **Maximum Texture Size** back to what it was, usually 0.

### I want to remove the plugin

Your textures keep working without it, because they are normal Unreal textures. Keep the \`TextureOriginals\` folder if you may want the originals later.

### Unreal says the plugin was built with a different version

You copied the folder for another Unreal version. Delete \`TextureShrinker\` from your project's \`Plugins\` folder and copy the one that matches.

### Something else is wrong

[Contact support](/support) with your Unreal version, what you did, and what you expected.

## Supported versions

| What | Supported |
| --- | --- |
| Unreal Engine | 5.0 to 5.9 |
| Editor | Windows 64-bit |
| Projects | Blueprint and C++ |
| Textures | Normal 2D textures, including normal maps, masks, HDR and virtual textures |
| Left alone | Textures that belong to Unreal itself, UDIM textures, render targets, lightmaps, and cube, volume and array textures |
| Your finished game | Nothing from the plugin is needed. |
`,jl="/GhillieStudios/docs/",hr=[{id:"KeepPlayChanges",name:"Keep Play Changes",category:"Editor tools",Icon:ev,summary:"Keep the changes you make while playing. Press Stop, tick the ones you want, and they're saved to your level or Blueprints.",engine:"5.0–5.9",features:["Lists everything you changed by hand during play, with before and after.","Keeps settings, positions, and actors and components you add or delete.","Works on characters that only exist while playing, by saving to their Blueprint.","Saves to one actor in the level, or to its Blueprint for every copy.","Undo everything you kept with one Ctrl+Z."],screenshots:[{src:jl+"KeepPlayChanges/keep-a-change.gif",alt:"A character's jump height is raised during play, then kept after pressing Stop"}]},{id:"LivelyText",name:"Lively Text",category:"UI",Icon:sv,summary:"Animated text for dialogue and menus. Make words wave, shake or shine with simple tags, and type them out letter by letter.",engine:"5.0–5.9",features:["21 effects: 12 that keep moving and 9 that play as letters appear.","A typewriter with pauses, speeds, waits, events and a typing sound.","One function runs a whole conversation from your Next button.","Menu text that moves only when the player points at it.","Make your own tags, and your own effects in Blueprint or C++.","Reduce Motion, for players who feel sick from moving text."],screenshots:[{src:jl+"LivelyText/hero.gif",alt:"A line of dialogue types itself out, with words that shake, wave and shine in rainbow colors"}]},{id:"GameDataSheet",name:"Game Data Sheet",category:"Editor tools",Icon:uv,summary:"Edit items, Blueprints and Data Tables in one spreadsheet. Type, paste and fill down as in Excel, and see every bulk change before it happens.",engine:"5.0–5.9",features:["Opens Data Assets, Data Tables and Blueprints, with one row for each.","Copy and paste to and from Excel or Google Sheets, or export a file and import the changes.","Raise prices by 10%, round, or find and replace, with a look at the results first.","Filter, sort and choose your columns, then save the sheet for next time.","Values that don't fit are refused, with the reason.","Undo, and a list of everything that isn't saved yet."],screenshots:[{src:jl+"GameDataSheet/change-selected.gif",alt:"Every price in a weapons table is selected and raised by 10 percent, after a look at the results"}]},{id:"TextureShrinker",name:"Texture Shrinker",category:"Editor tools",Icon:Pp,summary:"Make hundreds of textures smaller at once. Compare each one before and after first, and bring back any original later.",engine:"5.0–5.9",features:["Shows every texture before and after, made by Unreal the way your game will show it.","Makes textures smaller in the game only, or in your project's files too.","Keeps every original and brings it back exactly as it was.","Lets you choose a size for each kind of texture, or for a single one.","Shows how much memory you save before you change anything.","One Ctrl+Z undoes the whole batch."],screenshots:[{src:jl+"TextureShrinker/hero.gif",alt:"A poster is compared before and after, and a folder of textures is made smaller with one click"}]},{id:"BatchAnimEvents",name:"Batch Anim Events",category:"Animation",Icon:Fp,summary:"Add footsteps, sounds and other events to a whole animation pack at once. See every change on a timeline before it's made.",engine:"5.0–5.9",features:["Finds the moment each foot lands and adds your sound or effect there.","Adds, copies, changes, replaces and removes any kind of notify in many animations at once.","Copies events between folders by name, for retargeted or updated packs.","Shows every change on a timeline first. Click a mark to leave it out.","One Ctrl+Z undoes the whole batch.","Makes normal Unreal events, so your game doesn't need the plugin."],screenshots:[{src:jl+"BatchAnimEvents/hero.gif",alt:"Footsteps are found in a folder of animations and added with one click"}]}],Ev=Object.assign({"./guides/BatchAnimEvents/BatchAnimEvents---Changelog.md":hv,"./guides/BatchAnimEvents/BatchAnimEvents---Docs.md":dv,"./guides/FAQ.md":mv,"./guides/GameDataSheet/GameDataSheet---Changelog.md":yv,"./guides/GameDataSheet/GameDataSheet---Docs.md":gv,"./guides/Installation.md":pv,"./guides/KeepPlayChanges/KeepPlayChanges---Changelog.md":vv,"./guides/KeepPlayChanges/KeepPlayChanges---Docs.md":bv,"./guides/LivelyText/LivelyText---Changelog.md":wv,"./guides/LivelyText/LivelyText---Docs.md":Sv,"./guides/TextureShrinker/TextureShrinker---Changelog.md":xv,"./guides/TextureShrinker/TextureShrinker---Docs.md":Tv}),ql=Object.entries(Ev).map(([r,c])=>{const f=r.slice(9,-3),[o,h]=f.split("/").pop().split("---"),d=hr.find(k=>k.id===o),w=d?d.name+" · "+(h==="Docs"?"Guide":h):o==="FAQ"?o:"Installation",x=f.includes("/")?f.replace("/","---"):"Docs---"+f,v=[...c.matchAll(/^## (.+)$/gm)].map(k=>k[1].trim()),m=h==="Changelog"?v.map(k=>{var L;return(L=k.match(/^\[([\d.]+)\]/))==null?void 0:L[1]}).filter(Boolean):[];return{slug:x,body:c,plugin:d,kind:h,title:w,sections:v,versions:m,url:"/docs/md/"+x}}),Nl=(r,c="Docs")=>ql.find(f=>f.plugin===r&&f.kind===c);function kv(r,c){var d,w;const f=(d=r.engine)==null?void 0:d.match(/^5\.(\d+)–5\.(\d+)$/),o=[];if(f)for(let x=Number(f[1]);x<=Number(f[2]);x++)o.push("5."+x);const h=[r.name,r.title,r.summary,r.category,r.engine,...o,(w=r.body)==null?void 0:w.replace(/<[^>]+>/g,"")].join(" ").toLowerCase();return c.toLowerCase().replace(/\b(?:ue|unreal engine)\s*(?=5\.)/g,"").trim().split(/\s+/).every(x=>h.includes(x))}const id=D.lazy(()=>zp(()=>import("./Reader-v7Esd28f.js"),__vite__mapDeps([0,1]))),sr={"/plugins":"Plugins","/docs":"Documentation",...ql.some(r=>r.kind==="Changelog")?{"/changelogs":"Changelogs"}:{},"/about":"About"};function kd(){return A.jsxs(Ce,{className:"brand",to:"/",children:[A.jsx("img",{width:"36",height:"40",src:"/GhillieStudios/StudioLogo.png",alt:""}),"Ghillie Studios"]})}function Av(){var w;const{pathname:r}=zt(),[c,f]=D.useState(!1),o=D.useRef(null),h=D.useRef(null),d=((w=ql.find(x=>x.url===r))==null?void 0:w.kind)==="Changelog"?"/changelogs":r==="/"?"/plugins":"/"+r.split("/")[1];return D.useEffect(()=>{var v;if(!c)return;(v=h.current.querySelector("nav a"))==null||v.focus();function x(m){var k;(k=h.current)!=null&&k.contains(m.target)||f(!1)}return document.addEventListener("pointerdown",x),document.addEventListener("focusin",x),()=>{document.removeEventListener("pointerdown",x),document.removeEventListener("focusin",x)}},[c]),A.jsx("header",{ref:h,onKeyDown:x=>{x.key==="Escape"&&c&&(f(!1),o.current.focus())},children:A.jsxs("div",{className:"wrap bar",onClick:x=>{x.target.closest("a")&&f(!1)},children:[A.jsx(kd,{}),A.jsx("button",{className:"menu",ref:o,"aria-controls":"primary-nav","aria-expanded":c,"aria-label":"Toggle navigation",onClick:()=>f(!c),children:c?A.jsx(fv,{}):A.jsx(av,{})})," ",A.jsx("nav",{id:"primary-nav","aria-label":"Main",className:c?"open":"",children:Object.entries(sr).map(([x,v])=>A.jsx(Ce,{to:x,"aria-current":d===x?"page":void 0,className:d===x?"active":"",children:v},x))})," ",A.jsxs(Ce,{className:"btn small",to:"/support",children:["Get support ",A.jsx(Ko,{})]})]})})}function Ma({title:r,lead:c,children:f,back:o}){return A.jsxs("section",{className:"wrap page",children:[o,A.jsx("h1",{children:r}),c&&A.jsx("p",{className:"lead",children:c}),f]})}function Cv({query:r,setQuery:c,options:f,filter:o,setFilter:h,label:d}){return A.jsxs("div",{className:"filters",children:[A.jsxs("label",{children:[A.jsx(iv,{}),A.jsx("input",{type:"search",placeholder:"Search "+d,"aria-label":"Search "+d,value:r,onChange:w=>c(w.target.value)})]}),f.length>2&&A.jsx("select",{"aria-label":"Filter results",value:o,onChange:w=>h(w.target.value),children:f.map(w=>A.jsx("option",{value:w,children:w==="All"?d==="plugins"?"All categories":"All plugins":w},w))})]})}function rd({type:r}){const[c,f]=Ap(),[o,h]=D.useState(c);function d(N,te){h(new URLSearchParams(N)),f(N,te)}D.useEffect(()=>{function N(){h(new URLSearchParams(window.location.hash.split("?")[1]))}return window.addEventListener("popstate",N),()=>window.removeEventListener("popstate",N)},[]);const w=o.get("q")||"";function x(N,te){const K=new URLSearchParams(o);te?K.set(N,te):K.delete(N),d(K,{replace:!0})}const v=N=>x("q",N),m=N=>x("filter",N==="All"?"":N),k=r==="/plugins",L=r==="/changelogs",R=k?hr:ql.filter(N=>L?N.kind==="Changelog":N.kind!=="Changelog"),q=N=>{var te;return k?N.category:((te=N.plugin)==null?void 0:te.name)||"Getting started"},z=["All",...new Set(R.map(q))],Y=z.includes(o.get("filter"))?o.get("filter"):"All",X=R.filter(N=>(Y==="All"||q(N)===Y)&&kv(N,w)),B=k?A.jsxs(A.Fragment,{children:["We build editor tools, Blueprint libraries and gameplay systems for Unreal developers."," ",A.jsxs(Ce,{className:"more",to:"/about",children:["About us ",A.jsx(Zn,{size:15})]})]}):L?"Select a plugin to review changes by version.":"Installation help and full guides for each plugin.";if(!R.length)return A.jsxs(Ma,{title:k?"Unreal Engine 5 plugins":"Changelogs",lead:k?B:"Release notes will appear here when a plugin is published.",children:[k&&A.jsxs("div",{className:"availability",children:[A.jsx(Qp,{size:23}),A.jsx("span",{children:"No plugins are currently listed for sale."})]}),A.jsxs("section",{className:"rows quick",children:[A.jsx("h2",{children:"Documentation"}),A.jsxs(Ce,{to:"/docs/md/Docs---Installation",children:[A.jsx(Ll,{}),A.jsxs("span",{children:["Installation guide",A.jsx("small",{children:"Find, install and enable a plugin in Unreal Engine."})]}),A.jsx(Zn,{})]}),A.jsxs(Ce,{to:"/docs/md/Docs---FAQ",children:[A.jsx(Ll,{}),A.jsxs("span",{children:["Frequently asked questions",A.jsx("small",{children:"Get help with purchases, missing content and engine upgrades."})]}),A.jsx(Zn,{})]})]}),A.jsx("div",{className:"actions",children:A.jsxs(Ce,{className:"btn",to:"/support",children:[A.jsx(Ko,{}),"Contact the studio"]})})]});const Z=L?[["Release history",X]]:[["Getting started",X.filter(N=>!N.plugin)],["Plugin guides",X.filter(N=>N.plugin)]];return A.jsxs(Ma,{title:k?"Unreal Engine 5 plugins":sr[r],lead:B,children:[A.jsx(Cv,{query:w,setQuery:v,filter:Y,setFilter:m,label:sr[r].toLowerCase(),options:z}),!X.length&&A.jsxs("p",{role:"status",children:["No matches."," ",A.jsx("button",{className:"reset",onClick:()=>d({},{replace:!0}),children:"Clear search and filters"})]}),k?A.jsx("div",{className:"catalog",children:X.map(N=>A.jsxs("div",{className:"product",children:[N.thumbnail?A.jsx("img",{src:N.thumbnail,alt:""}):A.jsx("div",{className:"symbol",children:A.jsx(N.Icon,{size:25,strokeWidth:1.7})}),A.jsxs("div",{className:"description",children:[A.jsx("h2",{children:A.jsx(Ce,{to:"/plugins/"+N.id,children:N.name})}),A.jsx("p",{children:N.summary})]}),A.jsxs("small",{children:["UE ",N.engine]}),A.jsxs("div",{className:"links",children:[N.fab?A.jsxs("a",{className:"btn primary",href:N.fab,children:["View on Fab ",A.jsx(Vo,{})]}):A.jsx("span",{className:"soon",children:"Coming soon"}),A.jsxs(Ce,{className:"guide","aria-label":"Docs for "+N.name,to:Nl(N).url,children:[A.jsx(Ll,{size:17}),"Docs"]}),A.jsx(Ce,{className:"details","aria-label":N.name+" details",to:"/plugins/"+N.id,children:A.jsx(Zn,{size:18})})]})]},N.id))}):Z.map(([N,te])=>te.length>0&&A.jsxs("section",{className:"rows",children:[A.jsx("div",{className:"heading",children:A.jsx("h2",{children:N})})," ",te.map(K=>A.jsxs(Ce,{to:L&&K.versions.includes(w.trim())?K.url+"?version="+w.trim():K.url,children:[A.jsx(Ll,{}),A.jsx("span",{children:L?K.plugin.name:K.title}),L&&K.versions.length>0&&A.jsxs("code",{children:["v",K.versions[0]]}),A.jsx(Zn,{})]},K.slug))]},N))]})}function Dv(){var h;const{id:r}=jg(),c=hr.find(d=>d.id===r);if(!c)return A.jsx(Ad,{});const f=Nl(c),o=Nl(c,"Changelog");return A.jsxs(Ma,{title:c.name,lead:c.summary,back:A.jsx(Ce,{to:"/plugins",className:"back",children:"← All plugins"}),children:[A.jsxs("p",{children:[c.category," · UE ",c.engine,(o==null?void 0:o.versions.length)>0&&" · Latest documented release "+o.versions[0]]}),c.fab?A.jsxs("a",{className:"btn primary",href:c.fab,children:["View on Fab ",A.jsx(Vo,{})]}):A.jsx("span",{className:"soon",children:"Coming soon to Fab"}),A.jsx("div",{className:"actions",children:["Docs","Overview","Changelog"].map(d=>Nl(c,d)&&A.jsxs(Ce,{className:d==="Docs"?"btn primary":"btn",to:Nl(c,d).url,children:[d==="Docs"?"Read guide":d,A.jsx(Zn,{})]},d))}),(h=c.screenshots)==null?void 0:h.map(d=>A.jsx("img",{className:"shot",src:d.src,alt:d.alt},d.src)),c.features&&A.jsx("ul",{className:"features",children:c.features.map(d=>A.jsx("li",{children:d},d))}),f.sections.length>0&&A.jsxs("section",{className:"topics",children:[A.jsx("h2",{children:"In this guide"}),f.sections.map(d=>A.jsxs(Ce,{to:f.url+"?section="+encodeURIComponent(d),children:[d,A.jsx(Zn,{size:16})]},d))]}),c.thumbnail&&A.jsx("img",{className:"preview",src:c.thumbnail,alt:c.name+" original plugin artwork"})]})}const ir="ghilliestudio@gmail.com";function Uv(){const[r,c]=D.useState("Copy email");async function f(){try{await navigator.clipboard.writeText(ir),c("Copied")}catch{c("Select the address to copy")}setTimeout(()=>c("Copy email"),2400)}return A.jsxs(Ma,{title:"Support",lead:"For studio inquiries, documentation corrections or bug reports, email Ghillie Studios.",children:[A.jsxs("div",{className:"actions contact",children:[A.jsxs("div",{className:"email",children:[A.jsxs("a",{className:"btn primary",href:"mailto:"+ir,children:[A.jsx(Ko,{}),ir]}),A.jsx("button",{"aria-label":r,title:r,onClick:f,children:r==="Copied"?A.jsx(Vp,{}):A.jsx(Jp,{})})]}),r!=="Copy email"&&A.jsx("span",{role:"status",children:r}),A.jsxs("a",{className:"btn",href:"mailto:"+ir+"?subject=Plugin%20bug%20report&body=Plugin%20and%20version%3A%20%0AEngine%20version%3A%20%0APlatform%3A%20%0ASteps%20to%20reproduce%3A%20%0AExpected%20result%3A%20%0AActual%20result%3A%20",children:["Report a bug ",A.jsx(Vo,{})]})]}),A.jsx("h2",{children:"What to include"}),A.jsx("p",{children:"Include your plugin build, engine version, platform and the steps that led to the issue. Remove private information from logs before sharing them."}),A.jsx("h2",{children:"Installation help"}),A.jsx("p",{children:"Check the installation guide and FAQ for help finding plugins in your library and enabling them in a project."}),A.jsx(Ce,{className:"inline",to:"/docs",children:"Browse documentation →"})]})}function Ad(){return A.jsx(Ma,{title:"Page not found",children:A.jsx(Ce,{to:"/",className:"btn",children:"Back home"})})}function Rv(){const{pathname:r}=zt();return D.useEffect(()=>{var f,o;window.location.hash.includes("?section=")||window.scrollTo(0,0);const c=sr[r]||(r==="/changelogs"?"Changelogs":null)||((f=ql.find(h=>h.url===r))==null?void 0:f.title)||((o=hr.find(h=>r==="/plugins/"+h.id))==null?void 0:o.name)||(r==="/support"?"Support":r.startsWith("/docs/")?"Documentation":"Page not found");document.title=r==="/"?"Ghillie Studios | Unreal Engine Plugins":c+" | Ghillie Studios"},[r]),A.jsxs(A.Fragment,{children:[A.jsx("a",{className:"skip",href:"#main",onClick:c=>{c.preventDefault(),document.querySelector("main").focus()},children:"Skip to content"}),A.jsx(Av,{},r),A.jsx("main",{tabIndex:-1,id:"main",children:A.jsx(D.Suspense,{fallback:A.jsx("p",{className:"wrap",children:"Loading guide…"}),children:A.jsxs(Fg,{children:[A.jsx(Ft,{path:"/",element:A.jsx(rd,{type:"/plugins"})}),["/plugins","/docs","/changelogs"].map(c=>A.jsx(Ft,{path:c,element:A.jsx(rd,{type:c},c)},c)),A.jsx(Ft,{path:"/plugins/:id",element:A.jsx(Dv,{})}),A.jsx(Ft,{path:"/docs/md/:slug",element:A.jsx(id,{},r)}),A.jsx(Ft,{path:"/docs/:slug",element:A.jsx(id,{},r)}),A.jsx(Ft,{path:"/support",element:A.jsx(Uv,{})}),A.jsx(Ft,{path:"/about",element:A.jsxs(Ma,{title:"About Ghillie Studios",lead:"Ghillie Studios is an independent Unreal Engine plugin publisher. We turn the tools we build for our own projects into reusable systems for other developers.",children:[A.jsx("h2",{children:"What we work on"}),A.jsx("p",{children:"We focus on editor tools, Blueprint libraries and gameplay systems. Our starting point is usually a task we keep repeating in Unreal Engine, from placing assets in a level to setting up player interactions."}),A.jsx("h2",{children:"Talk to the studio"}),A.jsx("p",{children:"If you have a question about our work or a suggestion for a tool, tell us about your project and the workflow you want to improve."}),A.jsxs("div",{className:"actions",children:[A.jsxs(Ce,{className:"btn",to:"/docs",children:[A.jsx(Ll,{}),"Documentation"]}),A.jsx(Ce,{className:"inline",to:"/support",children:"Contact us →"})]})]})}),A.jsx(Ft,{path:"*",element:A.jsx(Ad,{})})]})})}),A.jsx("footer",{children:A.jsxs("div",{className:"wrap bar",children:[A.jsx(kd,{}),A.jsxs("small",{children:["© ",new Date().getFullYear()," Ghillie Studios"]}),A.jsx(Ce,{to:"/about",children:"About"}),A.jsx(Ce,{to:"/support",children:"Support"})]})})]})}lg.createRoot(document.getElementById("root")).render(A.jsx(Sp,{children:A.jsx(Rv,{})}));export{Ce as L,Ap as a,ql as g,A as j,D as r,jg as u};
