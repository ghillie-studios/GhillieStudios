const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Reader-Dppj9b_j.js","assets/Reader-BEHUn5zE.css"])))=>i.map(i=>d[i]);
(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))u(h);new MutationObserver(h=>{for(const d of h)if(d.type==="childList")for(const w of d.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&u(w)}).observe(document,{childList:!0,subtree:!0});function f(h){const d={};return h.integrity&&(d.integrity=h.integrity),h.referrerPolicy&&(d.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?d.credentials="include":h.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function u(h){if(h.ep)return;h.ep=!0;const d=f(h);fetch(h.href,d)}})();var Uu={exports:{}},Ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yh;function Jm(){if(Yh)return Ml;Yh=1;var r=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function f(u,h,d){var w=null;if(d!==void 0&&(w=""+d),h.key!==void 0&&(w=""+h.key),"key"in h){d={};for(var T in h)T!=="key"&&(d[T]=h[T])}else d=h;return h=d.ref,{$$typeof:r,type:u,key:w,ref:h!==void 0?h:null,props:d}}return Ml.Fragment=c,Ml.jsx=f,Ml.jsxs=f,Ml}var qh;function Im(){return qh||(qh=1,Uu.exports=Jm()),Uu.exports}var A=Im(),Ou={exports:{}},_l={},Ru={exports:{}},Mu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xh;function Fm(){return Xh||(Xh=1,function(r){function c(R,H){var $=R.length;R.push(H);e:for(;0<$;){var ge=$-1>>>1,g=R[ge];if(0<h(g,H))R[ge]=H,R[$]=g,$=ge;else break e}}function f(R){return R.length===0?null:R[0]}function u(R){if(R.length===0)return null;var H=R[0],$=R.pop();if($!==H){R[0]=$;e:for(var ge=0,g=R.length,j=g>>>1;ge<j;){var Q=2*(ge+1)-1,G=R[Q],J=Q+1,ue=R[J];if(0>h(G,$))J<g&&0>h(ue,G)?(R[ge]=ue,R[J]=$,ge=J):(R[ge]=G,R[Q]=$,ge=Q);else if(J<g&&0>h(ue,$))R[ge]=ue,R[J]=$,ge=J;else break e}}return H}function h(R,H){var $=R.sortIndex-H.sortIndex;return $!==0?$:R.id-H.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;r.unstable_now=function(){return d.now()}}else{var w=Date,T=w.now();r.unstable_now=function(){return w.now()-T}}var v=[],y=[],E=1,L=null,O=3,q=!1,z=!1,Y=!1,X=!1,B=typeof setTimeout=="function"?setTimeout:null,Z=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function te(R){for(var H=f(y);H!==null;){if(H.callback===null)u(y);else if(H.startTime<=R)u(y),H.sortIndex=H.expirationTime,c(v,H);else break;H=f(y)}}function K(R){if(Y=!1,te(R),!z)if(f(v)!==null)z=!0,Re||(Re=!0,Xe());else{var H=f(y);H!==null&&Qe(K,H.startTime-R)}}var Re=!1,ke=-1,De=5,be=-1;function Je(){return X?!0:!(r.unstable_now()-be<De)}function ht(){if(X=!1,Re){var R=r.unstable_now();be=R;var H=!0;try{e:{z=!1,Y&&(Y=!1,Z(ke),ke=-1),q=!0;var $=O;try{t:{for(te(R),L=f(v);L!==null&&!(L.expirationTime>R&&Je());){var ge=L.callback;if(typeof ge=="function"){L.callback=null,O=L.priorityLevel;var g=ge(L.expirationTime<=R);if(R=r.unstable_now(),typeof g=="function"){L.callback=g,te(R),H=!0;break t}L===f(v)&&u(v),te(R)}else u(v);L=f(v)}if(L!==null)H=!0;else{var j=f(y);j!==null&&Qe(K,j.startTime-R),H=!1}}break e}finally{L=null,O=$,q=!1}H=void 0}}finally{H?Xe():Re=!1}}}var Xe;if(typeof N=="function")Xe=function(){N(ht)};else if(typeof MessageChannel<"u"){var En=new MessageChannel,An=En.port2;En.port1.onmessage=ht,Xe=function(){An.postMessage(null)}}else Xe=function(){B(ht,0)};function Qe(R,H){ke=B(function(){R(r.unstable_now())},H)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(R){R.callback=null},r.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):De=0<R?Math.floor(1e3/R):5},r.unstable_getCurrentPriorityLevel=function(){return O},r.unstable_next=function(R){switch(O){case 1:case 2:case 3:var H=3;break;default:H=O}var $=O;O=H;try{return R()}finally{O=$}},r.unstable_requestPaint=function(){X=!0},r.unstable_runWithPriority=function(R,H){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var $=O;O=R;try{return H()}finally{O=$}},r.unstable_scheduleCallback=function(R,H,$){var ge=r.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?ge+$:ge):$=ge,R){case 1:var g=-1;break;case 2:g=250;break;case 5:g=1073741823;break;case 4:g=1e4;break;default:g=5e3}return g=$+g,R={id:E++,callback:H,priorityLevel:R,startTime:$,expirationTime:g,sortIndex:-1},$>ge?(R.sortIndex=$,c(y,R),f(v)===null&&R===f(y)&&(Y?(Z(ke),ke=-1):Y=!0,Qe(K,$-ge))):(R.sortIndex=g,c(v,R),z||q||(z=!0,Re||(Re=!0,Xe()))),R},r.unstable_shouldYield=Je,r.unstable_wrapCallback=function(R){var H=O;return function(){var $=O;O=H;try{return R.apply(this,arguments)}finally{O=$}}}}(Mu)),Mu}var Qh;function $m(){return Qh||(Qh=1,Ru.exports=Fm()),Ru.exports}var _u={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zh;function Pm(){if(Zh)return ne;Zh=1;var r=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),w=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),L=Symbol.iterator;function O(g){return g===null||typeof g!="object"?null:(g=L&&g[L]||g["@@iterator"],typeof g=="function"?g:null)}var q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},z=Object.assign,Y={};function X(g,j,Q){this.props=g,this.context=j,this.refs=Y,this.updater=Q||q}X.prototype.isReactComponent={},X.prototype.setState=function(g,j){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,j,"setState")},X.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function B(){}B.prototype=X.prototype;function Z(g,j,Q){this.props=g,this.context=j,this.refs=Y,this.updater=Q||q}var N=Z.prototype=new B;N.constructor=Z,z(N,X.prototype),N.isPureReactComponent=!0;var te=Array.isArray,K={H:null,A:null,T:null,S:null,V:null},Re=Object.prototype.hasOwnProperty;function ke(g,j,Q,G,J,ue){return Q=ue.ref,{$$typeof:r,type:g,key:j,ref:Q!==void 0?Q:null,props:ue}}function De(g,j){return ke(g.type,j,void 0,void 0,void 0,g.props)}function be(g){return typeof g=="object"&&g!==null&&g.$$typeof===r}function Je(g){var j={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(Q){return j[Q]})}var ht=/\/+/g;function Xe(g,j){return typeof g=="object"&&g!==null&&g.key!=null?Je(""+g.key):j.toString(36)}function En(){}function An(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(En,En):(g.status="pending",g.then(function(j){g.status==="pending"&&(g.status="fulfilled",g.value=j)},function(j){g.status==="pending"&&(g.status="rejected",g.reason=j)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function Qe(g,j,Q,G,J){var ue=typeof g;(ue==="undefined"||ue==="boolean")&&(g=null);var ee=!1;if(g===null)ee=!0;else switch(ue){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(g.$$typeof){case r:case c:ee=!0;break;case E:return ee=g._init,Qe(ee(g._payload),j,Q,G,J)}}if(ee)return J=J(g),ee=G===""?"."+Xe(g,0):G,te(J)?(Q="",ee!=null&&(Q=ee.replace(ht,"$&/")+"/"),Qe(J,j,Q,"",function(Pt){return Pt})):J!=null&&(be(J)&&(J=De(J,Q+(J.key==null||g&&g.key===J.key?"":(""+J.key).replace(ht,"$&/")+"/")+ee)),j.push(J)),1;ee=0;var nt=G===""?".":G+":";if(te(g))for(var we=0;we<g.length;we++)G=g[we],ue=nt+Xe(G,we),ee+=Qe(G,j,Q,ue,J);else if(we=O(g),typeof we=="function")for(g=we.call(g),we=0;!(G=g.next()).done;)G=G.value,ue=nt+Xe(G,we++),ee+=Qe(G,j,Q,ue,J);else if(ue==="object"){if(typeof g.then=="function")return Qe(An(g),j,Q,G,J);throw j=String(g),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return ee}function R(g,j,Q){if(g==null)return g;var G=[],J=0;return Qe(g,G,"","",function(ue){return j.call(Q,ue,J++)}),G}function H(g){if(g._status===-1){var j=g._result;j=j(),j.then(function(Q){(g._status===0||g._status===-1)&&(g._status=1,g._result=Q)},function(Q){(g._status===0||g._status===-1)&&(g._status=2,g._result=Q)}),g._status===-1&&(g._status=0,g._result=j)}if(g._status===1)return g._result.default;throw g._result}var $=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)};function ge(){}return ne.Children={map:R,forEach:function(g,j,Q){R(g,function(){j.apply(this,arguments)},Q)},count:function(g){var j=0;return R(g,function(){j++}),j},toArray:function(g){return R(g,function(j){return j})||[]},only:function(g){if(!be(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},ne.Component=X,ne.Fragment=f,ne.Profiler=h,ne.PureComponent=Z,ne.StrictMode=u,ne.Suspense=v,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=K,ne.__COMPILER_RUNTIME={__proto__:null,c:function(g){return K.H.useMemoCache(g)}},ne.cache=function(g){return function(){return g.apply(null,arguments)}},ne.cloneElement=function(g,j,Q){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var G=z({},g.props),J=g.key,ue=void 0;if(j!=null)for(ee in j.ref!==void 0&&(ue=void 0),j.key!==void 0&&(J=""+j.key),j)!Re.call(j,ee)||ee==="key"||ee==="__self"||ee==="__source"||ee==="ref"&&j.ref===void 0||(G[ee]=j[ee]);var ee=arguments.length-2;if(ee===1)G.children=Q;else if(1<ee){for(var nt=Array(ee),we=0;we<ee;we++)nt[we]=arguments[we+2];G.children=nt}return ke(g.type,J,void 0,void 0,ue,G)},ne.createContext=function(g){return g={$$typeof:w,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:d,_context:g},g},ne.createElement=function(g,j,Q){var G,J={},ue=null;if(j!=null)for(G in j.key!==void 0&&(ue=""+j.key),j)Re.call(j,G)&&G!=="key"&&G!=="__self"&&G!=="__source"&&(J[G]=j[G]);var ee=arguments.length-2;if(ee===1)J.children=Q;else if(1<ee){for(var nt=Array(ee),we=0;we<ee;we++)nt[we]=arguments[we+2];J.children=nt}if(g&&g.defaultProps)for(G in ee=g.defaultProps,ee)J[G]===void 0&&(J[G]=ee[G]);return ke(g,ue,void 0,void 0,null,J)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(g){return{$$typeof:T,render:g}},ne.isValidElement=be,ne.lazy=function(g){return{$$typeof:E,_payload:{_status:-1,_result:g},_init:H}},ne.memo=function(g,j){return{$$typeof:y,type:g,compare:j===void 0?null:j}},ne.startTransition=function(g){var j=K.T,Q={};K.T=Q;try{var G=g(),J=K.S;J!==null&&J(Q,G),typeof G=="object"&&G!==null&&typeof G.then=="function"&&G.then(ge,$)}catch(ue){$(ue)}finally{K.T=j}},ne.unstable_useCacheRefresh=function(){return K.H.useCacheRefresh()},ne.use=function(g){return K.H.use(g)},ne.useActionState=function(g,j,Q){return K.H.useActionState(g,j,Q)},ne.useCallback=function(g,j){return K.H.useCallback(g,j)},ne.useContext=function(g){return K.H.useContext(g)},ne.useDebugValue=function(){},ne.useDeferredValue=function(g,j){return K.H.useDeferredValue(g,j)},ne.useEffect=function(g,j,Q){var G=K.H;if(typeof Q=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return G.useEffect(g,j)},ne.useId=function(){return K.H.useId()},ne.useImperativeHandle=function(g,j,Q){return K.H.useImperativeHandle(g,j,Q)},ne.useInsertionEffect=function(g,j){return K.H.useInsertionEffect(g,j)},ne.useLayoutEffect=function(g,j){return K.H.useLayoutEffect(g,j)},ne.useMemo=function(g,j){return K.H.useMemo(g,j)},ne.useOptimistic=function(g,j){return K.H.useOptimistic(g,j)},ne.useReducer=function(g,j,Q){return K.H.useReducer(g,j,Q)},ne.useRef=function(g){return K.H.useRef(g)},ne.useState=function(g){return K.H.useState(g)},ne.useSyncExternalStore=function(g,j,Q){return K.H.useSyncExternalStore(g,j,Q)},ne.useTransition=function(){return K.H.useTransition()},ne.version="19.1.0",ne}var Vh;function Hu(){return Vh||(Vh=1,_u.exports=Pm()),_u.exports}var zu={exports:{}},Ke={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kh;function eg(){if(Kh)return Ke;Kh=1;var r=Hu();function c(v){var y="https://react.dev/errors/"+v;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var E=2;E<arguments.length;E++)y+="&args[]="+encodeURIComponent(arguments[E])}return"Minified React error #"+v+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var u={d:{f,r:function(){throw Error(c(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},h=Symbol.for("react.portal");function d(v,y,E){var L=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:L==null?null:""+L,children:v,containerInfo:y,implementation:E}}var w=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function T(v,y){if(v==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return Ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,Ke.createPortal=function(v,y){var E=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(c(299));return d(v,y,null,E)},Ke.flushSync=function(v){var y=w.T,E=u.p;try{if(w.T=null,u.p=2,v)return v()}finally{w.T=y,u.p=E,u.d.f()}},Ke.preconnect=function(v,y){typeof v=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,u.d.C(v,y))},Ke.prefetchDNS=function(v){typeof v=="string"&&u.d.D(v)},Ke.preinit=function(v,y){if(typeof v=="string"&&y&&typeof y.as=="string"){var E=y.as,L=T(E,y.crossOrigin),O=typeof y.integrity=="string"?y.integrity:void 0,q=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;E==="style"?u.d.S(v,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:L,integrity:O,fetchPriority:q}):E==="script"&&u.d.X(v,{crossOrigin:L,integrity:O,fetchPriority:q,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},Ke.preinitModule=function(v,y){if(typeof v=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var E=T(y.as,y.crossOrigin);u.d.M(v,{crossOrigin:E,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&u.d.M(v)},Ke.preload=function(v,y){if(typeof v=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var E=y.as,L=T(E,y.crossOrigin);u.d.L(v,E,{crossOrigin:L,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},Ke.preloadModule=function(v,y){if(typeof v=="string")if(y){var E=T(y.as,y.crossOrigin);u.d.m(v,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:E,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else u.d.m(v)},Ke.requestFormReset=function(v){u.d.r(v)},Ke.unstable_batchedUpdates=function(v,y){return v(y)},Ke.useFormState=function(v,y,E){return w.H.useFormState(v,y,E)},Ke.useFormStatus=function(){return w.H.useHostTransitionStatus()},Ke.version="19.1.0",Ke}var Wh;function tg(){if(Wh)return zu.exports;Wh=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(c){console.error(c)}}return r(),zu.exports=eg(),zu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jh;function ng(){if(Jh)return _l;Jh=1;var r=$m(),c=Hu(),f=tg();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function d(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function w(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function T(e){if(d(e)!==e)throw Error(u(188))}function v(e){var t=e.alternate;if(!t){if(t=d(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return T(l),e;if(i===a)return T(l),t;i=i.sibling}throw Error(u(188))}if(n.return!==a.return)n=l,a=i;else{for(var o=!1,s=l.child;s;){if(s===n){o=!0,n=l,a=i;break}if(s===a){o=!0,a=l,n=i;break}s=s.sibling}if(!o){for(s=i.child;s;){if(s===n){o=!0,n=i,a=l;break}if(s===a){o=!0,a=i,n=l;break}s=s.sibling}if(!o)throw Error(u(189))}}if(n.alternate!==a)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function y(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=y(e),t!==null)return t;e=e.sibling}return null}var E=Object.assign,L=Symbol.for("react.element"),O=Symbol.for("react.transitional.element"),q=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),Y=Symbol.for("react.strict_mode"),X=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),Z=Symbol.for("react.consumer"),N=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),Re=Symbol.for("react.suspense_list"),ke=Symbol.for("react.memo"),De=Symbol.for("react.lazy"),be=Symbol.for("react.activity"),Je=Symbol.for("react.memo_cache_sentinel"),ht=Symbol.iterator;function Xe(e){return e===null||typeof e!="object"?null:(e=ht&&e[ht]||e["@@iterator"],typeof e=="function"?e:null)}var En=Symbol.for("react.client.reference");function An(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===En?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case z:return"Fragment";case X:return"Profiler";case Y:return"StrictMode";case K:return"Suspense";case Re:return"SuspenseList";case be:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case q:return"Portal";case N:return(e.displayName||"Context")+".Provider";case Z:return(e._context.displayName||"Context")+".Consumer";case te:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ke:return t=e.displayName||null,t!==null?t:An(e.type)||"Memo";case De:t=e._payload,e=e._init;try{return An(e(t))}catch{}}return null}var Qe=Array.isArray,R=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$={pending:!1,data:null,method:null,action:null},ge=[],g=-1;function j(e){return{current:e}}function Q(e){0>g||(e.current=ge[g],ge[g]=null,g--)}function G(e,t){g++,ge[g]=e.current,e.current=t}var J=j(null),ue=j(null),ee=j(null),nt=j(null);function we(e,t){switch(G(ee,t),G(ue,e),G(J,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?mh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=mh(t),e=gh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Q(J),G(J,e)}function Pt(){Q(J),Q(ue),Q(ee)}function dr(e){e.memoizedState!==null&&G(nt,e);var t=J.current,n=gh(t,e.type);t!==n&&(G(ue,e),G(J,n))}function Xl(e){ue.current===e&&(Q(J),Q(ue)),nt.current===e&&(Q(nt),Cl._currentValue=$)}var yr=Object.prototype.hasOwnProperty,mr=r.unstable_scheduleCallback,gr=r.unstable_cancelCallback,Cd=r.unstable_shouldYield,Dd=r.unstable_requestPaint,At=r.unstable_now,Ud=r.unstable_getCurrentPriorityLevel,Wu=r.unstable_ImmediatePriority,Ju=r.unstable_UserBlockingPriority,Ql=r.unstable_NormalPriority,Od=r.unstable_LowPriority,Iu=r.unstable_IdlePriority,Rd=r.log,Md=r.unstable_setDisableYieldValue,ja=null,at=null;function en(e){if(typeof Rd=="function"&&Md(e),at&&typeof at.setStrictMode=="function")try{at.setStrictMode(ja,e)}catch{}}var lt=Math.clz32?Math.clz32:jd,_d=Math.log,zd=Math.LN2;function jd(e){return e>>>=0,e===0?32:31-(_d(e)/zd|0)|0}var Zl=256,Vl=4194304;function Cn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Kl(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=a&134217727;return s!==0?(a=s&~i,a!==0?l=Cn(a):(o&=s,o!==0?l=Cn(o):n||(n=s&~e,n!==0&&(l=Cn(n))))):(s=a&~i,s!==0?l=Cn(s):o!==0?l=Cn(o):n||(n=a&~e,n!==0&&(l=Cn(n)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:l}function La(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ld(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fu(){var e=Zl;return Zl<<=1,(Zl&4194048)===0&&(Zl=256),e}function $u(){var e=Vl;return Vl<<=1,(Vl&62914560)===0&&(Vl=4194304),e}function pr(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Na(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Nd(e,t,n,a,l,i){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,m=e.expirationTimes,x=e.hiddenUpdates;for(n=o&~n;0<n;){var U=31-lt(n),_=1<<U;s[U]=0,m[U]=-1;var k=x[U];if(k!==null)for(x[U]=null,U=0;U<k.length;U++){var C=k[U];C!==null&&(C.lane&=-536870913)}n&=~_}a!==0&&Pu(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(o&~t))}function Pu(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-lt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&4194090}function es(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-lt(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function vr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function br(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ts(){var e=H.p;return e!==0?e:(e=window.event,e===void 0?32:jh(e.type))}function Bd(e,t){var n=H.p;try{return H.p=e,t()}finally{H.p=n}}var tn=Math.random().toString(36).slice(2),Ze="__reactFiber$"+tn,Fe="__reactProps$"+tn,Kn="__reactContainer$"+tn,wr="__reactEvents$"+tn,Gd="__reactListeners$"+tn,Hd="__reactHandles$"+tn,ns="__reactResources$"+tn,Ba="__reactMarker$"+tn;function Sr(e){delete e[Ze],delete e[Fe],delete e[wr],delete e[Gd],delete e[Hd]}function Wn(e){var t=e[Ze];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Kn]||n[Ze]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=wh(e);e!==null;){if(n=e[Ze])return n;e=wh(e)}return t}e=n,n=e.parentNode}return null}function Jn(e){if(e=e[Ze]||e[Kn]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Ga(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function In(e){var t=e[ns];return t||(t=e[ns]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Le(e){e[Ba]=!0}var as=new Set,ls={};function Dn(e,t){Fn(e,t),Fn(e+"Capture",t)}function Fn(e,t){for(ls[e]=t,e=0;e<t.length;e++)as.add(t[e])}var Yd=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),is={},rs={};function qd(e){return yr.call(rs,e)?!0:yr.call(is,e)?!1:Yd.test(e)?rs[e]=!0:(is[e]=!0,!1)}function Wl(e,t,n){if(qd(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Jl(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function jt(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}var Tr,os;function $n(e){if(Tr===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Tr=t&&t[1]||"",os=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tr+e+os}var xr=!1;function kr(e,t){if(!e||xr)return"";xr=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(C){var k=C}Reflect.construct(e,[],_)}else{try{_.call()}catch(C){k=C}e.call(_.prototype)}}else{try{throw Error()}catch(C){k=C}(_=e())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(C){if(C&&k&&typeof C.stack=="string")return[C.stack,k.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),o=i[0],s=i[1];if(o&&s){var m=o.split(`
`),x=s.split(`
`);for(l=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;l<x.length&&!x[l].includes("DetermineComponentFrameRoot");)l++;if(a===m.length||l===x.length)for(a=m.length-1,l=x.length-1;1<=a&&0<=l&&m[a]!==x[l];)l--;for(;1<=a&&0<=l;a--,l--)if(m[a]!==x[l]){if(a!==1||l!==1)do if(a--,l--,0>l||m[a]!==x[l]){var U=`
`+m[a].replace(" at new "," at ");return e.displayName&&U.includes("<anonymous>")&&(U=U.replace("<anonymous>",e.displayName)),U}while(1<=a&&0<=l);break}}}finally{xr=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?$n(n):""}function Xd(e){switch(e.tag){case 26:case 27:case 5:return $n(e.type);case 16:return $n("Lazy");case 13:return $n("Suspense");case 19:return $n("SuspenseList");case 0:case 15:return kr(e.type,!1);case 11:return kr(e.type.render,!1);case 1:return kr(e.type,!0);case 31:return $n("Activity");default:return""}}function us(e){try{var t="";do t+=Xd(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function dt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ss(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qd(e){var t=ss(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),a=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){a=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(o){a=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Il(e){e._valueTracker||(e._valueTracker=Qd(e))}function cs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=ss(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Fl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Zd=/[\n"\\]/g;function yt(e){return e.replace(Zd,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Er(e,t,n,a,l,i,o,s){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+dt(t)):e.value!==""+dt(t)&&(e.value=""+dt(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?Ar(e,o,dt(t)):n!=null?Ar(e,o,dt(n)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+dt(s):e.removeAttribute("name")}function fs(e,t,n,a,l,i,o,s){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null))return;n=n!=null?""+dt(n):"",t=t!=null?""+dt(t):n,s||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=s?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o)}function Ar(e,t,n){t==="number"&&Fl(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Pn(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+dt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function hs(e,t,n){if(t!=null&&(t=""+dt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+dt(n):""}function ds(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(u(92));if(Qe(a)){if(1<a.length)throw Error(u(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=dt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a)}function ea(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Vd=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ys(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Vd.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function ms(e,t,n){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&ys(e,l,a)}else for(var i in t)t.hasOwnProperty(i)&&ys(e,i,t[i])}function Cr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kd=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Wd=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $l(e){return Wd.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Dr=null;function Ur(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ta=null,na=null;function gs(e){var t=Jn(e);if(t&&(e=t.stateNode)){var n=e[Fe]||null;e:switch(e=t.stateNode,t.type){case"input":if(Er(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+yt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[Fe]||null;if(!l)throw Error(u(90));Er(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&cs(a)}break e;case"textarea":hs(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Pn(e,!!n.multiple,t,!1)}}}var Or=!1;function ps(e,t,n){if(Or)return e(t,n);Or=!0;try{var a=e(t);return a}finally{if(Or=!1,(ta!==null||na!==null)&&(Ni(),ta&&(t=ta,e=na,na=ta=null,gs(t),e)))for(t=0;t<e.length;t++)gs(e[t])}}function Ha(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Fe]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var Lt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Rr=!1;if(Lt)try{var Ya={};Object.defineProperty(Ya,"passive",{get:function(){Rr=!0}}),window.addEventListener("test",Ya,Ya),window.removeEventListener("test",Ya,Ya)}catch{Rr=!1}var nn=null,Mr=null,Pl=null;function vs(){if(Pl)return Pl;var e,t=Mr,n=t.length,a,l="value"in nn?nn.value:nn.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(a=1;a<=o&&t[n-a]===l[i-a];a++);return Pl=l.slice(e,1<a?1-a:void 0)}function ei(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ti(){return!0}function bs(){return!1}function $e(e){function t(n,a,l,i,o){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ti:bs,this.isPropagationStopped=bs,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ti)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ti)},persist:function(){},isPersistent:ti}),t}var Un={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ni=$e(Un),qa=E({},Un,{view:0,detail:0}),Jd=$e(qa),_r,zr,Xa,ai=E({},qa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Xa&&(Xa&&e.type==="mousemove"?(_r=e.screenX-Xa.screenX,zr=e.screenY-Xa.screenY):zr=_r=0,Xa=e),_r)},movementY:function(e){return"movementY"in e?e.movementY:zr}}),ws=$e(ai),Id=E({},ai,{dataTransfer:0}),Fd=$e(Id),$d=E({},qa,{relatedTarget:0}),jr=$e($d),Pd=E({},Un,{animationName:0,elapsedTime:0,pseudoElement:0}),ey=$e(Pd),ty=E({},Un,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ny=$e(ty),ay=E({},Un,{data:0}),Ss=$e(ay),ly={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},iy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ry={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oy(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ry[e])?!!t[e]:!1}function Lr(){return oy}var uy=E({},qa,{key:function(e){if(e.key){var t=ly[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ei(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?iy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lr,charCode:function(e){return e.type==="keypress"?ei(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ei(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sy=$e(uy),cy=E({},ai,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ts=$e(cy),fy=E({},qa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lr}),hy=$e(fy),dy=E({},Un,{propertyName:0,elapsedTime:0,pseudoElement:0}),yy=$e(dy),my=E({},ai,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gy=$e(my),py=E({},Un,{newState:0,oldState:0}),vy=$e(py),by=[9,13,27,32],Nr=Lt&&"CompositionEvent"in window,Qa=null;Lt&&"documentMode"in document&&(Qa=document.documentMode);var wy=Lt&&"TextEvent"in window&&!Qa,xs=Lt&&(!Nr||Qa&&8<Qa&&11>=Qa),ks=" ",Es=!1;function As(e,t){switch(e){case"keyup":return by.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var aa=!1;function Sy(e,t){switch(e){case"compositionend":return Cs(t);case"keypress":return t.which!==32?null:(Es=!0,ks);case"textInput":return e=t.data,e===ks&&Es?null:e;default:return null}}function Ty(e,t){if(aa)return e==="compositionend"||!Nr&&As(e,t)?(e=vs(),Pl=Mr=nn=null,aa=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return xs&&t.locale!=="ko"?null:t.data;default:return null}}var xy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ds(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!xy[e.type]:t==="textarea"}function Us(e,t,n,a){ta?na?na.push(a):na=[a]:ta=a,t=Xi(t,"onChange"),0<t.length&&(n=new ni("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Za=null,Va=null;function ky(e){ch(e,0)}function li(e){var t=Ga(e);if(cs(t))return e}function Os(e,t){if(e==="change")return t}var Rs=!1;if(Lt){var Br;if(Lt){var Gr="oninput"in document;if(!Gr){var Ms=document.createElement("div");Ms.setAttribute("oninput","return;"),Gr=typeof Ms.oninput=="function"}Br=Gr}else Br=!1;Rs=Br&&(!document.documentMode||9<document.documentMode)}function _s(){Za&&(Za.detachEvent("onpropertychange",zs),Va=Za=null)}function zs(e){if(e.propertyName==="value"&&li(Va)){var t=[];Us(t,Va,e,Ur(e)),ps(ky,t)}}function Ey(e,t,n){e==="focusin"?(_s(),Za=t,Va=n,Za.attachEvent("onpropertychange",zs)):e==="focusout"&&_s()}function Ay(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return li(Va)}function Cy(e,t){if(e==="click")return li(t)}function Dy(e,t){if(e==="input"||e==="change")return li(t)}function Uy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var it=typeof Object.is=="function"?Object.is:Uy;function Ka(e,t){if(it(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!yr.call(t,l)||!it(e[l],t[l]))return!1}return!0}function js(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ls(e,t){var n=js(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=js(n)}}function Ns(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ns(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Bs(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Fl(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Fl(e.document)}return t}function Hr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Oy=Lt&&"documentMode"in document&&11>=document.documentMode,la=null,Yr=null,Wa=null,qr=!1;function Gs(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;qr||la==null||la!==Fl(a)||(a=la,"selectionStart"in a&&Hr(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Wa&&Ka(Wa,a)||(Wa=a,a=Xi(Yr,"onSelect"),0<a.length&&(t=new ni("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=la)))}function On(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ia={animationend:On("Animation","AnimationEnd"),animationiteration:On("Animation","AnimationIteration"),animationstart:On("Animation","AnimationStart"),transitionrun:On("Transition","TransitionRun"),transitionstart:On("Transition","TransitionStart"),transitioncancel:On("Transition","TransitionCancel"),transitionend:On("Transition","TransitionEnd")},Xr={},Hs={};Lt&&(Hs=document.createElement("div").style,"AnimationEvent"in window||(delete ia.animationend.animation,delete ia.animationiteration.animation,delete ia.animationstart.animation),"TransitionEvent"in window||delete ia.transitionend.transition);function Rn(e){if(Xr[e])return Xr[e];if(!ia[e])return e;var t=ia[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Hs)return Xr[e]=t[n];return e}var Ys=Rn("animationend"),qs=Rn("animationiteration"),Xs=Rn("animationstart"),Ry=Rn("transitionrun"),My=Rn("transitionstart"),_y=Rn("transitioncancel"),Qs=Rn("transitionend"),Zs=new Map,Qr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qr.push("scrollEnd");function xt(e,t){Zs.set(e,t),Dn(t,[e])}var Vs=new WeakMap;function mt(e,t){if(typeof e=="object"&&e!==null){var n=Vs.get(e);return n!==void 0?n:(t={value:e,source:t,stack:us(t)},Vs.set(e,t),t)}return{value:e,source:t,stack:us(t)}}var gt=[],ra=0,Zr=0;function ii(){for(var e=ra,t=Zr=ra=0;t<e;){var n=gt[t];gt[t++]=null;var a=gt[t];gt[t++]=null;var l=gt[t];gt[t++]=null;var i=gt[t];if(gt[t++]=null,a!==null&&l!==null){var o=a.pending;o===null?l.next=l:(l.next=o.next,o.next=l),a.pending=l}i!==0&&Ks(n,l,i)}}function ri(e,t,n,a){gt[ra++]=e,gt[ra++]=t,gt[ra++]=n,gt[ra++]=a,Zr|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Vr(e,t,n,a){return ri(e,t,n,a),oi(e)}function oa(e,t){return ri(e,null,null,t),oi(e)}function Ks(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-lt(n),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),i):null}function oi(e){if(50<bl)throw bl=0,Po=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ua={};function zy(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rt(e,t,n,a){return new zy(e,t,n,a)}function Kr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Nt(e,t){var n=e.alternate;return n===null?(n=rt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ws(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ui(e,t,n,a,l,i){var o=0;if(a=e,typeof e=="function")Kr(e)&&(o=1);else if(typeof e=="string")o=Lm(e,n,J.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case be:return e=rt(31,n,t,l),e.elementType=be,e.lanes=i,e;case z:return Mn(n.children,l,i,t);case Y:o=8,l|=24;break;case X:return e=rt(12,n,t,l|2),e.elementType=X,e.lanes=i,e;case K:return e=rt(13,n,t,l),e.elementType=K,e.lanes=i,e;case Re:return e=rt(19,n,t,l),e.elementType=Re,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case B:case N:o=10;break e;case Z:o=9;break e;case te:o=11;break e;case ke:o=14;break e;case De:o=16,a=null;break e}o=29,n=Error(u(130,e===null?"null":typeof e,"")),a=null}return t=rt(o,n,t,l),t.elementType=e,t.type=a,t.lanes=i,t}function Mn(e,t,n,a){return e=rt(7,e,a,t),e.lanes=n,e}function Wr(e,t,n){return e=rt(6,e,null,t),e.lanes=n,e}function Jr(e,t,n){return t=rt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var sa=[],ca=0,si=null,ci=0,pt=[],vt=0,_n=null,Bt=1,Gt="";function zn(e,t){sa[ca++]=ci,sa[ca++]=si,si=e,ci=t}function Js(e,t,n){pt[vt++]=Bt,pt[vt++]=Gt,pt[vt++]=_n,_n=e;var a=Bt;e=Gt;var l=32-lt(a)-1;a&=~(1<<l),n+=1;var i=32-lt(t)+l;if(30<i){var o=l-l%5;i=(a&(1<<o)-1).toString(32),a>>=o,l-=o,Bt=1<<32-lt(t)+l|n<<l|a,Gt=i+e}else Bt=1<<i|n<<l|a,Gt=e}function Ir(e){e.return!==null&&(zn(e,1),Js(e,1,0))}function Fr(e){for(;e===si;)si=sa[--ca],sa[ca]=null,ci=sa[--ca],sa[ca]=null;for(;e===_n;)_n=pt[--vt],pt[vt]=null,Gt=pt[--vt],pt[vt]=null,Bt=pt[--vt],pt[vt]=null}var Ie=null,Ee=null,ce=!1,jn=null,Ct=!1,$r=Error(u(519));function Ln(e){var t=Error(u(418,""));throw Fa(mt(t,e)),$r}function Is(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Ze]=e,t[Fe]=a,n){case"dialog":re("cancel",t),re("close",t);break;case"iframe":case"object":case"embed":re("load",t);break;case"video":case"audio":for(n=0;n<Sl.length;n++)re(Sl[n],t);break;case"source":re("error",t);break;case"img":case"image":case"link":re("error",t),re("load",t);break;case"details":re("toggle",t);break;case"input":re("invalid",t),fs(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0),Il(t);break;case"select":re("invalid",t);break;case"textarea":re("invalid",t),ds(t,a.value,a.defaultValue,a.children),Il(t)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||yh(t.textContent,n)?(a.popover!=null&&(re("beforetoggle",t),re("toggle",t)),a.onScroll!=null&&re("scroll",t),a.onScrollEnd!=null&&re("scrollend",t),a.onClick!=null&&(t.onclick=Qi),t=!0):t=!1,t||Ln(e)}function Fs(e){for(Ie=e.return;Ie;)switch(Ie.tag){case 5:case 13:Ct=!1;return;case 27:case 3:Ct=!0;return;default:Ie=Ie.return}}function Ja(e){if(e!==Ie)return!1;if(!ce)return Fs(e),ce=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||mu(e.type,e.memoizedProps)),n=!n),n&&Ee&&Ln(e),Fs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){Ee=Et(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}Ee=null}}else t===27?(t=Ee,bn(e.type)?(e=bu,bu=null,Ee=e):Ee=t):Ee=Ie?Et(e.stateNode.nextSibling):null;return!0}function Ia(){Ee=Ie=null,ce=!1}function $s(){var e=jn;return e!==null&&(tt===null?tt=e:tt.push.apply(tt,e),jn=null),e}function Fa(e){jn===null?jn=[e]:jn.push(e)}var Pr=j(null),Nn=null,Ht=null;function an(e,t,n){G(Pr,t._currentValue),t._currentValue=n}function Yt(e){e._currentValue=Pr.current,Q(Pr)}function eo(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function to(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var o=l.child;i=i.firstContext;e:for(;i!==null;){var s=i;i=l;for(var m=0;m<t.length;m++)if(s.context===t[m]){i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),eo(i.return,n,e),a||(o=null);break e}i=s.next}}else if(l.tag===18){if(o=l.return,o===null)throw Error(u(341));o.lanes|=n,i=o.alternate,i!==null&&(i.lanes|=n),eo(o,n,e),o=null}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===e){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}}function $a(e,t,n,a){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var o=l.alternate;if(o===null)throw Error(u(387));if(o=o.memoizedProps,o!==null){var s=l.type;it(l.pendingProps.value,o.value)||(e!==null?e.push(s):e=[s])}}else if(l===nt.current){if(o=l.alternate,o===null)throw Error(u(387));o.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Cl):e=[Cl])}l=l.return}e!==null&&to(t,e,n,a),t.flags|=262144}function fi(e){for(e=e.firstContext;e!==null;){if(!it(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Bn(e){Nn=e,Ht=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ve(e){return Ps(Nn,e)}function hi(e,t){return Nn===null&&Bn(e),Ps(e,t)}function Ps(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ht===null){if(e===null)throw Error(u(308));Ht=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ht=Ht.next=t;return n}var jy=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Ly=r.unstable_scheduleCallback,Ny=r.unstable_NormalPriority,ze={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function no(){return{controller:new jy,data:new Map,refCount:0}}function Pa(e){e.refCount--,e.refCount===0&&Ly(Ny,function(){e.controller.abort()})}var el=null,ao=0,fa=0,ha=null;function By(e,t){if(el===null){var n=el=[];ao=0,fa=ru(),ha={status:"pending",value:void 0,then:function(a){n.push(a)}}}return ao++,t.then(ec,ec),t}function ec(){if(--ao===0&&el!==null){ha!==null&&(ha.status="fulfilled");var e=el;el=null,fa=0,ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Gy(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var tc=R.S;R.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&By(e,t),tc!==null&&tc(e,t)};var Gn=j(null);function lo(){var e=Gn.current;return e!==null?e:ve.pooledCache}function di(e,t){t===null?G(Gn,Gn.current):G(Gn,t.pool)}function nc(){var e=lo();return e===null?null:{parent:ze._currentValue,pool:e}}var tl=Error(u(460)),ac=Error(u(474)),yi=Error(u(542)),io={then:function(){}};function lc(e){return e=e.status,e==="fulfilled"||e==="rejected"}function mi(){}function ic(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(mi,mi),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,oc(e),e;default:if(typeof t.status=="string")t.then(mi,mi);else{if(e=ve,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,oc(e),e}throw nl=t,tl}}var nl=null;function rc(){if(nl===null)throw Error(u(459));var e=nl;return nl=null,e}function oc(e){if(e===tl||e===yi)throw Error(u(483))}var ln=!1;function ro(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function oo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function rn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function on(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(fe&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=oi(e),Ks(e,null,n),t}return ri(e,a,t,n),oi(e)}function al(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,es(e,n)}}function uo(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var so=!1;function ll(){if(so){var e=ha;if(e!==null)throw e}}function il(e,t,n,a){so=!1;var l=e.updateQueue;ln=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var m=s,x=m.next;m.next=null,o===null?i=x:o.next=x,o=m;var U=e.alternate;U!==null&&(U=U.updateQueue,s=U.lastBaseUpdate,s!==o&&(s===null?U.firstBaseUpdate=x:s.next=x,U.lastBaseUpdate=m))}if(i!==null){var _=l.baseState;o=0,U=x=m=null,s=i;do{var k=s.lane&-536870913,C=k!==s.lane;if(C?(oe&k)===k:(a&k)===k){k!==0&&k===fa&&(so=!0),U!==null&&(U=U.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var P=e,I=s;k=t;var me=n;switch(I.tag){case 1:if(P=I.payload,typeof P=="function"){_=P.call(me,_,k);break e}_=P;break e;case 3:P.flags=P.flags&-65537|128;case 0:if(P=I.payload,k=typeof P=="function"?P.call(me,_,k):P,k==null)break e;_=E({},_,k);break e;case 2:ln=!0}}k=s.callback,k!==null&&(e.flags|=64,C&&(e.flags|=8192),C=l.callbacks,C===null?l.callbacks=[k]:C.push(k))}else C={lane:k,tag:s.tag,payload:s.payload,callback:s.callback,next:null},U===null?(x=U=C,m=_):U=U.next=C,o|=k;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;C=s,s=C.next,C.next=null,l.lastBaseUpdate=C,l.shared.pending=null}}while(!0);U===null&&(m=_),l.baseState=m,l.firstBaseUpdate=x,l.lastBaseUpdate=U,i===null&&(l.shared.lanes=0),mn|=o,e.lanes=o,e.memoizedState=_}}function uc(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function sc(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)uc(n[e],t)}var da=j(null),gi=j(0);function cc(e,t){e=Wt,G(gi,e),G(da,t),Wt=e|t.baseLanes}function co(){G(gi,Wt),G(da,da.current)}function fo(){Wt=gi.current,Q(da),Q(gi)}var un=0,ae=null,de=null,Me=null,pi=!1,ya=!1,Hn=!1,vi=0,rl=0,ma=null,Hy=0;function Ue(){throw Error(u(321))}function ho(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!it(e[n],t[n]))return!1;return!0}function yo(e,t,n,a,l,i){return un=i,ae=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,R.H=e===null||e.memoizedState===null?Kc:Wc,Hn=!1,i=n(a,l),Hn=!1,ya&&(i=hc(t,n,a,l)),fc(e),i}function fc(e){R.H=ki;var t=de!==null&&de.next!==null;if(un=0,Me=de=ae=null,pi=!1,rl=0,ma=null,t)throw Error(u(300));e===null||Ne||(e=e.dependencies,e!==null&&fi(e)&&(Ne=!0))}function hc(e,t,n,a){ae=e;var l=0;do{if(ya&&(ma=null),rl=0,ya=!1,25<=l)throw Error(u(301));if(l+=1,Me=de=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}R.H=Ky,i=t(n,a)}while(ya);return i}function Yy(){var e=R.H,t=e.useState()[0];return t=typeof t.then=="function"?ol(t):t,e=e.useState()[0],(de!==null?de.memoizedState:null)!==e&&(ae.flags|=1024),t}function mo(){var e=vi!==0;return vi=0,e}function go(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function po(e){if(pi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}pi=!1}un=0,Me=de=ae=null,ya=!1,rl=vi=0,ma=null}function Pe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Me===null?ae.memoizedState=Me=e:Me=Me.next=e,Me}function _e(){if(de===null){var e=ae.alternate;e=e!==null?e.memoizedState:null}else e=de.next;var t=Me===null?ae.memoizedState:Me.next;if(t!==null)Me=t,de=e;else{if(e===null)throw ae.alternate===null?Error(u(467)):Error(u(310));de=e,e={memoizedState:de.memoizedState,baseState:de.baseState,baseQueue:de.baseQueue,queue:de.queue,next:null},Me===null?ae.memoizedState=Me=e:Me=Me.next=e}return Me}function vo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ol(e){var t=rl;return rl+=1,ma===null&&(ma=[]),e=ic(ma,e,t),t=ae,(Me===null?t.memoizedState:Me.next)===null&&(t=t.alternate,R.H=t===null||t.memoizedState===null?Kc:Wc),e}function bi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ol(e);if(e.$$typeof===N)return Ve(e)}throw Error(u(438,String(e)))}function bo(e){var t=null,n=ae.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ae.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=vo(),ae.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Je;return t.index++,n}function qt(e,t){return typeof t=="function"?t(e):t}function wi(e){var t=_e();return wo(t,de,e)}function wo(e,t,n){var a=e.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=n;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}t.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var s=o=null,m=null,x=t,U=!1;do{var _=x.lane&-536870913;if(_!==x.lane?(oe&_)===_:(un&_)===_){var k=x.revertLane;if(k===0)m!==null&&(m=m.next={lane:0,revertLane:0,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null}),_===fa&&(U=!0);else if((un&k)===k){x=x.next,k===fa&&(U=!0);continue}else _={lane:0,revertLane:x.revertLane,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null},m===null?(s=m=_,o=i):m=m.next=_,ae.lanes|=k,mn|=k;_=x.action,Hn&&n(i,_),i=x.hasEagerState?x.eagerState:n(i,_)}else k={lane:_,revertLane:x.revertLane,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null},m===null?(s=m=k,o=i):m=m.next=k,ae.lanes|=_,mn|=_;x=x.next}while(x!==null&&x!==t);if(m===null?o=i:m.next=s,!it(i,e.memoizedState)&&(Ne=!0,U&&(n=ha,n!==null)))throw n;e.memoizedState=i,e.baseState=o,e.baseQueue=m,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function So(e){var t=_e(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);it(i,t.memoizedState)||(Ne=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function dc(e,t,n){var a=ae,l=_e(),i=ce;if(i){if(n===void 0)throw Error(u(407));n=n()}else n=t();var o=!it((de||l).memoizedState,n);o&&(l.memoizedState=n,Ne=!0),l=l.queue;var s=gc.bind(null,a,l,e);if(ul(2048,8,s,[e]),l.getSnapshot!==t||o||Me!==null&&Me.memoizedState.tag&1){if(a.flags|=2048,ga(9,Si(),mc.bind(null,a,l,n,t),null),ve===null)throw Error(u(349));i||(un&124)!==0||yc(a,t,n)}return n}function yc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ae.updateQueue,t===null?(t=vo(),ae.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function mc(e,t,n,a){t.value=n,t.getSnapshot=a,pc(t)&&vc(e)}function gc(e,t,n){return n(function(){pc(t)&&vc(e)})}function pc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!it(e,n)}catch{return!0}}function vc(e){var t=oa(e,2);t!==null&&ft(t,e,2)}function To(e){var t=Pe();if(typeof e=="function"){var n=e;if(e=n(),Hn){en(!0);try{n()}finally{en(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:e},t}function bc(e,t,n,a){return e.baseState=n,wo(e,de,typeof a=="function"?a:qt)}function qy(e,t,n,a,l){if(xi(e))throw Error(u(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};R.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,wc(t,i)):(i.next=n.next,t.pending=n.next=i)}}function wc(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var i=R.T,o={};R.T=o;try{var s=n(l,a),m=R.S;m!==null&&m(o,s),Sc(e,t,s)}catch(x){xo(e,t,x)}finally{R.T=i}}else try{i=n(l,a),Sc(e,t,i)}catch(x){xo(e,t,x)}}function Sc(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Tc(e,t,a)},function(a){return xo(e,t,a)}):Tc(e,t,n)}function Tc(e,t,n){t.status="fulfilled",t.value=n,xc(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,wc(e,n)))}function xo(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,xc(t),t=t.next;while(t!==a)}e.action=null}function xc(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function kc(e,t){return t}function Ec(e,t){if(ce){var n=ve.formState;if(n!==null){e:{var a=ae;if(ce){if(Ee){t:{for(var l=Ee,i=Ct;l.nodeType!==8;){if(!i){l=null;break t}if(l=Et(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){Ee=Et(l.nextSibling),a=l.data==="F!";break e}}Ln(a)}a=!1}a&&(t=n[0])}}return n=Pe(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:kc,lastRenderedState:t},n.queue=a,n=Qc.bind(null,ae,a),a.dispatch=n,a=To(!1),i=Do.bind(null,ae,!1,a.queue),a=Pe(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=qy.bind(null,ae,l,i,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Ac(e){var t=_e();return Cc(t,de,e)}function Cc(e,t,n){if(t=wo(e,t,kc)[0],e=wi(qt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=ol(t)}catch(o){throw o===tl?yi:o}else a=t;t=_e();var l=t.queue,i=l.dispatch;return n!==t.memoizedState&&(ae.flags|=2048,ga(9,Si(),Xy.bind(null,l,n),null)),[a,i,e]}function Xy(e,t){e.action=t}function Dc(e){var t=_e(),n=de;if(n!==null)return Cc(t,n,e);_e(),t=t.memoizedState,n=_e();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ga(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ae.updateQueue,t===null&&(t=vo(),ae.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Si(){return{destroy:void 0,resource:void 0}}function Uc(){return _e().memoizedState}function Ti(e,t,n,a){var l=Pe();a=a===void 0?null:a,ae.flags|=e,l.memoizedState=ga(1|t,Si(),n,a)}function ul(e,t,n,a){var l=_e();a=a===void 0?null:a;var i=l.memoizedState.inst;de!==null&&a!==null&&ho(a,de.memoizedState.deps)?l.memoizedState=ga(t,i,n,a):(ae.flags|=e,l.memoizedState=ga(1|t,i,n,a))}function Oc(e,t){Ti(8390656,8,e,t)}function Rc(e,t){ul(2048,8,e,t)}function Mc(e,t){return ul(4,2,e,t)}function _c(e,t){return ul(4,4,e,t)}function zc(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function jc(e,t,n){n=n!=null?n.concat([e]):null,ul(4,4,zc.bind(null,t,e),n)}function ko(){}function Lc(e,t){var n=_e();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&ho(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Nc(e,t){var n=_e();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&ho(t,a[1]))return a[0];if(a=e(),Hn){en(!0);try{e()}finally{en(!1)}}return n.memoizedState=[a,t],a}function Eo(e,t,n){return n===void 0||(un&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=Yf(),ae.lanes|=e,mn|=e,n)}function Bc(e,t,n,a){return it(n,t)?n:da.current!==null?(e=Eo(e,n,a),it(e,t)||(Ne=!0),e):(un&42)===0?(Ne=!0,e.memoizedState=n):(e=Yf(),ae.lanes|=e,mn|=e,t)}function Gc(e,t,n,a,l){var i=H.p;H.p=i!==0&&8>i?i:8;var o=R.T,s={};R.T=s,Do(e,!1,t,n);try{var m=l(),x=R.S;if(x!==null&&x(s,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var U=Gy(m,a);sl(e,t,U,ct(e))}else sl(e,t,a,ct(e))}catch(_){sl(e,t,{then:function(){},status:"rejected",reason:_},ct())}finally{H.p=i,R.T=o}}function Qy(){}function Ao(e,t,n,a){if(e.tag!==5)throw Error(u(476));var l=Hc(e).queue;Gc(e,l,t,$,n===null?Qy:function(){return Yc(e),n(a)})}function Hc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:$,baseState:$,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:$},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Yc(e){var t=Hc(e).next.queue;sl(e,t,{},ct())}function Co(){return Ve(Cl)}function qc(){return _e().memoizedState}function Xc(){return _e().memoizedState}function Zy(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ct();e=rn(n);var a=on(t,e,n);a!==null&&(ft(a,t,n),al(a,t,n)),t={cache:no()},e.payload=t;return}t=t.return}}function Vy(e,t,n){var a=ct();n={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},xi(e)?Zc(t,n):(n=Vr(e,t,n,a),n!==null&&(ft(n,e,a),Vc(n,t,a)))}function Qc(e,t,n){var a=ct();sl(e,t,n,a)}function sl(e,t,n,a){var l={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(xi(e))Zc(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,s=i(o,n);if(l.hasEagerState=!0,l.eagerState=s,it(s,o))return ri(e,t,l,0),ve===null&&ii(),!1}catch{}finally{}if(n=Vr(e,t,l,a),n!==null)return ft(n,e,a),Vc(n,t,a),!0}return!1}function Do(e,t,n,a){if(a={lane:2,revertLane:ru(),action:a,hasEagerState:!1,eagerState:null,next:null},xi(e)){if(t)throw Error(u(479))}else t=Vr(e,n,a,2),t!==null&&ft(t,e,2)}function xi(e){var t=e.alternate;return e===ae||t!==null&&t===ae}function Zc(e,t){ya=pi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Vc(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,es(e,n)}}var ki={readContext:Ve,use:bi,useCallback:Ue,useContext:Ue,useEffect:Ue,useImperativeHandle:Ue,useLayoutEffect:Ue,useInsertionEffect:Ue,useMemo:Ue,useReducer:Ue,useRef:Ue,useState:Ue,useDebugValue:Ue,useDeferredValue:Ue,useTransition:Ue,useSyncExternalStore:Ue,useId:Ue,useHostTransitionStatus:Ue,useFormState:Ue,useActionState:Ue,useOptimistic:Ue,useMemoCache:Ue,useCacheRefresh:Ue},Kc={readContext:Ve,use:bi,useCallback:function(e,t){return Pe().memoizedState=[e,t===void 0?null:t],e},useContext:Ve,useEffect:Oc,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ti(4194308,4,zc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ti(4194308,4,e,t)},useInsertionEffect:function(e,t){Ti(4,2,e,t)},useMemo:function(e,t){var n=Pe();t=t===void 0?null:t;var a=e();if(Hn){en(!0);try{e()}finally{en(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Pe();if(n!==void 0){var l=n(t);if(Hn){en(!0);try{n(t)}finally{en(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=Vy.bind(null,ae,e),[a.memoizedState,e]},useRef:function(e){var t=Pe();return e={current:e},t.memoizedState=e},useState:function(e){e=To(e);var t=e.queue,n=Qc.bind(null,ae,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ko,useDeferredValue:function(e,t){var n=Pe();return Eo(n,e,t)},useTransition:function(){var e=To(!1);return e=Gc.bind(null,ae,e.queue,!0,!1),Pe().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ae,l=Pe();if(ce){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),ve===null)throw Error(u(349));(oe&124)!==0||yc(a,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,Oc(gc.bind(null,a,i,e),[e]),a.flags|=2048,ga(9,Si(),mc.bind(null,a,i,n,t),null),n},useId:function(){var e=Pe(),t=ve.identifierPrefix;if(ce){var n=Gt,a=Bt;n=(a&~(1<<32-lt(a)-1)).toString(32)+n,t="«"+t+"R"+n,n=vi++,0<n&&(t+="H"+n.toString(32)),t+="»"}else n=Hy++,t="«"+t+"r"+n.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Co,useFormState:Ec,useActionState:Ec,useOptimistic:function(e){var t=Pe();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Do.bind(null,ae,!0,n),n.dispatch=t,[e,t]},useMemoCache:bo,useCacheRefresh:function(){return Pe().memoizedState=Zy.bind(null,ae)}},Wc={readContext:Ve,use:bi,useCallback:Lc,useContext:Ve,useEffect:Rc,useImperativeHandle:jc,useInsertionEffect:Mc,useLayoutEffect:_c,useMemo:Nc,useReducer:wi,useRef:Uc,useState:function(){return wi(qt)},useDebugValue:ko,useDeferredValue:function(e,t){var n=_e();return Bc(n,de.memoizedState,e,t)},useTransition:function(){var e=wi(qt)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:ol(e),t]},useSyncExternalStore:dc,useId:qc,useHostTransitionStatus:Co,useFormState:Ac,useActionState:Ac,useOptimistic:function(e,t){var n=_e();return bc(n,de,e,t)},useMemoCache:bo,useCacheRefresh:Xc},Ky={readContext:Ve,use:bi,useCallback:Lc,useContext:Ve,useEffect:Rc,useImperativeHandle:jc,useInsertionEffect:Mc,useLayoutEffect:_c,useMemo:Nc,useReducer:So,useRef:Uc,useState:function(){return So(qt)},useDebugValue:ko,useDeferredValue:function(e,t){var n=_e();return de===null?Eo(n,e,t):Bc(n,de.memoizedState,e,t)},useTransition:function(){var e=So(qt)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:ol(e),t]},useSyncExternalStore:dc,useId:qc,useHostTransitionStatus:Co,useFormState:Dc,useActionState:Dc,useOptimistic:function(e,t){var n=_e();return de!==null?bc(n,de,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:bo,useCacheRefresh:Xc},pa=null,cl=0;function Ei(e){var t=cl;return cl+=1,pa===null&&(pa=[]),ic(pa,e,t)}function fl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ai(e,t){throw t.$$typeof===L?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Jc(e){var t=e._init;return t(e._payload)}function Ic(e){function t(b,p){if(e){var S=b.deletions;S===null?(b.deletions=[p],b.flags|=16):S.push(p)}}function n(b,p){if(!e)return null;for(;p!==null;)t(b,p),p=p.sibling;return null}function a(b){for(var p=new Map;b!==null;)b.key!==null?p.set(b.key,b):p.set(b.index,b),b=b.sibling;return p}function l(b,p){return b=Nt(b,p),b.index=0,b.sibling=null,b}function i(b,p,S){return b.index=S,e?(S=b.alternate,S!==null?(S=S.index,S<p?(b.flags|=67108866,p):S):(b.flags|=67108866,p)):(b.flags|=1048576,p)}function o(b){return e&&b.alternate===null&&(b.flags|=67108866),b}function s(b,p,S,M){return p===null||p.tag!==6?(p=Wr(S,b.mode,M),p.return=b,p):(p=l(p,S),p.return=b,p)}function m(b,p,S,M){var V=S.type;return V===z?U(b,p,S.props.children,M,S.key):p!==null&&(p.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===De&&Jc(V)===p.type)?(p=l(p,S.props),fl(p,S),p.return=b,p):(p=ui(S.type,S.key,S.props,null,b.mode,M),fl(p,S),p.return=b,p)}function x(b,p,S,M){return p===null||p.tag!==4||p.stateNode.containerInfo!==S.containerInfo||p.stateNode.implementation!==S.implementation?(p=Jr(S,b.mode,M),p.return=b,p):(p=l(p,S.children||[]),p.return=b,p)}function U(b,p,S,M,V){return p===null||p.tag!==7?(p=Mn(S,b.mode,M,V),p.return=b,p):(p=l(p,S),p.return=b,p)}function _(b,p,S){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=Wr(""+p,b.mode,S),p.return=b,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case O:return S=ui(p.type,p.key,p.props,null,b.mode,S),fl(S,p),S.return=b,S;case q:return p=Jr(p,b.mode,S),p.return=b,p;case De:var M=p._init;return p=M(p._payload),_(b,p,S)}if(Qe(p)||Xe(p))return p=Mn(p,b.mode,S,null),p.return=b,p;if(typeof p.then=="function")return _(b,Ei(p),S);if(p.$$typeof===N)return _(b,hi(b,p),S);Ai(b,p)}return null}function k(b,p,S,M){var V=p!==null?p.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return V!==null?null:s(b,p,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case O:return S.key===V?m(b,p,S,M):null;case q:return S.key===V?x(b,p,S,M):null;case De:return V=S._init,S=V(S._payload),k(b,p,S,M)}if(Qe(S)||Xe(S))return V!==null?null:U(b,p,S,M,null);if(typeof S.then=="function")return k(b,p,Ei(S),M);if(S.$$typeof===N)return k(b,p,hi(b,S),M);Ai(b,S)}return null}function C(b,p,S,M,V){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return b=b.get(S)||null,s(p,b,""+M,V);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case O:return b=b.get(M.key===null?S:M.key)||null,m(p,b,M,V);case q:return b=b.get(M.key===null?S:M.key)||null,x(p,b,M,V);case De:var le=M._init;return M=le(M._payload),C(b,p,S,M,V)}if(Qe(M)||Xe(M))return b=b.get(S)||null,U(p,b,M,V,null);if(typeof M.then=="function")return C(b,p,S,Ei(M),V);if(M.$$typeof===N)return C(b,p,S,hi(p,M),V);Ai(p,M)}return null}function P(b,p,S,M){for(var V=null,le=null,W=p,F=p=0,Ge=null;W!==null&&F<S.length;F++){W.index>F?(Ge=W,W=null):Ge=W.sibling;var se=k(b,W,S[F],M);if(se===null){W===null&&(W=Ge);break}e&&W&&se.alternate===null&&t(b,W),p=i(se,p,F),le===null?V=se:le.sibling=se,le=se,W=Ge}if(F===S.length)return n(b,W),ce&&zn(b,F),V;if(W===null){for(;F<S.length;F++)W=_(b,S[F],M),W!==null&&(p=i(W,p,F),le===null?V=W:le.sibling=W,le=W);return ce&&zn(b,F),V}for(W=a(W);F<S.length;F++)Ge=C(W,b,F,S[F],M),Ge!==null&&(e&&Ge.alternate!==null&&W.delete(Ge.key===null?F:Ge.key),p=i(Ge,p,F),le===null?V=Ge:le.sibling=Ge,le=Ge);return e&&W.forEach(function(kn){return t(b,kn)}),ce&&zn(b,F),V}function I(b,p,S,M){if(S==null)throw Error(u(151));for(var V=null,le=null,W=p,F=p=0,Ge=null,se=S.next();W!==null&&!se.done;F++,se=S.next()){W.index>F?(Ge=W,W=null):Ge=W.sibling;var kn=k(b,W,se.value,M);if(kn===null){W===null&&(W=Ge);break}e&&W&&kn.alternate===null&&t(b,W),p=i(kn,p,F),le===null?V=kn:le.sibling=kn,le=kn,W=Ge}if(se.done)return n(b,W),ce&&zn(b,F),V;if(W===null){for(;!se.done;F++,se=S.next())se=_(b,se.value,M),se!==null&&(p=i(se,p,F),le===null?V=se:le.sibling=se,le=se);return ce&&zn(b,F),V}for(W=a(W);!se.done;F++,se=S.next())se=C(W,b,F,se.value,M),se!==null&&(e&&se.alternate!==null&&W.delete(se.key===null?F:se.key),p=i(se,p,F),le===null?V=se:le.sibling=se,le=se);return e&&W.forEach(function(Wm){return t(b,Wm)}),ce&&zn(b,F),V}function me(b,p,S,M){if(typeof S=="object"&&S!==null&&S.type===z&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case O:e:{for(var V=S.key;p!==null;){if(p.key===V){if(V=S.type,V===z){if(p.tag===7){n(b,p.sibling),M=l(p,S.props.children),M.return=b,b=M;break e}}else if(p.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===De&&Jc(V)===p.type){n(b,p.sibling),M=l(p,S.props),fl(M,S),M.return=b,b=M;break e}n(b,p);break}else t(b,p);p=p.sibling}S.type===z?(M=Mn(S.props.children,b.mode,M,S.key),M.return=b,b=M):(M=ui(S.type,S.key,S.props,null,b.mode,M),fl(M,S),M.return=b,b=M)}return o(b);case q:e:{for(V=S.key;p!==null;){if(p.key===V)if(p.tag===4&&p.stateNode.containerInfo===S.containerInfo&&p.stateNode.implementation===S.implementation){n(b,p.sibling),M=l(p,S.children||[]),M.return=b,b=M;break e}else{n(b,p);break}else t(b,p);p=p.sibling}M=Jr(S,b.mode,M),M.return=b,b=M}return o(b);case De:return V=S._init,S=V(S._payload),me(b,p,S,M)}if(Qe(S))return P(b,p,S,M);if(Xe(S)){if(V=Xe(S),typeof V!="function")throw Error(u(150));return S=V.call(S),I(b,p,S,M)}if(typeof S.then=="function")return me(b,p,Ei(S),M);if(S.$$typeof===N)return me(b,p,hi(b,S),M);Ai(b,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,p!==null&&p.tag===6?(n(b,p.sibling),M=l(p,S),M.return=b,b=M):(n(b,p),M=Wr(S,b.mode,M),M.return=b,b=M),o(b)):n(b,p)}return function(b,p,S,M){try{cl=0;var V=me(b,p,S,M);return pa=null,V}catch(W){if(W===tl||W===yi)throw W;var le=rt(29,W,null,b.mode);return le.lanes=M,le.return=b,le}finally{}}}var va=Ic(!0),Fc=Ic(!1),bt=j(null),Dt=null;function sn(e){var t=e.alternate;G(je,je.current&1),G(bt,e),Dt===null&&(t===null||da.current!==null||t.memoizedState!==null)&&(Dt=e)}function $c(e){if(e.tag===22){if(G(je,je.current),G(bt,e),Dt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Dt=e)}}else cn()}function cn(){G(je,je.current),G(bt,bt.current)}function Xt(e){Q(bt),Dt===e&&(Dt=null),Q(je)}var je=j(0);function Ci(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||vu(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Uo(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Oo={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=ct(),l=rn(a);l.payload=t,n!=null&&(l.callback=n),t=on(e,l,a),t!==null&&(ft(t,e,a),al(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=ct(),l=rn(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=on(e,l,a),t!==null&&(ft(t,e,a),al(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ct(),a=rn(n);a.tag=2,t!=null&&(a.callback=t),t=on(e,a,n),t!==null&&(ft(t,e,n),al(t,e,n))}};function Pc(e,t,n,a,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,o):t.prototype&&t.prototype.isPureReactComponent?!Ka(n,a)||!Ka(l,i):!0}function ef(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Oo.enqueueReplaceState(t,t.state,null)}function Yn(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=E({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}var Di=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function tf(e){Di(e)}function nf(e){console.error(e)}function af(e){Di(e)}function Ui(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function lf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Ro(e,t,n){return n=rn(n),n.tag=3,n.payload={element:null},n.callback=function(){Ui(e,t)},n}function rf(e){return e=rn(e),e.tag=3,e}function of(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){lf(t,n,a)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){lf(t,n,a),typeof l!="function"&&(gn===null?gn=new Set([this]):gn.add(this));var s=a.stack;this.componentDidCatch(a.value,{componentStack:s!==null?s:""})})}function Wy(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&$a(t,n,l,!0),n=bt.current,n!==null){switch(n.tag){case 13:return Dt===null?tu():n.alternate===null&&Ae===0&&(Ae=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===io?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),au(e,a,l)),!1;case 22:return n.flags|=65536,a===io?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),au(e,a,l)),!1}throw Error(u(435,n.tag))}return au(e,a,l),tu(),!1}if(ce)return t=bt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==$r&&(e=Error(u(422),{cause:a}),Fa(mt(e,n)))):(a!==$r&&(t=Error(u(423),{cause:a}),Fa(mt(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=mt(a,n),l=Ro(e.stateNode,a,l),uo(e,l),Ae!==4&&(Ae=2)),!1;var i=Error(u(520),{cause:a});if(i=mt(i,n),vl===null?vl=[i]:vl.push(i),Ae!==4&&(Ae=2),t===null)return!0;a=mt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=Ro(n.stateNode,a,e),uo(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(gn===null||!gn.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=rf(l),of(l,e,n,a),uo(n,l),!1}n=n.return}while(n!==null);return!1}var uf=Error(u(461)),Ne=!1;function He(e,t,n,a){t.child=e===null?Fc(t,null,n,a):va(t,e.child,n,a)}function sf(e,t,n,a,l){n=n.render;var i=t.ref;if("ref"in a){var o={};for(var s in a)s!=="ref"&&(o[s]=a[s])}else o=a;return Bn(t),a=yo(e,t,n,o,i,l),s=mo(),e!==null&&!Ne?(go(e,t,l),Qt(e,t,l)):(ce&&s&&Ir(t),t.flags|=1,He(e,t,a,l),t.child)}function cf(e,t,n,a,l){if(e===null){var i=n.type;return typeof i=="function"&&!Kr(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,ff(e,t,i,a,l)):(e=ui(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Go(e,l)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Ka,n(o,a)&&e.ref===t.ref)return Qt(e,t,l)}return t.flags|=1,e=Nt(i,a),e.ref=t.ref,e.return=t,t.child=e}function ff(e,t,n,a,l){if(e!==null){var i=e.memoizedProps;if(Ka(i,a)&&e.ref===t.ref)if(Ne=!1,t.pendingProps=a=i,Go(e,l))(e.flags&131072)!==0&&(Ne=!0);else return t.lanes=e.lanes,Qt(e,t,l)}return Mo(e,t,n,a,l)}function hf(e,t,n){var a=t.pendingProps,l=a.children,i=e!==null?e.memoizedState:null;if(a.mode==="hidden"){if((t.flags&128)!==0){if(a=i!==null?i.baseLanes|n:n,e!==null){for(l=t.child=e.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;t.childLanes=i&~a}else t.childLanes=0,t.child=null;return df(e,t,a,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&di(t,i!==null?i.cachePool:null),i!==null?cc(t,i):co(),$c(t);else return t.lanes=t.childLanes=536870912,df(e,t,i!==null?i.baseLanes|n:n,n)}else i!==null?(di(t,i.cachePool),cc(t,i),cn(),t.memoizedState=null):(e!==null&&di(t,null),co(),cn());return He(e,t,l,n),t.child}function df(e,t,n,a){var l=lo();return l=l===null?null:{parent:ze._currentValue,pool:l},t.memoizedState={baseLanes:n,cachePool:l},e!==null&&di(t,null),co(),$c(t),e!==null&&$a(e,t,a,!0),null}function Oi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(u(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Mo(e,t,n,a,l){return Bn(t),n=yo(e,t,n,a,void 0,l),a=mo(),e!==null&&!Ne?(go(e,t,l),Qt(e,t,l)):(ce&&a&&Ir(t),t.flags|=1,He(e,t,n,l),t.child)}function yf(e,t,n,a,l,i){return Bn(t),t.updateQueue=null,n=hc(t,a,n,l),fc(e),a=mo(),e!==null&&!Ne?(go(e,t,i),Qt(e,t,i)):(ce&&a&&Ir(t),t.flags|=1,He(e,t,n,i),t.child)}function mf(e,t,n,a,l){if(Bn(t),t.stateNode===null){var i=ua,o=n.contextType;typeof o=="object"&&o!==null&&(i=Ve(o)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Oo,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},ro(t),o=n.contextType,i.context=typeof o=="object"&&o!==null?Ve(o):ua,i.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(Uo(t,n,o,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&Oo.enqueueReplaceState(i,i.state,null),il(t,a,i,l),ll(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var s=t.memoizedProps,m=Yn(n,s);i.props=m;var x=i.context,U=n.contextType;o=ua,typeof U=="object"&&U!==null&&(o=Ve(U));var _=n.getDerivedStateFromProps;U=typeof _=="function"||typeof i.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,U||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s||x!==o)&&ef(t,i,a,o),ln=!1;var k=t.memoizedState;i.state=k,il(t,a,i,l),ll(),x=t.memoizedState,s||k!==x||ln?(typeof _=="function"&&(Uo(t,n,_,a),x=t.memoizedState),(m=ln||Pc(t,n,m,a,k,x,o))?(U||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=x),i.props=a,i.state=x,i.context=o,a=m):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,oo(e,t),o=t.memoizedProps,U=Yn(n,o),i.props=U,_=t.pendingProps,k=i.context,x=n.contextType,m=ua,typeof x=="object"&&x!==null&&(m=Ve(x)),s=n.getDerivedStateFromProps,(x=typeof s=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==_||k!==m)&&ef(t,i,a,m),ln=!1,k=t.memoizedState,i.state=k,il(t,a,i,l),ll();var C=t.memoizedState;o!==_||k!==C||ln||e!==null&&e.dependencies!==null&&fi(e.dependencies)?(typeof s=="function"&&(Uo(t,n,s,a),C=t.memoizedState),(U=ln||Pc(t,n,U,a,k,C,m)||e!==null&&e.dependencies!==null&&fi(e.dependencies))?(x||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,C,m),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,C,m)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&k===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&k===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=C),i.props=a,i.state=C,i.context=m,a=U):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&k===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&k===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,Oi(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=va(t,e.child,null,l),t.child=va(t,null,n,l)):He(e,t,n,l),t.memoizedState=i.state,e=t.child):e=Qt(e,t,l),e}function gf(e,t,n,a){return Ia(),t.flags|=256,He(e,t,n,a),t.child}var _o={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function zo(e){return{baseLanes:e,cachePool:nc()}}function jo(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=wt),e}function pf(e,t,n){var a=t.pendingProps,l=!1,i=(t.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(je.current&2)!==0),o&&(l=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(ce){if(l?sn(t):cn(),ce){var s=Ee,m;if(m=s){e:{for(m=s,s=Ct;m.nodeType!==8;){if(!s){s=null;break e}if(m=Et(m.nextSibling),m===null){s=null;break e}}s=m}s!==null?(t.memoizedState={dehydrated:s,treeContext:_n!==null?{id:Bt,overflow:Gt}:null,retryLane:536870912,hydrationErrors:null},m=rt(18,null,null,0),m.stateNode=s,m.return=t,t.child=m,Ie=t,Ee=null,m=!0):m=!1}m||Ln(t)}if(s=t.memoizedState,s!==null&&(s=s.dehydrated,s!==null))return vu(s)?t.lanes=32:t.lanes=536870912,null;Xt(t)}return s=a.children,a=a.fallback,l?(cn(),l=t.mode,s=Ri({mode:"hidden",children:s},l),a=Mn(a,l,n,null),s.return=t,a.return=t,s.sibling=a,t.child=s,l=t.child,l.memoizedState=zo(n),l.childLanes=jo(e,o,n),t.memoizedState=_o,a):(sn(t),Lo(t,s))}if(m=e.memoizedState,m!==null&&(s=m.dehydrated,s!==null)){if(i)t.flags&256?(sn(t),t.flags&=-257,t=No(e,t,n)):t.memoizedState!==null?(cn(),t.child=e.child,t.flags|=128,t=null):(cn(),l=a.fallback,s=t.mode,a=Ri({mode:"visible",children:a.children},s),l=Mn(l,s,n,null),l.flags|=2,a.return=t,l.return=t,a.sibling=l,t.child=a,va(t,e.child,null,n),a=t.child,a.memoizedState=zo(n),a.childLanes=jo(e,o,n),t.memoizedState=_o,t=l);else if(sn(t),vu(s)){if(o=s.nextSibling&&s.nextSibling.dataset,o)var x=o.dgst;o=x,a=Error(u(419)),a.stack="",a.digest=o,Fa({value:a,source:null,stack:null}),t=No(e,t,n)}else if(Ne||$a(e,t,n,!1),o=(n&e.childLanes)!==0,Ne||o){if(o=ve,o!==null&&(a=n&-n,a=(a&42)!==0?1:vr(a),a=(a&(o.suspendedLanes|n))!==0?0:a,a!==0&&a!==m.retryLane))throw m.retryLane=a,oa(e,a),ft(o,e,a),uf;s.data==="$?"||tu(),t=No(e,t,n)}else s.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=m.treeContext,Ee=Et(s.nextSibling),Ie=t,ce=!0,jn=null,Ct=!1,e!==null&&(pt[vt++]=Bt,pt[vt++]=Gt,pt[vt++]=_n,Bt=e.id,Gt=e.overflow,_n=t),t=Lo(t,a.children),t.flags|=4096);return t}return l?(cn(),l=a.fallback,s=t.mode,m=e.child,x=m.sibling,a=Nt(m,{mode:"hidden",children:a.children}),a.subtreeFlags=m.subtreeFlags&65011712,x!==null?l=Nt(x,l):(l=Mn(l,s,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,a=l,l=t.child,s=e.child.memoizedState,s===null?s=zo(n):(m=s.cachePool,m!==null?(x=ze._currentValue,m=m.parent!==x?{parent:x,pool:x}:m):m=nc(),s={baseLanes:s.baseLanes|n,cachePool:m}),l.memoizedState=s,l.childLanes=jo(e,o,n),t.memoizedState=_o,a):(sn(t),n=e.child,e=n.sibling,n=Nt(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Lo(e,t){return t=Ri({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ri(e,t){return e=rt(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function No(e,t,n){return va(t,e.child,null,n),e=Lo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function vf(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),eo(e.return,t,n)}function Bo(e,t,n,a,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=l)}function bf(e,t,n){var a=t.pendingProps,l=a.revealOrder,i=a.tail;if(He(e,t,a.children,n),a=je.current,(a&2)!==0)a=a&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&vf(e,n,t);else if(e.tag===19)vf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}a&=1}switch(G(je,a),l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Ci(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Bo(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Ci(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Bo(t,!0,n,null,i);break;case"together":Bo(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Qt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),mn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if($a(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=Nt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Nt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Go(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&fi(e)))}function Jy(e,t,n){switch(t.tag){case 3:we(t,t.stateNode.containerInfo),an(t,ze,e.memoizedState.cache),Ia();break;case 27:case 5:dr(t);break;case 4:we(t,t.stateNode.containerInfo);break;case 10:an(t,t.type,t.memoizedProps.value);break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(sn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?pf(e,t,n):(sn(t),e=Qt(e,t,n),e!==null?e.sibling:null);sn(t);break;case 19:var l=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||($a(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return bf(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),G(je,je.current),a)break;return null;case 22:case 23:return t.lanes=0,hf(e,t,n);case 24:an(t,ze,e.memoizedState.cache)}return Qt(e,t,n)}function wf(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ne=!0;else{if(!Go(e,n)&&(t.flags&128)===0)return Ne=!1,Jy(e,t,n);Ne=(e.flags&131072)!==0}else Ne=!1,ce&&(t.flags&1048576)!==0&&Js(t,ci,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var a=t.elementType,l=a._init;if(a=l(a._payload),t.type=a,typeof a=="function")Kr(a)?(e=Yn(a,e),t.tag=1,t=mf(null,t,a,e,n)):(t.tag=0,t=Mo(null,t,a,e,n));else{if(a!=null){if(l=a.$$typeof,l===te){t.tag=11,t=sf(null,t,a,e,n);break e}else if(l===ke){t.tag=14,t=cf(null,t,a,e,n);break e}}throw t=An(a)||a,Error(u(306,t,""))}}return t;case 0:return Mo(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Yn(a,t.pendingProps),mf(e,t,a,l,n);case 3:e:{if(we(t,t.stateNode.containerInfo),e===null)throw Error(u(387));a=t.pendingProps;var i=t.memoizedState;l=i.element,oo(e,t),il(t,a,null,n);var o=t.memoizedState;if(a=o.cache,an(t,ze,a),a!==i.cache&&to(t,[ze],n,!0),ll(),a=o.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=gf(e,t,a,n);break e}else if(a!==l){l=mt(Error(u(424)),t),Fa(l),t=gf(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ee=Et(e.firstChild),Ie=t,ce=!0,jn=null,Ct=!0,n=Fc(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ia(),a===l){t=Qt(e,t,n);break e}He(e,t,a,n)}t=t.child}return t;case 26:return Oi(e,t),e===null?(n=kh(t.type,null,t.pendingProps,null))?t.memoizedState=n:ce||(n=t.type,e=t.pendingProps,a=Zi(ee.current).createElement(n),a[Ze]=t,a[Fe]=e,qe(a,n,e),Le(a),t.stateNode=a):t.memoizedState=kh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return dr(t),e===null&&ce&&(a=t.stateNode=Sh(t.type,t.pendingProps,ee.current),Ie=t,Ct=!0,l=Ee,bn(t.type)?(bu=l,Ee=Et(a.firstChild)):Ee=l),He(e,t,t.pendingProps.children,n),Oi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ce&&((l=a=Ee)&&(a=xm(a,t.type,t.pendingProps,Ct),a!==null?(t.stateNode=a,Ie=t,Ee=Et(a.firstChild),Ct=!1,l=!0):l=!1),l||Ln(t)),dr(t),l=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,mu(l,i)?a=null:o!==null&&mu(l,o)&&(t.flags|=32),t.memoizedState!==null&&(l=yo(e,t,Yy,null,null,n),Cl._currentValue=l),Oi(e,t),He(e,t,a,n),t.child;case 6:return e===null&&ce&&((e=n=Ee)&&(n=km(n,t.pendingProps,Ct),n!==null?(t.stateNode=n,Ie=t,Ee=null,e=!0):e=!1),e||Ln(t)),null;case 13:return pf(e,t,n);case 4:return we(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=va(t,null,a,n):He(e,t,a,n),t.child;case 11:return sf(e,t,t.type,t.pendingProps,n);case 7:return He(e,t,t.pendingProps,n),t.child;case 8:return He(e,t,t.pendingProps.children,n),t.child;case 12:return He(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,an(t,t.type,a.value),He(e,t,a.children,n),t.child;case 9:return l=t.type._context,a=t.pendingProps.children,Bn(t),l=Ve(l),a=a(l),t.flags|=1,He(e,t,a,n),t.child;case 14:return cf(e,t,t.type,t.pendingProps,n);case 15:return ff(e,t,t.type,t.pendingProps,n);case 19:return bf(e,t,n);case 31:return a=t.pendingProps,n=t.mode,a={mode:a.mode,children:a.children},e===null?(n=Ri(a,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=Nt(e.child,a),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return hf(e,t,n);case 24:return Bn(t),a=Ve(ze),e===null?(l=lo(),l===null&&(l=ve,i=no(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:a,cache:l},ro(t),an(t,ze,l)):((e.lanes&n)!==0&&(oo(e,t),il(t,null,null,n),ll()),l=e.memoizedState,i=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),an(t,ze,a)):(a=i.cache,an(t,ze,a),a!==l.cache&&to(t,[ze],n,!0))),He(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function Zt(e){e.flags|=4}function Sf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Uh(t)){if(t=bt.current,t!==null&&((oe&4194048)===oe?Dt!==null:(oe&62914560)!==oe&&(oe&536870912)===0||t!==Dt))throw nl=io,ac;e.flags|=8192}}function Mi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?$u():536870912,e.lanes|=t,Ta|=t)}function hl(e,t){if(!ce)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function Te(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Iy(e,t,n){var a=t.pendingProps;switch(Fr(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(t),null;case 1:return Te(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Yt(ze),Pt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ja(t)?Zt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,$s())),Te(t),null;case 26:return n=t.memoizedState,e===null?(Zt(t),n!==null?(Te(t),Sf(t,n)):(Te(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Zt(t),Te(t),Sf(t,n)):(Te(t),t.flags&=-16777217):(e.memoizedProps!==a&&Zt(t),Te(t),t.flags&=-16777217),null;case 27:Xl(t),n=ee.current;var l=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Zt(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return Te(t),null}e=J.current,Ja(t)?Is(t):(e=Sh(l,a,n),t.stateNode=e,Zt(t))}return Te(t),null;case 5:if(Xl(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Zt(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return Te(t),null}if(e=J.current,Ja(t))Is(t);else{switch(l=Zi(ee.current),e){case 1:e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e=typeof a.is=="string"?l.createElement(n,{is:a.is}):l.createElement(n)}}e[Ze]=t,e[Fe]=a;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=e;e:switch(qe(e,n,a),n){case"button":case"input":case"select":case"textarea":e=!!a.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Zt(t)}}return Te(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Zt(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(u(166));if(e=ee.current,Ja(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Ie,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Ze]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||yh(e.nodeValue,n)),e||Ln(t)}else e=Zi(e).createTextNode(a),e[Ze]=t,t.stateNode=e}return Te(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ja(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(u(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(u(317));l[Ze]=t}else Ia(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Te(t),l=!1}else l=$s(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Xt(t),t):(Xt(t),null)}if(Xt(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=a!==null,e=e!==null&&e.memoizedState!==null,n){a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool);var i=null;a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Mi(t,t.updateQueue),Te(t),null;case 4:return Pt(),e===null&&cu(t.stateNode.containerInfo),Te(t),null;case 10:return Yt(t.type),Te(t),null;case 19:if(Q(je),l=t.memoizedState,l===null)return Te(t),null;if(a=(t.flags&128)!==0,i=l.rendering,i===null)if(a)hl(l,!1);else{if(Ae!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Ci(e),i!==null){for(t.flags|=128,hl(l,!1),e=i.updateQueue,t.updateQueue=e,Mi(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ws(n,e),n=n.sibling;return G(je,je.current&1|2),t.child}e=e.sibling}l.tail!==null&&At()>ji&&(t.flags|=128,a=!0,hl(l,!1),t.lanes=4194304)}else{if(!a)if(e=Ci(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Mi(t,e),hl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!ce)return Te(t),null}else 2*At()-l.renderingStartTime>ji&&n!==536870912&&(t.flags|=128,a=!0,hl(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=At(),t.sibling=null,e=je.current,G(je,a?e&1|2:e&1),t):(Te(t),null);case 22:case 23:return Xt(t),fo(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Te(t),t.subtreeFlags&6&&(t.flags|=8192)):Te(t),n=t.updateQueue,n!==null&&Mi(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Q(Gn),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Yt(ze),Te(t),null;case 25:return null;case 30:return null}throw Error(u(156,t.tag))}function Fy(e,t){switch(Fr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Yt(ze),Pt(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Xl(t),null;case 13:if(Xt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Ia()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Q(je),null;case 4:return Pt(),null;case 10:return Yt(t.type),null;case 22:case 23:return Xt(t),fo(),e!==null&&Q(Gn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Yt(ze),null;case 25:return null;default:return null}}function Tf(e,t){switch(Fr(t),t.tag){case 3:Yt(ze),Pt();break;case 26:case 27:case 5:Xl(t);break;case 4:Pt();break;case 13:Xt(t);break;case 19:Q(je);break;case 10:Yt(t.type);break;case 22:case 23:Xt(t),fo(),e!==null&&Q(Gn);break;case 24:Yt(ze)}}function dl(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var i=n.create,o=n.inst;a=i(),o.destroy=a}n=n.next}while(n!==l)}}catch(s){pe(t,t.return,s)}}function fn(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var o=a.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,l=t;var m=n,x=s;try{x()}catch(U){pe(l,m,U)}}}a=a.next}while(a!==i)}}catch(U){pe(t,t.return,U)}}function xf(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{sc(t,n)}catch(a){pe(e,e.return,a)}}}function kf(e,t,n){n.props=Yn(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){pe(e,t,a)}}function yl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){pe(e,t,l)}}function Ut(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){pe(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){pe(e,t,l)}else n.current=null}function Ef(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){pe(e,e.return,l)}}function Ho(e,t,n){try{var a=e.stateNode;vm(a,e.type,n,t),a[Fe]=t}catch(l){pe(e,e.return,l)}}function Af(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&bn(e.type)||e.tag===4}function Yo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Af(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&bn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qo(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Qi));else if(a!==4&&(a===27&&bn(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(qo(e,t,n),e=e.sibling;e!==null;)qo(e,t,n),e=e.sibling}function _i(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&bn(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(_i(e,t,n),e=e.sibling;e!==null;)_i(e,t,n),e=e.sibling}function Cf(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);qe(t,a,n),t[Ze]=e,t[Fe]=n}catch(i){pe(e,e.return,i)}}var Vt=!1,Oe=!1,Xo=!1,Df=typeof WeakSet=="function"?WeakSet:Set,Be=null;function $y(e,t){if(e=e.containerInfo,du=Fi,e=Bs(e),Hr(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,s=-1,m=-1,x=0,U=0,_=e,k=null;t:for(;;){for(var C;_!==n||l!==0&&_.nodeType!==3||(s=o+l),_!==i||a!==0&&_.nodeType!==3||(m=o+a),_.nodeType===3&&(o+=_.nodeValue.length),(C=_.firstChild)!==null;)k=_,_=C;for(;;){if(_===e)break t;if(k===n&&++x===l&&(s=o),k===i&&++U===a&&(m=o),(C=_.nextSibling)!==null)break;_=k,k=_.parentNode}_=C}n=s===-1||m===-1?null:{start:s,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(yu={focusedElem:e,selectionRange:n},Fi=!1,Be=t;Be!==null;)if(t=Be,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,Be=e;else for(;Be!==null;){switch(t=Be,i=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,n=t,l=i.memoizedProps,i=i.memoizedState,a=n.stateNode;try{var P=Yn(n.type,l,n.elementType===n.type);e=a.getSnapshotBeforeUpdate(P,i),a.__reactInternalSnapshotBeforeUpdate=e}catch(I){pe(n,n.return,I)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)pu(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":pu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(u(163))}if(e=t.sibling,e!==null){e.return=t.return,Be=e;break}Be=t.return}}function Uf(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:hn(e,n),a&4&&dl(5,n);break;case 1:if(hn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(o){pe(n,n.return,o)}else{var l=Yn(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){pe(n,n.return,o)}}a&64&&xf(n),a&512&&yl(n,n.return);break;case 3:if(hn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{sc(e,t)}catch(o){pe(n,n.return,o)}}break;case 27:t===null&&a&4&&Cf(n);case 26:case 5:hn(e,n),t===null&&a&4&&Ef(n),a&512&&yl(n,n.return);break;case 12:hn(e,n);break;case 13:hn(e,n),a&4&&Mf(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=om.bind(null,n),Em(e,n))));break;case 22:if(a=n.memoizedState!==null||Vt,!a){t=t!==null&&t.memoizedState!==null||Oe,l=Vt;var i=Oe;Vt=a,(Oe=t)&&!i?dn(e,n,(n.subtreeFlags&8772)!==0):hn(e,n),Vt=l,Oe=i}break;case 30:break;default:hn(e,n)}}function Of(e){var t=e.alternate;t!==null&&(e.alternate=null,Of(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Sr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Se=null,et=!1;function Kt(e,t,n){for(n=n.child;n!==null;)Rf(e,t,n),n=n.sibling}function Rf(e,t,n){if(at&&typeof at.onCommitFiberUnmount=="function")try{at.onCommitFiberUnmount(ja,n)}catch{}switch(n.tag){case 26:Oe||Ut(n,t),Kt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Oe||Ut(n,t);var a=Se,l=et;bn(n.type)&&(Se=n.stateNode,et=!1),Kt(e,t,n),xl(n.stateNode),Se=a,et=l;break;case 5:Oe||Ut(n,t);case 6:if(a=Se,l=et,Se=null,Kt(e,t,n),Se=a,et=l,Se!==null)if(et)try{(Se.nodeType===9?Se.body:Se.nodeName==="HTML"?Se.ownerDocument.body:Se).removeChild(n.stateNode)}catch(i){pe(n,t,i)}else try{Se.removeChild(n.stateNode)}catch(i){pe(n,t,i)}break;case 18:Se!==null&&(et?(e=Se,bh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Rl(e)):bh(Se,n.stateNode));break;case 4:a=Se,l=et,Se=n.stateNode.containerInfo,et=!0,Kt(e,t,n),Se=a,et=l;break;case 0:case 11:case 14:case 15:Oe||fn(2,n,t),Oe||fn(4,n,t),Kt(e,t,n);break;case 1:Oe||(Ut(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&kf(n,t,a)),Kt(e,t,n);break;case 21:Kt(e,t,n);break;case 22:Oe=(a=Oe)||n.memoizedState!==null,Kt(e,t,n),Oe=a;break;default:Kt(e,t,n)}}function Mf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Rl(e)}catch(n){pe(t,t.return,n)}}function Py(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Df),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Df),t;default:throw Error(u(435,e.tag))}}function Qo(e,t){var n=Py(e);t.forEach(function(a){var l=um.bind(null,e,a);n.has(a)||(n.add(a),a.then(l,l))})}function ot(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],i=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 27:if(bn(s.type)){Se=s.stateNode,et=!1;break e}break;case 5:Se=s.stateNode,et=!1;break e;case 3:case 4:Se=s.stateNode.containerInfo,et=!0;break e}s=s.return}if(Se===null)throw Error(u(160));Rf(i,o,l),Se=null,et=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)_f(t,e),t=t.sibling}var kt=null;function _f(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ot(t,e),ut(e),a&4&&(fn(3,e,e.return),dl(3,e),fn(5,e,e.return));break;case 1:ot(t,e),ut(e),a&512&&(Oe||n===null||Ut(n,n.return)),a&64&&Vt&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=kt;if(ot(t,e),ut(e),a&512&&(Oe||n===null||Ut(n,n.return)),a&4){var i=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,l=l.ownerDocument||l;t:switch(a){case"title":i=l.getElementsByTagName("title")[0],(!i||i[Ba]||i[Ze]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=l.createElement(a),l.head.insertBefore(i,l.querySelector("head > title"))),qe(i,a,n),i[Ze]=e,Le(i),a=i;break e;case"link":var o=Ch("link","href",l).get(a+(n.href||""));if(o){for(var s=0;s<o.length;s++)if(i=o[s],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}i=l.createElement(a),qe(i,a,n),l.head.appendChild(i);break;case"meta":if(o=Ch("meta","content",l).get(a+(n.content||""))){for(s=0;s<o.length;s++)if(i=o[s],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}i=l.createElement(a),qe(i,a,n),l.head.appendChild(i);break;default:throw Error(u(468,a))}i[Ze]=e,Le(i),a=i}e.stateNode=a}else Dh(l,e.type,e.stateNode);else e.stateNode=Ah(l,a,e.memoizedProps);else i!==a?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,a===null?Dh(l,e.type,e.stateNode):Ah(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Ho(e,e.memoizedProps,n.memoizedProps)}break;case 27:ot(t,e),ut(e),a&512&&(Oe||n===null||Ut(n,n.return)),n!==null&&a&4&&Ho(e,e.memoizedProps,n.memoizedProps);break;case 5:if(ot(t,e),ut(e),a&512&&(Oe||n===null||Ut(n,n.return)),e.flags&32){l=e.stateNode;try{ea(l,"")}catch(C){pe(e,e.return,C)}}a&4&&e.stateNode!=null&&(l=e.memoizedProps,Ho(e,l,n!==null?n.memoizedProps:l)),a&1024&&(Xo=!0);break;case 6:if(ot(t,e),ut(e),a&4){if(e.stateNode===null)throw Error(u(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(C){pe(e,e.return,C)}}break;case 3:if(Wi=null,l=kt,kt=Vi(t.containerInfo),ot(t,e),kt=l,ut(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{Rl(t.containerInfo)}catch(C){pe(e,e.return,C)}Xo&&(Xo=!1,zf(e));break;case 4:a=kt,kt=Vi(e.stateNode.containerInfo),ot(t,e),ut(e),kt=a;break;case 12:ot(t,e),ut(e);break;case 13:ot(t,e),ut(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Io=At()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Qo(e,a)));break;case 22:l=e.memoizedState!==null;var m=n!==null&&n.memoizedState!==null,x=Vt,U=Oe;if(Vt=x||l,Oe=U||m,ot(t,e),Oe=U,Vt=x,ut(e),a&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(n===null||m||Vt||Oe||qn(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){m=n=t;try{if(i=m.stateNode,l)o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{s=m.stateNode;var _=m.memoizedProps.style,k=_!=null&&_.hasOwnProperty("display")?_.display:null;s.style.display=k==null||typeof k=="boolean"?"":(""+k).trim()}}catch(C){pe(m,m.return,C)}}}else if(t.tag===6){if(n===null){m=t;try{m.stateNode.nodeValue=l?"":m.memoizedProps}catch(C){pe(m,m.return,C)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Qo(e,n))));break;case 19:ot(t,e),ut(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Qo(e,a)));break;case 30:break;case 21:break;default:ot(t,e),ut(e)}}function ut(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Af(a)){n=a;break}a=a.return}if(n==null)throw Error(u(160));switch(n.tag){case 27:var l=n.stateNode,i=Yo(e);_i(e,i,l);break;case 5:var o=n.stateNode;n.flags&32&&(ea(o,""),n.flags&=-33);var s=Yo(e);_i(e,s,o);break;case 3:case 4:var m=n.stateNode.containerInfo,x=Yo(e);qo(e,x,m);break;default:throw Error(u(161))}}catch(U){pe(e,e.return,U)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;zf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function hn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Uf(e,t.alternate,t),t=t.sibling}function qn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:fn(4,t,t.return),qn(t);break;case 1:Ut(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&kf(t,t.return,n),qn(t);break;case 27:xl(t.stateNode);case 26:case 5:Ut(t,t.return),qn(t);break;case 22:t.memoizedState===null&&qn(t);break;case 30:qn(t);break;default:qn(t)}e=e.sibling}}function dn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,l=e,i=t,o=i.flags;switch(i.tag){case 0:case 11:case 15:dn(l,i,n),dl(4,i);break;case 1:if(dn(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(x){pe(a,a.return,x)}if(a=i,l=a.updateQueue,l!==null){var s=a.stateNode;try{var m=l.shared.hiddenCallbacks;if(m!==null)for(l.shared.hiddenCallbacks=null,l=0;l<m.length;l++)uc(m[l],s)}catch(x){pe(a,a.return,x)}}n&&o&64&&xf(i),yl(i,i.return);break;case 27:Cf(i);case 26:case 5:dn(l,i,n),n&&a===null&&o&4&&Ef(i),yl(i,i.return);break;case 12:dn(l,i,n);break;case 13:dn(l,i,n),n&&o&4&&Mf(l,i);break;case 22:i.memoizedState===null&&dn(l,i,n),yl(i,i.return);break;case 30:break;default:dn(l,i,n)}t=t.sibling}}function Zo(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Pa(n))}function Vo(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e))}function Ot(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)jf(e,t,n,a),t=t.sibling}function jf(e,t,n,a){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Ot(e,t,n,a),l&2048&&dl(9,t);break;case 1:Ot(e,t,n,a);break;case 3:Ot(e,t,n,a),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e)));break;case 12:if(l&2048){Ot(e,t,n,a),e=t.stateNode;try{var i=t.memoizedProps,o=i.id,s=i.onPostCommit;typeof s=="function"&&s(o,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(m){pe(t,t.return,m)}}else Ot(e,t,n,a);break;case 13:Ot(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,o=t.alternate,t.memoizedState!==null?i._visibility&2?Ot(e,t,n,a):ml(e,t):i._visibility&2?Ot(e,t,n,a):(i._visibility|=2,ba(e,t,n,a,(t.subtreeFlags&10256)!==0)),l&2048&&Zo(o,t);break;case 24:Ot(e,t,n,a),l&2048&&Vo(t.alternate,t);break;default:Ot(e,t,n,a)}}function ba(e,t,n,a,l){for(l=l&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var i=e,o=t,s=n,m=a,x=o.flags;switch(o.tag){case 0:case 11:case 15:ba(i,o,s,m,l),dl(8,o);break;case 23:break;case 22:var U=o.stateNode;o.memoizedState!==null?U._visibility&2?ba(i,o,s,m,l):ml(i,o):(U._visibility|=2,ba(i,o,s,m,l)),l&&x&2048&&Zo(o.alternate,o);break;case 24:ba(i,o,s,m,l),l&&x&2048&&Vo(o.alternate,o);break;default:ba(i,o,s,m,l)}t=t.sibling}}function ml(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:ml(n,a),l&2048&&Zo(a.alternate,a);break;case 24:ml(n,a),l&2048&&Vo(a.alternate,a);break;default:ml(n,a)}t=t.sibling}}var gl=8192;function wa(e){if(e.subtreeFlags&gl)for(e=e.child;e!==null;)Lf(e),e=e.sibling}function Lf(e){switch(e.tag){case 26:wa(e),e.flags&gl&&e.memoizedState!==null&&Bm(kt,e.memoizedState,e.memoizedProps);break;case 5:wa(e);break;case 3:case 4:var t=kt;kt=Vi(e.stateNode.containerInfo),wa(e),kt=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=gl,gl=16777216,wa(e),gl=t):wa(e));break;default:wa(e)}}function Nf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function pl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Be=a,Gf(a,e)}Nf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Bf(e),e=e.sibling}function Bf(e){switch(e.tag){case 0:case 11:case 15:pl(e),e.flags&2048&&fn(9,e,e.return);break;case 3:pl(e);break;case 12:pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,zi(e)):pl(e);break;default:pl(e)}}function zi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Be=a,Gf(a,e)}Nf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:fn(8,t,t.return),zi(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,zi(t));break;default:zi(t)}e=e.sibling}}function Gf(e,t){for(;Be!==null;){var n=Be;switch(n.tag){case 0:case 11:case 15:fn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Pa(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Be=a;else e:for(n=e;Be!==null;){a=Be;var l=a.sibling,i=a.return;if(Of(a),a===n){Be=null;break e}if(l!==null){l.return=i,Be=l;break e}Be=i}}}var em={getCacheForType:function(e){var t=Ve(ze),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},tm=typeof WeakMap=="function"?WeakMap:Map,fe=0,ve=null,ie=null,oe=0,he=0,st=null,yn=!1,Sa=!1,Ko=!1,Wt=0,Ae=0,mn=0,Xn=0,Wo=0,wt=0,Ta=0,vl=null,tt=null,Jo=!1,Io=0,ji=1/0,Li=null,gn=null,Ye=0,pn=null,xa=null,ka=0,Fo=0,$o=null,Hf=null,bl=0,Po=null;function ct(){if((fe&2)!==0&&oe!==0)return oe&-oe;if(R.T!==null){var e=fa;return e!==0?e:ru()}return ts()}function Yf(){wt===0&&(wt=(oe&536870912)===0||ce?Fu():536870912);var e=bt.current;return e!==null&&(e.flags|=32),wt}function ft(e,t,n){(e===ve&&(he===2||he===9)||e.cancelPendingCommit!==null)&&(Ea(e,0),vn(e,oe,wt,!1)),Na(e,n),((fe&2)===0||e!==ve)&&(e===ve&&((fe&2)===0&&(Xn|=n),Ae===4&&vn(e,oe,wt,!1)),Rt(e))}function qf(e,t,n){if((fe&6)!==0)throw Error(u(327));var a=!n&&(t&124)===0&&(t&e.expiredLanes)===0||La(e,t),l=a?lm(e,t):nu(e,t,!0),i=a;do{if(l===0){Sa&&!a&&vn(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!nm(n)){l=nu(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var s=e;l=vl;var m=s.current.memoizedState.isDehydrated;if(m&&(Ea(s,o).flags|=256),o=nu(s,o,!1),o!==2){if(Ko&&!m){s.errorRecoveryDisabledLanes|=i,Xn|=i,l=4;break e}i=tt,tt=l,i!==null&&(tt===null?tt=i:tt.push.apply(tt,i))}l=o}if(i=!1,l!==2)continue}}if(l===1){Ea(e,0),vn(e,t,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t)break;case 6:vn(a,t,wt,!yn);break e;case 2:tt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(l=Io+300-At(),10<l)){if(vn(a,t,wt,!yn),Kl(a,0,!0)!==0)break e;a.timeoutHandle=ph(Xf.bind(null,a,n,tt,Li,Jo,t,wt,Xn,Ta,yn,i,2,-0,0),l);break e}Xf(a,n,tt,Li,Jo,t,wt,Xn,Ta,yn,i,0,-0,0)}}break}while(!0);Rt(e)}function Xf(e,t,n,a,l,i,o,s,m,x,U,_,k,C){if(e.timeoutHandle=-1,_=t.subtreeFlags,(_&8192||(_&16785408)===16785408)&&(Al={stylesheets:null,count:0,unsuspend:Nm},Lf(t),_=Gm(),_!==null)){e.cancelPendingCommit=_(If.bind(null,e,t,i,n,a,l,o,s,m,U,1,k,C)),vn(e,i,o,!x);return}If(e,t,i,n,a,l,o,s,m)}function nm(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!it(i(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function vn(e,t,n,a){t&=~Wo,t&=~Xn,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var i=31-lt(l),o=1<<i;a[i]=-1,l&=~o}n!==0&&Pu(e,n,t)}function Ni(){return(fe&6)===0?(wl(0),!1):!0}function eu(){if(ie!==null){if(he===0)var e=ie.return;else e=ie,Ht=Nn=null,po(e),pa=null,cl=0,e=ie;for(;e!==null;)Tf(e.alternate,e),e=e.return;ie=null}}function Ea(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,wm(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),eu(),ve=e,ie=n=Nt(e.current,null),oe=t,he=0,st=null,yn=!1,Sa=La(e,t),Ko=!1,Ta=wt=Wo=Xn=mn=Ae=0,tt=vl=null,Jo=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-lt(a),i=1<<l;t|=e[l],a&=~i}return Wt=t,ii(),n}function Qf(e,t){ae=null,R.H=ki,t===tl||t===yi?(t=rc(),he=3):t===ac?(t=rc(),he=4):he=t===uf?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,st=t,ie===null&&(Ae=1,Ui(e,mt(t,e.current)))}function Zf(){var e=R.H;return R.H=ki,e===null?ki:e}function Vf(){var e=R.A;return R.A=em,e}function tu(){Ae=4,yn||(oe&4194048)!==oe&&bt.current!==null||(Sa=!0),(mn&134217727)===0&&(Xn&134217727)===0||ve===null||vn(ve,oe,wt,!1)}function nu(e,t,n){var a=fe;fe|=2;var l=Zf(),i=Vf();(ve!==e||oe!==t)&&(Li=null,Ea(e,t)),t=!1;var o=Ae;e:do try{if(he!==0&&ie!==null){var s=ie,m=st;switch(he){case 8:eu(),o=6;break e;case 3:case 2:case 9:case 6:bt.current===null&&(t=!0);var x=he;if(he=0,st=null,Aa(e,s,m,x),n&&Sa){o=0;break e}break;default:x=he,he=0,st=null,Aa(e,s,m,x)}}am(),o=Ae;break}catch(U){Qf(e,U)}while(!0);return t&&e.shellSuspendCounter++,Ht=Nn=null,fe=a,R.H=l,R.A=i,ie===null&&(ve=null,oe=0,ii()),o}function am(){for(;ie!==null;)Kf(ie)}function lm(e,t){var n=fe;fe|=2;var a=Zf(),l=Vf();ve!==e||oe!==t?(Li=null,ji=At()+500,Ea(e,t)):Sa=La(e,t);e:do try{if(he!==0&&ie!==null){t=ie;var i=st;t:switch(he){case 1:he=0,st=null,Aa(e,t,i,1);break;case 2:case 9:if(lc(i)){he=0,st=null,Wf(t);break}t=function(){he!==2&&he!==9||ve!==e||(he=7),Rt(e)},i.then(t,t);break e;case 3:he=7;break e;case 4:he=5;break e;case 7:lc(i)?(he=0,st=null,Wf(t)):(he=0,st=null,Aa(e,t,i,7));break;case 5:var o=null;switch(ie.tag){case 26:o=ie.memoizedState;case 5:case 27:var s=ie;if(!o||Uh(o)){he=0,st=null;var m=s.sibling;if(m!==null)ie=m;else{var x=s.return;x!==null?(ie=x,Bi(x)):ie=null}break t}}he=0,st=null,Aa(e,t,i,5);break;case 6:he=0,st=null,Aa(e,t,i,6);break;case 8:eu(),Ae=6;break e;default:throw Error(u(462))}}im();break}catch(U){Qf(e,U)}while(!0);return Ht=Nn=null,R.H=a,R.A=l,fe=n,ie!==null?0:(ve=null,oe=0,ii(),Ae)}function im(){for(;ie!==null&&!Cd();)Kf(ie)}function Kf(e){var t=wf(e.alternate,e,Wt);e.memoizedProps=e.pendingProps,t===null?Bi(e):ie=t}function Wf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=yf(n,t,t.pendingProps,t.type,void 0,oe);break;case 11:t=yf(n,t,t.pendingProps,t.type.render,t.ref,oe);break;case 5:po(t);default:Tf(n,t),t=ie=Ws(t,Wt),t=wf(n,t,Wt)}e.memoizedProps=e.pendingProps,t===null?Bi(e):ie=t}function Aa(e,t,n,a){Ht=Nn=null,po(t),pa=null,cl=0;var l=t.return;try{if(Wy(e,l,t,n,oe)){Ae=1,Ui(e,mt(n,e.current)),ie=null;return}}catch(i){if(l!==null)throw ie=l,i;Ae=1,Ui(e,mt(n,e.current)),ie=null;return}t.flags&32768?(ce||a===1?e=!0:Sa||(oe&536870912)!==0?e=!1:(yn=e=!0,(a===2||a===9||a===3||a===6)&&(a=bt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Jf(t,e)):Bi(t)}function Bi(e){var t=e;do{if((t.flags&32768)!==0){Jf(t,yn);return}e=t.return;var n=Iy(t.alternate,t,Wt);if(n!==null){ie=n;return}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);Ae===0&&(Ae=5)}function Jf(e,t){do{var n=Fy(e.alternate,e);if(n!==null){n.flags&=32767,ie=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ie=e;return}ie=e=n}while(e!==null);Ae=6,ie=null}function If(e,t,n,a,l,i,o,s,m){e.cancelPendingCommit=null;do Gi();while(Ye!==0);if((fe&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));if(i=t.lanes|t.childLanes,i|=Zr,Nd(e,n,i,o,s,m),e===ve&&(ie=ve=null,oe=0),xa=t,pn=e,ka=n,Fo=i,$o=l,Hf=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,sm(Ql,function(){return th(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=R.T,R.T=null,l=H.p,H.p=2,o=fe,fe|=4;try{$y(e,t,n)}finally{fe=o,H.p=l,R.T=a}}Ye=1,Ff(),$f(),Pf()}}function Ff(){if(Ye===1){Ye=0;var e=pn,t=xa,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=R.T,R.T=null;var a=H.p;H.p=2;var l=fe;fe|=4;try{_f(t,e);var i=yu,o=Bs(e.containerInfo),s=i.focusedElem,m=i.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ns(s.ownerDocument.documentElement,s)){if(m!==null&&Hr(s)){var x=m.start,U=m.end;if(U===void 0&&(U=x),"selectionStart"in s)s.selectionStart=x,s.selectionEnd=Math.min(U,s.value.length);else{var _=s.ownerDocument||document,k=_&&_.defaultView||window;if(k.getSelection){var C=k.getSelection(),P=s.textContent.length,I=Math.min(m.start,P),me=m.end===void 0?I:Math.min(m.end,P);!C.extend&&I>me&&(o=me,me=I,I=o);var b=Ls(s,I),p=Ls(s,me);if(b&&p&&(C.rangeCount!==1||C.anchorNode!==b.node||C.anchorOffset!==b.offset||C.focusNode!==p.node||C.focusOffset!==p.offset)){var S=_.createRange();S.setStart(b.node,b.offset),C.removeAllRanges(),I>me?(C.addRange(S),C.extend(p.node,p.offset)):(S.setEnd(p.node,p.offset),C.addRange(S))}}}}for(_=[],C=s;C=C.parentNode;)C.nodeType===1&&_.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<_.length;s++){var M=_[s];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Fi=!!du,yu=du=null}finally{fe=l,H.p=a,R.T=n}}e.current=t,Ye=2}}function $f(){if(Ye===2){Ye=0;var e=pn,t=xa,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=R.T,R.T=null;var a=H.p;H.p=2;var l=fe;fe|=4;try{Uf(e,t.alternate,t)}finally{fe=l,H.p=a,R.T=n}}Ye=3}}function Pf(){if(Ye===4||Ye===3){Ye=0,Dd();var e=pn,t=xa,n=ka,a=Hf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ye=5:(Ye=0,xa=pn=null,eh(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(gn=null),br(n),t=t.stateNode,at&&typeof at.onCommitFiberRoot=="function")try{at.onCommitFiberRoot(ja,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=R.T,l=H.p,H.p=2,R.T=null;try{for(var i=e.onRecoverableError,o=0;o<a.length;o++){var s=a[o];i(s.value,{componentStack:s.stack})}}finally{R.T=t,H.p=l}}(ka&3)!==0&&Gi(),Rt(e),l=e.pendingLanes,(n&4194090)!==0&&(l&42)!==0?e===Po?bl++:(bl=0,Po=e):bl=0,wl(0)}}function eh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Pa(t)))}function Gi(e){return Ff(),$f(),Pf(),th()}function th(){if(Ye!==5)return!1;var e=pn,t=Fo;Fo=0;var n=br(ka),a=R.T,l=H.p;try{H.p=32>n?32:n,R.T=null,n=$o,$o=null;var i=pn,o=ka;if(Ye=0,xa=pn=null,ka=0,(fe&6)!==0)throw Error(u(331));var s=fe;if(fe|=4,Bf(i.current),jf(i,i.current,o,n),fe=s,wl(0,!1),at&&typeof at.onPostCommitFiberRoot=="function")try{at.onPostCommitFiberRoot(ja,i)}catch{}return!0}finally{H.p=l,R.T=a,eh(e,t)}}function nh(e,t,n){t=mt(n,t),t=Ro(e.stateNode,t,2),e=on(e,t,2),e!==null&&(Na(e,2),Rt(e))}function pe(e,t,n){if(e.tag===3)nh(e,e,n);else for(;t!==null;){if(t.tag===3){nh(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(gn===null||!gn.has(a))){e=mt(n,e),n=rf(2),a=on(t,n,2),a!==null&&(of(n,a,t,e),Na(a,2),Rt(a));break}}t=t.return}}function au(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new tm;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Ko=!0,l.add(n),e=rm.bind(null,e,t,n),t.then(e,e))}function rm(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ve===e&&(oe&n)===n&&(Ae===4||Ae===3&&(oe&62914560)===oe&&300>At()-Io?(fe&2)===0&&Ea(e,0):Wo|=n,Ta===oe&&(Ta=0)),Rt(e)}function ah(e,t){t===0&&(t=$u()),e=oa(e,t),e!==null&&(Na(e,t),Rt(e))}function om(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ah(e,n)}function um(e,t){var n=0;switch(e.tag){case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(u(314))}a!==null&&a.delete(t),ah(e,n)}function sm(e,t){return mr(e,t)}var Hi=null,Ca=null,lu=!1,Yi=!1,iu=!1,Qn=0;function Rt(e){e!==Ca&&e.next===null&&(Ca===null?Hi=Ca=e:Ca=Ca.next=e),Yi=!0,lu||(lu=!0,fm())}function wl(e,t){if(!iu&&Yi){iu=!0;do for(var n=!1,a=Hi;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var o=a.suspendedLanes,s=a.pingedLanes;i=(1<<31-lt(42|e)+1)-1,i&=l&~(o&~s),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,oh(a,i))}else i=oe,i=Kl(a,a===ve?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||La(a,i)||(n=!0,oh(a,i));a=a.next}while(n);iu=!1}}function cm(){lh()}function lh(){Yi=lu=!1;var e=0;Qn!==0&&(bm()&&(e=Qn),Qn=0);for(var t=At(),n=null,a=Hi;a!==null;){var l=a.next,i=ih(a,t);i===0?(a.next=null,n===null?Hi=l:n.next=l,l===null&&(Ca=n)):(n=a,(e!==0||(i&3)!==0)&&(Yi=!0)),a=l}wl(e)}function ih(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-lt(i),s=1<<o,m=l[o];m===-1?((s&n)===0||(s&a)!==0)&&(l[o]=Ld(s,t)):m<=t&&(e.expiredLanes|=s),i&=~s}if(t=ve,n=oe,n=Kl(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(he===2||he===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&gr(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||La(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&gr(a),br(n)){case 2:case 8:n=Ju;break;case 32:n=Ql;break;case 268435456:n=Iu;break;default:n=Ql}return a=rh.bind(null,e),n=mr(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&gr(a),e.callbackPriority=2,e.callbackNode=null,2}function rh(e,t){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Gi()&&e.callbackNode!==n)return null;var a=oe;return a=Kl(e,e===ve?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(qf(e,a,t),ih(e,At()),e.callbackNode!=null&&e.callbackNode===n?rh.bind(null,e):null)}function oh(e,t){if(Gi())return null;qf(e,t,!0)}function fm(){Sm(function(){(fe&6)!==0?mr(Wu,cm):lh()})}function ru(){return Qn===0&&(Qn=Fu()),Qn}function uh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:$l(""+e)}function sh(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function hm(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var i=uh((l[Fe]||null).action),o=a.submitter;o&&(t=(t=o[Fe]||null)?uh(t.formAction):o.getAttribute("formAction"),t!==null&&(i=t,o=null));var s=new ni("action","action",null,a,l);e.push({event:s,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Qn!==0){var m=o?sh(l,o):new FormData(l);Ao(n,{pending:!0,data:m,method:l.method,action:i},null,m)}}else typeof i=="function"&&(s.preventDefault(),m=o?sh(l,o):new FormData(l),Ao(n,{pending:!0,data:m,method:l.method,action:i},i,m))},currentTarget:l}]})}}for(var ou=0;ou<Qr.length;ou++){var uu=Qr[ou],dm=uu.toLowerCase(),ym=uu[0].toUpperCase()+uu.slice(1);xt(dm,"on"+ym)}xt(Ys,"onAnimationEnd"),xt(qs,"onAnimationIteration"),xt(Xs,"onAnimationStart"),xt("dblclick","onDoubleClick"),xt("focusin","onFocus"),xt("focusout","onBlur"),xt(Ry,"onTransitionRun"),xt(My,"onTransitionStart"),xt(_y,"onTransitionCancel"),xt(Qs,"onTransitionEnd"),Fn("onMouseEnter",["mouseout","mouseover"]),Fn("onMouseLeave",["mouseout","mouseover"]),Fn("onPointerEnter",["pointerout","pointerover"]),Fn("onPointerLeave",["pointerout","pointerover"]),Dn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Dn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Dn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Dn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Sl));function ch(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var o=a.length-1;0<=o;o--){var s=a[o],m=s.instance,x=s.currentTarget;if(s=s.listener,m!==i&&l.isPropagationStopped())break e;i=s,l.currentTarget=x;try{i(l)}catch(U){Di(U)}l.currentTarget=null,i=m}else for(o=0;o<a.length;o++){if(s=a[o],m=s.instance,x=s.currentTarget,s=s.listener,m!==i&&l.isPropagationStopped())break e;i=s,l.currentTarget=x;try{i(l)}catch(U){Di(U)}l.currentTarget=null,i=m}}}}function re(e,t){var n=t[wr];n===void 0&&(n=t[wr]=new Set);var a=e+"__bubble";n.has(a)||(fh(t,e,2,!1),n.add(a))}function su(e,t,n){var a=0;t&&(a|=4),fh(n,e,a,t)}var qi="_reactListening"+Math.random().toString(36).slice(2);function cu(e){if(!e[qi]){e[qi]=!0,as.forEach(function(n){n!=="selectionchange"&&(mm.has(n)||su(n,!1,e),su(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qi]||(t[qi]=!0,su("selectionchange",!1,t))}}function fh(e,t,n,a){switch(jh(t)){case 2:var l=qm;break;case 8:l=Xm;break;default:l=ku}n=l.bind(null,t,n,e),l=void 0,!Rr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function fu(e,t,n,a,l){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var s=a.stateNode.containerInfo;if(s===l)break;if(o===4)for(o=a.return;o!==null;){var m=o.tag;if((m===3||m===4)&&o.stateNode.containerInfo===l)return;o=o.return}for(;s!==null;){if(o=Wn(s),o===null)return;if(m=o.tag,m===5||m===6||m===26||m===27){a=i=o;continue e}s=s.parentNode}}a=a.return}ps(function(){var x=i,U=Ur(n),_=[];e:{var k=Zs.get(e);if(k!==void 0){var C=ni,P=e;switch(e){case"keypress":if(ei(n)===0)break e;case"keydown":case"keyup":C=sy;break;case"focusin":P="focus",C=jr;break;case"focusout":P="blur",C=jr;break;case"beforeblur":case"afterblur":C=jr;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=ws;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=Fd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=hy;break;case Ys:case qs:case Xs:C=ey;break;case Qs:C=yy;break;case"scroll":case"scrollend":C=Jd;break;case"wheel":C=gy;break;case"copy":case"cut":case"paste":C=ny;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=Ts;break;case"toggle":case"beforetoggle":C=vy}var I=(t&4)!==0,me=!I&&(e==="scroll"||e==="scrollend"),b=I?k!==null?k+"Capture":null:k;I=[];for(var p=x,S;p!==null;){var M=p;if(S=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||S===null||b===null||(M=Ha(p,b),M!=null&&I.push(Tl(p,M,S))),me)break;p=p.return}0<I.length&&(k=new C(k,P,null,n,U),_.push({event:k,listeners:I}))}}if((t&7)===0){e:{if(k=e==="mouseover"||e==="pointerover",C=e==="mouseout"||e==="pointerout",k&&n!==Dr&&(P=n.relatedTarget||n.fromElement)&&(Wn(P)||P[Kn]))break e;if((C||k)&&(k=U.window===U?U:(k=U.ownerDocument)?k.defaultView||k.parentWindow:window,C?(P=n.relatedTarget||n.toElement,C=x,P=P?Wn(P):null,P!==null&&(me=d(P),I=P.tag,P!==me||I!==5&&I!==27&&I!==6)&&(P=null)):(C=null,P=x),C!==P)){if(I=ws,M="onMouseLeave",b="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(I=Ts,M="onPointerLeave",b="onPointerEnter",p="pointer"),me=C==null?k:Ga(C),S=P==null?k:Ga(P),k=new I(M,p+"leave",C,n,U),k.target=me,k.relatedTarget=S,M=null,Wn(U)===x&&(I=new I(b,p+"enter",P,n,U),I.target=S,I.relatedTarget=me,M=I),me=M,C&&P)t:{for(I=C,b=P,p=0,S=I;S;S=Da(S))p++;for(S=0,M=b;M;M=Da(M))S++;for(;0<p-S;)I=Da(I),p--;for(;0<S-p;)b=Da(b),S--;for(;p--;){if(I===b||b!==null&&I===b.alternate)break t;I=Da(I),b=Da(b)}I=null}else I=null;C!==null&&hh(_,k,C,I,!1),P!==null&&me!==null&&hh(_,me,P,I,!0)}}e:{if(k=x?Ga(x):window,C=k.nodeName&&k.nodeName.toLowerCase(),C==="select"||C==="input"&&k.type==="file")var V=Os;else if(Ds(k))if(Rs)V=Dy;else{V=Ay;var le=Ey}else C=k.nodeName,!C||C.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?x&&Cr(x.elementType)&&(V=Os):V=Cy;if(V&&(V=V(e,x))){Us(_,V,n,U);break e}le&&le(e,k,x),e==="focusout"&&x&&k.type==="number"&&x.memoizedProps.value!=null&&Ar(k,"number",k.value)}switch(le=x?Ga(x):window,e){case"focusin":(Ds(le)||le.contentEditable==="true")&&(la=le,Yr=x,Wa=null);break;case"focusout":Wa=Yr=la=null;break;case"mousedown":qr=!0;break;case"contextmenu":case"mouseup":case"dragend":qr=!1,Gs(_,n,U);break;case"selectionchange":if(Oy)break;case"keydown":case"keyup":Gs(_,n,U)}var W;if(Nr)e:{switch(e){case"compositionstart":var F="onCompositionStart";break e;case"compositionend":F="onCompositionEnd";break e;case"compositionupdate":F="onCompositionUpdate";break e}F=void 0}else aa?As(e,n)&&(F="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(F="onCompositionStart");F&&(xs&&n.locale!=="ko"&&(aa||F!=="onCompositionStart"?F==="onCompositionEnd"&&aa&&(W=vs()):(nn=U,Mr="value"in nn?nn.value:nn.textContent,aa=!0)),le=Xi(x,F),0<le.length&&(F=new Ss(F,e,null,n,U),_.push({event:F,listeners:le}),W?F.data=W:(W=Cs(n),W!==null&&(F.data=W)))),(W=wy?Sy(e,n):Ty(e,n))&&(F=Xi(x,"onBeforeInput"),0<F.length&&(le=new Ss("onBeforeInput","beforeinput",null,n,U),_.push({event:le,listeners:F}),le.data=W)),hm(_,e,x,n,U)}ch(_,t)})}function Tl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Xi(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Ha(e,n),l!=null&&a.unshift(Tl(e,l,i)),l=Ha(e,t),l!=null&&a.push(Tl(e,l,i))),e.tag===3)return a;e=e.return}return[]}function Da(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function hh(e,t,n,a,l){for(var i=t._reactName,o=[];n!==null&&n!==a;){var s=n,m=s.alternate,x=s.stateNode;if(s=s.tag,m!==null&&m===a)break;s!==5&&s!==26&&s!==27||x===null||(m=x,l?(x=Ha(n,i),x!=null&&o.unshift(Tl(n,x,m))):l||(x=Ha(n,i),x!=null&&o.push(Tl(n,x,m)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var gm=/\r\n?/g,pm=/\u0000|\uFFFD/g;function dh(e){return(typeof e=="string"?e:""+e).replace(gm,`
`).replace(pm,"")}function yh(e,t){return t=dh(t),dh(e)===t}function Qi(){}function ye(e,t,n,a,l,i){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||ea(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&ea(e,""+a);break;case"className":Jl(e,"class",a);break;case"tabIndex":Jl(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Jl(e,n,a);break;case"style":ms(e,a,i);break;case"data":if(t!=="object"){Jl(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=$l(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&ye(e,t,"name",l.name,l,null),ye(e,t,"formEncType",l.formEncType,l,null),ye(e,t,"formMethod",l.formMethod,l,null),ye(e,t,"formTarget",l.formTarget,l,null)):(ye(e,t,"encType",l.encType,l,null),ye(e,t,"method",l.method,l,null),ye(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=$l(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Qi);break;case"onScroll":a!=null&&re("scroll",e);break;case"onScrollEnd":a!=null&&re("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(u(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=$l(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":re("beforetoggle",e),re("toggle",e),Wl(e,"popover",a);break;case"xlinkActuate":jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":jt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":jt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":jt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":jt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Wl(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Kd.get(n)||n,Wl(e,n,a))}}function hu(e,t,n,a,l,i){switch(n){case"style":ms(e,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(u(60));e.innerHTML=n}}break;case"children":typeof a=="string"?ea(e,a):(typeof a=="number"||typeof a=="bigint")&&ea(e,""+a);break;case"onScroll":a!=null&&re("scroll",e);break;case"onScrollEnd":a!=null&&re("scrollend",e);break;case"onClick":a!=null&&(e.onclick=Qi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ls.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),t=n.slice(2,l?n.length-7:void 0),i=e[Fe]||null,i=i!=null?i[n]:null,typeof i=="function"&&e.removeEventListener(t,i,l),typeof a=="function")){typeof i!="function"&&i!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,l);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):Wl(e,n,a)}}}function qe(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":re("error",e),re("load",e);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var o=n[i];if(o!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:ye(e,t,i,o,n,null)}}l&&ye(e,t,"srcSet",n.srcSet,n,null),a&&ye(e,t,"src",n.src,n,null);return;case"input":re("invalid",e);var s=i=o=l=null,m=null,x=null;for(a in n)if(n.hasOwnProperty(a)){var U=n[a];if(U!=null)switch(a){case"name":l=U;break;case"type":o=U;break;case"checked":m=U;break;case"defaultChecked":x=U;break;case"value":i=U;break;case"defaultValue":s=U;break;case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(u(137,t));break;default:ye(e,t,a,U,n,null)}}fs(e,i,s,m,x,o,l,!1),Il(e);return;case"select":re("invalid",e),a=o=i=null;for(l in n)if(n.hasOwnProperty(l)&&(s=n[l],s!=null))switch(l){case"value":i=s;break;case"defaultValue":o=s;break;case"multiple":a=s;default:ye(e,t,l,s,n,null)}t=i,n=o,e.multiple=!!a,t!=null?Pn(e,!!a,t,!1):n!=null&&Pn(e,!!a,n,!0);return;case"textarea":re("invalid",e),i=l=a=null;for(o in n)if(n.hasOwnProperty(o)&&(s=n[o],s!=null))switch(o){case"value":a=s;break;case"defaultValue":l=s;break;case"children":i=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(u(91));break;default:ye(e,t,o,s,n,null)}ds(e,a,l,i),Il(e);return;case"option":for(m in n)if(n.hasOwnProperty(m)&&(a=n[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:ye(e,t,m,a,n,null)}return;case"dialog":re("beforetoggle",e),re("toggle",e),re("cancel",e),re("close",e);break;case"iframe":case"object":re("load",e);break;case"video":case"audio":for(a=0;a<Sl.length;a++)re(Sl[a],e);break;case"image":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"embed":case"source":case"link":re("error",e),re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(x in n)if(n.hasOwnProperty(x)&&(a=n[x],a!=null))switch(x){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:ye(e,t,x,a,n,null)}return;default:if(Cr(t)){for(U in n)n.hasOwnProperty(U)&&(a=n[U],a!==void 0&&hu(e,t,U,a,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null&&ye(e,t,s,a,n,null))}function vm(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,o=null,s=null,m=null,x=null,U=null;for(C in n){var _=n[C];if(n.hasOwnProperty(C)&&_!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":m=_;default:a.hasOwnProperty(C)||ye(e,t,C,null,a,_)}}for(var k in a){var C=a[k];if(_=n[k],a.hasOwnProperty(k)&&(C!=null||_!=null))switch(k){case"type":i=C;break;case"name":l=C;break;case"checked":x=C;break;case"defaultChecked":U=C;break;case"value":o=C;break;case"defaultValue":s=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(u(137,t));break;default:C!==_&&ye(e,t,k,C,a,_)}}Er(e,o,s,m,x,U,i,l);return;case"select":C=o=s=k=null;for(i in n)if(m=n[i],n.hasOwnProperty(i)&&m!=null)switch(i){case"value":break;case"multiple":C=m;default:a.hasOwnProperty(i)||ye(e,t,i,null,a,m)}for(l in a)if(i=a[l],m=n[l],a.hasOwnProperty(l)&&(i!=null||m!=null))switch(l){case"value":k=i;break;case"defaultValue":s=i;break;case"multiple":o=i;default:i!==m&&ye(e,t,l,i,a,m)}t=s,n=o,a=C,k!=null?Pn(e,!!n,k,!1):!!a!=!!n&&(t!=null?Pn(e,!!n,t,!0):Pn(e,!!n,n?[]:"",!1));return;case"textarea":C=k=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null&&!a.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:ye(e,t,s,null,a,l)}for(o in a)if(l=a[o],i=n[o],a.hasOwnProperty(o)&&(l!=null||i!=null))switch(o){case"value":k=l;break;case"defaultValue":C=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(u(91));break;default:l!==i&&ye(e,t,o,l,a,i)}hs(e,k,C);return;case"option":for(var P in n)if(k=n[P],n.hasOwnProperty(P)&&k!=null&&!a.hasOwnProperty(P))switch(P){case"selected":e.selected=!1;break;default:ye(e,t,P,null,a,k)}for(m in a)if(k=a[m],C=n[m],a.hasOwnProperty(m)&&k!==C&&(k!=null||C!=null))switch(m){case"selected":e.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:ye(e,t,m,k,a,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var I in n)k=n[I],n.hasOwnProperty(I)&&k!=null&&!a.hasOwnProperty(I)&&ye(e,t,I,null,a,k);for(x in a)if(k=a[x],C=n[x],a.hasOwnProperty(x)&&k!==C&&(k!=null||C!=null))switch(x){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(u(137,t));break;default:ye(e,t,x,k,a,C)}return;default:if(Cr(t)){for(var me in n)k=n[me],n.hasOwnProperty(me)&&k!==void 0&&!a.hasOwnProperty(me)&&hu(e,t,me,void 0,a,k);for(U in a)k=a[U],C=n[U],!a.hasOwnProperty(U)||k===C||k===void 0&&C===void 0||hu(e,t,U,k,a,C);return}}for(var b in n)k=n[b],n.hasOwnProperty(b)&&k!=null&&!a.hasOwnProperty(b)&&ye(e,t,b,null,a,k);for(_ in a)k=a[_],C=n[_],!a.hasOwnProperty(_)||k===C||k==null&&C==null||ye(e,t,_,k,a,C)}var du=null,yu=null;function Zi(e){return e.nodeType===9?e:e.ownerDocument}function mh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function gh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function mu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var gu=null;function bm(){var e=window.event;return e&&e.type==="popstate"?e===gu?!1:(gu=e,!0):(gu=null,!1)}var ph=typeof setTimeout=="function"?setTimeout:void 0,wm=typeof clearTimeout=="function"?clearTimeout:void 0,vh=typeof Promise=="function"?Promise:void 0,Sm=typeof queueMicrotask=="function"?queueMicrotask:typeof vh<"u"?function(e){return vh.resolve(null).then(e).catch(Tm)}:ph;function Tm(e){setTimeout(function(){throw e})}function bn(e){return e==="head"}function bh(e,t){var n=t,a=0,l=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(0<a&&8>a){n=a;var o=e.ownerDocument;if(n&1&&xl(o.documentElement),n&2&&xl(o.body),n&4)for(n=o.head,xl(n),o=n.firstChild;o;){var s=o.nextSibling,m=o.nodeName;o[Ba]||m==="SCRIPT"||m==="STYLE"||m==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=s}}if(l===0){e.removeChild(i),Rl(t);return}l--}else n==="$"||n==="$?"||n==="$!"?l++:a=n.charCodeAt(0)-48;else a=0;n=i}while(n);Rl(t)}function pu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":pu(n),Sr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function xm(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Ba])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Et(e.nextSibling),e===null)break}return null}function km(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Et(e.nextSibling),e===null))return null;return e}function vu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function Em(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Et(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var bu=null;function wh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function Sh(e,t,n){switch(t=Zi(n),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function xl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Sr(e)}var St=new Map,Th=new Set;function Vi(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Jt=H.d;H.d={f:Am,r:Cm,D:Dm,C:Um,L:Om,m:Rm,X:_m,S:Mm,M:zm};function Am(){var e=Jt.f(),t=Ni();return e||t}function Cm(e){var t=Jn(e);t!==null&&t.tag===5&&t.type==="form"?Yc(t):Jt.r(e)}var Ua=typeof document>"u"?null:document;function xh(e,t,n){var a=Ua;if(a&&typeof t=="string"&&t){var l=yt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),Th.has(l)||(Th.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),qe(t,"link",e),Le(t),a.head.appendChild(t)))}}function Dm(e){Jt.D(e),xh("dns-prefetch",e,null)}function Um(e,t){Jt.C(e,t),xh("preconnect",e,t)}function Om(e,t,n){Jt.L(e,t,n);var a=Ua;if(a&&e&&t){var l='link[rel="preload"][as="'+yt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+yt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+yt(n.imageSizes)+'"]')):l+='[href="'+yt(e)+'"]';var i=l;switch(t){case"style":i=Oa(e);break;case"script":i=Ra(e)}St.has(i)||(e=E({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),St.set(i,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(kl(i))||t==="script"&&a.querySelector(El(i))||(t=a.createElement("link"),qe(t,"link",e),Le(t),a.head.appendChild(t)))}}function Rm(e,t){Jt.m(e,t);var n=Ua;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+yt(a)+'"][href="'+yt(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Ra(e)}if(!St.has(i)&&(e=E({rel:"modulepreload",href:e},t),St.set(i,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(El(i)))return}a=n.createElement("link"),qe(a,"link",e),Le(a),n.head.appendChild(a)}}}function Mm(e,t,n){Jt.S(e,t,n);var a=Ua;if(a&&e){var l=In(a).hoistableStyles,i=Oa(e);t=t||"default";var o=l.get(i);if(!o){var s={loading:0,preload:null};if(o=a.querySelector(kl(i)))s.loading=5;else{e=E({rel:"stylesheet",href:e,"data-precedence":t},n),(n=St.get(i))&&wu(e,n);var m=o=a.createElement("link");Le(m),qe(m,"link",e),m._p=new Promise(function(x,U){m.onload=x,m.onerror=U}),m.addEventListener("load",function(){s.loading|=1}),m.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Ki(o,t,a)}o={type:"stylesheet",instance:o,count:1,state:s},l.set(i,o)}}}function _m(e,t){Jt.X(e,t);var n=Ua;if(n&&e){var a=In(n).hoistableScripts,l=Ra(e),i=a.get(l);i||(i=n.querySelector(El(l)),i||(e=E({src:e,async:!0},t),(t=St.get(l))&&Su(e,t),i=n.createElement("script"),Le(i),qe(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function zm(e,t){Jt.M(e,t);var n=Ua;if(n&&e){var a=In(n).hoistableScripts,l=Ra(e),i=a.get(l);i||(i=n.querySelector(El(l)),i||(e=E({src:e,async:!0,type:"module"},t),(t=St.get(l))&&Su(e,t),i=n.createElement("script"),Le(i),qe(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function kh(e,t,n,a){var l=(l=ee.current)?Vi(l):null;if(!l)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Oa(n.href),n=In(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Oa(n.href);var i=In(l).hoistableStyles,o=i.get(e);if(o||(l=l.ownerDocument||l,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,o),(i=l.querySelector(kl(e)))&&!i._p&&(o.instance=i,o.state.loading=5),St.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},St.set(e,n),i||jm(l,e,n,o.state))),t&&a===null)throw Error(u(528,""));return o}if(t&&a!==null)throw Error(u(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ra(n),n=In(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function Oa(e){return'href="'+yt(e)+'"'}function kl(e){return'link[rel="stylesheet"]['+e+"]"}function Eh(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function jm(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),qe(t,"link",n),Le(t),e.head.appendChild(t))}function Ra(e){return'[src="'+yt(e)+'"]'}function El(e){return"script[async]"+e}function Ah(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+yt(n.href)+'"]');if(a)return t.instance=a,Le(a),a;var l=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Le(a),qe(a,"style",l),Ki(a,n.precedence,e),t.instance=a;case"stylesheet":l=Oa(n.href);var i=e.querySelector(kl(l));if(i)return t.state.loading|=4,t.instance=i,Le(i),i;a=Eh(n),(l=St.get(l))&&wu(a,l),i=(e.ownerDocument||e).createElement("link"),Le(i);var o=i;return o._p=new Promise(function(s,m){o.onload=s,o.onerror=m}),qe(i,"link",a),t.state.loading|=4,Ki(i,n.precedence,e),t.instance=i;case"script":return i=Ra(n.src),(l=e.querySelector(El(i)))?(t.instance=l,Le(l),l):(a=n,(l=St.get(i))&&(a=E({},n),Su(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),Le(l),qe(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Ki(a,n.precedence,e));return t.instance}function Ki(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,o=0;o<a.length;o++){var s=a[o];if(s.dataset.precedence===t)i=s;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function wu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Su(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Wi=null;function Ch(e,t,n){if(Wi===null){var a=new Map,l=Wi=new Map;l.set(n,a)}else l=Wi,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[Ba]||i[Ze]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(t)||"";o=e+o;var s=a.get(o);s?s.push(i):a.set(o,[i])}}return a}function Dh(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Lm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Uh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Al=null;function Nm(){}function Bm(e,t,n){if(Al===null)throw Error(u(475));var a=Al;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=Oa(n.href),i=e.querySelector(kl(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=Ji.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=i,Le(i);return}i=e.ownerDocument||e,n=Eh(n),(l=St.get(l))&&wu(n,l),i=i.createElement("link"),Le(i);var o=i;o._p=new Promise(function(s,m){o.onload=s,o.onerror=m}),qe(i,"link",n),t.instance=i}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=Ji.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}function Gm(){if(Al===null)throw Error(u(475));var e=Al;return e.stylesheets&&e.count===0&&Tu(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&Tu(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Ji(){if(this.count--,this.count===0){if(this.stylesheets)Tu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Ii=null;function Tu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ii=new Map,t.forEach(Hm,e),Ii=null,Ji.call(e))}function Hm(e,t){if(!(t.state.loading&4)){var n=Ii.get(e);if(n)var a=n.get(null);else{n=new Map,Ii.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var o=l[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),a=o)}a&&n.set(null,a)}l=t.instance,o=l.getAttribute("data-precedence"),i=n.get(o)||a,i===a&&n.set(null,l),n.set(o,l),this.count++,a=Ji.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Cl={$$typeof:N,Provider:null,Consumer:null,_currentValue:$,_currentValue2:$,_threadCount:0};function Ym(e,t,n,a,l,i,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pr(0),this.hiddenUpdates=pr(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Oh(e,t,n,a,l,i,o,s,m,x,U,_){return e=new Ym(e,t,n,o,s,m,x,_),t=1,i===!0&&(t|=24),i=rt(3,null,null,t),e.current=i,i.stateNode=e,t=no(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},ro(i),e}function Rh(e){return e?(e=ua,e):ua}function Mh(e,t,n,a,l,i){l=Rh(l),a.context===null?a.context=l:a.pendingContext=l,a=rn(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=on(e,a,t),n!==null&&(ft(n,e,t),al(n,e,t))}function _h(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function xu(e,t){_h(e,t),(e=e.alternate)&&_h(e,t)}function zh(e){if(e.tag===13){var t=oa(e,67108864);t!==null&&ft(t,e,67108864),xu(e,67108864)}}var Fi=!0;function qm(e,t,n,a){var l=R.T;R.T=null;var i=H.p;try{H.p=2,ku(e,t,n,a)}finally{H.p=i,R.T=l}}function Xm(e,t,n,a){var l=R.T;R.T=null;var i=H.p;try{H.p=8,ku(e,t,n,a)}finally{H.p=i,R.T=l}}function ku(e,t,n,a){if(Fi){var l=Eu(a);if(l===null)fu(e,t,a,$i,n),Lh(e,a);else if(Zm(l,e,t,n,a))a.stopPropagation();else if(Lh(e,a),t&4&&-1<Qm.indexOf(e)){for(;l!==null;){var i=Jn(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=Cn(i.pendingLanes);if(o!==0){var s=i;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var m=1<<31-lt(o);s.entanglements[1]|=m,o&=~m}Rt(i),(fe&6)===0&&(ji=At()+500,wl(0))}}break;case 13:s=oa(i,2),s!==null&&ft(s,i,2),Ni(),xu(i,2)}if(i=Eu(a),i===null&&fu(e,t,a,$i,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else fu(e,t,a,null,n)}}function Eu(e){return e=Ur(e),Au(e)}var $i=null;function Au(e){if($i=null,e=Wn(e),e!==null){var t=d(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=w(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return $i=e,null}function jh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ud()){case Wu:return 2;case Ju:return 8;case Ql:case Od:return 32;case Iu:return 268435456;default:return 32}default:return 32}}var Cu=!1,wn=null,Sn=null,Tn=null,Dl=new Map,Ul=new Map,xn=[],Qm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lh(e,t){switch(e){case"focusin":case"focusout":wn=null;break;case"dragenter":case"dragleave":Sn=null;break;case"mouseover":case"mouseout":Tn=null;break;case"pointerover":case"pointerout":Dl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ul.delete(t.pointerId)}}function Ol(e,t,n,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Jn(t),t!==null&&zh(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Zm(e,t,n,a,l){switch(t){case"focusin":return wn=Ol(wn,e,t,n,a,l),!0;case"dragenter":return Sn=Ol(Sn,e,t,n,a,l),!0;case"mouseover":return Tn=Ol(Tn,e,t,n,a,l),!0;case"pointerover":var i=l.pointerId;return Dl.set(i,Ol(Dl.get(i)||null,e,t,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,Ul.set(i,Ol(Ul.get(i)||null,e,t,n,a,l)),!0}return!1}function Nh(e){var t=Wn(e.target);if(t!==null){var n=d(t);if(n!==null){if(t=n.tag,t===13){if(t=w(n),t!==null){e.blockedOn=t,Bd(e.priority,function(){if(n.tag===13){var a=ct();a=vr(a);var l=oa(n,a);l!==null&&ft(l,n,a),xu(n,a)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Pi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Eu(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Dr=a,n.target.dispatchEvent(a),Dr=null}else return t=Jn(n),t!==null&&zh(t),e.blockedOn=n,!1;t.shift()}return!0}function Bh(e,t,n){Pi(e)&&n.delete(t)}function Vm(){Cu=!1,wn!==null&&Pi(wn)&&(wn=null),Sn!==null&&Pi(Sn)&&(Sn=null),Tn!==null&&Pi(Tn)&&(Tn=null),Dl.forEach(Bh),Ul.forEach(Bh)}function er(e,t){e.blockedOn===t&&(e.blockedOn=null,Cu||(Cu=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Vm)))}var tr=null;function Gh(e){tr!==e&&(tr=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){tr===e&&(tr=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Au(a||n)===null)continue;break}var i=Jn(n);i!==null&&(e.splice(t,3),t-=3,Ao(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function Rl(e){function t(m){return er(m,e)}wn!==null&&er(wn,e),Sn!==null&&er(Sn,e),Tn!==null&&er(Tn,e),Dl.forEach(t),Ul.forEach(t);for(var n=0;n<xn.length;n++){var a=xn[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<xn.length&&(n=xn[0],n.blockedOn===null);)Nh(n),n.blockedOn===null&&xn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],o=l[Fe]||null;if(typeof i=="function")o||Gh(n);else if(o){var s=null;if(i&&i.hasAttribute("formAction")){if(l=i,o=i[Fe]||null)s=o.formAction;else if(Au(l)!==null)continue}else s=o.action;typeof s=="function"?n[a+1]=s:(n.splice(a,3),a-=3),Gh(n)}}}function Du(e){this._internalRoot=e}nr.prototype.render=Du.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var n=t.current,a=ct();Mh(n,a,e,t,null,null)},nr.prototype.unmount=Du.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Mh(e.current,2,null,e,null,null),Ni(),t[Kn]=null}};function nr(e){this._internalRoot=e}nr.prototype.unstable_scheduleHydration=function(e){if(e){var t=ts();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xn.length&&t!==0&&t<xn[n].priority;n++);xn.splice(n,0,e),n===0&&Nh(e)}};var Hh=c.version;if(Hh!=="19.1.0")throw Error(u(527,Hh,"19.1.0"));H.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=v(t),e=e!==null?y(e):null,e=e===null?null:e.stateNode,e};var Km={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ar=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ar.isDisabled&&ar.supportsFiber)try{ja=ar.inject(Km),at=ar}catch{}}return _l.createRoot=function(e,t){if(!h(e))throw Error(u(299));var n=!1,a="",l=tf,i=nf,o=af,s=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(s=t.unstable_transitionCallbacks)),t=Oh(e,1,!1,null,null,n,a,l,i,o,s,null),e[Kn]=t.current,cu(e),new Du(t)},_l.hydrateRoot=function(e,t,n){if(!h(e))throw Error(u(299));var a=!1,l="",i=tf,o=nf,s=af,m=null,x=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(m=n.unstable_transitionCallbacks),n.formState!==void 0&&(x=n.formState)),t=Oh(e,1,!0,t,n??null,a,l,i,o,s,m,x),t.context=Rh(null),n=t.current,a=ct(),a=vr(a),l=rn(a),l.callback=null,on(n,l,a),n=a,t.current.lanes=n,Na(t,n),Rt(t),e[Kn]=t.current,cu(e),new nr(t)},_l.version="19.1.0",_l}var Ih;function ag(){if(Ih)return Ou.exports;Ih=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(c){console.error(c)}}return r(),Ou.exports=ng(),Ou.exports}var lg=ag(),D=Hu(),zl={},Fh;function ig(){if(Fh)return zl;Fh=1,Object.defineProperty(zl,"__esModule",{value:!0}),zl.parse=w,zl.serialize=y;const r=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,c=/^[\u0021-\u003A\u003C-\u007E]*$/,f=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,u=/^[\u0020-\u003A\u003D-\u007E]*$/,h=Object.prototype.toString,d=(()=>{const O=function(){};return O.prototype=Object.create(null),O})();function w(O,q){const z=new d,Y=O.length;if(Y<2)return z;const X=(q==null?void 0:q.decode)||E;let B=0;do{const Z=O.indexOf("=",B);if(Z===-1)break;const N=O.indexOf(";",B),te=N===-1?Y:N;if(Z>te){B=O.lastIndexOf(";",Z-1)+1;continue}const K=T(O,B,Z),Re=v(O,Z,K),ke=O.slice(K,Re);if(z[ke]===void 0){let De=T(O,Z+1,te),be=v(O,te,De);const Je=X(O.slice(De,be));z[ke]=Je}B=te+1}while(B<Y);return z}function T(O,q,z){do{const Y=O.charCodeAt(q);if(Y!==32&&Y!==9)return q}while(++q<z);return z}function v(O,q,z){for(;q>z;){const Y=O.charCodeAt(--q);if(Y!==32&&Y!==9)return q+1}return z}function y(O,q,z){const Y=(z==null?void 0:z.encode)||encodeURIComponent;if(!r.test(O))throw new TypeError(`argument name is invalid: ${O}`);const X=Y(q);if(!c.test(X))throw new TypeError(`argument val is invalid: ${q}`);let B=O+"="+X;if(!z)return B;if(z.maxAge!==void 0){if(!Number.isInteger(z.maxAge))throw new TypeError(`option maxAge is invalid: ${z.maxAge}`);B+="; Max-Age="+z.maxAge}if(z.domain){if(!f.test(z.domain))throw new TypeError(`option domain is invalid: ${z.domain}`);B+="; Domain="+z.domain}if(z.path){if(!u.test(z.path))throw new TypeError(`option path is invalid: ${z.path}`);B+="; Path="+z.path}if(z.expires){if(!L(z.expires)||!Number.isFinite(z.expires.valueOf()))throw new TypeError(`option expires is invalid: ${z.expires}`);B+="; Expires="+z.expires.toUTCString()}if(z.httpOnly&&(B+="; HttpOnly"),z.secure&&(B+="; Secure"),z.partitioned&&(B+="; Partitioned"),z.priority)switch(typeof z.priority=="string"?z.priority.toLowerCase():void 0){case"low":B+="; Priority=Low";break;case"medium":B+="; Priority=Medium";break;case"high":B+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${z.priority}`)}if(z.sameSite)switch(typeof z.sameSite=="string"?z.sameSite.toLowerCase():z.sameSite){case!0:case"strict":B+="; SameSite=Strict";break;case"lax":B+="; SameSite=Lax";break;case"none":B+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${z.sameSite}`)}return B}function E(O){if(O.indexOf("%")===-1)return O;try{return decodeURIComponent(O)}catch{return O}}function L(O){return h.call(O)==="[object Date]"}return zl}ig();var $h="popstate";function rg(r={}){function c(h,d){let{pathname:w="/",search:T="",hash:v=""}=Vn(h.location.hash.substring(1));return!w.startsWith("/")&&!w.startsWith(".")&&(w="/"+w),Nu("",{pathname:w,search:T,hash:v},d.state&&d.state.usr||null,d.state&&d.state.key||"default")}function f(h,d){let w=h.document.querySelector("base"),T="";if(w&&w.getAttribute("href")){let v=h.location.href,y=v.indexOf("#");T=y===-1?v:v.slice(0,y)}return T+"#"+(typeof d=="string"?d:Bl(d))}function u(h,d){Tt(h.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(d)})`)}return ug(c,f,u,r)}function xe(r,c){if(r===!1||r===null||typeof r>"u")throw new Error(c)}function Tt(r,c){if(!r){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function og(){return Math.random().toString(36).substring(2,10)}function Ph(r,c){return{usr:r.state,key:r.key,idx:c}}function Nu(r,c,f=null,u){return{pathname:typeof r=="string"?r:r.pathname,search:"",hash:"",...typeof c=="string"?Vn(c):c,state:f,key:c&&c.key||u||og()}}function Bl({pathname:r="/",search:c="",hash:f=""}){return c&&c!=="?"&&(r+=c.charAt(0)==="?"?c:"?"+c),f&&f!=="#"&&(r+=f.charAt(0)==="#"?f:"#"+f),r}function Vn(r){let c={};if(r){let f=r.indexOf("#");f>=0&&(c.hash=r.substring(f),r=r.substring(0,f));let u=r.indexOf("?");u>=0&&(c.search=r.substring(u),r=r.substring(0,u)),r&&(c.pathname=r)}return c}function ug(r,c,f,u={}){let{window:h=document.defaultView,v5Compat:d=!1}=u,w=h.history,T="POP",v=null,y=E();y==null&&(y=0,w.replaceState({...w.state,idx:y},""));function E(){return(w.state||{idx:null}).idx}function L(){T="POP";let X=E(),B=X==null?null:X-y;y=X,v&&v({action:T,location:Y.location,delta:B})}function O(X,B){T="PUSH";let Z=Nu(Y.location,X,B);f&&f(Z,X),y=E()+1;let N=Ph(Z,y),te=Y.createHref(Z);try{w.pushState(N,"",te)}catch(K){if(K instanceof DOMException&&K.name==="DataCloneError")throw K;h.location.assign(te)}d&&v&&v({action:T,location:Y.location,delta:1})}function q(X,B){T="REPLACE";let Z=Nu(Y.location,X,B);f&&f(Z,X),y=E();let N=Ph(Z,y),te=Y.createHref(Z);w.replaceState(N,"",te),d&&v&&v({action:T,location:Y.location,delta:0})}function z(X){return sg(X)}let Y={get action(){return T},get location(){return r(h,w)},listen(X){if(v)throw new Error("A history only accepts one active listener");return h.addEventListener($h,L),v=X,()=>{h.removeEventListener($h,L),v=null}},createHref(X){return c(h,X)},createURL:z,encodeLocation(X){let B=z(X);return{pathname:B.pathname,search:B.search,hash:B.hash}},push:O,replace:q,go(X){return w.go(X)}};return Y}function sg(r,c=!1){let f="http://localhost";typeof window<"u"&&(f=window.location.origin!=="null"?window.location.origin:window.location.href),xe(f,"No window.location.(origin|href) available to create URL");let u=typeof r=="string"?r:Bl(r);return u=u.replace(/ $/,"%20"),!c&&u.startsWith("//")&&(u=f+u),new URL(u,f)}function od(r,c,f="/"){return cg(r,c,f,!1)}function cg(r,c,f,u){let h=typeof c=="string"?Vn(c):c,d=$t(h.pathname||"/",f);if(d==null)return null;let w=ud(r);fg(w);let T=null;for(let v=0;T==null&&v<w.length;++v){let y=Tg(d);T=wg(w[v],y,u)}return T}function ud(r,c=[],f=[],u=""){let h=(d,w,T)=>{let v={relativePath:T===void 0?d.path||"":T,caseSensitive:d.caseSensitive===!0,childrenIndex:w,route:d};v.relativePath.startsWith("/")&&(xe(v.relativePath.startsWith(u),`Absolute route path "${v.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(u.length));let y=Ft([u,v.relativePath]),E=f.concat(v);d.children&&d.children.length>0&&(xe(d.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${y}".`),ud(d.children,c,E,y)),!(d.path==null&&!d.index)&&c.push({path:y,score:vg(y,d.index),routesMeta:E})};return r.forEach((d,w)=>{var T;if(d.path===""||!((T=d.path)!=null&&T.includes("?")))h(d,w);else for(let v of sd(d.path))h(d,w,v)}),c}function sd(r){let c=r.split("/");if(c.length===0)return[];let[f,...u]=c,h=f.endsWith("?"),d=f.replace(/\?$/,"");if(u.length===0)return h?[d,""]:[d];let w=sd(u.join("/")),T=[];return T.push(...w.map(v=>v===""?d:[d,v].join("/"))),h&&T.push(...w),T.map(v=>r.startsWith("/")&&v===""?"/":v)}function fg(r){r.sort((c,f)=>c.score!==f.score?f.score-c.score:bg(c.routesMeta.map(u=>u.childrenIndex),f.routesMeta.map(u=>u.childrenIndex)))}var hg=/^:[\w-]+$/,dg=3,yg=2,mg=1,gg=10,pg=-2,ed=r=>r==="*";function vg(r,c){let f=r.split("/"),u=f.length;return f.some(ed)&&(u+=pg),c&&(u+=yg),f.filter(h=>!ed(h)).reduce((h,d)=>h+(hg.test(d)?dg:d===""?mg:gg),u)}function bg(r,c){return r.length===c.length&&r.slice(0,-1).every((u,h)=>u===c[h])?r[r.length-1]-c[c.length-1]:0}function wg(r,c,f=!1){let{routesMeta:u}=r,h={},d="/",w=[];for(let T=0;T<u.length;++T){let v=u[T],y=T===u.length-1,E=d==="/"?c:c.slice(d.length)||"/",L=ur({path:v.relativePath,caseSensitive:v.caseSensitive,end:y},E),O=v.route;if(!L&&y&&f&&!u[u.length-1].route.index&&(L=ur({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},E)),!L)return null;Object.assign(h,L.params),w.push({params:h,pathname:Ft([d,L.pathname]),pathnameBase:Ag(Ft([d,L.pathnameBase])),route:O}),L.pathnameBase!=="/"&&(d=Ft([d,L.pathnameBase]))}return w}function ur(r,c){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[f,u]=Sg(r.path,r.caseSensitive,r.end),h=c.match(f);if(!h)return null;let d=h[0],w=d.replace(/(.)\/+$/,"$1"),T=h.slice(1);return{params:u.reduce((y,{paramName:E,isOptional:L},O)=>{if(E==="*"){let z=T[O]||"";w=d.slice(0,d.length-z.length).replace(/(.)\/+$/,"$1")}const q=T[O];return L&&!q?y[E]=void 0:y[E]=(q||"").replace(/%2F/g,"/"),y},{}),pathname:d,pathnameBase:w,pattern:r}}function Sg(r,c=!1,f=!0){Tt(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${r}" will be treated as if it were "${r.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/,"/*")}".`);let u=[],h="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(w,T,v)=>(u.push({paramName:T,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)"));return r.endsWith("*")?(u.push({paramName:"*"}),h+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):f?h+="\\/*$":r!==""&&r!=="/"&&(h+="(?:(?=\\/|$))"),[new RegExp(h,c?void 0:"i"),u]}function Tg(r){try{return r.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return Tt(!1,`The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),r}}function $t(r,c){if(c==="/")return r;if(!r.toLowerCase().startsWith(c.toLowerCase()))return null;let f=c.endsWith("/")?c.length-1:c.length,u=r.charAt(f);return u&&u!=="/"?null:r.slice(f)||"/"}function xg(r,c="/"){let{pathname:f,search:u="",hash:h=""}=typeof r=="string"?Vn(r):r;return{pathname:f?f.startsWith("/")?f:kg(f,c):c,search:Cg(u),hash:Dg(h)}}function kg(r,c){let f=c.replace(/\/+$/,"").split("/");return r.split("/").forEach(h=>{h===".."?f.length>1&&f.pop():h!=="."&&f.push(h)}),f.length>1?f.join("/"):"/"}function ju(r,c,f,u){return`Cannot include a '${r}' character in a manually specified \`to.${c}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${f}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Eg(r){return r.filter((c,f)=>f===0||c.route.path&&c.route.path.length>0)}function cd(r){let c=Eg(r);return c.map((f,u)=>u===c.length-1?f.pathname:f.pathnameBase)}function fd(r,c,f,u=!1){let h;typeof r=="string"?h=Vn(r):(h={...r},xe(!h.pathname||!h.pathname.includes("?"),ju("?","pathname","search",h)),xe(!h.pathname||!h.pathname.includes("#"),ju("#","pathname","hash",h)),xe(!h.search||!h.search.includes("#"),ju("#","search","hash",h)));let d=r===""||h.pathname==="",w=d?"/":h.pathname,T;if(w==null)T=f;else{let L=c.length-1;if(!u&&w.startsWith("..")){let O=w.split("/");for(;O[0]==="..";)O.shift(),L-=1;h.pathname=O.join("/")}T=L>=0?c[L]:"/"}let v=xg(h,T),y=w&&w!=="/"&&w.endsWith("/"),E=(d||w===".")&&f.endsWith("/");return!v.pathname.endsWith("/")&&(y||E)&&(v.pathname+="/"),v}var Ft=r=>r.join("/").replace(/\/\/+/g,"/"),Ag=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),Cg=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,Dg=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r;function Ug(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}var hd=["POST","PUT","PATCH","DELETE"];new Set(hd);var Og=["GET",...hd];new Set(Og);var za=D.createContext(null);za.displayName="DataRouter";var cr=D.createContext(null);cr.displayName="DataRouterState";var dd=D.createContext({isTransitioning:!1});dd.displayName="ViewTransition";var Rg=D.createContext(new Map);Rg.displayName="Fetchers";var Mg=D.createContext(null);Mg.displayName="Await";var Mt=D.createContext(null);Mt.displayName="Navigation";var Gl=D.createContext(null);Gl.displayName="Location";var _t=D.createContext({outlet:null,matches:[],isDataRoute:!1});_t.displayName="Route";var Yu=D.createContext(null);Yu.displayName="RouteError";function _g(r,{relative:c}={}){xe(Hl(),"useHref() may be used only in the context of a <Router> component.");let{basename:f,navigator:u}=D.useContext(Mt),{hash:h,pathname:d,search:w}=Yl(r,{relative:c}),T=d;return f!=="/"&&(T=d==="/"?f:Ft([f,d])),u.createHref({pathname:T,search:w,hash:h})}function Hl(){return D.useContext(Gl)!=null}function zt(){return xe(Hl(),"useLocation() may be used only in the context of a <Router> component."),D.useContext(Gl).location}var yd="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function md(r){D.useContext(Mt).static||D.useLayoutEffect(r)}function gd(){let{isDataRoute:r}=D.useContext(_t);return r?Kg():zg()}function zg(){xe(Hl(),"useNavigate() may be used only in the context of a <Router> component.");let r=D.useContext(za),{basename:c,navigator:f}=D.useContext(Mt),{matches:u}=D.useContext(_t),{pathname:h}=zt(),d=JSON.stringify(cd(u)),w=D.useRef(!1);return md(()=>{w.current=!0}),D.useCallback((v,y={})=>{if(Tt(w.current,yd),!w.current)return;if(typeof v=="number"){f.go(v);return}let E=fd(v,JSON.parse(d),h,y.relative==="path");r==null&&c!=="/"&&(E.pathname=E.pathname==="/"?c:Ft([c,E.pathname])),(y.replace?f.replace:f.push)(E,y.state,y)},[c,f,d,h,r])}D.createContext(null);function jg(){let{matches:r}=D.useContext(_t),c=r[r.length-1];return c?c.params:{}}function Yl(r,{relative:c}={}){let{matches:f}=D.useContext(_t),{pathname:u}=zt(),h=JSON.stringify(cd(f));return D.useMemo(()=>fd(r,JSON.parse(h),u,c==="path"),[r,h,u,c])}function Lg(r,c){return pd(r,c)}function pd(r,c,f,u){var B;xe(Hl(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:h}=D.useContext(Mt),{matches:d}=D.useContext(_t),w=d[d.length-1],T=w?w.params:{},v=w?w.pathname:"/",y=w?w.pathnameBase:"/",E=w&&w.route;{let Z=E&&E.path||"";vd(v,!E||Z.endsWith("*")||Z.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${Z}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${Z}"> to <Route path="${Z==="/"?"*":`${Z}/*`}">.`)}let L=zt(),O;if(c){let Z=typeof c=="string"?Vn(c):c;xe(y==="/"||((B=Z.pathname)==null?void 0:B.startsWith(y)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${y}" but pathname "${Z.pathname}" was given in the \`location\` prop.`),O=Z}else O=L;let q=O.pathname||"/",z=q;if(y!=="/"){let Z=y.replace(/^\//,"").split("/");z="/"+q.replace(/^\//,"").split("/").slice(Z.length).join("/")}let Y=od(r,{pathname:z});Tt(E||Y!=null,`No routes matched location "${O.pathname}${O.search}${O.hash}" `),Tt(Y==null||Y[Y.length-1].route.element!==void 0||Y[Y.length-1].route.Component!==void 0||Y[Y.length-1].route.lazy!==void 0,`Matched leaf route at location "${O.pathname}${O.search}${O.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let X=Yg(Y&&Y.map(Z=>Object.assign({},Z,{params:Object.assign({},T,Z.params),pathname:Ft([y,h.encodeLocation?h.encodeLocation(Z.pathname).pathname:Z.pathname]),pathnameBase:Z.pathnameBase==="/"?y:Ft([y,h.encodeLocation?h.encodeLocation(Z.pathnameBase).pathname:Z.pathnameBase])})),d,f,u);return c&&X?D.createElement(Gl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...O},navigationType:"POP"}},X):X}function Ng(){let r=Vg(),c=Ug(r)?`${r.status} ${r.statusText}`:r instanceof Error?r.message:JSON.stringify(r),f=r instanceof Error?r.stack:null,u="rgba(200,200,200, 0.5)",h={padding:"0.5rem",backgroundColor:u},d={padding:"2px 4px",backgroundColor:u},w=null;return console.error("Error handled by React Router default ErrorBoundary:",r),w=D.createElement(D.Fragment,null,D.createElement("p",null,"💿 Hey developer 👋"),D.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",D.createElement("code",{style:d},"ErrorBoundary")," or"," ",D.createElement("code",{style:d},"errorElement")," prop on your route.")),D.createElement(D.Fragment,null,D.createElement("h2",null,"Unexpected Application Error!"),D.createElement("h3",{style:{fontStyle:"italic"}},c),f?D.createElement("pre",{style:h},f):null,w)}var Bg=D.createElement(Ng,null),Gg=class extends D.Component{constructor(r){super(r),this.state={location:r.location,revalidation:r.revalidation,error:r.error}}static getDerivedStateFromError(r){return{error:r}}static getDerivedStateFromProps(r,c){return c.location!==r.location||c.revalidation!=="idle"&&r.revalidation==="idle"?{error:r.error,location:r.location,revalidation:r.revalidation}:{error:r.error!==void 0?r.error:c.error,location:c.location,revalidation:r.revalidation||c.revalidation}}componentDidCatch(r,c){console.error("React Router caught the following error during render",r,c)}render(){return this.state.error!==void 0?D.createElement(_t.Provider,{value:this.props.routeContext},D.createElement(Yu.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Hg({routeContext:r,match:c,children:f}){let u=D.useContext(za);return u&&u.static&&u.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=c.route.id),D.createElement(_t.Provider,{value:r},f)}function Yg(r,c=[],f=null,u=null){if(r==null){if(!f)return null;if(f.errors)r=f.matches;else if(c.length===0&&!f.initialized&&f.matches.length>0)r=f.matches;else return null}let h=r,d=f==null?void 0:f.errors;if(d!=null){let v=h.findIndex(y=>y.route.id&&(d==null?void 0:d[y.route.id])!==void 0);xe(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),h=h.slice(0,Math.min(h.length,v+1))}let w=!1,T=-1;if(f)for(let v=0;v<h.length;v++){let y=h[v];if((y.route.HydrateFallback||y.route.hydrateFallbackElement)&&(T=v),y.route.id){let{loaderData:E,errors:L}=f,O=y.route.loader&&!E.hasOwnProperty(y.route.id)&&(!L||L[y.route.id]===void 0);if(y.route.lazy||O){w=!0,T>=0?h=h.slice(0,T+1):h=[h[0]];break}}}return h.reduceRight((v,y,E)=>{let L,O=!1,q=null,z=null;f&&(L=d&&y.route.id?d[y.route.id]:void 0,q=y.route.errorElement||Bg,w&&(T<0&&E===0?(vd("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),O=!0,z=null):T===E&&(O=!0,z=y.route.hydrateFallbackElement||null)));let Y=c.concat(h.slice(0,E+1)),X=()=>{let B;return L?B=q:O?B=z:y.route.Component?B=D.createElement(y.route.Component,null):y.route.element?B=y.route.element:B=v,D.createElement(Hg,{match:y,routeContext:{outlet:v,matches:Y,isDataRoute:f!=null},children:B})};return f&&(y.route.ErrorBoundary||y.route.errorElement||E===0)?D.createElement(Gg,{location:f.location,revalidation:f.revalidation,component:q,error:L,children:X(),routeContext:{outlet:null,matches:Y,isDataRoute:!0}}):X()},null)}function qu(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function qg(r){let c=D.useContext(za);return xe(c,qu(r)),c}function Xg(r){let c=D.useContext(cr);return xe(c,qu(r)),c}function Qg(r){let c=D.useContext(_t);return xe(c,qu(r)),c}function Xu(r){let c=Qg(r),f=c.matches[c.matches.length-1];return xe(f.route.id,`${r} can only be used on routes that contain a unique "id"`),f.route.id}function Zg(){return Xu("useRouteId")}function Vg(){var u;let r=D.useContext(Yu),c=Xg("useRouteError"),f=Xu("useRouteError");return r!==void 0?r:(u=c.errors)==null?void 0:u[f]}function Kg(){let{router:r}=qg("useNavigate"),c=Xu("useNavigate"),f=D.useRef(!1);return md(()=>{f.current=!0}),D.useCallback(async(h,d={})=>{Tt(f.current,yd),f.current&&(typeof h=="number"?r.navigate(h):await r.navigate(h,{fromRouteId:c,...d}))},[r,c])}var td={};function vd(r,c,f){!c&&!td[r]&&(td[r]=!0,Tt(!1,f))}D.memo(Wg);function Wg({routes:r,future:c,state:f}){return pd(r,void 0,f,c)}function It(r){xe(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Jg({basename:r="/",children:c=null,location:f,navigationType:u="POP",navigator:h,static:d=!1}){xe(!Hl(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let w=r.replace(/^\/*/,"/"),T=D.useMemo(()=>({basename:w,navigator:h,static:d,future:{}}),[w,h,d]);typeof f=="string"&&(f=Vn(f));let{pathname:v="/",search:y="",hash:E="",state:L=null,key:O="default"}=f,q=D.useMemo(()=>{let z=$t(v,w);return z==null?null:{location:{pathname:z,search:y,hash:E,state:L,key:O},navigationType:u}},[w,v,y,E,L,O,u]);return Tt(q!=null,`<Router basename="${w}"> is not able to match the URL "${v}${y}${E}" because it does not start with the basename, so the <Router> won't render anything.`),q==null?null:D.createElement(Mt.Provider,{value:T},D.createElement(Gl.Provider,{children:c,value:q}))}function Ig({children:r,location:c}){return Lg(Bu(r),c)}function Bu(r,c=[]){let f=[];return D.Children.forEach(r,(u,h)=>{if(!D.isValidElement(u))return;let d=[...c,h];if(u.type===D.Fragment){f.push.apply(f,Bu(u.props.children,d));return}xe(u.type===It,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),xe(!u.props.index||!u.props.children,"An index route cannot have child routes.");let w={id:u.props.id||d.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(w.children=Bu(u.props.children,d)),f.push(w)}),f}var rr="get",or="application/x-www-form-urlencoded";function fr(r){return r!=null&&typeof r.tagName=="string"}function Fg(r){return fr(r)&&r.tagName.toLowerCase()==="button"}function $g(r){return fr(r)&&r.tagName.toLowerCase()==="form"}function Pg(r){return fr(r)&&r.tagName.toLowerCase()==="input"}function ep(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function tp(r,c){return r.button===0&&(!c||c==="_self")&&!ep(r)}function Gu(r=""){return new URLSearchParams(typeof r=="string"||Array.isArray(r)||r instanceof URLSearchParams?r:Object.keys(r).reduce((c,f)=>{let u=r[f];return c.concat(Array.isArray(u)?u.map(h=>[f,h]):[[f,u]])},[]))}function np(r,c){let f=Gu(r);return c&&c.forEach((u,h)=>{f.has(h)||c.getAll(h).forEach(d=>{f.append(h,d)})}),f}var lr=null;function ap(){if(lr===null)try{new FormData(document.createElement("form"),0),lr=!1}catch{lr=!0}return lr}var lp=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Lu(r){return r!=null&&!lp.has(r)?(Tt(!1,`"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${or}"`),null):r}function ip(r,c){let f,u,h,d,w;if($g(r)){let T=r.getAttribute("action");u=T?$t(T,c):null,f=r.getAttribute("method")||rr,h=Lu(r.getAttribute("enctype"))||or,d=new FormData(r)}else if(Fg(r)||Pg(r)&&(r.type==="submit"||r.type==="image")){let T=r.form;if(T==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let v=r.getAttribute("formaction")||T.getAttribute("action");if(u=v?$t(v,c):null,f=r.getAttribute("formmethod")||T.getAttribute("method")||rr,h=Lu(r.getAttribute("formenctype"))||Lu(T.getAttribute("enctype"))||or,d=new FormData(T,r),!ap()){let{name:y,type:E,value:L}=r;if(E==="image"){let O=y?`${y}.`:"";d.append(`${O}x`,"0"),d.append(`${O}y`,"0")}else y&&d.append(y,L)}}else{if(fr(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');f=rr,u=null,h=or,w=r}return d&&h==="text/plain"&&(w=d,d=void 0),{action:u,method:f.toLowerCase(),encType:h,formData:d,body:w}}function Qu(r,c){if(r===!1||r===null||typeof r>"u")throw new Error(c)}async function rp(r,c){if(r.id in c)return c[r.id];try{let f=await import(r.module);return c[r.id]=f,f}catch(f){return console.error(`Error loading route module \`${r.module}\`, reloading page...`),console.error(f),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function op(r){return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}async function up(r,c,f){let u=await Promise.all(r.map(async h=>{let d=c.routes[h.route.id];if(d){let w=await rp(d,f);return w.links?w.links():[]}return[]}));return hp(u.flat(1).filter(op).filter(h=>h.rel==="stylesheet"||h.rel==="preload").map(h=>h.rel==="stylesheet"?{...h,rel:"prefetch",as:"style"}:{...h,rel:"prefetch"}))}function nd(r,c,f,u,h,d){let w=(v,y)=>f[y]?v.route.id!==f[y].route.id:!0,T=(v,y)=>{var E;return f[y].pathname!==v.pathname||((E=f[y].route.path)==null?void 0:E.endsWith("*"))&&f[y].params["*"]!==v.params["*"]};return d==="assets"?c.filter((v,y)=>w(v,y)||T(v,y)):d==="data"?c.filter((v,y)=>{var L;let E=u.routes[v.route.id];if(!E||!E.hasLoader)return!1;if(w(v,y)||T(v,y))return!0;if(v.route.shouldRevalidate){let O=v.route.shouldRevalidate({currentUrl:new URL(h.pathname+h.search+h.hash,window.origin),currentParams:((L=f[0])==null?void 0:L.params)||{},nextUrl:new URL(r,window.origin),nextParams:v.params,defaultShouldRevalidate:!0});if(typeof O=="boolean")return O}return!0}):[]}function sp(r,c,{includeHydrateFallback:f}={}){return cp(r.map(u=>{let h=c.routes[u.route.id];if(!h)return[];let d=[h.module];return h.clientActionModule&&(d=d.concat(h.clientActionModule)),h.clientLoaderModule&&(d=d.concat(h.clientLoaderModule)),f&&h.hydrateFallbackModule&&(d=d.concat(h.hydrateFallbackModule)),h.imports&&(d=d.concat(h.imports)),d}).flat(1))}function cp(r){return[...new Set(r)]}function fp(r){let c={},f=Object.keys(r).sort();for(let u of f)c[u]=r[u];return c}function hp(r,c){let f=new Set;return new Set(c),r.reduce((u,h)=>{let d=JSON.stringify(fp(h));return f.has(d)||(f.add(d),u.push({key:d,link:h})),u},[])}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var dp=new Set([100,101,204,205]);function yp(r,c){let f=typeof r=="string"?new URL(r,typeof window>"u"?"server://singlefetch/":window.location.origin):r;return f.pathname==="/"?f.pathname="_root.data":c&&$t(f.pathname,c)==="/"?f.pathname=`${c.replace(/\/$/,"")}/_root.data`:f.pathname=`${f.pathname.replace(/\/$/,"")}.data`,f}function bd(){let r=D.useContext(za);return Qu(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}function mp(){let r=D.useContext(cr);return Qu(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}var Zu=D.createContext(void 0);Zu.displayName="FrameworkContext";function wd(){let r=D.useContext(Zu);return Qu(r,"You must render this element inside a <HydratedRouter> element"),r}function gp(r,c){let f=D.useContext(Zu),[u,h]=D.useState(!1),[d,w]=D.useState(!1),{onFocus:T,onBlur:v,onMouseEnter:y,onMouseLeave:E,onTouchStart:L}=c,O=D.useRef(null);D.useEffect(()=>{if(r==="render"&&w(!0),r==="viewport"){let Y=B=>{B.forEach(Z=>{w(Z.isIntersecting)})},X=new IntersectionObserver(Y,{threshold:.5});return O.current&&X.observe(O.current),()=>{X.disconnect()}}},[r]),D.useEffect(()=>{if(u){let Y=setTimeout(()=>{w(!0)},100);return()=>{clearTimeout(Y)}}},[u]);let q=()=>{h(!0)},z=()=>{h(!1),w(!1)};return f?r!=="intent"?[d,O,{}]:[d,O,{onFocus:jl(T,q),onBlur:jl(v,z),onMouseEnter:jl(y,q),onMouseLeave:jl(E,z),onTouchStart:jl(L,q)}]:[!1,O,{}]}function jl(r,c){return f=>{r&&r(f),f.defaultPrevented||c(f)}}function pp({page:r,...c}){let{router:f}=bd(),u=D.useMemo(()=>od(f.routes,r,f.basename),[f.routes,r,f.basename]);return u?D.createElement(bp,{page:r,matches:u,...c}):null}function vp(r){let{manifest:c,routeModules:f}=wd(),[u,h]=D.useState([]);return D.useEffect(()=>{let d=!1;return up(r,c,f).then(w=>{d||h(w)}),()=>{d=!0}},[r,c,f]),u}function bp({page:r,matches:c,...f}){let u=zt(),{manifest:h,routeModules:d}=wd(),{basename:w}=bd(),{loaderData:T,matches:v}=mp(),y=D.useMemo(()=>nd(r,c,v,h,u,"data"),[r,c,v,h,u]),E=D.useMemo(()=>nd(r,c,v,h,u,"assets"),[r,c,v,h,u]),L=D.useMemo(()=>{if(r===u.pathname+u.search+u.hash)return[];let z=new Set,Y=!1;if(c.forEach(B=>{var N;let Z=h.routes[B.route.id];!Z||!Z.hasLoader||(!y.some(te=>te.route.id===B.route.id)&&B.route.id in T&&((N=d[B.route.id])!=null&&N.shouldRevalidate)||Z.hasClientLoader?Y=!0:z.add(B.route.id))}),z.size===0)return[];let X=yp(r,w);return Y&&z.size>0&&X.searchParams.set("_routes",c.filter(B=>z.has(B.route.id)).map(B=>B.route.id).join(",")),[X.pathname+X.search]},[w,T,u,h,y,c,r,d]),O=D.useMemo(()=>sp(E,h),[E,h]),q=vp(E);return D.createElement(D.Fragment,null,L.map(z=>D.createElement("link",{key:z,rel:"prefetch",as:"fetch",href:z,...f})),O.map(z=>D.createElement("link",{key:z,rel:"modulepreload",href:z,...f})),q.map(({key:z,link:Y})=>D.createElement("link",{key:z,...Y})))}function wp(...r){return c=>{r.forEach(f=>{typeof f=="function"?f(c):f!=null&&(f.current=c)})}}var Sd=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Sd&&(window.__reactRouterVersion="7.6.2")}catch{}function Sp({basename:r,children:c,window:f}){let u=D.useRef();u.current==null&&(u.current=rg({window:f,v5Compat:!0}));let h=u.current,[d,w]=D.useState({action:h.action,location:h.location}),T=D.useCallback(v=>{D.startTransition(()=>w(v))},[w]);return D.useLayoutEffect(()=>h.listen(T),[h,T]),D.createElement(Jg,{basename:r,children:c,location:d.location,navigationType:d.action,navigator:h})}var Td=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ce=D.forwardRef(function({onClick:c,discover:f="render",prefetch:u="none",relative:h,reloadDocument:d,replace:w,state:T,target:v,to:y,preventScrollReset:E,viewTransition:L,...O},q){let{basename:z}=D.useContext(Mt),Y=typeof y=="string"&&Td.test(y),X,B=!1;if(typeof y=="string"&&Y&&(X=y,Sd))try{let be=new URL(window.location.href),Je=y.startsWith("//")?new URL(be.protocol+y):new URL(y),ht=$t(Je.pathname,z);Je.origin===be.origin&&ht!=null?y=ht+Je.search+Je.hash:B=!0}catch{Tt(!1,`<Link to="${y}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let Z=_g(y,{relative:h}),[N,te,K]=gp(u,O),Re=Ep(y,{replace:w,state:T,target:v,preventScrollReset:E,relative:h,viewTransition:L});function ke(be){c&&c(be),be.defaultPrevented||Re(be)}let De=D.createElement("a",{...O,...K,href:X||Z,onClick:B||d?c:ke,ref:wp(q,te),target:v,"data-discover":!Y&&f==="render"?"true":void 0});return N&&!Y?D.createElement(D.Fragment,null,De,D.createElement(pp,{page:Z})):De});Ce.displayName="Link";var Tp=D.forwardRef(function({"aria-current":c="page",caseSensitive:f=!1,className:u="",end:h=!1,style:d,to:w,viewTransition:T,children:v,...y},E){let L=Yl(w,{relative:y.relative}),O=zt(),q=D.useContext(cr),{navigator:z,basename:Y}=D.useContext(Mt),X=q!=null&&Rp(L)&&T===!0,B=z.encodeLocation?z.encodeLocation(L).pathname:L.pathname,Z=O.pathname,N=q&&q.navigation&&q.navigation.location?q.navigation.location.pathname:null;f||(Z=Z.toLowerCase(),N=N?N.toLowerCase():null,B=B.toLowerCase()),N&&Y&&(N=$t(N,Y)||N);const te=B!=="/"&&B.endsWith("/")?B.length-1:B.length;let K=Z===B||!h&&Z.startsWith(B)&&Z.charAt(te)==="/",Re=N!=null&&(N===B||!h&&N.startsWith(B)&&N.charAt(B.length)==="/"),ke={isActive:K,isPending:Re,isTransitioning:X},De=K?c:void 0,be;typeof u=="function"?be=u(ke):be=[u,K?"active":null,Re?"pending":null,X?"transitioning":null].filter(Boolean).join(" ");let Je=typeof d=="function"?d(ke):d;return D.createElement(Ce,{...y,"aria-current":De,className:be,ref:E,style:Je,to:w,viewTransition:T},typeof v=="function"?v(ke):v)});Tp.displayName="NavLink";var xp=D.forwardRef(({discover:r="render",fetcherKey:c,navigate:f,reloadDocument:u,replace:h,state:d,method:w=rr,action:T,onSubmit:v,relative:y,preventScrollReset:E,viewTransition:L,...O},q)=>{let z=Up(),Y=Op(T,{relative:y}),X=w.toLowerCase()==="get"?"get":"post",B=typeof T=="string"&&Td.test(T),Z=N=>{if(v&&v(N),N.defaultPrevented)return;N.preventDefault();let te=N.nativeEvent.submitter,K=(te==null?void 0:te.getAttribute("formmethod"))||w;z(te||N.currentTarget,{fetcherKey:c,method:K,navigate:f,replace:h,state:d,relative:y,preventScrollReset:E,viewTransition:L})};return D.createElement("form",{ref:q,method:X,action:Y,onSubmit:u?v:Z,...O,"data-discover":!B&&r==="render"?"true":void 0})});xp.displayName="Form";function kp(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function xd(r){let c=D.useContext(za);return xe(c,kp(r)),c}function Ep(r,{target:c,replace:f,state:u,preventScrollReset:h,relative:d,viewTransition:w}={}){let T=gd(),v=zt(),y=Yl(r,{relative:d});return D.useCallback(E=>{if(tp(E,c)){E.preventDefault();let L=f!==void 0?f:Bl(v)===Bl(y);T(r,{replace:L,state:u,preventScrollReset:h,relative:d,viewTransition:w})}},[v,T,y,f,u,c,r,h,d,w])}function Ap(r){Tt(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let c=D.useRef(Gu(r)),f=D.useRef(!1),u=zt(),h=D.useMemo(()=>np(u.search,f.current?null:c.current),[u.search]),d=gd(),w=D.useCallback((T,v)=>{const y=Gu(typeof T=="function"?T(h):T);f.current=!0,d("?"+y,v)},[d,h]);return[h,w]}var Cp=0,Dp=()=>`__${String(++Cp)}__`;function Up(){let{router:r}=xd("useSubmit"),{basename:c}=D.useContext(Mt),f=Zg();return D.useCallback(async(u,h={})=>{let{action:d,method:w,encType:T,formData:v,body:y}=ip(u,c);if(h.navigate===!1){let E=h.fetcherKey||Dp();await r.fetch(E,f,h.action||d,{preventScrollReset:h.preventScrollReset,formData:v,body:y,formMethod:h.method||w,formEncType:h.encType||T,flushSync:h.flushSync})}else await r.navigate(h.action||d,{preventScrollReset:h.preventScrollReset,formData:v,body:y,formMethod:h.method||w,formEncType:h.encType||T,replace:h.replace,state:h.state,fromRouteId:f,flushSync:h.flushSync,viewTransition:h.viewTransition})},[r,c,f])}function Op(r,{relative:c}={}){let{basename:f}=D.useContext(Mt),u=D.useContext(_t);xe(u,"useFormAction must be used inside a RouteContext");let[h]=u.matches.slice(-1),d={...Yl(r||".",{relative:c})},w=zt();if(r==null){d.search=w.search;let T=new URLSearchParams(d.search),v=T.getAll("index");if(v.some(E=>E==="")){T.delete("index"),v.filter(L=>L).forEach(L=>T.append("index",L));let E=T.toString();d.search=E?`?${E}`:""}}return(!r||r===".")&&h.route.index&&(d.search=d.search?d.search.replace(/^\?/,"?index&"):"?index"),f!=="/"&&(d.pathname=d.pathname==="/"?f:Ft([f,d.pathname])),Bl(d)}function Rp(r,c={}){let f=D.useContext(dd);xe(f!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=xd("useViewTransitionState"),h=Yl(r,{relative:c.relative});if(!f.isTransitioning)return!1;let d=$t(f.currentLocation.pathname,u)||f.currentLocation.pathname,w=$t(f.nextLocation.pathname,u)||f.nextLocation.pathname;return ur(h.pathname,w)!=null||ur(h.pathname,d)!=null}[...dp];const Mp="modulepreload",_p=function(r){return"/GhillieStudios/"+r},ad={},zp=function(c,f,u){let h=Promise.resolve();if(f&&f.length>0){let w=function(y){return Promise.all(y.map(E=>Promise.resolve(E).then(L=>({status:"fulfilled",value:L}),L=>({status:"rejected",reason:L}))))};document.getElementsByTagName("link");const T=document.querySelector("meta[property=csp-nonce]"),v=(T==null?void 0:T.nonce)||(T==null?void 0:T.getAttribute("nonce"));h=w(f.map(y=>{if(y=_p(y),y in ad)return;ad[y]=!0;const E=y.endsWith(".css"),L=E?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${L}`))return;const O=document.createElement("link");if(O.rel=E?"stylesheet":Mp,E||(O.as="script"),O.crossOrigin="",O.href=y,v&&O.setAttribute("nonce",v),document.head.appendChild(O),E)return new Promise((q,z)=>{O.addEventListener("load",q),O.addEventListener("error",()=>z(new Error(`Unable to preload CSS for ${y}`)))})}))}function d(w){const T=new Event("vite:preloadError",{cancelable:!0});if(T.payload=w,window.dispatchEvent(T),!T.defaultPrevented)throw w}return h.then(w=>{for(const T of w||[])T.status==="rejected"&&d(T.reason);return c().catch(d)})};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Lp=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(c,f,u)=>u?u.toUpperCase():f.toLowerCase()),ld=r=>{const c=Lp(r);return c.charAt(0).toUpperCase()+c.slice(1)},kd=(...r)=>r.filter((c,f,u)=>!!c&&c.trim()!==""&&u.indexOf(c)===f).join(" ").trim(),Np=r=>{for(const c in r)if(c.startsWith("aria-")||c==="role"||c==="title")return!0};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=D.forwardRef(({color:r="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:u,className:h="",children:d,iconNode:w,...T},v)=>D.createElement("svg",{ref:v,...Bp,width:c,height:c,stroke:r,strokeWidth:u?Number(f)*24/Number(c):f,className:kd("lucide",h),...!d&&!Np(T)&&{"aria-hidden":"true"},...T},[...w.map(([y,E])=>D.createElement(y,E)),...Array.isArray(d)?d:[d]]));/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=(r,c)=>{const f=D.forwardRef(({className:u,...h},d)=>D.createElement(Gp,{ref:d,iconNode:c,className:kd(`lucide-${jp(ld(r))}`,`lucide-${r}`,u),...h}));return f.displayName=ld(r),f};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Zn=We("arrow-right",Hp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Vu=We("arrow-up-right",Yp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Ll=We("book-open",qp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],Qp=We("boxes",Xp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Vp=We("check",Zp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Wp=We("copy",Kp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jp=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],Ip=We("footprints",Jp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21",key:"9csbqa"}],["path",{d:"m14 19 3 3v-5.5",key:"9ldu5r"}],["path",{d:"m17 22 3-3",key:"1nkfve"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],$p=We("image-down",Fp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]],ev=We("list-checks",Pp);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Ku=We("mail",tv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],av=We("menu",nv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],iv=We("search",lv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["line",{x1:"3",x2:"21",y1:"9",y2:"9",key:"1vqk6q"}],["line",{x1:"3",x2:"21",y1:"15",y2:"15",key:"o2sbyz"}],["line",{x1:"9",x2:"9",y1:"9",y2:"21",key:"1ib60c"}],["line",{x1:"15",x2:"15",y1:"9",y2:"21",key:"1n26ft"}]],ov=We("sheet",rv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],sv=We("sliders-horizontal",uv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=[["path",{d:"M12 4v16",key:"1654pz"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2",key:"e0r10z"}],["path",{d:"M9 20h6",key:"s66wpe"}]],fv=We("type",cv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],dv=We("x",hv),yv=`# Batch Anim Events changelog\r
\r
## [1.0.0] – Initial release\r
\r
- Finds footsteps by how the feet move, and adds events and sync markers there.\r
- Adds, copies, changes and removes events in as many animations as you like.\r
- Shows every change on a timeline before it's made.\r
- One undo step for a whole batch.\r
- Example footstep sounds.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,mv=`# Batch Anim Events\r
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
`,gv=`# Drop-In Settings Menu changelog\r
\r
## [1.0.0] – Initial release\r
\r
- A finished settings menu with pages for display, graphics, sound, controls and accessibility.\r
- Opens with one node, or with a key and no nodes.\r
- Finds the controls and sound classes of your game by itself.\r
- Players can change the keys and controller buttons of your game, with a warning when a key is already used.\r
- Settings of your own: switches, sliders and choices.\r
- A window in the editor with a live preview, six looks, and a list of what still needs work.\r
- A tool that sorts your sounds into sound classes.\r
- Example level with a small main menu.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,pv=`# Drop-In Settings Menu\r
\r
Players expect a settings menu: graphics, sound, keys they can change, help for color blindness. Building one takes weeks, and it's nobody's favorite part of making a game.\r
\r
This plugin is that menu, finished. It finds the controls and sounds of your game by itself, so there's nothing to connect. You add one node to a button, or pick a key, and it works.\r
\r
![The menu is opened in a small game, and brightness, graphics, a key and the colors are changed](docs/DropInSettings/hero.gif)\r
\r
It works with mouse, keyboard and controller, and everything the player picks is still there the next time they play.\r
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
4. Find **Drop-In Settings Menu** and click **Install to Engine**.\r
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
3. Search for **Drop-In** and tick its box.\r
4. Click **Restart Now** when Unreal asks.\r
\r
![The plugin is searched for in the Plugins window and ticked](docs/DropInSettings/enable-plugin.gif)\r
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
4. Copy the \`DropInSettings\` folder for your Unreal version into \`Plugins\`.\r
5. Open your project and turn the plugin on, as in step 2 above.\r
\r
\`\`\`text\r
MyGame/\r
├── MyGame.uproject\r
├── Content/\r
└── Plugins/\r
    └── DropInSettings/\r
        └── DropInSettings.uplugin\r
\`\`\`\r
\r
## Try it for the first time\r
\r
This takes about a minute.\r
\r
1. Go to **Tools → Settings Menu**. A window opens with your menu in it.\r
2. On the right, click **Open with F10**.\r
3. Press **Play**, click into the game, and press <kbd>F10</kbd>.\r
\r
![Open with F10 is clicked, the game is started, and F10 opens the menu](docs/DropInSettings/first-time.gif)\r
\r
That's a working settings menu. Change something, stop playing, play again, and it's still changed.\r
\r
Press <kbd>Escape</kbd> or **Back** to close the menu. While playing in the editor, <kbd>Escape</kbd> closes the menu first. Press it once more to stop playing.\r
\r
## Open it from your own menu\r
\r
Your main menu or pause menu probably has a **Settings** button. One node opens the menu from there.\r
\r
1. Open the widget with your button.\r
2. Select the button and click **+** next to **On Clicked** in the Details panel.\r
3. Drag from the white pin, search for **Open Settings Menu**, and add it.\r
4. Click **Compile**.\r
\r
![On Clicked is connected to Open Settings Menu](docs/DropInSettings/open-node.png)\r
\r
**Pause Game** stops the game while the menu is open. Turn it off for a multiplayer game. **On Closed** runs after the player has closed the menu, if you want to do something then.\r
\r
The mouse cursor, the pause and the keyboard focus go back to how they were when the menu closes.\r
\r
To take the key away again, set **Open Key** to **None** under **All options** in **Tools → Settings Menu**.\r
\r
## The Settings Menu window\r
\r
Everything you can change is in **Tools → Settings Menu**.\r
\r
![The window shows the menu on the left, and the checks and options on the right](docs/DropInSettings/window.png)\r
\r
- **The menu** on the left is the real one. Click around in it as a player would. Nothing you do there changes your project.\r
- **Is your game ready?** tells you what works, and what doesn't yet. Most problems have a button that fixes them.\r
- **What players can change** has a checkbox for each setting. Clear one to take it out of the menu.\r
- **All options** has the title, the look, the open key and settings of your own.\r
\r
The options are saved in your project's \`Config/DefaultGame.ini\`, so your team gets them too. You also find them under **Project Settings → Plugins → Drop-In Settings Menu**.\r
\r
## What players can change\r
\r
### Display\r
\r
![The display page](docs/DropInSettings/display.png)\r
\r
| Setting | What it does |\r
| --- | --- |\r
| Language | Only shown if your game is translated. |\r
| Window | Borderless, fullscreen or windowed. |\r
| Resolution | Only the ones the player's screen can show. |\r
| Brightness | Makes the game darker or lighter. |\r
| Field of view | Widens or narrows your cameras. |\r
| Frame rate limit | Stops the PC from drawing more pictures than needed. |\r
| Vertical sync | Stops the picture from tearing. |\r
\r
While the player changes the brightness, the field of view or the colors for color blindness, the background next to the list turns clear. They see your game change as they do it.\r
\r
After a new window or resolution, the menu asks if the player can still see everything. If nobody answers, it goes back by itself, so nobody gets stuck with a black screen.\r
\r
### Graphics\r
\r
![The graphics page](docs/DropInSettings/graphics.png)\r
\r
**Pick for my PC** measures the player's PC and picks what suits it. **Overall quality** changes everything below it in one go. **3D resolution** is the quickest way to a smoother game.\r
\r
Below that are the separate parts: view distance, shadows, lighting, reflections, smooth edges, textures, effects, camera effects, plants and materials. The last one is motion blur.\r
\r
Tick **Pick Graphics on First Start** in the options to measure the PC the first time your game starts. It takes a few seconds.\r
\r
### Sound\r
\r
![The sound page](docs/DropInSettings/sound.png)\r
\r
There's one main volume, and one slider for each [sound class](/docs/md/DropInSettings---DropInSettings---Docs?section=Give%20music%20and%20effects%20their%20own%20volume) in your project.\r
\r
### Controls\r
\r
![A key is selected, a new one is pressed, and the menu warns that it is already used](docs/DropInSettings/change-key.gif)\r
\r
Mouse and controller speed, inverted look, vibration, and the keys and controller buttons of your game. If the new key is already used by something else, the menu asks what to do. The key that opens the menu can't be given to a control.\r
\r
Sticks and mouse movement stay where they are. So do controller triggers that your game reads as an axis, such as **Gamepad Right Trigger Axis**.\r
\r
### Accessibility\r
\r
![The color blindness setting shifts the reds and greens of the scene](docs/DropInSettings/color-blindness.gif)\r
\r
| Setting | What it does |\r
| --- | --- |\r
| Size of text and menus | Makes your game's own widgets bigger too. |\r
| High contrast menu | Shows the settings menu in black, white and yellow. |\r
| Color blindness | Shifts colors that are hard to tell apart, in the 3D scene and in menus. |\r
| Color shift | How strong that is. |\r
| Subtitles | Turns Unreal's own subtitles on or off. Hidden until you tick it under **What players can change**. |\r
| Camera shake | From full shaking to none. |\r
\r
## Controls are found by themselves\r
\r
You don't fill in a list of keys. The menu reads them from your project:\r
\r
- **Enhanced Input**, which new projects use: every **Input Mapping Context** in your Content folder.\r
- **The old input system:** the Action and Axis Mappings in **Project Settings → Input**.\r
\r
It also finds good names. \`IA_Jump\` becomes **Jump**, and one move action with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> becomes **Move forward**, **Move left**, **Move back** and **Move right**.\r
\r
| You want to | Do this under All options |\r
| --- | --- |\r
| Use another name | Add a line to **Control Names**. Type the name the menu shows on the left and yours on the right. |\r
| Hide a control | Add the name the menu shows to **Hidden Controls**. |\r
| Leave out a whole mapping context | Add only the ones you want to **Mapping Contexts**. |\r
\r
### Show the right key in your game\r
\r
If your game says "Press E to open", that's wrong as soon as the player changes the key. **Get Key for Action** gives you the key the player uses now.\r
\r
1. Add the node **Get Key for Action** and choose your input action.\r
2. Connect **Key Name** to your text.\r
3. Do it again when the player changes something: get the **Drop In Settings Subsystem**, bind an event to **On Setting Changed**, and set the text there too.\r
\r
Turn on **Controller** to get the controller button instead.\r
\r
![When the widget starts and when a setting changes, Get Key for Action fills in the text](docs/DropInSettings/key-name.png)\r
\r
This is the graph from the example's main menu, \`WBP_ExampleMainMenu\`, so you can also open it and copy it.\r
\r
## Give music and effects their own volume\r
\r
Unreal groups sounds with **sound classes**. If a sound has none, only the main volume changes it. When that's the case, the window tells you, and helps you fix it:\r
\r
1. In **Tools → Settings Menu**, click **Sort my sounds...**.\r
2. If you have no sound classes yet, click **Make Music, Effects, Voices and Ambience**.\r
3. Check the suggestion for each sound. The plugin guesses from the name and the folder. Click **Listen** if you aren't sure.\r
4. Click **Use these**.\r
\r
![Sounds are listed with a suggested sound class for each](docs/DropInSettings/sort-sounds.gif)\r
\r
You can undo it with <kbd>Ctrl</kbd> + <kbd>Z</kbd>. Save your project afterwards, because the sounds were changed.\r
\r
A sound class called **Master**, **Main** or **Primary** gets no slider, because the main volume already does that.\r
\r
## Make it look like your game\r
\r
Click one of the looks below the preview: **Ember**, **Frost**, **Forest**, **Neon**, **Paper** or **Sharp**.\r
\r
![The looks are clicked one after another, and the preview changes](docs/DropInSettings/looks.gif)\r
\r
Then change what you like under **All options → Look**:\r
\r
| Option | What it changes |\r
| --- | --- |\r
| Accent | The color of selected rows, sliders and switches. |\r
| Text, Background, Panel | The other colors. Lower the **A** of the background to see more of your game behind it. |\r
| Background Image | A picture behind the menu. |\r
| Font | Your game's font. |\r
| Text Scale, Corner Radius | The size of the text, and how round the corners are. |\r
| Tabs on Top | Puts the pages in a row at the top. |\r
\r
**Move Sound** and **Change Sound**, under **Menu**, play as the player moves around and changes things. **Button Names** switches between A, B, X, Y and Cross, Circle, Square, Triangle.\r
\r
## Add settings of your own\r
\r
Difficulty, hints, chat size: anything your game has can be in the menu too.\r
\r
1. In **Tools → Settings Menu**, open **All options → Settings** and click **+** next to **Custom Settings**.\r
2. Type an **Id**. It's a short name without spaces, such as \`Difficulty\`. You use it in your nodes, and players never see it.\r
3. Type a **Name** and a **Description**. Those are what players see.\r
4. Choose the page under **Tab**, and the **Type**: on or off, a slider, or a choice.\r
\r
![A setting named Difficulty is added, and it shows up in the preview](docs/DropInSettings/own-setting.gif)\r
\r
### Read it in your game\r
\r
| Node | What it gives you |\r
| --- | --- |\r
| **Is Setting On** | True or false, for a switch. |\r
| **Get Setting Number** | The number of a slider, or of a choice. The first choice is 0. |\r
| **Get Setting Text** | What the menu shows, such as "Hard". |\r
| **Set Setting** | Changes a setting from your game, and saves it. |\r
| **Reset All Settings** | Puts every setting and key back. |\r
\r
Pick your setting from the list on the node.\r
\r
![Difficulty is picked on the node Get Setting Number](docs/DropInSettings/read-setting.png)\r
\r
To know the moment the player changes something, get the **Drop In Settings Subsystem** and bind an event to **On Setting Changed**. It tells you the Id and the new value.\r
\r
If your setting only sets a console variable, type its name under **Console Variable**, and you don't need any nodes.\r
\r
## Put the menu inside your own widget\r
\r
If your pause menu has its own frame and background, the settings can be a part of it.\r
\r
1. Open your widget, and search the Palette for **Settings Menu**.\r
2. Drag it in and make it as large as you want it. On a small area, the menu makes itself smaller to fit.\r
3. Tick **Transparent** to leave out its background, so yours shows.\r
4. Click **+** next to **On Back** in the Details panel, and hide the menu there.\r
\r
![A Settings Menu inside a widget, in the designer](docs/DropInSettings/widget.png)\r
\r
## Look at the example\r
\r
The plugin comes with a small level that has a main menu, music and a jumping cube.\r
\r
1. Open the Content Browser and click its **Settings** button.\r
2. Tick **Plugin Content**. It's called **Show Plugin Content** in some Unreal versions. If you installed the plugin from the launcher, tick **Engine Content** too.\r
3. Click **All** at the top of the folder list, and type \`SettingsMenuExample\` in the search box.\r
4. Open the level \`L_SettingsMenuExample\` and press **Play**.\r
\r
Press <kbd>J</kbd> to jump. Then give the jump another key in the settings: the text on the screen follows.\r
\r
The example has its own sounds and controls. They only show up in the menu while you play the example level.\r
\r
## When something doesn't work\r
\r
| What you see | What to do |\r
| --- | --- |\r
| **No keys on the controls page** | Open **Tools → Settings Menu** and read what it says next to controls. The keys must be in an Input Mapping Context, or in **Project Settings → Input**. A key that a Blueprint checks directly, such as a "Keyboard F" event, can't be changed by players. |\r
| **The key changes in the menu, but not in the game** | The game probably checks that key directly in a Blueprint. Use an input action instead. |\r
| **Music and effects have no sliders** | Your sounds have no sound class. See [Give music and effects their own volume](/docs/md/DropInSettings---DropInSettings---Docs?section=Give%20music%20and%20effects%20their%20own%20volume). |\r
| **Resolution does nothing while playing in the editor** | Window, resolution and vertical sync belong to the whole editor there. Try them with **Play → Standalone Game**, or in the packaged game. |\r
| **Color blindness removes my own color look in Unreal 5.0** | While it's on, it takes the place of a **Color Grading LUT** in your post process settings. When it's off, yours is back. |\r
| **Objects are missing for a moment after a graphics change** | Unreal is preparing its shaders for the new quality, and shows the objects a few seconds later. The same can happen the first time a packaged game starts on a PC. |\r
| **Two players in the editor don't each have their own settings** | With several players in one editor, they share its graphics, keys and sizes, so only the first one's choices count. Each player has their own in the packaged game. |\r
| **All settings are back to how the game came** | The file with the player's settings was damaged, for example because the PC lost power while saving. The game notices that and starts with its own settings. |\r
| **The change is not saved** | \`Config/DefaultGame.ini\` is read-only. Check it out of source control first. |\r
| **Packaging asks for Visual Studio** | Unreal needs it to package any project that has a plugin with code in it. It's free. In the installer, choose **Game development with C++**. |\r
\r
## Good to know\r
\r
- The player's choices are saved in the save slot \`DropInSettings\`, apart from your own saved games. Window, resolution and graphics are in \`GameUserSettings.ini\`, where Unreal keeps them.\r
- They are saved when the menu closes. If the level changes while the menu is open, it closes by itself.\r
- It's a menu for one player. In split screen, the settings count for everybody.\r
- The menu is in English. Its text can be translated with Unreal's **Localization Dashboard**. The names of controls and sounds come from the names of your assets, so those stay as they are.\r
- If you edit an input mapping context while you play in the editor, your change stays, and the keys you picked in the menu stay out of the asset.\r
- The plugin uses Epic's **Enhanced Input** plugin, which comes with Unreal. In Unreal 5.0 it was still in beta.\r
- Online features aren't touched. The menu only changes things on the player's own PC.\r
\r
## Need help?\r
\r
[Contact support](/support) with your Unreal version, what you did, and what you see.\r
\r
## Supported versions\r
\r
| What | Supported |\r
| --- | --- |\r
| Unreal Engine | 5.0 to 5.9 |\r
| Editor and game | Windows 64-bit |\r
| Projects | Blueprint and C++ |\r
| Controls | Enhanced Input and the old Action and Axis Mappings |\r
`,vv=`# Frequently asked questions\r
\r
## How do I get support?\r
\r
Email us at [ghilliestudio@gmail.com](mailto:ghilliestudio@gmail.com). We check our email several times a day, every day, and we reply as quickly as we can. The [Get support](/support) page lists what to include.\r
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
`,bv=`# Game Data Sheet changelog\r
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
`,wv=`# Game Data Sheet\r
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
`,Sv=`# Installation guide\r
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
`,Tv=`# Keep Play Changes changelog\r
\r
## [1.0.0] – Initial release\r
\r
- Lists what you change by hand while playing, with before and after.\r
- Keeps settings, positions, added and deleted actors and components, attachments, names and spline points.\r
- Lets you move Static and Stationary objects while playing.\r
- Saves to the actor in the level or to its Blueprint.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,xv=`# Keep Play Changes\r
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
`,kv=`# Lively Text changelog\r
\r
## [1.0.0] – Initial release\r
\r
- 12 effects that keep moving and 9 that play as letters appear.\r
- A typewriter with pauses, speeds, waits, events and a typing sound.\r
- Tags of your own, and effects of your own in Blueprint or C++.\r
- Reduce Motion, for your accessibility options.\r
- Example level with every effect, dialogue and menu buttons.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,Ev=`# Lively Text\r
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
`,Av=`# Texture Shrinker changelog\r
\r
## [1.0.0] – Initial release\r
\r
- Makes as many textures smaller at once as you like, in the game only or in the project too.\r
- Before and after preview with a slider, side by side, and zoom.\r
- Different sizes for each kind of texture, and for single textures.\r
- Keeps every original, and brings it back exactly as it was.\r
- One undo step for a whole batch.\r
- Supports Unreal Engine 5.0 to 5.9 on Windows.\r
`,Cv=`# Texture Shrinker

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
`,Ma="/GhillieStudios/docs/",hr=[{id:"KeepPlayChanges",name:"Keep Play Changes",category:"Editor tools",Icon:ev,summary:"Keep the changes you make while playing. Press Stop, tick the ones you want, and they're saved to your level or Blueprints.",engine:"5.0–5.9",features:["Lists everything you changed by hand during play, with before and after.","Keeps settings, positions, and actors and components you add or delete.","Works on characters that only exist while playing, by saving to their Blueprint.","Saves to one actor in the level, or to its Blueprint for every copy.","Undo everything you kept with one Ctrl+Z."],screenshots:[{src:Ma+"KeepPlayChanges/keep-a-change.gif",alt:"A character's jump height is raised during play, then kept after pressing Stop"}]},{id:"LivelyText",name:"Lively Text",category:"UI",Icon:fv,summary:"Animated text for dialogue and menus. Make words wave, shake or shine with simple tags, and type them out letter by letter.",engine:"5.0–5.9",features:["21 effects: 12 that keep moving and 9 that play as letters appear.","A typewriter with pauses, speeds, waits, events and a typing sound.","One function runs a whole conversation from your Next button.","Menu text that moves only when the player points at it.","Make your own tags, and your own effects in Blueprint or C++.","Reduce Motion, for players who feel sick from moving text."],screenshots:[{src:Ma+"LivelyText/hero.gif",alt:"A line of dialogue types itself out, with words that shake, wave and shine in rainbow colors"}]},{id:"GameDataSheet",name:"Game Data Sheet",category:"Editor tools",Icon:ov,summary:"Edit items, Blueprints and Data Tables in one spreadsheet. Type, paste and fill down as in Excel, and see every bulk change before it happens.",engine:"5.0–5.9",features:["Opens Data Assets, Data Tables and Blueprints, with one row for each.","Copy and paste to and from Excel or Google Sheets, or export a file and import the changes.","Raise prices by 10%, round, or find and replace, with a look at the results first.","Filter, sort and choose your columns, then save the sheet for next time.","Values that don't fit are refused, with the reason.","Undo, and a list of everything that isn't saved yet."],screenshots:[{src:Ma+"GameDataSheet/change-selected.gif",alt:"Every price in a weapons table is selected and raised by 10 percent, after a look at the results"}]},{id:"TextureShrinker",name:"Texture Shrinker",category:"Editor tools",Icon:$p,summary:"Make hundreds of textures smaller at once. Compare each one before and after first, and bring back any original later.",engine:"5.0–5.9",features:["Shows every texture before and after, made by Unreal the way your game will show it.","Makes textures smaller in the game only, or in your project's files too.","Keeps every original and brings it back exactly as it was.","Lets you choose a size for each kind of texture, or for a single one.","Shows how much memory you save before you change anything.","One Ctrl+Z undoes the whole batch."],screenshots:[{src:Ma+"TextureShrinker/hero.gif",alt:"A poster is compared before and after, and a folder of textures is made smaller with one click"}]},{id:"BatchAnimEvents",name:"Batch Anim Events",category:"Animation",Icon:Ip,summary:"Add footsteps, sounds and other events to a whole animation pack at once. See every change on a timeline before it's made.",engine:"5.0–5.9",features:["Finds the moment each foot lands and adds your sound or effect there.","Adds, copies, changes, replaces and removes any kind of notify in many animations at once.","Copies events between folders by name, for retargeted or updated packs.","Shows every change on a timeline first. Click a mark to leave it out.","One Ctrl+Z undoes the whole batch.","Makes normal Unreal events, so your game doesn't need the plugin."],screenshots:[{src:Ma+"BatchAnimEvents/hero.gif",alt:"Footsteps are found in a folder of animations and added with one click"}]},{id:"DropInSettings",name:"Drop-In Settings Menu",category:"UI",Icon:sv,summary:"A finished settings menu for your players. It finds your game's controls and sounds by itself, and opens with one node.",engine:"5.0–5.9",features:["Pages for display, graphics, sound, controls and accessibility.","Finds the keys and sound classes of your game by itself.","Players can change the keys and controller buttons of your game.","Live preview in the editor, with a list of what still needs work.","Six looks to start from, and settings of your own without code.","Remembers what the player picked, with nothing to connect."],screenshots:[{src:Ma+"DropInSettings/hero.gif",alt:"The menu is opened in a small game, and brightness, graphics, a key and the colors are changed"}]}],Dv=Object.assign({"./guides/BatchAnimEvents/BatchAnimEvents---Changelog.md":yv,"./guides/BatchAnimEvents/BatchAnimEvents---Docs.md":mv,"./guides/DropInSettings/DropInSettings---Changelog.md":gv,"./guides/DropInSettings/DropInSettings---Docs.md":pv,"./guides/FAQ.md":vv,"./guides/GameDataSheet/GameDataSheet---Changelog.md":bv,"./guides/GameDataSheet/GameDataSheet---Docs.md":wv,"./guides/Installation.md":Sv,"./guides/KeepPlayChanges/KeepPlayChanges---Changelog.md":Tv,"./guides/KeepPlayChanges/KeepPlayChanges---Docs.md":xv,"./guides/LivelyText/LivelyText---Changelog.md":kv,"./guides/LivelyText/LivelyText---Docs.md":Ev,"./guides/TextureShrinker/TextureShrinker---Changelog.md":Av,"./guides/TextureShrinker/TextureShrinker---Docs.md":Cv}),ql=Object.entries(Dv).map(([r,c])=>{const f=r.slice(9,-3),[u,h]=f.split("/").pop().split("---"),d=hr.find(E=>E.id===u),w=d?d.name+" · "+(h==="Docs"?"Guide":h):u==="FAQ"?u:"Installation",T=f.includes("/")?f.replace("/","---"):"Docs---"+f,v=[...c.matchAll(/^## (.+)$/gm)].map(E=>E[1].trim()),y=h==="Changelog"?v.map(E=>{var L;return(L=E.match(/^\[([\d.]+)\]/))==null?void 0:L[1]}).filter(Boolean):[];return{slug:T,body:c,plugin:d,kind:h,title:w,sections:v,versions:y,url:"/docs/md/"+T}}),Nl=(r,c="Docs")=>ql.find(f=>f.plugin===r&&f.kind===c);function Uv(r,c){var d,w;const f=(d=r.engine)==null?void 0:d.match(/^5\.(\d+)–5\.(\d+)$/),u=[];if(f)for(let T=Number(f[1]);T<=Number(f[2]);T++)u.push("5."+T);const h=[r.name,r.title,r.summary,r.category,r.engine,...u,(w=r.body)==null?void 0:w.replace(/<[^>]+>/g,"")].join(" ").toLowerCase();return c.toLowerCase().replace(/\b(?:ue|unreal engine)\s*(?=5\.)/g,"").trim().split(/\s+/).every(T=>h.includes(T))}const id=D.lazy(()=>zp(()=>import("./Reader-Dppj9b_j.js"),__vite__mapDeps([0,1]))),sr={"/plugins":"Plugins","/docs":"Documentation",...ql.some(r=>r.kind==="Changelog")?{"/changelogs":"Changelogs"}:{},"/about":"About"};function Ed(){return A.jsxs(Ce,{className:"brand",to:"/",children:[A.jsx("img",{width:"36",height:"40",src:"/GhillieStudios/StudioLogo.png",alt:""}),"Ghillie Studios"]})}function Ov(){var w;const{pathname:r}=zt(),[c,f]=D.useState(!1),u=D.useRef(null),h=D.useRef(null),d=((w=ql.find(T=>T.url===r))==null?void 0:w.kind)==="Changelog"?"/changelogs":r==="/"?"/plugins":"/"+r.split("/")[1];return D.useEffect(()=>{var v;if(!c)return;(v=h.current.querySelector("nav a"))==null||v.focus();function T(y){var E;(E=h.current)!=null&&E.contains(y.target)||f(!1)}return document.addEventListener("pointerdown",T),document.addEventListener("focusin",T),()=>{document.removeEventListener("pointerdown",T),document.removeEventListener("focusin",T)}},[c]),A.jsx("header",{ref:h,onKeyDown:T=>{T.key==="Escape"&&c&&(f(!1),u.current.focus())},children:A.jsxs("div",{className:"wrap bar",onClick:T=>{T.target.closest("a")&&f(!1)},children:[A.jsx(Ed,{}),A.jsx("button",{className:"menu",ref:u,"aria-controls":"primary-nav","aria-expanded":c,"aria-label":"Toggle navigation",onClick:()=>f(!c),children:c?A.jsx(dv,{}):A.jsx(av,{})})," ",A.jsx("nav",{id:"primary-nav","aria-label":"Main",className:c?"open":"",children:Object.entries(sr).map(([T,v])=>A.jsx(Ce,{to:T,"aria-current":d===T?"page":void 0,className:d===T?"active":"",children:v},T))})," ",A.jsxs(Ce,{className:"btn small",to:"/support",children:["Get support ",A.jsx(Ku,{})]})]})})}function _a({title:r,lead:c,children:f,back:u}){return A.jsxs("section",{className:"wrap page",children:[u,A.jsx("h1",{children:r}),c&&A.jsx("p",{className:"lead",children:c}),f]})}function Rv({query:r,setQuery:c,options:f,filter:u,setFilter:h,label:d}){return A.jsxs("div",{className:"filters",children:[A.jsxs("label",{children:[A.jsx(iv,{}),A.jsx("input",{type:"search",placeholder:"Search "+d,"aria-label":"Search "+d,value:r,onChange:w=>c(w.target.value)})]}),f.length>2&&A.jsx("select",{"aria-label":"Filter results",value:u,onChange:w=>h(w.target.value),children:f.map(w=>A.jsx("option",{value:w,children:w==="All"?d==="plugins"?"All categories":"All plugins":w},w))})]})}function rd({type:r}){const[c,f]=Ap(),[u,h]=D.useState(c);function d(N,te){h(new URLSearchParams(N)),f(N,te)}D.useEffect(()=>{function N(){h(new URLSearchParams(window.location.hash.split("?")[1]))}return window.addEventListener("popstate",N),()=>window.removeEventListener("popstate",N)},[]);const w=u.get("q")||"";function T(N,te){const K=new URLSearchParams(u);te?K.set(N,te):K.delete(N),d(K,{replace:!0})}const v=N=>T("q",N),y=N=>T("filter",N==="All"?"":N),E=r==="/plugins",L=r==="/changelogs",O=E?hr:ql.filter(N=>L?N.kind==="Changelog":N.kind!=="Changelog"),q=N=>{var te;return E?N.category:((te=N.plugin)==null?void 0:te.name)||"Getting started"},z=["All",...new Set(O.map(q))],Y=z.includes(u.get("filter"))?u.get("filter"):"All",X=O.filter(N=>(Y==="All"||q(N)===Y)&&Uv(N,w)),B=E?A.jsxs(A.Fragment,{children:["We build editor tools, Blueprint libraries and gameplay systems for Unreal developers."," ",A.jsxs(Ce,{className:"more",to:"/about",children:["About us ",A.jsx(Zn,{size:15})]})]}):L?"Select a plugin to review changes by version.":"Installation help and full guides for each plugin.";if(!O.length)return A.jsxs(_a,{title:E?"Unreal Engine 5 plugins":"Changelogs",lead:E?B:"Release notes will appear here when a plugin is published.",children:[E&&A.jsxs("div",{className:"availability",children:[A.jsx(Qp,{size:23}),A.jsx("span",{children:"No plugins are currently listed for sale."})]}),A.jsxs("section",{className:"rows quick",children:[A.jsx("h2",{children:"Documentation"}),A.jsxs(Ce,{to:"/docs/md/Docs---Installation",children:[A.jsx(Ll,{}),A.jsxs("span",{children:["Installation guide",A.jsx("small",{children:"Find, install and enable a plugin in Unreal Engine."})]}),A.jsx(Zn,{})]}),A.jsxs(Ce,{to:"/docs/md/Docs---FAQ",children:[A.jsx(Ll,{}),A.jsxs("span",{children:["Frequently asked questions",A.jsx("small",{children:"Get help with purchases, missing content and engine upgrades."})]}),A.jsx(Zn,{})]})]}),A.jsx("div",{className:"actions",children:A.jsxs(Ce,{className:"btn",to:"/support",children:[A.jsx(Ku,{}),"Get support"]})})]});const Z=L?[["Release history",X]]:[["Getting started",X.filter(N=>!N.plugin)],["Plugin guides",X.filter(N=>N.plugin)]];return A.jsxs(_a,{title:E?"Unreal Engine 5 plugins":sr[r],lead:B,children:[A.jsx(Rv,{query:w,setQuery:v,filter:Y,setFilter:y,label:sr[r].toLowerCase(),options:z}),!X.length&&A.jsxs("p",{role:"status",children:["No matches."," ",A.jsx("button",{className:"reset",onClick:()=>d({},{replace:!0}),children:"Clear search and filters"})]}),E?A.jsx("div",{className:"catalog",children:X.map(N=>A.jsxs("div",{className:"product",children:[N.thumbnail?A.jsx("img",{src:N.thumbnail,alt:""}):A.jsx("div",{className:"symbol",children:A.jsx(N.Icon,{size:25,strokeWidth:1.7})}),A.jsxs("div",{className:"description",children:[A.jsx("h2",{children:A.jsx(Ce,{to:"/plugins/"+N.id,children:N.name})}),A.jsx("p",{children:N.summary})]}),A.jsxs("small",{children:["UE ",N.engine]}),A.jsxs("div",{className:"links",children:[N.fab?A.jsxs("a",{className:"btn primary",href:N.fab,children:["View on Fab ",A.jsx(Vu,{})]}):A.jsx("span",{className:"soon",children:"Coming soon"}),A.jsxs(Ce,{className:"guide","aria-label":"Docs for "+N.name,to:Nl(N).url,children:[A.jsx(Ll,{size:17}),"Docs"]}),A.jsx(Ce,{className:"details","aria-label":N.name+" details",to:"/plugins/"+N.id,children:A.jsx(Zn,{size:18})})]})]},N.id))}):Z.map(([N,te])=>te.length>0&&A.jsxs("section",{className:"rows",children:[A.jsx("div",{className:"heading",children:A.jsx("h2",{children:N})})," ",te.map(K=>A.jsxs(Ce,{to:L&&K.versions.includes(w.trim())?K.url+"?version="+w.trim():K.url,children:[A.jsx(Ll,{}),A.jsx("span",{children:L?K.plugin.name:K.title}),L&&K.versions.length>0&&A.jsxs("code",{children:["v",K.versions[0]]}),A.jsx(Zn,{})]},K.slug))]},N))]})}function Mv(){var h;const{id:r}=jg(),c=hr.find(d=>d.id===r);if(!c)return A.jsx(Ad,{});const f=Nl(c),u=Nl(c,"Changelog");return A.jsxs(_a,{title:c.name,lead:c.summary,back:A.jsx(Ce,{to:"/plugins",className:"back",children:"← All plugins"}),children:[A.jsxs("p",{children:[c.category," · UE ",c.engine,(u==null?void 0:u.versions.length)>0&&" · Latest documented release "+u.versions[0]]}),c.fab?A.jsxs("a",{className:"btn primary",href:c.fab,children:["View on Fab ",A.jsx(Vu,{})]}):A.jsx("span",{className:"soon",children:"Coming soon to Fab"}),A.jsx("div",{className:"actions",children:["Docs","Overview","Changelog"].map(d=>Nl(c,d)&&A.jsxs(Ce,{className:d==="Docs"?"btn primary":"btn",to:Nl(c,d).url,children:[d==="Docs"?"Read guide":d,A.jsx(Zn,{})]},d))}),(h=c.screenshots)==null?void 0:h.map(d=>A.jsx("img",{className:"shot",src:d.src,alt:d.alt},d.src)),c.features&&A.jsx("ul",{className:"features",children:c.features.map(d=>A.jsx("li",{children:d},d))}),f.sections.length>0&&A.jsxs("section",{className:"topics",children:[A.jsx("h2",{children:"In this guide"}),f.sections.map(d=>A.jsxs(Ce,{to:f.url+"?section="+encodeURIComponent(d),children:[d,A.jsx(Zn,{size:16})]},d))]}),c.thumbnail&&A.jsx("img",{className:"preview",src:c.thumbnail,alt:c.name+" original plugin artwork"})]})}const ir="ghilliestudio@gmail.com";function _v(){const[r,c]=D.useState("Copy email");async function f(){try{await navigator.clipboard.writeText(ir),c("Copied")}catch{c("Select the address to copy")}setTimeout(()=>c("Copy email"),2400)}return A.jsxs(_a,{title:"Get support",lead:"Need help with one of our plugins? Email us. We check our email several times a day, every day, and we reply as quickly as we can.",children:[A.jsxs("div",{className:"actions contact",children:[A.jsxs("div",{className:"email",children:[A.jsxs("a",{className:"btn primary",href:"mailto:"+ir,children:[A.jsx(Ku,{}),ir]}),A.jsx("button",{"aria-label":r,title:r,onClick:f,children:r==="Copied"?A.jsx(Vp,{}):A.jsx(Wp,{})})]}),r!=="Copy email"&&A.jsx("span",{role:"status",children:r}),A.jsxs("a",{className:"btn",href:"mailto:"+ir+"?subject=Plugin%20bug%20report&body=Plugin%20and%20version%3A%20%0AEngine%20version%3A%20%0APlatform%3A%20%0ASteps%20to%20reproduce%3A%20%0AExpected%20result%3A%20%0AActual%20result%3A%20",children:["Report a bug ",A.jsx(Vu,{})]})]}),A.jsx("h2",{children:"What to include"}),A.jsx("p",{children:"Tell us which plugin you use, your Unreal Engine version, what you did and what happened. A screenshot helps too. The Report a bug button opens an email with these questions already in it. Remove private information from logs before you send them to us."}),A.jsx("h2",{children:"Find an answer right away"}),A.jsx("p",{children:"Every plugin has a guide that covers common problems. The installation guide and FAQ help you find your plugins and turn them on in a project."}),A.jsx(Ce,{className:"inline",to:"/docs",children:"Browse documentation →"})]})}function Ad(){return A.jsx(_a,{title:"Page not found",children:A.jsx(Ce,{to:"/",className:"btn",children:"Back home"})})}function zv(){const{pathname:r}=zt();return D.useEffect(()=>{var f,u;window.location.hash.includes("?section=")||window.scrollTo(0,0);const c=sr[r]||(r==="/changelogs"?"Changelogs":null)||((f=ql.find(h=>h.url===r))==null?void 0:f.title)||((u=hr.find(h=>r==="/plugins/"+h.id))==null?void 0:u.name)||(r==="/support"?"Get support":r.startsWith("/docs/")?"Documentation":"Page not found");document.title=r==="/"?"Ghillie Studios | Unreal Engine Plugins":c+" | Ghillie Studios"},[r]),A.jsxs(A.Fragment,{children:[A.jsx("a",{className:"skip",href:"#main",onClick:c=>{c.preventDefault(),document.querySelector("main").focus()},children:"Skip to content"}),A.jsx(Ov,{},r),A.jsx("main",{tabIndex:-1,id:"main",children:A.jsx(D.Suspense,{fallback:A.jsx("p",{className:"wrap",children:"Loading guide…"}),children:A.jsxs(Ig,{children:[A.jsx(It,{path:"/",element:A.jsx(rd,{type:"/plugins"})}),["/plugins","/docs","/changelogs"].map(c=>A.jsx(It,{path:c,element:A.jsx(rd,{type:c},c)},c)),A.jsx(It,{path:"/plugins/:id",element:A.jsx(Mv,{})}),A.jsx(It,{path:"/docs/md/:slug",element:A.jsx(id,{},r)}),A.jsx(It,{path:"/docs/:slug",element:A.jsx(id,{},r)}),A.jsx(It,{path:"/support",element:A.jsx(_v,{})}),A.jsx(It,{path:"/about",element:A.jsxs(_a,{title:"About Ghillie Studios",lead:"Ghillie Studios is an independent Unreal Engine plugin publisher. We turn the tools we build for our own projects into reusable systems for other developers.",children:[A.jsx("h2",{children:"What we work on"}),A.jsx("p",{children:"We focus on editor tools, Blueprint libraries and gameplay systems. Our starting point is usually a task we keep repeating in Unreal Engine, from placing assets in a level to setting up player interactions."}),A.jsx("h2",{children:"Talk to the studio"}),A.jsx("p",{children:"If you have a question about our work or a suggestion for a tool, tell us about your project and the workflow you want to improve."}),A.jsxs("div",{className:"actions",children:[A.jsxs(Ce,{className:"btn",to:"/docs",children:[A.jsx(Ll,{}),"Documentation"]}),A.jsx(Ce,{className:"inline",to:"/support",children:"Contact us →"})]})]})}),A.jsx(It,{path:"*",element:A.jsx(Ad,{})})]})})}),A.jsx("footer",{children:A.jsxs("div",{className:"wrap bar",children:[A.jsx(Ed,{}),A.jsxs("small",{children:["© ",new Date().getFullYear()," Ghillie Studios"]}),A.jsx(Ce,{to:"/about",children:"About"}),A.jsx(Ce,{to:"/support",children:"Get support"})]})})]})}lg.createRoot(document.getElementById("root")).render(A.jsx(Sp,{children:A.jsx(zv,{})}));export{Ce as L,Ap as a,ql as g,A as j,D as r,jg as u};
